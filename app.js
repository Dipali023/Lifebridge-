/**
 * LifeBridge — app.js
 * Full-featured community support registry
 * Features: Form validation, LocalStorage, Search/Filter,
 * Edit, Delete, Status toggle, Export CSV/JSON,
 * Dark/Light mode, Live stats, Toast notifications,
 * Character counter, Progress bar, Copy email, Hamburger menu,
 * Scroll Reveal animations, URL query param pre-fill
 */

/* ==============================================
   SCROLL REVEAL — IntersectionObserver
   ============================================== */
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal-img, .reveal-card').forEach(el => {
    observer.observe(el);
  });
})();

/* ==============================================
   URL QUERY PARAM — Pre-fill category
   ============================================== */
(function prefillFromURL() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  const catInput = document.getElementById('input-category');
  if (cat && catInput) {
    catInput.value = cat;
  }
})();


/* ==============================================
   UTILITIES
   ============================================== */
const $ = (id) => document.getElementById(id);
const on = (el, evt, fn) => el && el.addEventListener(evt, fn);

/** Show a toast notification */
function showToast(msg, type = 'success') {
  const toast = $('toast');
  if (!toast) return;
  toast.className = `toast toast-${type}`;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3500);
}

/** Format a date string nicely */
function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) +
         ' · ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

/** Get initials from a name */
function getInitials(name) {
  return name.trim().split(' ').slice(0, 2).map(w => w[0]?.toUpperCase()).join('');
}

/** Return badge class for a category */
function badgeClass(category) {
  if (!category) return 'badge-other';
  const map = {
    'Blood Donation': 'badge-blood',
    'Medicine Supply': 'badge-medicine',
    'Volunteer Assistance': 'badge-volunteer',
    'Other': 'badge-other'
  };
  return map[category] || 'badge-other';
}

/** Escape HTML to prevent XSS */
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ==============================================
   LOCAL STORAGE HELPERS
   ============================================== */
const STORAGE_KEY = 'lifebridge_submissions';
const MOCK_DATA = [
  {
    id: 'lb_mock_1',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    category: 'Blood Donation',
    message: 'Urgent! Need O-positive blood donor for an emergency heart surgery at City Hospital. Please contact as soon as possible.',
    status: 'Pending',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString()
  },
  {
    id: 'lb_mock_2',
    name: 'Amit Patel',
    email: 'amit.patel92@example.com',
    category: 'Medicine Supply',
    message: 'Looking for key prescription medicines for post-covid care that are currently out of stock in local pharmacies. Any help or leads appreciated.',
    status: 'Resolved',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lb_mock_3',
    name: 'Sister Clara',
    email: 'clara.helpers@example.com',
    category: 'Volunteer Assistance',
    message: 'Need two volunteers to help distribute hot meals and blankets to elderly residents in the northern sector this weekend.',
    status: 'Pending',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lb_mock_4',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@example.com',
    category: 'Blood Donation',
    message: 'A+ blood required for thalassemia patient\'s monthly transfusion. Hospital: General Medical Center. Thank you.',
    status: 'Pending',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lb_mock_5',
    name: 'Vikram Singh',
    email: 'vikram.s@example.com',
    category: 'Other',
    message: 'Lost medical prescription file near Central Park. Contains important historical diagnostic reports. Please return if found.',
    status: 'Resolved',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString()
  }
];

function getSubmissions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_DATA));
      return MOCK_DATA;
    }
    return JSON.parse(raw) || [];
  }
  catch {
    return [];
  }
}

function saveSubmissions(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/* ==============================================
   THEME TOGGLE (Light / Dark)
   ============================================== */
(function initTheme() {
  const saved = localStorage.getItem('lifebridge_theme') || 'dark';
  if (saved === 'light') document.body.classList.add('light-mode');
  updateThemeBtn();
})();

function updateThemeBtn() {
  const btn = $('theme-toggle-btn');
  if (!btn) return;
  btn.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
}

on($('theme-toggle-btn'), 'click', () => {
  document.body.classList.toggle('light-mode');
  localStorage.setItem('lifebridge_theme',
    document.body.classList.contains('light-mode') ? 'light' : 'dark');
  updateThemeBtn();
});

/* ==============================================
   HAMBURGER MENU
   ============================================== */
const hamburger = $('hamburger-btn');
const mobileMenu = $('mobile-menu');

on(hamburger, 'click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(link => {
  on(link, 'click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

/* ==============================================
   HOME PAGE — LIVE STATS
   ============================================== */
function updateHomeStats() {
  const subs = getSubmissions();
  const categories = subs.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + 1; return acc;
  }, {});

  animateCount('stat-total-num', subs.length);
  animateCount('stat-blood-num', categories['Blood Donation'] || 0);
  animateCount('stat-medicine-num', categories['Medicine Supply'] || 0);
  animateCount('stat-volunteers-num', categories['Volunteer Assistance'] || 0);
}

function animateCount(id, target) {
  const el = $(id);
  if (!el) return;
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 30));
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 40);
}

if ($('stat-total-num')) updateHomeStats();

/* ==============================================
   CONTACT FORM — VALIDATION & SUBMISSION
   ============================================== */
const contactForm = $('contact-form');

if (contactForm) {
  const fields = {
    name: { input: $('input-name'), error: $('error-name') },
    email: { input: $('input-email'), error: $('error-email') },
    category: { input: $('input-category'), error: $('error-category') },
    message: { input: $('input-message'), error: $('error-message') }
  };

  // Character counter
  const msgInput = $('input-message');
  const charCount = $('char-count');
  on(msgInput, 'input', () => {
    const len = msgInput.value.length;
    if (charCount) charCount.textContent = `${len} / 500`;
    if (len > 500) msgInput.value = msgInput.value.slice(0, 500);
    updateProgress();
  });

  // Progress bar
  function updateProgress() {
    const filled = Object.values(fields).filter(f => f.input && f.input.value.trim()).length;
    const pct = Math.round((filled / 4) * 100);
    const fill = $('progress-fill');
    const label = $('progress-label');
    if (fill) fill.style.width = pct + '%';
    if (label) label.textContent = pct + '% Complete';
    if (fill) fill.parentElement.setAttribute('aria-valuenow', pct);
  }

  Object.values(fields).forEach(f => on(f.input, 'input', updateProgress));
  on($('input-category'), 'change', updateProgress);

  // Validate a single field
  function validateField(key) {
    const { input, error } = fields[key];
    let valid = true;
    let msg = '';

    if (key === 'name') {
      if (!input.value.trim()) { valid = false; msg = '⚠️ Name cannot be empty'; }
      else if (input.value.trim().length < 2) { valid = false; msg = '⚠️ Name must be at least 2 characters'; }
    }
    if (key === 'email') {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!input.value.trim()) { valid = false; msg = '⚠️ Email cannot be empty'; }
      else if (!re.test(input.value)) { valid = false; msg = '⚠️ Enter a valid email (e.g. user@mail.com)'; }
    }
    if (key === 'category') {
      if (!input.value) { valid = false; msg = '⚠️ Please select a category'; }
    }
    if (key === 'message') {
      if (!input.value.trim()) { valid = false; msg = '⚠️ Message cannot be empty'; }
      else if (input.value.trim().length < 10) { valid = false; msg = '⚠️ Message must be at least 10 characters'; }
    }

    if (!valid) {
      input.classList.add('error'); input.classList.remove('valid');
      error.textContent = msg; error.classList.add('show');
    } else {
      input.classList.remove('error'); input.classList.add('valid');
      error.classList.remove('show');
    }
    return valid;
  }

  // Real-time validation on blur
  Object.keys(fields).forEach(key => {
    on(fields[key].input, 'blur', () => validateField(key));
    on(fields[key].input, 'input', () => {
      if (fields[key].input.classList.contains('error')) validateField(key);
    });
  });
  on($('input-category'), 'change', () => validateField('category'));

  // Form Submit
  on(contactForm, 'submit', (e) => {
    e.preventDefault();

    // Validate all
    const results = Object.keys(fields).map(k => validateField(k));
    if (results.includes(false)) {
      showToast('⚠️ Please fix the errors above', 'error');
      const firstError = Object.values(fields).find(f => f.input.classList.contains('error'));
      if (firstError) firstError.input.focus();
      return;
    }

    // Show spinner
    const submitBtn = $('submit-btn');
    const submitText = $('submit-text');
    const spinner = $('submit-spinner');
    submitBtn.disabled = true;
    submitText.hidden = true;
    spinner.hidden = false;

    setTimeout(() => {
      // Build submission object
      const entry = {
        id: 'lb_' + Date.now(),
        name: fields.name.input.value.trim(),
        email: fields.email.input.value.trim(),
        category: fields.category.input.value,
        message: fields.message.input.value.trim(),
        status: 'Pending',
        timestamp: new Date().toISOString()
      };

      const subs = getSubmissions();
      subs.unshift(entry);
      saveSubmissions(subs);

      // Show success
      contactForm.hidden = true;
      const banner = $('success-banner');
      if (banner) banner.hidden = false;

      showToast('✅ Request submitted successfully!', 'success');

      // Re-enable for "new request" flow
      submitBtn.disabled = false;
      submitText.hidden = false;
      spinner.hidden = true;
    }, 800);
  });

  // "New Request" button
  on($('success-new-btn'), 'click', () => {
    contactForm.hidden = false;
    const banner = $('success-banner');
    if (banner) banner.hidden = true;
    contactForm.reset();
    Object.values(fields).forEach(f => {
      f.input.classList.remove('error', 'valid');
      f.error.classList.remove('show');
    });
    if (charCount) charCount.textContent = '0 / 500';
    updateProgress();
  });
}

/* ==============================================
   SUBMISSIONS PAGE
   ============================================== */
let currentFilter = 'all';
let currentStatus = 'all';
let searchQuery = '';
let deleteTargetId = null;
let editTargetId = null;

function getFilteredSubmissions() {
  let data = getSubmissions();

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    data = data.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.message.toLowerCase().includes(q)
    );
  }
  if (currentFilter !== 'all') {
    data = data.filter(s => s.category === currentFilter);
  }
  if (currentStatus !== 'all') {
    data = data.filter(s => s.status === currentStatus);
  }
  return data;
}

function renderSubmissions() {
  const grid = $('submissions-grid');
  const emptyState = $('empty-state');
  if (!grid) return;

  const all = getSubmissions();
  const filtered = getFilteredSubmissions();

  // Update counts
  const totalCount = $('total-count');
  const visibleCount = $('visible-count');
  if (totalCount) totalCount.textContent = all.length;
  if (visibleCount) visibleCount.textContent = filtered.length;

  grid.innerHTML = '';

  if (filtered.length === 0) {
    if (emptyState) emptyState.hidden = false;
    return;
  }
  if (emptyState) emptyState.hidden = true;

  filtered.forEach((sub, idx) => {
    const card = document.createElement('div');
    card.className = `submission-card${sub.status === 'Resolved' ? ' resolved' : ''}`;
    card.setAttribute('role', 'listitem');
    card.style.animationDelay = (idx * 0.05) + 's';

    const initials = getInitials(sub.name);
    const bClass = badgeClass(sub.category);
    const statusClass = sub.status === 'Resolved' ? 'badge-resolved' : 'badge-pending';
    const statusIcon = sub.status === 'Resolved' ? '✅' : '🕐';
    const toggleTitle = sub.status === 'Resolved' ? 'Mark as Pending' : 'Mark as Resolved';
    const toggleEmoji = sub.status === 'Resolved' ? '🔄' : '✅';

    card.innerHTML = `
      <div class="card-header">
        <div class="card-avatar">${escHtml(initials)}</div>
        <div class="card-info">
          <h3>${escHtml(sub.name)}</h3>
          <div class="card-email">
            <span>${escHtml(sub.email)}</span>
            <button class="copy-email-btn" data-email="${escHtml(sub.email)}" title="Copy email" aria-label="Copy email address">📋</button>
          </div>
        </div>
        <span class="badge ${bClass}">${escHtml(sub.category)}</span>
      </div>
      <div class="card-message">${escHtml(sub.message)}</div>
      <div class="card-footer">
        <div style="display:flex;gap:0.4rem;align-items:center">
          <span class="badge ${statusClass}">${statusIcon} ${escHtml(sub.status)}</span>
          <span class="card-time">🕒 ${formatDate(sub.timestamp)}</span>
        </div>
        <div class="card-actions">
          <button class="status-toggle-btn" data-id="${sub.id}" title="${toggleTitle}" aria-label="${toggleTitle}">${toggleEmoji}</button>
          <button class="btn btn-danger edit-btn" data-id="${sub.id}" aria-label="Edit submission">✏️ Edit</button>
          <button class="btn btn-danger delete-btn" data-id="${sub.id}" aria-label="Delete submission">🗑️</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Attach card event listeners
  grid.querySelectorAll('.delete-btn').forEach(btn => {
    on(btn, 'click', () => openConfirmModal(btn.dataset.id));
  });
  grid.querySelectorAll('.edit-btn').forEach(btn => {
    on(btn, 'click', () => openEditModal(btn.dataset.id));
  });
  grid.querySelectorAll('.status-toggle-btn').forEach(btn => {
    on(btn, 'click', () => toggleStatus(btn.dataset.id));
  });
  grid.querySelectorAll('.copy-email-btn').forEach(btn => {
    on(btn, 'click', () => {
      navigator.clipboard.writeText(btn.dataset.email).then(() => {
        showToast('📋 Email copied to clipboard!', 'info');
      });
    });
  });
}

/* ---- Search ---- */
on($('search-input'), 'input', (e) => {
  searchQuery = e.target.value.trim();
  renderSubmissions();
});

/* ---- Category Filter ---- */
document.querySelectorAll('[data-filter]').forEach(btn => {
  on(btn, 'click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderSubmissions();
  });
});

/* ---- Status Filter ---- */
document.querySelectorAll('[data-status]').forEach(btn => {
  on(btn, 'click', () => {
    document.querySelectorAll('[data-status]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentStatus = btn.dataset.status;
    renderSubmissions();
  });
});

/* ---- Toggle Status ---- */
function toggleStatus(id) {
  const subs = getSubmissions();
  const idx = subs.findIndex(s => s.id === id);
  if (idx === -1) return;
  subs[idx].status = subs[idx].status === 'Resolved' ? 'Pending' : 'Resolved';
  saveSubmissions(subs);
  renderSubmissions();
  showToast(`Status updated to ${subs[idx].status}`, 'info');
}

/* ---- Delete (Confirm Modal) ---- */
function openConfirmModal(id) {
  deleteTargetId = id;
  const overlay = $('confirm-overlay');
  if (overlay) overlay.hidden = false;
}

function closeConfirmModal() {
  deleteTargetId = null;
  const overlay = $('confirm-overlay');
  if (overlay) overlay.hidden = true;
}

on($('confirm-delete-btn'), 'click', () => {
  if (!deleteTargetId) return;
  const subs = getSubmissions().filter(s => s.id !== deleteTargetId);
  saveSubmissions(subs);
  closeConfirmModal();
  renderSubmissions();
  showToast('🗑️ Submission deleted', 'error');
});

on($('confirm-cancel-btn'), 'click', closeConfirmModal);
on($('confirm-close-btn'), 'click', closeConfirmModal);
on($('confirm-overlay'), 'click', (e) => { if (e.target === $('confirm-overlay')) closeConfirmModal(); });

/* ---- Edit Modal ---- */
function openEditModal(id) {
  const subs = getSubmissions();
  const sub = subs.find(s => s.id === id);
  if (!sub) return;
  editTargetId = id;

  $('edit-name').value = sub.name;
  $('edit-email').value = sub.email;
  $('edit-category').value = sub.category;
  $('edit-message').value = sub.message;

  // Clear validation state
  ['edit-name', 'edit-email', 'edit-message'].forEach(fid => {
    const el = $(fid);
    if (el) { el.classList.remove('error', 'valid'); }
  });
  ['edit-error-name', 'edit-error-email', 'edit-error-message'].forEach(eid => {
    const el = $(eid);
    if (el) el.classList.remove('show');
  });

  const overlay = $('modal-overlay');
  if (overlay) overlay.hidden = false;
  $('edit-name').focus();
}

function closeEditModal() {
  editTargetId = null;
  const overlay = $('modal-overlay');
  if (overlay) overlay.hidden = true;
}

on($('modal-close-btn'), 'click', closeEditModal);
on($('modal-cancel-btn'), 'click', closeEditModal);
on($('modal-overlay'), 'click', (e) => { if (e.target === $('modal-overlay')) closeEditModal(); });

on($('modal-save-btn'), 'click', () => {
  const name = $('edit-name')?.value.trim();
  const email = $('edit-email')?.value.trim();
  const category = $('edit-category')?.value;
  const message = $('edit-message')?.value.trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  if (!name) {
    $('edit-name').classList.add('error');
    $('edit-error-name').classList.add('show');
    valid = false;
  } else {
    $('edit-name').classList.remove('error');
    $('edit-error-name').classList.remove('show');
  }
  if (!email || !emailRe.test(email)) {
    $('edit-email').classList.add('error');
    $('edit-error-email').classList.add('show');
    valid = false;
  } else {
    $('edit-email').classList.remove('error');
    $('edit-error-email').classList.remove('show');
  }
  if (!message) {
    $('edit-message').classList.add('error');
    $('edit-error-message').classList.add('show');
    valid = false;
  } else {
    $('edit-message').classList.remove('error');
    $('edit-error-message').classList.remove('show');
  }

  if (!valid) return;

  const subs = getSubmissions();
  const idx = subs.findIndex(s => s.id === editTargetId);
  if (idx === -1) return;

  subs[idx] = { ...subs[idx], name, email, category, message };
  saveSubmissions(subs);
  closeEditModal();
  renderSubmissions();
  showToast('✏️ Submission updated successfully!', 'success');
});

/* ---- Clear All ---- */
on($('clear-all-btn'), 'click', () => {
  if (!confirm('⚠️ Delete ALL submissions? This cannot be undone.')) return;
  saveSubmissions([]);
  renderSubmissions();
  showToast('🗑️ All submissions cleared', 'error');
});

/* ---- Export CSV ---- */
on($('export-csv-btn'), 'click', () => {
  const subs = getFilteredSubmissions();
  if (!subs.length) { showToast('No submissions to export', 'error'); return; }
  const headers = ['ID', 'Name', 'Email', 'Category', 'Message', 'Status', 'Timestamp'];
  const rows = subs.map(s => [
    s.id, `"${s.name}"`, `"${s.email}"`, `"${s.category}"`,
    `"${s.message.replace(/"/g, '""')}"`, s.status, s.timestamp
  ].join(','));
  const csv = [headers.join(','), ...rows].join('\n');
  downloadFile(csv, 'lifebridge_submissions.csv', 'text/csv');
  showToast('📥 CSV exported!', 'success');
});

/* ---- Export JSON ---- */
on($('export-json-btn'), 'click', () => {
  const subs = getFilteredSubmissions();
  if (!subs.length) { showToast('No submissions to export', 'error'); return; }
  const json = JSON.stringify(subs, null, 2);
  downloadFile(json, 'lifebridge_submissions.json', 'application/json');
  showToast('📤 JSON exported!', 'success');
});

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

/* ---- Init Submissions Page ---- */
if ($('submissions-grid')) {
  renderSubmissions();
}

/* ---- Keyboard Escape to close modals ---- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeEditModal();
    closeConfirmModal();
  }
});
