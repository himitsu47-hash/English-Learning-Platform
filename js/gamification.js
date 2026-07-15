// ============================================
// GAMIFICATION.JS — XP, Levels, Badges, Streaks
// ============================================

import { state } from './state.js';
import { showToast, showConfetti, getLevelFromXP } from './utils.js';

// Badge definitions
export const BADGES = [
  { id: 'first_flame', name: 'First Flame', emoji: '🔥', description: 'Complete your first day', condition: (s) => s.progress.completedDays.length >= 1 },
  { id: 'week_warrior', name: 'Week Warrior', emoji: '🔥', description: '7-day streak', condition: (s) => s.streak.current >= 7 },
  { id: 'fortnight_fire', name: 'Fortnight Fire', emoji: '🔥', description: '14-day streak', condition: (s) => s.streak.current >= 14 },
  { id: 'monthly_master', name: 'Monthly Master', emoji: '🔥', description: '30-day streak', condition: (s) => s.streak.current >= 30 },
  { id: 'grammar_rookie', name: 'Grammar Rookie', emoji: '⭐', description: 'Complete Week 1', condition: (s) => s.progress.completedDays.filter(d => d <= 7).length >= 6 },
  { id: 'grammar_master', name: 'Grammar Master', emoji: '⭐', description: 'Complete Week 3', condition: (s) => s.progress.completedDays.filter(d => d <= 21).length >= 18 },
  { id: 'word_collector', name: 'Word Collector', emoji: '📚', description: 'Learn 100 words', condition: (s) => s.progress.completedDays.length >= 10 },
  { id: 'vocabulary_hero', name: 'Vocabulary Hero', emoji: '📚', description: 'Learn 300 words', condition: (s) => s.progress.completedDays.length >= 30 },
  { id: 'first_chat', name: 'First Chat', emoji: '💬', description: 'Complete first AI conversation', condition: (s) => s.progress.completedDays.length >= 1 },
  { id: 'conversation_pro', name: 'Conversation Pro', emoji: '💬', description: '20 AI conversations', condition: (s) => s.progress.completedDays.length >= 20 },
  { id: 'writing_star', name: 'Writing Star', emoji: '✍️', description: '10 writing exercises with 8+ score', condition: (s) => { const scores = Object.values(s.dayScores).filter(d => d.writing >= 80); return scores.length >= 10; } },
  { id: 'english_master', name: 'English Master', emoji: '🏆', description: 'Complete all 56 days', condition: (s) => s.progress.completedDays.length >= 56 },
];

export const XP_PER_ACTIVITY = 20;
export const XP_PER_DAY = 100;
export const XP_PER_LEVEL = 500;

export function awardActivityXP(activityName) {
  state.addXP(XP_PER_ACTIVITY);
  showToast('XP Earned!', `+${XP_PER_ACTIVITY} XP for ${activityName}`, 'xp');
  
  // Check for level up
  const oldLevel = getLevelFromXP(state.get('xp.total') - XP_PER_ACTIVITY).level;
  const newLevel = getLevelFromXP(state.get('xp.total')).level;
  
  if (newLevel > oldLevel) {
    setTimeout(() => {
      showToast('Level Up! 🎉', `You reached Level ${newLevel}!`, 'level', 4000);
      showConfetti();
    }, 500);
  }
}

export function checkBadges() {
  const stateData = state.getAll();
  const newBadges = [];
  
  for (const badge of BADGES) {
    if (!stateData.badges.includes(badge.id) && badge.condition(stateData)) {
      if (state.addBadge(badge.id)) {
        newBadges.push(badge);
      }
    }
  }
  
  // Show notifications for new badges
  newBadges.forEach((badge, i) => {
    setTimeout(() => {
      showToast(`${badge.emoji} Badge Unlocked!`, badge.name + ' — ' + badge.description, 'achievement', 4000);
    }, i * 1500);
  });
  
  return newBadges;
}

export function getStreakStatus() {
  return {
    current: state.get('streak.current') || 0,
    best: state.get('streak.best') || 0,
  };
}

export function getLevelInfo() {
  const totalXP = state.get('xp.total') || 0;
  return getLevelFromXP(totalXP);
}

export function getBadgeStatus() {
  const earned = state.get('badges') || [];
  return BADGES.map(badge => ({
    ...badge,
    unlocked: earned.includes(badge.id)
  }));
}
