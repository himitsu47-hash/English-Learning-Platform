// ============================================
// PROFILE.JS — User Profile Screen
// ============================================

import { state } from './state.js';
import { getLevelInfo, getStreakStatus, getBadgeStatus } from './gamification.js';
import { getCalendarDays, getProgressPercent, escapeHtml } from './utils.js';

export function renderProfile(container) {
  const user = state.get('user');
  const progress = state.get('progress');
  const completedDays = progress.completedDays || [];
  const levelInfo = getLevelInfo();
  const streak = getStreakStatus();
  const totalXP = state.get('xp.total') || 0;
  const dayScores = state.get('dayScores') || {};
  const badges = getBadgeStatus();

  // Calculate average scores
  const scoreEntries = Object.values(dayScores);
  const avgGrammar = scoreEntries.length ? Math.round(scoreEntries.reduce((s, d) => s + (d.learn || 0), 0) / scoreEntries.length) : 0;
  const avgWriting = scoreEntries.length ? Math.round(scoreEntries.reduce((s, d) => s + (d.writing || 0), 0) / scoreEntries.length) : 0;
  const avgConv = scoreEntries.length ? Math.round(scoreEntries.reduce((s, d) => s + (d.conversation || 0), 0) / scoreEntries.length) : 0;
  const avgVocab = scoreEntries.length ? Math.round(scoreEntries.reduce((s, d) => s + (d.vocabulary || 0), 0) / scoreEntries.length) : 0;

  // Calendar
  const now = new Date();
  const calDays = getCalendarDays(now.getFullYear(), now.getMonth());
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Get completion dates
  const completionDates = {};
  for (const [day, scores] of Object.entries(dayScores)) {
    if (scores.date) {
      const d = new Date(scores.date).getDate();
      completionDates[d] = true;
    }
  }

  container.innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar" id="profile-avatar">${user.avatar || '🎓'}</div>
      <h2 class="profile-name">${escapeHtml(user.name || 'English Learner')}</h2>
      <div class="profile-level">⭐ Level ${levelInfo.level}</div>
    </div>

    <!-- Stats -->
    <div class="profile-stats animate-fadeInUp stagger-1">
      <div class="profile-stat-card">
        <div class="profile-stat-emoji">🔥</div>
        <div class="profile-stat-value">${streak.current}</div>
        <div class="profile-stat-label">Current Streak</div>
      </div>
      <div class="profile-stat-card">
        <div class="profile-stat-emoji">🏆</div>
        <div class="profile-stat-value">${streak.best}</div>
        <div class="profile-stat-label">Best Streak</div>
      </div>
      <div class="profile-stat-card">
        <div class="profile-stat-emoji">⭐</div>
        <div class="profile-stat-value">${totalXP}</div>
        <div class="profile-stat-label">Total XP</div>
      </div>
      <div class="profile-stat-card">
        <div class="profile-stat-emoji">📚</div>
        <div class="profile-stat-value">${completedDays.length}</div>
        <div class="profile-stat-label">Days Done</div>
      </div>
    </div>

    <!-- Score Bars -->
    <div class="card animate-fadeInUp stagger-2" style="margin-bottom: var(--space-4);">
      <div class="section-header">
        <h3 class="section-title">Skill Scores</h3>
      </div>
      <div class="score-bars">
        ${renderScoreBar('📖 Grammar', avgGrammar, '')}
        ${renderScoreBar('✍️ Writing', avgWriting, 'violet')}
        ${renderScoreBar('💬 Speaking', avgConv, 'orange')}
        ${renderScoreBar('📚 Vocabulary', avgVocab, '')}
      </div>
    </div>

    <!-- Streak Calendar -->
    <div class="card animate-fadeInUp stagger-3" style="margin-bottom: var(--space-4);">
      <div class="section-header">
        <h3 class="section-title">${monthNames[now.getMonth()]} ${now.getFullYear()}</h3>
      </div>
      <div class="streak-calendar">
        ${dayLabels.map(l => `<div class="calendar-day-label">${l}</div>`).join('')}
        ${calDays.map(d => {
          if (d === null) return '<div class="calendar-day empty"></div>';
          const isToday = d === now.getDate();
          const isCompleted = completionDates[d];
          return `<div class="calendar-day ${isCompleted ? 'completed' : ''} ${isToday ? 'today' : ''}">${d}</div>`;
        }).join('')}
      </div>
    </div>

    <!-- Achievements -->
    <div class="card animate-fadeInUp stagger-4">
      <div class="section-header">
        <h3 class="section-title">Achievements</h3>
        <span class="badge badge-success">${badges.filter(b => b.unlocked).length}/${badges.length}</span>
      </div>
      <div class="achievements-grid">
        ${badges.map(b => `
          <div class="achievement-badge ${b.unlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-icon">${b.emoji}</div>
            <span class="achievement-name">${b.name}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderScoreBar(label, value, colorClass) {
  return `
    <div class="score-bar-item">
      <div class="score-bar-header">
        <span class="score-bar-label">${label}</span>
        <span class="score-bar-value">${value}%</span>
      </div>
      <div class="progress-bar">
        <div class="progress-bar-fill ${colorClass}" style="width: ${value}%"></div>
      </div>
    </div>
  `;
}

// ============================================
// HISTORY.JS — Lesson History Screen
// ============================================

export function renderHistory(container) {
  const progress = state.get('progress');
  const completedDays = progress.completedDays || [];
  const dayScores = state.get('dayScores') || {};
  const { curriculum: currData } = require_curriculum();

  let html = `
    <div class="animate-fadeInUp" style="margin-bottom: var(--space-4);">
      <h2 style="font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-2);">
        📊 Progress History
      </h2>
      <p class="text-sm text-secondary">
        ${completedDays.length} of 56 days completed · ${getProgressPercent(completedDays.length)}% overall
      </p>
      <div class="progress-bar progress-bar-lg mt-2 mb-4">
        <div class="progress-bar-fill" style="width: ${getProgressPercent(completedDays.length)}%"></div>
      </div>
    </div>
  `;

  // Group by week
  for (let w = 1; w <= 8; w++) {
    const weekDays = currData.filter(d => d.week === w);
    const weekCompleted = weekDays.filter(d => completedDays.includes(d.day));

    html += `
      <div class="history-week-group animate-fadeInUp">
        <div class="history-week-title">
          Week ${w} — ${weekDays[0]?.weekTitle || ''}
          <span class="badge ${weekCompleted.length === weekDays.length ? 'badge-success' : 'badge-warning'}" style="margin-left: var(--space-2);">
            ${weekCompleted.length}/${weekDays.length}
          </span>
        </div>
        ${weekDays.map(d => {
          const isCompleted = completedDays.includes(d.day);
          const scores = dayScores[d.day];
          return `
            <div class="history-lesson-item ${isCompleted ? 'completed' : ''}">
              <div class="history-lesson-day">${d.day}</div>
              <div class="history-lesson-info">
                <div class="history-lesson-topic">${d.topic}</div>
                <div class="history-lesson-date">${scores?.date ? new Date(scores.date).toLocaleDateString() : isCompleted ? 'Completed' : 'Not started'}</div>
              </div>
              ${scores ? `<div class="history-lesson-score">${scores.overall || 0}%</div>` : '<div class="text-xs text-tertiary">—</div>'}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  container.innerHTML = html;
}

// Helper to import curriculum without circular deps
function require_curriculum() {
  // Dynamic import workaround
  return { curriculum: window.__curriculum || [] };
}

// ============================================
// SETTINGS.JS — Settings Screen
// ============================================

export function renderSettings(container) {
  const settings = state.get('settings');
  const user = state.get('user');

  container.innerHTML = `
    <div class="animate-fadeInUp" style="margin-bottom: var(--space-4);">
      <h2 style="font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: 800;">
        ⚙️ Settings
      </h2>
    </div>

    <!-- Appearance -->
    <div class="settings-group animate-fadeInUp stagger-1">
      <div class="settings-group-title">Appearance</div>
      <div class="settings-item">
        <div class="settings-item-left">
          <div class="settings-item-icon">🌓</div>
          <div class="settings-item-info">
            <div class="settings-item-title">Dark Mode</div>
            <div class="settings-item-desc">Switch between light and dark theme</div>
          </div>
        </div>
        <div class="toggle ${settings.theme === 'dark' ? 'active' : ''}" id="theme-toggle-setting"></div>
      </div>
    </div>

    <!-- AI Settings -->
    <div class="settings-group animate-fadeInUp stagger-2">
      <div class="settings-group-title">AI Integration</div>
      <div class="settings-item" style="flex-direction: column; align-items: stretch; gap: var(--space-3);">
        <div class="flex items-center gap-3">
          <div class="settings-item-icon">🤖</div>
          <div class="settings-item-info">
            <div class="settings-item-title">Gemini API Key</div>
            <div class="settings-item-desc">Required for AI chatbot and writing evaluation</div>
          </div>
        </div>
        <div class="input-group">
          <input type="password" class="input-field" id="api-key-input" 
                 placeholder="Enter your Gemini API key" 
                 value="${settings.apiKey || ''}">
          <button class="btn btn-sm btn-secondary" id="save-api-key">Save Key</button>
        </div>
        <p class="text-xs text-tertiary">Get a free key at <a href="https://aistudio.google.com/apikey" target="_blank" style="color: var(--primary);">aistudio.google.com</a></p>
      </div>
    </div>

    <!-- Profile -->
    <div class="settings-group animate-fadeInUp stagger-3">
      <div class="settings-group-title">Profile</div>
      <div class="settings-item" style="flex-direction: column; align-items: stretch; gap: var(--space-3);">
        <div class="flex items-center gap-3">
          <div class="settings-item-icon">👤</div>
          <div class="settings-item-info">
            <div class="settings-item-title">Your Name</div>
            <div class="settings-item-desc">Displayed on the dashboard</div>
          </div>
        </div>
        <div class="flex gap-2">
          <input type="text" class="input-field" id="name-input" 
                 placeholder="Enter your name" value="${user.name || ''}">
          <button class="btn btn-sm btn-secondary" id="save-name">Save</button>
        </div>
      </div>
    </div>

    <!-- Notifications -->
    <div class="settings-group animate-fadeInUp stagger-4">
      <div class="settings-group-title">Notifications</div>
      <div class="settings-item">
        <div class="settings-item-left">
          <div class="settings-item-icon">🔔</div>
          <div class="settings-item-info">
            <div class="settings-item-title">Reminders</div>
            <div class="settings-item-desc">Get daily lesson reminders</div>
          </div>
        </div>
        <div class="toggle ${settings.notifications ? 'active' : ''}" id="notif-toggle"></div>
      </div>
    </div>

    <!-- Danger Zone -->
    <div class="settings-group animate-fadeInUp stagger-5">
      <div class="settings-group-title">Danger Zone</div>
      <div class="settings-item">
        <div class="settings-item-left">
          <div class="settings-item-icon">⚠️</div>
          <div class="settings-item-info">
            <div class="settings-item-title">Reset All Progress</div>
            <div class="settings-item-desc">This cannot be undone</div>
          </div>
        </div>
        <button class="btn btn-sm btn-danger" id="reset-progress">Reset</button>
      </div>
    </div>
  `;

  // Event handlers
  document.getElementById('theme-toggle-setting').addEventListener('click', function() {
    this.classList.toggle('active');
    const isDark = this.classList.contains('active');
    state.set('settings.theme', isDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    // Also update header toggle
    const headerToggle = document.getElementById('theme-btn');
    if (headerToggle) headerToggle.textContent = isDark ? '☀️' : '🌙';
  });

  document.getElementById('save-api-key').addEventListener('click', () => {
    const key = document.getElementById('api-key-input').value.trim();
    state.set('settings.apiKey', key);
    import('./utils.js').then(u => u.showToast('Saved!', key ? 'API key saved successfully' : 'API key removed', 'success'));
  });

  document.getElementById('save-name').addEventListener('click', () => {
    const name = document.getElementById('name-input').value.trim();
    state.set('user.name', name);
    import('./utils.js').then(u => u.showToast('Saved!', 'Name updated', 'success'));
  });

  document.getElementById('notif-toggle').addEventListener('click', function() {
    this.classList.toggle('active');
    const enabled = this.classList.contains('active');
    state.set('settings.notifications', enabled);
    if (enabled && 'Notification' in window) {
      Notification.requestPermission();
    }
  });

  document.getElementById('reset-progress').addEventListener('click', () => {
    if (confirm('Are you sure you want to reset ALL progress? This cannot be undone!')) {
      if (confirm('This will delete all your XP, badges, and lesson history. Really proceed?')) {
        state.resetProgress();
        window.location.reload();
      }
    }
  });
}
