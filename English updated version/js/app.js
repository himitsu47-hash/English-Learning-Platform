// ============================================
// APP.JS — Main Entry Point
// ============================================

import { state } from './state.js';
import { router } from './router.js';
import { curriculum } from './curriculum.js';
import { renderDashboard } from './dashboard.js';
import { renderLesson } from './lesson.js';
import { renderProfile, renderHistory, renderSettings } from './screens.js';
import { aiService } from './ai-service.js';
import { escapeHtml, showToast } from './utils.js';

// Make curriculum available globally for history screen
window.__curriculum = curriculum;

// ---- Initialize App ----
function initApp() {
  // Apply saved theme
  const theme = state.get('settings.theme') || 'light';
  document.documentElement.setAttribute('data-theme', theme);

  // Check if onboarding needed
  if (!state.get('user.onboarded')) {
    showOnboarding();
    return;
  }

  // Set start date if not set
  if (!state.get('progress.startDate')) {
    state.set('progress.startDate', new Date().toISOString().split('T')[0]);
  }

  // Register routes
  router.register('dashboard', renderDashboard);
  router.register('lesson', renderLesson);
  router.register('profile', renderProfile);
  router.register('history', renderHistory);
  router.register('settings', renderSettings);

  // Initialize router
  router.init('main-content');

  // If no hash, go to dashboard
  if (!window.location.hash) {
    router.navigate('dashboard');
  }

  // Update header stats
  updateHeaderStats();
  state.on('xp', updateHeaderStats);
  state.on('streak', updateHeaderStats);

  // Setup persistent chat FAB
  setupChatFAB();

  // Setup theme toggle in header
  setupThemeToggle();
}

// ---- Onboarding ----
function showOnboarding() {
  const app = document.getElementById('app');
  const avatars = ['🎓', '👨‍🎓', '👩‍🎓', '🧑‍💻', '📚', '🌟', '🦊', '🐱', '🦉', '🐼'];
  let selectedAvatar = '🎓';

  app.innerHTML = `
    <div class="onboarding" id="onboarding">
      <div class="onboarding-emoji">🎓</div>
      <h1 class="onboarding-title">English Mastery</h1>
      <p class="onboarding-subtitle">Master English in 8 weeks with AI-powered lessons, practice, and conversation.</p>
      
      <div class="onboarding-input">
        <input type="text" class="input-field" id="onboard-name" placeholder="What's your name?" style="text-align: center; font-size: var(--text-lg);">
      </div>

      <p class="text-sm text-secondary mb-2">Choose your avatar:</p>
      <div class="avatar-picker" id="avatar-picker">
        ${avatars.map((a, i) => `
          <div class="avatar-option ${i === 0 ? 'selected' : ''}" data-avatar="${a}">${a}</div>
        `).join('')}
      </div>

      <button class="btn btn-primary btn-lg btn-full" id="start-journey-btn" disabled>
        🚀 Start Your Journey
      </button>
    </div>
  `;

  // Avatar selection
  document.querySelectorAll('.avatar-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.avatar-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedAvatar = opt.dataset.avatar;
    });
  });

  // Enable button when name is entered
  const nameInput = document.getElementById('onboard-name');
  const startBtn = document.getElementById('start-journey-btn');
  
  nameInput.addEventListener('input', () => {
    startBtn.disabled = nameInput.value.trim().length === 0;
  });

  startBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (!name) return;

    state.set('user.name', name);
    state.set('user.avatar', selectedAvatar);
    state.set('user.onboarded', true);
    state.set('progress.startDate', new Date().toISOString().split('T')[0]);
    state.set('progress.lastActiveDate', new Date().toISOString().split('T')[0]);

    // Rebuild the app
    app.innerHTML = buildAppShell();
    initApp();
  });
}

// ---- Build App Shell ----
function buildAppShell() {
  const user = state.get('user');
  const theme = state.get('settings.theme');
  
  return `
    <!-- Top Bar -->
    <header class="top-bar">
      <div class="top-bar-left">
        <span class="app-logo">🎓</span>
        <span class="app-name">English Mastery</span>
      </div>
      <div class="top-bar-right">
        <div class="top-bar-stat" id="header-xp">
          <span class="emoji">⭐</span>
          <span id="header-xp-val">0</span>
        </div>
        <div class="top-bar-stat streak-stat" id="header-streak">
          <span class="emoji">🔥</span>
          <span id="header-streak-val">0</span>
        </div>
        <button class="theme-toggle" id="theme-btn" title="Toggle theme">
          ${theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>

    <!-- Main Content -->
    <main id="main-content"></main>

    <!-- Bottom Navigation -->
    <nav class="bottom-nav">
      <a href="#dashboard" class="nav-item active">
        <span class="nav-icon">🏠</span>
        <span class="nav-label">Home</span>
      </a>
      <a href="#lesson" class="nav-item">
        <span class="nav-icon">📚</span>
        <span class="nav-label">Lesson</span>
      </a>
      <a href="#history" class="nav-item">
        <span class="nav-icon">📊</span>
        <span class="nav-label">Progress</span>
      </a>
      <a href="#profile" class="nav-item">
        <span class="nav-icon">👤</span>
        <span class="nav-label">Profile</span>
      </a>
    </nav>

    <!-- Chat FAB -->
    <button class="fab-chat" id="chat-fab" title="AI Tutor Chat">💬</button>

    <!-- Chat Modal -->
    <div class="modal-overlay" id="chat-modal">
      <div class="modal-content">
        <div class="modal-header">
          <div class="modal-title">🤖 AI English Tutor</div>
          <button class="modal-close" id="chat-modal-close">✕</button>
        </div>
        <div class="modal-body" id="persistent-chat-messages" style="flex: 1; overflow-y: auto; padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-3);">
        </div>
        <div class="chat-input-area">
          <input type="text" class="chat-input" id="persistent-chat-input" placeholder="Ask me anything about English...">
          <button class="chat-send-btn" id="persistent-chat-send">➤</button>
        </div>
      </div>
    </div>
  `;
}

// ---- Header Stats ----
function updateHeaderStats() {
  const xpEl = document.getElementById('header-xp-val');
  const streakEl = document.getElementById('header-streak-val');
  if (xpEl) xpEl.textContent = state.get('xp.total') || 0;
  if (streakEl) streakEl.textContent = state.get('streak.current') || 0;
}

// ---- Theme Toggle ----
function setupThemeToggle() {
  const btn = document.getElementById('theme-btn');
  if (!btn) return;
  
  btn.addEventListener('click', () => {
    const current = state.get('settings.theme');
    const next = current === 'dark' ? 'light' : 'dark';
    state.set('settings.theme', next);
    document.documentElement.setAttribute('data-theme', next);
    btn.textContent = next === 'dark' ? '☀️' : '🌙';
  });
}

// ---- Persistent Chat FAB ----
function setupChatFAB() {
  const fab = document.getElementById('chat-fab');
  const modal = document.getElementById('chat-modal');
  const closeBtn = document.getElementById('chat-modal-close');
  const input = document.getElementById('persistent-chat-input');
  const sendBtn = document.getElementById('persistent-chat-send');
  const messagesEl = document.getElementById('persistent-chat-messages');

  if (!fab || !modal) return;

  // Load saved chat
  const savedChat = state.get('chatHistory') || [];
  if (savedChat.length === 0) {
    addPersistentMessage(messagesEl, 'Hello! 👋 I\'m your English Mastery AI tutor. I\'m here to help you with grammar, vocabulary, conversation practice, and anything else about English! How can I help you today?', 'ai');
  } else {
    savedChat.forEach(msg => {
      addPersistentMessage(messagesEl, msg.text, msg.role === 'user' ? 'user' : 'ai');
    });
  }

  fab.addEventListener('click', () => {
    modal.classList.add('active');
    input.focus();
    messagesEl.scrollTop = messagesEl.scrollHeight;
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  const sendMessage = async () => {
    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    addPersistentMessage(messagesEl, text, 'user');

    // Show typing
    const typingEl = document.createElement('div');
    typingEl.className = 'chat-bubble chat-bubble-ai';
    typingEl.innerHTML = '<div class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>';
    messagesEl.appendChild(typingEl);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    const response = await aiService.persistentChat(text);

    typingEl.remove();
    addPersistentMessage(messagesEl, response, 'ai');
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
}

function addPersistentMessage(container, text, role) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble chat-bubble-${role === 'user' ? 'user' : 'ai'}`;
  const formatted = escapeHtml(text).replace(/\n/g, '<br>');
  bubble.innerHTML = formatted;
  container.appendChild(bubble);
}

// ---- Boot ----
document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  
  if (state.get('user.onboarded')) {
    app.innerHTML = buildAppShell();
    initApp();
  } else {
    initApp();
  }
});
