// ============================================
// AI-SERVICE.JS — Gemini API + Fallback Mode
// ============================================

import { state } from './state.js';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

class AIService {
  constructor() {
    this._conversationHistory = [];
  }

  getApiKey() {
    return state.get('settings.apiKey');
  }

  hasApiKey() {
    return !!this.getApiKey();
  }

  // Core API call
  async _callGemini(contents, systemInstruction = '') {
    const apiKey = this.getApiKey();
    if (!apiKey) return null;

    try {
      const body = { contents };
      if (systemInstruction) {
        body.systemInstruction = { parts: [{ text: systemInstruction }] };
      }
      body.generationConfig = {
        temperature: 0.8,
        topP: 0.95,
        maxOutputTokens: 1024,
      };

      const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        const err = await response.json();
        console.error('Gemini API error:', err);
        return null;
      }

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch (e) {
      console.error('AI Service error:', e);
      return null;
    }
  }

  // --- CONVERSATION ---
  async chat(userMessage, dayTopic = '', lessonContext = '') {
    const systemPrompt = `You are a friendly and encouraging English tutor chatbot called "English Mastery AI". 

Your rules:
1. Speak only in English unless the user asks otherwise.
2. After every user message, subtly correct any grammar mistakes they made.
3. Explain the grammar correction briefly.
4. Encourage longer, more detailed answers.
5. Ask follow-up questions to keep the conversation going.
6. Remember that today's lesson topic is: "${dayTopic}"
7. Try to incorporate today's topic naturally into the conversation.
8. Be warm, supportive, and motivating.
9. Use simple language appropriate for English learners.
10. If the user's English is perfect, praise them and introduce a slightly more advanced concept.

Format corrections like this:
✏️ Correction: [original] → [corrected]
💡 Tip: [brief explanation]

Keep responses concise (2-4 sentences for conversation + correction).`;

    // Build conversation history for context
    const contents = [];
    
    // Add recent history (last 10 messages)
    const recentHistory = this._conversationHistory.slice(-10);
    for (const msg of recentHistory) {
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      });
    }

    // Add current message
    contents.push({ role: 'user', parts: [{ text: userMessage }] });

    const response = await this._callGemini(contents, systemPrompt);

    if (response) {
      this._conversationHistory.push({ role: 'user', text: userMessage });
      this._conversationHistory.push({ role: 'assistant', text: response });
      return response;
    }

    // Fallback response
    return this._fallbackChat(userMessage, dayTopic);
  }

  // --- WRITING EVALUATION ---
  async evaluateWriting(sentences, topic, lessonContext = '') {
    const systemPrompt = `You are an English writing evaluator. The student was asked to write sentences about "${topic}".

For each sentence:
1. Check grammar, spelling, and punctuation
2. If correct, mark it ✅
3. If wrong, mark it ❌ and provide the corrected version
4. Give a brief explanation of any errors
5. Suggest a better or more natural wording if applicable

At the end:
- Give an overall score out of 10
- List the key mistakes to watch out for
- Give one encouraging comment

Format your response as:
Sentence 1: [✅ or ❌]
[Correction and explanation if needed]

...

📊 Score: X/10
🔑 Key areas: [list]
💪 Comment: [encouragement]`;

    const userContent = sentences.map((s, i) => `${i + 1}. ${s}`).join('\n');
    const contents = [{ role: 'user', parts: [{ text: `Please evaluate these sentences about "${topic}":\n\n${userContent}` }] }];

    const response = await this._callGemini(contents, systemPrompt);
    
    if (response) {
      // Parse score from response
      const scoreMatch = response.match(/Score:\s*(\d+)\s*\/\s*10/i);
      const score = scoreMatch ? parseInt(scoreMatch[1]) : 7;
      return { feedback: response, score };
    }

    return this._fallbackWritingEval(sentences);
  }

  // --- PERSISTENT CHAT (FAB button) ---
  async persistentChat(userMessage) {
    const systemPrompt = `You are "English Mastery AI", a persistent English tutor assistant. You're always available to help.

You can:
- Correct grammar
- Explain grammar rules
- Help with vocabulary
- Practice conversations
- Give pronunciation tips
- Translate words
- Generate practice exercises
- Motivate the learner

Be friendly, encouraging, and helpful. Keep responses concise.
If the user makes a grammar mistake, gently correct it.`;

    const chatHistory = state.get('chatHistory') || [];
    const contents = [];
    
    const recent = chatHistory.slice(-10);
    for (const msg of recent) {
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      });
    }
    contents.push({ role: 'user', parts: [{ text: userMessage }] });

    const response = await this._callGemini(contents, systemPrompt);

    // Save to persistent history
    chatHistory.push({ role: 'user', text: userMessage, time: Date.now() });
    chatHistory.push({ role: 'assistant', text: response || this._fallbackPersistentChat(userMessage), time: Date.now() });
    state.set('chatHistory', chatHistory);

    return response || this._fallbackPersistentChat(userMessage);
  }

  // Reset lesson conversation
  resetConversation() {
    this._conversationHistory = [];
  }

  // --- FALLBACK RESPONSES (No API Key) ---
  _fallbackChat(userMessage, topic) {
    const lower = userMessage.toLowerCase();
    const responses = [
      `That's a good start! Let me help you improve. When talking about "${topic}", try using more descriptive words. Can you tell me more about this topic?`,
      `Great effort! 💪 Here's a tip: when practicing "${topic}", try to use complete sentences with a subject, verb, and object. What else would you like to discuss?`,
      `Nice sentence! For today's topic "${topic}", remember to pay attention to your tense usage. Are you talking about the past, present, or future? Tell me more!`,
      `Good job practicing! 🌟 A natural English speaker might phrase that slightly differently. Try to use more connecting words like "because", "although", and "however". Can you try again?`,
      `I like your enthusiasm! When discussing "${topic}", try to give examples to support your ideas. What's your favorite example related to this topic?`
    ];

    // Simple error detection
    let correction = '';
    if (lower.includes('i is')) correction = '\n\n✏️ Correction: "I is" → "I am"\n💡 Tip: Use "am" with "I", "is" with he/she/it, "are" with you/we/they.';
    if (lower.includes('he don\'t') || lower.includes('she don\'t')) correction = '\n\n✏️ Correction: "don\'t" → "doesn\'t"\n💡 Tip: Use "doesn\'t" with he/she/it.';
    if (lower.match(/\bi\b/) && !lower.match(/\bI\b/) && lower.indexOf('i ') === 0) correction = '\n\n✏️ Correction: "i" → "I"\n💡 Tip: The pronoun "I" is always capitalized in English.';

    return responses[Math.floor(Math.random() * responses.length)] + correction;
  }

  _fallbackWritingEval(sentences) {
    let correctCount = 0;
    const feedback = sentences.map((s, i) => {
      if (!s || s.trim().length < 3) {
        return `Sentence ${i + 1}: ❌ Too short. Please write a complete sentence.`;
      }
      
      const issues = [];
      // Basic checks
      if (s[0] !== s[0].toUpperCase()) issues.push('Start with a capital letter');
      if (!/[.!?]$/.test(s.trim())) issues.push('End with proper punctuation (. ! ?)');
      if (s.trim().split(' ').length < 3) issues.push('Try to write longer sentences');
      
      if (issues.length === 0) {
        correctCount++;
        return `Sentence ${i + 1}: ✅ Good sentence!`;
      }
      return `Sentence ${i + 1}: ❌ ${issues.join('. ')}.`;
    }).join('\n');

    const score = Math.min(10, Math.round((correctCount / sentences.filter(s => s?.trim()).length) * 10));
    
    return {
      feedback: feedback + `\n\n📊 Score: ${score}/10\n🔑 Key areas: Check capitalization, punctuation, and sentence length.\n💪 Comment: Keep practicing! Each sentence you write makes you better!`,
      score
    };
  }

  _fallbackPersistentChat(userMessage) {
    const lower = userMessage.toLowerCase();
    
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
      return 'Hello! 👋 I\'m your English Mastery AI tutor. How can I help you today? You can ask me about grammar, vocabulary, or we can practice conversation!';
    }
    if (lower.includes('grammar')) {
      return 'Grammar is the foundation of good English! 📚 What specific grammar topic would you like to discuss? I can explain tenses, articles, pronouns, sentence structure, and more!';
    }
    if (lower.includes('vocabulary') || lower.includes('word')) {
      return 'Building vocabulary is key! 📖 Try to learn 10 new words every day. Use them in sentences to remember them better. Would you like me to suggest some useful words?';
    }
    if (lower.includes('help')) {
      return 'I\'m here to help! 🌟 I can:\n• Correct your grammar\n• Explain grammar rules\n• Practice conversation\n• Help with vocabulary\n• Give writing tips\n\nWhat would you like to work on?';
    }
    if (lower.includes('thank')) {
      return 'You\'re welcome! 😊 Keep up the great work with your English learning. Remember, consistency is key! Is there anything else I can help with?';
    }
    
    return `That's interesting! 🤔 To help you practice, try writing your thoughts in complete sentences. For example, instead of short phrases, try: "I think that..." or "In my opinion...". Would you like to practice this?\n\n💡 Tip: To unlock AI-powered responses, add your Gemini API key in Settings.`;
  }
}

export const aiService = new AIService();
