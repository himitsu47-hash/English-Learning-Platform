// ============================================
// STATE.JS — Centralized State Management
// ============================================

import { getToday, daysBetween } from './utils.js';

const STORAGE_KEY = 'english_mastery_state';

const DEFAULT_STATE = {
  user: {
    name: '',
    avatar: '🎓',
    onboarded: false,
  },
  progress: {
    currentDay: 1,       // 1-56
    startDate: null,      // ISO date string
    completedDays: [],    // [1, 2, 3, ...]
    lastActiveDate: null, // ISO date
  },
  streak: {
    current: 0,
    best: 0,
    lastCompletedDate: null,
    consecutiveMissed: 0,
  },
  xp: {
    total: 0,
  },
  badges: [],   // ['first_flame', 'week_warrior', ...]
  activities: {
    learn: false,
    writing: false,
    conversation: false,
    vocabulary: false,
    review: false,
  },
  todayScores: {
    learn: 0,
    writing: 0,
    conversation: 0,
    vocabulary: 0,
  },
  dayScores: {},  // { 1: { learn: 80, writing: 70, vocab: 90, conv: 85, overall: 81 }, ... }
  chatHistory: [],        // persistent AI chat
  lessonChatHistory: {},  // { dayNumber: [...messages] }
  writingResponses: {},   // { dayNumber: [...sentences] }
  writingFeedback: {},    // { dayNumber: { sentences: [...], score: N } }
  settings: {
    theme: 'light',
    notifications: true,
    apiKey: '',
  },
};

class StateManager {
  constructor() {
    this._state = this._load();
    this._listeners = new Map();
    this._checkMidnightRefresh();
  }

  // Load state from localStorage
  _load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return this._merge(DEFAULT_STATE, parsed);
      }
    } catch (e) {
      console.warn('Failed to load state:', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  // Deep merge default with saved state (handles new fields)
  _merge(defaults, saved) {
    const result = {};
    for (const key of Object.keys(defaults)) {
      if (Object.prototype.hasOwnProperty.call(saved, key)) {
        if (typeof defaults[key] === 'object' && defaults[key] !== null && !Array.isArray(defaults[key])) {
          result[key] = this._merge(defaults[key], saved[key] || {});
        } else {
          result[key] = saved[key];
        }
      } else {
        result[key] = JSON.parse(JSON.stringify(defaults[key]));
      }
    }
    // Preserve any extra keys from saved
    for (const key of Object.keys(saved)) {
      if (!Object.prototype.hasOwnProperty.call(defaults, key)) {
        result[key] = saved[key];
      }
    }
    return result;
  }

  // Save state to localStorage
  _save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._state));
    } catch (e) {
      console.warn('Failed to save state:', e);
    }
  }

  // Get state value by dot-notation path
  get(path) {
    return path.split('.').reduce((obj, key) => obj?.[key], this._state);
  }

  // Set state value by dot-notation path
  set(path, value) {
    const keys = path.split('.');
    let obj = this._state;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!obj[keys[i]] || typeof obj[keys[i]] !== 'object') {
        obj[keys[i]] = {};
      }
      obj = obj[keys[i]];
    }
    obj[keys[keys.length - 1]] = value;
    this._save();
    this._notify(path, value);
  }

  // Get entire state
  getAll() {
    return this._state;
  }

  // Subscribe to state changes
  on(path, callback) {
    if (!this._listeners.has(path)) {
      this._listeners.set(path, []);
    }
    this._listeners.get(path).push(callback);
    return () => {
      const arr = this._listeners.get(path);
      const idx = arr.indexOf(callback);
      if (idx > -1) arr.splice(idx, 1);
    };
  }

  // Notify listeners
  _notify(changedPath, value) {
    for (const [path, callbacks] of this._listeners) {
      if (changedPath.startsWith(path) || path.startsWith(changedPath)) {
        callbacks.forEach(cb => cb(value, changedPath));
      }
    }
    // Also fire wildcard listeners
    if (this._listeners.has('*')) {
      this._listeners.get('*').forEach(cb => cb(value, changedPath));
    }
  }

  // Check if a new day has started and refresh activities
  _checkMidnightRefresh() {
    const today = getToday();
    const lastActive = this._state.progress.lastActiveDate;

    if (lastActive && lastActive !== today) {
      // A new day has started
      // Reset today's activities
      this._state.activities = {
        learn: false,
        writing: false,
        conversation: false,
        vocabulary: false,
        review: false,
      };
      this._state.todayScores = { learn: 0, writing: 0, conversation: 0, vocabulary: 0 };

      // Check streak
      const daysDiff = daysBetween(lastActive, today);
      if (daysDiff >= 2) {
        // Check if the user completed yesterday
        const lastCompleted = this._state.streak.lastCompletedDate;
        if (lastCompleted) {
          const missedDays = daysBetween(lastCompleted, today);
          if (missedDays > 2) {
            // Reset streak
            this._state.streak.current = 0;
            this._state.streak.consecutiveMissed = missedDays;
          }
        }
      }

      this._state.progress.lastActiveDate = today;
      this._save();
    } else if (!lastActive) {
      this._state.progress.lastActiveDate = today;
      this._save();
    }
  }

  // Complete an activity
  completeActivity(activityName, score = 0) {
    this._state.activities[activityName] = true;
    if (score > 0 && activityName !== 'review') {
      this._state.todayScores[activityName] = score;
    }
    this._save();
    this._notify('activities', this._state.activities);
  }

  // Check if all activities are done
  allActivitiesComplete() {
    const a = this._state.activities;
    return a.learn && a.writing && a.conversation && a.vocabulary && a.review;
  }

  // Complete the current day
  completeDay(overallScore) {
    const day = this._state.progress.currentDay;
    const today = getToday();

    // Add to completed days
    if (!this._state.progress.completedDays.includes(day)) {
      this._state.progress.completedDays.push(day);
    }

    // Save day scores
    this._state.dayScores[day] = {
      ...this._state.todayScores,
      overall: overallScore,
      date: today,
    };

    // Update streak
    const lastCompleted = this._state.streak.lastCompletedDate;
    if (lastCompleted) {
      const daysDiff = daysBetween(lastCompleted, today);
      if (daysDiff <= 1) {
        // Consecutive or same day
        if (daysDiff === 1) {
          this._state.streak.current += 1;
        }
      } else if (daysDiff === 2) {
        // One missed day - grace period, still increment
        this._state.streak.current += 1;
      } else {
        // More than 2 days missed - streak resets (already handled), start fresh
        this._state.streak.current = 1;
      }
    } else {
      this._state.streak.current = 1;
    }

    this._state.streak.lastCompletedDate = today;
    this._state.streak.consecutiveMissed = 0;

    // Update best streak
    if (this._state.streak.current > this._state.streak.best) {
      this._state.streak.best = this._state.streak.current;
    }

    // Advance to next day
    if (this._state.progress.currentDay < 56) {
      this._state.progress.currentDay += 1;
    }

    // Reset activities for next day
    this._state.activities = {
      learn: false,
      writing: false,
      conversation: false,
      vocabulary: false,
      review: false,
    };
    this._state.todayScores = { learn: 0, writing: 0, conversation: 0, vocabulary: 0 };

    this._save();
    this._notify('progress', this._state.progress);
    this._notify('streak', this._state.streak);
  }

  // Add XP
  addXP(amount) {
    this._state.xp.total += amount;
    this._save();
    this._notify('xp', this._state.xp);
  }

  // Add badge
  addBadge(badgeId) {
    if (!this._state.badges.includes(badgeId)) {
      this._state.badges.push(badgeId);
      this._save();
      this._notify('badges', this._state.badges);
      return true;
    }
    return false;
  }

  // Reset all progress
  resetProgress() {
    const theme = this._state.settings.theme;
    const apiKey = this._state.settings.apiKey;
    this._state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this._state.settings.theme = theme;
    this._state.settings.apiKey = apiKey;
    this._save();
    this._notify('*', this._state);
  }
}

export const state = new StateManager();
