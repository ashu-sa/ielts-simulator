// Examiner question queues for the interactive (voice) Speaking exam.
// Part 1 begins with the standard examiner warm-up, then the book's topic
// questions; Part 2 is the cue card; Part 3 is the discussion.

export const SPEAKING_WARM_UP = [
  'Good morning. My name is Alex, and I will be your examiner today. Can you tell me your full name, please?',
  'Thank you. And what shall I call you?',
  'Let’s talk about where you live. Do you live in a house or a flat?',
  'How long have you lived there?',
  'Now let’s move on to work or studies. Do you work, or are you a student?',
  'What do you like most about it?',
];

function flattenTopics(part) {
  const out = [];
  for (const topic of part?.topics || []) {
    for (const question of topic.questions || []) {
      out.push({ topic: topic.title, text: question });
    }
  }
  return out;
}

export function buildSpeakingPrompts(parts, stage) {
  const part1 = parts?.[0];
  const part2 = parts?.[1];
  const part3 = parts?.[2];

  if (stage === 'part1') {
    const list = SPEAKING_WARM_UP.map((text, i) => ({ id: `p1-warm-${i}`, part: 1, text }));
    let lastTopic = null;
    for (const q of flattenTopics(part1)) {
      if (q.topic && q.topic !== lastTopic) {
        list.push({ id: `p1-topic-${q.topic}`, part: 1, text: `Let’s talk about ${q.topic.toLowerCase()}.`, lead: true });
        lastTopic = q.topic;
      }
      list.push({ id: `p1-${q.topic || 'q'}-${q.text.slice(0, 24)}`, part: 1, text: q.text });
    }
    return list;
  }

  if (stage === 'part3') {
    const list = [{
      id: 'p3-intro',
      part: 3,
      lead: true,
      text: 'We’ve been talking about your topic. I’d now like to discuss some more general questions related to it.',
    }];
    let lastTopic = null;
    for (const q of flattenTopics(part3)) {
      if (q.topic && q.topic !== lastTopic) {
        list.push({ id: `p3-topic-${q.topic}`, part: 3, lead: true, text: `Let’s consider ${q.topic.toLowerCase()}.` });
        lastTopic = q.topic;
      }
      list.push({ id: `p3-${q.topic || 'q'}-${q.text.slice(0, 24)}`, part: 3, text: q.text });
    }
    return list;
  }

  if (stage === 'part2-prep') {
    const bullets = (part2?.bullets || []).join('; ');
    return [{
      id: 'p2-cue',
      part: 2,
      text: `Now I’m going to give you a topic, and I’d like you to talk about it for one to two minutes. You have one minute to think about what you’re going to say. Here is your topic: ${part2?.cueTitle || ''} You should say: ${bullets}. ${part2?.finalPrompt || ''} You have one minute to make some notes.`,
    }];
  }

  return [];
}

export function speakingStageForPart(partNo) {
  const n = Number(partNo);
  if (n === 1) return 'part1';
  if (n === 2) return 'part2-prep';
  if (n === 3) return 'part3';
  return 'part1';
}
