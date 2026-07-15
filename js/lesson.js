// ============================================
// LESSON.JS — Lesson Screen & Activity Orchestration
// ============================================

import { state } from './state.js';
import { curriculum } from './curriculum.js';
import { renderLearn } from './learn.js';
import { renderWriting } from './writing.js';
import { renderConversation } from './conversation.js';
import { renderVocabPractice } from './vocab-practice.js';
import { renderReview } from './review.js';
import { router } from './router.js';

export function renderLesson(container) {
  const currentDay = state.get('progress.currentDay');
  const day = curriculum.find(d => d.day === currentDay);
  const activities = state.get('activities');

  if (!day) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-emoji">🎓</div>
        <div class="empty-state-title">All Lessons Complete!</div>
        <div class="empty-state-text">Congratulations! You've finished the entire 8-week program.</div>
      </div>
    `;
    return;
  }

  const tabs = [
    { key: 'learn', label: 'Learn', icon: '📖' },
    { key: 'writing', label: 'Writing', icon: '✍️' },
    { key: 'conversation', label: 'Chat', icon: '💬' },
    { key: 'vocabulary', label: 'Vocab', icon: '📚' },
    { key: 'review', label: 'Review', icon: '📊' },
  ];

  // Determine active tab
  let activeTab = 'learn';
  // Find first incomplete activity
  for (const tab of tabs) {
    if (!activities[tab.key]) {
      activeTab = tab.key;
      break;
    }
  }
  if (activities.review) activeTab = 'review'; // all done, show review

  container.innerHTML = `
    <div class="lesson-header animate-fadeInUp">
      <button class="lesson-back-btn" id="lesson-back">←</button>
      <div class="lesson-header-info">
        <div class="lesson-header-title">${day.topic}</div>
        <div class="lesson-header-sub">Week ${day.week} · Day ${day.day} · ${day.weekTitle}</div>
      </div>
    </div>

    <div class="activity-tabs animate-fadeInUp stagger-1" id="activity-tabs">
      ${tabs.map(t => `
        <div class="activity-tab ${activeTab === t.key ? 'active' : ''} ${activities[t.key] ? 'completed' : ''}" 
             data-tab="${t.key}">
          <span class="tab-check">${activities[t.key] ? '✓' : ''}</span>
          <span>${t.icon} ${t.label}</span>
        </div>
      `).join('')}
    </div>

    <div class="activity-content" id="activity-content"></div>
  `;

  // Render active tab content
  renderActivityContent(activeTab, currentDay);

  // Tab switching
  document.querySelectorAll('.activity-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.tab;
      document.querySelectorAll('.activity-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderActivityContent(key, currentDay);
    });
  });

  // Back button
  document.getElementById('lesson-back').addEventListener('click', () => {
    router.navigate('dashboard');
  });
}

function renderActivityContent(activityKey, dayNumber) {
  const contentEl = document.getElementById('activity-content');
  if (!contentEl) return;

  contentEl.innerHTML = '';
  contentEl.classList.add('animate-fadeIn');

  switch (activityKey) {
    case 'learn':
      renderLearn(contentEl, dayNumber);
      break;
    case 'writing':
      renderWriting(contentEl, dayNumber);
      break;
    case 'conversation':
      renderConversation(contentEl, dayNumber);
      break;
    case 'vocabulary':
      renderVocabPractice(contentEl, dayNumber);
      break;
    case 'review':
      renderReview(contentEl, dayNumber);
      break;
  }
}
