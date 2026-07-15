// ============================================
// WRITING.JS — Writing Practice Module
// ============================================

import { state } from './state.js';
import { curriculum } from './curriculum.js';
import { aiService } from './ai-service.js';
import { awardActivityXP } from './gamification.js';
import { showToast, escapeHtml } from './utils.js';

export function renderWriting(container, dayNumber) {
  const day = curriculum.find(d => d.day === dayNumber);
  if (!day) { container.innerHTML = '<p>Lesson not found.</p>'; return; }

  const isComplete = state.get('activities.writing');
  const savedFeedback = state.get(`writingFeedback.${dayNumber}`);
  const savedResponses = state.get(`writingResponses.${dayNumber}`) || [];

  if (isComplete && savedFeedback) {
    renderWritingResult(container, savedFeedback, savedResponses, day);
    return;
  }

  const prompt = day.writingPrompt;

  let html = `
    <div class="writing-prompt-card animate-fadeInUp">
      <div class="writing-prompt-title">✍️ Writing Prompt</div>
      <div class="writing-prompt-text">${prompt.instruction}</div>
      ${prompt.hint ? `<p class="text-xs text-secondary mt-2">💡 Hint: ${prompt.hint}</p>` : ''}
    </div>

    <div class="learn-section animate-fadeInUp stagger-2">
      <div class="learn-section-title">📝 Write Your Sentences</div>
      <div class="writing-sentences" id="writing-sentences">
        ${Array.from({length: 10}, (_, i) => `
          <div class="writing-sentence-row">
            <span class="writing-sentence-num">${i + 1}</span>
            <input type="text" class="input-field writing-input" 
                   placeholder="Write sentence ${i + 1}..." 
                   data-index="${i}"
                   value="${savedResponses[i] || ''}"
                   ${isComplete ? 'disabled' : ''}>
          </div>
        `).join('')}
      </div>
    </div>

    ${!isComplete ? `
    <div class="animate-fadeInUp stagger-3" style="margin-top: var(--space-4);">
      <button class="btn btn-primary btn-full btn-lg" id="check-writing-btn">
        ✨ Check My Writing
      </button>
      <p class="text-xs text-secondary text-center mt-2">
        ${aiService.hasApiKey() ? '🤖 AI will evaluate your sentences' : '📝 Basic grammar check (add API key for AI feedback)'}
      </p>
    </div>

    <div id="writing-feedback" class="hidden"></div>
    ` : ''}
  `;

  container.innerHTML = html;

  if (!isComplete) {
    // Save as user types
    container.querySelectorAll('.writing-input').forEach(input => {
      input.addEventListener('input', () => {
        const sentences = [];
        container.querySelectorAll('.writing-input').forEach(inp => sentences.push(inp.value));
        state.set(`writingResponses.${dayNumber}`, sentences);
      });
    });

    document.getElementById('check-writing-btn').addEventListener('click', () => handleWritingSubmit(container, dayNumber, day));
  }
}

async function handleWritingSubmit(container, dayNumber, day) {
  const inputs = container.querySelectorAll('.writing-input');
  const sentences = [];
  inputs.forEach(inp => sentences.push(inp.value.trim()));

  const filledCount = sentences.filter(s => s.length > 0).length;
  if (filledCount < 5) {
    showToast('Too Few Sentences', 'Please write at least 5 sentences.', 'warning');
    return;
  }

  const btn = document.getElementById('check-writing-btn');
  btn.disabled = true;
  btn.innerHTML = '<span class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></span> Checking...';

  const result = await aiService.evaluateWriting(
    sentences.filter(s => s.length > 0),
    day.writingPrompt.topic,
    day.lesson.title
  );

  const score = result.score * 10; // Convert to 0-100

  // Save feedback
  state.set(`writingFeedback.${dayNumber}`, { feedback: result.feedback, score });
  state.set(`writingResponses.${dayNumber}`, sentences);
  state.completeActivity('writing', score);
  state.set('todayScores.writing', score);
  awardActivityXP('Writing');

  showToast('Writing Checked!', `Score: ${result.score}/10`, 'success');

  // Show results
  renderWritingResult(container, { feedback: result.feedback, score }, sentences, day);
}

function renderWritingResult(container, feedback, sentences, day) {
  container.innerHTML = `
    <div class="writing-prompt-card animate-fadeInUp">
      <div class="writing-prompt-title">✍️ Writing Prompt</div>
      <div class="writing-prompt-text">${day.writingPrompt.instruction}</div>
    </div>

    <div class="card animate-fadeInUp stagger-2" style="margin-top: var(--space-4);">
      <div class="learn-section-title">📊 Your Results</div>
      <div class="score-display" style="padding: var(--space-4) 0;">
        <div class="score-circle" style="width: 100px; height: 100px;">
          <span class="score-value" style="font-size: var(--text-2xl);">${Math.round(feedback.score / 10)}/10</span>
        </div>
      </div>
    </div>

    <div class="card animate-fadeInUp stagger-3" style="margin-top: var(--space-4);">
      <div class="learn-section-title">📝 AI Feedback</div>
      <div class="learn-content" style="white-space: pre-wrap; font-size: var(--text-sm);">${escapeHtml(feedback.feedback)}</div>
    </div>

    <div class="card" style="text-align: center; background: var(--primary-bg); border-color: var(--primary); margin-top: var(--space-4);">
      <span style="font-size: 2rem;">✅</span>
      <p style="font-weight: 700; color: var(--primary); margin-top: var(--space-2);">Writing Activity Completed!</p>
    </div>
  `;
}
