/**
 * SaMiRa Notlarım Modülü (js/notes.js)
 * - Etiket filtreleme (Tümü, Sabitlenenler, Genel, Proje, Kişisel, Fikir)
 * - Not sabitleme (pin) ve form üzerinde yumuşak düzenleme (prompt penceresi olmadan)
 */
(function () {
  const TAG_COLORS = {
    Genel: '#a29bfe',
    Proje: '#ff5e9c',
    Kişisel: '#64dfdf',
    Fikir: '#ffd166'
  };

  let activeFilter = 'Tümü';
  let editingNoteId = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function setEditMode(note) {
    const titleInput = document.getElementById('note-title');
    const bodyInput = document.getElementById('note-body');
    const tagSelect = document.getElementById('note-tag');
    const submitBtn = document.getElementById('note-submit-btn');
    const cancelBtn = document.getElementById('note-cancel-edit');

    if (note) {
      editingNoteId = note.id;
      if (titleInput) titleInput.value = note.title;
      if (bodyInput) bodyInput.value = note.body;
      if (tagSelect) tagSelect.value = note.tag;
      if (submitBtn) submitBtn.textContent = 'Değişiklikleri Kaydet';
      cancelBtn?.classList.remove('hidden');
      titleInput?.focus();
    } else {
      editingNoteId = null;
      document.getElementById('note-form')?.reset();
      if (submitBtn) submitBtn.textContent = 'Notu Kaydet';
      cancelBtn?.classList.add('hidden');
    }
  }

  function render() {
    const store = window.SaMiRaStore;
    const listEl = document.getElementById('notes-list');
    const countEl = document.getElementById('notes-count-badge');
    if (!store || !listEl) return;

    const allNotes = store.getState().notes || [];
    const query = (document.getElementById('note-search')?.value || '').toLowerCase();

    if (countEl) {
      countEl.textContent = `${allNotes.length} not`;
    }

    document.querySelectorAll('#notes-filter-bar .chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.noteFilter === activeFilter);
    });

    const filtered = allNotes
      .filter((n) => {
        if (activeFilter === 'Sabitlenenler' && !n.pinned) return false;
        if (activeFilter !== 'Tümü' && activeFilter !== 'Sabitlenenler' && n.tag !== activeFilter) return false;
        if (!query) return true;
        return (
          n.title.toLowerCase().includes(query) ||
          n.body.toLowerCase().includes(query) ||
          n.tag.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="item-card note-empty">
          <p class="panel-sub">Burada henüz bir not yok. Aklından geçen küçük bir fikir ya da hatırlatma yazarak başlayabilirsin.</p>
        </div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((n) => {
        const accent = TAG_COLORS[n.tag] || '#a29bfe';
        return `
        <article class="item-card note-card ${n.pinned ? 'pinned' : ''}" style="--note-accent:${accent};">
          <div class="item-row">
            <div style="display:flex; align-items:center; gap:8px; min-width:0;">
              <button type="button" class="pin-btn ${n.pinned ? 'active' : ''}" data-pin-note="${n.id}" title="${n.pinned ? 'Sabitlemeyi kaldır' : 'Üste sabitle'}">${n.pinned ? '★' : '☆'}</button>
              <strong class="note-card-title">${escapeHtml(n.title)}</strong>
            </div>
            <span class="tag" style="border-color:${accent}; color:${accent};">${escapeHtml(n.tag)}</span>
          </div>
          <p class="note-card-body">${escapeHtml(n.body)}</p>
          <div class="item-row">
            <small class="panel-sub">${escapeHtml(n.createdAt)}</small>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn-ghost mini-btn" data-edit-note="${n.id}">Düzenle</button>
              <button type="button" class="btn-danger" data-del-note="${n.id}">Sil</button>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function init() {
    document.getElementById('note-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('note-title').value;
      const body = document.getElementById('note-body').value;
      const tag = document.getElementById('note-tag').value;

      if (editingNoteId) {
        window.SaMiRaStore.updateNote(editingNoteId, { title, body, tag });
        setEditMode(null);
      } else {
        window.SaMiRaStore.addNote(title, body, tag);
        e.target.reset();
      }
      render();
    });

    document.getElementById('note-cancel-edit')?.addEventListener('click', () => setEditMode(null));
    document.getElementById('note-search')?.addEventListener('input', render);

    document.getElementById('notes-filter-bar')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-note-filter]');
      if (!chip) return;
      activeFilter = chip.dataset.noteFilter;
      render();
    });

    document.getElementById('notes-list')?.addEventListener('click', (e) => {
      const pinBtn = e.target.closest('[data-pin-note]');
      if (pinBtn) {
        window.SaMiRaStore.togglePinNote(pinBtn.dataset.pinNote);
        render();
        return;
      }

      const editBtn = e.target.closest('[data-edit-note]');
      if (editBtn) {
        const note = window.SaMiRaStore.getState().notes.find((n) => n.id === editBtn.dataset.editNote);
        if (note) setEditMode(note);
        return;
      }

      const delBtn = e.target.closest('[data-del-note]');
      if (delBtn) {
        if (editingNoteId === delBtn.dataset.delNote) setEditMode(null);
        window.SaMiRaStore.deleteNote(delBtn.dataset.delNote);
        render();
      }
    });

    render();
  }

  window.SaMiRaNotesUI = {
    init,
    render
  };
})();
