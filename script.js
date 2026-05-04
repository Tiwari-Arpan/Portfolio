// ===== TAB SWITCHING =====
const fileToLang = {
  home: 'TypeScript React',
  about: 'HTML',
  projects: 'JavaScript',
  skills: 'JSON',
  experience: 'Java',
  contact: 'CSS'
};

const fileToName = {
  home: 'home.tsx',
  about: 'about.html',
  projects: 'projects.js',
  skills: 'skills.json',
  experience: 'experience.java',
  contact: 'contact.css'
};

const fileToIcon = {
  home: '<i class="fa-brands fa-react file-icon icon-react"></i>',
  about: '<i class="fa-brands fa-html5 file-icon icon-html"></i>',
  projects: '<i class="fa-brands fa-js file-icon icon-js"></i>',
  skills: '<i class="fa-brands fa-js file-icon icon-json"></i>',
  experience: '<i class="fa-brands fa-java file-icon icon-java"></i>',
  contact: '<i class="fa-brands fa-css3-alt file-icon icon-css"></i>'
};

let openTabs = ['home'];
let activeTab = 'home';

function switchTab(tabName) {
  // Add to open tabs if not already open
  if (!openTabs.includes(tabName)) {
    openTabs.push(tabName);
  }
  activeTab = tabName;

  // Update pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + tabName);
  if (page) page.classList.add('active');

  // Update file tree
  document.querySelectorAll('.file-item').forEach(f => f.classList.remove('active'));
  const fileItem = document.querySelector(`.file-item[data-tab="${tabName}"]`);
  if (fileItem) fileItem.classList.add('active');

  // Rebuild tabs
  renderTabs();

  // Update breadcrumb
  document.getElementById('breadcrumb-file').textContent = fileToName[tabName] || tabName;

  // Update status bar language
  document.getElementById('status-lang').textContent = fileToLang[tabName] || '';

  // Animate skill bars if skills page
  if (tabName === 'skills') animateSkillBars();

  // Generate line numbers
  generateLineNumbers(tabName);
}

function renderTabs() {
  const tabsBar = document.querySelector('.tabs-bar');
  tabsBar.innerHTML = '';
  openTabs.forEach(t => {
    const tab = document.createElement('div');
    tab.className = 'tab' + (t === activeTab ? ' active' : '');
    tab.dataset.tab = t;
    tab.innerHTML = `${fileToIcon[t]}<span>${fileToName[t]}</span><span class="tab-close" onclick="event.stopPropagation(); closeTab('${t}')">&times;</span>`;
    tab.onclick = () => switchTab(t);
    tabsBar.appendChild(tab);
  });
}

function closeTab(tabName) {
  if (openTabs.length <= 1) return;
  const idx = openTabs.indexOf(tabName);
  openTabs = openTabs.filter(t => t !== tabName);
  if (activeTab === tabName) {
    const newIdx = Math.min(idx, openTabs.length - 1);
    switchTab(openTabs[newIdx]);
  } else {
    renderTabs();
  }
}

// ===== SIDEBAR TOGGLE =====
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('collapsed');
}

// ===== LINE NUMBERS =====
function generateLineNumbers(tabName) {
  const container = document.getElementById('lines-' + tabName);
  if (!container) return;
  const page = document.getElementById('page-' + tabName);
  const content = page.querySelector('.page-content');
  if (!content) return;

  requestAnimationFrame(() => {
    const height = Math.max(content.scrollHeight, 600);
    const lines = Math.floor(height / 22);
    let html = '';
    for (let i = 1; i <= lines; i++) {
      html += i + '<br>';
    }
    container.innerHTML = html;
  });
}

// ===== TYPING ANIMATION =====
const phrases = [
  'Building production-grade backend systems ☕',
  'Exploring cloud-native architecture ☁️',
  'Shipping code that handles 12K+ orders 🚀',
  'Spring Boot enthusiast & API craftsman 🛠️',
  'Chess player & problem solver ♟️'
];

let phraseIdx = 0, charIdx = 0, isDeleting = false;
const typingEl = document.getElementById('typing-text');

function typeWriter() {
  if (!typingEl) return;
  const current = phrases[phraseIdx];

  if (!isDeleting) {
    typingEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(typeWriter, 2000);
      return;
    }
    setTimeout(typeWriter, 60);
  } else {
    typingEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typeWriter, 400);
      return;
    }
    setTimeout(typeWriter, 30);
  }
}

// ===== SKILL BAR ANIMATION =====
function animateSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  fills.forEach(fill => { fill.style.width = '0%'; });
  setTimeout(() => {
    fills.forEach(fill => {
      const w = fill.getAttribute('data-width');
      fill.style.width = w + '%';
    });
  }, 100);
}

// ===== FORM HANDLER =====
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
  btn.style.background = '#28c840';
  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    btn.style.background = '';
    e.target.reset();
  }, 2500);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderTabs();
  generateLineNumbers('home');
  typeWriter();
});
