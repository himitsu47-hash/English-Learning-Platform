// ============================================
// LEARN.JS — Learn Activity Module
// ============================================

import { state } from './state.js';
import { curriculum } from './curriculum.js';
import { awardActivityXP } from './gamification.js';
import { showToast } from './utils.js';

export function renderLearn(container, dayNumber) {
  const day = curriculum.find(d => d.day === dayNumber);
  if (!day) { container.innerHTML = '<p>Lesson not found.</p>'; return; }

  const lesson = day.lesson;
  const isComplete = state.get('activities.learn');
  
  let html = `
    <div class="learn-section animate-fadeInUp">
      <div class="learn-section-title">📖 ${lesson.title}</div>
      <div class="learn-content">${lesson.explanation.replace(/\n/g, '<br>')}</div>
    </div>

    <div class="learn-section animate-fadeInUp stagger-2">
      <div class="learn-section-title">📝 Examples</div>
      ${lesson.examples.map(ex => `
        <div class="learn-example-box">
          <div class="example-label">Example</div>
          <div class="example-text">${ex.text}</div>
          ${ex.note ? `<div class="example-note">💡 ${ex.note}</div>` : ''}
        </div>
      `).join('')}
    </div>

    ${lesson.commonMistakes.length > 0 ? `
    <div class="learn-section animate-fadeInUp stagger-3">
      <div class="learn-section-title">⚠️ Common Mistakes</div>
      ${lesson.commonMistakes.map(m => `
        <div class="learn-mistake-box">
          <div class="mistake-label">Common Mistake</div>
          <div style="margin-bottom: var(--space-2);">❌ <s>${m.wrong}</s></div>
          <div style="margin-bottom: var(--space-2);">✅ ${m.right}</div>
          <div class="example-note">💡 ${m.tip}</div>
        </div>
      `).join('')}
    </div>` : ''}

    ${lesson.tips.length > 0 ? `
    <div class="learn-section animate-fadeInUp stagger-4">
      <div class="learn-section-title">💡 Pro Tips</div>
      ${lesson.tips.map(t => `
        <div class="learn-tip-box">
          <div class="tip-label">Tip</div>
          <div>${t}</div>
        </div>
      `).join('')}
    </div>` : ''}
  `;

  // Quiz section
  if (!isComplete) {
    html += `
      <div class="learn-section animate-fadeInUp stagger-5" id="learn-quiz-section">
        <div class="learn-section-title">🧠 Quick Quiz</div>
        <p class="text-sm text-secondary mb-4">Test your understanding with 5 questions.</p>
        <div id="quiz-container"></div>
        <div id="quiz-result" class="hidden"></div>
      </div>
    `;
  } else {
    html += `
      <div class="card" style="text-align: center; background: var(--primary-bg); border-color: var(--primary);">
        <span style="font-size: 2rem;">✅</span>
        <p style="font-weight: 700; color: var(--primary); margin-top: var(--space-2);">Learn Activity Completed!</p>
      </div>
    `;
  }

  container.innerHTML = html;

  if (!isComplete) {
    initQuiz(day.quiz, dayNumber);
  }
}

function initQuiz(questions, dayNumber) {
  const quizContainer = document.getElementById('quiz-container');
  let currentQ = 0;
  let correctCount = 0;
  let answered = false;

  function renderQuestion() {
    answered = false;
    const q = questions[currentQ];
    const letters = ['A', 'B', 'C', 'D'];

    quizContainer.innerHTML = `
      <div class="mb-4">
        <p class="text-sm text-secondary">Question ${currentQ + 1} of ${questions.length}</p>
        <div class="progress-bar mb-4" style="margin-top: var(--space-2);">
          <div class="progress-bar-fill" style="width: ${(currentQ / questions.length) * 100}%"></div>
        </div>
      </div>
      <p style="font-weight: 600; margin-bottom: var(--space-4); font-size: var(--text-lg);">${q.question}</p>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" data-index="${i}">
            <span class="quiz-option-letter">${letters[i]}</span>
            <span class="quiz-option-text">${opt}</span>
          </button>
        `).join('')}
      </div>
      <div id="quiz-feedback" class="hidden"></div>
    `;

    // Add click handlers
    quizContainer.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => handleAnswer(parseInt(btn.dataset.index), q));
    });
  }

  function handleAnswer(selected, question) {
    if (answered) return;
    answered = true;

    const options = quizContainer.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.style.pointerEvents = 'none');

    const isCorrect = selected === question.correct;
    if (isCorrect) correctCount++;

    options[selected].classList.add(isCorrect ? 'correct' : 'incorrect');
    if (!isCorrect) {
      options[question.correct].classList.add('correct');
    }

    const feedbackEl = document.getElementById('quiz-feedback');
    feedbackEl.classList.remove('hidden');
    feedbackEl.className = isCorrect ? 'quiz-explanation' : 'quiz-explanation wrong';
    feedbackEl.innerHTML = `
      <strong>${isCorrect ? '✅ Correct!' : '❌ Not quite.'}</strong><br>
      ${question.explanation}
    `;

    // Auto-advance after delay
    setTimeout(() => {
      currentQ++;
      if (currentQ < questions.length) {
        renderQuestion();
      } else {
        showQuizResult(correctCount, questions.length, dayNumber);
      }
    }, 2500);
  }

  function showQuizResult(correct, total, dayNumber) {
    const score = Math.round((correct / total) * 100);
    const resultEl = document.getElementById('quiz-result');
    const quizSection = document.getElementById('learn-quiz-section');

    quizContainer.innerHTML = `
      <div class="score-display">
        <div class="score-circle">
          <span class="score-value">${correct}/${total}</span>
          <span class="score-label">${score}%</span>
        </div>
        <p style="font-weight: 700; font-size: var(--text-lg); margin-bottom: var(--space-2);">
          ${score >= 80 ? '🌟 Excellent!' : score >= 60 ? '👍 Good job!' : '📚 Keep practicing!'}
        </p>
        <p class="text-sm text-secondary mb-4">
          ${score >= 80 ? 'You have a strong grasp of this topic!' : 'Review the lesson and try again to improve your score.'}
        </p>
        <button class="btn btn-primary btn-full" id="complete-learn-btn">
          ✅ Complete Learn Activity
        </button>
      </div>
    `;

    document.getElementById('complete-learn-btn').addEventListener('click', () => {
      state.completeActivity('learn', score);
      state.set('todayScores.learn', score);
      awardActivityXP('Learn');
      showToast('Activity Complete!', 'Learn activity finished! Score: ' + score + '%', 'success');
      
      // Re-render as completed
      const parent = quizContainer.closest('.activity-content');
      if (parent) renderLearn(parent, dayNumber);
    });
  }

  renderQuestion();
}
