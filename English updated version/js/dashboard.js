// ============================================
// DASHBOARD.JS — Dashboard Screen
// ============================================

import { state } from './state.js';
import { curriculum, WEEKS } from './curriculum.js';
import { getLevelInfo, getStreakStatus, getBadgeStatus } from './gamification.js';
import { getGreeting, getWeekAndDay, getProgressPercent, animateNumber, escapeHtml } from './utils.js';
import { router } from './router.js';

export function renderDashboard(container) {
  const user = state.get('user');
  const progress = state.get('progress');
  const activities = state.get('activities');
  const currentDay = progress.currentDay;
  const completedDays = progress.completedDays || [];
  const { week, dayInWeek } = getWeekAndDay(currentDay);
  const today = curriculum.find(d => d.day === currentDay);
  const levelInfo = getLevelInfo();
  const streak = getStreakStatus();
  const totalXP = state.get('xp.total') || 0;
  const progressPct = getProgressPercent(completedDays.length);

  // Which activities are done
  const activityList = [
    { key: 'learn', label: 'Learn', icon: '📖', emoji: '✅' },
    { key: 'writing', label: 'Writing', icon: '✍️', emoji: '✅' },
    { key: 'conversation', label: 'Conversation', icon: '💬', emoji: '✅' },
    { key: 'vocabulary', label: 'Vocabulary', icon: '📚', emoji: '✅' },
    { key: 'review', label: 'Review', icon: '📊', emoji: '✅' },
  ];
  const completedCount = activityList.filter(a => activities[a.key]).length;

  container.innerHTML = `
    <!-- Welcome -->
    <div class="welcome-hero">
      <p class="welcome-greeting">${getGreeting()} 👋</p>
      <h1 class="welcome-name">${escapeHtml(user.name || 'Learner')}</h1>
    </div>

    <!-- Stats Row -->
    <div class="stats-row animate-fadeInUp stagger-1">
      <div class="stat-card">
        <span class="stat-emoji">🔥</span>
        <span class="stat-value" id="dash-streak">${streak.current}</span>
        <span class="stat-label">Streak</span>
      </div>
      <div class="stat-card">
        <span class="stat-emoji">⭐</span>
        <span class="stat-value" id="dash-xp">${totalXP}</span>
        <span class="stat-label">XP</span>
      </div>
      <div class="stat-card">
        <span class="stat-emoji">🏆</span>
        <span class="stat-value">Lv.${levelInfo.level}</span>
        <span class="stat-label">Level</span>
      </div>
    </div>

    <!-- XP Progress -->
    <div class="xp-bar-container animate-fadeInUp stagger-2">
      <div class="xp-bar-header">
        <div class="xp-level">
          <div class="xp-level-badge">${levelInfo.level}</div>
          <span class="xp-level-text">Level ${levelInfo.level}</span>
        </div>
        <span class="xp-progress-text">${levelInfo.xpInLevel} / ${levelInfo.xpForNext} XP</span>
      </div>
      <div class="progress-bar">
        <div class="progress-bar-fill violet" style="width: ${(levelInfo.xpInLevel / levelInfo.xpForNext) * 100}%"></div>
      </div>
    </div>

    <!-- Today's Lesson Card -->
    <div class="today-lesson-card animate-fadeInUp stagger-3">
      <div class="today-lesson-week">Week ${week} — ${WEEKS[week - 1] || 'Learning'}</div>
      <h2 class="today-lesson-title">${today ? today.topic : 'All Complete!'}</h2>
      <div class="today-lesson-meta">
        <span>📅 Day ${currentDay} / 56</span>
        <span>📊 ${progressPct}% Complete</span>
      </div>
      <button class="today-lesson-cta" id="start-lesson-btn">
        ${completedCount === 0 ? '🚀 Start Today\'s Lesson' : completedCount < 5 ? `▶️ Continue (${completedCount}/5)` : '✅ Completed!'}
      </button>
    </div>

    <!-- Today's Activities -->
    <div class="animate-fadeInUp stagger-4">
      <div class="section-header">
        <h3 class="section-title">Today's Activities</h3>
        <span class="text-sm text-secondary">${completedCount}/5</span>
      </div>
      <div class="activity-checklist">
        ${activityList.map(a => `
          <div class="activity-check-item ${activities[a.key] ? 'completed' : ''}" data-activity="${a.key}">
            <div class="activity-check-icon">${activities[a.key] ? '✅' : a.icon}</div>
            <div class="activity-check-name">${a.label}</div>
            <div class="activity-check-status">${activities[a.key] ? 'Done' : 'Start →'}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Overall Progress -->
    <div class="card animate-fadeInUp stagger-5" style="margin-top: var(--space-4);">
      <div class="section-header">
        <h3 class="section-title">Overall Progress</h3>
        <span class="badge badge-success">${progressPct}%</span>
      </div>
      <div class="progress-bar progress-bar-lg mt-2">
        <div class="progress-bar-fill" style="width: ${progressPct}%"></div>
      </div>
      <div class="flex justify-between mt-2">
        <span class="text-xs text-tertiary">${completedDays.length} days done</span>
        <span class="text-xs text-tertiary">${56 - completedDays.length} remaining</span>
      </div>
    </div>

    <!-- Week Progress -->
    <div class="card animate-fadeInUp" style="margin-top: var(--space-4);">
      <div class="section-header">
        <h3 class="section-title">Week ${week} Progress</h3>
      </div>
      <div class="week-progress">
        ${Array.from({length: 7}, (_, i) => {
          const dayNum = (week - 1) * 7 + i + 1;
          const isCompleted = completedDays.includes(dayNum);
          const isCurrent = dayNum === currentDay;
          const isLocked = dayNum > currentDay;
          return `
            <div class="week-day-dot ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${isLocked ? 'locked' : ''}">
              ${isCompleted ? '✓' : dayNum <= 56 ? `D${i + 1}` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Achievements Preview -->
    <div class="animate-fadeInUp" style="margin-top: var(--space-4);">
      <div class="section-header">
        <h3 class="section-title">Achievements</h3>
        <a href="#profile" class="section-link">View All →</a>
      </div>
      <div class="achievements-scroll">
        ${getBadgeStatus().slice(0, 6).map(b => `
          <div class="achievement-badge ${b.unlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-icon">${b.emoji}</div>
            <span class="achievement-name">${b.name}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Event handlers
  document.getElementById('start-lesson-btn').addEventListener('click', () => {
    router.navigate('lesson');
  });

  container.querySelectorAll('.activity-check-item').forEach(item => {
    item.addEventListener('click', () => {
      router.navigate('lesson');
    });
  });
}
