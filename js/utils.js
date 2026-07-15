// ============================================
// UTILS.JS — Utility functions
// ============================================

export function getToday() {
  return new Date().toISOString().split('T')[0];
}

export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDateShort(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function daysBetween(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d1.setHours(0,0,0,0);
  d2.setHours(0,0,0,0);
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  if (hour < 21) return 'Good Evening';
  return 'Good Night';
}

export function getWeekAndDay(dayNumber) {
  const week = Math.ceil(dayNumber / 7);
  const dayInWeek = ((dayNumber - 1) % 7) + 1;
  return { week, dayInWeek };
}

export function getProgressPercent(completedDays, total = 56) {
  return Math.round((completedDays / total) * 100);
}

export function getLevelFromXP(xp) {
  const level = Math.floor(xp / 500) + 1;
  const xpInLevel = xp % 500;
  const xpForNext = 500;
  return { level, xpInLevel, xpForNext };
}

export function getLetterGrade(score) {
  if (score >= 90) return { grade: 'A+', color: 'var(--primary)' };
  if (score >= 80) return { grade: 'A', color: 'var(--primary)' };
  if (score >= 70) return { grade: 'B', color: 'var(--accent-sky)' };
  if (score >= 60) return { grade: 'C', color: 'var(--accent-orange)' };
  if (score >= 50) return { grade: 'D', color: 'var(--accent-orange)' };
  return { grade: 'F', color: 'var(--accent-rose)' };
}

export function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

// Confetti effect
export function showConfetti(container = document.body) {
  const confettiContainer = document.createElement('div');
  confettiContainer.className = 'confetti-container';
  const colors = ['#10B981', '#8B5CF6', '#F59E0B', '#0EA5E9', '#F43F5E', '#34D399', '#FBBF24'];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 2 + 's';
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    const shapes = ['50%', '0%', '2px'];
    piece.style.borderRadius = shapes[Math.floor(Math.random() * shapes.length)];
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 8) + 'px';
    confettiContainer.appendChild(piece);
  }
  container.appendChild(confettiContainer);
  setTimeout(() => confettiContainer.remove(), 4000);
}

// Toast notifications
let toastContainer = null;

export function showToast(title, message, type = 'success', duration = 3000) {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const icons = { success: '✅', warning: '⚠️', error: '❌', achievement: '🏆', xp: '⭐', streak: '🔥', level: '🎉' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || '📢'}</span>
    <div class="toast-text">
      <div class="toast-title"></div>
      <div class="toast-message"></div>
    </div>
  `;
  toast.querySelector('.toast-title').textContent = title;
  toast.querySelector('.toast-message').textContent = message;

  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// Text-to-Speech
export function speak(text, rate = 0.9) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.startsWith('en'));
    if (englishVoice) utterance.voice = englishVoice;
    window.speechSynthesis.speak(utterance);
  }
}

// Generate calendar data for a month
export function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);
  return days;
}

// Animate a number counting up
export function animateNumber(element, from, to, duration = 800) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (to - from) * eased);
    element.textContent = current;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// Simple ID generator
export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// Sanitize HTML to prevent XSS
export function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
