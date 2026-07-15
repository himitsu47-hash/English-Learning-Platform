// ============================================
// REVIEW.JS — Daily Review & Scoring Module
// ============================================

import { state } from './state.js';
import { showConfetti, showToast, getLetterGrade, animateNumber } from './utils.js';
import { checkBadges, awardActivityXP } from './gamification.js';

export function renderReview(container, dayNumber) {
  const activities = state.get('activities');
  const scores = state.get('todayScores');
  const isComplete = activities.review;

  // Check if all other activities are done
  const allOthersDone = activities.learn && activities.writing && activities.conversation && activities.vocabulary;

  if (!allOthersDone && !isComplete) {
    container.innerHTML = `
      <div class="empty-state animate-fadeInUp">
        <div class="empty-state-emoji">🔒</div>
        <div class="empty-state-title">Complete All Activities First</div>
        <div class="empty-state-text">Finish Learn, Writing, Conversation, and Vocabulary before reviewing.</div>
        <div class="activity-checklist" style="margin-top: var(--space-4); text-align: left; max-width: 280px; margin-left: auto; margin-right: auto;">
          ${renderChecklistItem('📖 Learn', activities.learn)}
          ${renderChecklistItem('✍️ Writing', activities.writing)}
          ${renderChecklistItem('💬 Conversation', activities.conversation)}
          ${renderChecklistItem('📚 Vocabulary', activities.vocabulary)}
        </div>
      </div>
    `;
    return;
  }

  const learnScore = scores.learn || 0;
  const writingScore = scores.writing || 0;
  const convScore = scores.conversation || 0;
  const vocabScore = scores.vocabulary || 0;
  const overallScore = Math.round((learnScore + writingScore + convScore + vocabScore) / 4);
  const grade = getLetterGrade(overallScore);

  container.innerHTML = `
    <div class="card animate-fadeInUp" style="text-align: center; margin-bottom: var(--space-4);">
      <div class="learn-section-title">📊 Daily Review — Day ${dayNumber}</div>
      <p class="text-sm text-secondary">Here's how you did today!</p>
    </div>

    <div class="score-display animate-scaleIn">
      <div class="score-circle" style="border-color: ${grade.color};">
        <span class="score-value" style="color: ${grade.color};" id="overall-score-val">0</span>
        <span class="score-label">${grade.grade}</span>
      </div>
      <p style="font-weight: 700; font-size: var(--text-lg); margin-bottom: var(--space-2);">
        ${overallScore >= 80 ? '🌟 Outstanding Performance!' : overallScore >= 60 ? '👍 Good Job!' : '📚 Keep Improving!'}
      </p>
    </div>

    <div class="score-breakdown animate-fadeInUp stagger-2">
      <div class="score-item">
        <div class="score-item-label">📖 Grammar</div>
        <div class="score-item-value" style="color: ${getLetterGrade(learnScore).color};">${learnScore}%</div>
      </div>
      <div class="score-item">
        <div class="score-item-label">✍️ Writing</div>
        <div class="score-item-value" style="color: ${getLetterGrade(writingScore).color};">${writingScore}%</div>
      </div>
      <div class="score-item">
        <div class="score-item-label">💬 Speaking</div>
        <div class="score-item-value" style="color: ${getLetterGrade(convScore).color};">${convScore}%</div>
      </div>
      <div class="score-item">
        <div class="score-item-label">📚 Vocabulary</div>
        <div class="score-item-value" style="color: ${getLetterGrade(vocabScore).color};">${vocabScore}%</div>
      </div>
    </div>

    ${!isComplete ? `
    <div class="animate-fadeInUp stagger-3" style="margin-top: var(--space-6);">
      <button class="btn btn-primary btn-full btn-lg" id="complete-day-btn">
        🎉 Complete Day ${dayNumber}
      </button>
      <p class="text-xs text-secondary text-center mt-2">
        You'll earn 20 XP for completing the review!
      </p>
    </div>` : `
    <div class="card animate-fadeInUp stagger-3" style="text-align: center; background: var(--primary-bg); border-color: var(--primary); margin-top: var(--space-4);">
      <span style="font-size: 2rem;">🎉</span>
      <p style="font-weight: 700; color: var(--primary); margin-top: var(--space-2);">Day ${dayNumber} Completed!</p>
      <p class="text-sm text-secondary mt-2">Great work today. Come back tomorrow for your next lesson!</p>
    </div>`}
  `;

  // Animate overall score
  const scoreEl = document.getElementById('overall-score-val');
  if (scoreEl) {
    setTimeout(() => animateNumber(scoreEl, 0, overallScore), 300);
  }

  if (!isComplete) {
    document.getElementById('complete-day-btn').addEventListener('click', () => {
      // Complete the day!
      state.completeActivity('review');
      awardActivityXP('Review');
      state.completeDay(overallScore);

      // Show celebration
      showConfetti();
      showToast('🎉 Day Complete!', `Day ${dayNumber} finished with ${overallScore}% score!`, 'achievement', 4000);

      // Check for new badges
      setTimeout(() => checkBadges(), 1000);

      // Re-render
      renderReview(container, dayNumber);
    });
  }
}

function renderChecklistItem(label, done) {
  return `
    <div class="activity-check-item ${done ? 'completed' : ''}">
      <div class="activity-check-icon">${done ? '✅' : '⬜'}</div>
      <div class="activity-check-name">${label}</div>
      <div class="activity-check-status">${done ? 'Done' : 'Pending'}</div>
    </div>
  `;
}
