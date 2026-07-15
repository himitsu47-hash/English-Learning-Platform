// ============================================
// CONVERSATION.JS — AI Conversation Module
// ============================================

import { state } from './state.js';
import { curriculum } from './curriculum.js';
import { aiService } from './ai-service.js';
import { awardActivityXP } from './gamification.js';
import { showToast, escapeHtml } from './utils.js';

export function renderConversation(container, dayNumber) {
  const day = curriculum.find(d => d.day === dayNumber);
  if (!day) { container.innerHTML = '<p>Lesson not found.</p>'; return; }

  const isComplete = state.get('activities.conversation');
  const savedHistory = state.get(`lessonChatHistory.${dayNumber}`) || [];

  let html = `
    <div class="card animate-fadeInUp" style="margin-bottom: var(--space-4);">
      <div class="learn-section-title">💬 AI Conversation Practice</div>
      <p class="text-sm text-secondary">Practice speaking about: <strong>${day.topic}</strong></p>
      <p class="text-xs text-tertiary mt-2">Have at least 5 exchanges to complete this activity.</p>
    </div>

    <div class="card animate-fadeInUp stagger-2" 
         style="padding: 0; overflow: hidden; height: 400px; display: flex; flex-direction: column;">
      <div id="conv-messages" class="chat-container" 
           style="flex: 1; overflow-y: auto; padding: var(--space-4);">
      </div>
      
      <div class="chat-input-area">
        <input type="text" class="chat-input" id="conv-input" 
               placeholder="${isComplete ? 'Conversation completed!' : 'Type your message...'}" 
               ${isComplete ? 'disabled' : ''}>
        <button class="chat-send-btn" id="conv-send" ${isComplete ? 'disabled' : ''}>➤</button>
      </div>
    </div>

    ${!isComplete ? `
    <div id="conv-complete-area" class="hidden" style="margin-top: var(--space-4);">
      <button class="btn btn-primary btn-full" id="conv-complete-btn">
        ✅ Complete Conversation Activity
      </button>
    </div>` : `
    <div class="card" style="text-align: center; background: var(--primary-bg); border-color: var(--primary); margin-top: var(--space-4);">
      <span style="font-size: 2rem;">✅</span>
      <p style="font-weight: 700; color: var(--primary); margin-top: var(--space-2);">Conversation Activity Completed!</p>
    </div>`}
  `;

  container.innerHTML = html;

  const messagesEl = document.getElementById('conv-messages');
  const inputEl = document.getElementById('conv-input');
  const sendBtn = document.getElementById('conv-send');
  let messageCount = savedHistory.length;

  // Reset AI conversation context
  aiService.resetConversation();

  // Load saved messages
  if (savedHistory.length > 0) {
    savedHistory.forEach(msg => {
      addMessageBubble(messagesEl, msg.text, msg.role);
    });
  } else {
    // Show initial AI message
    const greeting = day.conversationStarter;
    addMessageBubble(messagesEl, greeting, 'ai');
    saveMessage(dayNumber, 'ai', greeting);
    messageCount = 1;
  }

  scrollToBottom(messagesEl);

  if (!isComplete) {
    const sendMessage = async () => {
      const text = inputEl.value.trim();
      if (!text) return;

      inputEl.value = '';
      addMessageBubble(messagesEl, text, 'user');
      saveMessage(dayNumber, 'user', text);
      messageCount++;

      // Show typing indicator
      const typingEl = addTypingIndicator(messagesEl);
      scrollToBottom(messagesEl);

      // Get AI response
      const response = await aiService.chat(text, day.topic, day.lesson.title);
      
      typingEl.remove();
      addMessageBubble(messagesEl, response, 'ai');
      saveMessage(dayNumber, 'ai', response);
      messageCount++;
      scrollToBottom(messagesEl);

      // Check if enough exchanges (5 user messages = 10 total messages)
      const userMessages = Math.floor(messageCount / 2);
      if (userMessages >= 5 && !isComplete) {
        const completeArea = document.getElementById('conv-complete-area');
        if (completeArea) completeArea.classList.remove('hidden');
      }
    };

    sendBtn.addEventListener('click', sendMessage);
    inputEl.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });

    // Complete button
    const completeBtn = document.getElementById('conv-complete-btn');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        state.completeActivity('conversation', 100);
        state.set('todayScores.conversation', 100);
        awardActivityXP('Conversation');
        showToast('Activity Complete!', 'Great conversation practice!', 'success');
        renderConversation(container, dayNumber);
      });
    }
  }
}

function addMessageBubble(container, text, role) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble chat-bubble-${role === 'user' ? 'user' : 'ai'}`;
  
  // Format AI messages with corrections highlighted
  let formattedText = escapeHtml(text);
  formattedText = formattedText
    .replace(/✏️ Correction:(.*?)(?=\n|$)/g, '<span class="correction">✏️ Correction:$1</span>')
    .replace(/💡 Tip:(.*?)(?=\n|$)/g, '<span class="suggestion">💡 Tip:$1</span>')
    .replace(/\n/g, '<br>');
  
  bubble.innerHTML = formattedText;
  container.appendChild(bubble);
}

function addTypingIndicator(container) {
  const el = document.createElement('div');
  el.className = 'chat-bubble chat-bubble-ai';
  el.innerHTML = '<div class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>';
  container.appendChild(el);
  return el;
}

function saveMessage(dayNumber, role, text) {
  const history = state.get(`lessonChatHistory.${dayNumber}`) || [];
  history.push({ role, text, time: Date.now() });
  state.set(`lessonChatHistory.${dayNumber}`, history);
}

function scrollToBottom(el) {
  setTimeout(() => { el.scrollTop = el.scrollHeight; }, 50);
}
