// Exam tips & flashcards, distilled from the YouTube video
// "IELTS 2027 Complete 11 Hour Course" by IELTS Advantage
// https://youtu.be/xGtKdsVxV8A
//
// Sources:
//  1) YouTube: "IELTS 2027 Complete 11 Hour Course" by IELTS Advantage
//  2) PDF: "The Complete IELTS Preparation Guide" (237 slides)
// Sections: listening, reading, writing, speaking (+ vocabulary from the PDF guide).
// Each section has overview { notes, cards } and parts keyed by part number.
// Note/card fields: id, kind, ref, source ('video' | 'guide' | 'applied' | 'exam-essentials').
// Writing Task 1 is not covered in either source and is clearly marked as exam essentials.

export const VIDEO_TIPS_SOURCE = {
  channel: 'IELTS Advantage',
  title: 'IELTS 2027 Complete 11 Hour Course',
  url: 'https://youtu.be/xGtKdsVxV8A',
  videoId: 'xGtKdsVxV8A',
};

export const TIPS_SECTION_ORDER = ['listening', 'reading', 'writing', 'speaking', 'vocabulary'];

export const EXAM_TIPS = {
  "listening": {
    "label": "Listening",
    "overview": {
      "notes": [
        {
          "id": "l-o-n1",
          "title": "Four sections, rising difficulty",
          "text": "The test has 4 sections with 10 questions each, and the questions get harder as it goes. Expect the final questions to be the toughest - that is by design, not a sign you are failing.",
          "kind": "structure",
          "ref": "06:39:14 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-n2",
          "title": "Bank marks in Parts 1-2",
          "text": "Flip the panic: aim for 100% in Sections 1 and 2, close to 100% in Section 3, then do your best in Section 4. Fixating on a couple of brutal final questions sabotages the easy marks you could have banked.",
          "kind": "strategy",
          "ref": "06:39:45 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-n3",
          "title": "One play only - no repeats",
          "text": "Every recording is played once. Classroom habits - teachers replaying audio or speaking slowly and clearly - do not exist in the real test, so train with single-play audio from day one.",
          "kind": "trap",
          "ref": "06:40:58 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-n4",
          "title": "Use the review / transfer time",
          "text": "Paper IELTS gives 10 minutes at the end to transfer answers; this simulator gives a 2-minute review after the last recording (and after a part-practice recording). Use it to re-check spelling, plurals, word limits and blanks — not just to copy answers.",
          "kind": "timing",
          "ref": "06:41:45 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-n5",
          "title": "Listen actively, not passively",
          "text": "Movies and songs on autopilot are passive listening and will not lift your score. Active listening means doing something: noting new words, hunting synonyms and paraphrases, guessing meaning from context.",
          "kind": "mindset",
          "ref": "06:44:49 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-n6",
          "title": "Spelling error = wrong answer",
          "text": "A correct answer spelled incorrectly scores zero - the video's words: 'I don't make the rules'. In practice, mark it wrong and separate spelling errors from listening errors so you fix the right problem.",
          "kind": "trap",
          "ref": "06:46:42 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-n7",
          "title": "Read the instructions every time",
          "text": "Even meticulous students lose marks by skipping instructions - e.g. writing 'economy' when asked to choose A, B or C. Treat instruction errors as an easy, almost immediate score boost.",
          "kind": "checklist",
          "ref": "06:47:56 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-n8",
          "title": "It is also a vocabulary test",
          "text": "The listening test is as much a vocabulary test as a listening test. If unknown words or unrecognised synonyms trip you up, the fix may be vocabulary, not listening technique.",
          "kind": "language",
          "ref": "06:49:25 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-n9",
          "title": "Predict before you hear",
          "text": "Much of the test asks you to predict what is coming from the question alone. Practise predicting the next idea while watching TED talks, YouTube clips or movies - and on every practice test.",
          "kind": "strategy",
          "ref": "06:51:53 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-n10",
          "title": "Guess, then keep moving",
          "text": "Never let one question sink the rest of the test. If unsure, tick your best option or guess and move on - the recording will not stop, and one mark is small next to the whole paper.",
          "kind": "timing",
          "ref": "07:03:27 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "g-l-o-n1",
          "title": "Five things at once",
          "text": "Listening forces you to read questions, listen for detail, write answers, think ahead and manage time simultaneously. Successful students train each of these deliberately.",
          "kind": "structure",
          "ref": "Guide · Slide 5",
          "source": "guide"
        },
        {
          "id": "g-l-o-n2",
          "title": "Bank Sections 1–3 first",
          "text": "Aim for 100% in Sections 1, 2 and 3. Section 4’s hardest questions are designed to separate Band 8s from Band 9s — secure the easier marks before chasing them.",
          "kind": "strategy",
          "ref": "Guide · Slide 6",
          "source": "guide"
        },
        {
          "id": "g-l-o-n3",
          "title": "Three game changers",
          "text": "1) Listen actively, not passively. 2) Use a different strategy for each question type. 3) Listen only once in practice — train hard so exam day feels easy.",
          "kind": "strategy",
          "ref": "Guide · Slide 7",
          "source": "guide"
        },
        {
          "id": "g-l-o-n4",
          "title": "Active listening = a task",
          "text": "Don’t just “understand the general idea”. Predict answers, hunt keywords and synonyms, take notes and write answers while listening — with a specific goal.",
          "kind": "mindset",
          "ref": "Guide · Slide 8",
          "source": "guide"
        },
        {
          "id": "g-l-o-n5",
          "title": "Do every question type differently",
          "text": "There are 10+ Listening question types (multiple choice, form completion, maps, matching, sentence/table/summary completion…). Using one approach for all of them fails.",
          "kind": "strategy",
          "ref": "Guide · Slide 10",
          "source": "guide"
        },
        {
          "id": "g-l-o-n6",
          "title": "Practise under exam conditions",
          "text": "Official materials only, no notes, no internet, no breaks, listen once, complete all 40 questions, mark spelling strictly, then analyse every mistake.",
          "kind": "checklist",
          "ref": "Guide · Slide 23",
          "source": "guide"
        },
        {
          "id": "g-l-o-n7",
          "title": "Analyse every mistake",
          "text": "Classify each error: spelling? vocabulary/synonym? misread instructions or word limit? lost focus? What pattern repeats? Then target that pattern in practice.",
          "kind": "checklist",
          "ref": "Guide · Slide 24",
          "source": "guide"
        },
        {
          "id": "g-l-o-n8",
          "title": "Predict in the gap",
          "text": "Use the 30–45 seconds before each recording to predict grammar (noun/verb/adjective), subject (name, number, date, price) and function (label, instruction, list) for every gap.",
          "kind": "strategy",
          "ref": "Guide · Slide 49",
          "source": "guide"
        },
        {
          "id": "g-l-o-n9",
          "title": "Fill the answer sheet like a pro",
          "text": "Read instructions and examples, check grammar and spelling, cross out with one line and rewrite, transfer methodically, and leave no blanks — always guess.",
          "kind": "checklist",
          "ref": "Guide · Slide 64",
          "source": "guide"
        }
      ],
      "cards": [
        {
          "id": "l-o-c1",
          "front": "What is the format of the IELTS Listening test?",
          "back": "Four sections (Parts), 10 questions each = 40 questions. Questions get harder as the test progresses. The recording lasts about 30 minutes and is played only once; on the paper-based test you then have 10 minutes to transfer answers to the answer sheet.",
          "kind": "structure",
          "ref": "06:39:14 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-c2",
          "front": "What does each listening section sound like?",
          "back": "Section 1: a conversation between two people in a social or everyday context. Section 2: one person speaking in a social or everyday context. Section 3: a conversation between two or more people in an education context. Section 4: a lecture, normally on an academic subject.",
          "kind": "structure",
          "ref": "06:41:48 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-c3",
          "front": "Why is 30 minutes of listening a bigger challenge than it sounds?",
          "back": "Complete, focused concentration in a foreign language for 30 minutes is a long time. Most learners have never done it - songs, movies and podcasts on autopilot do not count. Build attention stamina deliberately before test day.",
          "kind": "mindset",
          "ref": "06:40:19 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-c4",
          "front": "What is the difference between passive and active listening for IELTS?",
          "back": "Passive: watching movies, songs or YouTube with no task - little transfer to test scores. Active: doing something while listening - noting new vocabulary, focusing on synonyms and paraphrasing, guessing word meaning from context. The test requires you to do specific things while listening.",
          "kind": "mindset",
          "ref": "06:44:49 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-c5",
          "front": "What is connected speech, and how does 'micro-listening' fix it?",
          "back": "Native speakers link words together rather than speaking robotically ('do you want to go to the cinema' blurring into one stream). Micro-listening: replay one sentence several times, transcribe it, identify how the words link, then mimic it - improving both listening and pronunciation.",
          "kind": "language",
          "ref": "06:53:54 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-c6",
          "front": "What is signposting, and why is it essential (especially for maps)?",
          "back": "Speakers signal direction and structure through signposting language plus intonation and sentence stress. 'Following on from there' means one part of a talk has ended and another is starting. It shows where the talk is going - vital for labelling maps and following tours.",
          "kind": "language",
          "ref": "06:55:11 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-c7",
          "front": "How should you approach the different IELTS Listening question types?",
          "back": "Do not treat all questions the same way. Each type tests a different set of skills and needs its own strategy. Learn one strategy per type, practise it, then apply it on test day - and target the question types you get wrong, not the ones you always get right.",
          "kind": "strategy",
          "ref": "06:56:33 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-c8",
          "front": "Why must you practise reading and listening at the same time?",
          "back": "The test asks you to read the questions while listening to the audio. If you cannot do both together you will struggle, and test day is too late to learn. Practise on practice tests, start slow and build up.",
          "kind": "strategy",
          "ref": "07:04:22 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-c9",
          "front": "Why is making practice too easy dangerous?",
          "back": "Replaying audio until you get it, or choosing easy tasks, inflates practice scores and hides weaknesses. 'Do the hard training before the war': if every practice is easier than the real test, the real test will expose you.",
          "kind": "mindset",
          "ref": "06:51:35 · IELTS Listening Introduction",
          "source": "video"
        },
        {
          "id": "l-o-c10",
          "front": "Does practice make perfect? What are the core practice principles?",
          "back": "No: practice repeated with bad habits makes you worse. Improvement comes after practice (like muscles growing after the gym, not during). The real purpose of a practice test is to establish weaknesses, then turn them into strengths - and tackle your biggest weakness first.",
          "kind": "mindset",
          "ref": "05:13:10 · Practice Principles",
          "source": "video"
        },
        {
          "id": "l-o-c11",
          "front": "What is the difference between slow practice and fast practice?",
          "back": "Slow: when learning a new strategy, work untimed and deliberately - even 20-45 minutes on a handful of questions - then speed up bit by bit. Fast: once the strategy is learned, practise under strict exam conditions to diagnose your weaknesses.",
          "kind": "strategy",
          "ref": "05:14:07 · Practice Principles",
          "source": "video"
        },
        {
          "id": "l-o-c12",
          "front": "What makes practice honest, and when are you ready to book?",
          "back": "Use unseen, real questions (official IELTS sites, Cambridge books - most free tests online are fake). Quiet room, exact timing, honest marking (a misspelling is wrong); record your band score. Ready rule: half a band above target three times in a row.",
          "kind": "checklist",
          "ref": "05:15:23 · Practice Principles",
          "source": "video"
        },
        {
          "id": "g-l-o-c1",
          "front": "What does the Complete A-to-Z Listening guide say the test format is?",
          "back": "Four sections × 10 questions = 40, about 30 minutes, recordings played once only, questions get progressively harder, 10+ question types and perfect spelling required; 10 minutes at the end to transfer answers on the paper test.",
          "kind": "structure",
          "ref": "Guide · Slide 28",
          "source": "guide"
        },
        {
          "id": "g-l-o-c2",
          "front": "What five things must you do at the same time in IELTS Listening?",
          "back": "Read questions quickly and understand what is asked, listen carefully for every word and nuance, write answers accurately with perfect spelling, think and predict synonyms, and keep pace without getting stuck on hard questions.",
          "kind": "structure",
          "ref": "Guide · Slide 5",
          "source": "guide"
        },
        {
          "id": "g-l-o-c3",
          "front": "What are the three “game changers” of successful Listening students?",
          "back": "1) Listen actively, not passively; 2) use a different strategy for each question type; 3) listen only once in practice. “Train hard, fight easy.”",
          "kind": "strategy",
          "ref": "Guide · Slide 7",
          "source": "guide"
        },
        {
          "id": "g-l-o-c4",
          "front": "How should you practise Listening according to the guide?",
          "back": "With official materials only, under full exam conditions: no notes, no internet, no breaks, listen once, all 40 questions, strict spelling/format marking, then analyse every mistake and build endurance with full tests.",
          "kind": "checklist",
          "ref": "Guide · Slide 22",
          "source": "guide"
        },
        {
          "id": "g-l-o-c5",
          "front": "What are the five categories to check when analysing a Listening mistake?",
          "back": "Was it spelling (make a personal spelling list)? Vocabulary/synonyms (build a synonym database)? Misread instructions/word limits? Lost focus (build stamina)? What recurring pattern do you see — then fix it.",
          "kind": "checklist",
          "ref": "Guide · Slide 24",
          "source": "guide"
        },
        {
          "id": "g-l-o-c6",
          "front": "What three things should you predict for each Listening gap?",
          "back": "Grammar (noun, verb, adjective, adverb), subject (phone number, address, date, business name) and function (list, question, label, instruction). This focuses your attention on exactly what you will hear.",
          "kind": "strategy",
          "ref": "Guide · Slide 49",
          "source": "guide"
        },
        {
          "id": "g-l-o-c7",
          "front": "What do “NO MORE THAN TWO WORDS” and “NO MORE THAN ONE WORD AND/OR A NUMBER” allow?",
          "back": "Two words means one or two words, no more. One word and/or a number means one word, one number, or one word plus one number — anything longer scores zero.",
          "kind": "trap",
          "ref": "Guide · Slide 52",
          "source": "guide"
        },
        {
          "id": "g-l-o-c8",
          "front": "Which official/trusted sources does the guide recommend for Listening practice?",
          "back": "Official IELTS.org, British Council, IDP Education and Cambridge English books (Cambridge IELTS past papers) — not fake YouTube tests that are too easy or the wrong format.",
          "kind": "checklist",
          "ref": "Guide · Slide 21",
          "source": "guide"
        }
      ]
    },
    "parts": {
      "1": {
        "label": "Part 1",
        "tagline": "Everyday conversation - bank every easy mark.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "l-p1-n1",
            "title": "Two speakers, everyday business",
            "text": "Part 1 is a conversation between two people in a social or everyday context - a booking, enquiry or transaction. Expect practical details: names, dates, prices, addresses and phone numbers.",
            "kind": "structure",
            "ref": "06:41:48 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p1-n2",
            "title": "Part 1 is your mark bank",
            "text": "It is the easiest section, so aim for 10/10. Full marks on Sections 1 and 2 buy you room to lose a few of the hardest questions in Sections 3 and 4.",
            "kind": "mindset",
            "ref": "06:39:45 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p1-n3",
            "title": "Obey the word limit exactly",
            "text": "If the task says NO MORE THAN ONE WORD AND/OR A NUMBER, treat it as a hard limit. 'A', 'the' and extra adjectives all count, and an answer over the limit scores zero even if it is correct.",
            "kind": "checklist",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-n4",
            "title": "Predict each gap's answer type",
            "text": "Before the audio, label every gap: name, number, date, price, job, address. Part 1 follows the form in order, so the heading and word class around a gap tell you what to listen for.",
            "kind": "strategy",
            "ref": "06:51:53 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p1-n5",
            "title": "Wait for the self-correction",
            "text": "Part 1 speakers change their minds: 'Actually, make that...' or 'No, the 15th is a Sunday - the 16th.' The corrected detail is the answer; the first figure you hear is often bait.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-n6",
            "title": "Hear the difference: -teen vs -ty",
            "text": "Stress separates 13 from 30 and 14 from 40: fifTEEN vs FIFty. Also expect 'double 7', 'oh' for zero in phone numbers, and prices in pounds, dollars or euros.",
            "kind": "language",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-n7",
            "title": "Names are spelled out loud",
            "text": "When the gap needs a name, the speaker usually spells it and may correct a letter ('with an E, not an A'). Write only the final spelling and capitalise proper names.",
            "kind": "language",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-n8",
            "title": "Miss one? Lock onto the next",
            "text": "Answers come in order and the audio never pauses. If a gap slips by, leave it, guess, and find the next one immediately - a blank costs one mark, but stalling can cost three.",
            "kind": "timing",
            "ref": "07:00:13 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p1-n9",
            "title": "Audit spelling in review time",
            "text": "On the paper test, use the 10-minute transfer to re-check Part 1 spelling, singular/plural, word limit and blanks. This simulator locks each part when its recording ends, so decide spelling as you listen and note doubts on scratch paper.",
            "kind": "checklist",
            "ref": "06:41:45 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "g-l-p1-n1",
            "title": "Forms & notes live in Section 1",
            "text": "Expect 1–2 word factual answers: phone numbers, dates, times, names and addresses. These look easy — and that is exactly where many students throw away marks.",
            "kind": "structure",
            "ref": "Guide · Slide 47",
            "source": "guide"
          },
          {
            "id": "g-l-p1-n2",
            "title": "Expect corrections and extra facts",
            "text": "Speakers give several pieces of information but only one is correct. A common trick is giving a detail and correcting it later (“Actually, make it…”).",
            "kind": "trap",
            "ref": "Guide · Slide 47",
            "source": "guide"
          },
          {
            "id": "g-l-p1-n3",
            "title": "Numbers 13/30, 14/40…",
            "text": "IELTS loves the -teen/-ty pairs: 13/30, 14/40, 15/50, 16/60, 17/70, 18/80, 19/90. Practise hearing and saying them in different accents.",
            "kind": "language",
            "ref": "Guide · Slide 53",
            "source": "guide"
          },
          {
            "id": "g-l-p1-n4",
            "title": "Letters that sound alike",
            "text": "B, D, E, T, G, P and C can sound very similar — and IELTS uses difficult letters on purpose. Unfamiliar names/addresses are usually spelled out; know every letter sound.",
            "kind": "language",
            "ref": "Guide · Slide 54",
            "source": "guide"
          },
          {
            "id": "g-l-p1-n5",
            "title": "Addresses: number → street → town",
            "text": "IELTS normally uses UK/Australian addresses: house/flat number, street name, town/city, then postcode (letters + numbers, e.g. BS1 5TW). Write both letters and digits.",
            "kind": "language",
            "ref": "Guide · Slide 55",
            "source": "guide"
          },
          {
            "id": "g-l-p1-n6",
            "title": "Dates: spelling + capital letters",
            "text": "Know tricky spellings like Wednesday and February. Capital letters matter; note synonyms like weekend = Saturday/Sunday and fortnight = two weeks. Check the word limit.",
            "kind": "language",
            "ref": "Guide · Slide 56",
            "source": "guide"
          },
          {
            "id": "g-l-p1-n7",
            "title": "Predict = grammar + subject",
            "text": "Before the audio, say what each gap needs: “Room no. ___” = number; “Check-out time ___” = time. Then your brain listens only for that type of information.",
            "kind": "strategy",
            "ref": "Guide · Slide 49",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "l-p1-c1",
            "front": "What is IELTS Listening Part 1 like?",
            "back": "A conversation between two people in a social or everyday context - e.g. booking, joining, hiring or enquiring. Ten questions, most often form, notes, table or sentence completion (multiple choice or matching can also appear).",
            "kind": "structure",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-c2",
            "front": "What does 'NO MORE THAN TWO WORDS AND/OR A NUMBER' allow?",
            "back": "Up to two words; or a number; or up to two words plus a number. Never add an extra word or synonym to 'improve' the answer - anything over the limit scores zero even if the meaning is correct.",
            "kind": "checklist",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-c3",
            "front": "Why is the first number you hear often wrong in Part 1?",
            "back": "Part 1 speakers think aloud and correct themselves ('We said the 12th - no, that's a Tuesday, so the 13th'). The most recent, corrected version is the answer; treat earlier mentions as distractors.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-c4",
            "front": "How do you tell 15 from 50 in the audio?",
            "back": "By syllable stress: fifTEEN (stress on the second syllable, long 'een' sound) vs FIFty (stress on the first). Apply the same test to 13/30, 14/40, 16/60, 17/70, 18/80 and 19/90.",
            "kind": "language",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-c5",
            "front": "How should dates be written as answers?",
            "back": "Write the day and month in the format the form already uses (e.g. 3 March, 3rd March or March 3). Month names take a capital letter, and 'the third of March' becomes 3 March.",
            "kind": "language",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-c6",
            "front": "How do speakers say phone numbers and zeros?",
            "back": "Zeros are 'oh', 'zero' or 'nought'; repeated digits come as 'double 7' or 'triple 3'. Numbers are usually grouped in pairs or triples - write every digit, as one answer.",
            "kind": "language",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-c7",
            "front": "What do you write when a name is requested?",
            "back": "Exactly what is spelled, with a capital letter: 'K-A-T-H-R-Y-N, with a Y, not an I' gives KATHRYN (or Kathryn). A misspelled name is a wrong answer, and capitals are safer than all-lowercase.",
            "kind": "language",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-c8",
            "front": "How should you use preview time in Part 1?",
            "back": "Read each gap's heading and sentence, then predict: is the answer a job, a price, a time, a date or a surname? Predicting word class and topic primes you to catch it - and Part 1 gaps run in order down the form.",
            "kind": "strategy",
            "ref": "06:51:53 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p1-c9",
            "front": "How do you avoid losing a chain of answers after one miss?",
            "back": "Keep your finger on the next gap and let the missed one go; answers come in sequence, so the next one arrives quickly. On paper you can guess the missed gap in the 10-minute transfer; this simulator locks Part 1 when its recording ends, so enter your best guess immediately and move on.",
            "kind": "timing",
            "ref": "07:00:13 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p1-c10",
            "front": "What causes most lost marks on Part 1 for strong candidates?",
            "back": "Relaxing too early: spelling slips, ignoring the word limit, writing the first (uncorrected) number, and wrong singular/plural. Part 1 is easy marks - but only if the basics are checked.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-c11",
            "front": "Why does 'number of guests' make the plural matter?",
            "back": "If the gap demands a plural (e.g. 'number of guests: ___'), write the plural form ('2 guests' / 'two guests'). A missing or extra -s, or wrong verb agreement around the gap, makes the answer wrong.",
            "kind": "language",
            "ref": "IELTS Listening · Part 1",
            "source": "exam-essentials"
          },
          {
            "id": "l-p1-c12",
            "front": "What should a final Part 1 answer check cover?",
            "back": "Spelling letter by letter, singular or plural, word limit respected, no gap left empty, and each answer beside the correct question number.",
            "kind": "checklist",
            "ref": "06:41:45 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "g-l-p1-c1",
            "front": "Where do form/note completion questions usually appear, and what kind of answers do they need?",
            "back": "Section 1. Answers are normally one or two words of factual information — phone numbers, dates, times, names and addresses — and speakers often give extra details or correct themselves.",
            "kind": "structure",
            "ref": "Guide · Slide 47",
            "source": "guide"
          },
          {
            "id": "g-l-p1-c2",
            "front": "How do Part 1 speakers try to trick you?",
            "back": "They mention several pieces of information when only one is correct, or give one detail and later correct it. Listen for the final corrected information and watch for synonyms.",
            "kind": "trap",
            "ref": "Guide · Slide 47",
            "source": "guide"
          },
          {
            "id": "g-l-p1-c3",
            "front": "Which number pairs does the guide say IELTS loves to test?",
            "back": "13/30, 14/40, 15/50, 16/60, 17/70, 18/80 and 19/90 — the -teen/-ty endings are hard to distinguish and IELTS deliberately uses them.",
            "kind": "language",
            "ref": "Guide · Slide 53",
            "source": "guide"
          },
          {
            "id": "g-l-p1-c4",
            "front": "Which letters are easily confused in Listening?",
            "back": "B, D, E, T, G, P and C share a similar final sound and are used to trick candidates. Unfamiliar surnames and addresses are normally spelled out; learn all letter sounds.",
            "kind": "language",
            "ref": "Guide · Slide 54",
            "source": "guide"
          },
          {
            "id": "g-l-p1-c5",
            "front": "What is the usual IELTS address format?",
            "back": "House/flat number → street name → town/city → postcode. UK/Australian addresses are typical; postcodes have letters and numbers (e.g. BS1 5TW) and you must write both.",
            "kind": "language",
            "ref": "Guide · Slide 55",
            "source": "guide"
          },
          {
            "id": "g-l-p1-c6",
            "front": "What should you watch in dates?",
            "back": "Spelling and capitals for days/months (Wednesday, February), synonyms like weekend (= Saturday and Sunday) or fortnight (= two weeks), and the word limit. “The eleventh of September 2002” = 11 September 2002.",
            "kind": "language",
            "ref": "Guide · Slide 56",
            "source": "guide"
          },
          {
            "id": "g-l-p1-c7",
            "front": "How should you use the silence before Part 1 starts?",
            "back": "Predict each gap’s grammar, subject and function: room number → number, check-out time → time. Then focus only on those items while listening.",
            "kind": "strategy",
            "ref": "Guide · Slide 49",
            "source": "guide"
          }
        ]
      },
      "2": {
        "label": "Part 2",
        "tagline": "One voice, one route - navigate maps and monologues.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "l-p2-n1",
            "title": "One voice, no second speaker",
            "text": "Part 2 is a single speaker in a social or everyday context - a guide, organiser or announcer. With no dialogue to lean on, signposting and sustained attention carry your score.",
            "kind": "structure",
            "ref": "06:41:55 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p2-n2",
            "title": "Orient the map before audio",
            "text": "Before a map task: find the entrance, 'you are here', north arrow and fixed landmarks. Then follow the speaker's route with your finger, writing the question number at each location as it is mentioned.",
            "kind": "strategy",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-n3",
            "title": "Master map and direction language",
            "text": "Know: opposite, adjacent to, next to, at the end of, just past, on the corner of, set back from, between, and 'on your left/right'. 'Just before' and 'just after' do most of the pinpointing.",
            "kind": "language",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-n4",
            "title": "Signposts move the talk forward",
            "text": "Tours and announcements are packed with signposting, intonation and sentence stress. 'Following on from there' closes one part and starts the next - when you hear it, jump to the next question.",
            "kind": "language",
            "ref": "06:55:11 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p2-n5",
            "title": "'Used to' versus 'now' traps",
            "text": "Part 2 loves changed plans: 'The tour used to start at the cafe, but we now meet at the gift shop.' Only the current, final plan is correct - earlier arrangements are distractors.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-n6",
            "title": "Never wait for the option word",
            "text": "Options are paraphrased, not repeated. Before the audio, link each option to likely synonyms ('premium' -> VIP, first class, most expensive) so you recognise the idea, not the label.",
            "kind": "language",
            "ref": "07:03:39 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p2-n7",
            "title": "Move to the next question early",
            "text": "Each set of options needs thinking time: spot how the choices differ before the audio reaches them. Move to the next set as soon as it starts - being late to one question snowballs through the section.",
            "kind": "timing",
            "ref": "06:59:58 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p2-n8",
            "title": "Cross off and tick live",
            "text": "In matching and multiple choice, decide live: cross out options ruled out, tick the one still in play. Don’t agonise — commit to your best option before the audio moves on to the next question.",
            "kind": "strategy",
            "ref": "07:08:57 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p2-n9",
            "title": "One lost answer? Lose no more",
            "text": "Part 2 has no dialogue or pause to help you catch up. If unsure, tick your best option or leave it and keep pace with the speaker - the answer order never waits for you.",
            "kind": "timing",
            "ref": "07:02:29 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "g-l-p2-n1",
            "title": "Maps are most likely in Section 2",
            "text": "Section 2 is one person speaking in a social/everyday context (e.g. showing visitors around a university or hotel). Map/plan labelling is most likely here — though it can appear anywhere.",
            "kind": "structure",
            "ref": "Guide · Slide 41",
            "source": "guide"
          },
          {
            "id": "g-l-p2-n2",
            "title": "Learn the direction language",
            "text": "at the top/bottom, left/right, north/south/east/west, slightly west of, in the middle/centre, opposite/in front of, clockwise/anticlockwise, just past, before you get to, adjoining, enter via, runs alongside.",
            "kind": "language",
            "ref": "Guide · Slide 42",
            "source": "guide"
          },
          {
            "id": "g-l-p2-n3",
            "title": "Map strategy before listening",
            "text": "Understand the map, analyse spatial relationships, find the start point, identify landmarks and predict the answer type (place, room, street, building).",
            "kind": "strategy",
            "ref": "Guide · Slide 43",
            "source": "guide"
          },
          {
            "id": "g-l-p2-n4",
            "title": "Listen to the intro + visualise",
            "text": "The introduction gives context. Visualise the space as the speaker talks, note possible answers and watch for distractors (“this was the library but we decided to move it…”). Follow signposts like “The next room we are about to see…”.",
            "kind": "trap",
            "ref": "Guide · Slide 44",
            "source": "guide"
          },
          {
            "id": "g-l-p2-n5",
            "title": "Don’t pick the first option you hear",
            "text": "In multiple choice all options are often mentioned; the answer is usually a synonym or paraphrase. Listen to the whole section and watch for “but” / “however” — they often qualify or change what was said.",
            "kind": "trap",
            "ref": "Guide · Slide 33",
            "source": "guide"
          },
          {
            "id": "g-l-p2-n6",
            "title": "Matching follows the recording order",
            "text": "The list is in the same order as you hear it and may be paraphrased. Predict matches and how options might be reworded, then eliminate options that cannot be correct as you go.",
            "kind": "strategy",
            "ref": "Guide · Slide 39",
            "source": "guide"
          },
          {
            "id": "g-l-p2-n7",
            "title": "Use breaks to preview the next questions",
            "text": "Don’t check previous answers during a break. Use every pause to read the next multiple-choice/matching questions and underline differentiating keywords.",
            "kind": "timing",
            "ref": "Guide · Slide 33",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "l-p2-c1",
            "front": "What is IELTS Listening Part 2 like?",
            "back": "A monologue: one person speaking in a social or everyday context - e.g. a guided tour, local announcement, event briefing or staff talk. Ten questions, typically map/plan/diagram labelling, matching, multiple choice or notes completion.",
            "kind": "structure",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-c2",
            "front": "How do you orient yourself on a map labelling task?",
            "back": "Locate the entrance and 'you are here' marker, the north arrow, and fixed reference points before the speaker starts. Then trace the route with your finger - map tasks usually begin at the entrance and follow a path.",
            "kind": "strategy",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-c3",
            "front": "What do 'just past', 'set back from' and 'opposite' mean?",
            "back": "'Just past' = a little beyond a landmark (just past the cafe). 'Set back from' = a short distance away from the road, often behind a front garden. 'Opposite' = facing across the road, room or corridor.",
            "kind": "language",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-c4",
            "front": "What does 'adjacent to' mean, and which phrases work the same way?",
            "back": "Adjacent to = next to, beside, alongside. Related map phrases: on the corner of, at the end of, between A and B, across from, behind, in front of.",
            "kind": "language",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-c5",
            "front": "What does the signpost 'Following on from there...' signal?",
            "back": "That one part of the talk has ended and a new part is beginning. Signposting, intonation and sentence stress flag these moves, so listen for them to know the next question is coming.",
            "kind": "language",
            "ref": "06:55:56 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p2-c6",
            "front": "Why is the first place or option mentioned a risk in Part 2?",
            "back": "Speakers often rephrase, then correct or reject: 'We used to meet in the cafe - actually, it's the library now.' The final, endorsed version is the answer.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-c7",
            "front": "Which phrases signal a Part 2 distractor?",
            "back": "'Used to...', 'no longer', 'instead', 'rather than', 'we've moved...', 'it was going to be X, but...', 'the old...'. Each introduces a decoy option or a changed plan.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-c8",
            "front": "How should matching answers be handled in Part 2?",
            "back": "Expect the options in the box to be paraphrased and each used at most once (unless the instructions say a letter may be used more than once). Cross out an option the moment the speaker rules it out, and mark the best remaining one.",
            "kind": "strategy",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-c9",
            "front": "How do you 'tick' an answer in multiple choice?",
            "back": "Mark a tick beside the option that sounds right as you listen, without finalising it yet. If torn between two, keep both in mind, then commit before the audio moves on. On paper you can finalise in the 10-minute transfer; this simulator locks each part when its recording ends.",
            "kind": "strategy",
            "ref": "07:09:01 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p2-c10",
            "front": "How do you mark map answers efficiently?",
            "back": "Write just the question number or letter at the location the speaker identifies. Ignore side remarks about other landmarks - they are set-dressing or distractors - and never stop tracking your own next question.",
            "kind": "checklist",
            "ref": "IELTS Listening · Part 2",
            "source": "exam-essentials"
          },
          {
            "id": "l-p2-c11",
            "front": "What should you do in the seconds after Part 2 ends?",
            "back": "Don't linger. Turn straight to the Part 3 questions and start reading them - the gaps between recordings are your only preview time for new speakers and options.",
            "kind": "timing",
            "ref": "06:59:58 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "g-l-p2-c1",
            "front": "What listening skills do map/plan questions test, and what problems do students have?",
            "back": "Following a description or directions, understanding the map and writing notes at once. Common problems: unfamiliar direction vocabulary, too much information at once, spelling and weak spatial visualisation.",
            "kind": "trap",
            "ref": "Guide · Slide 41",
            "source": "guide"
          },
          {
            "id": "g-l-p2-c2",
            "front": "What should you ask yourself before a map recording starts?",
            "back": "Where is the starting point? What is to the speaker’s left/right, front/behind? Where are the major landmarks? What type of word is each answer (place, room, street, building)?",
            "kind": "strategy",
            "ref": "Guide · Slide 43",
            "source": "guide"
          },
          {
            "id": "g-l-p2-c3",
            "front": "How do distractors appear in map questions?",
            "back": "A feature is mentioned as being somewhere, then moved or changed: “this was the library but we decided to move it down to the end of the corridor”. Note possible answers but keep listening.",
            "kind": "trap",
            "ref": "Guide · Slide 44",
            "source": "guide"
          },
          {
            "id": "g-l-p2-c4",
            "front": "Name five map/direction phrases from the guide.",
            "back": "Any five of: at the top/bottom, on the left/right, to the north/west, slightly west of, in the middle/centre, opposite, in front of, clockwise, just past, before you get to, adjoining, enter via, runs alongside.",
            "kind": "language",
            "ref": "Guide · Slide 42",
            "source": "guide"
          },
          {
            "id": "g-l-p2-c5",
            "front": "What are the steps for matching questions in Listening?",
            "back": "1) Read instructions/word limit. 2) Understand the options and questions. 3) Predict possible matches. 4) Predict paraphrases. 5) Listen and match in order. 6) Eliminate options that cannot be correct.",
            "kind": "strategy",
            "ref": "Guide · Slide 40",
            "source": "guide"
          },
          {
            "id": "g-l-p2-c6",
            "front": "What does the guide say to do during breaks between sections?",
            "back": "Do not check your previous answers. Read the next multiple-choice questions, underline keywords and work out how the options differ.",
            "kind": "timing",
            "ref": "Guide · Slide 33",
            "source": "guide"
          },
          {
            "id": "g-l-p2-c7",
            "front": "How can “but” or “however” be a warning in Listening?",
            "back": "It often signals that the speaker is going to qualify or alter a previous statement — so the first thing you hear may not be the final answer.",
            "kind": "trap",
            "ref": "Guide · Slide 33",
            "source": "guide"
          }
        ]
      },
      "3": {
        "label": "Part 3",
        "tagline": "Two or more voices - match speaker to view.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "l-p3-n1",
            "title": "Education talk, two-plus voices",
            "text": "Part 3 is a conversation between two or more people in an education context - typically students, or a student and a tutor, discussing an assignment, project or presentation.",
            "kind": "structure",
            "ref": "06:42:01 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p3-n2",
            "title": "Track who says what",
            "text": "Underline the speaker named in each question ('What does Anna think...?'). The other voice will often state the opposite view - attributing it to the wrong speaker is the classic Part 3 error.",
            "kind": "strategy",
            "ref": "IELTS Listening · Part 3",
            "source": "exam-essentials"
          },
          {
            "id": "l-p3-n3",
            "title": "Agree first, disagree after 'but'",
            "text": "Speakers often sound agreeable, then pivot: 'That's a fair point, but...' or 'I'm not so sure.' The opinion that survives the pivot is the one to answer with.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 3",
            "source": "exam-essentials"
          },
          {
            "id": "l-p3-n4",
            "title": "Expect every option paraphrased",
            "text": "Options are rarely said word-for-word. 'Premium' might surface as VIP, first class or the most expensive - hunt synonyms and paraphrases, not the printed word.",
            "kind": "language",
            "ref": "07:03:39 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p3-n5",
            "title": "Match speaker to attitude",
            "text": "Matching tasks often test stance: enthusiastic, sceptical, relieved, disappointed. Listen to tone, stress and hedges ('sort of', 'I suppose') as much as topic words.",
            "kind": "language",
            "ref": "IELTS Listening · Part 3",
            "source": "exam-essentials"
          },
          {
            "id": "l-p3-n6",
            "title": "Profile the speakers in preview",
            "text": "Use preview time to work out roles: tutor asks, students report; one student proposes, the other challenges. Knowing whose view each question asks for tells you whose turn to listen for.",
            "kind": "strategy",
            "ref": "06:59:58 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p3-n7",
            "title": "Don't chase broken sentences",
            "text": "Part 3 is full of interruptions, false starts and overlap. Don't try to finish a cut-off sentence - wait for the speaker who owns the answer to complete their point.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 3",
            "source": "exam-essentials"
          },
          {
            "id": "l-p3-n8",
            "title": "Multi-speaker listening is trainable",
            "text": "If Part 3 is your weak spot, the missing skill may be listening to several people at once. Train with panel podcasts or group discussions, then check what each speaker actually thought.",
            "kind": "mindset",
            "ref": "05:20:43 · Common Reading and Listening Mistakes",
            "source": "video"
          },
          {
            "id": "l-p3-n9",
            "title": "Tick, guess, move on",
            "text": "Part 3 moves fast and the options blur. Tick your best option, move on, and never spend the next question replaying the last one - the recording never rewinds for you.",
            "kind": "timing",
            "ref": "07:03:27 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "g-l-p3-n1",
            "title": "Multiple choice: all options get mentioned",
            "text": "The three choices often look similar in meaning and may all be mentioned. The correct answer is usually expressed through synonyms or paraphrase — don’t pick the first option you hear.",
            "kind": "trap",
            "ref": "Guide · Slide 32",
            "source": "guide"
          },
          {
            "id": "g-l-p3-n2",
            "title": "Highlight the keyword in the question",
            "text": "Read what is actually being asked. Underline the keywords in each option that differentiate meaning between the choices, then predict synonyms you might hear.",
            "kind": "strategy",
            "ref": "Guide · Slide 34",
            "source": "guide"
          },
          {
            "id": "g-l-p3-n3",
            "title": "Mark and confirm; don’t rush",
            "text": "If an option sounds correct, put a tick beside it and keep listening to confirm. Wait until all options are discussed and remember “but/however” can change direction.",
            "kind": "strategy",
            "ref": "Guide · Slide 34",
            "source": "guide"
          },
          {
            "id": "g-l-p3-n4",
            "title": "Guess and move on",
            "text": "Never spend extra time on one question. If you missed it or are unsure, make an educated guess and move on immediately to avoid missing the next answer.",
            "kind": "timing",
            "ref": "Guide · Slide 34",
            "source": "guide"
          },
          {
            "id": "g-l-p3-n5",
            "title": "Answers are often letters, not words",
            "text": "Read the instructions to check whether you must write a letter (A/B/C) or a word, and be careful when transferring answers at the end.",
            "kind": "checklist",
            "ref": "Guide · Slide 33",
            "source": "guide"
          },
          {
            "id": "g-l-p3-n6",
            "title": "Short answer: exactly what the recording says",
            "text": "Read the word limit carefully, understand the questions, predict the information type, watch for synonyms, write answers as you hear them and check spelling at the end.",
            "kind": "strategy",
            "ref": "Guide · Slide 46",
            "source": "guide"
          },
          {
            "id": "g-l-p3-n7",
            "title": "Matching = listening for detail",
            "text": "Variations include words, phrases, sentences and pictures. The list follows the same order as the recording and may use paraphrases; eliminate used/impossible options as you go.",
            "kind": "strategy",
            "ref": "Guide · Slide 39",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "l-p3-c1",
            "front": "What is IELTS Listening Part 3 like?",
            "back": "A conversation between two or more people in an education context - e.g. two students planning an assignment, or a tutor and student reviewing a project. Ten questions, typically multiple choice, matching, classification or note completion.",
            "kind": "structure",
            "ref": "IELTS Listening · Part 3",
            "source": "exam-essentials"
          },
          {
            "id": "l-p3-c2",
            "front": "What is the 8-step strategy for multiple-choice questions (from the video)?",
            "back": "1 Read the instructions. 2 Read and understand the question. 3 Highlight keywords and think how the options differ. 4 Think of synonyms and paraphrases. 5 Predict if you can. 6 Listen to the whole section. 7 Tick the option(s) that seem right. 8 Keep moving on.",
            "kind": "strategy",
            "ref": "07:06:31 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p3-c3",
            "front": "How do 'differentiating keywords' work in a multiple-choice question?",
            "back": "Compare options to find the real difference. In the video example, economy and standard are near-synonyms (cheapest) while premium is the opposite (VIP, highest level), so premium stands apart. Spot such contrasts in seconds before the audio starts.",
            "kind": "strategy",
            "ref": "07:00:46 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p3-c4",
            "front": "What are synonyms and paraphrases for 'premium' in the video's insurance question?",
            "back": "VIP, first class, the highest level, the most expensive, top-tier service. If you listen only for the word 'premium', you may miss it - the speaker may never say it.",
            "kind": "language",
            "ref": "07:03:50 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p3-c5",
            "front": "What do 'port', 'home' and 'depot' mean in the video's delivery question?",
            "back": "Port: beside a river, sea or ocean, where ships come in and deliver goods. Home: where you live. Depot: a central warehouse where a company stores lots of goods before delivering them.",
            "kind": "language",
            "ref": "07:01:39 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p3-c6",
            "front": "Why move to a multiple-choice question as early as possible?",
            "back": "MC questions need thinking time - comparing options and recalling synonyms. Move to each question quickly so that thinking happens before the audio, and never let one uncertain question make you late for the next ten.",
            "kind": "timing",
            "ref": "06:59:58 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p3-c7",
            "front": "How do you handle a question that names a specific speaker?",
            "back": "Underline the name (e.g. 'What does the tutor think...?'). Then ignore the other speaker's opinions for that question - they are often a deliberate contrasting distractor.",
            "kind": "strategy",
            "ref": "IELTS Listening · Part 3",
            "source": "exam-essentials"
          },
          {
            "id": "l-p3-c8",
            "front": "Which phrases show a speaker is changing or softening their view?",
            "back": "'That's a fair point, but...', 'I'm not so sure...', 'Actually, I think...', 'Possibly, though...', 'I see what you mean - however...'. The view after the pivot is usually the answer.",
            "kind": "language",
            "ref": "IELTS Listening · Part 3",
            "source": "exam-essentials"
          },
          {
            "id": "l-p3-c9",
            "front": "Why is the other speaker's opinion dangerous in Part 3?",
            "back": "Questions often ask what one specific person thinks. The second speaker may disagree explicitly, using the same topic words - if you match words instead of voices, you will confidently pick the wrong option.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 3",
            "source": "exam-essentials"
          },
          {
            "id": "l-p3-c10",
            "front": "What does 'You may use any letter more than once' mean in matching?",
            "back": "An option can match more than one question. Do not assume one-to-one - re-check the instruction before crossing options out permanently.",
            "kind": "checklist",
            "ref": "IELTS Listening · Part 3",
            "source": "exam-essentials"
          },
          {
            "id": "l-p3-c11",
            "front": "Why does Part 3 defeat candidates who are strong in Part 1?",
            "back": "Questions get harder as the test progresses, and Part 3 stacks multiple speakers, overlapping and hedging opinions, and option-heavy questions. If multi-speaker audio defeats you, that is the skill to train - not vocabulary.",
            "kind": "trap",
            "ref": "05:20:43 · Common Reading and Listening Mistakes",
            "source": "video"
          },
          {
            "id": "l-p3-c12",
            "front": "What does the video say to do if you're stuck between two MC options?",
            "back": "Tick both and move on. Don’t burn time deciding mid-audio: “time is your enemy” and the recording keeps going. Decide before the next question starts (on paper you can finalise in the 10-minute transfer; this simulator locks each part when its recording ends).",
            "kind": "timing",
            "ref": "07:09:20 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "g-l-p3-c1",
            "front": "What are the three kinds of multiple-choice Listening questions?",
            "back": "Short answer, sentence completion and matching picture.",
            "kind": "structure",
            "ref": "Guide · Slide 32",
            "source": "guide"
          },
          {
            "id": "g-l-p3-c2",
            "front": "What common problems do multiple-choice questions cause?",
            "back": "All choices are often mentioned, answers are synonyms/paraphrases, options look similar in meaning, and you must read a lot of information while listening at the same time.",
            "kind": "trap",
            "ref": "Guide · Slide 32",
            "source": "guide"
          },
          {
            "id": "g-l-p3-c3",
            "front": "What is the step-by-step strategy for Listening multiple choice?",
            "back": "Read instructions; read the question and highlight its keyword; analyse option differences; think of synonyms; predict the answer; listen for keywords/synonyms; don’t rush; tick possible answers; manage time and move on if unsure.",
            "kind": "strategy",
            "ref": "Guide · Slide 34",
            "source": "guide"
          },
          {
            "id": "g-l-p3-c4",
            "front": "For short-answer questions, what should you do before and after listening?",
            "back": "Before: read the word limit, understand each question, predict the required information type and think of paraphrases. After: write the answer as you hear it and check spelling.",
            "kind": "strategy",
            "ref": "Guide · Slide 46",
            "source": "guide"
          },
          {
            "id": "g-l-p3-c5",
            "front": "What is the key rule for Matching in Listening?",
            "back": "The options are listed in the same order as you hear them, often paraphrased. Predict matches and rewordings before listening, then eliminate options that cannot be correct.",
            "kind": "strategy",
            "ref": "Guide · Slide 39",
            "source": "guide"
          },
          {
            "id": "g-l-p3-c6",
            "front": "What should you do if you are unsure about a multiple-choice answer?",
            "back": "Put a tick beside the option that seems right, keep listening to confirm, and if you still cannot decide, make an educated guess and move on immediately.",
            "kind": "timing",
            "ref": "Guide · Slide 34",
            "source": "guide"
          },
          {
            "id": "g-l-p3-c7",
            "front": "How should answers be written for multiple choice?",
            "back": "Often the answer is a letter (A, B, C), not a word. Check the instructions and be extra careful when transferring answers to the answer sheet.",
            "kind": "checklist",
            "ref": "Guide · Slide 33",
            "source": "guide"
          }
        ]
      },
      "4": {
        "label": "Part 4",
        "tagline": "Academic lecture - follow the signposts, not every word.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "l-p4-n1",
            "title": "One academic voice, 10 answers",
            "text": "Part 4 is a single speaker giving a lecture on an academic subject. Expect notes, table, flow-chart or summary completion - and the hardest questions, at the end of the test when focus is thinnest.",
            "kind": "structure",
            "ref": "06:42:06 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p4-n2",
            "title": "Let the notes layout guide you",
            "text": "Headings, bullet points and the grammar around each gap reveal the lecture's order. Keep your finger on the current gap so you always know which answer comes next.",
            "kind": "strategy",
            "ref": "IELTS Listening · Part 4",
            "source": "exam-essentials"
          },
          {
            "id": "l-p4-n3",
            "title": "Lecture signposts mark each move",
            "text": "Listen for 'Today I'd like to look at...', 'Turning now to...', 'A second factor is...', 'In contrast...', 'To sum up...'. Each signpost announces a new section - and usually the next answer.",
            "kind": "language",
            "ref": "06:55:11 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p4-n4",
            "title": "Old theories are distractors",
            "text": "Lecturers raise ideas in order to knock them down: 'It was once believed X, but recent evidence suggests Y.' Only the view the lecturer endorses is the answer; the rejected theory is bait.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 4",
            "source": "exam-essentials"
          },
          {
            "id": "l-p4-n5",
            "title": "Predict the academic paraphrase",
            "text": "Gap answers are paraphrased, not lifted. 'Children' may be 'the young', 'cost' may be 'expense', 'doctors' may be 'medical professionals'. For each gap, predict synonyms before you hear them.",
            "kind": "language",
            "ref": "07:03:32 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p4-n6",
            "title": "Don't chase every word",
            "text": "You do not need to understand the whole lecture - only the ten spots where answers sit. If a sentence is too dense, let it go and re-anchor at the next heading or signpost.",
            "kind": "strategy",
            "ref": "IELTS Listening · Part 4",
            "source": "exam-essentials"
          },
          {
            "id": "l-p4-n7",
            "title": "Spell technical terms letter-perfect",
            "text": "Part 4 answers are longer academic words, and a misspelling scores zero. If the lecturer spells a term or says it slowly, copy it letter for letter; otherwise settle the spelling before the recording moves on and re-check it in the final review.",
            "kind": "trap",
            "ref": "06:46:42 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p4-n8",
            "title": "Focus: the hidden Part 4 skill",
            "text": "If you fade in Part 4, the weakness is sustained focus on one person discussing an academic subject - not vocabulary. Train with TED talks or university lectures, played once, noting each section's main idea.",
            "kind": "mindset",
            "ref": "05:20:50 · Common Reading and Listening Mistakes",
            "source": "video"
          },
          {
            "id": "l-p4-n9",
            "title": "Win Part 4 before the locks",
            "text": "Paper test: use the 10-minute transfer after Part 4 to fix spelling, plurals and word limits, and never leave a Part 4 gap blank — there is no penalty for guessing. In this simulator answers lock when Part 4 ends, so commit your best spelling as you listen.",
            "kind": "timing",
            "ref": "06:41:45 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "g-l-p4-n1",
            "title": "Follow signposting language",
            "text": "Lectures are signposted: “This lecture is divided into three parts”, “First of all…”, “Secondly…”, “After that…”, “Finally…”. These phrases tell you where the talk is going and what comes next.",
            "kind": "language",
            "ref": "Guide · Slide 59",
            "source": "guide"
          },
          {
            "id": "g-l-p4-n2",
            "title": "Use signposts to prioritise attention",
            "text": "Even native speakers cannot concentrate 100% for the whole test. Recognising signposting lets you focus hardest on the parts that contain answers and relax slightly between them.",
            "kind": "strategy",
            "ref": "Guide · Slide 60",
            "source": "guide"
          },
          {
            "id": "g-l-p4-n3",
            "title": "Connected speech hides words",
            "text": "Native speakers link sounds so “I have to go to the doctor, I have an earache” can sound like “Ivtegote the doctor, Ivenearake”. Train your ear for weak and linked sounds.",
            "kind": "language",
            "ref": "Guide · Slide 57",
            "source": "guide"
          },
          {
            "id": "g-l-p4-n4",
            "title": "Micro-listening builds real listening",
            "text": "Play a short recording, pause a sentence you don’t understand and replay it until you hear every word. Then build up to longer conversations and podcasts.",
            "kind": "strategy",
            "ref": "Guide · Slide 58",
            "source": "guide"
          },
          {
            "id": "g-l-p4-n5",
            "title": "Summary completion: expect paraphrase",
            "text": "You get a summary of the recording in different words. Read it before listening, understand the general meaning, predict gap word types and think how the text has been paraphrased.",
            "kind": "strategy",
            "ref": "Guide · Slide 31",
            "source": "guide"
          },
          {
            "id": "g-l-p4-n6",
            "title": "Table completion: answers come in order",
            "text": "Understand the table and headings, note the word limit and predict word types. Answers may all arrive in one or two sentences — don’t wait for the next gap, keep listening.",
            "kind": "timing",
            "ref": "Guide · Slide 35",
            "source": "guide"
          },
          {
            "id": "g-l-p4-n7",
            "title": "Sentence completion: grammar + exact words",
            "text": "Read and understand the sentences, predict the word type, make educated guesses, write the answer exactly as you hear it, then check spelling and grammar so the sentence is correct.",
            "kind": "checklist",
            "ref": "Guide · Slide 38",
            "source": "guide"
          },
          {
            "id": "g-l-p4-n8",
            "title": "One missed answer ≠ lost section",
            "text": "Keep moving. If you miss an answer, make a guess and stay with the recording; the next answer often arrives seconds later.",
            "kind": "mindset",
            "ref": "Guide · Slide 29",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "l-p4-c1",
            "front": "What is IELTS Listening Part 4 like?",
            "back": "The most demanding section: one speaker, a lecture or talk on an academic subject, with no dialogue. Ten questions, usually notes, table, flow-chart or summary completion. It is heard once, after the other three parts.",
            "kind": "structure",
            "ref": "IELTS Listening · Part 4",
            "source": "exam-essentials"
          },
          {
            "id": "l-p4-c2",
            "front": "Which lecture phrases tell you an answer is coming?",
            "back": "Topic openers ('Today I'd like to look at...'), new sections ('Turning now to...'), new points ('Another factor/reason is...'), contrasts ('In contrast...') and closers ('To sum up...'). Each signals that the lecture is moving to the next gap.",
            "kind": "language",
            "ref": "06:55:11 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p4-c3",
            "front": "What is the 'old theory' distractor in Part 4?",
            "back": "The lecturer describes a past or rival belief ('People used to think...', 'It was long assumed...') then rejects or updates it ('but recent research shows...'). The endorsed, updated claim is the answer - the rejected one is bait.",
            "kind": "trap",
            "ref": "IELTS Listening · Part 4",
            "source": "exam-essentials"
          },
          {
            "id": "l-p4-c4",
            "front": "Why shouldn't you try to understand the whole Part 4 lecture?",
            "back": "Gap answers come in order and only ten details matter. Chasing every unfamiliar word makes you miss the next gap; stay anchored to the gap order and let dense passages go.",
            "kind": "strategy",
            "ref": "IELTS Listening · Part 4",
            "source": "exam-essentials"
          },
          {
            "id": "l-p4-c5",
            "front": "What should you do after missing a Part 4 gap?",
            "back": "Accept it and re-anchor on the next gap or heading. The answers are in sequence, so the audio is already moving on; guess the missed one at the end, not now.",
            "kind": "timing",
            "ref": "07:00:13 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p4-c6",
            "front": "Give three academic paraphrases likely to appear in a Part 4 gap answer.",
            "back": "children -> the young; expensive -> costly; doctors -> medical professionals; a study -> research. Predict two or three likely synonyms for every gap before the audio begins.",
            "kind": "language",
            "ref": "07:03:32 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p4-c7",
            "front": "Why does Part 4 test your stamina as much as your English?",
            "back": "Questions get harder as the test goes on, and Part 4 comes at the end of roughly 30 minutes of unbroken concentration. With one voice and no dialogue, nothing re-engages you - fatigue peaks exactly here.",
            "kind": "mindset",
            "ref": "06:40:19 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p4-c8",
            "front": "How should you train for Part 4-style listening?",
            "back": "Listen to TED talks and academic lectures once, without pausing, predicting what comes next and noting the main point of each section. The video's rule: practise listening actively, often, with no repeats.",
            "kind": "mindset",
            "ref": "06:43:27 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p4-c9",
            "front": "What grammar must a Part 4 gap answer fit?",
            "back": "Read the whole sentence around the gap and match its grammar: singular or plural, countable or uncountable, verb agreement. An answer that fits the meaning but adds an extra word or breaks the word limit still scores zero.",
            "kind": "language",
            "ref": "IELTS Listening · Part 4",
            "source": "exam-essentials"
          },
          {
            "id": "l-p4-c10",
            "front": "What is the final review checklist for all answers?",
            "back": "1) Spelling letter by letter. 2) Singular/plural and word form. 3) Word limit obeyed. 4) Correct format - letter vs word, number vs word. 5) No blanks anywhere. 6) Each answer on the right line.",
            "kind": "checklist",
            "ref": "06:41:45 · IELTS Listening Introduction",
            "source": "applied"
          },
          {
            "id": "l-p4-c11",
            "front": "Why does the video call spelling a listening-test problem?",
            "back": "A correct answer misspelled is marked wrong - the whole mark goes. In Part 4's long academic words this is the easiest mark to lose and the quickest to recover by auditing your practice tests honestly.",
            "kind": "trap",
            "ref": "06:46:42 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "l-p4-c12",
            "front": "True or false: you can pause between parts of the real test to catch up.",
            "back": "False. Each recording is played once, in sequence, and the audio moves on regardless. On the paper test only the final 10 minutes after Part 4 are yours for transfer and review; in this simulator each part locks as its recording ends and a 2-minute locked review follows the last part.",
            "kind": "trap",
            "ref": "06:40:58 · IELTS Listening Introduction",
            "source": "video"
          },
          {
            "id": "g-l-p4-c1",
            "front": "What is signposting, and why does it matter in Part 4?",
            "back": "Signposting is language such as “This lecture is divided into three parts… First of all… Secondly… After that… Finally…”. It tells you the stage of the talk and what comes next, helping you prioritise where answers will appear.",
            "kind": "language",
            "ref": "Guide · Slide 59",
            "source": "guide"
          },
          {
            "id": "g-l-p4-c2",
            "front": "How does connected speech make Part 4 harder?",
            "back": "Native speakers link words and weaken sounds, so phrases such as “I have an earache” sound blended together. Practise by micro-listening: pause a short sentence, replay until you hear every word, then build up to longer recordings.",
            "kind": "language",
            "ref": "Guide · Slide 58",
            "source": "guide"
          },
          {
            "id": "g-l-p4-c3",
            "front": "What are the steps for summary completion in Listening?",
            "back": "Read instructions and note the word limit; read the summary for general meaning; predict what you will hear; think about paraphrasing; predict the word type for each gap; listen and fill the gaps.",
            "kind": "strategy",
            "ref": "Guide · Slide 31",
            "source": "guide"
          },
          {
            "id": "g-l-p4-c4",
            "front": "What are the steps for table completion in Listening?",
            "back": "Note the word limit, analyse the table and its headings, predict the kind of word needed, then listen and complete. Answers arrive in order and may come close together.",
            "kind": "strategy",
            "ref": "Guide · Slide 36",
            "source": "guide"
          },
          {
            "id": "g-l-p4-c5",
            "front": "What are the steps for sentence completion in Listening?",
            "back": "Read the instructions and word limit, understand the sentences, predict word types, make educated guesses, write the words exactly as you hear them, then check spelling and that the sentence is grammatically correct.",
            "kind": "strategy",
            "ref": "Guide · Slide 38",
            "source": "guide"
          },
          {
            "id": "g-l-p4-c6",
            "front": "What does the guide say about “It’s all about the vocabulary”?",
            "back": "Reading and Listening are as much vocabulary tests as skills tests: read/listen to genuine English, record new words and phrases, and review them regularly.",
            "kind": "mindset",
            "ref": "Guide · Slide 61",
            "source": "guide"
          },
          {
            "id": "g-l-p4-c7",
            "front": "What three things can you do to use answer-sheet time well?",
            "back": "Check instructions and examples carefully, check grammar and spelling (one small error makes the answer wrong), transfer answers methodically, and leave no blanks — guess if you have no idea.",
            "kind": "checklist",
            "ref": "Guide · Slide 64",
            "source": "guide"
          }
        ]
      }
    }
  },
  "reading": {
    "label": "Reading",
    "overview": {
      "notes": [
        {
          "id": "r-o-n1",
          "title": "Three pillars, mindset on top",
          "text": "IELTS Advantage's pyramid: vocabulary and reading skills sit under strategy, with mindset above all three. Tips, hacks and shortcuts are not part of it.",
          "kind": "structure",
          "ref": "06:11:41 · Reading Skills",
          "source": "video"
        },
        {
          "id": "r-o-n2",
          "title": "Only five trusted test sources",
          "text": "Real practice tests come from cambridge.org, ielts.org, IDP, the British Council, or the Cambridge IELTS books. Avoid free PDF copies: most are fake and misleading.",
          "kind": "checklist",
          "ref": "05:08:22 · Where To Find Real Practice Tests",
          "source": "video"
        },
        {
          "id": "r-o-n3",
          "title": "Practice makes weaknesses visible",
          "text": "A practice test is a diagnosis, not a cure. Its job is to establish your weaknesses; the improvement happens afterwards when you fix them, not while you are testing.",
          "kind": "mindset",
          "ref": "05:13:06 · Practice Principles",
          "source": "video"
        },
        {
          "id": "r-o-n4",
          "title": "Fix weaknesses after the test",
          "text": "Mark every answer honestly, explain why each mistake happened, then turn that weakness into a strength before your next test. Retest only to check progress and find new weaknesses.",
          "kind": "strategy",
          "ref": "05:13:35 · Practice Principles",
          "source": "video"
        },
        {
          "id": "r-o-n5",
          "title": "Slow to learn, fast to test",
          "text": "When learning a new strategy, work slowly: 20–45 minutes on a few T/F/NG questions is fine. Speed up gradually, and only then practise fast under strict exam conditions.",
          "kind": "timing",
          "ref": "05:14:07 · Practice Principles",
          "source": "video"
        },
        {
          "id": "r-o-n6",
          "title": "Three clean scores before booking",
          "text": "Book only when you score at least half a band above your target three times in a row (e.g., 8.5+ three times for a band 8). Most failures come from booking before you are ready.",
          "kind": "timing",
          "ref": "05:16:45 · Practice Principles",
          "source": "video"
        },
        {
          "id": "r-o-n7",
          "title": "Classify every wrong answer",
          "text": "Ask why each question was wrong: spelling, ignored instructions, a weak reading skill, vocabulary, or an unfamiliar question type. Attack your biggest weakness first.",
          "kind": "checklist",
          "ref": "05:18:37 · Common Reading and Listening Mistakes",
          "source": "video"
        },
        {
          "id": "r-o-n8",
          "title": "Learn, do, get feedback, repeat",
          "text": "Improvement needs all four stages: learn what to do, do it, get feedback, then learn from that feedback. Skipping the doing or the feedback breaks the loop.",
          "kind": "structure",
          "ref": "06:34:01 · Reading Strategy",
          "source": "video"
        },
        {
          "id": "r-o-n9",
          "title": "Vocabulary does three jobs",
          "text": "Vocabulary helps you (1) understand the text, (2) locate the answer through synonyms, and (3) decide between similar options. More words understood means faster, more accurate reading.",
          "kind": "language",
          "ref": "05:33:05 · The Importance of Vocabulary",
          "source": "video"
        },
        {
          "id": "r-o-n10",
          "title": "One strategy per question type",
          "text": "Each IELTS question type tests different sub-skills in a different order, so it needs its own step-by-step strategy. 'Skim, scan, find the answer' is too simple to rely on.",
          "kind": "strategy",
          "ref": "06:17:19 · Reading Strategy",
          "source": "video"
        },
        {
          "id": "g-r-o-n1",
          "title": "Practice without correction = bad habits",
          "text": "Just practising more is dangerous: every uncorrected repetition reinforces the wrong pattern. Use official materials and actively correct mistakes.",
          "kind": "mindset",
          "ref": "Guide · Slide 73",
          "source": "guide"
        },
        {
          "id": "g-r-o-n2",
          "title": "You have a skills problem, not a time problem",
          "text": "Speed follows the right reading skills. Trying to read faster without improving comprehension is like driving faster without learning to control the car.",
          "kind": "mindset",
          "ref": "Guide · Slide 76",
          "source": "guide"
        },
        {
          "id": "g-r-o-n3",
          "title": "Skim + scan is incomplete: close read",
          "text": "Skimming gives the big picture, scanning finds the location — neither gives the answer by itself. Close reading of the relevant sentence/paragraph is the missing skill that gets the marks.",
          "kind": "strategy",
          "ref": "Guide · Slide 82",
          "source": "guide"
        },
        {
          "id": "g-r-o-n4",
          "title": "Build from the base of the pyramid",
          "text": "Five levels from bottom: Mindset → Vocabulary → Skills → Strategy → Tips. Most students start at “tips” (the roof) and collapse; start with mindset.",
          "kind": "structure",
          "ref": "Guide · Slide 84",
          "source": "guide"
        },
        {
          "id": "g-r-o-n5",
          "title": "Five essential reading skills",
          "text": "1) Understand the question, 2) skim, 3) scan, 4) close read, 5) decide the correct answer using evidence from the text. Different question types combine these differently.",
          "kind": "structure",
          "ref": "Guide · Slide 86",
          "source": "guide"
        },
        {
          "id": "g-r-o-n6",
          "title": "Different question = different strategy",
          "text": "Matching headings needs main ideas, True/False/Not Given needs precise close reading, multiple choice needs comparison and elimination. One generic approach underperforms.",
          "kind": "strategy",
          "ref": "Guide · Slide 90",
          "source": "guide"
        },
        {
          "id": "g-r-o-n7",
          "title": "Handle new words without panic",
          "text": "Assess whether the word matters; use surrounding context; analyse word form (noun/verb/adjective); replace it with a known synonym; move on if it is blocking you.",
          "kind": "strategy",
          "ref": "Guide · Slide 146",
          "source": "guide"
        },
        {
          "id": "g-r-o-n8",
          "title": "Fill the answer sheet methodically",
          "text": "Read instructions and examples, copy answers section by section to reduce errors, check spelling and grammar strictly, and leave no blanks — there is no penalty for guessing.",
          "kind": "checklist",
          "ref": "Guide · Slide 150",
          "source": "guide"
        }
      ],
      "cards": [
        {
          "id": "r-o-c1",
          "front": "What three things separate band 9 reading students from everyone else?",
          "back": "They (1) know where to find real practice tests and how to use them, (2) understand the key practice principles, and (3) use practice tests differently: every minute of practice is spent improving.",
          "kind": "mindset",
          "ref": "05:07:31 · Reading Introduction",
          "source": "video"
        },
        {
          "id": "r-o-c2",
          "front": "Which sources give real, reliable IELTS reading practice tests, and which should you avoid?",
          "back": "Trust only cambridge.org, ielts.org, IDP, the British Council (all free) and the Cambridge IELTS books (about $20). Avoid free PDF copies: the vast majority are fake, too easy or too hard, and mislead your preparation.",
          "kind": "checklist",
          "ref": "05:08:22 · Where To Find Real Practice Tests",
          "source": "video"
        },
        {
          "id": "r-o-c3",
          "front": "List the five practice principles the video says band 9 students follow.",
          "back": "1) Practice does not make perfect. 2) Most practice tests are fake. 3) Improvement comes after practice. 4) Slow practice is different from fast practice. 5) Fast practice must be done honestly under exam conditions.",
          "kind": "structure",
          "ref": "05:09:50 · Practice Principles",
          "source": "video"
        },
        {
          "id": "r-o-c4",
          "front": "Why don't vocabulary word lists (word + translation) work, according to the video?",
          "back": "Three reasons: you cannot predict which words will appear; a list teaches only a translation, not synonyms, collocations or usage; and it does not improve reading skills. Words are better learned in context from real reading.",
          "kind": "language",
          "ref": "05:36:46 · The Importance of Vocabulary",
          "source": "video"
        },
        {
          "id": "r-o-c5",
          "front": "What is the real goal of taking a practice test?",
          "back": "Not to get better, but to establish your weaknesses. Like a doctor who diagnoses before treating, use the test to find problems, improve outside the test, then retest to confirm progress.",
          "kind": "mindset",
          "ref": "05:13:06 · Practice Principles",
          "source": "video"
        },
        {
          "id": "r-o-c6",
          "front": "What are the four rules of 'fast practice' under exam conditions?",
          "back": "1) Don't cheat: use questions you have never seen and don't flip ahead. 2) Exam conditions: quiet room, no distractions, exact test-day timing with no leeway. 3) Honest correction: a spelling error is wrong. 4) Establish your real score from the answer key.",
          "kind": "checklist",
          "ref": "05:15:21 · Practice Principles",
          "source": "video"
        },
        {
          "id": "r-o-c7",
          "front": "When does the video say you are ready to book the test?",
          "back": "When you score at least half a band above your target three times in a row — for example, 8.5 or higher three times if you need a band 8. Most people score lower on test day because of stress.",
          "kind": "timing",
          "ref": "05:16:45 · Practice Principles",
          "source": "video"
        },
        {
          "id": "r-o-c8",
          "front": "Name the five most common reading and listening mistakes and the fix for each.",
          "back": "Spelling (check letter by letter); not reading instructions (practise reading them); weak skills (identify which one); vocabulary (build it daily); unfamiliar question types (learn and practise the strategy slowly).",
          "kind": "checklist",
          "ref": "05:18:37 · Common Reading and Listening Mistakes",
          "source": "video"
        },
        {
          "id": "r-o-c9",
          "front": "You get T/F/NG questions wrong. How do you tell whether it is a scanning or a reading-for-detail problem?",
          "back": "If you struggle to find where the answer is, it is a scanning issue. If you find the paragraph but cannot work out the answer within it, it is a reading-for-detail weakness.",
          "kind": "strategy",
          "ref": "05:20:13 · Common Reading and Listening Mistakes",
          "source": "video"
        },
        {
          "id": "r-o-c10",
          "front": "Describe the vocabulary improvement plan from the video.",
          "back": "Read something you enjoy 10–30 minutes daily; underline about 10 new words or phrases; guess meaning from context, then check the dictionary; don't translate; record pronunciation, word form, synonyms, collocations, antonyms and example sentences; review weekly by producing sentences.",
          "kind": "language",
          "ref": "05:39:56 · The Importance of Vocabulary",
          "source": "video"
        },
        {
          "id": "r-o-c11",
          "front": "Why use a step-by-step strategy for each question type? Give the four benefits.",
          "back": "It is a proven framework; it standardises practice so wrong answers point to skills, vocabulary or timing rather than the method; you know exactly what to do on test day; and it saves a large amount of time.",
          "kind": "strategy",
          "ref": "06:18:03 · Reading Strategy",
          "source": "video"
        },
        {
          "id": "r-o-c12",
          "front": "What is the four-stage improvement loop, and where do most students stall?",
          "back": "Learn what to do → do it → get feedback → learn from the feedback and repeat. Students stall through bad materials, by watching videos without doing the work, or by practising with no feedback.",
          "kind": "structure",
          "ref": "06:34:01 · Reading Strategy",
          "source": "video"
        },
        {
          "id": "g-r-o-c1",
          "front": "Why is “just practise more” dangerous advice for Reading?",
          "back": "Practice without correction reinforces bad habits. You need official materials and systematic error analysis, not just more repetitions.",
          "kind": "mindset",
          "ref": "Guide · Slide 73",
          "source": "guide"
        },
        {
          "id": "g-r-o-c2",
          "front": "What is the relationship between reading speed and reading skills?",
          "back": "You do not have a time problem; you have a skills problem. When you develop the right reading skills (especially close reading), speed follows naturally.",
          "kind": "mindset",
          "ref": "Guide · Slide 76",
          "source": "guide"
        },
        {
          "id": "g-r-o-c3",
          "front": "What is close reading and why is it essential?",
          "back": "Close reading means reading a whole sentence or paragraph carefully to understand every word and the complete meaning. Skimming gives general meaning and scanning gives location; close reading establishes the correct answer.",
          "kind": "strategy",
          "ref": "Guide · Slide 145",
          "source": "guide"
        },
        {
          "id": "g-r-o-c4",
          "front": "What is the five-level reading pyramid, from foundation to top?",
          "back": "Mindset → Vocabulary → Skills → Strategy → Tips. Start at the base (mindset), not at quick tips.",
          "kind": "structure",
          "ref": "Guide · Slide 84",
          "source": "guide"
        },
        {
          "id": "g-r-o-c5",
          "front": "What are the five essential reading skills?",
          "back": "1) Understand the question; 2) skimming; 3) scanning; 4) close reading; 5) deciding the correct answer using evidence from the text.",
          "kind": "structure",
          "ref": "Guide · Slide 86",
          "source": "guide"
        },
        {
          "id": "g-r-o-c6",
          "front": "What five moves help with a totally new word in Reading?",
          "back": "Assess whether the word is needed for the answer; use context; analyse word form; think of a synonym you know; move on if it is causing too much trouble.",
          "kind": "strategy",
          "ref": "Guide · Slide 146",
          "source": "guide"
        },
        {
          "id": "g-r-o-c7",
          "front": "How should you transfer Reading answers to the answer sheet?",
          "back": "Read instructions/examples first, copy answers section by section (not all at once), check spelling and grammar, and leave no blanks — guess if needed.",
          "kind": "checklist",
          "ref": "Guide · Slide 150",
          "source": "guide"
        },
        {
          "id": "g-r-o-c8",
          "front": "Short Answer Questions: what is the strategy?",
          "back": "Read instructions/word limit; understand questions; underline keywords and think of synonyms; locate the part of the text (answers appear in order); read carefully for the exact answer. Give short text-based answers, not opinions.",
          "kind": "strategy",
          "ref": "Guide · Slide 118",
          "source": "guide"
        },
        {
          "id": "g-r-o-c9",
          "front": "Multiple Choice Questions: what is the strategy?",
          "back": "Read questions first; skim the text; identify keywords in questions and options; predict the answer; locate and analyse how each option could be wrong. Always answer — narrow to 2–3 choices if unsure.",
          "kind": "strategy",
          "ref": "Guide · Slide 120",
          "source": "guide"
        },
        {
          "id": "g-r-o-c10",
          "front": "Summary Completion: what is the strategy?",
          "back": "Check instructions (word limit; words from text or a list); skim the summary; predict word types; locate the relevant text by scanning for synonyms; check grammar. Eliminate list words that cannot fit.",
          "kind": "strategy",
          "ref": "Guide · Slide 122",
          "source": "guide"
        },
        {
          "id": "g-r-o-c11",
          "front": "Matching Sentences: what is the strategy?",
          "back": "Read instructions; focus on incomplete sentences and underline keywords (names, places, dates); predict endings before looking at options; eliminate unlikely matches; locate and verify in the text. Answers follow text order.",
          "kind": "strategy",
          "ref": "Guide · Slide 124",
          "source": "guide"
        },
        {
          "id": "g-r-o-c12",
          "front": "Sentence Completion: what is the strategy?",
          "back": "Check the word limit and whether exact words are required; analyse the sentences and predict answers; scan to locate (answers in order); re-read the question; study the text carefully for the exact answer and check spelling/grammar.",
          "kind": "strategy",
          "ref": "Guide · Slide 126",
          "source": "guide"
        },
        {
          "id": "g-r-o-c13",
          "front": "True/False/Not Given: what is the strategy?",
          "back": "Check it is T/F/NG (facts) not Y/N/NG (opinions); understand whole-statement meaning; watch qualifiers (some, all, mainly, often, always); locate in order; compare closely; if not found after a reasonable search, mark Not Given and move on.",
          "kind": "strategy",
          "ref": "Guide · Slide 129",
          "source": "guide"
        },
        {
          "id": "g-r-o-c14",
          "front": "Yes/No/Not Given: how does it differ from T/F/NG?",
          "back": "Y/N/NG asks about the writer’s opinion, not facts. Focus only on the writer’s view, watch opinion markers (in my opinion, I believe, comparatives/superlatives), questions follow text order, and “No” must clearly contradict the writer.",
          "kind": "strategy",
          "ref": "Guide · Slide 131",
          "source": "guide"
        },
        {
          "id": "g-r-o-c15",
          "front": "Matching Headings: what is the six-step strategy?",
          "back": "1) Do it first. 2) Ignore headings initially. 3) Read each paragraph (first 1–2 and last sentences). 4) Summarise it in your own 1–2 words. 5) Now underline keywords in headings and match the obvious ones. 6) For the rest, note 2–3 possibilities, close read and decide.",
          "kind": "strategy",
          "ref": "Guide · Slide 133",
          "source": "guide"
        },
        {
          "id": "g-r-o-c16",
          "front": "Labelling a Diagram: what is the strategy?",
          "back": "Check the word limit (numbers and hyphenated words count as one word); study the diagram briefly; identify existing labels/keywords; predict word types; scan and verify exact words. Do the easiest labels first.",
          "kind": "strategy",
          "ref": "Guide · Slide 135",
          "source": "guide"
        },
        {
          "id": "g-r-o-c17",
          "front": "Matching Names: what is the strategy?",
          "back": "Read instructions; scan and underline every occurrence of the names; start with names appearing only once; read the text around each name for opinions/findings; match and cross off statements. Names may appear as first or last name only.",
          "kind": "strategy",
          "ref": "Guide · Slide 137",
          "source": "guide"
        },
        {
          "id": "g-r-o-c18",
          "front": "Matching Information to Paragraphs: what is the strategy?",
          "back": "Do it last after other questions. Focus on names, places and numbers in the statements; paraphrase each statement; skim the text; scan for synonyms and verify. Not every paragraph has an answer, some have several.",
          "kind": "strategy",
          "ref": "Guide · Slide 139",
          "source": "guide"
        },
        {
          "id": "g-r-o-c19",
          "front": "Table Completion: what is the strategy?",
          "back": "Read instructions and word limit; understand the table headings; predict the information needed; scan the text to locate it; transfer words exactly as they appear and check spelling. Do not change word form.",
          "kind": "strategy",
          "ref": "Guide · Slide 141",
          "source": "guide"
        }
      ]
    },
    "parts": {
      "1": {
        "label": "Passage 1",
        "tagline": "Bank easy marks in the first 16 minutes: scan, locate, close-read.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "r-p1-n1",
            "title": "Passage 1 first, about 16 minutes",
            "text": "Passage 1 is normally the easiest, so do it first and aim to finish in about 16 minutes. That leaves roughly 20–22 minutes each for Passages 2 and 3.",
            "kind": "timing",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "r-p1-n2",
            "title": "Scan for location, close-read to decide",
            "text": "Scan only to find the paragraph that holds the answer. Then slow down and close-read that sentence to decide — scanning locates, it never decides.",
            "kind": "strategy",
            "ref": "06:00:51 · Reading Skills",
            "source": "applied"
          },
          {
            "id": "r-p1-n3",
            "title": "Turn question words into synonyms",
            "text": "Before scanning, underline the key words in the question and brainstorm synonyms. The passage will usually paraphrase them: 'men' becomes 'males', 'movie' becomes 'film'.",
            "kind": "language",
            "ref": "05:34:56 · The Importance of Vocabulary",
            "source": "applied"
          },
          {
            "id": "r-p1-n4",
            "title": "Spelling and word limits are marked",
            "text": "Copy gap-fill answers exactly from the text and check every letter; one wrong letter scores zero. Check 'ONE WORD ONLY' or 'NO MORE THAN TWO WORDS' before you write.",
            "kind": "trap",
            "ref": "05:18:46 · Common Reading and Listening Mistakes",
            "source": "video"
          },
          {
            "id": "r-p1-n5",
            "title": "Read the instruction line every time",
            "text": "Does the set say 'write a letter' or 'write the word'? A right answer in the wrong format still scores zero. Reading instructions carefully is a skill you must practise, not just remember.",
            "kind": "trap",
            "ref": "05:19:24 · Common Reading and Listening Mistakes",
            "source": "video"
          },
          {
            "id": "r-p1-n6",
            "title": "Headings: write your own first",
            "text": "If Passage 1 includes matching headings, skim each paragraph and write your own heading before you look at the options. Then match the obvious options immediately.",
            "kind": "strategy",
            "ref": "06:20:43 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p1-n7",
            "title": "Factual answers follow text order",
            "text": "Most T/F/NG, multiple-choice and gap-fill sets in Passage 1 follow the order of the passage. Use the location of one answer as the starting point for the next.",
            "kind": "strategy",
            "ref": "Exam essentials · Question order",
            "source": "exam-essentials"
          },
          {
            "id": "r-p1-n8",
            "title": "T/F/NG: find it, then judge it",
            "text": "Read the statement first, scan for its location, then close-read. Cannot find the location? Suspect NOT GIVEN. Found it but cannot decide? That is a reading-for-detail problem to fix.",
            "kind": "strategy",
            "ref": "06:03:36 · Reading Skills",
            "source": "applied"
          },
          {
            "id": "r-p1-n9",
            "title": "Never leave an answer blank",
            "text": "There is no penalty for a wrong answer, so write something for every gap. A guess costs nothing; an empty box is a guaranteed lost mark.",
            "kind": "trap",
            "ref": "Exam essentials · Scoring",
            "source": "exam-essentials"
          },
          {
            "id": "r-p1-n10",
            "title": "Flag it and move on",
            "text": "If a question takes more than about a minute, mark it and move on. Finish the passage's easy marks first, then return to the flagged item with whatever time is left.",
            "kind": "timing",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "g-r-p1-n1",
            "title": "Passage 1 is the easiest — bank it",
            "text": "Three passages increase in difficulty over 60 minutes with no extra transfer time. Time is your enemy: secure Passage 1 marks and don’t get stuck.",
            "kind": "timing",
            "ref": "Guide · Slide 114",
            "source": "guide"
          },
          {
            "id": "g-r-p1-n2",
            "title": "Use question order as a map",
            "text": "In Short Answer, Sentence Completion, T/F/NG, Y/N/NG and Matching Sentences, answers appear in the same order as the questions. Locate question one first, then move forward.",
            "kind": "strategy",
            "ref": "Guide · Slide 124",
            "source": "guide"
          },
          {
            "id": "g-r-p1-n3",
            "title": "Underline keywords → think synonyms",
            "text": "Before locating the answer, underline keywords in the question and immediately think of synonyms/paraphrases you might see in the text.",
            "kind": "strategy",
            "ref": "Guide · Slide 118",
            "source": "guide"
          },
          {
            "id": "g-r-p1-n4",
            "title": "Close read the evidence sentence",
            "text": "Once scanning finds the likely area, slow down and close read the whole sentence/paragraph to confirm the exact answer — do not answer from a keyword match alone.",
            "kind": "strategy",
            "ref": "Guide · Slide 145",
            "source": "guide"
          },
          {
            "id": "g-r-p1-n5",
            "title": "Mind the word limit and exact form",
            "text": "Short Answer, Summary, Sentence and Table Completion all specify a word limit. Copy words exactly from the text where required, do not change form, and check spelling.",
            "kind": "trap",
            "ref": "Guide · Slide 118",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "r-p1-c1",
            "front": "What is the recommended order and time plan for the three reading passages?",
            "back": "Do Passage 1 first (about 16–17 minutes), then Passage 2 (about 20 minutes), then Passage 3 (about 23 minutes). Passages generally get harder, so bank the easier marks before the clock runs down.",
            "kind": "timing",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "r-p1-c2",
            "front": "What is the difference between scanning and close reading, and what is each used for?",
            "back": "Scanning is moving your eyes quickly to find a specific word or its synonym: it only locates the right place. Close reading is reading that sentence or two carefully to understand exact meaning and decide the answer.",
            "kind": "strategy",
            "ref": "06:00:51 · Reading Skills",
            "source": "video"
          },
          {
            "id": "r-p1-c3",
            "front": "What does skimming really mean, and what is it not?",
            "back": "Skimming is reading the whole text quickly to get the general meaning (e.g., is this review positive or negative?). It is not just reading the first and last lines.",
            "kind": "language",
            "ref": "05:56:04 · Reading Skills",
            "source": "video"
          },
          {
            "id": "r-p1-c4",
            "front": "How do you answer a summary or sentence completion gap in Passage 1?",
            "back": "Read the gapped sentence for grammar and meaning, predict the type of word needed, scan the passage for its paraphrase, then copy a word that fits the word limit and grammar exactly, checking spelling.",
            "kind": "strategy",
            "ref": "Exam essentials · Gap fills",
            "source": "exam-essentials"
          },
          {
            "id": "r-p1-c5",
            "front": "The instructions say 'ONE WORD ONLY', but the word you found in the text is two words. What do you do?",
            "back": "Look for a single word that fits the grammar and meaning, or accept that this item is lost and move on. Writing two words is marked wrong regardless of meaning. Reading instructions is a skill to practise.",
            "kind": "trap",
            "ref": "05:19:24 · Common Reading and Listening Mistakes",
            "source": "applied"
          },
          {
            "id": "r-p1-c6",
            "front": "What is the correct first step for matching headings?",
            "back": "Skim the text first and write your own heading for each paragraph before looking at the options. Looking at the headings first slows you down, causes confusion and can lead to false answers.",
            "kind": "strategy",
            "ref": "06:20:43 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p1-c7",
            "front": "Why are some matching-headings options easy to match straight away?",
            "back": "Because you created your own heading after skimming, so an option that clearly echoes your heading stands out immediately — often about half the headings can be matched at once.",
            "kind": "strategy",
            "ref": "06:23:00 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p1-c8",
            "front": "In T/F/NG, what does NOT GIVEN mean and how do you spot it?",
            "back": "NOT GIVEN means the passage neither confirms nor contradicts the statement: there is no information to decide. If you have scanned carefully and truly cannot locate the claim, choose NOT GIVEN rather than FALSE.",
            "kind": "strategy",
            "ref": "Exam essentials · T/F/NG",
            "source": "exam-essentials"
          },
          {
            "id": "r-p1-c9",
            "front": "Why underline a name, date or number rather than a verb when scanning?",
            "back": "Names, dates, numbers and capitals are concrete and rarely paraphrased, so they are reliable anchors. Verbs and adjectives are usually replaced by synonyms, which makes them harder to find.",
            "kind": "strategy",
            "ref": "Exam essentials · Scanning",
            "source": "exam-essentials"
          },
          {
            "id": "r-p1-c10",
            "front": "Should you read all of Passage 1 closely before looking at the questions?",
            "back": "No. Skim the title, opening lines and structure for orientation, then let the questions direct your close reading. Close-reading everything first burns time that the questions do not give you.",
            "kind": "timing",
            "ref": "Exam essentials · Method",
            "source": "exam-essentials"
          },
          {
            "id": "r-p1-c11",
            "front": "Questions 1–6 are T/F/NG and question 7 is a gap fill. What should you check first?",
            "back": "Check which set each question belongs to and follow that set's strategy: T/F/NG (statement → scan → close-read → decide) and gap fills (grammar, word limit, exact copy) are handled differently.",
            "kind": "checklist",
            "ref": "06:17:19 · Reading Strategy",
            "source": "applied"
          },
          {
            "id": "r-p1-c12",
            "front": "What four things should you check on every gap-fill answer?",
            "back": "1) It fits the word limit. 2) It is spelled exactly as in the passage. 3) It is grammatically correct in the sentence. 4) It answers the question, not just matches a nearby word.",
            "kind": "checklist",
            "ref": "Exam essentials · Gap fills",
            "source": "exam-essentials"
          },
          {
            "id": "g-r-p1-c1",
            "front": "What is the reading test structure and time rule?",
            "back": "Three passages of increasing difficulty, 40 questions, 60 minutes, no extra transfer time. Time is limited, so don’t get stuck on any one difficult question.",
            "kind": "timing",
            "ref": "Guide · Slide 114",
            "source": "guide"
          },
          {
            "id": "g-r-p1-c2",
            "front": "Which question types give you answers in text order?",
            "back": "Short Answer, Sentence Completion, True/False/Not Given, Yes/No/Not Given and Matching Sentences. Find the first answer, then continue forward through the text.",
            "kind": "strategy",
            "ref": "Guide · Slide 124",
            "source": "guide"
          },
          {
            "id": "g-r-p1-c3",
            "front": "Why should you lower your speed after scanning?",
            "back": "Scanning only locates the area; close reading is what establishes the exact answer. Read the relevant sentence/paragraph in detail and check it answers the whole question.",
            "kind": "strategy",
            "ref": "Guide · Slide 145",
            "source": "guide"
          },
          {
            "id": "g-r-p1-c4",
            "front": "What are the common mistakes in Short Answer Questions?",
            "back": "Going over the word limit, ignoring synonyms/paraphrases, reading every word instead of skimming and scanning, and panicking at an unknown word.",
            "kind": "trap",
            "ref": "Guide · Slide 117",
            "source": "guide"
          },
          {
            "id": "g-r-p1-c5",
            "front": "What are the common mistakes in Table Completion?",
            "back": "Not reading instructions carefully, going over the word limit, changing the word form from the text, and spelling errors.",
            "kind": "trap",
            "ref": "Guide · Slide 140",
            "source": "guide"
          }
        ]
      },
      "2": {
        "label": "Passage 2",
        "tagline": "Headings and matching: use a strategy, spend about 20 minutes.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "r-p2-n1",
            "title": "Budget about 20 minutes",
            "text": "Passage 2 is usually harder than Passage 1 but more factual than Passage 3. Give it around 20 minutes and move on even if one answer is unresolved.",
            "kind": "timing",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "r-p2-n2",
            "title": "Headings: your heading, then the options",
            "text": "For matching headings, skim each paragraph and write your own heading before reading the options. Then read the official headings, highlight key words and make sure you understand them.",
            "kind": "strategy",
            "ref": "06:20:43 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p2-n3",
            "title": "Match the obvious ones, then focus",
            "text": "About half the headings can usually be matched immediately. Do those first, then write possible options beside the remaining paragraphs and spend all your attention only on those.",
            "kind": "strategy",
            "ref": "06:23:00 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p2-n4",
            "title": "Main idea, not a single word",
            "text": "A repeated word in a heading is a clue, not proof. Check that the heading summarises the paragraph's main idea, not just one word that happens to appear in it.",
            "kind": "trap",
            "ref": "06:22:35 · Reading Strategy",
            "source": "applied"
          },
          {
            "id": "r-p2-n5",
            "title": "Matching names: scan the name",
            "text": "For matching names or features, scan for the name first, then close-read the claim attached to it. Names can repeat and answers usually do not follow text order, so treat each match separately.",
            "kind": "strategy",
            "ref": "06:01:00 · Reading Skills",
            "source": "applied"
          },
          {
            "id": "r-p2-n6",
            "title": "Close-read when adjectives mislead",
            "text": "A negative adjective may describe the original, not the thing asked about. Read the whole sentence to see what the writer is actually judging before choosing.",
            "kind": "trap",
            "ref": "05:58:01 · Reading Skills",
            "source": "applied"
          },
          {
            "id": "r-p2-n7",
            "title": "Unknown word? Guess from context",
            "text": "Do not stop for a dictionary: guess the word's meaning from the sentence, paragraph and title. IELTS guarantees words you do not know, so context-guessing is a test-day skill.",
            "kind": "language",
            "ref": "05:41:46 · The Importance of Vocabulary",
            "source": "video"
          },
          {
            "id": "r-p2-n8",
            "title": "Not Given is not False",
            "text": "FALSE contradicts a stated fact; NOT GIVEN adds something the passage neither confirms nor denies. Ask: 'Does the text say the opposite, or does it simply not say?'",
            "kind": "trap",
            "ref": "Exam essentials · T/F/NG",
            "source": "exam-essentials"
          },
          {
            "id": "r-p2-n9",
            "title": "Every answer needs evidence",
            "text": "For every T/F/NG or Y/N/NG answer, point to the words in the text that justify it. If you cannot point to a line, you are guessing: mark the item for review.",
            "kind": "checklist",
            "ref": "Exam essentials · Evidence",
            "source": "exam-essentials"
          },
          {
            "id": "r-p2-n10",
            "title": "Spend time where the marks are",
            "text": "Do not let one stubborn heading cost you three easy questions. Skip it, finish the rest of Passage 2, then return with the time left.",
            "kind": "timing",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "g-r-p2-n1",
            "title": "Matching Headings: tackle it first",
            "text": "If headings appear, do them before other question types — it makes you familiar with the text. You do not need every word; focus on paragraph meaning.",
            "kind": "strategy",
            "ref": "Guide · Slide 133",
            "source": "guide"
          },
          {
            "id": "g-r-p2-n2",
            "title": "Write your own heading first",
            "text": "Do NOT look at the headings initially. Read the paragraph, then summarise its main idea in 1–2 words of your own. This forces real understanding instead of keyword matching.",
            "kind": "strategy",
            "ref": "Guide · Slide 96",
            "source": "guide"
          },
          {
            "id": "g-r-p2-n3",
            "title": "Match obvious ones, then narrow",
            "text": "Now underline keywords in the real headings and match the obvious ones (usually 60–70%). For the rest, write 2–3 possible headings, close read the paragraph and decide with evidence.",
            "kind": "strategy",
            "ref": "Guide · Slide 97",
            "source": "guide"
          },
          {
            "id": "g-r-p2-n4",
            "title": "Matching Information: do it last",
            "text": "It requires scanning the whole text for specific details, not the main idea. Do other question types first to become familiar with the passage, then target names, places and numbers.",
            "kind": "timing",
            "ref": "Guide · Slide 139",
            "source": "guide"
          },
          {
            "id": "g-r-p2-n5",
            "title": "Matching Names: unique names first",
            "text": "Scan and underline every name; names appearing only once are easier. Read around each name for their opinion/research findings and cross off statements as you use them. Names may be shortened.",
            "kind": "strategy",
            "ref": "Guide · Slide 137",
            "source": "guide"
          },
          {
            "id": "g-r-p2-n6",
            "title": "Watch approximations and synonyms",
            "text": "Matching Information often paraphrases numbers: “34%” in the statement may be “just over a third” or “about a third” in the text. Paraphrase the statement first.",
            "kind": "trap",
            "ref": "Guide · Slide 139",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "r-p2-c1",
            "front": "Describe the simplified matching-headings strategy from the video, step by step.",
            "back": "1) Skim the text and create your own heading for each paragraph. 2) Read the headings, understand them and highlight key words. 3) Match the obvious headings immediately. 4) Write possible headings beside the remaining paragraphs and focus only on those. 5) Decide.",
            "kind": "strategy",
            "ref": "06:20:43 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p2-c2",
            "front": "Why look at the text before the headings in matching headings?",
            "back": "The task tests whether you can grasp each paragraph's general meaning quickly. Reading the options first slows you down, creates confusion and can lead to false conclusions; making your own heading makes the match much clearer.",
            "kind": "strategy",
            "ref": "06:21:04 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p2-c3",
            "front": "What skill is matching headings mainly testing?",
            "back": "The ability to skim a paragraph and quickly understand its general meaning, which is why skimming is the first step, not scanning.",
            "kind": "strategy",
            "ref": "06:02:58 · Reading Skills",
            "source": "video"
          },
          {
            "id": "r-p2-c4",
            "front": "Why do matching-headings options often feel obvious once you have written your own headings?",
            "back": "Writing the heading forces you to capture the paragraph's core idea. When you read the official options, the one expressing the same idea (e.g., soundtrack ↔ songs, melodic, lyrical) is often a near-exact match.",
            "kind": "strategy",
            "ref": "06:22:00 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p2-c5",
            "front": "What is the difference between FALSE and NOT GIVEN?",
            "back": "FALSE: the passage states information that contradicts the statement. NOT GIVEN: the passage contains no information that confirms or contradicts it, so you cannot tell from the text.",
            "kind": "trap",
            "ref": "Exam essentials · T/F/NG",
            "source": "exam-essentials"
          },
          {
            "id": "r-p2-c6",
            "front": "How do Y/N/NG questions differ from T/F/NG?",
            "back": "T/F/NG checks whether facts match the passage; Y/N/NG checks whether the statement matches the writer's views or claims. Look for opinions, evaluative language and the writer's own position.",
            "kind": "strategy",
            "ref": "Exam essentials · Y/N/NG",
            "source": "exam-essentials"
          },
          {
            "id": "r-p2-c7",
            "front": "In matching features, why can't you assume answer 15 comes after answer 14 in the text?",
            "back": "Matching features usually does not follow text order, and a name or category may be used more than once. Treat each item as a fresh scan: find the name, close-read the attached claim, match it.",
            "kind": "trap",
            "ref": "Exam essentials · Matching features",
            "source": "exam-essentials"
          },
          {
            "id": "r-p2-c8",
            "front": "A sentence in Passage 2 contains 'charmless' and 'hard'. Why isn't that enough to answer the question?",
            "back": "Those words might describe something other than what the question asks about; in the video they could have described the 1960s original. Only close reading the full sentence shows who is being judged.",
            "kind": "trap",
            "ref": "05:58:01 · Reading Skills",
            "source": "video"
          },
          {
            "id": "r-p2-c9",
            "front": "What should you do when you meet an unfamiliar word while answering a Passage 2 question?",
            "back": "Guess its meaning from the surrounding words, the paragraph and the title, then keep going and compare with a dictionary afterwards. This is a skill you will need on test day.",
            "kind": "language",
            "ref": "05:41:46 · The Importance of Vocabulary",
            "source": "video"
          },
          {
            "id": "r-p2-c10",
            "front": "How much time should Passage 2 get, and what do you do if a heading is still unresolved?",
            "back": "About 20 minutes. Write your best guess, flag it and move on; return only after the remaining answers are secured.",
            "kind": "timing",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "r-p2-c11",
            "front": "In summary completion with a box of words, what is the trap?",
            "back": "The words are often paraphrased or look similar; grammar and collocation decide between them. Check that the word's part of speech fits the gap, then re-read the completed sentence.",
            "kind": "trap",
            "ref": "Exam essentials · Summary completion",
            "source": "exam-essentials"
          },
          {
            "id": "r-p2-c12",
            "front": "Contrast the skill sequence for T/F/NG with matching headings.",
            "back": "T/F/NG: understand the question → scan for location → close-read → decide. Matching headings: skim the text and make your own headings first → read the headings → close-read → decide. Headings starts with the text; T/F/NG starts with the question.",
            "kind": "strategy",
            "ref": "06:02:49 · Reading Skills",
            "source": "video"
          },
          {
            "id": "g-r-p2-c1",
            "front": "What is the wrong way to do Matching Headings?",
            "back": "Read all headings first (similar options confuse you), read only the first 1–2 sentences (main idea often comes later), match immediately or read every word, then run out of time and guess.",
            "kind": "trap",
            "ref": "Guide · Slide 94",
            "source": "guide"
          },
          {
            "id": "g-r-p2-c2",
            "front": "What are the six steps for Matching Headings in Reading?",
            "back": "1) Ignore headings; 2) read each paragraph fully; 3) write your own 1–2 word heading; 4) now read headings and underline keywords; 5) match obvious ones; 6) for the rest, note 2–3 possibilities, close read and decide with evidence.",
            "kind": "strategy",
            "ref": "Guide · Slide 98",
            "source": "guide"
          },
          {
            "id": "g-r-p2-c3",
            "front": "What should you do if headings in Matching Headings look nearly identical?",
            "back": "Don’t rush. Match the obvious ones first, then compare the similar headings carefully against your own summary and close read the paragraph for evidence.",
            "kind": "strategy",
            "ref": "Guide · Slide 133",
            "source": "guide"
          },
          {
            "id": "g-r-p2-c4",
            "front": "When should you do Matching Information to Paragraphs, and how?",
            "back": "Last. Focus on names, places and numbers in the statements, paraphrase each statement, skim the text, scan for synonyms in likely paragraphs and verify carefully. Not every paragraph has an answer.",
            "kind": "strategy",
            "ref": "Guide · Slide 139",
            "source": "guide"
          },
          {
            "id": "g-r-p2-c5",
            "front": "What are the three cautions when matching a number in Matching Information?",
            "back": "The text may paraphrase with fractions or approximations (e.g. 34% = just over a third / about a third), so look for synonyms and verify meaning rather than only digits.",
            "kind": "trap",
            "ref": "Guide · Slide 139",
            "source": "guide"
          },
          {
            "id": "g-r-p2-c6",
            "front": "How do you match names to statements efficiently?",
            "back": "Underline all occurrences of the names, start with names that appear only once, read the text around each name for what they said/researched, and cross off used statements. Names may appear as only first or last name.",
            "kind": "strategy",
            "ref": "Guide · Slide 137",
            "source": "guide"
          },
          {
            "id": "g-r-p2-c7",
            "front": "What should you do for Matching Sentences?",
            "back": "Read the incomplete sentences first, underline keywords (names, places, dates), predict endings before looking at options, eliminate impossible endings using grammar/collocations/meaning, then locate and verify in text order.",
            "kind": "strategy",
            "ref": "Guide · Slide 124",
            "source": "guide"
          }
        ]
      },
      "3": {
        "label": "Passage 3",
        "tagline": "Beat the argument and the clock: opinions, inference, elimination.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "r-p3-n1",
            "title": "Passage 3 is an argument",
            "text": "Passage 3 is usually the most abstract and opinion-heavy passage. Expect the writer's viewpoint, examples and counter-arguments, not just neutral facts.",
            "kind": "structure",
            "ref": "Exam essentials · Passage 3",
            "source": "exam-essentials"
          },
          {
            "id": "r-p3-n2",
            "title": "Save the most time for P3",
            "text": "Plan about 23 minutes for Passage 3. If you are short of time, do the easier question sets first and never leave blanks.",
            "kind": "timing",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "r-p3-n3",
            "title": "Understand the question before reading",
            "text": "Spend a few seconds working out exactly what each question asks before hunting in the text. If you do not understand the question, you cannot find the answer.",
            "kind": "strategy",
            "ref": "05:59:32 · Reading Skills",
            "source": "video"
          },
          {
            "id": "r-p3-n4",
            "title": "Deciding is a separate step",
            "text": "Close reading shows what the text says; drawing a conclusion means comparing that with each option and eliminating the ones that do not fit. Treat it as a separate, deliberate move.",
            "kind": "strategy",
            "ref": "06:01:15 · Reading Skills",
            "source": "video"
          },
          {
            "id": "r-p3-n5",
            "title": "Y/N/NG checks the writer's claim",
            "text": "For Y/N/NG, the statement must match the writer's opinion, not just a fact in the text. A true fact that is not the writer's view does not make the answer YES.",
            "kind": "strategy",
            "ref": "Exam essentials · Y/N/NG",
            "source": "exam-essentials"
          },
          {
            "id": "r-p3-n6",
            "title": "Extreme wording is a red flag",
            "text": "Options with all, always, never, only, must or completely are usually overstatements. Compare them with the careful, qualified wording of academic texts.",
            "kind": "trap",
            "ref": "Exam essentials · Multiple choice",
            "source": "exam-essentials"
          },
          {
            "id": "r-p3-n7",
            "title": "Each question type resets you",
            "text": "When the question type changes mid-passage, switch strategy completely. Every type tests different sub-skills and is constructed differently.",
            "kind": "strategy",
            "ref": "06:17:19 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p3-n8",
            "title": "Protect marks from the clock",
            "text": "Running out of time is the typical reading-test fear, and most candidates do. A rehearsed strategy for each type is what buys back minutes.",
            "kind": "timing",
            "ref": "06:19:22 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p3-n9",
            "title": "Guess, don't freeze, on hard items",
            "text": "One abstract question can swallow five minutes. Choose your best answer, flag it and move on; an early guess beats an unanswered question.",
            "kind": "mindset",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "r-p3-n10",
            "title": "Correct answers are paraphrased",
            "text": "Three options in a multiple-choice question can look almost the same. The right answer is decided by the exact meaning of the words and the paraphrase that matches the text.",
            "kind": "language",
            "ref": "05:35:22 · The Importance of Vocabulary",
            "source": "video"
          },
          {
            "id": "g-r-p3-n1",
            "title": "Facts vs opinions: T/F/NG vs Y/N/NG",
            "text": "T/F/NG checks whether facts/information agree with the text. Y/N/NG checks the writer’s opinion (in a section or the whole text). Always confirm which one the instructions ask for.",
            "kind": "trap",
            "ref": "Guide · Slide 127",
            "source": "guide"
          },
          {
            "id": "g-r-p3-n2",
            "title": "NOT GIVEN means absent, not hard to find",
            "text": "If the text neither confirms nor contradicts the statement, it is Not Given. If you cannot find it after a reasonable search, choose Not Given and move on.",
            "kind": "strategy",
            "ref": "Guide · Slide 128",
            "source": "guide"
          },
          {
            "id": "g-r-p3-n3",
            "title": "Qualifiers decide T/F/NG",
            "text": "Watch “some, all, mainly, often, always” and other qualifying words. A small change in a qualifier can turn a True statement into False or Not Given.",
            "kind": "trap",
            "ref": "Guide · Slide 129",
            "source": "guide"
          },
          {
            "id": "g-r-p3-n4",
            "title": "Use only the text, never outside knowledge",
            "text": "Do not bring in what you know about the topic; base T/F/NG and Y/N/NG answers solely on the passage. For Y/N/NG ignore facts and other people’s opinions in the text.",
            "kind": "trap",
            "ref": "Guide · Slide 131",
            "source": "guide"
          },
          {
            "id": "g-r-p3-n5",
            "title": "Multiple choice: eliminate distractors",
            "text": "Locate the relevant part, read it closely and ask how each option could be wrong. Watch qualifying words that create distractors. Try to narrow choices to 2–3 and always write an answer.",
            "kind": "strategy",
            "ref": "Guide · Slide 120",
            "source": "guide"
          },
          {
            "id": "g-r-p3-n6",
            "title": "Diagrams and processes: don’t over-focus",
            "text": "Study the diagram briefly, notice existing labels and keywords, predict word types and scan for the paragraphs containing the information. Do the easiest labels first and check word limit/spelling.",
            "kind": "strategy",
            "ref": "Guide · Slide 135",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "r-p3-c1",
            "front": "How should the 60 minutes be split across the three passages?",
            "back": "No extra transfer time is given, so budget within 60 minutes: about 16–17 minutes for Passage 1, 20 for Passage 2 and 23 for Passage 3. Do not let one passage consume another's time.",
            "kind": "timing",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "r-p3-c2",
            "front": "What is the essential difference between T/F/NG and Y/N/NG?",
            "back": "T/F/NG tests facts (True = matches the passage, False = contradicts). Y/N/NG tests opinions (Yes = agrees with the writer's view, No = contradicts it, Not Given = the writer does not say).",
            "kind": "strategy",
            "ref": "Exam essentials · Y/N/NG",
            "source": "exam-essentials"
          },
          {
            "id": "r-p3-c3",
            "front": "What is the first step for matching headings, and why?",
            "back": "Skim the text and write your own heading for each paragraph before reading the options, because the task tests fast understanding of each paragraph's main idea. The options come second.",
            "kind": "strategy",
            "ref": "06:20:43 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p3-c4",
            "front": "Three multiple-choice options look almost identical in meaning. What decides the answer?",
            "back": "Vocabulary: understanding the difference in meaning between the option words and matching that to the passage. This is the third job of vocabulary, helping you decide the answer.",
            "kind": "language",
            "ref": "05:35:22 · The Importance of Vocabulary",
            "source": "video"
          },
          {
            "id": "r-p3-c5",
            "front": "Why is 'drawing a conclusion' treated as a separate reading skill?",
            "back": "Close reading tells you what the text says; deciding the answer means judging the options against that meaning and committing to one. It happens fast, but it is a distinct thought process.",
            "kind": "strategy",
            "ref": "06:01:15 · Reading Skills",
            "source": "video"
          },
          {
            "id": "r-p3-c6",
            "front": "What goes wrong if you start scanning before you understand the question?",
            "back": "You do not know what to look for, so you hunt for words rather than meaning and fall for paraphrased options. Understanding the question is one of the five skills and comes first for T/F/NG and multiple choice.",
            "kind": "trap",
            "ref": "05:59:32 · Reading Skills",
            "source": "video"
          },
          {
            "id": "r-p3-c7",
            "front": "Why do candidates run out of time on Reading, and what does the video say fixes it?",
            "back": "Most candidates run out of time. A rehearsed step-by-step strategy for each question type saves a huge amount of time because you know exactly what to do instead of deciding from scratch.",
            "kind": "timing",
            "ref": "06:19:17 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p3-c8",
            "front": "Why can't one strategy cover every question type?",
            "back": "Each IELTS type tests different sub-skills, is constructed differently and is structured in a different order. A single 'skim, scan, find the answer' method misses understanding the question, synonyms and deciding.",
            "kind": "strategy",
            "ref": "06:17:19 · Reading Strategy",
            "source": "video"
          },
          {
            "id": "r-p3-c9",
            "front": "In a Y/N/NG about the writer's view, which language signals should you look for?",
            "back": "Evaluative adjectives and adverbs, opinion verbs (argue, claim, suggest), modal verbs (may, should, must) and the opening or concluding sentences where the writer states a position.",
            "kind": "strategy",
            "ref": "Exam essentials · Y/N/NG",
            "source": "exam-essentials"
          },
          {
            "id": "r-p3-c10",
            "front": "How do you eliminate options in a Passage 3 multiple-choice question?",
            "back": "Reject options that contradict the text, add information the text does not give, or overstate it with words like always, never, only or all. Then choose between the survivors using exact meaning from the passage.",
            "kind": "strategy",
            "ref": "Exam essentials · Multiple choice",
            "source": "exam-essentials"
          },
          {
            "id": "r-p3-c11",
            "front": "What should you do if an unknown abstract word blocks a Passage 3 question?",
            "back": "Guess from context: the sentence, paragraph, title and the question's synonyms. Do not reach for a dictionary in a test; context-guessing is explicitly a skill you need on test day.",
            "kind": "language",
            "ref": "05:41:46 · The Importance of Vocabulary",
            "source": "video"
          },
          {
            "id": "r-p3-c12",
            "front": "You have four minutes left, Passage 3 has five unanswered questions and the type is unfamiliar. What is the plan?",
            "back": "Do not panic or read everything. For gap fills, scan for a fitting word; for MC, eliminate extremes; for T/F/NG, use the option best supported by a keyword you can find. Answer all five: blanks guarantee zero.",
            "kind": "timing",
            "ref": "Exam essentials · Timing",
            "source": "exam-essentials"
          },
          {
            "id": "g-r-p3-c1",
            "front": "What is the difference between T/F/NG and Y/N/NG?",
            "back": "T/F/NG checks facts/information (True = agrees/confirms, False = contradicts, Not Given = absent). Y/N/NG checks the writer’s opinion (Yes/No/Not Given). Check the instructions first.",
            "kind": "trap",
            "ref": "Guide · Slide 131",
            "source": "guide"
          },
          {
            "id": "g-r-p3-c2",
            "front": "What common mistakes do students make with Not Given?",
            "back": "They think Not Given means “hard to find”; they waste time trying to prove absence, focus on keywords instead of meaning, or use outside knowledge instead of the text.",
            "kind": "trap",
            "ref": "Guide · Slide 128",
            "source": "guide"
          },
          {
            "id": "g-r-p3-c3",
            "front": "How should you handle qualifiers in T/F/NG?",
            "back": "Mark and check words such as some, all, mainly, often, always. Compare them precisely with the text — a stronger or weaker qualifier may make the statement False.",
            "kind": "trap",
            "ref": "Guide · Slide 129",
            "source": "guide"
          },
          {
            "id": "g-r-p3-c4",
            "front": "Why is “No” in Y/N/NG a clear contradiction?",
            "back": "“No” means the statement contradicts the writer’s opinion — not just slightly different. Look for opinion markers (in my opinion, I believe, comparatives/superlatives) and follow text order.",
            "kind": "strategy",
            "ref": "Guide · Slide 131",
            "source": "guide"
          },
          {
            "id": "g-r-p3-c5",
            "front": "What is the strategy for Reading Multiple Choice?",
            "back": "Read questions first, skim the text, underline keywords in questions and options, think of synonyms, predict the answer, locate and analyze each option for why it is wrong. Always answer — guess if needed.",
            "kind": "strategy",
            "ref": "Guide · Slide 120",
            "source": "guide"
          },
          {
            "id": "g-r-p3-c6",
            "front": "What problems do Labelling a Diagram questions cause?",
            "back": "Focusing too long on the diagram, failing to locate relevant paragraphs, exceeding the word limit, spelling mistakes, or getting stuck on one label. Do easiest ones first and check word limit.",
            "kind": "trap",
            "ref": "Guide · Slide 134",
            "source": "guide"
          },
          {
            "id": "g-r-p3-c7",
            "front": "What does the guide say about words you have never seen before?",
            "back": "There will always be new words: decide if the word is needed for the answer, guess meaning from context, analyse its form, think of a synonym, and move on if it blocks you.",
            "kind": "strategy",
            "ref": "Guide · Slide 146",
            "source": "guide"
          }
        ]
      }
    }
  },
  "writing": {
    "label": "Writing",
    "overview": {
      "notes": [
        {
          "id": "w-o-n1",
          "title": "Keep it simple to score higher",
          "text": "The simpler your ideas and sentences, the clearer your essay — and clarity is what earns higher marks. There are no extra marks for complex ideas, only for relevant ones that answer the question.",
          "kind": "mindset",
          "ref": "00:41:48 · Task 2 Question Analysis",
          "source": "video"
        },
        {
          "id": "w-o-n2",
          "title": "It's a thinking and writing test",
          "text": "Don't open your paper and start writing. Dedicate the first minutes to understanding the question, deciding your answer, generating ideas and planning — thinking and planning is like having Google Maps for your essay.",
          "kind": "strategy",
          "ref": "00:36:21 · Task 2 Question Analysis",
          "source": "video"
        },
        {
          "id": "w-o-n3",
          "title": "Write for the reader, always",
          "text": "The purpose of writing is to communicate clearly. Before adding anything, ask: does this help the examiner understand my answer? Helping the reader is the thread behind introductions, topic sentences, explanations and conclusions.",
          "kind": "mindset",
          "ref": "01:33:03 · Topic Sentences",
          "source": "video"
        },
        {
          "id": "w-o-n4",
          "title": "Answer the question, not the topic",
          "text": "The task is not 'write everything you know about X'. It is 'respond to the specific question being asked'. Use the instruction words to decide what to do, then do exactly that.",
          "kind": "strategy",
          "ref": "02:08:43 · Feedback 2",
          "source": "video"
        },
        {
          "id": "w-o-n5",
          "title": "Big words can cost marks",
          "text": "Showing off vocabulary backfires: words you don't fully understand lower your task achievement, coherence, vocabulary and possibly grammar scores. Use vocabulary accurately and appropriately, not impressively.",
          "kind": "trap",
          "ref": "02:09:03 · Feedback 2",
          "source": "video"
        },
        {
          "id": "w-o-n6",
          "title": "Work on weaknesses, not strengths",
          "text": "When using practice materials, choose the technique that targets your biggest weakness. Don't spend time on what you're already comfortable with — that's the fastest route to the score you need.",
          "kind": "strategy",
          "ref": "00:08:00 · Sample Essay Dos",
          "source": "video"
        },
        {
          "id": "w-o-n7",
          "title": "Know the Writing score split",
          "text": "Writing has two tasks in 60 minutes: Task 1 (at least 150 words, about 20 minutes) and Task 2 (at least 250 words, about 40 minutes). Task 2 carries about twice the weight, so protect its time.",
          "kind": "timing",
          "ref": "",
          "source": "exam-essentials"
        },
        {
          "id": "w-o-n8",
          "title": "Aim for clear, not perfect",
          "text": "You probably need Band 7, not the level of a native-speaker teacher. Don't compare your vocabulary to advanced models — compare your paraphrasing, structure, idea development, grammar accuracy and how directly you answer.",
          "kind": "mindset",
          "ref": "03:25:27 · Final Feedback and Live Demo",
          "source": "video"
        },
        {
          "id": "w-o-n9",
          "title": "Use feedback as a loop",
          "text": "Improvement comes from acting on feedback: understand it, think about how it applies to your work, apply it, adapt your work, then repeat the cycle.",
          "kind": "strategy",
          "ref": "01:12:21 · Feedback 1",
          "source": "video"
        },
        {
          "id": "g-w-o-n1",
          "title": "Task 2 = two-thirds of Writing",
          "text": "Writing Task 2 carries twice the weight of Task 1, so it is the most significant part of the writing score. Give it the time and planning it deserves.",
          "kind": "structure",
          "ref": "Guide · Slide 177",
          "source": "guide"
        },
        {
          "id": "g-w-o-n2",
          "title": "Three problems that lose marks",
          "text": "1) Misunderstanding the question and writing everything about the topic; 2) poor or overcomplicated structure; 3) weak paragraph development — the biggest mark-loser.",
          "kind": "trap",
          "ref": "Guide · Slide 179",
          "source": "guide"
        },
        {
          "id": "g-w-o-n3",
          "title": "One simple four-paragraph structure",
          "text": "Introduction (paraphrase + answer), Main Body 1 (idea 1 + explanation + example), Main Body 2 (idea 2 + explanation + example), Conclusion (summarise + answer). Don’t overcomplicate it.",
          "kind": "structure",
          "ref": "Guide · Slide 184",
          "source": "guide"
        },
        {
          "id": "g-w-o-n4",
          "title": "Birthday Cake paragraph strategy",
          "text": "Layer 1 “cake” = main idea; Layer 2 “icing” = explanation of why/how/implications; Layer 3 “decorations” = specific example. Every body paragraph needs all three, in that order.",
          "kind": "structure",
          "ref": "Guide · Slide 187",
          "source": "guide"
        },
        {
          "id": "g-w-o-n5",
          "title": "Five minutes planning saves fifteen",
          "text": "Never skip pre-writing. Read carefully, identify the question type and plan exactly two main ideas before you write a single word.",
          "kind": "timing",
          "ref": "Guide · Slide 190",
          "source": "guide"
        },
        {
          "id": "g-w-o-n6",
          "title": "Structures are templates, not formulas",
          "text": "Choose the structure that matches the essay type, then generate your own ideas and language. Quality over speed: one excellent essay beats ten rushed mediocre ones.",
          "kind": "strategy",
          "ref": "Guide · Slide 206",
          "source": "guide"
        },
        {
          "id": "g-w-o-n7",
          "title": "Use the checklists before you finish",
          "text": "Check introduction paraphrases the question, topic sentences match the main ideas, paragraphs contain all three layers, spelling/meaning/grammar are correct — then move to Task 1.",
          "kind": "checklist",
          "ref": "Guide · Slide 202",
          "source": "guide"
        }
      ],
      "cards": [
        {
          "id": "w-o-c1",
          "front": "Why does the video describe IELTS Writing as 'a thinking and writing test'?",
          "back": "Because your essay is a reflection of your thinking: students who are confused about what they think write confusing essays, while clear thinkers write clear, easy-to-understand ones. So analyse, decide and plan before you write a word.",
          "kind": "mindset",
          "ref": "00:36:21 · Task 2 Question Analysis",
          "source": "video"
        },
        {
          "id": "w-o-c2",
          "front": "What happens if you only read lots of band 8/9 sample essays?",
          "back": "Nothing much — passive reading is not osmosis. You must actively dissect samples (cover the essay and generate ideas, write your own explanations, analyse structure, hunt for errors) to turn them into a higher score.",
          "kind": "trap",
          "ref": "00:02:28 · Sample Essay Don'ts",
          "source": "video"
        },
        {
          "id": "w-o-c3",
          "front": "Why do many students misjudge essay quality?",
          "back": "Band 6 essays often contain complicated words and complex language, which looks impressive; band 9 essays are actually simple, clear and easy to understand. Students shown unlabelled essays tended to rate the band 6 as band 9 and the band 9 as band 6.",
          "kind": "trap",
          "ref": "00:03:52 · Sample Essay Don'ts",
          "source": "video"
        },
        {
          "id": "w-o-c4",
          "front": "What did the video say about complex or 'amazing' ideas?",
          "back": "There are no extra marks for amazing or complicated ideas. Marks come from ideas that are relevant, answer the exact question and are developed well. The most obvious, simple ideas are easiest to explain — and usually score best.",
          "kind": "mindset",
          "ref": "00:46:30 · Task 2 Idea Generation",
          "source": "video"
        },
        {
          "id": "w-o-c5",
          "front": "What are the four marking criteria and their weight, as given in the video?",
          "back": "Task response/achievement (25%), coherence and cohesion (25%), vocabulary (25%) and grammar (25%). All four carry equal weight — so showing off vocabulary alone cannot lift your score.",
          "kind": "structure",
          "ref": "02:09:11 · Feedback 2",
          "source": "video"
        },
        {
          "id": "w-o-c6",
          "front": "How should the 60 minutes be divided between Task 1 and Task 2?",
          "back": "Spend about 20 minutes on Task 1 (minimum 150 words) and about 40 minutes on Task 2 (minimum 250 words). Task 2 is worth roughly twice as much, so do it second but never let it eat Task 1's time.",
          "kind": "timing",
          "ref": "",
          "source": "exam-essentials"
        },
        {
          "id": "w-o-c7",
          "front": "If you follow only one writing rule, what should it be?",
          "back": "Make it easy for the reader. Make your main points, how they answer the question, and your structure easy to understand — that is what good writing is.",
          "kind": "mindset",
          "ref": "02:05:40 · Feedback 2",
          "source": "video"
        },
        {
          "id": "w-o-c8",
          "front": "Why is 'time management' often the wrong diagnosis?",
          "back": "Most students don't need time-management tips; they need stronger grammar, vocabulary, task response, coherence and proofreading. Like Bolt, they don't need a better watch — they need to run faster. Master the skills and speed follows.",
          "kind": "mindset",
          "ref": "02:38:04 · Proofreading",
          "source": "video"
        },
        {
          "id": "w-o-c9",
          "front": "What five 'don'ts' does the video list for using sample essays?",
          "back": "Don't use fake 'band 9' samples; don't just read them passively; don't try to prove you're better than the writer; don't copy phrases or chunks to memorise; and never copy a whole essay into your answer on test day.",
          "kind": "trap",
          "ref": "00:01:46 · Sample Essay Don'ts",
          "source": "video"
        },
        {
          "id": "w-o-c10",
          "front": "Why is IELTS not 'a memorisation test'?",
          "back": "Examiners know students try to memorise samples, so the test is designed as a writing and thinking test: it requires you to analyse, evaluate, create ideas, explain them and respond to the specific question — none of which memorised chunks can do.",
          "kind": "trap",
          "ref": "02:06:08 · Feedback 2",
          "source": "video"
        },
        {
          "id": "g-w-o-c1",
          "front": "How much of the Writing score does Task 2 carry?",
          "back": "Two-thirds (about 67%) of the overall Writing score — it is weighted twice as heavily as Task 1.",
          "kind": "structure",
          "ref": "Guide · Slide 177",
          "source": "guide"
        },
        {
          "id": "g-w-o-c2",
          "front": "What are the three biggest Task 2 problems the guide identifies?",
          "back": "1) Misunderstanding the question and writing generally about the topic; 2) poor essay structure; 3) weak paragraph development (not explaining ideas or using irrelevant examples).",
          "kind": "trap",
          "ref": "Guide · Slide 179",
          "source": "guide"
        },
        {
          "id": "g-w-o-c3",
          "front": "What is the simple four-paragraph Task 2 structure?",
          "back": "Introduction: paraphrase the question and state your answer/position. Main Body 1: first main idea + explanation + example. Main Body 2: second main idea + explanation + example. Conclusion: summarise main ideas and restate your answer.",
          "kind": "structure",
          "ref": "Guide · Slide 184",
          "source": "guide"
        },
        {
          "id": "g-w-o-c4",
          "front": "What is the Birthday Cake Strategy for body paragraphs?",
          "back": "Three layers: Layer 1 “the cake” = main idea; Layer 2 “the icing” = explanation (why it matters, connections, implications); Layer 3 “the decorations” = a specific example/evidence. Never skip the explanation.",
          "kind": "structure",
          "ref": "Guide · Slide 187",
          "source": "guide"
        },
        {
          "id": "g-w-o-c5",
          "front": "Why should you never skip the planning phase?",
          "back": "Five minutes of planning saves fifteen minutes of confused, unfocused writing: read carefully, identify the question type and plan exactly two main ideas.",
          "kind": "timing",
          "ref": "Guide · Slide 190",
          "source": "guide"
        },
        {
          "id": "g-w-o-c6",
          "front": "What are the four common paragraph-development mistakes?",
          "back": "Jumping to the next idea before developing the current one; irrelevant examples; cramming three or four ideas into one paragraph; missing explanation (idea + example with no “why/how”).",
          "kind": "trap",
          "ref": "Guide · Slide 188",
          "source": "guide"
        },
        {
          "id": "g-w-o-c7",
          "front": "Why does the guide say structures are templates, not formulas?",
          "back": "The structure organises your thinking and ensures you include what examiners expect, but you still need your own ideas, your own language, and genuine practice; it cannot replace grammar or vocabulary.",
          "kind": "mindset",
          "ref": "Guide · Slide 206",
          "source": "guide"
        },
        {
          "id": "g-w-o-c8",
          "front": "What does the final checklist/flow cover after writing the essay?",
          "back": "Look back at your introduction to write your conclusion; vary repeated vocabulary; replace lower-level words with higher-level ones where accurate; correct grammar mistakes; then move to Task 1.",
          "kind": "checklist",
          "ref": "Guide · Slide 212",
          "source": "guide"
        }
      ]
    },
    "parts": {
      "1": {
        "label": "Task 1",
        "tagline": "Describe the visual accurately in about 20 minutes — overview first, key data second, no opinions.",
        "coverage": "exam-essentials",
        "notes": [
          {
            "id": "w-1-n1",
            "title": "Own the 20-minute Task 1 slot",
            "text": "Spend about 20 minutes: 3–5 minutes reading the visual and planning, then 15 minutes writing and checking. Aim for 150–200 words — enough to cover the key features, not every data point.",
            "kind": "timing",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-n2",
            "title": "Use the four-paragraph frame",
            "text": "Introduction (paraphrase what the visual shows) → Overview (2–3 main features) → Body 1 (key details, group 1) → Body 2 (key details, group 2). Group details by trend or category, not by chart order.",
            "kind": "structure",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-n3",
            "title": "Never skip the overview",
            "text": "Start the overview with 'Overall,' and state the two or three big trends or differences — no specific figures needed. Without a clear overview your Task Achievement score is capped.",
            "kind": "structure",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-n4",
            "title": "Select, don't list",
            "text": "Choose the highest, the lowest, the biggest change and the clearest contrast, then ignore routine figures that add nothing. Examiners reward selection and summary, not transcription.",
            "kind": "strategy",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-n5",
            "title": "Compare, compare, compare",
            "text": "Use comparatives and superlatives (higher than, the largest, twice as many) plus while, whereas, in contrast and compared with. Every body paragraph should make at least one explicit comparison.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-n6",
            "title": "Match language to the visual",
            "text": "Line graph: trends over time. Bar chart: comparisons between categories. Pie chart: proportions. Table: exact figures. Process: passive voice + sequencers. Map: before/after changes with the passive.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-n7",
            "title": "Control the tense",
            "text": "Past dates → past simple. No date or general facts → present simple. Future dates or projections → is predicted/expected/projected to. Keep the tense logic consistent across the whole response.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-n8",
            "title": "Stay factual — no opinions",
            "text": "Report what the visual shows; don't explain causes, give opinions or write 'I think'. No personal examples or recommendations — save all argument and opinion for Task 2.",
            "kind": "trap",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-n9",
            "title": "Be precise with figures",
            "text": "Always attach units (%, million, tonnes, km). Use approximation language (just over, around, nearly, approximately). Say 'the number of' for counts and 'the proportion/percentage of' for shares.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-n10",
            "title": "Final Task 1 check",
            "text": "150+ words? Clear overview? All key features covered? At least two comparisons? Figures and units accurate? Tense consistent? No opinion? Spelling and plurals checked? Then move on to Task 2.",
            "kind": "checklist",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          }
        ],
        "cards": [
          {
            "id": "w-1-c1",
            "front": "What exactly does Academic Writing Task 1 ask you to do?",
            "back": "Describe the information in a graph, chart, table, map, diagram or process in your own words. Write at least 150 words in about 20 minutes: summarise the main features and make comparisons where relevant. Do not give opinions or explanations.",
            "kind": "structure",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c2",
            "front": "What should the Task 1 introduction contain?",
            "back": "A paraphrase of the rubric: what kind of visual it is, what it measures, the categories or groups, the place and the time period. Do not put data or the overview here.",
            "kind": "structure",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c3",
            "front": "What is an overview in Task 1, and why is it essential?",
            "back": "It is a concise statement of the two or three most important trends, differences or stages — no detail or figures needed — often introduced with 'Overall,'. Without it, Task Achievement cannot reach the higher bands.",
            "kind": "structure",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c4",
            "front": "Model overview: a line graph shows car ownership rising in three countries while bicycle ownership falls in one.",
            "back": "'Overall, car ownership increased in all three countries over the period, whereas bicycle ownership declined only in Country C. Country A consistently had the highest rate of car ownership.' Two main features: the general upward trend and the exception.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c5",
            "front": "Which data points should you select for the body paragraphs?",
            "back": "The key features: starting and ending figures for trends, the highest and lowest values, the biggest rises or falls, peaks, crossing points and striking differences between groups. Skip values that don't change the overall picture.",
            "kind": "strategy",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c6",
            "front": "How do you describe the direction and size of a change?",
            "back": "Verbs: rise, climb, soar, fall, decline, plummet, remain stable, level off, fluctuate, peak, hit a low. Nouns: an increase, a decline, a peak. Add degree: sharply, steeply, steadily, slightly, gradually, dramatically.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c7",
            "front": "How do you report proportions in a pie chart or table?",
            "back": "Use shares, not raw counts: 'accounts for 30% of the total', 'makes up nearly a quarter', 'represents the largest share'. Fractions and approximation words (about, just under) help you avoid quoting every figure.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c8",
            "front": "How do you describe a process or diagram?",
            "back": "Cover every stage in order using sequencers (First, Next, Then, After that, Finally) and the passive voice ('the beans are washed and dried'). State the number of stages, the start and end point, and keep the description factual.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c9",
            "front": "How do you describe a map?",
            "back": "Compare the past and present: what was built, removed, extended, converted or replaced. Use the passive ('was converted into a car park') and position language (to the north of the centre, along the coast). Open with the overall change.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c10",
            "front": "Which tense should you use in Task 1?",
            "back": "Past simple for periods that finished. Present simple when no time is given or for general facts. Future forms or projections (is expected/predicted/projected to) for future dates. A timeline spanning eras uses each tense for its period.",
            "kind": "language",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c11",
            "front": "What are the most common Task 1 mistakes?",
            "back": "No overview; describing every data point; giving opinions, causes or 'I think'; copying the rubric; misreading figures or units; wrong tense; 'number of' for percentages; writing under 150 words; no comparisons; forgetting maps and processes need the passive.",
            "kind": "trap",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          },
          {
            "id": "w-1-c12",
            "front": "What is a quick Task 1 checklist before you move on to Task 2?",
            "back": "150+ words; clear overview; key features covered; at least two comparisons; figures and units accurate; consistent tense; no opinion or reasons; formal tone; spelling, plurals and articles checked.",
            "kind": "checklist",
            "ref": "Task 1 essentials",
            "source": "exam-essentials"
          }
        ]
      },
      "2": {
        "label": "Task 2",
        "tagline": "Think, decide, plan, then build the essay paragraph by paragraph — simple, clear and fully developed.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "w-2-n1",
            "title": "Sample essays: five don'ts",
            "text": "Don't use fake 'band 9' samples, don't just read them passively, don't rate yourself above the writers, don't copy phrases to memorise, and never paste a whole essay into your answer. Use real samples for the techniques below.",
            "kind": "trap",
            "ref": "00:01:46 · Sample Essay Don'ts",
            "source": "video"
          },
          {
            "id": "w-2-n2",
            "title": "Mine samples for ideas",
            "text": "Cover the essay, look only at the question, and ask: what is the simplest, most obvious idea? What would 100 people say? Then compare with the essay's main ideas — different is fine if yours are relevant.",
            "kind": "strategy",
            "ref": "00:09:25 · Sample Essay Dos",
            "source": "video"
          },
          {
            "id": "w-2-n3",
            "title": "Four paragraphs, four jobs",
            "text": "For a double question: introduction (= what I'm going to talk about), body 1 (answer to question 1), body 2 (answer to question 2), conclusion (= summary). One main idea per body paragraph.",
            "kind": "structure",
            "ref": "00:31:23 · Essay Structure",
            "source": "video"
          },
          {
            "id": "w-2-n4",
            "title": "Think before the pen moves",
            "text": "Steps 1–4 (analyse, decide your answer, generate ideas, plan) all happen before you write. 'Writing is a reflection of your thinking' — in the test, this thinking stage should take only 1–2 minutes.",
            "kind": "strategy",
            "ref": "00:34:01 · How to Write Introduction",
            "source": "video"
          },
          {
            "id": "w-2-n5",
            "title": "Analyse in three layers",
            "text": "First the general topic (robots/work), then the specific keywords and content (robotics doing work for humans), then the instruction words (give reasons; say positive or negative). Do exactly what the instruction words ask.",
            "kind": "strategy",
            "ref": "00:37:39 · Task 2 Question Analysis",
            "source": "video"
          },
          {
            "id": "w-2-n6",
            "title": "Decide your answer early",
            "text": "Pick one side — ideally the one you can explain and support with examples most easily — before you start writing. Never begin without knowing your answer or change it halfway; that is how essays become a mess.",
            "kind": "mindset",
            "ref": "00:39:43 · Task 2 Question Analysis",
            "source": "video"
          },
          {
            "id": "w-2-n7",
            "title": "Drop brainstorming: use Direct Method",
            "text": "Don't draw mind maps. Ask the question itself a direct question — 'Why is this positive?' — and write the first specific idea that comes. The first, most obvious ideas are usually the best.",
            "kind": "strategy",
            "ref": "00:46:16 · Task 2 Idea Generation",
            "source": "video"
          },
          {
            "id": "w-2-n8",
            "title": "An introduction is a mini plan",
            "text": "It tells the reader what to expect and gets your own thoughts in order. It is NOT a place to show off vocabulary, hook the reader, or insert memorised phrases, proverbs or quotes — focus on clarity.",
            "kind": "structure",
            "ref": "00:52:01 · What is an Introduction?",
            "source": "video"
          },
          {
            "id": "w-2-n9",
            "title": "Double-question intro: three elements",
            "text": "One paragraph, three elements: (1) paraphrase the question statement, (2) briefly answer question 1, (3) briefly answer question 2. No extra ideas, no detail — save those for the body.",
            "kind": "structure",
            "ref": "00:54:59 · Double Question Elements",
            "source": "video"
          },
          {
            "id": "w-2-n10",
            "title": "Paraphrase two ways",
            "text": "Swap words for close synonyms and/or flip the clause order — combining both is most effective. Always re-read: does it mean the same, is the vocabulary accurate, is the grammar still correct?",
            "kind": "language",
            "ref": "00:56:20 · Paraphrasing",
            "source": "video"
          },
          {
            "id": "w-2-n11",
            "title": "Don't change words you can't change",
            "text": "Names, dates and words with no accurate synonym should simply be repeated — repeating is better than a wrong word. Changing words badly wrecks meaning, collocation, spelling and grammar.",
            "kind": "trap",
            "ref": "00:57:06 · Paraphrasing",
            "source": "video"
          },
          {
            "id": "w-2-n12",
            "title": "Outline exactly two ideas",
            "text": "End your introduction by previewing the two specific ideas your body paragraphs will develop — one per paragraph. Vague outlines, extra ideas and introductions that do not match the body cost Task Achievement and Coherence marks.",
            "kind": "structure",
            "ref": "01:21:00 · Feedback 1",
            "source": "video"
          },
          {
            "id": "w-2-n13",
            "title": "Main body: three elements",
            "text": "Every body paragraph needs a topic sentence, an explanation and an example — three elements, not three sentences. Fully develop one idea instead of listing several (a 'shopping list' paragraph).",
            "kind": "structure",
            "ref": "01:31:25 · What is a Main Body Paragraph?",
            "source": "video"
          },
          {
            "id": "w-2-n14",
            "title": "Topic sentence = your position",
            "text": "Open each body paragraph with one short sentence stating your main idea — not a background statement ('Nowadays...', 'In modern life...'). It should answer the question, not merely paraphrase it.",
            "kind": "language",
            "ref": "02:07:12 · Feedback 2",
            "source": "video"
          },
          {
            "id": "w-2-n15",
            "title": "Explain with 'so what?'",
            "text": "Never assume the reader knows what your topic sentence means. Keep asking 'so what?', 'what does that mean?', 'why?' — or explain it as if to a 10-year-old or an alien who knows nothing about the topic.",
            "kind": "strategy",
            "ref": "01:42:34 · Explanations",
            "source": "video"
          },
          {
            "id": "w-2-n16",
            "title": "Examples must prove the point",
            "text": "IELTS examples need not be true but must be believable and directly support your main point. Use 'Recent research concluded that...' or 'A recent study found that...' — and avoid personal 'my uncle' stories.",
            "kind": "language",
            "ref": "01:49:06 · Examples",
            "source": "video"
          },
          {
            "id": "w-2-n17",
            "title": "Conclusion: position + summary",
            "text": "Start with 'In conclusion' or 'To conclude' (pick one and keep it), restate your opinion, and paraphrase your two main ideas. That's the three elements: linker, position, summary.",
            "kind": "structure",
            "ref": "02:27:43 · What is a Conclusion?",
            "source": "video"
          },
          {
            "id": "w-2-n18",
            "title": "Proofread three times",
            "text": "Proofread at the end of every sentence (grammar? vocabulary?), at the end of every paragraph (skip a line and re-read it), and at the end of the essay (whole text + checklist). It is an absolute necessity, not optional.",
            "kind": "checklist",
            "ref": "02:36:24 · Proofreading",
            "source": "video"
          },
          {
            "id": "g-w-p2-n1",
            "title": "Question analysis: three steps",
            "text": "Before writing: 1) identify the question type (opinion, discussion, problem-solution, advantages-disadvantages, two-part); 2) underline instruction words and focus areas; 3) decide exactly what you are being asked to do.",
            "kind": "strategy",
            "ref": "Guide · Slide 181",
            "source": "guide"
          },
          {
            "id": "g-w-p2-n2",
            "title": "The question type shapes everything",
            "text": "Ask: is it asking for my opinion? both sides? problems and solutions? advantages and disadvantages? two separate questions? Each type needs a different structure and content.",
            "kind": "structure",
            "ref": "Guide · Slide 182",
            "source": "guide"
          },
          {
            "id": "g-w-p2-n3",
            "title": "Plan exactly two main ideas",
            "text": "Plan two main ideas — and only two. Covering everything superficially loses marks; depth of development is what examiners reward.",
            "kind": "structure",
            "ref": "Guide · Slide 190",
            "source": "guide"
          },
          {
            "id": "g-w-p2-n4",
            "title": "Introduction: paraphrase + answer",
            "text": "Paragraph 1 has two jobs: rewrite the question in your own words, then state your answer/position briefly in one or two clear sentences. Save explanation for the body.",
            "kind": "structure",
            "ref": "Guide · Slide 191",
            "source": "guide"
          },
          {
            "id": "g-w-p2-n5",
            "title": "Body paragraph: 3 layers in order",
            "text": "Step 6: topic sentence = first main idea. Step 7: explain thoroughly in 2–3 sentences — why it matters, how it connects, what the implications are. Step 8: a specific example (who, where, when, what happened).",
            "kind": "structure",
            "ref": "Guide · Slide 192",
            "source": "guide"
          },
          {
            "id": "g-w-p2-n6",
            "title": "Step 7 is where marks are won or lost",
            "text": "Most candidates state an idea and jump straight to an example. Explain: Why does this matter to the question? How does it connect to the topic? What are the consequences? Why should the reader care?",
            "kind": "strategy",
            "ref": "Guide · Slide 193",
            "source": "guide"
          },
          {
            "id": "g-w-p2-n7",
            "title": "Conclusion: two concise sentences",
            "text": "Step 9: summarise your two main ideas and clearly answer the question again. Don’t introduce new information, don’t write three long sentences, and don’t copy your introduction word-for-word.",
            "kind": "structure",
            "ref": "Guide · Slide 194",
            "source": "guide"
          },
          {
            "id": "g-w-p2-n8",
            "title": "Match the structure to the essay type",
            "text": "Discuss Both Views: body 1 = view 1, body 2 = view 2, your opinion clear. Opinion: both bodies support your view. Advantages/Disadvantages: body 1 advantages, body 2 disadvantages. Problem/Solution: body 1 problems, body 2 solutions. Two-part: body 1 = Q1, body 2 = Q2.",
            "kind": "structure",
            "ref": "Guide · Slide 220",
            "source": "guide"
          },
          {
            "id": "g-w-p2-n9",
            "title": "Checklist like the Structures Guide",
            "text": "Does your intro paraphrase the question and outline your main ideas? Does each topic sentence match? Does every paragraph have all three layers? Is the conclusion based on the intro? Spelling and grammar checked?",
            "kind": "checklist",
            "ref": "Guide · Slide 213",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "w-2-c1",
            "front": "What techniques does the video recommend for using sample essays?",
            "back": "Generate ideas from the question before reading the essay; write your own explanation and example and compare; analyse each paragraph's job; study cohesive devices; find and categorise grammar errors; analyse why structures and tenses were used; collect unknown vocabulary and collocations; spot vocabulary errors and repetition; finally write a full essay and compare.",
            "kind": "strategy",
            "ref": "00:08:46 · Sample Essay Dos",
            "source": "video"
          },
          {
            "id": "w-2-c2",
            "front": "How many linking words do real band 7–9 essays use, and why does it matter?",
            "back": "Sparingly: one sample used only four ('in other words, for example, for instance, in conclusion'). Lots of linking words do not raise your score — they can lower it. Check why each cohesive device is used and whether it is used correctly.",
            "kind": "language",
            "ref": "00:16:04 · Sample Essay Dos",
            "source": "video"
          },
          {
            "id": "w-2-c3",
            "front": "What are the seven steps of the Essay Builder course?",
            "back": "1) How to write introductions; 2) feedback on introductions; 3) how to write main body paragraphs; 4) feedback on main bodies; 5) how to write conclusions and a whole essay; 6) feedback on conclusions plus sample essays; 7) taking it to the next level.",
            "kind": "structure",
            "ref": "00:25:04 · IELTS Essay Builder 7 Steps",
            "source": "video"
          },
          {
            "id": "w-2-c4",
            "front": "What are the five Task 2 question types?",
            "back": "Opinion; discussion (discuss both views); causes/problems and solutions; advantages and disadvantages; and double questions (a background statement plus two direct questions). The video drills double questions because their skills transfer to the other four types.",
            "kind": "structure",
            "ref": "00:28:47 · Task 2 Question Types",
            "source": "video"
          },
          {
            "id": "w-2-c5",
            "front": "Why is brainstorming a waste of time — and what should you do instead?",
            "back": "Brainstorming produces lots of ideas that aren't specific or relevant, eats time, and then you must sort them. Instead use the Direct Method: ask the question a direct question ('Why is this happening?', 'Why is this positive?') and note the first specific idea — the first, most obvious ideas are usually best.",
            "kind": "strategy",
            "ref": "00:45:14 · Task 2 Idea Generation",
            "source": "video"
          },
          {
            "id": "w-2-c6",
            "front": "What makes a good Task 2 idea?",
            "back": "A good idea is easy to understand, relevant to the question, answers the specific question, and is easy for you to explain and develop in a main body paragraph. There are no extra marks for 'amazing' ideas — relevance and development earn the marks.",
            "kind": "strategy",
            "ref": "00:47:56 · Task 2 Idea Generation",
            "source": "video"
          },
          {
            "id": "w-2-c7",
            "front": "What does the model double-question introduction look like for the robots question?",
            "back": "Paraphrase: 'Robotics increasingly play a role both in the home and the workplace.' Answers: 'This is due to advancements in technology and it should be seen as a positive development because it reduces a person's workload.' Paraphrase first, then briefly answer both questions.",
            "kind": "structure",
            "ref": "01:08:10 · Answer Question in Introduction",
            "source": "video"
          },
          {
            "id": "w-2-c8",
            "front": "What is the paraphrasing checklist from Feedback 1?",
            "back": "1) Does it mean the same as the question? 2) Are there any vocabulary errors? 3) Is it grammatically correct? Also: don't add information that isn't in the question and don't copy more than about 50% of it. Band 7+ needs most sentences error-free — small errors add up.",
            "kind": "checklist",
            "ref": "01:13:28 · Feedback 1",
            "source": "video"
          },
          {
            "id": "w-2-c9",
            "front": "Why isn't 'rich → decadent' or 'country → kingdom' a safe paraphrase?",
            "back": "Thesaurus synonyms do not automatically carry the same meaning: 'decadent' doesn't mean rich, and only some countries are kingdoms. Use close synonyms that mean the same in context — rich → wealthy, country → nation — and don't grab the first loosely related word.",
            "kind": "trap",
            "ref": "01:01:20 · Paraphrasing",
            "source": "video"
          },
          {
            "id": "w-2-c10",
            "front": "Why is 'developed nations → countries in the developed world' a good paraphrase, even though 'developed' repeats?",
            "back": "'Developed nations' and 'the developed world' are two different collocations, so swapping them shows the examiner you know they go together and mean the same thing. It counts as varied language even though the word 'developed' repeats.",
            "kind": "language",
            "ref": "01:06:08 · Paraphrasing",
            "source": "video"
          },
          {
            "id": "w-2-c11",
            "front": "What four common introduction problems does Feedback 1 flag?",
            "back": "Too much detail (save it for the body); too many ideas (only two main ideas, one per body paragraph, and the introduction must match the essay); difficult to understand; and too vague (the outline must state two specific ideas).",
            "kind": "trap",
            "ref": "01:21:11 · Feedback 1",
            "source": "video"
          },
          {
            "id": "w-2-c12",
            "front": "What is a 'shopping list' main body paragraph?",
            "back": "One that lists several ideas with no topic sentence, no explanation and no example. Fully developing one idea (topic sentence → explanation → example) scores better than a string of undeveloped points.",
            "kind": "trap",
            "ref": "01:32:02 · What is a Main Body Paragraph?",
            "source": "video"
          },
          {
            "id": "w-2-c13",
            "front": "How do you write a good topic sentence?",
            "back": "Take the main idea you previewed in your introduction and paraphrase it into one short, simple sentence that states your position — e.g. 'People rely on machines because of the latest developments in machine learning.' Not a background statement, not a rewritten question.",
            "kind": "language",
            "ref": "01:38:01 · Topic Sentences",
            "source": "video"
          },
          {
            "id": "w-2-c14",
            "front": "Why should your main ideas 'repeat' across the essay?",
            "back": "Your ideas must be consistent from introduction to body to conclusion — the official criteria reward a 'clear position throughout the response'. Repeat the ideas, but paraphrase the language each time; don't let paraphrasing change your ideas into something new.",
            "kind": "structure",
            "ref": "02:30:30 · What is a Conclusion?",
            "source": "video"
          },
          {
            "id": "w-2-c15",
            "front": "After the topic sentence 'People rely on machines because of the latest developments in machine learning', what should your explanation answer?",
            "back": "The follow-up questions a reader would ask: What is machine learning? Which developments? How do they let machines take over tasks? Why does that matter? What is the result? Use these to develop the explanation — not as a rigid one-sentence-per-question formula.",
            "kind": "strategy",
            "ref": "01:44:16 · Explanations",
            "source": "video"
          },
          {
            "id": "w-2-c16",
            "front": "What are two easy formulas for adding an example?",
            "back": "'Recent research concluded that + what you're trying to prove' or 'A recent study found that + what you're trying to prove'. No percentages or data needed. Newspaper or magazine stories also work; examples must be believable and support the point.",
            "kind": "language",
            "ref": "01:50:05 · Examples",
            "source": "video"
          },
          {
            "id": "w-2-c17",
            "front": "Why are personal examples like \"my uncle owns a self-driving car\" risky?",
            "back": "One person doesn't prove a general point: 'my uncle' or 'my grandfather smoked and lived to 100' are anomalies, not evidence. Prefer research, news or general examples that prove the overall point, not one individual's story.",
            "kind": "trap",
            "ref": "02:14:24 · Feedback 2",
            "source": "video"
          },
          {
            "id": "w-2-c18",
            "front": "What common main-body mistakes did Feedback 2 flag?",
            "back": "No clear topic sentence (example thrown in first); no paragraphing; no position — just paraphrasing the question; vocabulary showing off; intro ideas not matching the body; vague background-statement topic sentences; explanations that don't answer the question; examples that don't prove the point; personal one-person examples.",
            "kind": "trap",
            "ref": "02:03:14 · Feedback 2",
            "source": "video"
          },
          {
            "id": "w-2-c19",
            "front": "What does a model conclusion look like for the robots question?",
            "back": "'In conclusion, machines carry out tasks for us due to the fact that engineers and computer scientists are pushing the boundaries of science and engineering, and these innovations should be welcomed because they emancipate humankind from routine toil.' It restates the position and paraphrases both main ideas.",
            "kind": "structure",
            "ref": "02:33:51 · What is a Conclusion?",
            "source": "video"
          },
          {
            "id": "w-2-c20",
            "front": "Do all Task 2 questions ask for your opinion?",
            "back": "Yes, in effect. 'What are the advantages/disadvantages?' asks what you think the advantages/disadvantages are; 'problems and solutions' asks what you think they are. So state a clear position in your conclusion — the introduction and conclusion should both carry it.",
            "kind": "mindset",
            "ref": "02:26:09 · What is a Conclusion?",
            "source": "video"
          },
          {
            "id": "w-2-c21",
            "front": "What should your final proofreading check cover?",
            "back": "Did you answer the question? Is your message clear and your position clear throughout? Do introduction, body and conclusion match? Did you develop your main ideas or just list them? Grammar range and accuracy, vocabulary range and accuracy, cohesive devices and paragraphing.",
            "kind": "checklist",
            "ref": "02:40:42 · Proofreading",
            "source": "video"
          },
          {
            "id": "w-2-c22",
            "front": "What is the live demo's step-by-step workflow for a Task 2 question?",
            "back": "Understand the question first (one thing at a time), identify the question type, separate the two questions and give each total focus, decide your answer (pick the easiest to write), generate ideas with 'what would 100 people say?', jot brief notes (idea, explanation, example), plan, then write and check back to the question.",
            "kind": "strategy",
            "ref": "02:44:39 · Final Feedback and Live Demo",
            "source": "video"
          },
          {
            "id": "w-2-c23",
            "front": "What ideas and examples did the live demo generate for 'AI will replace teachers'?",
            "back": "He disagreed: (1) computers aren't advanced enough — teachers are needed for feedback, emotional support, assessment and discipline; (2) the alternative is online courses — the best teachers can reach anyone and record lessons with interactive feedback. Examples: Google Translate, switched to Grammarly (checks grammar but can't explain weaknesses or fixes), and top universities' online platforms.",
            "kind": "strategy",
            "ref": "02:47:58 · Final Feedback and Live Demo",
            "source": "video"
          },
          {
            "id": "w-2-c24",
            "front": "What does the demo advise when you notice you are repeating a word?",
            "back": "Don't let it stall your writing — get the answer on paper, then vary the word at the end. Collocations count as variation ('computer learning' vs 'computer program'), plurals and articles are fine, and repeating a few hard-to-change words such as 'teachers' is not a big problem.",
            "kind": "language",
            "ref": "03:18:04 · Final Feedback and Live Demo",
            "source": "video"
          },
          {
            "id": "g-w-p2-c1",
            "front": "What are the three pre-writing steps for Task 2?",
            "back": "Identify the question type (opinion, discussion, problem-solution, advantages-disadvantages, two-part); underline the key instruction/focus words; decide your approach and what you are being asked to do.",
            "kind": "strategy",
            "ref": "Guide · Slide 181",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c2",
            "front": "List the five Task 2 question types that determine your structure.",
            "back": "Opinion (agree/disagree), Discuss Both Views, Problem and Solution, Advantages and Disadvantages, and Two-Part / Double Question.",
            "kind": "structure",
            "ref": "Guide · Slide 182",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c3",
            "front": "What are the five groups of the 9-Step Framework?",
            "back": "1) Pre-writing (Steps 1–3: analyse, identify type, plan two ideas); 2) Introduction (4–5: paraphrase, state answer); 3) Body 1 (6–8: idea, explanation, example); 4) Body 2 (6–8 again); 5) Conclusion (9: summarise and answer).",
            "kind": "structure",
            "ref": "Guide · Slide 195",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c4",
            "front": "What are the two jobs of the introduction?",
            "back": "1) Paraphrase the question in your own words without copying; 2) state your answer/position briefly in one or two sentences. It is not the place for detailed explanation.",
            "kind": "structure",
            "ref": "Guide · Slide 191",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c5",
            "front": "What must a body paragraph contain, in order?",
            "back": "1) A topic sentence stating the main idea; 2) 2–3 sentences of explanation — why it matters, how it connects, implications; 3) a specific example (who, where, when, what happened) that supports the explanation.",
            "kind": "structure",
            "ref": "Guide · Slide 192",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c6",
            "front": "What four questions should your Step 7 explanation answer?",
            "back": "Why does this idea matter to the question? How does it connect to the broader topic? What are the implications or consequences? Why should the reader care?",
            "kind": "strategy",
            "ref": "Guide · Slide 193",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c7",
            "front": "What are the three “don’ts” for a Task 2 conclusion?",
            "back": "Don’t introduce new information; don’t write three long sentences; don’t simply repeat your introduction word-for-word. Two concise sentences summarising the ideas and restating your answer are enough.",
            "kind": "structure",
            "ref": "Guide · Slide 194",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c8",
            "front": "How should the body paragraphs be organised for a Discuss Both Views essay?",
            "back": "Body 1 presents and develops the first view (main idea + explanation + example); body 2 presents and develops the second view; your own opinion must be clearly stated (in the introduction/conclusion).",
            "kind": "structure",
            "ref": "Guide · Slide 215",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c9",
            "front": "How should an Opinion essay be structured?",
            "back": "Introduction: paraphrase + clearly state “I agree/disagree” + preview two supporting ideas. Body 1: first reason + explanation + example. Body 2: second reason + explanation + example. Conclusion: restate opinion and summarise both ideas.",
            "kind": "structure",
            "ref": "Guide · Slide 223",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c10",
            "front": "How do Advantages & Disadvantages essays differ?",
            "back": "Plan two advantages and two disadvantages; the introduction clearly outlines them; one body paragraph covers advantages and the other disadvantages, each developed in the three layers; the conclusion summarises both sides.",
            "kind": "structure",
            "ref": "Guide · Slide 213",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c11",
            "front": "How are Problem & Solution and Two-Part essays structured?",
            "back": "Problem & Solution: prewrite problems and solutions; body 1 = problems, body 2 = solutions (each developed). Two-Part: body 1 answers question 1, body 2 answers question 2, each with explanation and example, after an intro that previews both.",
            "kind": "structure",
            "ref": "Guide · Slide 220",
            "source": "guide"
          },
          {
            "id": "g-w-p2-c12",
            "front": "What does the Structures Guide checklist ask about your main body paragraphs?",
            "back": "Do topic sentences match the main ideas in the introduction? Did you provide all three layers (idea/explanation/example)? Have you varied vocabulary, replaced low-level words accurately, and checked grammar and spelling?",
            "kind": "checklist",
            "ref": "Guide · Slide 213",
            "source": "guide"
          }
        ]
      }
    }
  },
  "speaking": {
    "label": "Speaking",
    "overview": {
      "notes": [
        {
          "id": "s-o-n1",
          "title": "Don't get overwhelmed by questions",
          "text": "You don't need an answer for every practice question or awareness of every topic. Use the questions as material for deliberate practice, not a checklist to memorise.",
          "kind": "trap",
          "ref": "03:32:02 · Speaking Questions Don'ts",
          "source": "video"
        },
        {
          "id": "s-o-n2",
          "title": "Speaking test, not knowledge test",
          "text": "You won't be judged on whether you're an expert in the topic or how clever your ideas are. If a topic feels unfamiliar, remember the examiner is assessing your English, not your knowledge.",
          "kind": "mindset",
          "ref": "03:32:35 · Speaking Questions Don'ts",
          "source": "video"
        },
        {
          "id": "s-o-n3",
          "title": "Never memorise prepared answers",
          "text": "Examiners are trained to spot memorised answers; they'll switch to unprepared follow-up questions and score you on those. IELTS tests real communication, not recall.",
          "kind": "trap",
          "ref": "03:32:48 · Speaking Questions Don'ts",
          "source": "video"
        },
        {
          "id": "s-o-n4",
          "title": "Stop chasing predicted topics",
          "text": "There are no 'common topics' — you can be asked about anything, and online 'predicted topic' lists aren't real. Prepare the skill of answering, not a list of likely topics.",
          "kind": "trap",
          "ref": "03:33:26 · Speaking Questions Don'ts",
          "source": "video"
        },
        {
          "id": "s-o-n5",
          "title": "Don't compare to YouTube 'band 9s'",
          "text": "Many 'band 9' mock videos use actors or unqualified feedback, so comparison is unfair and can wreck your confidence. Get advice from verified ex-examiners instead.",
          "kind": "mindset",
          "ref": "03:33:55 · Speaking Questions Don'ts",
          "source": "video"
        },
        {
          "id": "s-o-n6",
          "title": "Act on feedback to improve",
          "text": "Improvement comes after feedback, not from collecting more mock tests. If a teacher flags fluency or pronunciation, another mock won't fix it — work directly on that weakness.",
          "kind": "strategy",
          "ref": "03:34:57 · Speaking Questions Don'ts",
          "source": "video"
        },
        {
          "id": "s-o-n7",
          "title": "Treat each part separately",
          "text": "Each part asks different question types, needs different answers and makes examiners think about different things. Don't answer Part 1, 2 and 3 questions in the same way.",
          "kind": "strategy",
          "ref": "03:36:48 · Speaking Questions Dos",
          "source": "video"
        },
        {
          "id": "s-o-n8",
          "title": "Judge yourself against the marking criteria",
          "text": "The most valuable use of practice questions is checking your performance against the four marking criteria — the only thing examiners think about on test day.",
          "kind": "strategy",
          "ref": "03:37:30 · Speaking Questions Dos",
          "source": "video"
        },
        {
          "id": "s-o-n9",
          "title": "The VIP at-home practice loop",
          "text": "Pick ONE part (P1 ~9 questions, P2 one cue card, P3 3–4 questions), record without prepping, listen back, then read the transcript to diagnose your biggest weakness. Acting on that diagnosis is what raises your band.",
          "kind": "strategy",
          "ref": "03:40:29 · VIP Speaking Practice Strategy",
          "source": "video"
        },
        {
          "id": "g-s-o-n1",
          "title": "Different strategy for every part",
          "text": "Part 1 needs brief, natural small talk; Part 2 needs flowing two-minute speech; Part 3 needs depth of thinking. What works in Part 1 will not serve you in Part 3.",
          "kind": "strategy",
          "ref": "Guide · Slide 155",
          "source": "guide"
        },
        {
          "id": "g-s-o-n2",
          "title": "Be natural, not perfect",
          "text": "Authenticity beats rehearsed perfection. Band 9 speakers pause, self-correct and don’t use complex words in every sentence; scripted “perfect” answers are exactly what examiners detect.",
          "kind": "mindset",
          "ref": "Guide · Slide 159",
          "source": "guide"
        },
        {
          "id": "g-s-o-n3",
          "title": "Fluency beats perfection",
          "text": "High scorers keep speech flowing, use natural pauses, connect ideas with linking words and move past small mistakes. Native speakers make grammar slips constantly — communicate first.",
          "kind": "strategy",
          "ref": "Guide · Slide 163",
          "source": "guide"
        },
        {
          "id": "g-s-o-n4",
          "title": "Real vocabulary, not lists",
          "text": "Avoid “Band 9 word lists”, an idiom in every sentence, never repeating words, academic word lists and topic lists. Learn words in context: pronunciation + collocations + usage; use only words you understand 100%.",
          "kind": "language",
          "ref": "Guide · Slide 166",
          "source": "guide"
        },
        {
          "id": "g-s-o-n5",
          "title": "Get professional feedback",
          "text": "Self-study has blind spots: most students repeat 3–4 consistent errors without knowing. Band 6.5 → 7 usually needs fixing just 3–4 errors — get a trained IELTS ear to identify yours.",
          "kind": "mindset",
          "ref": "Guide · Slide 169",
          "source": "guide"
        },
        {
          "id": "g-s-o-n6",
          "title": "Three pitfalls that cap your score",
          "text": "1) Common grammar errors repeated unnoticed; 2) inappropriate vocabulary (“magnificent” or “splendid” in casual conversation sounds unnatural); 3) not answering the question while showing off vocabulary.",
          "kind": "trap",
          "ref": "Guide · Slide 170",
          "source": "guide"
        },
        {
          "id": "g-s-o-n7",
          "title": "Test structure: 11–14 minutes, 3 parts",
          "text": "Part 1: 4–5 min on you (work/studies, hometown/family, hobbies). Part 2: 1 min prep + 2 min solo talk. Part 3: 4–5 min abstract discussion. Four criteria are weighted equally.",
          "kind": "structure",
          "ref": "Guide · Slide 153",
          "source": "guide"
        }
      ],
      "cards": [
        {
          "id": "s-o-c1",
          "front": "What are the six 'don'ts' for using IELTS Speaking practice questions at home?",
          "back": "1) Don't get overwhelmed by hundreds of questions. 2) Don't worry about unfamiliar topics — it's a speaking test, not a knowledge test. 3) Don't memorise prepared answers. 4) Don't try to predict topics. 5) Don't compare yourself to 'band 9' students on YouTube. 6) Don't keep collecting feedback/mock tests instead of acting on it.",
          "kind": "checklist",
          "ref": "03:31:52 · Speaking Questions Don'ts",
          "source": "video"
        },
        {
          "id": "s-o-c2",
          "front": "Why do examiners ignore a memorised answer — and what do they do next?",
          "back": "They're trained to spot it. They then ask an unprepared, harder question on the same topic (e.g. 'Is your hometown a good place to bring up children?') and judge your real spontaneous ability — because IELTS tests communication, not memory.",
          "kind": "trap",
          "ref": "03:32:48 · Speaking Questions Don'ts",
          "source": "video"
        },
        {
          "id": "s-o-c3",
          "front": "What are the three 'dos' of band 7–9 speaking students?",
          "back": "1) Treat each part of the test separately — P1, P2 and P3 are very different. 2) Understand and practise against the marking criteria. 3) Get your speaking checked at least once by a genuine IELTS professional or ex-examiner.",
          "kind": "strategy",
          "ref": "03:36:48 · Speaking Questions Dos",
          "source": "video"
        },
        {
          "id": "s-o-c4",
          "front": "What tools does the VIP at-home speaking technique require?",
          "back": "Real practice questions, a phone or laptop that records your voice, a recording app, and a transcription service (e.g. Apple Notes' transcribe button or Otter.ai) so you can listen back AND analyse your answers as text.",
          "kind": "checklist",
          "ref": "03:40:29 · VIP Speaking Practice Strategy",
          "source": "video"
        },
        {
          "id": "s-o-c5",
          "front": "How many questions should you attempt per part in the VIP practice loop — and how should you treat them?",
          "back": "Pick one part only — never a full test: about 9 questions for Part 1, one cue card for Part 2, 3–4 questions for Part 3. Don't study or prepare them; answer each as if the examiner were asking it in the real test.",
          "kind": "strategy",
          "ref": "03:42:13 · VIP Speaking Practice Strategy",
          "source": "video"
        },
        {
          "id": "s-o-c6",
          "front": "Listening back to your own recording, how do you spot your biggest weakness?",
          "back": "No real answer or lots of hesitation → fluency. Speech you can't recognise in the transcript → pronunciation. Frequent grammar or vocabulary errors → that criterion. The recording reveals mistakes you were unaware of during the test.",
          "kind": "strategy",
          "ref": "03:43:40 · VIP Speaking Practice Strategy",
          "source": "video"
        },
        {
          "id": "s-o-c7",
          "front": "What four things do you check in your written transcript?",
          "back": "1) Did you actually answer the question and develop it enough? 2) Fluency: too many um/ah/pauses or jumping around? 3) Vocabulary: repeated or misused words? 4) Grammar: run it through a checker (e.g. Grammarly) to reveal recurring errors such as wrong articles.",
          "kind": "checklist",
          "ref": "03:44:23 · VIP Speaking Practice Strategy",
          "source": "video"
        },
        {
          "id": "s-o-c8",
          "front": "What are the only four things examiners assess in IELTS Speaking?",
          "back": "Fluency and Coherence, Lexical Resource (vocabulary), Grammatical Range and Accuracy, and Pronunciation. Anything not on the marking criteria — clothes, greeting, hand gestures, eye contact — cannot earn or lose you marks.",
          "kind": "structure",
          "ref": "03:58:16 · Speaking Marking Criteria",
          "source": "video"
        },
        {
          "id": "s-o-c9",
          "front": "Which two behaviours signal 'performing' rather than really speaking — and how do examiners respond?",
          "back": "Memorising answers and trying to impress/show off with memorised fancy vocabulary, idioms or grammar. Examiners are trained professionals who judge your natural ability to communicate at your real level.",
          "kind": "trap",
          "ref": "04:05:08 · Common Mistakes",
          "source": "video"
        },
        {
          "id": "s-o-c10",
          "front": "What is the 'brain as a computer' reason to stop worrying about non-scored factors?",
          "back": "Like a computer with too many tabs open, a brain juggling 20 worries (clothes, greeting, examiner's mood, eye contact) slows down — and the brain powers your mouth. Performance, especially fluency, drops.",
          "kind": "mindset",
          "ref": "03:53:22 · Things NOT To Worry About",
          "source": "video"
        },
        {
          "id": "g-s-o-c1",
          "front": "What is the structure of the IELTS Speaking test?",
          "back": "11–14 minutes: Part 1 (4–5 min simple questions about you), Part 2 (1 min prep + 2 min monologue from a topic card), Part 3 (4–5 min abstract discussion questions).",
          "kind": "structure",
          "ref": "Guide · Slide 153",
          "source": "guide"
        },
        {
          "id": "g-s-o-c2",
          "front": "What are the four Speaking marking criteria?",
          "back": "Fluency & Coherence, Vocabulary (range and accuracy), Grammar (variety and correctness), Pronunciation (clarity and natural speech) — all weighted equally.",
          "kind": "structure",
          "ref": "Guide · Slide 154",
          "source": "guide"
        },
        {
          "id": "g-s-o-c3",
          "front": "What are the five principles of the Speaking Crash Course?",
          "back": "1) Different strategy for each part; 2) be natural, not perfect; 3) fluency beats perfection; 4) learn real vocabulary in context, not lists; 5) get professional feedback.",
          "kind": "strategy",
          "ref": "Guide · Slide 173",
          "source": "guide"
        },
        {
          "id": "g-s-o-c4",
          "front": "What do high scorers do to keep fluency?",
          "back": "Keep speech flowing naturally, use only natural pauses for thinking, connect ideas smoothly with linking words, and accept and move past small mistakes. Fluency beats hesitant perfection.",
          "kind": "strategy",
          "ref": "Guide · Slide 164",
          "source": "guide"
        },
        {
          "id": "g-s-o-c5",
          "front": "Which five vocabulary methods does the guide say do NOT work for Speaking?",
          "back": "“Band 9 vocabulary lists”, an idiom in every sentence, never repeating words, academic word lists, and topic-based vocabulary lists — they produce forced, unnatural or memorised answers.",
          "kind": "trap",
          "ref": "Guide · Slide 166",
          "source": "guide"
        },
        {
          "id": "g-s-o-c6",
          "front": "What are the four effective vocabulary strategies for Speaking?",
          "back": "Learn through reading and listening in context; master pronunciation + collocations + usage; use words you understand 100%; practise them in your own sentences.",
          "kind": "language",
          "ref": "Guide · Slide 167",
          "source": "guide"
        },
        {
          "id": "g-s-o-c7",
          "front": "What three pitfalls can severely limit a Speaking score?",
          "back": "Common grammar errors repeated over and over, inappropriate vocabulary (too formal/literary words in casual talk), and not answering the question (showing off vocabulary instead).",
          "kind": "trap",
          "ref": "Guide · Slide 170",
          "source": "guide"
        },
        {
          "id": "g-s-o-c8",
          "front": "What warning signs show a Speaking answer is memorised?",
          "back": "Unnatural vocabulary choices, zero hesitation, lack of self-correction, and responses that don’t quite match the question. Genuine speech includes pauses and occasional self-correction.",
          "kind": "trap",
          "ref": "Guide · Slide 161",
          "source": "guide"
        }
      ]
    },
    "parts": {
      "1": {
        "label": "Part 1",
        "tagline": "Small talk about you: natural, specific answers — never memorised, never robotic.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "s-p1-n1",
            "title": "Part 1 is just small talk",
            "text": "Every Part 1 answer is you talking about you — so you can't get it 'wrong'. Imagine chatting to someone new at a job or class: hometown, job, studies, home, free time and likes/dislikes.",
            "kind": "mindset",
            "ref": "03:51:03 · Speaking Part 1",
            "source": "video"
          },
          {
            "id": "s-p1-n2",
            "title": "Format: 4–5 minutes, 9–12 questions",
            "text": "Part 1 runs about 4–5 minutes with roughly 9–12 questions. It opens with easy warm-up topics — hometown, job/studies, home — but every answer is judged; the examiner may also slip in an oddball topic to test you.",
            "kind": "timing",
            "ref": "03:52:18 · Speaking Part 1",
            "source": "video"
          },
          {
            "id": "s-p1-n3",
            "title": "Ignore everything that isn't scored",
            "text": "Clothes, shoes, greetings, handshakes, gestures, eye contact and whether the examiner smiles are not assessed — the test starts when the questions begin. The examiner's job is to listen and score, not to be your friend.",
            "kind": "mindset",
            "ref": "03:54:35 · Things NOT To Worry About",
            "source": "video"
          },
          {
            "id": "s-p1-n4",
            "title": "Not too short, not too long",
            "text": "Don't count sentences — it makes you sound unnatural. One-word answers give the examiner nothing to judge, while 2–3 minute monologues get you cut off and rattle your confidence.",
            "kind": "trap",
            "ref": "03:59:19 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-n5",
            "title": "Answer first, then add detail",
            "text": "Give the answer plus detail, an explanation or an example. 'I'm a teacher' works, but 'I'm a teacher and I specialise in teaching IELTS online from my office in Northern Ireland' gives the examiner language to score.",
            "kind": "structure",
            "ref": "04:01:18 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-n6",
            "title": "Ditch the robotic delivery",
            "text": "A slow, overly formal 'robot voice' hurts fluency. Speak as you would to a friend or colleague — it relaxes your brain, reduces grammar and vocabulary slips, and makes your pronunciation smoother.",
            "kind": "language",
            "ref": "04:02:02 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-n7",
            "title": "Memorised answers get caught",
            "text": "Examiners ignore a scripted 'hometown' speech and ask a harder follow-up, such as whether it's a good place to bring up children or what transport links are like. They score the unprepared 'um…' answer instead.",
            "kind": "trap",
            "ref": "04:03:30 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-n8",
            "title": "Don't perform — communicate",
            "text": "In every part, examiners don't reward memorised fancy vocabulary, idioms or grammar. They judge whether you can naturally talk to someone in an English-speaking country at your real level.",
            "kind": "mindset",
            "ref": "04:05:08 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-n9",
            "title": "Coherence = answering the actual question",
            "text": "If asked what you did last weekend, don't talk about next weekend or last night's dinner, and don't bend a memorised answer to fit. Answer the question asked, then develop it — and be specific, not general.",
            "kind": "strategy",
            "ref": "04:07:42 · Part 1 Best Practices",
            "source": "video"
          },
          {
            "id": "s-p1-n10",
            "title": "Use Answer → Explain → Example",
            "text": "A simple Part 1 structure: answer the question, explain it, then give an example. Don't force it on every answer — some lack a natural example — but practise most answers this way.",
            "kind": "structure",
            "ref": "04:11:39 · Part 1 Structure",
            "source": "video"
          },
          {
            "id": "s-p1-n11",
            "title": "Let the question choose your grammar",
            "text": "Don't cram in every tense. Past weekend → past simple; how your hometown has changed → present perfect + past simple; future changes → will/going to; 'best place to eat' → comparatives and superlatives.",
            "kind": "language",
            "ref": "04:09:33 · Part 1 Best Practices",
            "source": "video"
          },
          {
            "id": "s-p1-n12",
            "title": "Overthinking grammar kills fluency",
            "text": "Even band 9 speakers and natives make small mistakes. The more you consciously monitor tenses and agreement, the lower your fluency drops — and you'll probably make the same number of errors anyway.",
            "kind": "trap",
            "ref": "04:10:34 · Part 1 Best Practices",
            "source": "video"
          },
          {
            "id": "g-s-p1-n1",
            "title": "Part 1 is simple and conversational",
            "text": "Part 1 is designed to put you at ease: questions about YOU and your life (work/studies, hometown, family, hobbies). Keep answers natural, brief and personal — don’t overthink.",
            "kind": "structure",
            "ref": "Guide · Slide 156",
            "source": "guide"
          },
          {
            "id": "g-s-p1-n2",
            "title": "Aim for 2–3 sentences per answer",
            "text": "Long enough to show fluency and give detail, short enough to sound conversational. Direct, relevant and relaxed is exactly what Part 1 rewards.",
            "kind": "timing",
            "ref": "Guide · Slide 156",
            "source": "guide"
          },
          {
            "id": "g-s-p1-n3",
            "title": "Don’t perform — just answer",
            "text": "Scripted speeches and weirdly formal words sound unnatural. Answer the actual question like you would to a new colleague, then add a detail or reason.",
            "kind": "mindset",
            "ref": "Guide · Slide 159",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "s-p1-c1",
            "front": "How long is Part 1, and how many questions should you expect?",
            "back": "About 4–5 minutes and roughly 9–12 questions. It always covers hometown, job/studies or home, plus a few others; the early questions are deliberately easy warm-ups, but all answers count.",
            "kind": "timing",
            "ref": "03:52:18 · Speaking Part 1",
            "source": "video"
          },
          {
            "id": "s-p1-c2",
            "front": "Which five things does the video say NOT to worry about in the speaking test?",
            "back": "Clothes and shoes; greetings; the examiner's friendliness or mood; hand gestures; eye contact and body language. None are on the marking criteria, and the test doesn't begin until the questions start.",
            "kind": "checklist",
            "ref": "03:54:35 · Things NOT To Worry About",
            "source": "video"
          },
          {
            "id": "s-p1-c3",
            "front": "What does 'not too short, not too long' mean for Part 1 answers?",
            "back": "Don't count sentences. Answer the question and add enough explanation, detail or example for the examiner to judge your language; avoid 2–3 minute monologues that force the examiner to interrupt you.",
            "kind": "structure",
            "ref": "04:01:18 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-c4",
            "front": "Why is 'I'm a teacher' a weak Part 1 answer — and what's the fix?",
            "back": "It's correct but gives the examiner too little language to assess. Add a little more: 'I'm a teacher and I specialise in teaching IELTS online from my office in Northern Ireland.'",
            "kind": "structure",
            "ref": "04:00:24 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-c5",
            "front": "What is 'robotic delivery' and why does it hurt your score?",
            "back": "Slow, over-formal speech caused by over-respecting the exam. Speaking like you would to a friend relaxes your brain, improves fluency, reduces grammar and vocabulary mistakes, and makes pronunciation smoother.",
            "kind": "language",
            "ref": "04:02:02 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-c6",
            "front": "Why do examiners ignore a memorised Part 1 answer?",
            "back": "They're trained to spot it. They then ask an unprepared follow-up on the same topic (e.g. transport links or bringing up children) and judge your spontaneous answer — your real ability.",
            "kind": "trap",
            "ref": "04:04:23 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-c7",
            "front": "How much should you try to impress the examiner?",
            "back": "Not at all. They're trained to see through memorised fancy vocabulary, idioms and grammar; they judge only your natural ability to speak. IELTS simulates real communication, not a performance.",
            "kind": "mindset",
            "ref": "04:05:08 · Common Mistakes",
            "source": "video"
          },
          {
            "id": "s-p1-c8",
            "front": "What does 'coherence' mean specifically in the speaking test?",
            "back": "Did you actually answer the question asked? If asked what you did last weekend, talk about that — not next weekend or last night's dinner. Answer it first, then develop it.",
            "kind": "structure",
            "ref": "04:07:42 · Part 1 Best Practices",
            "source": "video"
          },
          {
            "id": "s-p1-c9",
            "front": "What does 'develop your answer' mean in Part 1?",
            "back": "Add reasons, explanations, examples or extra detail — and be specific. 'I went to the cinema' can grow by saying which cinema, why you chose it, which film you saw, what you thought and who you went with.",
            "kind": "strategy",
            "ref": "04:07:04 · Part 1 Best Practices",
            "source": "video"
          },
          {
            "id": "s-p1-c10",
            "front": "Give the video's Answer → Explain → Example model for 'What did you study?'",
            "back": "'I studied law at university because I wanted to be a lawyer' (answer + explanation). 'When I left, I became a lawyer and worked in the City of London as a commercial lawyer for about three years' (example).",
            "kind": "structure",
            "ref": "04:12:08 · Part 1 Structure",
            "source": "video"
          },
          {
            "id": "s-p1-c11",
            "front": "How should you choose tenses in Part 1?",
            "back": "Use the grammar the question naturally invites: past simple for last weekend; present perfect + past simple for how your hometown has changed; will/going to for future predictions; comparatives and superlatives for 'best place to eat'.",
            "kind": "language",
            "ref": "04:09:33 · Part 1 Best Practices",
            "source": "video"
          },
          {
            "id": "s-p1-c12",
            "front": "Should you try to avoid every grammar mistake in Part 1?",
            "back": "No. Band 9 speakers and native speakers make small slips, especially while thinking hard. Avoid what you can, but over-monitoring tenses and agreement lowers fluency — and you'll likely make the same number of errors anyway.",
            "kind": "mindset",
            "ref": "04:10:34 · Part 1 Best Practices",
            "source": "video"
          },
          {
            "id": "s-p1-c13",
            "front": "In the Band 8 sample, how did Rashmi answer 'Is travelling abroad very popular in your country?'",
            "back": "She agreed, noted people mostly travel in summer, then explained why: films show snow-covered mountains abroad, which fascinates Indians who don't get snow at home. She turned a yes/no into a developed reason plus example.",
            "kind": "structure",
            "ref": "04:14:04 · Part 1 Band 8 Sample",
            "source": "video"
          },
          {
            "id": "s-p1-c14",
            "front": "What did the Band 8 sample show about very short answers?",
            "back": "Rashmi's 'Do you like to travel?' — 'Yes, I do' — was too short to show her language. Her later answers (future trips to unseen parts of India, Bali and Greece) added reasons and examples, which is the kind of development the examiner can reward.",
            "kind": "trap",
            "ref": "04:13:03 · Part 1 Band 8 Sample",
            "source": "applied"
          },
          {
            "id": "g-s-p1-c1",
            "front": "What is the Part 1 strategy in the Speaking Crash Course?",
            "back": "Simple and conversational: answers about YOU, around 2–3 sentences, natural and brief. Don’t overthink — be yourself.",
            "kind": "strategy",
            "ref": "Guide · Slide 156",
            "source": "guide"
          },
          {
            "id": "g-s-p1-c2",
            "front": "How long should a Part 1 answer be?",
            "back": "About 2–3 sentences: enough to give a direct answer with a detail or reason, while keeping the small-talk feel.",
            "kind": "timing",
            "ref": "Guide · Slide 156",
            "source": "guide"
          },
          {
            "id": "g-s-p1-c3",
            "front": "What does the model Part 1 answer to “What do you do?” sound like?",
            "back": "“I’m a software engineer. I work for a tech company developing mobile apps. I’ve been doing it for about three years now.” — direct, relevant and conversational.",
            "kind": "language",
            "ref": "Guide · Slide 156",
            "source": "guide"
          },
          {
            "id": "g-s-p1-c4",
            "front": "Why are memorised Part 1 answers a problem?",
            "back": "Examiners detect rehearsed language: unnatural vocabulary, no hesitation and answers that don’t quite match the question. Natural communication with small imperfections scores higher.",
            "kind": "trap",
            "ref": "Guide · Slide 161",
            "source": "guide"
          }
        ]
      },
      "2": {
        "label": "Part 2",
        "tagline": "Two minutes, one topic: turn the cue card into a menu of prompts instead of a checklist.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "s-p2-n1",
            "title": "The single goal of Part 2",
            "text": "Speak fluently and coherently for up to two minutes about the topic. Fluently means without unnatural pauses or hesitations; coherently means sticking to the topic — and only the topic.",
            "kind": "strategy",
            "ref": "04:19:37 · Speaking Part 2",
            "source": "video"
          },
          {
            "id": "s-p2-n2",
            "title": "Sub-goal: 100% understandable",
            "text": "The examiner should understand everything you say; for band 7+ pronunciation they need to understand 100%. Grammar and vocabulary are tools for clear communication, not tricks to show off.",
            "kind": "language",
            "ref": "04:20:36 · Speaking Part 2",
            "source": "video"
          },
          {
            "id": "s-p2-n3",
            "title": "Why candidates run out of time",
            "text": "Talking through the four bullet points for 5–10 seconds each leaves you dry after ~30 seconds with 90 to go. Then candidates circle back and repeat the same idea in different words — killing fluency and coherence.",
            "kind": "trap",
            "ref": "04:22:15 · Part 2 Common Problems",
            "source": "video"
          },
          {
            "id": "s-p2-n4",
            "title": "Real cue cards are everyday topics",
            "text": "Cambridge writers choose topics most people could discuss, not trick questions. The 'I know nothing about this' fear comes from fake questions — possible but highly unlikely, like a plane crashing.",
            "kind": "mindset",
            "ref": "04:25:08 · Part 2 Common Problems",
            "source": "video"
          },
          {
            "id": "s-p2-n5",
            "title": "Avoid #1: bullets in order",
            "text": "Walking through each bullet point (or giving each 30 seconds) runs dry fast, collapses when one bullet stumps you, and sounds unlike real conversation. The video calls it 'kind of the worst thing that you can do'.",
            "kind": "trap",
            "ref": "04:27:58 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-n6",
            "title": "Avoid #2: past–present–future",
            "text": "That old frame is too rigid and unnatural: many good points aren't about time, so you run out and sound scripted. It might serve band 5–6, but not band 7–9.",
            "kind": "trap",
            "ref": "04:29:24 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-n7",
            "title": "Step 1: establish the main topic",
            "text": "Take a moment to understand exactly what the cue card asks. If you misread it and start talking, you'll go off on a tangent and lose coherence for two minutes.",
            "kind": "strategy",
            "ref": "04:31:03 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-n8",
            "title": "Step 2: triage the bullet points",
            "text": "Keep only the bullets you can talk about and delete the rest (e.g. 'explain why it's important to you' if you're stuck). The bullets are prompts to choose from, not compulsory questions.",
            "kind": "strategy",
            "ref": "04:31:30 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-n9",
            "title": "Step 3: add your own prompts",
            "text": "Add angles that help: introduce the topic, describe it, its past or future, who got it for you, how often you use it. Your four bullets become five to eight possible talking points.",
            "kind": "strategy",
            "ref": "04:32:26 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-n10",
            "title": "Step 4: compose, don't just stare",
            "text": "Don't spend the whole minute only pondering bullet points; decide what you'll actually say and check each chosen point can be developed for two minutes. It feels impossible at first and becomes second nature with practice.",
            "kind": "timing",
            "ref": "04:34:03 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-n11",
            "title": "Step 5: talk until you're stopped",
            "text": "Keep talking naturally until the examiner stops you at two minutes — they will, because there's a queue outside. Most strong candidates never even reach their bullet points, which wait in reserve.",
            "kind": "timing",
            "ref": "04:34:37 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-n12",
            "title": "Freedom beats a checklist",
            "text": "You talk only about what you're comfortable with, so you never run out — removing the trigger for panic, repetition and lost coherence. The bullets become a menu of options.",
            "kind": "strategy",
            "ref": "04:34:57 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-n13",
            "title": "Practise with official questions only",
            "text": "Genuine Part 2 questions come only from Cambridge, the British Council and IDP. Record yourself for two minutes on your phone, listen back and critique fluency, coherence, grammar, pronunciation and vocabulary.",
            "kind": "checklist",
            "ref": "04:35:42 · Part 2 Practice",
            "source": "video"
          },
          {
            "id": "g-s-p2-n1",
            "title": "Cover the topic, not every bullet",
            "text": "The common mistake is thinking you must cover every bullet point. The actual requirement is to talk about the TOPIC at the top of the card for two minutes.",
            "kind": "trap",
            "ref": "Guide · Slide 157",
            "source": "guide"
          },
          {
            "id": "g-s-p2-n2",
            "title": "Tell stories, show don’t just tell",
            "text": "Keep your speech flowing for two minutes by telling a story and giving specific examples. Specific details make the topic come alive and keep you talking naturally.",
            "kind": "strategy",
            "ref": "Guide · Slide 157",
            "source": "guide"
          },
          {
            "id": "g-s-p2-n3",
            "title": "Natural beats scripted",
            "text": "Band 9 speakers pause, self-correct and don’t use fancy vocabulary in every sentence. Memorised responses show zero hesitation and unnatural vocabulary — examiners are trained to spot them.",
            "kind": "mindset",
            "ref": "Guide · Slide 160",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "s-p2-c1",
            "front": "What is the stated goal of Part 2?",
            "back": "Speak fluently and coherently for up to two minutes about the topic. Fluency means no unnatural pauses or hesitations; coherence means sticking to the topic and only the topic.",
            "kind": "strategy",
            "ref": "04:19:37 · Speaking Part 2",
            "source": "video"
          },
          {
            "id": "s-p2-c2",
            "front": "What 'sub-goal' should shape every Part 2 answer?",
            "back": "The examiner must understand 100% of what you say. For band 7+ pronunciation, full understanding is expected; grammar and vocabulary are tools for clear communication, not tricks to show off.",
            "kind": "strategy",
            "ref": "04:20:36 · Speaking Part 2",
            "source": "video"
          },
          {
            "id": "s-p2-c3",
            "front": "Why do candidates typically run out of things to say in Part 2?",
            "back": "They give each bullet point only 5–10 seconds, look up and realise they've spoken for 30 seconds with 90 left. The core problem is lack of development, not lack of knowledge.",
            "kind": "trap",
            "ref": "04:22:15 · Part 2 Common Problems",
            "source": "video"
          },
          {
            "id": "s-p2-c4",
            "front": "What goes wrong when you run out of ideas and revisit earlier points?",
            "back": "You repeat yourself ('it's about God… I really like it… it's a really good book'), which is neither fluent nor coherent. Avoid repeating the same idea.",
            "kind": "trap",
            "ref": "04:23:18 · Part 2 Common Problems",
            "source": "video"
          },
          {
            "id": "s-p2-c5",
            "front": "True or false: examiners choose Part 2 topics specifically to trick you.",
            "back": "False. Real cue cards cover normal everyday things that around 90% of the world could talk about — writers deliberately make them accessible. Fearing an impossible topic is like refusing to fly because a plane might crash: possible but highly unlikely.",
            "kind": "mindset",
            "ref": "04:25:12 · Part 2 Common Problems",
            "source": "video"
          },
          {
            "id": "s-p2-c6",
            "front": "Why doesn't 'talk about each bullet point in order' work?",
            "back": "It runs out of material quickly, collapses if one bullet point draws a blank, and feels unnatural — real people don't read a checklist aloud. Giving each bullet 30 seconds is 'impossible', even for the teacher.",
            "kind": "trap",
            "ref": "04:27:58 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-c7",
            "front": "Why doesn't the past–present–future strategy work for Part 2?",
            "back": "It's too rigid: lots of valuable things to say have nothing to do with time, so you run out and sound mechanical. It may help band 5–6 candidates, but band 7–9 performances come from talking naturally.",
            "kind": "trap",
            "ref": "04:29:24 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-c8",
            "front": "List the five steps of the video's Part 2 strategy.",
            "back": "1) Establish the main topic. 2) Review the bullet points and keep only the ones you want. 3) Add any other helpful angles. 4) Compose your answer — decide what to say. 5) Speak naturally until the examiner stops you.",
            "kind": "structure",
            "ref": "04:31:03 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-c9",
            "front": "Why is 'establish the main topic' step one?",
            "back": "If you don't really understand what the cue card asks, you start speaking and go off on a tangent for two minutes. Take time to be certain so you stick to the actual topic.",
            "kind": "strategy",
            "ref": "04:31:16 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-c10",
            "front": "How should you use the cue card's bullet points?",
            "back": "As a menu, not a mandatory checklist: highlight the points you can talk about and delete the rest — e.g. drop 'explain why it's important to you' if you can't answer it. They stay available if you need them.",
            "kind": "strategy",
            "ref": "04:31:30 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-c11",
            "front": "What kinds of extra prompts does the video suggest adding to a cue card?",
            "back": "Introduce the topic, describe it, talk about its past or future, say who got it for you, or how often you use it. Four official bullets can become five to eight talking points.",
            "kind": "strategy",
            "ref": "04:32:26 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-c12",
            "front": "What should you NOT spend your full one-minute preparation doing?",
            "back": "Just thinking about bullet points. Compose yourself, decide what you'll actually say, and check each chosen point can be developed for two minutes. It takes practice to do this in 60 seconds.",
            "kind": "timing",
            "ref": "04:34:03 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-c13",
            "front": "When should you stop speaking in Part 2?",
            "back": "Never stop yourself early: speak naturally until the examiner interrupts you at two minutes. They will stop you — and most well-prepared candidates don't even reach their bullet points.",
            "kind": "timing",
            "ref": "04:34:37 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-c14",
            "front": "Why is the 'menu of prompts' strategy so effective?",
            "back": "It gives you freedom to talk only about what you're comfortable with, so you never run out of things to say. That removes the biggest failure chain: running dry → losing fluency and coherence → repeating → panicking.",
            "kind": "strategy",
            "ref": "04:34:57 · Part 2 Strategy",
            "source": "video"
          },
          {
            "id": "s-p2-c15",
            "front": "Where do genuine IELTS Speaking Part 2 questions come from — and how should you practise?",
            "back": "Only Cambridge, the British Council or IDP; treat anything else as fake. Plan for one minute, record a two-minute answer on your phone (use a stopwatch), then listen back and critique your own fluency, coherence, grammar, pronunciation and vocabulary.",
            "kind": "checklist",
            "ref": "04:35:42 · Part 2 Practice",
            "source": "video"
          },
          {
            "id": "s-p2-c16",
            "front": "What does Rashmi's Part 2 demo show?",
            "back": "She used the strategy to speak fluently about her £25,000 degree at Queen's — why it was worth it (infrastructure, teaching quality, international peers, learning outside class) and why she chose it (analytics, Russell Group brand). She had previously run out of ideas.",
            "kind": "strategy",
            "ref": "04:38:22 · Part 2 Demo",
            "source": "video"
          },
          {
            "id": "g-s-p2-c1",
            "front": "What is the common mistake versus the actual requirement in Part 2?",
            "back": "Mistake: “I must cover every bullet point.” Actual requirement: talk about the topic at the top of the card and keep your speech flowing for two minutes.",
            "kind": "strategy",
            "ref": "Guide · Slide 157",
            "source": "guide"
          },
          {
            "id": "g-s-p2-c2",
            "front": "How do you keep a Part 2 talk flowing for two minutes?",
            "back": "Tell stories, give specific examples, and “show, don’t just tell”. These keep you generating content instead of running dry after 30 seconds.",
            "kind": "strategy",
            "ref": "Guide · Slide 157",
            "source": "guide"
          },
          {
            "id": "g-s-p2-c3",
            "front": "What does natural high-scoring Part 2 speech sound like?",
            "back": "It may include pauses and occasional self-correction; it does not use complex vocabulary in every sentence. The overall impression is effortless natural communication.",
            "kind": "mindset",
            "ref": "Guide · Slide 160",
            "source": "guide"
          },
          {
            "id": "g-s-p2-c4",
            "front": "What are warning signs of a memorised Part 2 answer?",
            "back": "Unnatural vocabulary choices, zero hesitation, lack of self-correction, and content that doesn’t quite match the question.",
            "kind": "trap",
            "ref": "Guide · Slide 161",
            "source": "guide"
          }
        ]
      },
      "3": {
        "label": "Part 3",
        "tagline": "Abstract discussion: develop one or two ideas deeply — never list, never freeze.",
        "coverage": "mixed",
        "notes": [
          {
            "id": "s-p3-n1",
            "title": "Part 3: abstract, not about you",
            "text": "Same topics as Part 1, but about the world in general: 'Why do many people spend their free time shopping?' isn't asking about your habits. Treat it like a Task 2 essay spoken aloud — get into the idea and develop it.",
            "kind": "strategy",
            "ref": "04:46:46 · Speaking Part 3",
            "source": "video"
          },
          {
            "id": "s-p3-n2",
            "title": "The #1 problem: undeveloped answers",
            "text": "Examiners listen for your ability to talk at length, explain fully, give examples and show different sides. One- or two-sentence answers aren't enough — and still, don't count sentences.",
            "kind": "trap",
            "ref": "04:48:31 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-n3",
            "title": "Develop one or two ideas deeply",
            "text": "Rattling off six reasons ('they like shopping, they have more money, they want new clothes…') is listing, not developing. Pick one or two and go deep: why? what does that mean? can you give an example?",
            "kind": "trap",
            "ref": "04:50:12 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-n4",
            "title": "You're not scored on your ideas",
            "text": "It's not an ideas test, knowledge test or IQ test. The examiner scores pronunciation, grammar, vocabulary and fluency/coherence — so attempt an answer and develop it in English.",
            "kind": "mindset",
            "ref": "04:49:34 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-n5",
            "title": "Use the vocabulary you actually own",
            "text": "You're judged on range and accuracy, so don't force 'golden words' or idioms you can't control — they cause errors and stall fluency. Build vocabulary daily before the test; on the day, use what you have.",
            "kind": "language",
            "ref": "04:51:24 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-n6",
            "title": "Never leave an answer unattempted",
            "text": "'I don't know', 'That's an interesting question' or 'I've never thought about that' followed by silence earns nothing for that answer. The examiner must hear you attempt it, even if you know nothing about the topic.",
            "kind": "trap",
            "ref": "04:52:45 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-n7",
            "title": "Hard questions are a compliment",
            "text": "Examiners have easy, medium and hard Part 3 questions and ramp up when they think you're good. Difficult questions mean they're stretching your language; getting none means they don't rate you highly.",
            "kind": "mindset",
            "ref": "04:53:04 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-n8",
            "title": "Your 'no idea' rescue line",
            "text": "If you're stuck: 'I've never really thought about that — I have no idea. But if I had to give an answer, this is what I'd say…' Then attempt it properly. Never just stop.",
            "kind": "strategy",
            "ref": "04:56:24 · Part 3 Solutions",
            "source": "video"
          },
          {
            "id": "s-p3-n9",
            "title": "One weak answer won't sink you",
            "text": "You're judged on the totality of your answers, not one answer — a band 7 candidate doesn't drop to a 5 after one struggle. Attempt it, leave it, and don't let stress spill into the next answer.",
            "kind": "mindset",
            "ref": "04:56:37 · Part 3 Solutions",
            "source": "video"
          },
          {
            "id": "s-p3-n10",
            "title": "Strategy 1: Answer–Explain–Example",
            "text": "Answer the question with one clear idea, explain it, then give a concrete example. Practise it on most questions, but stay flexible on test day rather than forcing every answer into the frame.",
            "kind": "structure",
            "ref": "04:57:16 · Part 3 Strategy",
            "source": "video"
          },
          {
            "id": "s-p3-n11",
            "title": "Strategy 2: both sides, then you",
            "text": "State what some people think with a reason and example, what others think with a reason and example, then your own view. It's a reliable way to fill time with genuinely developed ideas.",
            "kind": "structure",
            "ref": "04:59:28 · Part 3 Strategy",
            "source": "video"
          },
          {
            "id": "s-p3-n12",
            "title": "Remember the test's real purpose",
            "text": "The speaking test checks whether you can clearly communicate with someone in an English-speaking environment — not whether you have impressive ideas or memorised grammar. Don't overthink; aim to communicate naturally.",
            "kind": "mindset",
            "ref": "04:54:21 · Part 3 Solutions",
            "source": "video"
          },
          {
            "id": "g-s-p3-n1",
            "title": "Part 3 = depth of thinking",
            "text": "Part 3 tests abstract discussion. Don’t just state an opinion and stop — develop it to show depth, critical analysis and complex ideas.",
            "kind": "strategy",
            "ref": "Guide · Slide 158",
            "source": "guide"
          },
          {
            "id": "g-s-p3-n2",
            "title": "Use Answer → Explanation → Example",
            "text": "State your position directly, develop your reasoning, then illustrate with a specific example. This simple three-part structure works for every Part 3 answer.",
            "kind": "structure",
            "ref": "Guide · Slide 158",
            "source": "guide"
          },
          {
            "id": "g-s-p3-n3",
            "title": "Reuse the same simple framework",
            "text": "For “Why do people enjoy travelling?”, answer “People travel to experience something different from their daily routine,” explain why new places feel exciting, then give a personal example (e.g. ordering coffee in Japan).",
            "kind": "language",
            "ref": "Guide · Slide 158",
            "source": "guide"
          },
          {
            "id": "g-s-p3-n4",
            "title": "Inappropriate vocabulary hurts",
            "text": "Formal literary words like “magnificent” or “splendid” in a casual discussion sound unnatural. Use real vocabulary you fully control and that fits the context.",
            "kind": "trap",
            "ref": "Guide · Slide 170",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "s-p3-c1",
            "front": "What is the key difference between Part 1 and Part 3 questions on the same topic?",
            "back": "Part 1 asks about you personally ('What did you do last weekend?'); Part 3 asks an abstract question about the world in general ('Why do many people spend their free time shopping?'). You may mention yourself in Part 3, but the question isn't about you.",
            "kind": "strategy",
            "ref": "04:46:17 · Speaking Part 3",
            "source": "video"
          },
          {
            "id": "s-p3-c2",
            "front": "What is the number-one Part 3 problem examiners see?",
            "back": "Lack of development — one- or two-sentence answers. They want you to talk at length, go in-depth, explain fully, give examples and show different sides. Don't count sentences; ask 'Have I fully developed this?'",
            "kind": "trap",
            "ref": "04:48:31 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-c3",
            "front": "Why is listing many ideas a weak Part 3 technique?",
            "back": "You're assessed on development, not idea count. Listing six reasons ('more money, they like clothes, lots of restaurants…') skips explanation. Take one or two ideas and go deep: why more money? what is it spent on? example?",
            "kind": "trap",
            "ref": "04:50:12 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-c4",
            "front": "Should you worry about having 'no ideas' or 'not enough knowledge' in Part 3?",
            "back": "No. It's not an ideas, knowledge or IQ test — the examiner scores pronunciation, grammar, vocabulary and fluency/coherence. What matters is attempting and developing an answer in English.",
            "kind": "mindset",
            "ref": "04:49:34 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-c5",
            "front": "How should you handle difficult vocabulary in Part 3?",
            "back": "Use the vocabulary you already have and develop the answer fully — a wide range then emerges naturally. Reaching for high-level 'golden words' or idioms you can't use accurately causes errors and hurts fluency. Build vocabulary before the test, not during it.",
            "kind": "language",
            "ref": "04:51:24 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-c6",
            "front": "What happens if you answer a Part 3 question with 'I don't know'?",
            "back": "You receive no score for that answer, because the examiner must hear you attempt it. Even if you know nothing about the topic, make an attempt — that's exactly what they're looking for.",
            "kind": "trap",
            "ref": "04:52:45 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-c7",
            "front": "What does it mean if Part 3 questions keep getting harder?",
            "back": "It's a good sign: the examiner has easy, medium and hard questions and moves up when they think you're capable. They're stretching your language, not trying to catch you out.",
            "kind": "mindset",
            "ref": "04:53:04 · Part 3 Problems",
            "source": "video"
          },
          {
            "id": "s-p3-c8",
            "front": "What exact phrase can rescue an 'I have no idea' moment in Part 3?",
            "back": "'I've never really thought about that — I have no idea. But if I had to give an answer, this is what I'd say…' Then give a real attempt. Saying the phrase and stopping earns nothing.",
            "kind": "strategy",
            "ref": "04:56:24 · Part 3 Solutions",
            "source": "video"
          },
          {
            "id": "s-p3-c9",
            "front": "How much can one weak Part 3 answer hurt your score?",
            "back": "Very little. You're scored on the totality of your answers, not a single one — a band 7 speaker doesn't fall to band 5 after one struggle. Attempt it, leave it, and don't let stress affect the next question.",
            "kind": "mindset",
            "ref": "04:56:37 · Part 3 Solutions",
            "source": "video"
          },
          {
            "id": "s-p3-c10",
            "front": "What is Part 3 Strategy 1, and how does the video apply it to 'Why do many people spend their free time shopping?'",
            "back": "Answer → Explain → Example. Answer: people love shopping, especially at weekends. Explain: centres mix shops with cinemas and restaurants, so families can do everything in one place. Example: Victoria Square near the speaker — designer shops, cinema, restaurants.",
            "kind": "structure",
            "ref": "04:57:16 · Part 3 Strategy",
            "source": "video"
          },
          {
            "id": "s-p3-c11",
            "front": "What is Part 3 Strategy 2, and when is it useful?",
            "back": "'Some people think X (explain + example), others think Y (explain + example), I think Z.' It suits opinion/discussion questions like 'More young people are going to university — is this a good thing?' and guarantees several developed strands.",
            "kind": "structure",
            "ref": "04:59:28 · Part 3 Strategy",
            "source": "video"
          },
          {
            "id": "s-p3-c12",
            "front": "In the Strategy 2 demo on university, what arguments were given on each side?",
            "back": "Positive: more students from poorer backgrounds can attend, narrowing the rich–poor gap (UK free places → over 50% now go). Negative: not everyone is academically inclined; carpenters, mechanics and software engineers can learn via apprenticeships. View: decide per student — medicine or law needs university; otherwise a trade avoids debt.",
            "kind": "structure",
            "ref": "04:59:47 · Part 3 Strategy",
            "source": "video"
          },
          {
            "id": "s-p3-c13",
            "front": "What does Rashmi's Part 3 answer on 'Can money buy happiness?' demonstrate?",
            "back": "A personal 'no', supported by her volunteering experience (it taught her money isn't everything); she then acknowledges the other side — money reduces misery if you have shelter and food — and concludes it depends on what money means to each person.",
            "kind": "strategy",
            "ref": "05:02:03 · Part 3 Demo",
            "source": "video"
          },
          {
            "id": "s-p3-c14",
            "front": "What is the real purpose of the speaking test, according to the Part 3 lesson?",
            "back": "To check whether you can clearly communicate with someone in an English-speaking (or non-English-speaking) environment — not to show off ideas or memorised grammar and vocabulary. Don't overthink; focus on communicating naturally.",
            "kind": "mindset",
            "ref": "04:54:21 · Part 3 Solutions",
            "source": "video"
          },
          {
            "id": "g-s-p3-c1",
            "front": "What is the three-part structure for Part 3 answers?",
            "back": "1) Direct answer — state your position clearly. 2) Explanation — develop your reasoning. 3) Example — illustrate with specifics.",
            "kind": "structure",
            "ref": "Guide · Slide 158",
            "source": "guide"
          },
          {
            "id": "g-s-p3-c2",
            "front": "Give the model Part 3 answer for “Why do people enjoy travelling?”",
            "back": "“People travel to experience something different from their daily routine.” Explain that everything feels fresh and exciting in a new place — food, culture, how people interact. Example: in Japan even ordering coffee became an adventure.",
            "kind": "language",
            "ref": "Guide · Slide 158",
            "source": "guide"
          },
          {
            "id": "g-s-p3-c3",
            "front": "What does Part 3 test, compared with Part 1?",
            "back": "Part 1 is simple personal questions; Part 3 is abstract discussion demanding deeper thinking, complex ideas and critical analysis. Use a different strategy with more developed answers.",
            "kind": "strategy",
            "ref": "Guide · Slide 153",
            "source": "guide"
          },
          {
            "id": "g-s-p3-c4",
            "front": "Which pitfall matters most in Part 3?",
            "back": "Not answering the question while trying to show off vocabulary, plus inappropriate vocabulary and repeated grammar errors. Answer the actual question in natural language you control.",
            "kind": "trap",
            "ref": "Guide · Slide 170",
            "source": "guide"
          }
        ]
      }
    }
  },
  "vocabulary": {
    "label": "Vocabulary",
    "overview": {
      "notes": [
        {
          "id": "g-v-o-n1",
          "title": "Vocabulary improvement = 3 steps",
          "text": "Read and Listen → Record → Review. Studies show the number-one way to build vocabulary is reading and listening to genuine English — then recording and regularly reviewing new words.",
          "kind": "structure",
          "ref": "Guide · Slide 231",
          "source": "guide"
        },
        {
          "id": "g-v-o-n2",
          "title": "It is also a vocabulary test",
          "text": "Reading and Listening are as much vocabulary tests as skills tests. A wider vocabulary makes both easier; build it through genuine reading/listening, recording and review.",
          "kind": "mindset",
          "ref": "Guide · Slide 61",
          "source": "guide"
        },
        {
          "id": "g-v-o-n3",
          "title": "Read what you love, every day",
          "text": "Don’t read boring word lists. Read something you are passionate about every day; underline new words/phrases, guess their meaning before checking, and use free blogs, news sites and eBooks.",
          "kind": "strategy",
          "ref": "Guide · Slide 232",
          "source": "guide"
        },
        {
          "id": "g-v-o-n4",
          "title": "Listen to what you love",
          "text": "Listen to topics you enjoy (sport, fashion, podcasts, YouTube) and write down new words/phrases. Listen on the go and note words later — consistent listening builds vocabulary.",
          "kind": "strategy",
          "ref": "Guide · Slide 233",
          "source": "guide"
        },
        {
          "id": "g-v-o-n5",
          "title": "Record more than the meaning",
          "text": "Use a notebook or app (e.g. Memrise): add collocations, synonyms, antonyms, pronunciation, example sentences and pictures — not just a translation or definition.",
          "kind": "language",
          "ref": "Guide · Slide 234",
          "source": "guide"
        },
        {
          "id": "g-v-o-n6",
          "title": "Review at 1 week, 2 weeks, 1 month",
          "text": "Review new words one week, two weeks and one month after learning them. Make it fun (Memrise/Quizlet, word games, stories) and use them in speaking and writing when appropriate.",
          "kind": "timing",
          "ref": "Guide · Slide 235",
          "source": "guide"
        },
        {
          "id": "g-v-o-n7",
          "title": "5–10 minutes daily beats cramming",
          "text": "It is much more effective to review new words for 5–10 minutes per day than to leave everything until the day before the test. Make review part of your daily routine.",
          "kind": "mindset",
          "ref": "Guide · Slide 235",
          "source": "guide"
        },
        {
          "id": "g-v-o-n8",
          "title": "Free resources are enough",
          "text": "BBC News, The Guardian, Ted Talks, YouTube, podcasts, Memrise, Quizlet and free eBooks give you everything you need. You do not need to spend money to improve vocabulary.",
          "kind": "checklist",
          "ref": "Guide · Slide 236",
          "source": "guide"
        }
      ],
      "cards": [
        {
          "id": "g-v-o-c1",
          "front": "What is the Vocabulary Improvement Plan’s 3-step process?",
          "back": "1) Read and Listen to genuine English; 2) Record new words and phrases in a notebook or app; 3) Review them regularly so they stay in your memory.",
          "kind": "structure",
          "ref": "Guide · Slide 231",
          "source": "guide"
        },
        {
          "id": "g-v-o-c2",
          "front": "How should you read to build vocabulary?",
          "back": "Read something you are passionate about every day. When you spot a new word/phrase, underline or write it down, guess its meaning before looking it up, and use free blogs, news sites and eBooks.",
          "kind": "strategy",
          "ref": "Guide · Slide 232",
          "source": "guide"
        },
        {
          "id": "g-v-o-c3",
          "front": "How can you make listening build vocabulary on a busy day?",
          "back": "Listen to something you love (podcasts, YouTube, shows on interests) while walking, working out, travelling or working, and write down the new words/phrases when you get home.",
          "kind": "strategy",
          "ref": "Guide · Slide 233",
          "source": "guide"
        },
        {
          "id": "g-v-o-c4",
          "front": "What should a good vocabulary record include?",
          "back": "The word/phrase plus collocations, synonyms, antonyms, pronunciation, an example sentence, a picture — not just the definition. A phone app or notebook both work.",
          "kind": "language",
          "ref": "Guide · Slide 234",
          "source": "guide"
        },
        {
          "id": "g-v-o-c5",
          "front": "What review schedule does the guide recommend?",
          "back": "Review each new word one week, two weeks and one month after first learning it. Make it fun with Memrise/Quizlet or stories, and use the words in speaking/writing when appropriate.",
          "kind": "timing",
          "ref": "Guide · Slide 235",
          "source": "guide"
        },
        {
          "id": "g-v-o-c6",
          "front": "What is more effective: 5–10 minutes daily or cramming before the test?",
          "back": "5–10 minutes of review per day is much more effective than leaving all review until the day before the test. Make review a routine.",
          "kind": "mindset",
          "ref": "Guide · Slide 235",
          "source": "guide"
        },
        {
          "id": "g-v-o-c7",
          "front": "Name three free vocabulary resources from the guide.",
          "back": "Any three of: BBC News, The Guardian, Stitcher/podcasts, YouTube, TED Talks, Quizlet, Memrise, free eBooks.",
          "kind": "checklist",
          "ref": "Guide · Slide 236",
          "source": "guide"
        }
      ]
    },
    "parts": {
      "1": {
        "label": "Read & Listen",
        "tagline": "Step 1 — encounter real words in context through reading and listening.",
        "coverage": "guide",
        "notes": [
          {
            "id": "g-v-p1-n1",
            "title": "Step 1: Read and listen",
            "text": "The number-one way learners improve vocabulary is reading and listening to genuine sources of English. Both should happen daily, using topics you enjoy.",
            "kind": "strategy",
            "ref": "Guide · Slide 231",
            "source": "guide"
          },
          {
            "id": "g-v-p1-n2",
            "title": "Guess before you check",
            "text": "When you meet a new word in reading or listening, try to guess its meaning from context before using a dictionary or checking a translation. This builds exam-day inference skills.",
            "kind": "strategy",
            "ref": "Guide · Slide 232",
            "source": "guide"
          },
          {
            "id": "g-v-p1-n3",
            "title": "Read every day",
            "text": "Make reading in English part of your daily routine: choose blogs, websites, news sites or eBooks you actually enjoy. Reading something you love means you learn more effectively.",
            "kind": "mindset",
            "ref": "Guide · Slide 232",
            "source": "guide"
          },
          {
            "id": "g-v-p1-n4",
            "title": "Listen on the go",
            "text": "Use dead time — walking, travelling, working out — to listen to favourite podcasts or YouTube clips. Jot down new words when you get home.",
            "kind": "timing",
            "ref": "Guide · Slide 233",
            "source": "guide"
          },
          {
            "id": "g-v-p1-n5",
            "title": "Use free sources",
            "text": "You don’t need to pay: BBC News, The Guardian, YouTube, podcasts, TED Talks and free eBooks cover thousands of topics and accents.",
            "kind": "checklist",
            "ref": "Guide · Slide 232",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "g-v-p1-c1",
            "front": "What is the number-one way to improve vocabulary, according to the guide?",
            "back": "Reading and listening to genuine sources of English — not memorising decontextualised word lists.",
            "kind": "strategy",
            "ref": "Guide · Slide 231",
            "source": "guide"
          },
          {
            "id": "g-v-p1-c2",
            "front": "What three things should you do when reading to build vocabulary?",
            "back": "Spot and underline/write down new words; guess what they mean before writing them down; read something you enjoy every day.",
            "kind": "strategy",
            "ref": "Guide · Slide 232",
            "source": "guide"
          },
          {
            "id": "g-v-p1-c3",
            "front": "How can listening fit into a busy schedule?",
            "back": "Listen to things you love via podcasts/YouTube on the go (walking, travelling, working out) and write down the new words/phrases when you get home.",
            "kind": "timing",
            "ref": "Guide · Slide 233",
            "source": "guide"
          },
          {
            "id": "g-v-p1-c4",
            "front": "Why guess meaning before checking a dictionary?",
            "back": "Guessing from context strengthens the inference skill you need in IELTS Reading and Listening; checking afterwards confirms whether your guess was close.",
            "kind": "strategy",
            "ref": "Guide · Slide 232",
            "source": "guide"
          }
        ]
      },
      "2": {
        "label": "Record",
        "tagline": "Step 2 — capture new words with enough detail to remember and use them.",
        "coverage": "guide",
        "notes": [
          {
            "id": "g-v-p2-n1",
            "title": "Step 2: Record new words",
            "text": "You must record any new words or phrases you hear or read; otherwise they fade. A cheap notebook or a phone app (e.g. Memrise) is enough.",
            "kind": "structure",
            "ref": "Guide · Slide 234",
            "source": "guide"
          },
          {
            "id": "g-v-p2-n2",
            "title": "Don’t write only the meaning",
            "text": "Add things that help you remember: collocations, synonyms, antonyms, pronunciation, example sentences and pictures. Build a complete book of new words and phrases.",
            "kind": "language",
            "ref": "Guide · Slide 234",
            "source": "guide"
          },
          {
            "id": "g-v-p2-n3",
            "title": "Make entries personal",
            "text": "Use new words in your own sentences and examples so they become personally meaningful and easier to recall when speaking or writing.",
            "kind": "strategy",
            "ref": "Guide · Slide 167",
            "source": "guide"
          },
          {
            "id": "g-v-p2-n4",
            "title": "Use your phone",
            "text": "Many apps let you record word lists and review them anywhere; choose one you will actually use daily.",
            "kind": "checklist",
            "ref": "Guide · Slide 234",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "g-v-p2-c1",
            "front": "What should you use to record vocabulary?",
            "back": "A simple notebook (it need not be expensive) or a phone app such as Memrise that lets you store and review lists.",
            "kind": "checklist",
            "ref": "Guide · Slide 234",
            "source": "guide"
          },
          {
            "id": "g-v-p2-c2",
            "front": "What details should accompany each new word in your record?",
            "back": "Not just the meaning: collocations, synonyms, antonyms, pronunciation, example sentences and pictures help you remember and use the word naturally.",
            "kind": "language",
            "ref": "Guide · Slide 234",
            "source": "guide"
          },
          {
            "id": "g-v-p2-c3",
            "front": "Why practise words in your own sentences?",
            "back": "It makes the vocabulary personally meaningful and helps you use it accurately when speaking or writing — one of the guide’s four effective vocabulary strategies.",
            "kind": "strategy",
            "ref": "Guide · Slide 167",
            "source": "guide"
          },
          {
            "id": "g-v-p2-c4",
            "front": "What should a vocabulary entry for a new phrase include beyond the definition?",
            "back": "At least two of: collocations, synonyms, antonyms, pronunciation, an example sentence, a picture.",
            "kind": "language",
            "ref": "Guide · Slide 234",
            "source": "guide"
          }
        ]
      },
      "3": {
        "label": "Review",
        "tagline": "Step 3 — revisit words regularly, make it fun, and use them.",
        "coverage": "guide",
        "notes": [
          {
            "id": "g-v-p3-n1",
            "title": "Step 3: Review regularly",
            "text": "Review new words one week, two weeks and one month after first learning them. Regular review is essential to retain them in long-term memory.",
            "kind": "timing",
            "ref": "Guide · Slide 235",
            "source": "guide"
          },
          {
            "id": "g-v-p3-n2",
            "title": "Make review fun",
            "text": "Play word games on Memrise or Quizlet, or get creative and tell stories using your new words. Fun review keeps you consistent.",
            "kind": "mindset",
            "ref": "Guide · Slide 235",
            "source": "guide"
          },
          {
            "id": "g-v-p3-n3",
            "title": "Use the words actively",
            "text": "Try to use new words the way you would in the Speaking or Writing test — include them in answers when appropriate. Production strengthens memory.",
            "kind": "strategy",
            "ref": "Guide · Slide 235",
            "source": "guide"
          },
          {
            "id": "g-v-p3-n4",
            "title": "Daily routine beats cramming",
            "text": "Review for 5–10 minutes per day rather than leaving everything until the day before the test. Make it part of your routine.",
            "kind": "timing",
            "ref": "Guide · Slide 235",
            "source": "guide"
          }
        ],
        "cards": [
          {
            "id": "g-v-p3-c1",
            "front": "What is the recommended review schedule for new vocabulary?",
            "back": "One week, two weeks and one month after first learning the word should be enough to retain it.",
            "kind": "timing",
            "ref": "Guide · Slide 235",
            "source": "guide"
          },
          {
            "id": "g-v-p3-c2",
            "front": "How can you make vocabulary review fun?",
            "back": "Use word games on Memrise or Quizlet, or get creative and tell stories using your new words.",
            "kind": "mindset",
            "ref": "Guide · Slide 235",
            "source": "guide"
          },
          {
            "id": "g-v-p3-c3",
            "front": "How should you actively use new words?",
            "back": "Use them the way you would in the Speaking or Writing test — include them in your answers when appropriate.",
            "kind": "strategy",
            "ref": "Guide · Slide 235",
            "source": "guide"
          },
          {
            "id": "g-v-p3-c4",
            "front": "Why is daily review better than cramming?",
            "back": "Reviewing for 5–10 minutes per day is much more effective for retention than leaving everything until the day before the test.",
            "kind": "timing",
            "ref": "Guide · Slide 235",
            "source": "guide"
          }
        ]
      }
    }
  }
};

export function getExamTips(section) {
  return EXAM_TIPS[section] || null;
}

export function getPreExamTips(section, partNo = null) {
  const sec = EXAM_TIPS[section];
  if (!sec) return null;
  if (partNo != null && partNo !== '') {
    const key = String(partNo);
    return { section, sec, partKey: key, part: sec.parts?.[key] || null, overview: sec.overview };
  }
  return { section, sec, part: null, overview: sec.overview };
}

export function videoTimeUrl(ref) {
  const match = String(ref || '').match(/(\d\d):(\d\d):(\d\d)/);
  if (!match) return VIDEO_TIPS_SOURCE.url;
  const seconds = Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
  return `${VIDEO_TIPS_SOURCE.url}?t=${seconds}`;
}
