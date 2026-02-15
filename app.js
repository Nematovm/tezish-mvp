// ===== PAGE NAVIGATION =====
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }
}

// ===== REGISTER ROLE SELECTION =====
function gotoRegister(role) {
  showPage('register');
  // Pre-highlight if came from hero buttons
  if (role) {
    const card = document.querySelector(`.role-card.${role}`);
    if (card) card.style.borderColor = role === 'worker' ? 'var(--green)' : 'var(--blue)';
  }
}

function startFlow(role) {
  if (role === 'worker') {
    showPage('worker-flow');
    goToWorkerStep(1);
  } else {
    showPage('employer-flow');
    goToEmployerStep(1);
  }
}

// ===== WORKER FLOW =====
let currentWorkerStep = 1;
const workerTotalSteps = 6;
const workerExpSelected = { value: null };

function goToWorkerStep(step) {
  // Hide all panels
  document.querySelectorAll('#worker-flow .step-panel').forEach(p => p.classList.remove('active'));
  // Show target
  const panel = document.getElementById(`w-step-${step}`);
  if (panel) panel.classList.add('active');

  currentWorkerStep = step;

  // Update progress bar
  const pct = Math.round((step / workerTotalSteps) * 100);
  document.getElementById('worker-bar').style.width = pct + '%';
  document.getElementById('worker-progress').textContent = `${step} / ${workerTotalSteps}`;

  // Update back button behavior
  document.getElementById('worker-back-btn').onclick = () => {
    if (step > 1) {
      goToWorkerStep(step - 1);
    } else {
      showPage('register');
    }
  };
}

function workerNext(nextStep) {
  // Basic validation
  if (nextStep === 2 && !getVal('w-name')) {
    shake('w-name');
    return;
  }
  if (nextStep === 3 && !getVal('w-phone')) {
    shake('w-phone');
    return;
  }
  if (nextStep === 4 && !getVal('w-city')) {
    shake('w-city');
    return;
  }
  goToWorkerStep(nextStep);
}

// ===== EMPLOYER FLOW =====
let currentEmployerStep = 1;
const employerTotalSteps = 4;

function goToEmployerStep(step) {
  document.querySelectorAll('#employer-flow .step-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById(`e-step-${step}`);
  if (panel) panel.classList.add('active');

  currentEmployerStep = step;

  const pct = Math.round((step / employerTotalSteps) * 100);
  document.getElementById('employer-bar').style.width = pct + '%';
  document.getElementById('employer-progress').textContent = `${step} / ${employerTotalSteps}`;

  document.getElementById('employer-back-btn').onclick = () => {
    if (step > 1) {
      goToEmployerStep(step - 1);
    } else {
      showPage('register');
    }
  };
}

function employerNext(nextStep) {
  if (nextStep === 2 && !getVal('e-name')) {
    shake('e-name');
    return;
  }
  if (nextStep === 3 && !getVal('e-phone')) {
    shake('e-phone');
    return;
  }
  if (nextStep === 4 && !getVal('e-city')) {
    shake('e-city');
    return;
  }
  goToEmployerStep(nextStep);
}

// ===== DASHBOARDS =====
function showWorkerDashboard() {
  const name = getVal('w-name') || 'Foydalanuvchi';
  document.getElementById('dash-worker-name').textContent = name.split(' ')[0];
  showPage('worker-dashboard');
  switchTabById('near-jobs', document.querySelector('#worker-dashboard .tab'));
}

function showEmployerDashboard() {
  const name = getVal('e-name') || 'Kompaniya';
  document.getElementById('dash-employer-name').textContent = name.split(' ')[0];
  showPage('employer-dashboard');
  switchTabById('my-jobs', document.querySelector('#employer-dashboard .tab'));
}

// ===== TAB SWITCHING =====
function switchTab(btn, contentId) {
  // Find parent dashboard
  const dashboard = btn.closest('.page');
  // Deactivate all tabs and contents in this dashboard
  dashboard.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  dashboard.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  // Activate clicked
  btn.classList.add('active');
  const content = document.getElementById(contentId);
  if (content) content.classList.add('active');
}

function switchTabById(contentId, firstTab) {
  if (!firstTab) return;
  const dashboard = firstTab.closest('.page');
  dashboard.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  dashboard.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  firstTab.classList.add('active');
  const content = document.getElementById(contentId);
  if (content) content.classList.add('active');
}

// ===== SKILL TAGS =====
function toggleTag(el) {
  el.classList.toggle('selected');
}

// ===== EXPERIENCE SELECTION =====
function selectExp(el, value) {
  document.querySelectorAll('.exp-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  workerExpSelected.value = value;
}

// ===== FILE UPLOAD =====
function showFileName(input, targetId) {
  const nameEl = document.getElementById(targetId);
  if (input.files && input.files[0]) {
    const name = input.files[0].name;
    nameEl.textContent = '✅ ' + name;
    nameEl.style.color = 'var(--green)';
  }
}

// ===== MODALS =====
function showWorkerProfile() {
  document.getElementById('worker-profile-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function showAddJobModal() {
  document.getElementById('add-job-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  if (event.target.classList.contains('modal-overlay')) {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
  }
}

function closeModalById(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

// ===== APPLY JOB =====
function applyJob(btn) {
  btn.textContent = '✅ Ariza berildi';
  btn.style.background = '#15803D';
  btn.disabled = true;
  btn.style.opacity = '0.85';

  // Animate
  btn.classList.add('applied');

  // Update my-applies tab with animation
  const jobCard = btn.closest('.job-card');
  const jobTitle = jobCard.querySelector('h3').textContent;
  addToMyApplies(jobTitle);

  showToast('✅ Ariza muvaffaqiyatli berildi!');
}

function addToMyApplies(title) {
  const container = document.getElementById('my-applies');
  const empty = container.querySelector('.empty-state');
  if (empty) empty.remove();

  const card = document.createElement('div');
  card.className = 'job-card';
  card.innerHTML = `
    <div class="job-top">
      <span class="job-badge" style="background:var(--green-light);color:var(--green)">✅ Ariza berildi</span>
    </div>
    <h3>${title}</h3>
    <p style="color:var(--gray);font-size:13px">Ish beruvchi sizning profilingizni ko'rib chiqmoqda</p>
  `;
  card.style.animation = 'fadeIn 0.3s ease';
  container.appendChild(card);
}

// ===== EMPLOYER: SHOW APPLICATIONS =====
function showApplications() {
  const dashboard = document.getElementById('employer-dashboard');
  const tabs = dashboard.querySelectorAll('.tab');
  tabs.forEach(t => t.classList.remove('active'));
  dashboard.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

  // Find applications tab button (index 1)
  tabs[1].classList.add('active');
  document.getElementById('applications').classList.add('active');
}

// ===== TOAST NOTIFICATION =====
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 90px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--dark);
      color: white;
      padding: 12px 24px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 600;
      z-index: 999;
      font-family: 'Manrope', sans-serif;
      white-space: nowrap;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      transition: opacity 0.3s;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

// ===== SHAKE ANIMATION (validation) =====
function shake(inputId) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.style.borderColor = '#DC2626';
  el.style.animation = 'none';
  setTimeout(() => {
    el.style.animation = 'shake 0.4s ease';
  }, 10);

  // Add shake keyframes if not exist
  if (!document.getElementById('shake-style')) {
    const style = document.createElement('style');
    style.id = 'shake-style';
    style.textContent = `
      @keyframes shake {
        0%,100%{transform:translateX(0)}
        20%{transform:translateX(-8px)}
        40%{transform:translateX(8px)}
        60%{transform:translateX(-5px)}
        80%{transform:translateX(5px)}
      }
    `;
    document.head.appendChild(style);
  }

  el.focus();
  setTimeout(() => { el.style.borderColor = ''; el.style.animation = ''; }, 1000);
}

// ===== UTILITY =====
function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

// ===== BOTTOM NAV TABS =====
document.addEventListener('DOMContentLoaded', () => {
  // Setup bottom nav buttons
  document.querySelectorAll('.bottom-nav .nav-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      this.closest('.bottom-nav').querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Initialize landing page
  showPage('landing-page');

  // Scroll reveal for sections
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(section);
  });
});