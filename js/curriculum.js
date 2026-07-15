// ============================================
// CURRICULUM.JS — Complete 56-Day Curriculum
// ============================================
// Each day has: topic, weekTitle, lesson, quiz, writingPrompt, conversationStarter

export const WEEKS = [
  'Grammar Basics',
  'Tenses',
  'Advanced Grammar',
  'Sentence Formation',
  'Communication Skills',
  'Professional English',
  'Fluency Building',
  'Revision & Mastery'
];

export const curriculum = [
  // ============================
  // WEEK 1 — Grammar Basics
  // ============================
  {
    day: 1, week: 1, topic: 'Parts of Speech', weekTitle: WEEKS[0],
    lesson: {
      title: 'Parts of Speech',
      explanation: `Every word in English belongs to a category called a <strong>part of speech</strong>. Understanding these categories is the foundation of building correct sentences.\n\nThere are <strong>8 main parts of speech</strong>:\n\n<strong>1. Noun</strong> — A word that names a person, place, thing, or idea.\n<strong>2. Pronoun</strong> — A word that replaces a noun (he, she, it, they).\n<strong>3. Verb</strong> — A word that shows action or state of being.\n<strong>4. Adjective</strong> — A word that describes a noun.\n<strong>5. Adverb</strong> — A word that describes a verb, adjective, or another adverb.\n<strong>6. Preposition</strong> — A word that shows relationship (in, on, at, by).\n<strong>7. Conjunction</strong> — A word that connects words or sentences (and, but, or).\n<strong>8. Interjection</strong> — A word that expresses emotion (wow, ouch, hey).`,
      examples: [
        { text: 'The <u>tall</u> <u>boy</u> <u>runs</u> <u>quickly</u>.', note: 'tall = adjective, boy = noun, runs = verb, quickly = adverb' },
        { text: 'She <u>and</u> I went <u>to</u> the park.', note: 'and = conjunction, to = preposition' },
        { text: '<u>Wow</u>! That is amazing!', note: 'Wow = interjection' }
      ],
      commonMistakes: [
        { wrong: 'He play football.', right: 'He plays football.', tip: 'The verb must agree with the subject.' },
        { wrong: 'She is beauty.', right: 'She is beautiful.', tip: '"Beauty" is a noun; "beautiful" is the adjective.' }
      ],
      tips: ['A word can be different parts of speech depending on how it is used. "Run" can be a verb (I run) or a noun (a morning run).']
    },
    quiz: [
      { question: 'Which word is a noun?', options: ['Run', 'Beautiful', 'Happiness', 'Quickly'], correct: 2, explanation: '"Happiness" is a noun — it names an idea/feeling.' },
      { question: 'What part of speech is "quickly"?', options: ['Adjective', 'Adverb', 'Verb', 'Noun'], correct: 1, explanation: '"Quickly" describes how an action is done — it\'s an adverb.' },
      { question: '"She sings beautifully." What is "beautifully"?', options: ['Noun', 'Adjective', 'Adverb', 'Verb'], correct: 2, explanation: '"Beautifully" modifies the verb "sings" — it\'s an adverb.' },
      { question: 'Which is a conjunction?', options: ['In', 'But', 'Wow', 'Fast'], correct: 1, explanation: '"But" connects two ideas — it\'s a conjunction.' },
      { question: '"The cat sat on the mat." What is "on"?', options: ['Verb', 'Noun', 'Preposition', 'Adverb'], correct: 2, explanation: '"On" shows the relationship between the cat and the mat.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences, each using at least 3 different parts of speech. Label the parts of speech you used.', topic: 'Parts of Speech Practice', hint: 'Try to use all 8 parts of speech across your sentences.' },
    conversationStarter: 'Let\'s talk about your daily routine. I\'ll help you identify parts of speech in your sentences!'
  },
  {
    day: 2, week: 1, topic: 'Sentence Structure', weekTitle: WEEKS[0],
    lesson: {
      title: 'Sentence Structure',
      explanation: `A sentence is a group of words that expresses a complete thought. Every sentence needs at least a <strong>subject</strong> and a <strong>verb</strong>.\n\n<strong>Basic Structure: Subject + Verb + Object (SVO)</strong>\n\nThis is the most common sentence pattern in English.\n\n<strong>Subject</strong> — who or what the sentence is about\n<strong>Verb</strong> — the action or state\n<strong>Object</strong> — who or what receives the action\n\n<strong>Types of Sentences:</strong>\n1. <strong>Declarative</strong> — makes a statement (ends with .)\n2. <strong>Interrogative</strong> — asks a question (ends with ?)\n3. <strong>Imperative</strong> — gives a command (ends with . or !)\n4. <strong>Exclamatory</strong> — shows strong emotion (ends with !)`,
      examples: [
        { text: '<u>She</u> <u>reads</u> <u>books</u>.', note: 'Subject (She) + Verb (reads) + Object (books)' },
        { text: '<u>Do you</u> <u>like</u> <u>coffee</u>?', note: 'Interrogative sentence — asks a question' },
        { text: '<u>Close</u> the door.', note: 'Imperative — the subject "you" is implied' },
        { text: 'What a beautiful day<u>!</u>', note: 'Exclamatory — expresses strong feeling' }
      ],
      commonMistakes: [
        { wrong: 'Likes pizza.', right: 'He likes pizza.', tip: 'A sentence needs a subject.' },
        { wrong: 'The cat on the table.', right: 'The cat is on the table.', tip: 'A sentence needs a verb.' }
      ],
      tips: ['Every complete sentence must have a subject and a verb. Fragments (incomplete sentences) are common mistakes.']
    },
    quiz: [
      { question: 'What is the correct sentence structure in English?', options: ['SOV', 'SVO', 'VSO', 'OVS'], correct: 1, explanation: 'English follows Subject + Verb + Object order.' },
      { question: 'Which is a complete sentence?', options: ['Running in the park.', 'The big red ball.', 'She runs every day.', 'Because it was raining.'], correct: 2, explanation: '"She runs every day" has both a subject and a verb.' },
      { question: '"Close the window." is what type of sentence?', options: ['Declarative', 'Interrogative', 'Imperative', 'Exclamatory'], correct: 2, explanation: 'It gives a command — it\'s imperative.' },
      { question: 'What is the subject in "The children play outside"?', options: ['play', 'outside', 'The children', 'children play'], correct: 2, explanation: '"The children" is who the sentence is about.' },
      { question: 'Which sentence is interrogative?', options: ['I love music.', 'What time is it?', 'Please sit down.', 'How wonderful!'], correct: 1, explanation: '"What time is it?" asks a question.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences: 3 declarative, 3 interrogative, 2 imperative, and 2 exclamatory.', topic: 'Sentence Types', hint: 'Pay attention to the correct punctuation at the end of each sentence.' },
    conversationStarter: 'Let\'s practice building complete sentences. Tell me about your favorite place using proper sentence structure!'
  },
  {
    day: 3, week: 1, topic: 'Articles (A, An, The)', weekTitle: WEEKS[0],
    lesson: {
      title: 'Articles: A, An, The',
      explanation: `Articles are small but important words that come before nouns. English has three articles: <strong>a</strong>, <strong>an</strong>, and <strong>the</strong>.\n\n<strong>Indefinite Articles (a, an):</strong>\nUsed when talking about something <strong>general or not specific</strong>.\n• <strong>A</strong> — used before consonant sounds\n• <strong>An</strong> — used before vowel sounds\n\n<strong>Definite Article (the):</strong>\nUsed when talking about something <strong>specific</strong> that both speaker and listener know about.\n\n<strong>Key Rule:</strong> It's about the <em>sound</em>, not the letter!\n• "a university" (starts with /y/ sound)\n• "an hour" (the H is silent, starts with /ow/ sound)`,
      examples: [
        { text: 'I saw <u>a</u> dog in the park.', note: '"a" because "dog" starts with a consonant sound' },
        { text: 'She is <u>an</u> honest person.', note: '"an" because "honest" starts with a vowel sound (silent H)' },
        { text: 'Please close <u>the</u> door.', note: '"the" because we know which specific door' },
        { text: 'He is <u>a</u> European.', note: '"a" because "European" starts with /y/ sound' }
      ],
      commonMistakes: [
        { wrong: 'She is a honest woman.', right: 'She is an honest woman.', tip: 'The H in "honest" is silent — use "an".' },
        { wrong: 'I want to buy an uniform.', right: 'I want to buy a uniform.', tip: '"Uniform" starts with /y/ sound — use "a".' },
        { wrong: 'Sun rises in east.', right: 'The sun rises in the east.', tip: 'Use "the" for unique things (sun, moon, earth).' }
      ],
      tips: ['Don\'t use articles before most proper nouns (India, John), uncountable nouns in general (Water is important), or plural nouns used generally (Dogs are loyal).']
    },
    quiz: [
      { question: 'Choose the correct article: "__ apple a day keeps the doctor away."', options: ['A', 'An', 'The', 'No article'], correct: 1, explanation: '"Apple" starts with a vowel sound — use "an".' },
      { question: 'Which is correct?', options: ['a honest man', 'an honest man', 'the honest man', 'honest man'], correct: 1, explanation: '"Honest" starts with a vowel sound (silent H) — use "an".' },
      { question: '"I saw __ movie yesterday. __ movie was great."', options: ['a, A', 'the, The', 'a, The', 'an, The'], correct: 2, explanation: 'First mention = "a" (general), second mention = "the" (now specific).' },
      { question: 'Which sentence is correct?', options: ['She is a European.', 'She is an European.', 'She is the European.', 'She is European.'], correct: 0, explanation: '"European" starts with /y/ sound — use "a". Both A and D are acceptable.' },
      { question: 'When do we use "the"?', options: ['For general things', 'For something specific both people know', 'Always before nouns', 'Before vowels only'], correct: 1, explanation: '"The" is used for specific, known items.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences using "a", "an", and "the" correctly. Use at least 3 of each article.', topic: 'Articles Practice', hint: 'Remember: it\'s about the SOUND, not the letter!' },
    conversationStarter: 'Tell me about your home. I\'ll check if you\'re using articles correctly!'
  },
  {
    day: 4, week: 1, topic: 'Pronouns', weekTitle: WEEKS[0],
    lesson: {
      title: 'Pronouns',
      explanation: `A <strong>pronoun</strong> is a word that takes the place of a noun. We use pronouns to avoid repeating the same noun.\n\n<strong>Types of Pronouns:</strong>\n\n<strong>1. Personal Pronouns:</strong>\n• Subject: I, you, he, she, it, we, they\n• Object: me, you, him, her, it, us, them\n\n<strong>2. Possessive Pronouns:</strong> mine, yours, his, hers, its, ours, theirs\n\n<strong>3. Reflexive Pronouns:</strong> myself, yourself, himself, herself, itself, ourselves, themselves\n\n<strong>4. Demonstrative Pronouns:</strong> this, that, these, those\n\n<strong>5. Relative Pronouns:</strong> who, whom, which, that, whose`,
      examples: [
        { text: '<u>She</u> gave <u>him</u> a book.', note: 'She = subject pronoun, him = object pronoun' },
        { text: 'This book is <u>mine</u>.', note: 'mine = possessive pronoun (replaces "my book")' },
        { text: 'I did it <u>myself</u>.', note: 'myself = reflexive pronoun' },
        { text: 'The man <u>who</u> called is here.', note: 'who = relative pronoun' }
      ],
      commonMistakes: [
        { wrong: 'Me and him went to the store.', right: 'He and I went to the store.', tip: 'Use subject pronouns (I, he) as subjects.' },
        { wrong: 'The book is her.', right: 'The book is hers.', tip: 'Use possessive pronouns (hers) without a noun after.' },
        { wrong: 'He did it hisself.', right: 'He did it himself.', tip: '"Hisself" is not a word — use "himself".' }
      ],
      tips: ['To decide between "I" and "me", remove the other person: "She gave the book to John and (I/me)" → "She gave the book to me" → correct.']
    },
    quiz: [
      { question: 'Which is correct?', options: ['Him and I went.', 'He and I went.', 'He and me went.', 'Him and me went.'], correct: 1, explanation: 'Both are subjects, so use subject pronouns: He and I.' },
      { question: '"This book is __." Choose the possessive pronoun.', options: ['my', 'me', 'mine', 'I'], correct: 2, explanation: '"Mine" is a possessive pronoun that stands alone.' },
      { question: 'Which is a reflexive pronoun?', options: ['them', 'their', 'themselves', 'they'], correct: 2, explanation: '"Themselves" reflects back to the subject.' },
      { question: '"Give it to __."', options: ['I', 'me', 'my', 'myself'], correct: 1, explanation: '"Me" is the object pronoun after a preposition.' },
      { question: '"The girl __ won the prize is my friend."', options: ['which', 'whom', 'who', 'whose'], correct: 2, explanation: '"Who" is used for people as the subject of the clause.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences using different types of pronouns. Include at least one personal, possessive, reflexive, and demonstrative pronoun.', topic: 'Pronoun Practice', hint: 'Vary between subject and object pronouns.' },
    conversationStarter: 'Tell me about your family. Try to use different pronouns when referring to family members!'
  },
  {
    day: 5, week: 1, topic: 'Singular & Plural', weekTitle: WEEKS[0],
    lesson: {
      title: 'Singular & Plural Nouns',
      explanation: `<strong>Singular</strong> means one. <strong>Plural</strong> means more than one.\n\n<strong>Regular Plurals — Add -s or -es:</strong>\n• Most nouns: add <strong>-s</strong> (cat → cats, book → books)\n• Nouns ending in -s, -sh, -ch, -x, -z: add <strong>-es</strong> (bus → buses, wish → wishes)\n• Nouns ending in consonant + y: change y to <strong>-ies</strong> (city → cities, baby → babies)\n• Nouns ending in -f or -fe: change to <strong>-ves</strong> (leaf → leaves, knife → knives)\n\n<strong>Irregular Plurals:</strong>\n• man → men, woman → women, child → children\n• tooth → teeth, foot → feet, goose → geese\n• mouse → mice, person → people\n• sheep → sheep, fish → fish, deer → deer (no change!)`,
      examples: [
        { text: 'One <u>box</u> → Two <u>boxes</u>', note: 'Ends in -x, add -es' },
        { text: 'One <u>baby</u> → Three <u>babies</u>', note: 'Consonant + y, change to -ies' },
        { text: 'One <u>child</u> → Many <u>children</u>', note: 'Irregular plural' },
        { text: 'One <u>sheep</u> → Five <u>sheep</u>', note: 'Same form for singular and plural' }
      ],
      commonMistakes: [
        { wrong: 'I have two childs.', right: 'I have two children.', tip: '"Child" has an irregular plural.' },
        { wrong: 'The ladys are here.', right: 'The ladies are here.', tip: 'Consonant + y → change y to -ies.' },
        { wrong: 'There are many informations.', right: 'There is a lot of information.', tip: '"Information" is uncountable — no plural form.' }
      ],
      tips: ['Some nouns are uncountable and have no plural: water, rice, money, advice, furniture, information, news.']
    },
    quiz: [
      { question: 'What is the plural of "child"?', options: ['childs', 'childen', 'children', 'childes'], correct: 2, explanation: '"Child" has the irregular plural "children".' },
      { question: 'What is the plural of "city"?', options: ['citys', 'cities', 'cityes', 'city'], correct: 1, explanation: 'Consonant + y → change y to -ies.' },
      { question: 'Which noun has the same singular and plural form?', options: ['dog', 'sheep', 'cat', 'house'], correct: 1, explanation: '"Sheep" is the same in both forms.' },
      { question: 'What is the plural of "knife"?', options: ['knifes', 'knifys', 'knives', 'knifs'], correct: 2, explanation: '-fe becomes -ves: knife → knives.' },
      { question: 'Which sentence is correct?', options: ['I need some advices.', 'I need some advice.', 'I need an advice.', 'I need advices.'], correct: 1, explanation: '"Advice" is uncountable — no plural, no "a/an".' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences using plural nouns. Include at least 3 regular plurals and 3 irregular plurals.', topic: 'Singular & Plural', hint: 'Try to use some uncountable nouns correctly too!' },
    conversationStarter: 'Describe what you see around you right now. Try to use both singular and plural forms correctly!'
  },
  {
    day: 6, week: 1, topic: 'Basic Punctuation', weekTitle: WEEKS[0],
    lesson: {
      title: 'Basic Punctuation',
      explanation: `Punctuation marks are like traffic signals — they tell the reader when to stop, pause, or change direction.\n\n<strong>Essential Punctuation Marks:</strong>\n\n<strong>1. Period (.)</strong> — End of a statement\n<strong>2. Question Mark (?)</strong> — End of a question\n<strong>3. Exclamation Mark (!)</strong> — Shows strong emotion\n<strong>4. Comma (,)</strong> — Short pause, separates items in a list\n<strong>5. Apostrophe (')</strong> — Shows possession or contractions\n<strong>6. Quotation Marks (" ")</strong> — Show direct speech\n<strong>7. Colon (:)</strong> — Introduces a list or explanation\n<strong>8. Semicolon (;)</strong> — Connects related independent clauses\n\n<strong>Comma Rules:</strong>\n• Separate items in a list: I bought apples, oranges, and bananas.\n• After introductory words: However, she didn't agree.\n• Before conjunctions joining two complete sentences: I was tired, but I kept working.`,
      examples: [
        { text: 'She said, <u>"Hello!"</u>', note: 'Quotation marks for direct speech' },
        { text: 'It<u>\'s</u> a beautiful day.', note: 'Apostrophe for contraction (it is)' },
        { text: 'I need three things<u>:</u> milk, bread, and eggs.', note: 'Colon introduces a list' },
        { text: 'I was tired<u>;</u> I went to bed early.', note: 'Semicolon connects related sentences' }
      ],
      commonMistakes: [
        { wrong: 'Its raining today.', right: 'It\'s raining today.', tip: '"It\'s" = it is. "Its" = possessive (no apostrophe).' },
        { wrong: 'I like dogs cats and birds.', right: 'I like dogs, cats, and birds.', tip: 'Use commas to separate items in a list.' },
        { wrong: 'She asked, "where are you?"', right: 'She asked, "Where are you?"', tip: 'Capitalize the first word inside quotation marks.' }
      ],
      tips: ['The Oxford comma (comma before "and" in a list) is optional but recommended for clarity.']
    },
    quiz: [
      { question: 'Which sentence uses the apostrophe correctly?', options: ['The dog wagged it\'s tail.', 'The dogs bone is here.', 'She can\'t come today.', 'The cat\'s are sleeping.'], correct: 2, explanation: '"Can\'t" is a contraction of "cannot" — apostrophe is correct.' },
      { question: 'When do we use a semicolon?', options: ['To end a question', 'To connect two related sentences', 'To show possession', 'Before a list'], correct: 1, explanation: 'A semicolon joins two related independent clauses.' },
      { question: 'Which sentence has correct comma usage?', options: ['I bought milk bread and eggs.', 'I, bought milk bread and eggs.', 'I bought milk, bread, and eggs.', 'I bought, milk bread and eggs.'], correct: 2, explanation: 'Commas separate items in a list.' },
      { question: '"Its" vs "It\'s" — which is the contraction?', options: ['Its', 'It\'s', 'Both', 'Neither'], correct: 1, explanation: '"It\'s" = "it is" or "it has". "Its" is possessive.' },
      { question: 'What punctuation ends an imperative sentence?', options: ['Question mark', 'Period or exclamation mark', 'Semicolon', 'Colon'], correct: 1, explanation: 'Commands end with a period or exclamation mark.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences using at least 5 different punctuation marks correctly. Include commas, apostrophes, and quotation marks.', topic: 'Punctuation Practice', hint: 'Try writing some dialogue using quotation marks!' },
    conversationStarter: 'Let\'s play a punctuation game! I\'ll say sentences and you tell me which punctuation to use and why.'
  },
  {
    day: 7, week: 1, topic: 'Week 1 Review', weekTitle: WEEKS[0],
    lesson: {
      title: 'Week 1 Review — Grammar Basics',
      explanation: `Congratulations on completing your first week! Let's review everything you've learned.\n\n<strong>Day 1 — Parts of Speech:</strong> 8 categories (noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection)\n\n<strong>Day 2 — Sentence Structure:</strong> SVO pattern, 4 sentence types (declarative, interrogative, imperative, exclamatory)\n\n<strong>Day 3 — Articles:</strong> A (consonant sound), An (vowel sound), The (specific)\n\n<strong>Day 4 — Pronouns:</strong> Personal, possessive, reflexive, demonstrative, relative\n\n<strong>Day 5 — Singular & Plural:</strong> Regular rules (-s, -es, -ies, -ves) and irregular plurals\n\n<strong>Day 6 — Punctuation:</strong> Period, question mark, comma, apostrophe, quotation marks, colon, semicolon`,
      examples: [
        { text: 'The children\'s teacher asked, "Who can name the parts of speech?"', note: 'Uses article, plural, possessive apostrophe, and quotation marks' },
        { text: 'She and I studied grammar; it was very helpful.', note: 'Subject pronouns, semicolon, adverb' }
      ],
      commonMistakes: [
        { wrong: 'Me and her goes to school.', right: 'She and I go to school.', tip: 'Subject pronouns + correct verb agreement.' }
      ],
      tips: ['Review is the key to mastery. Try to use everything you learned this week in your daily conversations!']
    },
    quiz: [
      { question: 'Which is the correct sentence?', options: ['An university student reads a books.', 'A university student reads books.', 'The university student read a book.', 'A university student read the books.'], correct: 1, explanation: '"A" before "university" (consonant sound), "reads" for singular subject, "books" is plural.' },
      { question: '"They enjoyed themselves at the party." What type of pronoun is "themselves"?', options: ['Personal', 'Possessive', 'Reflexive', 'Demonstrative'], correct: 2, explanation: '"Themselves" reflects back to the subject "they".' },
      { question: 'What is the plural of "woman"?', options: ['womans', 'womens', 'women', 'womanes'], correct: 2, explanation: '"Woman" becomes "women" — irregular plural.' },
      { question: 'Identify the adverb: "She quickly finished her work."', options: ['She', 'quickly', 'finished', 'work'], correct: 1, explanation: '"Quickly" describes how she finished — it\'s an adverb.' },
      { question: 'Which sentence has correct punctuation?', options: ['Its a nice day isnt it.', 'It\'s a nice day, isn\'t it?', 'Its a nice day isnt it?', 'It\'s a nice day isn\'t it'], correct: 1, explanation: 'Contractions need apostrophes, comma before tag question, ends with ?' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences that demonstrate everything you learned this week. Try to show correct use of parts of speech, articles, pronouns, plurals, and punctuation.', topic: 'Week 1 Comprehensive Review', hint: 'Challenge yourself to use a variety of sentence types!' },
    conversationStarter: 'Let\'s have a free conversation! Tell me about a memorable day you had recently, and I\'ll help you improve your grammar.'
  },

  // ============================
  // WEEK 2 — Tenses
  // ============================
  {
    day: 8, week: 2, topic: 'Present Simple', weekTitle: WEEKS[1],
    lesson: {
      title: 'Present Simple Tense',
      explanation: `The <strong>Present Simple</strong> tense is used for habits, routines, facts, and general truths.\n\n<strong>Structure:</strong>\n• Positive: Subject + base verb (+s/es for he/she/it)\n• Negative: Subject + do/does + not + base verb\n• Question: Do/Does + subject + base verb?\n\n<strong>When to use:</strong>\n1. Habits and routines: I <em>wake up</em> at 7 AM.\n2. Facts and general truths: Water <em>boils</em> at 100°C.\n3. Scheduled events: The train <em>leaves</em> at 9 PM.\n4. Feelings and states: She <em>loves</em> chocolate.`,
      examples: [
        { text: 'I <u>drink</u> coffee every morning.', note: 'Habit/routine — no -s for "I"' },
        { text: 'She <u>works</u> at a hospital.', note: 'Add -s for he/she/it' },
        { text: 'They <u>don\'t live</u> in London.', note: 'Negative with "don\'t"' },
        { text: '<u>Does</u> he <u>speak</u> French?', note: 'Question with "does" + base verb' }
      ],
      commonMistakes: [
        { wrong: 'She work at a hospital.', right: 'She works at a hospital.', tip: 'Add -s for third person singular (he/she/it).' },
        { wrong: 'Does she works here?', right: 'Does she work here?', tip: 'After does/do, use the base form of the verb.' },
        { wrong: 'I am go to school daily.', right: 'I go to school daily.', tip: 'Don\'t use "am" with action verbs in present simple.' }
      ],
      tips: ['Time markers: always, usually, often, sometimes, rarely, never, every day, on Mondays, twice a week.']
    },
    quiz: [
      { question: 'Choose the correct form: "She __ to school every day."', options: ['go', 'goes', 'going', 'gone'], correct: 1, explanation: 'Third person singular (she) needs -es: goes.' },
      { question: 'Which is the correct negative?', options: ['He don\'t like coffee.', 'He doesn\'t likes coffee.', 'He doesn\'t like coffee.', 'He not like coffee.'], correct: 2, explanation: '"Doesn\'t" + base verb for third person singular.' },
      { question: 'When do we use Present Simple?', options: ['For actions happening now', 'For habits and facts', 'For past events', 'For future plans'], correct: 1, explanation: 'Present Simple is for habitual actions and general facts.' },
      { question: '"__ you speak English?"', options: ['Are', 'Do', 'Does', 'Is'], correct: 1, explanation: '"Do" is used with "you" for questions.' },
      { question: 'Which time word goes with Present Simple?', options: ['yesterday', 'right now', 'every morning', 'tomorrow'], correct: 2, explanation: '"Every morning" indicates a routine — Present Simple.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences about your daily routine using Present Simple tense. Use positive, negative, and question forms.', topic: 'Daily Routine', hint: 'Remember to add -s/-es for he/she/it!' },
    conversationStarter: 'What does your typical day look like? Walk me through your daily routine from morning to night.'
  },
  {
    day: 9, week: 2, topic: 'Present Continuous', weekTitle: WEEKS[1],
    lesson: {
      title: 'Present Continuous Tense',
      explanation: `The <strong>Present Continuous</strong> (also called Present Progressive) is used for actions happening <strong>right now</strong> or <strong>around this time</strong>.\n\n<strong>Structure:</strong>\n• Positive: Subject + am/is/are + verb-ing\n• Negative: Subject + am/is/are + not + verb-ing\n• Question: Am/Is/Are + subject + verb-ing?\n\n<strong>When to use:</strong>\n1. Actions happening now: I <em>am reading</em> a book.\n2. Temporary situations: She <em>is staying</em> with friends this week.\n3. Future arrangements: We <em>are meeting</em> tomorrow at 5.\n4. Changing/developing situations: Prices <em>are rising</em>.\n\n<strong>Spelling rules for -ing:</strong>\n• Most verbs: add -ing (read → reading)\n• Verbs ending in -e: drop e, add -ing (make → making)\n• Short verbs ending in consonant: double the consonant (run → running, sit → sitting)`,
      examples: [
        { text: 'I <u>am studying</u> English right now.', note: 'Action happening at this moment' },
        { text: 'She <u>is not working</u> today.', note: 'Negative form' },
        { text: '<u>Are</u> you <u>listening</u> to me?', note: 'Question form' },
        { text: 'We <u>are having</u> dinner at 8 tonight.', note: 'Future arrangement' }
      ],
      commonMistakes: [
        { wrong: 'I am know the answer.', right: 'I know the answer.', tip: '"Know" is a state verb — don\'t use continuous.' },
        { wrong: 'She is runing fast.', right: 'She is running fast.', tip: 'Double the consonant: run → running.' },
        { wrong: 'He is make dinner.', right: 'He is making dinner.', tip: 'Drop -e and add -ing: make → making.' }
      ],
      tips: ['State verbs (know, like, love, want, need, believe, understand, belong) are NOT used in continuous form.']
    },
    quiz: [
      { question: '"She __ a letter right now."', options: ['writes', 'is writing', 'write', 'written'], correct: 1, explanation: '"Right now" = Present Continuous: is writing.' },
      { question: 'Which verb CANNOT be used in continuous form?', options: ['run', 'eat', 'believe', 'dance'], correct: 2, explanation: '"Believe" is a state verb — use Simple present.' },
      { question: 'What is the -ing form of "sit"?', options: ['siting', 'sitting', 'siiting', 'sitteing'], correct: 1, explanation: 'Double the consonant: sit → sitting.' },
      { question: '"__ they __ for us?"', options: ['Are, waiting', 'Do, waiting', 'Is, wait', 'Are, wait'], correct: 0, explanation: 'Are + subject + verb-ing for questions.' },
      { question: 'Present Continuous can be used for:', options: ['Past habits', 'Future arrangements', 'General facts', 'Historical events'], correct: 1, explanation: 'We use Present Continuous for planned future events.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences using Present Continuous. Describe what different people are doing right now.', topic: 'What\'s Happening Now', hint: 'Try both positive and negative forms!' },
    conversationStarter: 'What are you doing right now? Tell me about your current situation and what\'s happening around you.'
  },
  {
    day: 10, week: 2, topic: 'Past Simple', weekTitle: WEEKS[1],
    lesson: {
      title: 'Past Simple Tense',
      explanation: `The <strong>Past Simple</strong> tense is used for completed actions in the past.\n\n<strong>Structure:</strong>\n• Positive: Subject + past form of verb\n• Negative: Subject + did not (didn\'t) + base verb\n• Question: Did + subject + base verb?\n\n<strong>Regular verbs</strong> — add -ed:\nplay → played, work → worked, study → studied\n\n<strong>Irregular verbs</strong> — must be memorized:\ngo → went, eat → ate, see → saw, come → came, take → took, make → made, give → gave, know → knew, think → thought, buy → bought\n\n<strong>When to use:</strong>\n1. Completed past actions: I <em>visited</em> Paris last year.\n2. Past habits (no longer true): She <em>lived</em> in Tokyo for 5 years.\n3. Sequence of past events: He <em>woke up</em>, <em>got dressed</em>, and <em>left</em>.`,
      examples: [
        { text: 'I <u>played</u> football yesterday.', note: 'Regular verb: play → played' },
        { text: 'She <u>went</u> to the market.', note: 'Irregular verb: go → went' },
        { text: 'They <u>didn\'t come</u> to the party.', note: 'Negative: didn\'t + base verb' },
        { text: '<u>Did</u> you <u>see</u> the movie?', note: 'Question: Did + base verb' }
      ],
      commonMistakes: [
        { wrong: 'I goed to school yesterday.', right: 'I went to school yesterday.', tip: '"Go" is irregular: go → went.' },
        { wrong: 'She didn\'t went home.', right: 'She didn\'t go home.', tip: 'After "didn\'t", use the base form.' },
        { wrong: 'Did you went there?', right: 'Did you go there?', tip: 'After "did", use the base form.' }
      ],
      tips: ['Time markers: yesterday, last week/month/year, ago, in 2020, when I was young, the other day.']
    },
    quiz: [
      { question: 'What is the past form of "eat"?', options: ['eated', 'ate', 'eaten', 'eating'], correct: 1, explanation: '"Eat" is irregular: eat → ate (past), eaten (past participle).' },
      { question: '"She __ to the office yesterday."', options: ['goes', 'go', 'went', 'going'], correct: 2, explanation: 'Past simple of "go" is "went".' },
      { question: 'Which negative is correct?', options: ['He didn\'t saw her.', 'He didn\'t see her.', 'He not saw her.', 'He don\'t see her.'], correct: 1, explanation: '"Didn\'t" + base verb: didn\'t see.' },
      { question: '"__ you __ the test yesterday?"', options: ['Did, passed', 'Did, pass', 'Do, pass', 'Were, pass'], correct: 1, explanation: 'Did + subject + base verb for past questions.' },
      { question: 'Which time word goes with Past Simple?', options: ['right now', 'every day', 'last week', 'tomorrow'], correct: 2, explanation: '"Last week" indicates a past time — Past Simple.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences about what you did yesterday. Use both regular and irregular past tense verbs.', topic: 'Yesterday\'s Events', hint: 'Try to use at least 5 irregular verbs!' },
    conversationStarter: 'Tell me about your last vacation or a memorable trip you took. Where did you go? What did you do?'
  },
  {
    day: 11, week: 2, topic: 'Past Continuous', weekTitle: WEEKS[1],
    lesson: {
      title: 'Past Continuous Tense',
      explanation: `The <strong>Past Continuous</strong> tense describes actions that were <strong>in progress</strong> at a specific time in the past.\n\n<strong>Structure:</strong>\n• Positive: Subject + was/were + verb-ing\n• Negative: Subject + was/were + not + verb-ing\n• Question: Was/Were + subject + verb-ing?\n\n<strong>When to use:</strong>\n1. Action in progress at a past time: I <em>was sleeping</em> at midnight.\n2. Background action interrupted by another action: I <em>was cooking</em> when the phone <em>rang</em>.\n3. Two simultaneous past actions: While she <em>was reading</em>, he <em>was watching</em> TV.\n4. Setting the scene: The sun <em>was shining</em> and birds <em>were singing</em>.`,
      examples: [
        { text: 'I <u>was reading</u> a book at 9 PM.', note: 'Action in progress at a specific time' },
        { text: 'She <u>was cooking</u> when I <u>arrived</u>.', note: 'Continuous action interrupted by simple past' },
        { text: 'They <u>were not listening</u> to the teacher.', note: 'Negative form' },
        { text: 'While I <u>was walking</u>, it <u>started</u> to rain.', note: '"While" + Past Continuous, "when" + Past Simple' }
      ],
      commonMistakes: [
        { wrong: 'I was watch TV when she called.', right: 'I was watching TV when she called.', tip: 'Use was/were + verb-ING, not base verb.' },
        { wrong: 'She were sleeping.', right: 'She was sleeping.', tip: 'Use "was" with I/he/she/it, "were" with you/we/they.' },
        { wrong: 'While I cooked, the phone was ringing.', right: 'While I was cooking, the phone rang.', tip: 'The longer action takes continuous; the interruption takes simple.' }
      ],
      tips: ['Common pattern: "While + Past Continuous, Past Simple" or "Past Simple + when + Past Continuous". The longer action is continuous, the shorter one is simple.']
    },
    quiz: [
      { question: '"I __ TV when she called."', options: ['watched', 'was watching', 'watch', 'am watching'], correct: 1, explanation: 'Ongoing action interrupted by a call — Past Continuous.' },
      { question: 'Which uses was/were correctly?', options: ['They was sleeping.', 'She were cooking.', 'We were playing.', 'I were reading.'], correct: 2, explanation: '"Were" goes with we/you/they.' },
      { question: '"While she __, the lights went out."', options: ['studies', 'studied', 'was studying', 'is studying'], correct: 2, explanation: '"While" + Past Continuous for the longer action.' },
      { question: 'Past Continuous describes:', options: ['Completed actions', 'Ongoing past actions', 'Future plans', 'Habits'], correct: 1, explanation: 'It describes actions in progress at a past time.' },
      { question: '"__ you __ when I texted you?"', options: ['Were, sleeping', 'Was, sleeping', 'Did, sleeping', 'Are, sleeping'], correct: 0, explanation: 'Were + you + verb-ing for questions.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences using Past Continuous. Write about what different people were doing yesterday at specific times.', topic: 'What Were You Doing?', hint: 'Try combining Past Continuous with Past Simple using "when" and "while"!' },
    conversationStarter: 'What were you doing yesterday evening at 7 PM? Tell me in detail what was happening around you.'
  },
  {
    day: 12, week: 2, topic: 'Future Simple', weekTitle: WEEKS[1],
    lesson: {
      title: 'Future Simple Tense',
      explanation: `The <strong>Future Simple</strong> tense is used to talk about actions that <strong>will happen</strong> in the future.\n\n<strong>Structure:</strong>\n• Positive: Subject + will + base verb\n• Negative: Subject + will not (won\'t) + base verb\n• Question: Will + subject + base verb?\n\n<strong>"Will" vs "Going to":</strong>\n• <strong>Will</strong> — spontaneous decisions, predictions, promises\n• <strong>Going to</strong> — planned intentions, evidence-based predictions\n\n<strong>When to use "will":</strong>\n1. Predictions: It <em>will rain</em> tomorrow.\n2. Spontaneous decisions: I\'ll <em>have</em> the pasta.\n3. Promises: I <em>will help</em> you.\n4. Offers: I\'ll <em>carry</em> that for you.\n\n<strong>When to use "going to":</strong>\n1. Plans: I <em>am going to study</em> medicine.\n2. Evidence-based predictions: Look at those clouds — it\'s <em>going to rain</em>.`,
      examples: [
        { text: 'I <u>will call</u> you tomorrow.', note: 'Promise about the future' },
        { text: 'She <u>won\'t come</u> to the party.', note: 'Negative: won\'t + base verb' },
        { text: '<u>Will</u> you <u>help</u> me?', note: 'Question form' },
        { text: 'I <u>am going to travel</u> to Japan next year.', note: 'Planned intention — "going to"' }
      ],
      commonMistakes: [
        { wrong: 'I will going to the store.', right: 'I will go to the store.', tip: 'After "will", use the base form — not "going".' },
        { wrong: 'She will comes tomorrow.', right: 'She will come tomorrow.', tip: 'No -s after "will" — always base form.' },
        { wrong: 'I will to help you.', right: 'I will help you.', tip: 'No "to" between "will" and the verb.' }
      ],
      tips: ['"Shall" can be used with I/we for offers and suggestions: "Shall I open the window?" "Shall we go?"']
    },
    quiz: [
      { question: '"I __ you later." (promise)', options: ['call', 'calling', 'will call', 'called'], correct: 2, explanation: 'Use "will" for promises: will call.' },
      { question: 'Which expresses a planned intention?', options: ['I\'ll have tea.', 'I\'m going to study law.', 'It will be sunny.', 'I won\'t go.'], correct: 1, explanation: '"Going to" is for planned intentions.' },
      { question: '"She __ come tomorrow."', options: ['will not', 'won\'t', 'Both A and B', 'doesn\'t'], correct: 2, explanation: '"Will not" and "won\'t" are both correct negatives.' },
      { question: 'Which is a spontaneous decision?', options: ['I\'m going to become a doctor.', 'I\'ll have the soup, please.', 'I\'m meeting her at 5.', 'I always eat breakfast.'], correct: 1, explanation: 'Deciding at the moment of speaking — use "will".' },
      { question: '"__ you __ me tomorrow?"', options: ['Will, calling', 'Will, call', 'Do, call', 'Are, call'], correct: 1, explanation: 'Will + subject + base verb for questions.' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences about your plans and predictions for the future. Use both "will" and "going to" correctly.', topic: 'Future Plans & Predictions', hint: 'Use "will" for promises and spontaneous decisions, "going to" for planned intentions!' },
    conversationStarter: 'What are your plans for next year? What do you think will happen in the world in the next 5 years?'
  },
  {
    day: 13, week: 2, topic: 'Tense Practice', weekTitle: WEEKS[1],
    lesson: {
      title: 'Tense Practice — Present, Past & Future',
      explanation: `Let\'s put all the tenses together! Being able to switch between tenses correctly is essential for fluent English.\n\n<strong>Summary:</strong>\n\n| Tense | Use | Example |\n|---|---|---|\n| Present Simple | Habits, facts | I play tennis. |\n| Present Continuous | Now, temporary | I am playing tennis. |\n| Past Simple | Completed past | I played tennis yesterday. |\n| Past Continuous | Ongoing past | I was playing tennis at 5 PM. |\n| Future Simple (will) | Predictions, promises | I will play tennis tomorrow. |\n| Future (going to) | Plans | I am going to play tennis. |\n\n<strong>Mixing Tenses in a Story:</strong>\nYesterday, I <em>went</em> (Past Simple) to the park. The sun <em>was shining</em> (Past Continuous) and children <em>were playing</em> (Past Continuous). I usually <em>go</em> (Present Simple) there on weekends. Tomorrow, I <em>will go</em> (Future) again.`,
      examples: [
        { text: 'I <u>study</u> English every day. Right now, I <u>am studying</u> grammar.', note: 'Present Simple (habit) vs Present Continuous (now)' },
        { text: 'While I <u>was walking</u>, I <u>met</u> an old friend.', note: 'Past Continuous + Past Simple' },
        { text: 'She <u>worked</u> here before, but now she <u>works</u> from home. Next year, she <u>will move</u> abroad.', note: 'Past → Present → Future' }
      ],
      commonMistakes: [
        { wrong: 'I am going to school every day.', right: 'I go to school every day.', tip: 'Routines use Present Simple, not Continuous.' },
        { wrong: 'Yesterday I am eating pizza.', right: 'Yesterday I ate pizza.', tip: '"Yesterday" needs Past Simple.' }
      ],
      tips: ['Time expressions are your best friend! They tell you which tense to use: every day = Simple, right now = Continuous, yesterday = Past, tomorrow = Future.']
    },
    quiz: [
      { question: '"Look! She __."', options: ['dances', 'is dancing', 'danced', 'will dance'], correct: 1, explanation: '"Look!" means it\'s happening now — Present Continuous.' },
      { question: '"I __ coffee every morning."', options: ['drink', 'am drinking', 'drank', 'will drink'], correct: 0, explanation: '"Every morning" = routine — Present Simple.' },
      { question: '"While they __, the power went out."', options: ['eat', 'ate', 'were eating', 'will eat'], correct: 2, explanation: '"While" + ongoing action = Past Continuous.' },
      { question: '"She __ to Paris next month."', options: ['goes', 'went', 'is going', 'going'], correct: 2, explanation: 'Planned future arrangement — Present Continuous or "going to".' },
      { question: '"I __ that movie three times already."', options: ['see', 'saw', 'have seen', 'am seeing'], correct: 1, explanation: 'Completed past actions — Past Simple (also accept Present Perfect).' }
    ],
    writingPrompt: { instruction: 'Write 10 sentences telling a short story. Use at least 4 different tenses (present simple, present continuous, past simple, future).', topic: 'Mixed Tenses Story', hint: 'Set the scene with past continuous, narrate events with past simple, and include present and future elements!' },
    conversationStarter: 'Tell me about your life journey: what you used to do, what you\'re doing now, and what you plan to do in the future.'
  },
  {
    day: 14, week: 2, topic: 'Week 2 Review', weekTitle: WEEKS[1],
    lesson: {
      title: 'Week 2 Review — Tenses',
      explanation: `Great work on Week 2! You\'ve learned the most essential tenses in English.\n\n<strong>Quick Reference:</strong>\n\n<strong>Present Simple:</strong> I eat / She eats / Do you eat? / I don\'t eat\n<strong>Present Continuous:</strong> I am eating / Is she eating? / I\'m not eating\n<strong>Past Simple:</strong> I ate / Did you eat? / I didn\'t eat\n<strong>Past Continuous:</strong> I was eating / Were you eating? / I wasn\'t eating\n<strong>Future (will):</strong> I will eat / Will you eat? / I won\'t eat\n<strong>Future (going to):</strong> I am going to eat\n\n<strong>Key Differences:</strong>\n• Simple = complete/habitual action\n• Continuous = ongoing/in-progress action\n• Use time expressions to determine the correct tense`,
      examples: [
        { text: 'Every morning I wake up, brush my teeth, and have breakfast. Right now I\'m studying. Yesterday I visited my friend. Tomorrow I\'ll go shopping.', note: 'All major tenses in context' }
      ],
      commonMistakes: [
        { wrong: 'I didn\'t went there.', right: 'I didn\'t go there.', tip: 'After "didn\'t", always use base form.' }
      ],
      tips: ['The best way to master tenses is through practice. Try thinking in English and narrating your day using the correct tenses!']
    },
    quiz: [
      { question: 'Which tense: "I usually wake up at 7"?', options: ['Present Simple', 'Present Continuous', 'Past Simple', 'Future Simple'], correct: 0, explanation: '"Usually" = habit → Present Simple.' },
      { question: 'Which tense: "Look, it\'s raining!"?', options: ['Present Simple', 'Present Continuous', 'Past Continuous', 'Future'], correct: 1, explanation: 'Happening now → Present Continuous.' },
      { question: 'Which tense: "She was sleeping when I arrived"?', options: ['Past Simple', 'Past Continuous + Past Simple', 'Present Perfect', 'Future'], correct: 1, explanation: 'Ongoing past action interrupted = Past Continuous + Past Simple.' },
      { question: 'Which tense for a promise?', options: ['Present Simple', 'Past Simple', 'Future with will', 'Present Continuous'], correct: 2, explanation: '"Will" is used for promises: "I will help you."' },
      { question: '"Going to" is best for:', options: ['Spontaneous decisions', 'Facts', 'Planned intentions', 'Past events'], correct: 2, explanation: '"Going to" expresses plans and intentions.' }
    ],
    writingPrompt: { instruction: 'Write a short diary entry (10 sentences) about today. Include what you did earlier (past), what you\'re doing now (present), and what you\'ll do later (future).', topic: 'Today\'s Diary', hint: 'Use at least 4 different tenses!' },
    conversationStarter: 'Let\'s play a tense game! I\'ll describe a situation and you tell me which tense to use and why.'
  },

  // ============================
  // WEEK 3 — Advanced Grammar
  // ============================
  ...generateWeek3(),

  // ============================
  // WEEK 4 — Sentence Formation
  // ============================
  ...generateWeek4(),

  // ============================
  // WEEK 5 — Communication Skills
  // ============================
  ...generateWeek5(),

  // ============================
  // WEEK 6 — Professional English
  // ============================
  ...generateWeek6(),

  // ============================
  // WEEK 7 — Fluency Building
  // ============================
  ...generateWeek7(),

  // ============================
  // WEEK 8 — Revision & Mastery
  // ============================
  ...generateWeek8(),
];

// Export curriculum with named export at declaration
// (already declared as: export const curriculum = [...])

// ---- WEEK 3: Advanced Grammar ----
function generateWeek3() {
  return [
    {
      day: 15, week: 3, topic: 'Present Perfect', weekTitle: WEEKS[2],
      lesson: {
        title: 'Present Perfect Tense',
        explanation: `The <strong>Present Perfect</strong> connects the past to the present. It\'s used when the exact time is not important, or the action has relevance now.\n\n<strong>Structure:</strong> Subject + have/has + past participle\n\n<strong>When to use:</strong>\n1. Experiences: I <em>have visited</em> Paris.\n2. Changes: She <em>has grown</em> taller.\n3. Unfinished actions: I <em>have lived</em> here for 5 years.\n4. Recent events: He <em>has just arrived</em>.\n\n<strong>Key words:</strong> ever, never, already, yet, just, since, for, recently`,
        examples: [
          { text: 'I <u>have eaten</u> sushi before.', note: 'Life experience — time not specified' },
          { text: 'She <u>has just finished</u> her homework.', note: 'Recent completion' },
          { text: 'They <u>have lived</u> here <u>since</u> 2015.', note: 'Action that started in the past and continues' },
          { text: '<u>Have</u> you ever <u>been</u> to London?', note: 'Asking about life experiences' }
        ],
        commonMistakes: [
          { wrong: 'I have went to Paris.', right: 'I have gone/been to Paris.', tip: 'Use past PARTICIPLE: go → gone, not "went".' },
          { wrong: 'I have visited Paris yesterday.', right: 'I visited Paris yesterday.', tip: 'Don\'t use Present Perfect with specific past times (yesterday, last year).' }
        ],
        tips: ['"Since" = a specific point in time (since 2010, since Monday). "For" = a duration (for 5 years, for 2 hours).']
      },
      quiz: [
        { question: '"I __ to Japan three times."', options: ['went', 'have been', 'am going', 'was going'], correct: 1, explanation: 'Life experience without specific time — Present Perfect.' },
        { question: 'Which is correct?', options: ['I have saw the movie.', 'I have seen the movie.', 'I have seeing the movie.', 'I have see the movie.'], correct: 1, explanation: 'Have + past participle: see → seen.' },
        { question: '"She has lived here __ 2018."', options: ['for', 'since', 'from', 'at'], correct: 1, explanation: '"Since" is for a specific point in time (2018).' },
        { question: 'Which sentence is WRONG?', options: ['I have already eaten.', 'Have you ever been to Spain?', 'I have visited London yesterday.', 'She has just left.'], correct: 2, explanation: 'Don\'t use Present Perfect with "yesterday" (specific past time).' },
        { question: '"__ you ever __ sushi?"', options: ['Have, eaten', 'Did, eaten', 'Have, ate', 'Do, eat'], correct: 0, explanation: 'Have + subject + past participle for questions.' }
      ],
      writingPrompt: { instruction: 'Write 10 sentences about your life experiences using Present Perfect. Use "ever", "never", "already", "just", and "yet".', topic: 'Life Experiences', hint: 'Remember: have/has + past participle!' },
      conversationStarter: 'What interesting things have you done in your life? Have you ever traveled abroad or tried unusual food?'
    },
    {
      day: 16, week: 3, topic: 'Present Perfect Continuous', weekTitle: WEEKS[2],
      lesson: {
        title: 'Present Perfect Continuous',
        explanation: `The <strong>Present Perfect Continuous</strong> emphasizes the <strong>duration</strong> of an action that started in the past and continues to the present (or recently stopped).\n\n<strong>Structure:</strong> Subject + have/has + been + verb-ing\n\n<strong>When to use:</strong>\n1. Duration of ongoing action: I <em>have been waiting</em> for an hour.\n2. Recent continuous action with visible results: She\'s tired because she <em>has been running</em>.\n\n<strong>Present Perfect vs Present Perfect Continuous:</strong>\n• I <em>have read</em> 3 books. (result/completion)\n• I <em>have been reading</em> for 2 hours. (duration/process)`,
        examples: [
          { text: 'I <u>have been studying</u> English for 2 years.', note: 'Ongoing action, emphasis on duration' },
          { text: 'It <u>has been raining</u> all day.', note: 'Continuous action from past to now' },
          { text: 'Why are your eyes red? <u>Have</u> you <u>been crying</u>?', note: 'Recent action with visible evidence' }
        ],
        commonMistakes: [
          { wrong: 'I have been knowing him for years.', right: 'I have known him for years.', tip: '"Know" is a state verb — use Present Perfect, not Continuous.' },
          { wrong: 'She has been lived here since 2010.', right: 'She has been living here since 2010.', tip: 'Use verb-ING after "has been".' }
        ],
        tips: ['State verbs (know, like, love, want, own, belong) don\'t use continuous forms. Use Present Perfect Simple instead.']
      },
      quiz: [
        { question: '"She __ for 3 hours."', options: ['has been studying', 'has studied', 'is studying', 'studies'], correct: 0, explanation: 'Duration emphasis — Present Perfect Continuous.' },
        { question: 'Which emphasizes the process/duration?', options: ['I have written 5 emails.', 'I have been writing emails all morning.', 'I wrote emails.', 'I write emails.'], correct: 1, explanation: 'Present Perfect Continuous emphasizes duration.' },
        { question: '"He __ here since Monday." (live)', options: ['has been living', 'has lived', 'Both are correct', 'is living'], correct: 2, explanation: 'Both "has been living" and "has lived" work with "since".' },
        { question: 'Which CANNOT use continuous?', options: ['work', 'run', 'own', 'study'], correct: 2, explanation: '"Own" is a state verb — no continuous form.' },
        { question: '"It __ all week." (snow)', options: ['has snowed', 'has been snowing', 'is snowing', 'snows'], correct: 1, explanation: '"All week" = duration — Present Perfect Continuous.' }
      ],
      writingPrompt: { instruction: 'Write 10 sentences using Present Perfect Continuous. Describe things you or others have been doing recently.', topic: 'What Have You Been Doing?', hint: 'Focus on the duration of activities!' },
      conversationStarter: 'What have you been working on lately? Tell me about something you\'ve been doing for a long time.'
    },
    {
      day: 17, week: 3, topic: 'Past Perfect', weekTitle: WEEKS[2],
      lesson: {
        title: 'Past Perfect Tense',
        explanation: `The <strong>Past Perfect</strong> describes an action that happened <strong>before another past action</strong>. It\'s the "past of the past."\n\n<strong>Structure:</strong> Subject + had + past participle\n\n<strong>When to use:</strong>\n1. An earlier past action: When I arrived, she <em>had already left</em>.\n2. Reported speech: He said he <em>had finished</em>.\n3. Third conditional: If I <em>had known</em>, I would have helped.\n\nThink of it as a timeline:\n1st action: had + past participle (earlier)\n2nd action: past simple (later)`,
        examples: [
          { text: 'When I <u>arrived</u>, they <u>had already eaten</u>.', note: 'Eating happened BEFORE arriving' },
          { text: 'She <u>had never seen</u> snow before she moved to Canada.', note: 'Experience before a past event' },
          { text: 'I <u>had finished</u> my work before he <u>called</u>.', note: 'Finishing happened before the call' }
        ],
        commonMistakes: [
          { wrong: 'When I arrived, they already ate.', right: 'When I arrived, they had already eaten.', tip: 'Use Past Perfect for the EARLIER action.' },
          { wrong: 'I had went home.', right: 'I had gone home.', tip: 'Use past PARTICIPLE: go → gone.' }
        ],
        tips: ['You don\'t always need Past Perfect. If the order is clear from context or "before/after" is used, Past Simple is also acceptable.']
      },
      quiz: [
        { question: '"By the time I arrived, she __."', options: ['has left', 'had left', 'left', 'leaves'], correct: 1, explanation: 'Earlier past action — Past Perfect: had left.' },
        { question: '"I __ never __ sushi before that day."', options: ['have, tried', 'had, tried', 'did, try', 'was, trying'], correct: 1, explanation: 'Experience before a past reference point — Past Perfect.' },
        { question: 'Past Perfect describes:', options: ['An action before another past action', 'An action happening now', 'A future plan', 'A routine'], correct: 0, explanation: 'Past Perfect = "past of the past".' },
        { question: '"She said she __ the book."', options: ['reads', 'read', 'had read', 'has read'], correct: 2, explanation: 'Reported speech shifts tense back — Past Perfect.' },
        { question: 'Structure of Past Perfect:', options: ['have + past participle', 'had + past participle', 'was + verb-ing', 'did + base verb'], correct: 1, explanation: 'Had + past participle = Past Perfect.' }
      ],
      writingPrompt: { instruction: 'Write 10 sentences using Past Perfect to describe things that had happened before other past events.', topic: 'Before That Happened...', hint: 'Use "by the time", "before", "after", and "when" to connect events!' },
      conversationStarter: 'Tell me about a time when you arrived somewhere too late. What had already happened before you got there?'
    },
    {
      day: 18, week: 3, topic: 'Future Continuous', weekTitle: WEEKS[2],
      lesson: {
        title: 'Future Continuous Tense',
        explanation: `The <strong>Future Continuous</strong> describes an action that <strong>will be in progress</strong> at a specific future time.\n\n<strong>Structure:</strong> Subject + will be + verb-ing\n\n<strong>When to use:</strong>\n1. Action in progress at a future time: At 8 PM, I <em>will be watching</em> TV.\n2. Planned/expected events: She <em>will be arriving</em> soon.\n3. Polite inquiries: <em>Will you be using</em> the car tonight?`,
        examples: [
          { text: 'This time tomorrow, I <u>will be flying</u> to London.', note: 'In progress at a specific future time' },
          { text: 'She <u>will be waiting</u> for you at the airport.', note: 'Expected/planned future action' },
          { text: '<u>Will</u> you <u>be attending</u> the meeting?', note: 'Polite inquiry' }
        ],
        commonMistakes: [
          { wrong: 'I will be go to work tomorrow.', right: 'I will be going to work tomorrow.', tip: 'Will be + verb-ING, not base verb.' }
        ],
        tips: ['Future Continuous is great for making polite inquiries because it sounds less direct than "Will you...?"']
      },
      quiz: [
        { question: '"At 10 PM tonight, I __."', options: ['sleep', 'will be sleeping', 'will sleep', 'am sleeping'], correct: 1, explanation: 'In progress at a future time — Future Continuous.' },
        { question: 'Structure:', options: ['will + base verb', 'will be + verb-ing', 'will have + past participle', 'will + verb-ing'], correct: 1, explanation: 'Will be + verb-ing = Future Continuous.' },
        { question: '"This time next week, we __ on the beach."', options: ['sit', 'will sit', 'will be sitting', 'sat'], correct: 2, explanation: 'In progress at a specific future time.' },
        { question: 'Future Continuous is used for:', options: ['Completed future actions', 'Actions in progress at a future time', 'Past habits', 'General facts'], correct: 1, explanation: 'It describes ongoing actions at a specific future time.' },
        { question: 'Which is more polite?', options: ['Will you use the car?', 'Will you be using the car?', 'Do you use the car?', 'Are you using the car?'], correct: 1, explanation: 'Future Continuous sounds more polite for inquiries.' }
      ],
      writingPrompt: { instruction: 'Write 10 sentences about what you will be doing at different times tomorrow.', topic: 'Tomorrow\'s Schedule', hint: 'Use specific times: "At 7 AM, I will be..."' },
      conversationStarter: 'What will you be doing this time next year? Let\'s imagine your future!'
    },
    {
      day: 19, week: 3, topic: 'Future Perfect', weekTitle: WEEKS[2],
      lesson: {
        title: 'Future Perfect Tense',
        explanation: `The <strong>Future Perfect</strong> describes an action that <strong>will be completed before</strong> a specific future time.\n\n<strong>Structure:</strong> Subject + will have + past participle\n\n<strong>When to use:</strong>\n1. Action completed before a future time: By next year, I <em>will have graduated</em>.\n2. Duration up to a future point: By December, she <em>will have worked</em> here for 10 years.\n\n<strong>Key phrases:</strong> by + future time, by the time, before`,
        examples: [
          { text: 'By 2027, I <u>will have finished</u> college.', note: 'Completed before a future point' },
          { text: 'She <u>will have left</u> by the time you arrive.', note: 'Action completed before another future event' },
          { text: 'By next month, they <u>will have been married</u> for 20 years.', note: 'Duration up to a future point' }
        ],
        commonMistakes: [
          { wrong: 'By tomorrow, I will finish the project.', right: 'By tomorrow, I will have finished the project.', tip: '"By + future time" signals Future Perfect.' }
        ],
        tips: ['"By" is the key word for Future Perfect. When you see "by + future time", think Future Perfect!']
      },
      quiz: [
        { question: '"By next year, I __ this course."', options: ['finish', 'will finish', 'will have finished', 'have finished'], correct: 2, explanation: '"By next year" = completed before future time — Future Perfect.' },
        { question: 'Structure:', options: ['will + base verb', 'will be + verb-ing', 'will have + past participle', 'had + past participle'], correct: 2, explanation: 'Will have + past participle = Future Perfect.' },
        { question: '"By the time she arrives, we __ dinner."', options: ['cook', 'will cook', 'will have cooked', 'cooked'], correct: 2, explanation: 'Completed before she arrives — Future Perfect.' },
        { question: 'Future Perfect is for:', options: ['Actions in progress now', 'Actions completed before a future time', 'Past habits', 'Regular routines'], correct: 1, explanation: 'It describes completion before a future point.' },
        { question: '"By December, I __ here for 5 years."', options: ['work', 'will work', 'will have worked', 'had worked'], correct: 2, explanation: 'Duration up to a future point.' }
      ],
      writingPrompt: { instruction: 'Write 10 sentences about things you or others will have accomplished by certain future dates.', topic: 'Future Accomplishments', hint: 'Start sentences with "By..." to set the future deadline!' },
      conversationStarter: 'What will you have achieved by the end of this year? What about by the age of 50?'
    },
    {
      day: 20, week: 3, topic: 'Mixed Tenses', weekTitle: WEEKS[2],
      lesson: {
        title: 'Mixed Tenses Practice',
        explanation: `Now you know <strong>all major tenses</strong>! Let\'s practice switching between them naturally.\n\n<strong>All 12 Tenses Summary:</strong>\n\n<strong>Present:</strong> Simple, Continuous, Perfect, Perfect Continuous\n<strong>Past:</strong> Simple, Continuous, Perfect\n<strong>Future:</strong> Simple, Continuous, Perfect\n\n<strong>Choosing the Right Tense:</strong>\n• What time? (past/present/future)\n• Complete or ongoing?\n• Connected to now or not?\n• Duration or result?`,
        examples: [
          { text: 'I have been learning (Pres. Perf. Cont.) English since January. I study (Pres. Simple) every day. Right now I am practicing (Pres. Cont.) mixed tenses. By December, I will have completed (Fut. Perfect) this course.', note: 'Multiple tenses working together naturally' }
        ],
        commonMistakes: [
          { wrong: 'I study English since 2020.', right: 'I have been studying English since 2020.', tip: '"Since" requires Perfect tense.' }
        ],
        tips: ['Practice by narrating your day using all tenses: what you\'ve done, what you\'re doing, what you did, and what you\'ll do.']
      },
      quiz: [
        { question: '"By the time I arrived, she __." (leave)', options: ['left', 'has left', 'had left', 'leaves'], correct: 2, explanation: 'Earlier past action — Past Perfect.' },
        { question: '"I __ English for 3 years now." (learn)', options: ['learn', 'have been learning', 'learned', 'am learning'], correct: 1, explanation: '"For 3 years" + continuing = Present Perfect Continuous.' },
        { question: '"At this time tomorrow, I __." (travel)', options: ['travel', 'will travel', 'will be traveling', 'traveled'], correct: 2, explanation: 'In progress at a future time — Future Continuous.' },
        { question: '"She __ here every day." (come)', options: ['comes', 'is coming', 'came', 'has come'], correct: 0, explanation: '"Every day" = routine — Present Simple.' },
        { question: '"By 2030, technology __ a lot." (change)', options: ['changes', 'changed', 'will have changed', 'is changing'], correct: 2, explanation: '"By 2030" = completed before future time — Future Perfect.' }
      ],
      writingPrompt: { instruction: 'Write a 10-sentence paragraph about your English learning journey. Use as many different tenses as possible.', topic: 'My English Journey', hint: 'Try to use at least 6 different tenses!' },
      conversationStarter: 'Let\'s have a conversation using all tenses! Tell me about your week — what happened, what\'s happening, and what will happen.'
    },
    {
      day: 21, week: 3, topic: 'Week 3 Review', weekTitle: WEEKS[2],
      lesson: {
        title: 'Week 3 Review — Advanced Grammar',
        explanation: `Outstanding progress! You\'ve now mastered all major English tenses.\n\n<strong>This week you learned:</strong>\n• <strong>Present Perfect:</strong> have/has + past participle (experiences, changes)\n• <strong>Present Perfect Continuous:</strong> have/has been + verb-ing (duration)\n• <strong>Past Perfect:</strong> had + past participle (past before past)\n• <strong>Future Continuous:</strong> will be + verb-ing (ongoing future)\n• <strong>Future Perfect:</strong> will have + past participle (completed before future time)\n\nYou now know all 12 tenses needed for fluent English!`,
        examples: [{ text: 'Your tense knowledge timeline is complete!', note: 'Past → Present → Future with Simple, Continuous, Perfect, and Perfect Continuous forms' }],
        commonMistakes: [{ wrong: 'I have visited Paris last year.', right: 'I visited Paris last year.', tip: 'Specific past time = Past Simple, not Present Perfect.' }],
        tips: ['Don\'t overthink tenses. Native speakers choose tenses intuitively based on context. With practice, you will too!']
      },
      quiz: [
        { question: '"I __ never __ to Asia."', options: ['have, been', 'had, been', 'did, go', 'was, going'], correct: 0, explanation: 'Life experience — Present Perfect.' },
        { question: '"By the time we got there, the movie __."', options: ['started', 'has started', 'had started', 'starts'], correct: 2, explanation: 'Past before past — Past Perfect.' },
        { question: '"She __ here for 10 years by next month."', options: ['works', 'will work', 'will have worked', 'worked'], correct: 2, explanation: '"By next month" + duration — Future Perfect.' },
        { question: '"I __ all day. I\'m exhausted!"', options: ['work', 'have been working', 'worked', 'will work'], correct: 1, explanation: 'Duration with present result — Present Perfect Continuous.' },
        { question: '"This time next week, I __ on the beach."', options: ['lie', 'will lie', 'will be lying', 'lied'], correct: 2, explanation: 'In progress at future time — Future Continuous.' }
      ],
      writingPrompt: { instruction: 'Write 10 sentences reviewing all tenses you\'ve learned. Use a different tense for each sentence.', topic: 'Tense Mastery Review', hint: 'Label each tense you use!' },
      conversationStarter: 'You\'ve completed 3 weeks! Let\'s celebrate by having a full conversation. Tell me about your goals and dreams.'
    }
  ];
}

// ---- WEEK 4: Sentence Formation ----
function generateWeek4() {
  const base = { weekTitle: WEEKS[3], week: 4 };
  return [
    { ...base, day: 22, topic: 'Simple Sentences', lesson: { title: 'Simple Sentences', explanation: 'A <strong>simple sentence</strong> has one independent clause with a subject and a verb.\n\nPatterns:\n• S + V: Birds fly.\n• S + V + O: She reads books.\n• S + V + C: He is happy. (complement)\n• S + V + O + O: She gave me a gift. (indirect + direct object)\n\nKeep sentences clear and direct.', examples: [{ text: 'The cat sleeps.', note: 'Subject + Verb' }, { text: 'She teaches English.', note: 'Subject + Verb + Object' }, { text: 'They seem happy.', note: 'Subject + Verb + Complement' }], commonMistakes: [{ wrong: 'The tall beautiful amazing girl.', right: 'The tall, beautiful girl smiled.', tip: 'A sentence needs a verb!' }], tips: ['Simple doesn\'t mean short. "The very tall man with the red hat quickly ran across the busy street" is still a simple sentence (one clause).'] }, quiz: [{ question: 'A simple sentence has:', options: ['Two clauses', 'One independent clause', 'No verb', 'A conjunction'], correct: 1, explanation: 'Simple sentence = one independent clause.' }, { question: 'Which is a simple sentence?', options: ['I ran and she walked.', 'The dog barked.', 'Although it rained, we played.', 'I ate because I was hungry.'], correct: 1, explanation: 'One subject + one verb = simple sentence.' }, { question: '"She gave him a book." Pattern:', options: ['S+V', 'S+V+O', 'S+V+O+O', 'S+V+C'], correct: 2, explanation: 'Two objects: him (indirect) + a book (direct).' }, { question: 'Which needs a verb to be complete?', options: ['The big brown dog.', 'Run!', 'She smiles.', 'I eat.'], correct: 0, explanation: '"The big brown dog" is a fragment — no verb.' }, { question: '"He is a teacher." Pattern:', options: ['S+V+O', 'S+V+C', 'S+V', 'S+V+O+O'], correct: 1, explanation: '"A teacher" is a complement, not an object.' }], writingPrompt: { instruction: 'Write 10 simple sentences about your hometown. Each should have one clause only.', topic: 'My Hometown', hint: 'Vary the sentence patterns: S+V, S+V+O, S+V+C!' }, conversationStarter: 'Describe your room using only simple sentences. Let\'s see how clear and vivid you can be!'
    },
    { ...base, day: 23, topic: 'Compound Sentences', lesson: { title: 'Compound Sentences', explanation: 'A <strong>compound sentence</strong> joins two independent clauses with a <strong>coordinating conjunction</strong> (FANBOYS).\n\n<strong>FANBOYS:</strong> For, And, Nor, But, Or, Yet, So\n\nPattern: Independent clause + , + FANBOYS + Independent clause\n\nYou can also use a semicolon (;) to join related independent clauses.', examples: [{ text: 'I wanted to go, <u>but</u> it was raining.', note: '"But" shows contrast' }, { text: 'She studied hard, <u>so</u> she passed the exam.', note: '"So" shows result' }, { text: 'He can sing; he can also dance.', note: 'Semicolon joins related clauses' }], commonMistakes: [{ wrong: 'I like tea but I prefer coffee.', right: 'I like tea, but I prefer coffee.', tip: 'Put a comma before the conjunction in compound sentences.' }], tips: ['Remember FANBOYS: For, And, Nor, But, Or, Yet, So.'] }, quiz: [{ question: 'FANBOYS stands for:', options: ['7 coordinating conjunctions', '7 subordinating conjunctions', '7 types of nouns', '7 verb forms'], correct: 0, explanation: 'For, And, Nor, But, Or, Yet, So = coordinating conjunctions.' }, { question: 'Which is a compound sentence?', options: ['The dog ran fast.', 'I ate, and she drank.', 'Although it rained, we played.', 'Running in the park.'], correct: 1, explanation: 'Two independent clauses joined by "and".' }, { question: 'What punctuation before a FANBOYS conjunction?', options: ['Period', 'Comma', 'Semicolon', 'Colon'], correct: 1, explanation: 'Use a comma before FANBOYS in compound sentences.' }, { question: '"She was tired __ she kept working."', options: ['and', 'but', 'so', 'for'], correct: 1, explanation: '"But" shows contrast between tired and kept working.' }, { question: 'A compound sentence has:', options: ['One clause', 'Two+ independent clauses', 'One dependent + one independent', 'No conjunctions'], correct: 1, explanation: 'Compound = two or more independent clauses.' }], writingPrompt: { instruction: 'Write 10 compound sentences using different FANBOYS conjunctions. Use each conjunction at least once.', topic: 'Compound Sentences', hint: 'Remember the comma before the conjunction!' }, conversationStarter: 'Tell me about your likes and dislikes using compound sentences. Use "but", "and", and "so"!'
    },
    { ...base, day: 24, topic: 'Complex Sentences', lesson: { title: 'Complex Sentences', explanation: 'A <strong>complex sentence</strong> has one independent clause and at least one <strong>dependent (subordinate) clause</strong>.\n\n<strong>Subordinating Conjunctions:</strong> because, although, when, while, if, since, before, after, until, unless, even though\n\nPatterns:\n• Dependent clause + , + Independent clause\n• Independent clause + Dependent clause (no comma needed)\n\n<strong>Dependent clause</strong> cannot stand alone as a complete sentence.', examples: [{ text: '<u>Because</u> it was raining, we stayed home.', note: 'Dependent clause first → comma needed' }, { text: 'We stayed home <u>because</u> it was raining.', note: 'Independent clause first → no comma' }, { text: '<u>Although</u> she was tired, she finished her work.', note: '"Although" shows contrast' }], commonMistakes: [{ wrong: 'Because it was raining. We stayed home.', right: 'Because it was raining, we stayed home.', tip: 'A dependent clause can\'t be a separate sentence.' }], tips: ['If the dependent clause comes FIRST, use a comma. If it comes SECOND, usually no comma is needed.'] }, quiz: [{ question: 'A dependent clause:', options: ['Can stand alone', 'Cannot stand alone', 'Has no verb', 'Uses FANBOYS'], correct: 1, explanation: 'A dependent clause needs an independent clause to be complete.' }, { question: 'Which is a complex sentence?', options: ['I ran and he walked.', 'Although it rained, we played.', 'The dog barked loudly.', 'She sang; he danced.'], correct: 1, explanation: '"Although" creates a dependent clause.' }, { question: 'When is a comma needed?', options: ['Before "and"', 'When dependent clause comes first', 'After every conjunction', 'Never'], correct: 1, explanation: 'Comma after a dependent clause at the start.' }, { question: '"__ she practiced daily, she improved quickly."', options: ['But', 'And', 'Because', 'Or'], correct: 2, explanation: '"Because" shows cause-effect.' }, { question: 'Which is a subordinating conjunction?', options: ['And', 'But', 'Although', 'Or'], correct: 2, explanation: '"Although" introduces a dependent clause.' }], writingPrompt: { instruction: 'Write 10 complex sentences using different subordinating conjunctions (because, although, when, if, etc.).', topic: 'Complex Sentences', hint: 'Try starting some sentences with the dependent clause!' }, conversationStarter: 'Tell me about a challenge you faced and how you overcame it. Use "because", "although", and "when"!'
    },
    { ...base, day: 25, topic: 'Questions', lesson: { title: 'Forming Questions', explanation: '<strong>Types of Questions:</strong>\n\n<strong>1. Yes/No Questions:</strong>\n• Auxiliary + Subject + Main Verb?\n• Do you like coffee? / Is she coming?\n\n<strong>2. Wh- Questions:</strong>\n• Wh-word + Auxiliary + Subject + Verb?\n• What do you do? / Where does she live?\n\n<strong>3. Tag Questions:</strong>\n• Statement + opposite tag\n• You like coffee, don\'t you? / She isn\'t coming, is she?\n\n<strong>Wh- words:</strong> What, Where, When, Why, Who, Which, Whose, How', examples: [{ text: '<u>Do</u> you speak English?', note: 'Yes/No question with "do"' }, { text: '<u>Where</u> does she work?', note: 'Wh- question' }, { text: 'You\'re a student, <u>aren\'t you</u>?', note: 'Tag question — positive statement → negative tag' }, { text: '<u>How many</u> books do you have?', note: '"How many" for countable nouns' }], commonMistakes: [{ wrong: 'Where she works?', right: 'Where does she work?', tip: 'Wh-questions need an auxiliary verb (do/does/did/is/are).' }, { wrong: 'You like pizza, do you?', right: 'You like pizza, don\'t you?', tip: 'Positive statement → negative tag, and vice versa.' }], tips: ['Subject questions don\'t need an auxiliary: "Who called you?" (not "Who did call you?" — because "who" is the subject).'] }, quiz: [{ question: '"__ does she live?"', options: ['What', 'Where', 'Why', 'When'], correct: 1, explanation: '"Where" asks about location.' }, { question: 'Which question is correct?', options: ['Where you live?', 'Where do you live?', 'Where are you live?', 'Where you do live?'], correct: 1, explanation: 'Wh-word + do/does + subject + base verb.' }, { question: '"She is happy, __?"', options: ['is she', 'isn\'t she', 'does she', 'doesn\'t she'], correct: 1, explanation: 'Positive statement → negative tag: isn\'t she.' }, { question: '"__ wrote this book?" (subject question)', options: ['Who did', 'Who', 'Who does', 'Whom'], correct: 1, explanation: 'Subject questions don\'t need an auxiliary.' }, { question: '"How __ students are in your class?"', options: ['much', 'many', 'long', 'often'], correct: 1, explanation: '"How many" for countable nouns (students).' }], writingPrompt: { instruction: 'Write 10 questions: 3 Yes/No questions, 5 Wh-questions, and 2 tag questions.', topic: 'Asking Questions', hint: 'Remember the word order: Wh + Aux + Subject + Verb!' }, conversationStarter: 'Let\'s play 20 questions! Ask me anything you want, and I\'ll answer. Practice your question formation!'
    },
    { ...base, day: 26, topic: 'Negative Sentences', lesson: { title: 'Negative Sentences', explanation: '<strong>Forming Negatives:</strong>\n\n<strong>With auxiliaries (be, have, will, can, should, etc.):</strong>\n• Add "not" after the auxiliary\n• She is → She is not (isn\'t)\n• They have → They have not (haven\'t)\n\n<strong>Without auxiliaries (present/past simple):</strong>\n• Add do/does/did + not + base verb\n• I like → I do not (don\'t) like\n• She goes → She does not (doesn\'t) go\n\n<strong>Common negative words:</strong> not, never, no, nobody, nothing, nowhere, neither...nor', examples: [{ text: 'She <u>doesn\'t</u> like spicy food.', note: 'Doesn\'t + base verb' }, { text: 'I have <u>never</u> been to Japan.', note: '"Never" creates negative meaning' }, { text: '<u>Nobody</u> knows the answer.', note: 'Negative pronoun' }, { text: '<u>Neither</u> Tom <u>nor</u> Jerry came.', note: 'Neither...nor for double negative' }], commonMistakes: [{ wrong: 'I don\'t know nothing.', right: 'I don\'t know anything.', tip: 'English doesn\'t use double negatives. Use "anything" with "don\'t".' }, { wrong: 'She doesn\'t likes pizza.', right: 'She doesn\'t like pizza.', tip: 'After doesn\'t, use the base form (no -s).' }], tips: ['Avoid double negatives! "I don\'t have nothing" should be "I don\'t have anything" or "I have nothing."'] }, quiz: [{ question: '"She __ like cheese."', options: ['don\'t', 'doesn\'t', 'isn\'t', 'wasn\'t'], correct: 1, explanation: '"Doesn\'t" for third person singular negative.' }, { question: 'Which avoids a double negative?', options: ['I don\'t know nothing.', 'I don\'t know anything.', 'I don\'t never go.', 'I can\'t find nobody.'], correct: 1, explanation: '"Don\'t" + "anything" (not "nothing").' }, { question: '"__ of them passed."', options: ['Neither', 'Either', 'Both', 'All'], correct: 0, explanation: '"Neither" = not one and not the other.' }, { question: '"I have __ been there."', options: ['ever', 'never', 'always', 'often'], correct: 1, explanation: '"Never" makes the sentence negative.' }, { question: '"She __ eat breakfast this morning."', options: ['doesn\'t', 'didn\'t', 'don\'t', 'isn\'t'], correct: 1, explanation: '"This morning" = past → "didn\'t" + base verb.' }], writingPrompt: { instruction: 'Write 10 negative sentences about things you don\'t do, haven\'t done, or can\'t do. Use various negative forms.', topic: 'Things I Don\'t Do', hint: 'Use don\'t/doesn\'t, never, nobody, nothing, neither...nor!' }, conversationStarter: 'Tell me about things you\'ve never done but would like to try. Use negative sentences naturally!'
    },
    { ...base, day: 27, topic: 'Common Sentence Patterns', lesson: { title: 'Common Sentence Patterns', explanation: '<strong>Useful English sentence patterns you should master:</strong>\n\n<strong>1. There is/are:</strong> There is a book on the table.\n<strong>2. It is + adjective + to:</strong> It is important to study.\n<strong>3. Used to:</strong> I used to play football.\n<strong>4. Would rather:</strong> I would rather stay home.\n<strong>5. Not only...but also:</strong> She is not only smart but also kind.\n<strong>6. The more...the more:</strong> The more you practice, the better you get.\n<strong>7. So...that:</strong> She was so tired that she fell asleep.\n<strong>8. Too...to:</strong> He is too young to drive.\n<strong>9. Enough to:</strong> She is old enough to vote.', examples: [{ text: '<u>There are</u> many students in the class.', note: 'There is/are + noun' }, { text: '<u>It is</u> easy <u>to</u> learn English.', note: 'It is + adj + to + verb' }, { text: 'I <u>used to</u> live in London.', note: 'Past habit' }, { text: '<u>The more</u> you study, <u>the better</u> you become.', note: 'Comparative pattern' }], commonMistakes: [{ wrong: 'It have many people here.', right: 'There are many people here.', tip: 'Use "There are" for existence, not "It have".' }], tips: ['These patterns are building blocks for fluent English. Memorize them and use them daily!'] }, quiz: [{ question: '"__ is a park near my house."', options: ['It', 'There', 'Here', 'That'], correct: 1, explanation: '"There is" for stating existence.' }, { question: '"I __ live in New York."', options: ['use to', 'used to', 'am used to', 'using to'], correct: 1, explanation: '"Used to" for past habits.' }, { question: '"She is __ young __ drive."', options: ['too, to', 'so, that', 'enough, to', 'very, to'], correct: 0, explanation: '"Too...to" means excessively.' }, { question: '"The more you practice, __."', options: ['the better you get', 'you get better', 'better you get', 'the more better'], correct: 0, explanation: '"The more...the better" pattern.' }, { question: '"It is important __ exercise daily."', options: ['for', 'to', 'at', 'in'], correct: 1, explanation: '"It is + adj + to + verb" pattern.' }], writingPrompt: { instruction: 'Write 10 sentences using at least 5 different sentence patterns from today\'s lesson.', topic: 'Sentence Patterns', hint: 'Try There is/are, used to, too...to, enough to, and the more...the more!' }, conversationStarter: 'Tell me about how your life used to be different. What did you use to do that you don\'t do anymore?'
    },
    { ...base, day: 28, topic: 'Week 4 Review', weekTitle: WEEKS[3], lesson: { title: 'Week 4 Review — Sentence Formation', explanation: 'Excellent work on Week 4! You can now form:\n\n• <strong>Simple sentences:</strong> One clause (S+V+O)\n• <strong>Compound sentences:</strong> Two clauses joined by FANBOYS\n• <strong>Complex sentences:</strong> Independent + dependent clause\n• <strong>Questions:</strong> Yes/No, Wh-, Tag questions\n• <strong>Negatives:</strong> Don\'t/doesn\'t, never, nobody, neither...nor\n• <strong>Patterns:</strong> There is/are, used to, too...to, the more...the more', examples: [{ text: 'Although I was tired, I kept studying because I want to improve, and I know it will be worth it.', note: 'Complex-compound sentence combining everything!' }], commonMistakes: [{ wrong: 'Where she lives?', right: 'Where does she live?', tip: 'Questions need auxiliary verbs!' }], tips: ['You\'re halfway through the course! Your sentence formation skills are now strong enough for everyday communication.'] }, quiz: [{ question: 'A compound sentence uses:', options: ['Subordinating conjunctions', 'FANBOYS', 'No conjunctions', 'Dependent clauses'], correct: 1, explanation: 'FANBOYS join independent clauses in compound sentences.' }, { question: '"Because it rained" is a:', options: ['Simple sentence', 'Independent clause', 'Dependent clause', 'Compound sentence'], correct: 2, explanation: 'It starts with "because" and can\'t stand alone.' }, { question: '"You speak English, __?"', options: ['do you', 'don\'t you', 'are you', 'aren\'t you'], correct: 1, explanation: 'Positive statement → negative tag.' }, { question: '"I __ have any money."', options: ['don\'t', 'doesn\'t', 'not', 'no'], correct: 0, explanation: '"Don\'t" for negative with "I".' }, { question: 'Which combines simple and complex?', options: ['I eat.', 'I eat and drink.', 'Although I\'m tired, I work and I study.', 'She runs.'], correct: 2, explanation: 'Has a dependent clause + two independent clauses.' }], writingPrompt: { instruction: 'Write 10 sentences: mix simple, compound, and complex sentences. Include at least one question and one negative.', topic: 'Sentence Formation Review', hint: 'Show variety! Use different conjunctions and patterns.' }, conversationStarter: 'Let\'s have a debate! Do you think learning English online is better than learning in a classroom? Give me your opinion using complex sentences!'
    }
  ];
}

// ---- WEEK 5: Communication Skills ----
function generateWeek5() {
  const base = { weekTitle: WEEKS[4], week: 5 };
  return [
    { ...base, day: 29, topic: 'Self Introduction', lesson: { title: 'Self Introduction', explanation: '<strong>A good self-introduction includes:</strong>\n\n1. <strong>Greeting:</strong> Hello/Hi, Good morning\n2. <strong>Name:</strong> My name is... / I\'m...\n3. <strong>Background:</strong> I\'m from... / I live in...\n4. <strong>Occupation:</strong> I work as... / I\'m a student at...\n5. <strong>Interests:</strong> I enjoy... / In my free time...\n6. <strong>Goal:</strong> I\'m learning English because...\n7. <strong>Closing:</strong> Nice to meet you! / Looking forward to...\n\n<strong>Tips for natural introductions:</strong>\n• Be confident and smile\n• Keep it brief (30-60 seconds)\n• Adjust formality based on context\n• Show enthusiasm', examples: [{ text: 'Hi, my name is Priya. I\'m from Mumbai, and I work as a software engineer. In my free time, I enjoy reading and traveling. I\'m learning English to advance my career. It\'s nice to meet you!', note: 'Complete, natural self-introduction' }], commonMistakes: [{ wrong: 'Myself Priya. I am from Mumbai.', right: 'My name is Priya. I am from Mumbai.', tip: '"Myself" is a reflexive pronoun, not used for introductions.' }, { wrong: 'I am working as engineer since 5 years.', right: 'I have been working as an engineer for 5 years.', tip: 'Use Present Perfect Continuous + "for" for duration.' }], tips: ['Practice your introduction out loud until it feels natural. Record yourself and listen for improvements!'] }, quiz: [{ question: 'Which is the correct way to introduce yourself?', options: ['Myself Rahul.', 'I am Rahul.', 'Me Rahul.', 'Rahul myself.'], correct: 1, explanation: '"I am" or "My name is" for introductions.' }, { question: '"I __ as a teacher for 3 years."', options: ['work', 'am working', 'have been working', 'worked'], correct: 2, explanation: 'Duration continuing to now — Present Perfect Continuous.' }, { question: 'In a professional introduction, start with:', options: ['Your hobbies', 'Your name and greeting', 'Your salary', 'A joke'], correct: 1, explanation: 'Start with a greeting and your name.' }, { question: '"I enjoy __ books."', options: ['read', 'to read', 'reading', 'reads'], correct: 2, explanation: '"Enjoy" is followed by verb-ing.' }, { question: 'Which closing is appropriate?', options: ['Whatever.', 'See you never.', 'Nice to meet you!', 'That\'s all.'], correct: 2, explanation: '"Nice to meet you" is a warm, appropriate closing.' }], writingPrompt: { instruction: 'Write 10 sentences for a self-introduction. Include your name, background, occupation, interests, and why you\'re learning English.', topic: 'Self Introduction', hint: 'Make it natural and enthusiastic!' }, conversationStarter: 'Introduce yourself to me! Pretend we\'re meeting for the first time at a professional networking event.'
    },
    { ...base, day: 30, topic: 'Daily Conversations', lesson: { title: 'Daily Conversations', explanation: '<strong>Common daily conversation patterns:</strong>\n\n<strong>Greetings:</strong>\n• How are you? → I\'m fine/great/good, thanks!\n• What\'s up? → Not much. / Just the usual.\n• How\'s it going? → Pretty good, and you?\n\n<strong>Making Plans:</strong>\n• Would you like to...? / How about...?\n• Let\'s... / Why don\'t we...?\n\n<strong>Asking for Help:</strong>\n• Could you help me with...?\n• Would you mind...?\n• I was wondering if...\n\n<strong>At a Store/Restaurant:</strong>\n• I\'d like... / Could I have...?\n• How much does this cost?\n• Can I get the check, please?', examples: [{ text: '"How are you doing?" "I\'m doing well, thanks! How about you?"', note: 'Casual greeting exchange' }, { text: '"Would you like to grab coffee sometime?"', note: 'Making plans — polite invitation' }, { text: '"Could you tell me where the nearest station is?"', note: 'Asking for directions politely' }], commonMistakes: [{ wrong: 'I am fine and you?', right: 'I\'m fine, and you?', tip: 'Use contractions in casual speech and add a comma.' }], tips: ['Mirror the formality of the other person. If they\'re casual, be casual. If they\'re formal, match it.'] }, quiz: [{ question: 'A polite response to "How are you?":', options: ['What?', 'I\'m good, thanks! And you?', 'Nothing.', 'Go away.'], correct: 1, explanation: 'Respond positively and ask back.' }, { question: '"__ you like to join us for dinner?"', options: ['Do', 'Would', 'Are', 'Have'], correct: 1, explanation: '"Would you like to..." is a polite invitation.' }, { question: '"Could you __ me with this?"', options: ['help', 'helping', 'helped', 'helps'], correct: 0, explanation: '"Could you" + base verb.' }, { question: '"How __ does this cost?"', options: ['many', 'much', 'often', 'long'], correct: 1, explanation: '"How much" for price (uncountable).' }, { question: 'Which is most polite?', options: ['Tell me the time.', 'What time is it?', 'Could you tell me the time, please?', 'Time?'], correct: 2, explanation: '"Could you... please" is the most polite form.' }], writingPrompt: { instruction: 'Write 10 conversational exchanges (question + response) for common daily situations: greetings, shopping, asking for help, making plans, etc.', topic: 'Daily Conversations', hint: 'Practice both formal and casual styles!' }, conversationStarter: 'Let\'s roleplay! Pretend you\'re at a café ordering your favorite drink. I\'ll be the barista!'
    },
    { ...base, day: 31, topic: 'Phone Conversations', lesson: { title: 'Phone Conversations', explanation: '<strong>Phone English has specific phrases:</strong>\n\n<strong>Answering:</strong>\n• Hello, this is [name] speaking.\n• Good morning, [company name]. How can I help you?\n\n<strong>Asking to speak to someone:</strong>\n• May I speak to...?\n• Could I talk to..., please?\n• Is [name] available?\n\n<strong>Leaving a message:</strong>\n• Could you take a message?\n• Please tell him/her that...\n• Could you ask him/her to call me back?\n\n<strong>Problems:</strong>\n• I\'m sorry, could you repeat that?\n• The line is bad. Could you speak up?\n• I think you have the wrong number.', examples: [{ text: '"Hello, this is Sarah speaking. How may I help you?"', note: 'Professional phone greeting' }, { text: '"May I speak to Mr. Johnson, please?"', note: 'Requesting to speak to someone' }, { text: '"I\'m sorry, he\'s not available at the moment. Would you like to leave a message?"', note: 'Taking a message' }], commonMistakes: [{ wrong: 'Hello, I am Rahul.', right: 'Hello, this is Rahul speaking.', tip: 'On the phone, say "This is [name]" not "I am [name]".' }], tips: ['On the phone, speak clearly and slowly. It\'s harder to understand without visual cues.'] }, quiz: [{ question: 'How do you identify yourself on the phone?', options: ['I am John.', 'This is John speaking.', 'John here myself.', 'My name John.'], correct: 1, explanation: '"This is [name] speaking" is standard phone English.' }, { question: '"__ I speak to Ms. Chen, please?"', options: ['Can', 'May', 'Both are correct', 'Do'], correct: 2, explanation: 'Both "Can" and "May" work; "May" is more formal.' }, { question: 'If you can\'t hear clearly:', options: ['What??', 'Speak!', 'Could you repeat that, please?', 'I don\'t understand you.'], correct: 2, explanation: '"Could you repeat that" is polite.' }, { question: '"Could you __ a message?"', options: ['take', 'make', 'do', 'give'], correct: 0, explanation: '"Take a message" is the correct collocation.' }, { question: '"I\'ll __ her know you called."', options: ['make', 'let', 'do', 'have'], correct: 1, explanation: '"Let her know" = inform her.' }], writingPrompt: { instruction: 'Write 10 sentences that could be used in a phone conversation. Include greetings, requests, leaving messages, and closing.', topic: 'Phone English', hint: 'Practice professional phone language!' }, conversationStarter: 'Ring ring! Let\'s practice a phone conversation. You\'re calling a doctor\'s office to make an appointment. I\'ll be the receptionist.'
    },
    { ...base, day: 32, topic: 'Asking Questions Politely', lesson: { title: 'Asking Questions Politely', explanation: '<strong>Levels of Politeness in Questions:</strong>\n\n<strong>Direct (less polite):</strong>\n• Where is the station?\n• What time does it open?\n\n<strong>Polite:</strong>\n• Could you tell me where the station is?\n• Do you know what time it opens?\n\n<strong>Very Polite:</strong>\n• I was wondering if you could tell me...\n• Would you mind telling me...?\n• I\'d appreciate it if you could...\n\n<strong>Key patterns:</strong>\n• Could you + base verb?\n• Would you mind + verb-ing?\n• Do you know + if/wh-word + subject + verb? (embedded question — normal word order!)', examples: [{ text: 'Could you <u>tell me where the bank is</u>?', note: 'Embedded question: normal word order after "tell me"' }, { text: 'Would you <u>mind opening</u> the window?', note: '"Would you mind" + verb-ing' }, { text: 'I was wondering <u>if you could help me</u>.', note: 'Very polite indirect request' }], commonMistakes: [{ wrong: 'Could you tell me where is the bank?', right: 'Could you tell me where the bank is?', tip: 'In embedded questions, use NORMAL word order (subject before verb).' }], tips: ['The more words you use, the more polite it sounds. "Where is it?" → "Could you tell me where it is?" → "I was wondering if you could tell me where it is?"'] }, quiz: [{ question: 'Which has correct embedded question word order?', options: ['Do you know where is the hospital?', 'Do you know where the hospital is?', 'Do you know where does the hospital is?', 'You know where is the hospital?'], correct: 1, explanation: 'Embedded questions use normal word order: subject + verb.' }, { question: '"Would you mind __?"', options: ['to help me', 'helping me', 'help me', 'helped me'], correct: 1, explanation: '"Would you mind" + verb-ing.' }, { question: 'Which is most polite?', options: ['Give me water.', 'Can I have water?', 'Could I possibly have some water, please?', 'Water!'], correct: 2, explanation: '"Could I possibly...please" is the most polite.' }, { question: '"I was wondering __ you could help."', options: ['that', 'if', 'do', 'what'], correct: 1, explanation: '"I was wondering if..." for polite requests.' }, { question: 'An embedded question uses:', options: ['Inverted word order', 'Normal word order', 'No verb', 'Past tense only'], correct: 1, explanation: 'Subject before verb in embedded questions.' }], writingPrompt: { instruction: 'Write 10 polite questions for different situations: asking directions, requesting help, asking for information, and making inquiries.', topic: 'Polite Questions', hint: 'Use "Could you...", "Would you mind...", "I was wondering if..."' }, conversationStarter: 'You\'re a tourist in a new city. Ask me polite questions about places to visit, transportation, and restaurant recommendations!'
    },
    { ...base, day: 33, topic: 'Giving Opinions', lesson: { title: 'Giving Opinions', explanation: '<strong>Expressing Your Opinion:</strong>\n\n<strong>Stating opinions:</strong>\n• I think/believe/feel that...\n• In my opinion, ...\n• As far as I\'m concerned, ...\n• From my point of view, ...\n\n<strong>Agreeing:</strong>\n• I agree with you.\n• That\'s a good point.\n• Exactly! / Absolutely!\n• I couldn\'t agree more.\n\n<strong>Disagreeing politely:</strong>\n• I see your point, but...\n• I\'m not sure I agree because...\n• That\'s true, however...\n• I respectfully disagree because...', examples: [{ text: '<u>In my opinion</u>, reading is the best way to learn English.', note: 'Stating an opinion clearly' }, { text: '<u>I see your point, but</u> I think practice is more important.', note: 'Polite disagreement' }, { text: '<u>I couldn\'t agree more</u>! That\'s exactly what I was thinking.', note: 'Strong agreement' }], commonMistakes: [{ wrong: 'According to me, English is easy.', right: 'In my opinion, English is easy.', tip: '"According to" is for citing others, not yourself.' }], tips: ['In discussions, acknowledge the other person\'s point before disagreeing. This shows respect and makes your opinion more persuasive.'] }, quiz: [{ question: 'Which correctly introduces an opinion?', options: ['According to me,...', 'In my opinion,...', 'By me,...', 'For me saying,...'], correct: 1, explanation: '"In my opinion" is the standard phrase.' }, { question: 'Polite disagreement:', options: ['You\'re wrong!', 'That\'s stupid.', 'I see your point, but...', 'No way!'], correct: 2, explanation: 'Acknowledge + "but" = polite disagreement.' }, { question: '"I __ agree more!" means:', options: ['I disagree', 'I partially agree', 'I strongly agree', 'I\'m confused'], correct: 2, explanation: '"I couldn\'t agree more" = I agree 100%.' }, { question: '"__ to me" is for citing others, not yourself.', options: ['According', 'In', 'From', 'By'], correct: 0, explanation: '"According to" = citing someone else.' }, { question: 'Before disagreeing, you should:', options: ['Walk away', 'Acknowledge the other point', 'Raise your voice', 'Ignore them'], correct: 1, explanation: 'Acknowledge + then disagree politely.' }], writingPrompt: { instruction: 'Write 10 sentences giving your opinion on different topics (education, technology, food, travel, etc.). Use different opinion phrases.', topic: 'My Opinions', hint: 'Use "I think", "In my opinion", "I believe", "From my point of view"!' }, conversationStarter: 'Do you think social media has more positive or negative effects on society? Give me your opinion and let\'s discuss!'
    },
    { ...base, day: 34, topic: 'Small Talk', lesson: { title: 'Small Talk', explanation: '<strong>Small talk is light, casual conversation used to:</strong>\n• Break the ice with strangers\n• Build rapport with colleagues\n• Fill awkward silences\n\n<strong>Safe topics:</strong> Weather, weekend plans, hobbies, travel, food, movies, sports, work (general)\n\n<strong>Topics to avoid:</strong> Politics, religion, salary, age, personal problems\n\n<strong>Useful phrases:</strong>\n• Lovely weather, isn\'t it?\n• Have you seen any good movies lately?\n• What do you do in your free time?\n• Did you have a good weekend?\n• Are you doing anything fun this weekend?', examples: [{ text: '"Nice weather today, isn\'t it?" "Yes, it\'s beautiful! Perfect for a walk."', note: 'Classic weather small talk' }, { text: '"Have you been anywhere interesting recently?" "Actually, I just got back from Goa!"', note: 'Travel small talk' }], commonMistakes: [{ wrong: 'How much money do you make?', right: 'What do you do for work?', tip: 'Never ask about salary — ask about their job instead.' }], tips: ['Show genuine interest by asking follow-up questions. Don\'t just answer — keep the conversation going!'] }, quiz: [{ question: 'Which is a good small talk topic?', options: ['How much do you earn?', 'Who did you vote for?', 'Have you seen any good movies lately?', 'How old are you?'], correct: 2, explanation: 'Movies are a safe, enjoyable topic.' }, { question: 'Small talk is used to:', options: ['Argue with people', 'Build rapport', 'Share secrets', 'Criticize others'], correct: 1, explanation: 'Small talk builds connection and rapport.' }, { question: 'A good response to "How was your weekend?":', options: ['None of your business.', 'It was great! I went hiking. How about yours?', 'Fine.', 'I don\'t remember.'], correct: 1, explanation: 'Share a detail and ask back to keep conversation going.' }, { question: 'Which should you avoid in small talk?', options: ['Weather', 'Travel', 'Religion', 'Movies'], correct: 2, explanation: 'Religion is too sensitive for casual small talk.' }, { question: '"__ you doing anything fun this weekend?"', options: ['Do', 'Are', 'Have', 'Will'], correct: 1, explanation: '"Are you doing" = asking about plans.' }], writingPrompt: { instruction: 'Write 10 small talk exchanges (question + response) for different situations: meeting a colleague, waiting in line, at a party, with a neighbor, etc.', topic: 'Small Talk Practice', hint: 'Remember to ask follow-up questions!' }, conversationStarter: 'Let\'s practice small talk! Pretend we just met at a friend\'s party. Start a casual conversation with me!'
    },
    { ...base, day: 35, topic: 'Week 5 Review', lesson: { title: 'Week 5 Review — Communication Skills', explanation: 'Fantastic! You\'ve developed practical communication skills:\n\n• <strong>Self Introduction:</strong> Name, background, interests, goals\n• <strong>Daily Conversations:</strong> Greetings, plans, requests\n• <strong>Phone English:</strong> Professional phone phrases\n• <strong>Polite Questions:</strong> Embedded questions, indirect requests\n• <strong>Giving Opinions:</strong> Express, agree, disagree politely\n• <strong>Small Talk:</strong> Safe topics, follow-up questions\n\nYou can now handle most everyday English conversations!', examples: [{ text: 'You now have the tools for confident everyday communication!', note: 'From introducing yourself to debating opinions' }], commonMistakes: [{ wrong: 'According to me, myself Rahul, I am working since 5 years.', right: 'In my opinion, I\'m Rahul, and I have been working for 5 years.', tip: 'Apply everything you\'ve learned!' }], tips: ['The best way to improve communication is to practice with real people. Don\'t be afraid of making mistakes!'] }, quiz: [{ question: 'How to introduce yourself on the phone:', options: ['I am Rahul.', 'This is Rahul speaking.', 'Myself Rahul.', 'Rahul calling.'], correct: 1, explanation: '"This is [name] speaking" for phone introductions.' }, { question: '"Could you tell me where __ is?"', options: ['is the station', 'the station is', 'the station', 'does the station'], correct: 1, explanation: 'Normal word order in embedded questions.' }, { question: 'Polite way to disagree:', options: ['You\'re wrong.', 'I see your point, but...', 'That\'s stupid.', 'Whatever.'], correct: 1, explanation: 'Acknowledge + "but..." is polite disagreement.' }, { question: 'Good small talk topic:', options: ['Salary', 'Weekend plans', 'Age', 'Weight'], correct: 1, explanation: 'Weekend plans are safe and engaging.' }, { question: '"Would you mind __ the door?"', options: ['open', 'to open', 'opening', 'opened'], correct: 2, explanation: '"Would you mind" + verb-ing.' }], writingPrompt: { instruction: 'Write a complete dialogue (10 sentences) between two people meeting for the first time at a conference. Include introductions, small talk, opinions, and polite questions.', topic: 'Meeting Someone New', hint: 'Make it natural and engaging!' }, conversationStarter: 'Let\'s roleplay a real-world scenario! You\'re at an international conference and want to network. Start a conversation with me!'
    }
  ];
}

// ---- WEEKS 6-8 Generator Functions ----
function generateWeek6() {
  const base = { weekTitle: WEEKS[5], week: 6 };
  const topics = [
    { day: 36, topic: 'Office Communication', desc: 'Professional workplace language, making requests, delegating tasks, reporting progress, and workplace etiquette.' },
    { day: 37, topic: 'Email Writing', desc: 'Formal and informal email structure, subject lines, greetings, body, closing, common email phrases, and email etiquette.' },
    { day: 38, topic: 'Meetings', desc: 'Chairing meetings, participating, giving updates, making suggestions, expressing agreement/disagreement, and summarizing.' },
    { day: 39, topic: 'Interview Questions', desc: 'Common interview questions, STAR method answers, talking about strengths/weaknesses, salary negotiation, and follow-up.' },
    { day: 40, topic: 'Presentation Practice', desc: 'Opening a presentation, structuring content, using transition words, engaging the audience, and closing effectively.' },
    { day: 41, topic: 'Business Writing', desc: 'Reports, proposals, memos, professional tone, concise writing, and proofreading techniques.' }
  ];
  return topics.map((t, i) => ({
    ...base, day: t.day, topic: t.topic,
    lesson: {
      title: t.topic, explanation: getWeek6Explanation(i),
      examples: getWeek6Examples(i), commonMistakes: getWeek6Mistakes(i),
      tips: [getWeek6Tip(i)]
    },
    quiz: getWeek6Quiz(i),
    writingPrompt: { instruction: `Write 10 sentences related to ${t.topic.toLowerCase()} in a professional context.`, topic: t.topic, hint: 'Use formal, professional language!' },
    conversationStarter: `Let's practice ${t.topic.toLowerCase()}. I'll play the role of a colleague/interviewer!`
  })).concat([{
    ...base, day: 42, topic: 'Week 6 Review', lesson: { title: 'Week 6 Review — Professional English', explanation: 'You\'ve mastered professional English:\n\n• Office Communication\n• Email Writing\n• Meeting Language\n• Interview Skills\n• Presentations\n• Business Writing\n\nYou\'re now ready for the English-speaking workplace!', examples: [{ text: 'From emails to interviews, you can handle professional situations with confidence.', note: 'Complete professional toolkit' }], commonMistakes: [{ wrong: 'Dear sir, I want to ask about the job.', right: 'Dear Hiring Manager, I am writing to inquire about the position.', tip: 'Use formal tone in professional contexts.' }], tips: ['Practice professional English by writing sample emails and preparing for mock interviews regularly.'] },
    quiz: [{ question: 'How to start a formal email:', options: ['Hey there!', 'Dear Mr./Ms. [Name],', 'Yo!', 'What\'s up?'], correct: 1, explanation: '"Dear Mr./Ms." is the standard formal greeting.' }, { question: 'STAR method stands for:', options: ['Situation, Task, Action, Result', 'Start, Think, Act, Review', 'Say, Tell, Ask, Reply', 'Send, Track, Approve, Report'], correct: 0, explanation: 'STAR = Situation, Task, Action, Result for interview answers.' }, { question: '"I\'d like to __ an update on the project."', options: ['give', 'make', 'do', 'take'], correct: 0, explanation: '"Give an update" is the correct collocation.' }, { question: 'End a presentation with:', options: ['That\'s it, bye.', 'Thank you for your attention. Are there any questions?', 'I\'m done now.', 'Finally finished!'], correct: 1, explanation: 'Professional closing with Q&A invitation.' }, { question: 'Professional email closing:', options: ['See ya!', 'Best regards,', 'Whatever,', 'Bye!'], correct: 1, explanation: '"Best regards" is standard professional closing.' }],
    writingPrompt: { instruction: 'Write a professional email (10 sentences) applying for a job. Include greeting, purpose, qualifications, and closing.', topic: 'Job Application Email', hint: 'Keep it formal, concise, and professional!' },
    conversationStarter: 'Let\'s do a mock job interview! I\'ll be the interviewer. Are you ready?'
  }]);
}

function generateWeek7() {
  const base = { weekTitle: WEEKS[6], week: 7 };
  const topics = [
    { day: 43, topic: 'Storytelling' }, { day: 44, topic: 'Picture Description' },
    { day: 45, topic: 'Explaining Ideas' }, { day: 46, topic: 'Debate Practice' },
    { day: 47, topic: 'Extended Speaking' }, { day: 48, topic: 'Impromptu Speaking' }
  ];
  return topics.map((t, i) => ({
    ...base, day: t.day, topic: t.topic,
    lesson: {
      title: t.topic, explanation: getWeek7Explanation(i),
      examples: getWeek7Examples(i), commonMistakes: getWeek7Mistakes(i),
      tips: [getWeek7Tip(i)]
    },
    quiz: getWeek7Quiz(i),
    writingPrompt: { instruction: `Write 10 sentences practicing ${t.topic.toLowerCase()}.`, topic: t.topic, hint: 'Focus on fluency and expression!' },
    conversationStarter: `Let's practice ${t.topic.toLowerCase()} together!`
  })).concat([{
    ...base, day: 49, topic: 'Week 7 Review', lesson: { title: 'Week 7 Review — Fluency Building', explanation: 'You\'re now building true fluency:\n\n• Storytelling with structure\n• Describing images in detail\n• Explaining complex ideas simply\n• Debating with evidence\n• Speaking at length confidently\n• Thinking on your feet\n\nYou can now speak English with confidence and depth!', examples: [{ text: 'Fluency is not about perfection — it\'s about communicating effectively and naturally.', note: 'Keep practicing!' }], commonMistakes: [{ wrong: 'Speaking fast = fluency', right: 'Speaking clearly and confidently = fluency', tip: 'Fluency means smooth, natural communication — not speed.' }], tips: ['Record yourself speaking for 2-3 minutes on random topics. Listen back and identify areas to improve.'] },
    quiz: [{ question: 'Good storytelling includes:', options: ['Only the ending', 'A beginning, middle, and end', 'Just facts', 'Only opinions'], correct: 1, explanation: 'Stories need structure: beginning, middle, end.' }, { question: 'When describing a picture, start with:', options: ['The smallest detail', 'The overall scene', 'Your feelings', 'A question'], correct: 1, explanation: 'Give the big picture first, then details.' }, { question: 'In a debate, you should:', options: ['Only state your opinion', 'Support your opinion with reasons', 'Get angry', 'Ignore the other side'], correct: 1, explanation: 'Good debates use evidence and reasoning.' }, { question: 'Extended speaking means:', options: ['Talking for 2+ minutes', 'Using big words', 'Talking fast', 'Reading aloud'], correct: 0, explanation: 'Extended speaking = speaking at length on a topic.' }, { question: 'Fluency is best developed by:', options: ['Memorizing grammar rules', 'Regular speaking practice', 'Only writing', 'Only listening'], correct: 1, explanation: 'Speaking practice is essential for fluency.' }],
    writingPrompt: { instruction: 'Write a 10-sentence story about a challenge you overcame. Include description, dialogue, and reflection.', topic: 'My Story', hint: 'Use vivid details and a clear structure!' },
    conversationStarter: 'Give me a 2-minute speech about why learning English has been important to you!'
  }]);
}

function generateWeek8() {
  const base = { weekTitle: WEEKS[7], week: 8 };
  const topics = [
    { day: 50, topic: 'Mixed Grammar Review' }, { day: 51, topic: 'Sentence Correction' },
    { day: 52, topic: 'Role Play' }, { day: 53, topic: 'Mock Interview' },
    { day: 54, topic: 'Self Assessment' }, { day: 55, topic: 'Final Review' }
  ];
  return topics.map((t, i) => ({
    ...base, day: t.day, topic: t.topic,
    lesson: {
      title: t.topic, explanation: getWeek8Explanation(i),
      examples: getWeek8Examples(i), commonMistakes: getWeek8Mistakes(i),
      tips: [getWeek8Tip(i)]
    },
    quiz: getWeek8Quiz(i),
    writingPrompt: { instruction: `Write 10 sentences demonstrating ${t.topic.toLowerCase()} skills.`, topic: t.topic, hint: 'Apply everything you\'ve learned!' },
    conversationStarter: `Let's practice ${t.topic.toLowerCase()}. Show me how far you've come!`
  })).concat([{
    ...base, day: 56, topic: 'Graduation Day', lesson: { title: '🎓 Graduation Day — You Did It!', explanation: '🎉 <strong>CONGRATULATIONS!</strong> You have completed the 8-week English Mastery program!\n\n<strong>What you\'ve accomplished:</strong>\n• Mastered all English grammar fundamentals\n• Learned all 12 tenses\n• Built advanced sentence structures\n• Developed communication skills\n• Acquired professional English abilities\n• Built speaking fluency\n• Reviewed and reinforced everything\n\n<strong>Your journey doesn\'t end here!</strong>\nContinue practicing by:\n• Reading English books and articles\n• Watching English movies and shows\n• Having conversations in English daily\n• Writing in English regularly\n• Using the AI tutor for ongoing practice', examples: [{ text: 'From "Hello" to holding professional conversations — that\'s your 8-week transformation!', note: 'Be proud of your achievement!' }], commonMistakes: [{ wrong: 'Stopping practice after the course.', right: 'Continuing to practice daily.', tip: 'Language learning is a lifelong journey!' }], tips: ['You are now an English Mastery graduate! 🎓 Keep learning, keep speaking, keep growing!'] },
    quiz: [{ question: 'What is the most important thing for language learning?', options: ['Expensive courses', 'Natural talent', 'Consistent daily practice', 'Memorizing rules'], correct: 2, explanation: 'Consistent practice beats everything!' }, { question: 'You completed this course in:', options: ['4 weeks', '6 weeks', '8 weeks', '12 weeks'], correct: 2, explanation: '8 weeks of dedicated learning!' }, { question: 'How many tenses did you learn?', options: ['6', '8', '10', '12'], correct: 3, explanation: 'All 12 English tenses!' }, { question: 'Best way to maintain fluency:', options: ['Stop practicing', 'Practice only once a month', 'Daily practice and real conversations', 'Only read grammar books'], correct: 2, explanation: 'Daily practice keeps your skills sharp.' }, { question: 'You are now:', options: ['A beginner', 'Still learning', 'An English Mastery Graduate! 🎓', 'Done forever'], correct: 2, explanation: 'Congratulations, Graduate! 🎉' }],
    writingPrompt: { instruction: 'Write a 10-sentence reflection on your 8-week English learning journey. What did you learn? What was challenging? What are you proud of?', topic: 'My English Learning Journey', hint: 'Celebrate your achievement!' },
    conversationStarter: 'Congratulations, Graduate! 🎓 Let\'s have our final conversation. Tell me about your English learning journey and your plans for the future!'
  }]);
}

// ---- Week 6-8 Content Helpers ----
function getWeek6Explanation(i) {
  const explanations = [
    '<strong>Office Communication:</strong>\n\nProfessional workplace language is essential.\n\n<strong>Making requests:</strong>\n• Could you please send me the report?\n• Would you mind reviewing this document?\n\n<strong>Giving updates:</strong>\n• I wanted to update you on the project.\n• The deadline has been extended to Friday.\n\n<strong>Delegating:</strong>\n• Could you handle this task?\n• I\'d like you to take care of the presentation.\n\n<strong>Reporting issues:</strong>\n• I\'d like to bring something to your attention.\n• We\'re facing a challenge with...',
    '<strong>Email Writing:</strong>\n\n<strong>Structure:</strong>\n1. Subject line — clear and specific\n2. Greeting — Dear Mr./Ms. [Name], Hi [Name]\n3. Purpose — I am writing to...\n4. Body — details, requests\n5. Closing — Best regards, Sincerely\n\n<strong>Useful phrases:</strong>\n• I am writing to inquire about...\n• Please find attached...\n• I would appreciate it if...\n• Looking forward to hearing from you.\n• Thank you for your prompt response.',
    '<strong>Meetings:</strong>\n\n<strong>Starting:</strong> "Let\'s get started. The purpose of today\'s meeting is..."\n<strong>Giving input:</strong> "I\'d like to suggest..." / "In my view..."\n<strong>Agreeing:</strong> "I agree with [name]\'s point."\n<strong>Disagreeing:</strong> "I see your point, however..."\n<strong>Summarizing:</strong> "To summarize, we agreed that..."\n<strong>Action items:</strong> "The next step is..."',
    '<strong>Interview Questions:</strong>\n\n<strong>Common questions:</strong>\n• Tell me about yourself.\n• What are your strengths/weaknesses?\n• Why do you want this job?\n• Where do you see yourself in 5 years?\n\n<strong>STAR Method for answers:</strong>\n• <strong>S</strong>ituation — Set the context\n• <strong>T</strong>ask — What was your role?\n• <strong>A</strong>ction — What did you do?\n• <strong>R</strong>esult — What happened?',
    '<strong>Presentation Skills:</strong>\n\n<strong>Opening:</strong> "Good morning. Today I\'d like to talk about..."\n<strong>Structure:</strong> "I\'ve divided my presentation into three parts."\n<strong>Transitions:</strong> "Moving on to...", "Now let\'s look at..."\n<strong>Examples:</strong> "For instance..." / "To illustrate this..."\n<strong>Closing:</strong> "In conclusion..." / "To sum up..."\n<strong>Q&A:</strong> "Thank you. Are there any questions?"',
    '<strong>Business Writing:</strong>\n\n<strong>Key principles:</strong>\n• Be clear and concise\n• Use professional tone\n• Organize with headings and bullet points\n• Proofread carefully\n\n<strong>Types:</strong> Reports, proposals, memos, meeting minutes\n\n<strong>Tips:</strong>\n• Use active voice: "We completed the project" (not "The project was completed")\n• Avoid jargon when possible\n• One idea per paragraph'
  ];
  return explanations[i] || explanations[0];
}

function getWeek6Examples(i) {
  const all = [
    [{ text: 'Could you please send me the quarterly report by Friday?', note: 'Polite workplace request' }],
    [{ text: 'Subject: Meeting Reschedule — Q3 Planning\nDear Ms. Johnson, I am writing to inform you that the meeting has been moved to Thursday.', note: 'Professional email with clear subject' }],
    [{ text: '"I\'d like to suggest we extend the deadline by one week to ensure quality."', note: 'Making a suggestion in a meeting' }],
    [{ text: '"In my previous role, I led a team of 10 and increased sales by 25% in 6 months."', note: 'STAR method answer' }],
    [{ text: '"Good morning, everyone. Today I\'d like to share our Q3 results."', note: 'Professional presentation opening' }],
    [{ text: '"We recommend implementing the new system to improve efficiency by 30%."', note: 'Clear, persuasive business writing' }]
  ];
  return all[i] || all[0];
}

function getWeek6Mistakes(i) {
  const all = [
    [{ wrong: 'Do this now.', right: 'Could you please handle this at your earliest convenience?', tip: 'Be polite in workplace requests.' }],
    [{ wrong: 'Hey, need the report.', right: 'Dear Mr. Smith, I would appreciate it if you could send me the report.', tip: 'Use proper email format.' }],
    [{ wrong: 'That\'s a bad idea.', right: 'I see the merit in that approach, however...', tip: 'Disagree diplomatically in meetings.' }],
    [{ wrong: 'My weakness is that I work too hard.', right: 'I sometimes struggle with delegation, but I\'ve been working on trusting my team more.', tip: 'Be genuine about weaknesses with improvement.' }],
    [{ wrong: 'So, um, today I\'ll talk about, you know, sales.', right: 'Today I\'ll be presenting our sales results for Q3.', tip: 'Avoid filler words in presentations.' }],
    [{ wrong: 'The report was done by me and it was finished yesterday.', right: 'I completed the report yesterday.', tip: 'Use active voice and be concise.' }]
  ];
  return all[i] || all[0];
}

function getWeek6Tip(i) {
  const tips = [
    'Always be polite and professional in workplace communication. "Please" and "thank you" go a long way.',
    'Keep emails brief. Most people scan rather than read emails. Use bullet points for clarity.',
    'Prepare for meetings by reviewing the agenda beforehand. Take notes and follow up with action items.',
    'Practice your interview answers out loud. Use the STAR method to structure your responses.',
    'Practice your presentation in front of a mirror or record yourself. Time yourself to stay within limits.',
    'Always proofread business documents. Ask a colleague to review important documents before sending.'
  ];
  return tips[i] || tips[0];
}

function getWeek6Quiz(i) {
  const quizzes = [
    [{ question: '"Could you __ this by Friday?"', options: ['done', 'complete', 'completing', 'completed'], correct: 1, explanation: '"Could you" + base verb.' }, { question: 'Most polite way to assign a task:', options: ['Do this now.', 'I\'d like you to handle this.', 'You have to do this.', 'This is your job.'], correct: 1, explanation: '"I\'d like you to..." is professional and polite.' }, { question: '"I wanted to __ you on the progress."', options: ['tell', 'update', 'speak', 'say'], correct: 1, explanation: '"Update you on" is the correct collocation.' }, { question: 'Professional way to report a problem:', options: ['There\'s a big problem!', 'I\'d like to bring an issue to your attention.', 'Everything is broken.', 'Help!'], correct: 1, explanation: 'Professional, calm language is best.' }, { question: '"At your earliest __" means:', options: ['Whenever you want', 'As soon as possible', 'Maybe someday', 'Right now'], correct: 1, explanation: 'It\'s a polite way of saying ASAP.' }],
    [{ question: 'A good email subject line is:', options: ['Hi!', 'Meeting Reschedule - Q3 Planning', 'URGENT!!!', 'No subject'], correct: 1, explanation: 'Clear, specific, and professional.' }, { question: '"Please find __ the report."', options: ['attach', 'attached', 'attaching', 'attachment'], correct: 1, explanation: '"Please find attached" is standard email phrase.' }, { question: 'How to end a formal email:', options: ['Bye!', 'Later!', 'Best regards,', 'See ya!'], correct: 2, explanation: '"Best regards" is professional.' }, { question: '"I am writing __ inquire about..."', options: ['for', 'to', 'at', 'in'], correct: 1, explanation: '"I am writing to..." states the purpose.' }, { question: '"Looking __ to hearing from you."', options: ['forward', 'front', 'ahead', 'up'], correct: 0, explanation: '"Looking forward to" is the correct phrase.' }],
    [{ question: 'How to start a meeting:', options: ['Let\'s begin.', 'Hey everyone, what\'s up?', 'Let\'s get started. The purpose of today\'s meeting is...', 'Hurry up!'], correct: 2, explanation: 'State the purpose at the start.' }, { question: '"I\'d like to __ that we consider option B."', options: ['suggest', 'tell', 'order', 'demand'], correct: 0, explanation: '"Suggest" is diplomatic for proposals.' }, { question: '"To __, we agreed that..."', options: ['finish', 'summarize', 'start', 'begin'], correct: 1, explanation: '"To summarize" wraps up discussion.' }, { question: 'Polite meeting disagreement:', options: ['No way!', 'That\'s wrong.', 'I appreciate that perspective, however...', 'You\'re kidding.'], correct: 2, explanation: 'Acknowledge + redirect politely.' }, { question: '"The next __ is to finalize the budget."', options: ['step', 'thing', 'item', 'point'], correct: 0, explanation: '"Next step" for action items.' }],
    [{ question: '"Tell me about yourself" — best approach:', options: ['My entire life story', 'Professional summary, relevant skills, career goals', 'Just my name', 'My personal problems'], correct: 1, explanation: 'Keep it professional, relevant, and brief.' }, { question: 'S in STAR method:', options: ['Solution', 'Situation', 'Strategy', 'Success'], correct: 1, explanation: 'S = Situation: set the context.' }, { question: '"Where do you see yourself in 5 years?"', options: ['I don\'t know.', 'In a leadership role contributing to the company\'s growth.', 'Not here.', 'Retired.'], correct: 1, explanation: 'Show ambition and commitment.' }, { question: 'Best way to discuss a weakness:', options: ['I have no weaknesses.', 'Name a weakness + steps to improve', 'I\'m terrible at everything.', 'Skip the question.'], correct: 1, explanation: 'Be honest and show self-improvement.' }, { question: '"Thank you for the opportunity. I __ to hearing from you."', options: ['look forward', 'am looking forward', 'Both work', 'look'], correct: 2, explanation: 'Both forms are correct.' }],
    [{ question: 'Start a presentation with:', options: ['So, um...', 'Good morning. Today I\'d like to...', 'I don\'t know what to say.', 'This is boring but...'], correct: 1, explanation: 'Confident, clear opening.' }, { question: '"Moving __ to the next slide..."', options: ['on', 'in', 'at', 'up'], correct: 0, explanation: '"Moving on to" is a transition phrase.' }, { question: '"To __ this point..."', options: ['illuminate', 'illustrate', 'irrigate', 'irritate'], correct: 1, explanation: '"Illustrate" means to give an example.' }, { question: 'End a presentation:', options: ['That\'s it.', 'In conclusion, ... Thank you. Any questions?', 'I\'m done, bye.', 'Finally!'], correct: 1, explanation: 'Summarize, thank, invite questions.' }, { question: '"I\'ve __ my presentation into three parts."', options: ['divided', 'cut', 'broken', 'split'], correct: 0, explanation: '"Divided into" is standard for presentations.' }],
    [{ question: 'Business writing should be:', options: ['Flowery and long', 'Clear, concise, and professional', 'Casual and fun', 'Full of jargon'], correct: 1, explanation: 'Clarity and professionalism are key.' }, { question: 'Active voice:', options: ['The report was completed by me.', 'I completed the report.', 'The completing of the report.', 'Report completed.'], correct: 1, explanation: 'Active voice: Subject + Verb + Object.' }, { question: '"Please __ the attached document."', options: ['review', 'reviewing', 'reviewed', 'reviews'], correct: 0, explanation: '"Please" + base verb.' }, { question: 'Best for organizing info:', options: ['Long paragraphs', 'Bullet points', 'ALL CAPS', 'Random order'], correct: 1, explanation: 'Bullet points improve readability.' }, { question: '"I am writing to __ the annual report."', options: ['submit', 'submitting', 'submitted', 'submission'], correct: 0, explanation: '"To" + base verb.' }]
  ];
  return quizzes[i] || quizzes[0];
}

function getWeek7Explanation(i) {
  const explanations = [
    '<strong>Storytelling:</strong>\n\nGood stories have:\n1. <strong>Setting:</strong> When and where\n2. <strong>Characters:</strong> Who was involved\n3. <strong>Problem/Conflict:</strong> What happened\n4. <strong>Climax:</strong> The turning point\n5. <strong>Resolution:</strong> How it ended\n\n<strong>Useful phrases:</strong>\n• Once upon a time... / One day...\n• Suddenly... / Out of nowhere...\n• In the end... / Finally...\n• The most interesting part was...',
    '<strong>Picture Description:</strong>\n\n<strong>Framework:</strong>\n1. Overall scene: "This picture shows..."\n2. People/Objects: "In the foreground/background..."\n3. Actions: "They are..."\n4. Details: "On the left/right..."\n5. Feelings/Atmosphere: "It seems like... / It gives a feeling of..."',
    '<strong>Explaining Ideas:</strong>\n\n<strong>Structure:</strong>\n1. State the idea clearly\n2. Give reasons/evidence\n3. Provide examples\n4. Compare with something familiar\n5. Summarize\n\n<strong>Phrases:</strong>\n• What I mean is...\n• In other words...\n• For example... / For instance...\n• It\'s similar to...\n• To put it simply...',
    '<strong>Debate Practice:</strong>\n\n<strong>Structure:</strong>\n1. State your position clearly\n2. Give 2-3 supporting arguments\n3. Address counterarguments\n4. Conclude strongly\n\n<strong>Phrases:</strong>\n• I firmly believe that...\n• One key reason is...\n• Some might argue that..., however...\n• In conclusion, the evidence clearly shows...',
    '<strong>Extended Speaking (2-3 Minutes):</strong>\n\n<strong>Tips:</strong>\n1. Plan your structure before speaking\n2. Use a simple outline: Introduction → 2-3 main points → Conclusion\n3. Give examples for each point\n4. Use transition words\n5. Don\'t rush — pausing is natural\n\n<strong>Fillers to avoid:</strong> um, uh, like, you know\n<strong>Better transitions:</strong> Well, Actually, In fact, Furthermore',
    '<strong>Impromptu Speaking:</strong>\n\nSpeaking without preparation builds confidence.\n\n<strong>PREP Method:</strong>\n• <strong>P</strong>oint — State your main point\n• <strong>R</strong>eason — Give a reason\n• <strong>E</strong>xample — Share an example\n• <strong>P</strong>oint — Restate your main point\n\nThis works for any topic, even with zero preparation!'
  ];
  return explanations[i] || explanations[0];
}

function getWeek7Examples(i) {
  const all = [
    [{ text: 'One day, while I was walking through an old market, I found a beautiful handmade journal. I decided to buy it, and it became my daily companion for the next year.', note: 'Story with setting, action, and result' }],
    [{ text: 'This picture shows a busy street in a city. In the foreground, there are people walking on the sidewalk. In the background, tall buildings reach up to a cloudy sky.', note: 'Structured picture description' }],
    [{ text: 'What I mean is that practice is more important than theory. For example, you can read about swimming, but you only learn to swim by getting in the water.', note: 'Clear explanation with analogy' }],
    [{ text: 'I firmly believe that online learning is the future of education. One key reason is accessibility — students anywhere can access world-class content.', note: 'Debate position with supporting argument' }],
    [{ text: 'Today I\'d like to talk about the importance of reading. First, reading expands your vocabulary. For instance, I learned many new English words just by reading novels.', note: 'Structured extended speaking' }],
    [{ text: 'If I had to answer this question, I would say that travel is the best education. The reason is that it exposes you to different cultures and perspectives. For example, visiting Japan taught me about discipline and respect.', note: 'PREP method in action' }]
  ];
  return all[i] || all[0];
}

function getWeek7Mistakes(i) {
  const all = [
    [{ wrong: 'So I went there and then we did that and then...', right: 'I visited the old market. While browsing, I discovered...', tip: 'Don\'t just chain "and then." Use varied connectors.' }],
    [{ wrong: 'There is a man and things.', right: 'In the center, there is a man wearing a blue jacket, standing near a fountain.', tip: 'Be specific and detailed.' }],
    [{ wrong: 'It\'s good because it\'s good.', right: 'It\'s beneficial because it improves cognitive function and reduces stress.', tip: 'Give specific reasons, not circular logic.' }],
    [{ wrong: 'You\'re wrong and I\'m right.', right: 'While I understand your perspective, the evidence suggests otherwise.', tip: 'Stay respectful in debates.' }],
    [{ wrong: 'Um, so, like, I want to, um, talk about, you know...', right: 'Today, I would like to discuss the benefits of...', tip: 'Minimize filler words.' }],
    [{ wrong: 'I don\'t know... maybe... I guess...', right: 'That\'s an interesting question. I believe...', tip: 'Start with confidence, even if thinking!' }]
  ];
  return all[i] || all[0];
}

function getWeek7Tip(i) {
  const tips = [
    'Practice telling the same story multiple times. Each time, add more detail and refine your delivery.',
    'Use spatial language: foreground, background, left, right, center, corner, top, bottom.',
    'Use the "explain it to a 10-year-old" technique. If you can explain something simply, you truly understand it.',
    'In debates, the strongest arguments acknowledge and address the opposing view.',
    'Record yourself speaking for 2 minutes. Listen back and count how many filler words you use.',
    'The PREP method is your safety net for any spontaneous speaking situation.'
  ];
  return tips[i] || tips[0];
}

function getWeek7Quiz(i) {
  const quizzes = [
    [{ question: 'A good story needs:', options: ['Only a beginning', 'Beginning, middle, and end', 'Just facts', 'Only dialogue'], correct: 1, explanation: 'Complete stories have a clear structure.' }, { question: '"Suddenly, __" is used for:', options: ['Boring parts', 'Unexpected events', 'Ending', 'Introduction'], correct: 1, explanation: '"Suddenly" introduces surprise or change.' }, { question: 'Story connectors include:', options: ['And then only', 'Meanwhile, However, Eventually', 'Um, uh, like', 'Period only'], correct: 1, explanation: 'Use varied connectors for better stories.' }, { question: '"In the end" is used for:', options: ['The beginning', 'The middle', 'The conclusion', 'Setting the scene'], correct: 2, explanation: '"In the end" signals the conclusion.' }, { question: 'The most important part of a story:', options: ['Length', 'Big words', 'Engagement and structure', 'Speed'], correct: 2, explanation: 'Engagement and clear structure make stories great.' }],
    [{ question: 'Start describing a picture with:', options: ['A tiny detail', 'The overall scene', 'Your feelings', 'A question'], correct: 1, explanation: 'Give the big picture first.' }, { question: '"In the foreground" means:', options: ['Far away', 'In the front/closest', 'On the side', 'In the air'], correct: 1, explanation: 'Foreground = closest to the viewer.' }, { question: '"The atmosphere seems __."', options: ['peacefully', 'peaceful', 'peace', 'peacing'], correct: 1, explanation: '"Seems" + adjective.' }, { question: 'When describing people:', options: ['Skip them', 'Describe appearance and actions', 'Just say "people"', 'Only count them'], correct: 1, explanation: 'Describe what they look like and what they\'re doing.' }, { question: '"On the __ side of the picture..."', options: ['left', 'good', 'happy', 'big'], correct: 0, explanation: 'Use spatial words for location.' }],
    [{ question: 'To explain an idea simply:', options: ['Use complex jargon', 'Compare it to something familiar', 'Skip details', 'Speak fast'], correct: 1, explanation: 'Analogies make ideas accessible.' }, { question: '"In other words" means:', options: ['Changing the topic', 'Rephrasing the same idea', 'Disagreeing', 'Adding new information'], correct: 1, explanation: '"In other words" = saying it differently.' }, { question: '"For instance" is similar to:', options: ['In conclusion', 'For example', 'However', 'On the other hand'], correct: 1, explanation: 'Both introduce examples.' }, { question: 'Best way to explain a complex idea:', options: ['Use all technical terms', 'Break it into simple steps', 'Skip the hard parts', 'Just give the answer'], correct: 1, explanation: 'Breaking down complex ideas makes them understandable.' }, { question: '"To put it simply" is used when:', options: ['You\'re confused', 'Simplifying a complex point', 'Ending a speech', 'Asking a question'], correct: 1, explanation: 'It introduces a simpler version of a complex idea.' }],
    [{ question: 'Start a debate with:', options: ['I\'m right!', 'I firmly believe that...', 'Whatever.', 'I don\'t care.'], correct: 1, explanation: 'State your position clearly and confidently.' }, { question: '"Some might argue that..." is used to:', options: ['State your point', 'Address counterarguments', 'End the debate', 'Agree with everyone'], correct: 1, explanation: 'It introduces the opposing view before you counter it.' }, { question: 'A strong argument needs:', options: ['Just opinions', 'Evidence and examples', 'Loud voice', 'Long words'], correct: 1, explanation: 'Support with evidence, not just opinions.' }, { question: '"On the contrary" means:', options: ['In agreement', 'The opposite is true', 'In addition', 'In conclusion'], correct: 1, explanation: '"On the contrary" introduces an opposing point.' }, { question: 'End a debate with:', options: ['You\'re wrong!', 'Whatever.', 'In conclusion, the evidence supports...', 'I give up.'], correct: 2, explanation: 'Conclude with a strong summary.' }],
    [{ question: 'Extended speaking needs:', options: ['No preparation', 'A simple outline', 'Memorized script', 'Reading from notes'], correct: 1, explanation: 'A brief outline keeps you on track.' }, { question: 'Good transitions for speaking:', options: ['Um, uh, like', 'Furthermore, Moreover, In addition', 'And then and then', 'Nothing'], correct: 1, explanation: 'Use formal transitions between points.' }, { question: 'How to handle forgetting a word:', options: ['Stop speaking', 'Explain it differently', 'Switch to another language', 'Get frustrated'], correct: 1, explanation: 'Paraphrase or describe the word.' }, { question: 'Speaking for 2-3 minutes is:', options: ['Impossible', 'Easy with practice and structure', 'Only for experts', 'Always boring'], correct: 1, explanation: 'Structure + practice = confidence.' }, { question: 'Best way to practice extended speaking:', options: ['Only think about it', 'Record yourself', 'Never try', 'Only write'], correct: 1, explanation: 'Recording helps you identify improvements.' }],
    [{ question: 'PREP stands for:', options: ['Point, Reason, Example, Point', 'Practice, Repeat, Enjoy, Practice', 'Prepare, Read, Edit, Present', 'Plan, Research, Execute, Publish'], correct: 0, explanation: 'PREP: Point, Reason, Example, Point.' }, { question: 'Impromptu speaking builds:', options: ['Anxiety', 'Confidence', 'Nothing', 'Problems'], correct: 1, explanation: 'It builds confidence and quick thinking.' }, { question: 'When you don\'t know what to say:', options: ['Say "I don\'t know"', 'Use PREP method to structure your thought', 'Walk away', 'Panic'], correct: 1, explanation: 'PREP gives you instant structure.' }, { question: '"That\'s an interesting question" is used to:', options: ['Buy time while thinking', 'Avoid the question', 'Change the topic', 'End the conversation'], correct: 0, explanation: 'It acknowledges the question while you organize thoughts.' }, { question: 'Best approach to random topics:', options: ['Refuse to speak', 'Connect it to personal experience', 'Just say yes or no', 'Memorize answers'], correct: 1, explanation: 'Personal experience makes any topic relatable.' }]
  ];
  return quizzes[i] || quizzes[0];
}

function getWeek8Explanation(i) {
  const explanations = [
    '<strong>Mixed Grammar Review:</strong>\n\nLet\'s review all grammar topics:\n\n1. Parts of Speech\n2. Sentence Structure (Simple, Compound, Complex)\n3. Articles (a, an, the)\n4. Pronouns (all types)\n5. Singular & Plural\n6. All 12 Tenses\n7. Questions & Negatives\n8. Sentence Patterns\n\nIdentify and fix common errors to strengthen your foundation.',
    '<strong>Sentence Correction:</strong>\n\nPractice finding and fixing errors:\n\n<strong>Types of errors:</strong>\n1. Subject-verb agreement\n2. Tense errors\n3. Article errors\n4. Pronoun errors\n5. Word order\n6. Preposition errors\n7. Spelling errors\n\nRead each sentence carefully and identify what\'s wrong.',
    '<strong>Role Play:</strong>\n\nRole play puts all your skills into practice.\n\n<strong>Common scenarios:</strong>\n1. Job interview\n2. Customer service\n3. Doctor\'s appointment\n4. Restaurant ordering\n5. Airport/Travel\n6. Shopping\n7. Neighbor conversation\n\nThe key is to stay in character and respond naturally.',
    '<strong>Mock Interview:</strong>\n\nPrepare for real interviews:\n\n<strong>Key areas:</strong>\n1. Self-introduction (2 minutes)\n2. Experience & skills\n3. Behavioral questions (STAR method)\n4. "Why this company?"\n5. Questions for the interviewer\n\n<strong>Tips:</strong>\n• Research the company\n• Prepare 3-5 key achievements\n• Practice out loud\n• Dress professionally\n• Follow up with a thank-you email',
    '<strong>Self Assessment:</strong>\n\nEvaluate your progress:\n\n<strong>Grammar:</strong> Can you use all 12 tenses correctly?\n<strong>Vocabulary:</strong> Have you been using new words daily?\n<strong>Speaking:</strong> Can you speak for 2-3 minutes without major errors?\n<strong>Writing:</strong> Are your sentences clear and well-structured?\n<strong>Listening:</strong> Do you understand English conversations?\n\nIdentify areas that need more practice.',
    '<strong>Final Review — Everything You\'ve Learned:</strong>\n\n<strong>Week 1:</strong> Grammar Basics\n<strong>Week 2:</strong> Tenses (all 12)\n<strong>Week 3:</strong> Advanced Grammar\n<strong>Week 4:</strong> Sentence Formation\n<strong>Week 5:</strong> Communication Skills\n<strong>Week 6:</strong> Professional English\n<strong>Week 7:</strong> Fluency Building\n\nYou have built a strong English foundation. Tomorrow is graduation day! 🎓'
  ];
  return explanations[i] || explanations[0];
}

function getWeek8Examples(i) {
  const all = [
    [{ text: 'She has been working here since 2019. Every morning, she arrives at 8 and will have completed 10 years by 2029.', note: 'Multiple tenses used correctly' }],
    [{ text: '❌ "She don\'t likes coffee." → ✅ "She doesn\'t like coffee."', note: 'Subject-verb agreement + auxiliary verb correction' }],
    [{ text: 'Customer: "I\'d like to return this item." Staff: "Of course. May I see your receipt?"', note: 'Natural role-play dialogue' }],
    [{ text: 'Interviewer: "Tell me about a time you overcame a challenge." You: "In my previous role, we faced a tight deadline (Situation)..."', note: 'STAR method in action' }],
    [{ text: 'After 8 weeks, assess: Can I introduce myself confidently? Can I hold a 5-minute conversation? Can I write professional emails?', note: 'Self-assessment questions' }],
    [{ text: 'From basic grammar to professional fluency — you\'ve covered it all in 8 weeks!', note: 'Complete journey summary' }]
  ];
  return all[i] || all[0];
}

function getWeek8Mistakes(i) {
  const all = [
    [{ wrong: 'I have went to Paris last year.', right: 'I went to Paris last year.', tip: 'Specific past time = Past Simple.' }],
    [{ wrong: 'He don\'t know nothing.', right: 'He doesn\'t know anything.', tip: 'Fix double negative + subject-verb agreement.' }],
    [{ wrong: 'Breaking character during role play.', right: 'Stay in character and respond naturally.', tip: 'Practice makes the scenarios feel real.' }],
    [{ wrong: 'Speaking too fast out of nervousness.', right: 'Speak clearly, pause, and make eye contact.', tip: 'Controlled pace shows confidence.' }],
    [{ wrong: 'Ignoring weak areas.', right: 'Identify and work on specific weaknesses.', tip: 'Growth comes from addressing challenges.' }],
    [{ wrong: 'Stopping practice after the course.', right: 'Make English a daily habit.', tip: 'Consistency is the key to lasting fluency.' }]
  ];
  return all[i] || all[0];
}

function getWeek8Tip(i) {
  const tips = [
    'Create a "grammar checklist" for your writing. Before submitting anything, check for tense, articles, pronouns, and agreement.',
    'When you find an error, don\'t just fix it — understand WHY it\'s wrong. This prevents future mistakes.',
    'Role play with a friend or in front of a mirror. The more you practice different scenarios, the more natural your English becomes.',
    'Record a mock interview and review it. Pay attention to your pace, clarity, grammar, and body language.',
    'Be honest in your self-assessment. Knowing your weaknesses is the first step to improving them.',
    'You\'ve built a strong foundation. Keep reading, writing, speaking, and listening in English every day!'
  ];
  return tips[i] || tips[0];
}

function getWeek8Quiz(i) {
  const quizzes = [
    [{ question: '"She __ English since she was 5."', options: ['studies', 'has studied', 'studied', 'study'], correct: 1, explanation: '"Since" + ongoing = Present Perfect.' }, { question: '"If I __ you, I would accept the offer."', options: ['am', 'was', 'were', 'be'], correct: 2, explanation: 'Second conditional uses "were" for all subjects.' }, { question: '"The news __ interesting today."', options: ['is', 'are', 'have', 'were'], correct: 0, explanation: '"News" is uncountable — singular verb.' }, { question: '"Neither Tom __ Jerry came."', options: ['or', 'and', 'nor', 'but'], correct: 2, explanation: 'Neither...nor is the correct pair.' }, { question: '"She is __ honest person."', options: ['a', 'an', 'the', 'no article'], correct: 1, explanation: '"Honest" starts with vowel sound — use "an".' }],
    [{ question: 'Fix: "He goed to school."', options: ['He goes to school.', 'He went to school.', 'He going to school.', 'He gone to school.'], correct: 1, explanation: 'Past of "go" = "went" (irregular).' }, { question: 'Fix: "She don\'t like coffee."', options: ['She not like coffee.', 'She doesn\'t like coffee.', 'She don\'t likes coffee.', 'She no like coffee.'], correct: 1, explanation: 'Third person singular: doesn\'t + base verb.' }, { question: 'Fix: "I am agree with you."', options: ['I am agreeing with you.', 'I agree with you.', 'I am agreed with you.', 'I be agree with you.'], correct: 1, explanation: '"Agree" is used without "am" in simple present.' }, { question: 'Fix: "Each students must submit."', options: ['Each student must submit.', 'Every students must submit.', 'Each of students must submit.', 'Each student must submits.'], correct: 0, explanation: '"Each" + singular noun.' }, { question: 'Fix: "I have been to Paris last year."', options: ['I went to Paris last year.', 'I have gone to Paris last year.', 'I have went to Paris last year.', 'I been to Paris last year.'], correct: 0, explanation: 'Specific past time = Past Simple.' }],
    [{ question: 'In a restaurant role play, order food with:', options: ['Give me food!', 'I\'d like the pasta, please.', 'Food now.', 'I want eat.'], correct: 1, explanation: '"I\'d like..." is polite ordering.' }, { question: 'At a doctor\'s office:', options: ['Fix me!', 'I\'ve been experiencing headaches.', 'Head hurt.', 'Bad. Help.'], correct: 1, explanation: 'Describe symptoms clearly.' }, { question: 'Customer complaint:', options: ['This is terrible!', 'I\'m not satisfied with this product because...', 'Worst ever!', 'Give money back!'], correct: 1, explanation: 'Explain the issue professionally.' }, { question: 'At an airport:', options: ['Where plane?', 'Could you tell me which gate is for flight BA246?', 'Plane go where?', 'Help airplane.'], correct: 1, explanation: 'Polite, complete question.' }, { question: 'Role play improves:', options: ['Nothing', 'Practical communication skills', 'Only writing', 'Only grammar'], correct: 1, explanation: 'Role play builds practical, real-world skills.' }],
    [{ question: '"Tell me about yourself" should be:', options: ['5 minutes long', '1-2 minutes, professional focus', 'Your whole life story', 'Just your name'], correct: 1, explanation: 'Brief, professional, and relevant.' }, { question: 'Best answer to "What\'s your weakness?":', options: ['I\'m perfect.', 'Everything.', 'I struggle with X, and I\'m working on it by...', 'I won\'t answer that.'], correct: 2, explanation: 'Show self-awareness and growth.' }, { question: '"Why should we hire you?"', options: ['Because I need a job.', 'Because my skills in X align with your needs, and I have a track record of...', 'I don\'t know.', 'Because I\'m the best.'], correct: 1, explanation: 'Connect your skills to their needs.' }, { question: 'At the end of an interview:', options: ['Just leave.', 'Ask thoughtful questions about the role and company.', 'Ask about salary first.', 'Say nothing.'], correct: 1, explanation: 'Asking questions shows genuine interest.' }, { question: 'After the interview:', options: ['Forget about it.', 'Send a thank-you email within 24 hours.', 'Call every day.', 'Post on social media.'], correct: 1, explanation: 'A thank-you email is professional follow-up.' }],
    [{ question: 'Self-assessment helps you:', options: ['Feel bad', 'Identify strengths and weaknesses', 'Avoid practice', 'Compare with others'], correct: 1, explanation: 'Knowing where you stand guides improvement.' }, { question: 'If grammar is your weakness:', options: ['Give up', 'Review grammar rules and practice daily', 'Ignore it', 'Only speak'], correct: 1, explanation: 'Target your weak areas with focused practice.' }, { question: 'A good fluency test:', options: ['Speed reading', 'Speaking for 2 minutes on a random topic', 'Memorizing a speech', 'Counting words'], correct: 1, explanation: 'Spontaneous speaking tests real fluency.' }, { question: 'Track progress by:', options: ['Guessing', 'Reviewing scores and comparing over time', 'Not checking', 'Asking others only'], correct: 1, explanation: 'Data-driven progress tracking works best.' }, { question: 'Best attitude for learning:', options: ['Perfection or nothing', 'Growth mindset — mistakes are learning opportunities', 'Never make mistakes', 'Only study, never practice'], correct: 1, explanation: 'A growth mindset accelerates learning.' }],
    [{ question: 'How many weeks was this course?', options: ['4', '6', '8', '10'], correct: 2, explanation: '8 weeks of comprehensive learning!' }, { question: 'What should you do after this course?', options: ['Stop learning', 'Continue daily practice', 'Delete everything', 'Start over'], correct: 1, explanation: 'Keep the momentum going!' }, { question: 'Most important skill for fluency:', options: ['Perfect grammar', 'Consistent practice and communication', 'Big vocabulary', 'Speed'], correct: 1, explanation: 'Practice and real communication build fluency.' }, { question: 'Best way to maintain English skills:', options: ['Read, write, speak, and listen daily', 'Only study grammar', 'Only watch movies', 'Only read books'], correct: 0, explanation: 'All four skills need regular practice.' }, { question: 'You are now ready to:', options: ['Give up', 'Communicate confidently in English!', 'Start from scratch', 'Only use simple sentences'], correct: 1, explanation: 'You have the skills for confident English communication!' }]
  ];
  return quizzes[i] || quizzes[0];
}
