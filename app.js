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
    phone: '+91 98765 43210',
    address: 'City Hospital, ICU Ward 3, Pune',
    category: 'Blood Donation',
    message: 'Urgent! Need O-positive blood donor for an emergency heart surgery at City Hospital. Please contact as soon as possible.',
    status: 'Pending',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 'rep_1',
        name: 'Rahul Verma',
        phone: '+91 98111 22334',
        message: 'I am O+ donor and live 15 mins away from City Hospital. Heading over right now!',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'lb_mock_2',
    name: 'Amit Patel',
    email: 'amit.patel92@example.com',
    phone: '+91 91234 56789',
    address: 'Sector 14, Near Apollo Pharmacy, Mumbai',
    category: 'Medicine Supply',
    message: 'Looking for key prescription medicines for post-covid care that are currently out of stock in local pharmacies. Any help or leads appreciated.',
    status: 'Resolved',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 'rep_2',
        name: 'Dr. Neha Kulkarni',
        phone: '+91 98333 44556',
        message: 'Medicines arranged from central stock and delivered to patient.',
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'lb_mock_3',
    name: 'Sister Clara',
    email: 'clara.helpers@example.com',
    phone: '+91 94567 89012',
    address: 'St. Jude Community Hall, North Sector, Delhi',
    category: 'Volunteer Assistance',
    message: 'Need two volunteers to help distribute hot meals and blankets to elderly residents in the northern sector this weekend.',
    status: 'Pending',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    replies: []
  },
  {
    id: 'lb_mock_4',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@example.com',
    phone: '+91 97890 12345',
    address: 'General Medical Center, Blood Bank, Bengaluru',
    category: 'Blood Donation',
    message: 'A+ blood required for thalassemia patient\'s monthly transfusion. Hospital: General Medical Center. Thank you.',
    status: 'Pending',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 'rep_3',
        name: 'Sunil Rao',
        phone: '+91 99001 22334',
        message: 'Verified A+ donor. Scheduled appointment with hospital blood bank for 3 PM.',
        timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString()
      }
    ]
  },
  {
    id: 'lb_mock_5',
    name: 'Vikram Singh',
    email: 'vikram.s@example.com',
    phone: '+91 93456 78901',
    address: 'Near Central Park Gate 2, Jaipur',
    category: 'Other',
    message: 'Lost medical prescription file near Central Park. Contains important historical diagnostic reports. Please return if found.',
    status: 'Resolved',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    replies: []
  }
];

function getSubmissions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_DATA));
      return MOCK_DATA;
    }
    const parsed = JSON.parse(raw) || [];
    // Ensure all items have phone, address, and replies array
    return parsed.map((s, i) => ({
      ...s,
      phone: s.phone || (MOCK_DATA[i]?.phone || '+91 98765 00000'),
      address: s.address || (MOCK_DATA[i]?.address || 'Local Community Ward'),
      replies: Array.isArray(s.replies) ? s.replies : []
    }));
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
    phone: { input: $('input-phone'), error: $('error-phone') },
    address: { input: $('input-address'), error: $('error-address') },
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
    const totalFields = Object.keys(fields).length;
    const filled = Object.values(fields).filter(f => f.input && f.input.value.trim()).length;
    const pct = Math.round((filled / totalFields) * 100);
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
    if (!input || !error) return true;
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
    if (key === 'phone') {
      const phoneDigits = input.value.replace(/\D/g, '');
      if (!input.value.trim()) { valid = false; msg = '⚠️ Phone number cannot be empty'; }
      else if (phoneDigits.length < 10) { valid = false; msg = '⚠️ Please enter a valid 10-digit phone number'; }
    }
    if (key === 'address') {
      if (!input.value.trim()) { valid = false; msg = '⚠️ Location or hospital cannot be empty'; }
      else if (input.value.trim().length < 3) { valid = false; msg = '⚠️ Please enter a valid location'; }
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
      const firstError = Object.values(fields).find(f => f.input && f.input.classList.contains('error'));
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
        phone: fields.phone.input.value.trim(),
        address: fields.address.input.value.trim(),
        category: fields.category.input.value,
        message: fields.message.input.value.trim(),
        status: 'Pending',
        timestamp: new Date().toISOString(),
        replies: []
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
let replyTargetId = null;

function getFilteredSubmissions() {
  let data = getSubmissions();

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    data = data.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      (s.phone && s.phone.toLowerCase().includes(q)) ||
      (s.address && s.address.toLowerCase().includes(q)) ||
      s.message.toLowerCase().includes(q)
    );
  }
  if (currentFilter !== 'all') {
    data = data.filter(s => s.category === currentFilter);
  }
  if (currentStatus !== 'all') {
    if (currentStatus === 'HasReplies') {
      data = data.filter(s => Array.isArray(s.replies) && s.replies.length > 0);
    } else {
      data = data.filter(s => s.status === currentStatus);
    }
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

    const cleanPhone = (sub.phone || '').replace(/[^\d+]/g, '');
    const waPhone = cleanPhone.replace(/\+/g, '');
    const replies = Array.isArray(sub.replies) ? sub.replies : [];
    const repliesCount = replies.length;

    // Build timeline of replies
    let repliesTimelineHtml = '';
    if (repliesCount > 0) {
      repliesTimelineHtml = replies.map(r => `
        <div class="reply-bubble">
          <div class="reply-bubble-header">
            <span class="reply-bubble-author">👤 <strong>${escHtml(r.name)}</strong></span>
            <a href="tel:${escHtml((r.phone || '').replace(/[^\d+]/g, ''))}" class="reply-bubble-contact" title="Call ${escHtml(r.name)}">📞 ${escHtml(r.phone || '')}</a>
          </div>
          <div class="reply-bubble-msg">${escHtml(r.message)}</div>
          <div class="reply-bubble-time">🕒 ${formatDate(r.timestamp)}</div>
        </div>
      `).join('');
    } else {
      repliesTimelineHtml = `<div class="empty-replies-msg">No replies yet. Click "✍️ Reply on Web" to offer help directly!</div>`;
    }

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

      <!-- Contact & Location Meta -->
      <div class="card-meta">
        <div class="card-meta-row">
          <span class="card-meta-icon">📱</span>
          <span class="card-meta-text"><strong>Phone:</strong> <span class="card-meta-highlight">${escHtml(sub.phone || 'N/A')}</span></span>
          ${sub.phone ? `<button class="copy-email-btn copy-phone-btn" data-phone="${escHtml(sub.phone)}" title="Copy Phone Number" aria-label="Copy phone number">📋</button>` : ''}
        </div>
        <div class="card-meta-row">
          <span class="card-meta-icon">📍</span>
          <span class="card-meta-text"><strong>Location:</strong> ${escHtml(sub.address || 'Local Community Ward')}</span>
        </div>
      </div>

      <!-- Message Details -->
      <div class="card-message">${escHtml(sub.message)}</div>

      <!-- Direct Contact & Actions Bar -->
      <div class="card-contact-bar">
        ${cleanPhone ? `<a href="tel:${cleanPhone}" class="quick-btn quick-btn-call" title="Call ${escHtml(sub.name)}">📞 Call</a>` : ''}
        ${waPhone ? `<a href="https://wa.me/${waPhone}?text=${encodeURIComponent(`Hi ${sub.name}, I saw your request on LifeBridge regarding ${sub.category}. I would like to offer help.`)}" target="_blank" rel="noopener noreferrer" class="quick-btn quick-btn-wa" title="Chat on WhatsApp">💬 WhatsApp</a>` : ''}
        <a href="mailto:${escHtml(sub.email)}?subject=${encodeURIComponent(`LifeBridge Support: ${sub.category}`)}&body=${encodeURIComponent(`Hi ${sub.name},\n\nI saw your LifeBridge emergency request:\n"${sub.message}"\n\nI can help you with...\n`)}" class="quick-btn quick-btn-email" title="Send Email">✉️ Email</a>
        <button class="quick-btn quick-btn-offer btn-toggle-inline-reply" data-id="${sub.id}" title="Reply directly on web">✍️ Reply (${repliesCount})</button>
      </div>

      <!-- Dedicated In-Page Reply Section -->
      <div class="card-reply-section" id="reply-section-${sub.id}">
        <div class="reply-section-header">
          <div class="reply-section-title">
            <span>💬 Discussion & Replies</span>
            <span class="replies-count-badge">${repliesCount} ${repliesCount === 1 ? 'Response' : 'Responses'}</span>
          </div>
          <button class="toggle-reply-form-btn" data-id="${sub.id}" id="toggle-btn-${sub.id}">
            ✍️ Reply on Web
          </button>
        </div>

        <!-- Inline Reply Form (Directly on this web page) -->
        <div class="inline-reply-form" id="inline-form-${sub.id}" style="display:none;">
          <div class="inline-form-row">
            <input type="text" id="inline-name-${sub.id}" placeholder="Your Name (e.g. Dr. Aryan / Rahul)" class="inline-input" autocomplete="name" />
            <input type="tel" id="inline-phone-${sub.id}" placeholder="Your Phone (e.g. +91 98765 43210)" class="inline-input" autocomplete="tel" />
          </div>
          <textarea id="inline-msg-${sub.id}" placeholder="What help can you provide or write your reply here..." class="inline-textarea" rows="2"></textarea>
          <div class="inline-form-footer">
            <button class="btn btn-outline btn-xs cancel-inline-btn" data-id="${sub.id}">Cancel</button>
            <button class="btn btn-primary btn-xs send-inline-btn" data-id="${sub.id}">🚀 Post Reply</button>
          </div>
        </div>

        <!-- Community Replies Timeline -->
        <div class="replies-timeline" id="replies-timeline-${sub.id}">
          ${repliesTimelineHtml}
        </div>
      </div>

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
  grid.querySelectorAll('.reply-btn').forEach(btn => {
    on(btn, 'click', () => openReplyModal(btn.dataset.id));
  });

  // Toggle inline reply form on the web page
  grid.querySelectorAll('.toggle-reply-form-btn, .btn-toggle-inline-reply').forEach(btn => {
    on(btn, 'click', () => {
      const id = btn.dataset.id;
      const form = $(`inline-form-${id}`);
      if (!form) return;
      const isHidden = form.style.display === 'none' || form.style.display === '';
      form.style.display = isHidden ? 'block' : 'none';
      const toggleBtn = $(`toggle-btn-${id}`);
      if (isHidden) {
        $(`inline-name-${id}`)?.focus();
        if (toggleBtn) toggleBtn.classList.add('active');
      } else {
        if (toggleBtn) toggleBtn.classList.remove('active');
      }
    });
  });

  // Cancel inline reply
  grid.querySelectorAll('.cancel-inline-btn').forEach(btn => {
    on(btn, 'click', () => {
      const id = btn.dataset.id;
      const form = $(`inline-form-${id}`);
      if (form) form.style.display = 'none';
      const toggleBtn = $(`toggle-btn-${id}`);
      if (toggleBtn) toggleBtn.classList.remove('active');
    });
  });

  // Send inline reply right on the same web page
  grid.querySelectorAll('.send-inline-btn').forEach(btn => {
    on(btn, 'click', () => {
      const id = btn.dataset.id;
      const nameInput = $(`inline-name-${id}`);
      const phoneInput = $(`inline-phone-${id}`);
      const msgInput = $(`inline-msg-${id}`);

      const name = nameInput?.value.trim();
      const phone = phoneInput?.value.trim();
      const message = msgInput?.value.trim();

      if (!name) {
        showToast('⚠️ Please enter your name', 'error');
        nameInput?.focus();
        return;
      }
      const phoneDigits = (phone || '').replace(/\D/g, '');
      if (!phone || phoneDigits.length < 10) {
        showToast('⚠️ Please enter a valid 10-digit phone number', 'error');
        phoneInput?.focus();
        return;
      }
      if (!message || message.length < 3) {
        showToast('⚠️ Please enter your reply message', 'error');
        msgInput?.focus();
        return;
      }

      const subs = getSubmissions();
      const idx = subs.findIndex(s => s.id === id);
      if (idx === -1) return;

      if (!Array.isArray(subs[idx].replies)) {
        subs[idx].replies = [];
      }

      subs[idx].replies.unshift({
        id: 'rep_' + Date.now(),
        name,
        phone,
        message,
        timestamp: new Date().toISOString()
      });

      saveSubmissions(subs);
      renderSubmissions();
      showToast('💬 Reply posted directly on this request!', 'success');
    });
  });

  grid.querySelectorAll('.status-toggle-btn').forEach(btn => {
    on(btn, 'click', () => toggleStatus(btn.dataset.id));
  });
  grid.querySelectorAll('.copy-email-btn').forEach(btn => {
    if (btn.classList.contains('copy-phone-btn')) {
      on(btn, 'click', () => {
        navigator.clipboard.writeText(btn.dataset.phone).then(() => {
          showToast('📱 Phone number copied to clipboard!', 'info');
        });
      });
    } else {
      on(btn, 'click', () => {
        navigator.clipboard.writeText(btn.dataset.email).then(() => {
          showToast('📋 Email copied to clipboard!', 'info');
        });
      });
    }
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

  $('edit-name').value = sub.name || '';
  $('edit-email').value = sub.email || '';
  if ($('edit-phone')) $('edit-phone').value = sub.phone || '';
  if ($('edit-address')) $('edit-address').value = sub.address || '';
  $('edit-category').value = sub.category;
  $('edit-message').value = sub.message || '';

  // Clear validation state
  ['edit-name', 'edit-email', 'edit-phone', 'edit-address', 'edit-message'].forEach(fid => {
    const el = $(fid);
    if (el) { el.classList.remove('error', 'valid'); }
  });
  ['edit-error-name', 'edit-error-email', 'edit-error-phone', 'edit-error-address', 'edit-error-message'].forEach(eid => {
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
  const phone = $('edit-phone')?.value.trim();
  const address = $('edit-address')?.value.trim();
  const category = $('edit-category')?.value;
  const message = $('edit-message')?.value.trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  if (!name) {
    $('edit-name')?.classList.add('error');
    $('edit-error-name')?.classList.add('show');
    valid = false;
  } else {
    $('edit-name')?.classList.remove('error');
    $('edit-error-name')?.classList.remove('show');
  }

  if (!email || !emailRe.test(email)) {
    $('edit-email')?.classList.add('error');
    $('edit-error-email')?.classList.add('show');
    valid = false;
  } else {
    $('edit-email')?.classList.remove('error');
    $('edit-error-email')?.classList.remove('show');
  }

  const phoneDigits = (phone || '').replace(/\D/g, '');
  if (!phone || phoneDigits.length < 10) {
    $('edit-phone')?.classList.add('error');
    $('edit-error-phone')?.classList.add('show');
    valid = false;
  } else {
    $('edit-phone')?.classList.remove('error');
    $('edit-error-phone')?.classList.remove('show');
  }

  if (!address || address.length < 3) {
    $('edit-address')?.classList.add('error');
    $('edit-error-address')?.classList.add('show');
    valid = false;
  } else {
    $('edit-address')?.classList.remove('error');
    $('edit-error-address')?.classList.remove('show');
  }

  if (!message) {
    $('edit-message')?.classList.add('error');
    $('edit-error-message')?.classList.add('show');
    valid = false;
  } else {
    $('edit-message')?.classList.remove('error');
    $('edit-error-message')?.classList.remove('show');
  }

  if (!valid) return;

  const subs = getSubmissions();
  const idx = subs.findIndex(s => s.id === editTargetId);
  if (idx === -1) return;

  subs[idx] = { ...subs[idx], name, email, phone, address, category, message };
  saveSubmissions(subs);
  closeEditModal();
  renderSubmissions();
  showToast('✏️ Submission updated successfully!', 'success');
});

/* ---- Offer Help / Reply Modal ---- */
function openReplyModal(id) {
  const subs = getSubmissions();
  const sub = subs.find(s => s.id === id);
  if (!sub) return;
  replyTargetId = id;

  const summary = $('reply-target-summary');
  if (summary) {
    summary.innerHTML = `
      <div>Responding to <strong>${escHtml(sub.name)}</strong> · <span class="badge ${badgeClass(sub.category)}">${escHtml(sub.category)}</span></div>
      <div style="font-size:0.78rem;margin-top:0.35rem;color:var(--text-muted)">📍 Location: <strong>${escHtml(sub.address || 'Local Community')}</strong> · 📱 Requester Phone: <strong>${escHtml(sub.phone || 'N/A')}</strong></div>
    `;
  }

  $('reply-name').value = '';
  $('reply-phone').value = '';
  $('reply-message').value = '';

  ['reply-name', 'reply-phone', 'reply-message'].forEach(fid => {
    const el = $(fid);
    if (el) { el.classList.remove('error', 'valid'); }
  });
  ['reply-error-name', 'reply-error-phone', 'reply-error-message'].forEach(eid => {
    const el = $(eid);
    if (el) el.classList.remove('show');
  });

  const overlay = $('reply-overlay');
  if (overlay) overlay.hidden = false;
  $('reply-name')?.focus();
}

function closeReplyModal() {
  replyTargetId = null;
  const overlay = $('reply-overlay');
  if (overlay) overlay.hidden = true;
}

on($('reply-close-btn'), 'click', closeReplyModal);
on($('reply-cancel-btn'), 'click', closeReplyModal);
on($('reply-overlay'), 'click', (e) => { if (e.target === $('reply-overlay')) closeReplyModal(); });

on($('reply-submit-btn'), 'click', () => {
  const name = $('reply-name')?.value.trim();
  const phone = $('reply-phone')?.value.trim();
  const message = $('reply-message')?.value.trim();
  let valid = true;

  if (!name) {
    $('reply-name')?.classList.add('error');
    $('reply-error-name')?.classList.add('show');
    valid = false;
  } else {
    $('reply-name')?.classList.remove('error');
    $('reply-error-name')?.classList.remove('show');
  }

  const phoneDigits = (phone || '').replace(/\D/g, '');
  if (!phone || phoneDigits.length < 10) {
    $('reply-phone')?.classList.add('error');
    $('reply-error-phone')?.classList.add('show');
    valid = false;
  } else {
    $('reply-phone')?.classList.remove('error');
    $('reply-error-phone')?.classList.remove('show');
  }

  if (!message) {
    $('reply-message')?.classList.add('error');
    $('reply-error-message')?.classList.add('show');
    valid = false;
  } else {
    $('reply-message')?.classList.remove('error');
    $('reply-error-message')?.classList.remove('show');
  }

  if (!valid) return;

  const subs = getSubmissions();
  const idx = subs.findIndex(s => s.id === replyTargetId);
  if (idx === -1) return;

  if (!Array.isArray(subs[idx].replies)) {
    subs[idx].replies = [];
  }

  subs[idx].replies.unshift({
    id: 'rep_' + Date.now(),
    name,
    phone,
    message,
    timestamp: new Date().toISOString()
  });

  saveSubmissions(subs);
  closeReplyModal();
  renderSubmissions();
  showToast('🤝 Offer of help recorded! Thank you for supporting your community.', 'success');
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
  const headers = ['ID', 'Name', 'Email', 'Phone', 'Location', 'Category', 'Message', 'Replies Count', 'Status', 'Timestamp'];
  const rows = subs.map(s => [
    s.id,
    `"${s.name}"`,
    `"${s.email}"`,
    `"${s.phone || ''}"`,
    `"${(s.address || '').replace(/"/g, '""')}"`,
    `"${s.category}"`,
    `"${s.message.replace(/"/g, '""')}"`,
    Array.isArray(s.replies) ? s.replies.length : 0,
    s.status,
    s.timestamp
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
    closeReplyModal();
  }
});
