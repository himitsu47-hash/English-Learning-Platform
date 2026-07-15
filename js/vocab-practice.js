// ============================================
// VOCAB-PRACTICE.JS — Vocabulary Cards & Quiz
// ============================================

import { state } from './state.js';
import { getVocabForDay, getVocabQuiz } from './vocabulary.js';
import { awardActivityXP } from './gamification.js';
import { showToast, speak } from './utils.js';

export function renderVocabPractice(container, dayNumber) {
  const words = getVocabForDay(dayNumber);
  const isComplete = state.get('activities.vocabulary');
  
  let currentCard = 0;
  let quizMode = false;

  function render() {
    if (quizMode) {
      renderVocabQuiz(container, words, dayNumber);
      return;
    }

    container.innerHTML = `
      <div class="card animate-fadeInUp" style="margin-bottom: var(--space-4);">
        <div class="learn-section-title">📚 Vocabulary — ${words.length} New Words</div>
        <p class="text-sm text-secondary">Tap a card to flip it and see the meaning.</p>
        <div class="progress-bar mt-2">
          <div class="progress-bar-fill violet" style="width: ${((currentCard + 1) / words.length) * 100}%"></div>
        </div>
        <p class="text-xs text-tertiary mt-2">Word ${currentCard + 1} of ${words.length}</p>
      </div>

      <div class="vocab-card-container animate-scaleIn" id="vocab-flip-card">
        <div class="vocab-card" id="vocab-card">
          <div class="vocab-card-face vocab-card-front">
            <div class="vocab-word">${words[currentCard].word}</div>
            <div class="vocab-pronunciation">${words[currentCard].pronunciation}</div>
            <div class="vocab-pos">${words[currentCard].partOfSpeech}</div>
            <button class="btn btn-ghost btn-sm mt-4" id="speak-word-btn" style="z-index: 2; position: relative;">
              🔊 Listen
            </button>
            <div class="vocab-tap-hint">👆 Tap to see meaning</div>
          </div>
          <div class="vocab-card-face vocab-card-back">
            <div class="vocab-meaning">${words[currentCard].meaning}</div>
            <div class="vocab-example">"${words[currentCard].example}"</div>
            ${words[currentCard].synonyms.length > 0 ? `
              <div style="margin-bottom: var(--space-2); width: 100%;">
                <span class="text-xs font-bold text-secondary">Synonyms:</span>
              </div>
              <div class="vocab-synonyms">
                ${words[currentCard].synonyms.map(s => `<span class="vocab-synonym-tag">${s}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      </div>

      <div class="flex gap-3" style="margin-top: var(--space-4); justify-content: center;">
        <button class="btn btn-secondary" id="vocab-prev" ${currentCard === 0 ? 'disabled' : ''}>
          ← Previous
        </button>
        <button class="btn btn-primary" id="vocab-next">
          ${currentCard === words.length - 1 ? '🧠 Take Quiz' : 'Next →'}
        </button>
      </div>
    `;

    // Flip card
    document.getElementById('vocab-flip-card').addEventListener('click', (e) => {
      if (e.target.id === 'speak-word-btn') return;
      document.getElementById('vocab-card').classList.toggle('flipped');
    });

    // Speak
    document.getElementById('speak-word-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      speak(words[currentCard].word);
    });

    // Navigation
    document.getElementById('vocab-prev').addEventListener('click', () => {
      if (currentCard > 0) { currentCard--; render(); }
    });

    document.getElementById('vocab-next').addEventListener('click', () => {
      if (currentCard < words.length - 1) {
        currentCard++;
        render();
      } else {
        quizMode = true;
        render();
      }
    });
  }

  if (isComplete) {
    container.innerHTML = `
      <div class="card animate-fadeInUp" style="margin-bottom: var(--space-4);">
        <div class="learn-section-title">📚 Today's Vocabulary</div>
        <div style="display: grid; gap: var(--space-2); margin-top: var(--space-3);">
          ${words.map(w => `
            <div class="card" style="padding: var(--space-3); cursor: pointer;" onclick="if(window.speechSynthesis){const u=new SpeechSynthesisUtterance('${w.word}');u.lang='en-US';speechSynthesis.speak(u)}">
              <div class="flex items-center justify-between">
                <div>
                  <strong style="color: var(--primary);">${w.word}</strong>
                  <span class="text-xs text-tertiary"> (${w.partOfSpeech})</span>
                </div>
                <span class="text-sm">🔊</span>
              </div>
              <p class="text-sm text-secondary mt-1">${w.meaning}</p>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="card" style="text-align: center; background: var(--primary-bg); border-color: var(--primary);">
        <span style="font-size: 2rem;">✅</span>
        <p style="font-weight: 700; color: var(--primary); margin-top: var(--space-2);">Vocabulary Activity Completed!</p>
      </div>
    `;
  } else {
    render();
  }
}

function renderVocabQuiz(container, words, dayNumber) {
  const questions = getVocabQuiz(words);
  let currentQ = 0;
  let correctCount = 0;
  let answered = false;

  function renderQuestion() {
    answered = false;
    const q = questions[currentQ];
    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
      <div class="card animate-fadeInUp" style="margin-bottom: var(--space-4);">
        <div class="learn-section-title">🧠 Vocabulary Quiz</div>
        <p class="text-sm text-secondary">Question ${currentQ + 1} of ${questions.length}</p>
        <div class="progress-bar mt-2">
          <div class="progress-bar-fill orange" style="width: ${(currentQ / questions.length) * 100}%"></div>
        </div>
      </div>

      <div class="animate-fadeInUp stagger-2">
        <p style="font-weight: 600; margin-bottom: var(--space-4); font-size: var(--text-lg);">${q.question}</p>
        <div class="quiz-options">
          ${q.options.map((opt, i) => `
            <button class="quiz-option" data-index="${i}">
              <span class="quiz-option-letter">${letters[i]}</span>
              <span class="quiz-option-text">${opt}</span>
            </button>
          `).join('')}
        </div>
        <div id="vquiz-feedback" class="hidden"></div>
      </div>
    `;

    container.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const selected = parseInt(btn.dataset.index);
        const isCorrect = selected === q.correct;
        if (isCorrect) correctCount++;

        const options = container.querySelectorAll('.quiz-option');
        options.forEach(opt => opt.style.pointerEvents = 'none');
        options[selected].classList.add(isCorrect ? 'correct' : 'incorrect');
        if (!isCorrect) options[q.correct].classList.add('correct');

        const fb = document.getElementById('vquiz-feedback');
        fb.classList.remove('hidden');
        fb.className = isCorrect ? 'quiz-explanation' : 'quiz-explanation wrong';
        fb.innerHTML = `<strong>${isCorrect ? '✅ Correct!' : '❌ Not quite.'}</strong><br>${q.explanation}`;

        setTimeout(() => {
          currentQ++;
          if (currentQ < questions.length) {
            renderQuestion();
          } else {
            showVocabResult();
          }
        }, 2500);
      });
    });
  }

  function showVocabResult() {
    const score = Math.round((correctCount / questions.length) * 100);
    container.innerHTML = `
      <div class="score-display animate-scaleIn">
        <div class="score-circle">
          <span class="score-value">${correctCount}/${questions.length}</span>
          <span class="score-label">${score}%</span>
        </div>
        <p style="font-weight: 700; font-size: var(--text-lg); margin-bottom: var(--space-2);">
          ${score >= 80 ? '📚 Vocabulary Master!' : score >= 60 ? '📖 Good knowledge!' : '📝 Keep reviewing!'}
        </p>
        <button class="btn btn-primary btn-full" id="complete-vocab-btn">
          ✅ Complete Vocabulary Activity
        </button>
      </div>
    `;

    document.getElementById('complete-vocab-btn').addEventListener('click', () => {
      state.completeActivity('vocabulary', score);
      state.set('todayScores.vocabulary', score);
      awardActivityXP('Vocabulary');
      showToast('Activity Complete!', 'Vocabulary activity finished!', 'success');
      renderVocabPractice(container, dayNumber);
    });
  }

  renderQuestion();
}
