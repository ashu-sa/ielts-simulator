// Exam tips & sticky notes, distilled from the YouTube video and preparation guide
// "IELTS 2027 Complete 11 Hour Course" by IELTS Advantage
// https://youtu.be/xGtKdsVxV8A
//
// Sources:
//  1) YouTube: "IELTS 2027 Complete 11 Hour Course" by IELTS Advantage
//  2) PDF: "The Complete IELTS Preparation Guide" (237 slides)
// Sections: listening, reading, writing, speaking (+ vocabulary from the PDF guide).
// Each section has overview { notes } and parts keyed by part number.
// Note fields: id, title, text, kind, ref, source ('video' | 'guide' | 'applied' | 'exam-essentials').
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
