// Cambridge IELTS 20 & 21 Academic
// These two supplied PDFs are used in "paper mode": the original exam pages are
// displayed as images, while answers are typed into an on-screen answer sheet
// and marked against the official answer keys below. Nothing is borrowed from
// another Cambridge number.

import { assetUrl } from '../lib/assets.js';

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const c20Page = (n) => assetUrl(`/papers/c20/p-${String(n).padStart(2, '0')}.jpg`);
const c21Page = (n) => assetUrl(`/papers/c21/p-${String(n).padStart(3, '0')}.jpg`);
const c21Key = (n) => assetUrl(`/papers/c21/k-${String(n).padStart(3, '0')}.jpg`);

const C20_DURATIONS = {
  1: [501.319, 514.554, 479.028, 472.573],
  2: [408.253, 428.896, 422.441, 571.466],
  3: [439.693, 525.421, 446.566, 512.998],
  4: [442.34, 508.494, 472.735, 482.743],
};
const C21_DURATIONS = {
  1: [467.331, 445.544, 416.601, 544.463],
  2: [503.408, 368.118, 446.041, 457.163],
  3: [431.992, 410.54, 391.967, 560.218],
  4: [425.706, 432.98, 390.348, 443.964],
};

const C20_META = [
  { id: 1, theme: 'Wildlife, elms & judgement', blurb: 'The kākāpō, bringing elms back to Britain and how stress changes judgement.', topics: ['The kākāpō', 'To Britain (elms)', 'How stress affects our judgement'], accent: '#d7f06a' },
  { id: 2, theme: 'Manatees, habits & robo-umpires', blurb: 'Manatees, the psychology of procrastination and baseball’s robot umpires.', topics: ['Manatees', 'Procrastination', 'Invasion of the Robot Umpires'], accent: '#ffb36b' },
  { id: 3, theme: 'Frozen food, reefs & robots', blurb: 'The frozen food revolution, saving coral reefs and our relationship with robots.', topics: ['Frozen Food', 'Coral reefs', 'Robots and us'], accent: '#87d8ff' },
  { id: 4, theme: 'Art, climate & guard dogs', blurb: 'Georgia O’Keeffe, adapting to climate change and livestock guard dogs.', topics: ['Georgia O’Keeffe', 'Adapting to climate change', 'Livestock guard dogs'], accent: '#e7a7ff' },
];
const C21_META = [
  { id: 1, theme: 'Art, silence & sugar', blurb: 'The Davies sisters, why we need silence and a global history of sugar.', topics: ['The Davies Sisters', 'Why we need silence', 'The World of Sugar'], accent: '#d7f06a' },
  { id: 2, theme: 'Dreams, heritage & AI', blurb: 'Do animals dream, the kingdom of Mapungubwe and the promises and risks of AI.', topics: ['Do animals dream?', 'Mapungubwe', 'Artificial Intelligence'], accent: '#ffb36b' },
  { id: 3, theme: 'Conservation, cities & history', blurb: 'Saving the saiga antelope, getting around a fast-growing city and rethinking the past.', topics: ['Saving the saiga', 'Urban transport', 'Rethinking the Past'], accent: '#87d8ff' },
  { id: 4, theme: 'Language, learning & craft', blurb: 'English-medium education, multilingualism in India and the art of globemaking.', topics: ['English-medium education', 'Multilingualism in India', 'The Globemakers'], accent: '#e7a7ff' },
];

// ---------------- Official answer keys: Cambridge 20 ----------------
const C20_ANSWERS = {
  1: {
    listening: {
      1: 'fish', 2: 'roof', 3: 'Spanish', 4: 'vegetarian', 5: 'Audley', 6: 'hotel', 7: 'reviews', 8: 'local', 9: '30 / thirty', 10: 'average',
      11: 'A', 12: 'B', 13: 'C', 14: 'A', 15: 'B', 16: 'C',
      17: 'A,E', 18: 'A,E', 19: 'C,E', 20: 'C,E',
      21: 'C,E', 22: 'C,E', 23: 'A,C', 24: 'A,C', 25: 'A,B', 26: 'A,B',
      27: 'A', 28: 'B', 29: 'A', 30: 'C',
      31: 'factories', 32: 'dead', 33: 'whale', 34: 'apartments', 35: 'park', 36: 'art', 37: 'beaches', 38: 'ferry', 39: 'bikes', 40: 'drone',
    },
    reading: {
      1: 'FALSE', 2: 'FALSE', 3: 'FALSE', 4: 'NOT GIVEN', 5: 'TRUE', 6: 'TRUE', 7: 'bulbs', 8: 'soil', 9: 'feathers', 10: 'deer', 11: '1980', 12: 'funding', 13: 'stakeholders',
      14: 'C', 15: 'G', 16: 'B', 17: 'E', 18: 'C', 19: 'B', 20: 'A', 21: 'B', 22: 'C', 23: 'A', 24: 'oak', 25: 'flooring', 26: 'keel',
      27: 'C', 28: 'A', 29: 'D', 30: 'C', 31: 'B', 32: 'G', 33: 'F', 34: 'E', 35: 'D', 36: 'YES', 37: 'NOT GIVEN', 38: 'NO', 39: 'YES', 40: 'YES',
    },
  },
  2: {
    listening: {
      1: 'break', 2: 'time', 3: 'shower', 4: 'money', 5: 'memory', 6: 'lifting', 7: 'fall', 8: 'taxi', 9: 'insurance', 10: 'stress',
      11: 'D', 12: 'I', 13: 'H', 14: 'E', 15: 'A', 16: 'B', 17: 'B', 18: 'A', 19: 'B', 20: 'A',
      21: 'D', 22: 'G', 23: 'B', 24: 'A', 25: 'E', 26: 'C', 27: 'A', 28: 'A', 29: 'B', 30: 'C',
      31: 'photos / photographs / pictures', 32: 'vegan', 33: 'chefs / cooks', 34: 'journalists / reporters', 35: 'health', 36: 'coffee', 37: 'environment', 38: 'reputation', 39: 'price / cost', 40: 'soil',
    },
    reading: {
      1: 'tail', 2: 'flippers', 3: 'hair', 4: 'seagrasses', 5: 'lips', 6: 'buoyancy', 7: 'TRUE', 8: 'NOT GIVEN', 9: 'FALSE', 10: 'NOT GIVEN', 11: 'TRUE', 12: 'NOT GIVEN', 13: 'TRUE',
      14: 'B', 15: 'F', 16: 'B', 17: 'laziness', 18: 'anxious', 19: 'threats', 20: 'exams', 21: 'perfectionists', 22: 'guilt',
      23: 'A,C', 24: 'A,C', 25: 'A,E', 26: 'A,E',
      27: 'NO', 28: 'YES', 29: 'NOT GIVEN', 30: 'NO', 31: 'NOT GIVEN', 32: 'YES', 33: 'FALSE', 34: 'D', 35: 'H', 36: 'B', 37: 'G', 38: 'B', 39: 'D', 40: 'C',
    },
  },
  3: {
    listening: {
      1: '239', 2: 'modern', 3: 'lamp', 4: 'Aaron', 5: 'damage', 6: 'electronic', 7: 'insurance', 8: 'space', 9: 'app', 10: 'exchanges',
      11: 'B', 12: 'A', 13: 'A', 14: 'C', 15: 'B', 16: 'C', 17: 'B', 18: 'A', 19: 'G', 20: 'E',
      21: 'B', 22: 'A', 23: 'C', 24: 'A', 25: 'C', 26: 'B', 27: 'F', 28: 'E', 29: 'B', 30: 'D',
      31: 'adaptation', 32: 'cognitive', 33: 'desks', 34: 'taps', 35: 'blue', 36: 'voice', 37: 'pregnant', 38: 'shoulders', 39: 'police', 40: 'temperature',
    },
    reading: {
      1: 'potatoes', 2: 'butter', 3: 'meat', 4: 'crystals', 5: 'cellophane', 6: 'tin', 7: 'refrigerator', 8: 'NOT GIVEN', 9: 'TRUE', 10: 'FALSE', 11: 'TRUE', 12: 'FALSE', 13: 'NOT GIVEN',
      14: 'v', 15: 'ii', 16: 'iv', 17: 'vii', 18: 'iii', 19: 'vi', 20: 'C,E', 21: 'C,E', 22: 'B,D', 23: 'B,D', 24: 'tentacles', 25: 'protection', 26: 'colour',
      27: 'A', 28: 'C', 29: 'B', 30: 'A', 31: 'B', 32: 'A', 33: 'C', 34: 'C', 35: 'B', 36: 'D', 37: 'B', 38: 'C', 39: 'B', 40: 'C',
    },
  },
  4: {
    listening: {
      1: 'Kings', 2: '125', 3: 'walking', 4: 'boat', 5: 'Tuesday', 6: 'space', 7: 'vegetarian', 8: '2.30', 9: '75', 10: 'port',
      11: 'B,C', 12: 'B,C', 13: 'A,C', 14: 'A,C', 15: 'D', 16: 'F', 17: 'B', 18: 'H', 19: 'C', 20: 'G',
      21: 'C,E', 22: 'C,E', 23: 'A,C', 24: 'A,C', 25: 'C', 26: 'A', 27: 'A', 28: 'B', 29: 'B', 30: 'C',
      31: 'rats', 32: 'snakes', 33: 'tourism', 34: 'traffic', 35: 'rain', 36: 'poison', 37: 'building', 38: 'dog', 39: 'noise', 40: 'combination',
    },
    reading: {
      1: 'teacher', 2: 'charcoal', 3: 'skyscrapers', 4: 'flowers', 5: 'bones', 6: 'landscape', 7: 'rivers',
      8: 'FALSE', 9: 'TRUE', 10: 'FALSE', 11: 'TRUE', 12: 'NOT GIVEN', 13: 'NOT GIVEN',
      14: 'C', 15: 'A', 16: 'D', 17: 'F', 18: 'pumps', 19: 'dams', 20: 'float', 21: 'crops', 22: 'trees', 23: 'B', 24: 'E', 25: 'A', 26: 'C',
      27: 'D', 28: 'G', 29: 'B', 30: 'C', 31: 'B', 32: 'D', 33: 'E', 34: 'B', 35: 'C', 36: 'A', 37: 'jackals', 38: 'diseases', 39: 'food', 40: 'foxes',
    },
  },
};

// ---------------- Official answer keys: Cambridge 21 ----------------
const C21_ANSWERS = {
  1: {
    listening: {
      1: '10 / ten', 2: 'weather', 3: 'safety', 4: 'discount', 5: 'dictionary', 6: 'certificate', 7: 'towel', 8: 'cafe / café', 9: 'videos', 10: 'Lockers / lockers',
      11: 'A', 12: 'B', 13: 'A', 14: 'A', 15: 'A', 16: 'C', 17: 'C', 18: 'A', 19: 'B', 20: 'C',
      21: 'B,D', 22: 'B,D', 23: 'C,E', 24: 'C,E', 25: 'G', 26: 'B', 27: 'F', 28: 'H', 29: 'A', 30: 'E',
      31: 'metal(s)', 32: 'slow', 33: 'demand', 34: 'equator', 35: 'recycle', 36: 'fungus', 37: 'weather', 38: 'strong', 39: 'roots', 40: 'soil',
    },
    reading: {
      1: 'mining', 2: 'education', 3: 'notes', 4: 'journals', 5: 'Venice', 6: 'canteen', 7: 'friends',
      8: 'TRUE', 9: 'NOT GIVEN', 10: 'FALSE', 11: 'NOT GIVEN', 12: 'TRUE', 13: 'TRUE',
      14: 'C', 15: 'B', 16: 'A', 17: 'G', 18: 'breath', 19: 'questionnaire', 20: 'wellbeing', 21: 'depression', 22: 'C', 23: 'A', 24: 'B', 25: 'D', 26: 'C',
      27: 'B', 28: 'A', 29: 'C', 30: 'A', 31: 'H', 32: 'E', 33: 'I', 34: 'A', 35: 'G', 36: 'C', 37: 'YES', 38: 'NOT GIVEN', 39: 'NO', 40: 'YES',
    },
  },
  2: {
    listening: {
      1: '(the) 13(th) (of) January / 13.01 / 13.1', 2: '48 / forty-eight', 3: 'pizza', 4: 'India', 5: 'mirror', 6: '(the) 6(th) (of) April / 06.04 / 6.4', 7: 'natural', 8: '67.50 / sixty-seven fifty', 9: 'shirt', 10: 'hammer',
      11: 'B,E', 12: 'B,E', 13: 'C,D', 14: 'C,D', 15: 'F', 16: 'B', 17: 'D', 18: 'A', 19: 'H', 20: 'E',
      21: 'B,E', 22: 'B,E', 23: 'C,D', 24: 'C,D', 25: 'A,C', 26: 'A,C', 27: 'C', 28: 'D', 29: 'F', 30: 'A',
      31: 'pollution', 32: 'tax', 33: 'chocolate', 34: 'timing', 35: 'cost', 36: 'rules', 37: 'diving', 38: 'vegan', 39: 'wifi', 40: 'videos',
    },
    reading: {
      1: 'rats', 2: 'visual', 3: 'half', 4: 'temperature', 5: 'vivid', 6: 'TRUE', 7: 'FALSE', 8: 'NOT GIVEN', 9: 'FALSE', 10: 'TRUE', 11: 'FALSE', 12: 'NOT GIVEN', 13: 'NOT GIVEN',
      14: 'E', 15: 'G', 16: 'C', 17: 'D', 18: 'B', 19: 'A', 20: 'B,D', 21: 'B,D', 22: 'prosperity', 23: 'whistles', 24: 'bodies', 25: 'ancestors', 26: 'jewellery / jewelry',
      27: 'B', 28: 'A', 29: 'C', 30: 'F', 31: 'G', 32: 'I', 33: 'C', 34: 'A', 35: 'D', 36: 'NO', 37: 'NOT GIVEN', 38: 'NO', 39: 'YES', 40: 'B',
    },
  },
  3: {
    listening: {
      1: 'Northern', 2: 'week', 3: '250 / two hundred and fifty', 4: 'voucher', 5: 'window', 6: 'books', 7: 'blanket', 8: 'dolphins', 9: 'Drum', 10: 'Italian',
      11: 'C,E', 12: 'C,E', 13: 'B,E', 14: 'B,E', 15: 'B', 16: 'C', 17: 'F', 18: 'A', 19: 'B', 20: 'D',
      21: 'B,D', 22: 'B,D', 23: 'D,E', 24: 'D,E', 25: 'G', 26: 'B', 27: 'F', 28: 'A', 29: 'H', 30: 'D',
      31: 'disease', 32: 'ecosystem', 33: 'holiday(s)', 34: 'pets', 35: 'sugar', 36: 'light', 37: 'virus', 38: 'behaviour / behavior', 39: 'database', 40: 'photograph',
    },
    reading: {
      1: 'dust', 2: 'blood', 3: 'coat', 4: 'horns', 5: 'habitat', 6: 'routes', 7: 'streams',
      8: 'FALSE', 9: 'FALSE', 10: 'TRUE', 11: 'NOT GIVEN', 12: 'TRUE', 13: 'NOT GIVEN',
      14: 'NOT GIVEN', 15: 'FALSE', 16: 'NOT GIVEN', 17: 'TRUE', 18: 'FALSE', 19: 'lanes', 20: 'boarding', 21: 'wheelchairs', 22: 'fuel', 23: 'flood', 24: 'smartcards', 25: 'gates', 26: 'queues',
      27: 'A', 28: 'A', 29: 'D', 30: 'A', 31: 'E', 32: 'F', 33: 'D', 34: 'B', 35: 'NO', 36: 'NOT GIVEN', 37: 'NOT GIVEN', 38: 'YES', 39: 'YES', 40: 'NO',
    },
  },
  4: {
    listening: {
      1: 'Leigh', 2: 'motorbike', 3: 'hairdresser', 4: 'suit', 5: 'laptop', 6: 'Monday', 7: 'coffee', 8: 'books', 9: 'plants', 10: 'cinema',
      11: 'C,E', 12: 'C,E', 13: 'A,B', 14: 'A,B', 15: 'C', 16: 'G', 17: 'D', 18: 'A', 19: 'F', 20: 'B',
      21: 'B', 22: 'A', 23: 'B', 24: 'B', 25: 'E', 26: 'I', 27: 'A', 28: 'D', 29: 'H', 30: 'G',
      31: 'routine', 32: 'trials', 33: 'calming', 34: 'pillows', 35: 'anxiety', 36: 'medication', 37: 'awake', 38: 'distraction', 39: 'nature', 40: 'volume',
    },
    reading: {
      1: 'TRUE', 2: 'FALSE', 3: 'TRUE', 4: 'NOT GIVEN', 5: 'NOT GIVEN', 6: 'FALSE', 7: 'TRUE',
      8: 'cow dung', 9: 'fermentation (process)', 10: 'pipes', 11: 'time', 12: 'money', 13: 'price',
      14: 'I', 15: 'J', 16: 'H', 17: 'B', 18: 'E', 19: 'F', 20: 'NO', 21: 'NOT GIVEN', 22: 'YES', 23: 'NO', 24: 'C', 25: 'D', 26: 'D',
      27: 'G', 28: 'J', 29: 'I', 30: 'C', 31: 'A', 32: 'E', 33: 'NO', 34: 'NOT GIVEN', 35: 'NOT GIVEN', 36: 'YES', 37: 'B', 38: 'C', 39: 'D', 40: 'A',
    },
  },
};

// ---------------- Cambridge 21 Writing ----------------
const C21_WRITING = {
  1: [
    {
      id: 1, label: 'Task 1', recommendedMinutes: 20, minWords: 150,
      prompt: 'The graph below gives information about the number of jobs in four sectors of the economy in the US between 1960 and 2020.',
      pageFiles: [c21Page(30)], samplePages: [c21Key(126), c21Key(127)],
    },
    {
      id: 2, label: 'Task 2', recommendedMinutes: 40, minWords: 250,
      prompt: 'The best way to provide enough homes in large cities is to build tall apartment blocks.\n\nTo what extent do you agree or disagree with this statement?',
      pageFiles: [c21Page(31)], samplePages: [c21Key(128), c21Key(129)],
    },
  ],
  2: [
    {
      id: 1, label: 'Task 1', recommendedMinutes: 20, minWords: 150,
      prompt: 'The plans below show a college cafe before it was redesigned and how it looks now.',
      pageFiles: [c21Page(52)], samplePages: [c21Key(130)],
    },
    {
      id: 2, label: 'Task 2', recommendedMinutes: 40, minWords: 250,
      prompt: 'Some people say that in the digital age, theatres and cinemas are no longer important as people can watch all the entertainment they want online. Others argue that theatres and cinemas are still important both economically and culturally.\n\nDiscuss both these views and give your own opinion.',
      pageFiles: [c21Page(53)], samplePages: [c21Key(131), c21Key(132)],
    },
  ],
  3: [
    {
      id: 1, label: 'Task 1', recommendedMinutes: 20, minWords: 150,
      prompt: 'The diagram below shows how one type of desert, known as a rain-shadow desert, is formed.',
      pageFiles: [c21Page(73)], samplePages: [c21Key(133), c21Key(134)],
    },
    {
      id: 2, label: 'Task 2', recommendedMinutes: 40, minWords: 250,
      prompt: 'All university undergraduate courses should include a period of time spent studying abroad or doing a work placement.\n\nDo you think the advantages of this would outweigh the disadvantages?',
      pageFiles: [c21Page(74)], samplePages: [c21Key(135), c21Key(136)],
    },
  ],
  4: [
    {
      id: 1, label: 'Task 1', recommendedMinutes: 20, minWords: 150,
      prompt: 'The chart and table below show the results of a survey of library users at a university.',
      pageFiles: [c21Page(95)], samplePages: [c21Key(137), c21Key(138)],
    },
    {
      id: 2, label: 'Task 2', recommendedMinutes: 40, minWords: 250,
      prompt: 'Some people argue that primary schools focus too much on formal learning.\n\nTo what extent do you agree with this opinion?\n\nHow important do you think it is for children to play as well as learn in the primary school classroom?',
      pageFiles: [c21Page(96)], samplePages: [c21Key(139), c21Key(140)],
    },
  ],
};

// ---------------- Cambridge 21 Speaking ----------------
const c21Speaking = {
  1: [
    { id: 'part1', label: 'Part 1', subtitle: 'Introduction and interview', durationLabel: '4–5 minutes', intro: 'The examiner asks you about yourself, your home, work or studies and other familiar topics.', topics: [{ title: 'Hairstyles', questions: ['Where do you go to get a haircut?', 'Have you changed your hairstyle recently?', 'Would you ever change the colour of your hair?', 'Do you enjoy going to the hairdresser/barber?'] }] },
    { id: 'part2', label: 'Part 2', subtitle: 'Individual long turn', prepSec: 60, speakSec: 120, intro: 'You have one minute to prepare, then speak for one to two minutes. You can make notes.', cueTitle: 'Describe a time when you used information for tourists, for example from a guidebook or online.', bullets: ['where you got this information', 'what place this information was about', 'what information you got'], finalPrompt: 'and explain whether this information was very helpful for you.' },
    { id: 'part3', label: 'Part 3', subtitle: 'Two-way discussion', durationLabel: '4–5 minutes', intro: 'The examiner asks further questions connected to the Part 2 topic.', topics: [{ title: 'Different types of holidays', questions: ['What are the most popular kinds of holidays for people from your country to go on?', 'Do you think most people prefer to have a holiday abroad rather than in their own country?', 'Why do some people want to do absolutely nothing when they go away on holiday?'] }, { title: 'Tourist attractions', questions: ['What are the kinds of tourist attraction that visitors to your country like to see?', 'Do you think tourist attractions such as museums should be free for local people to visit?', 'What can make a tourist attraction disappointing for visitors?'] }] },
  ],
  2: [
    { id: 'part1', label: 'Part 1', subtitle: 'Introduction and interview', durationLabel: '4–5 minutes', intro: 'The examiner asks you about yourself, your home, work or studies and other familiar topics.', topics: [{ title: 'Cities', questions: ['How well do you know the capital city of your country?', 'Do you think cities are exciting places to live?', 'Why do some people dislike living in a city?', 'If you could visit any city in the world, where would you go?'] }] },
    { id: 'part2', label: 'Part 2', subtitle: 'Individual long turn', prepSec: 60, speakSec: 120, intro: 'You have one minute to prepare, then speak for one to two minutes. You can make notes.', cueTitle: 'Describe a time when you read or heard something that you thought was not true.', bullets: ['where you read/heard this', 'what you read/heard', 'why you thought it was not true'], finalPrompt: 'and explain how you felt about reading/hearing this thing that you thought was not true.' },
    { id: 'part3', label: 'Part 3', subtitle: 'Two-way discussion', durationLabel: '4–5 minutes', intro: 'The examiner asks further questions connected to the Part 2 topic.', topics: [{ title: 'Honesty and children', questions: ['Do you think children are more honest than adults?', 'Why do adults tell children it’s important to be honest?', 'Do you think there are sometimes good reasons for adults not to tell children the truth?'] }, { title: 'Honesty and advertising', questions: ['Are there any claims in advertisements that are sometimes not true?', 'Why do people still buy things even when they know advertisements aren’t completely accurate?', 'Do you think advertisements that are dishonest should be banned?'] }] },
  ],
  3: [
    { id: 'part1', label: 'Part 1', subtitle: 'Introduction and interview', durationLabel: '4–5 minutes', intro: 'The examiner asks you about yourself, your home, work or studies and other familiar topics.', topics: [{ title: 'Spending and saving money', questions: ['When you go shopping, do you usually pay for things by cash or by card?', 'Are you generally careful about how much money you spend?', 'Have you ever spent money on something you didn’t need?', 'How important is it to you to save money for the future?'] }] },
    { id: 'part2', label: 'Part 2', subtitle: 'Individual long turn', prepSec: 60, speakSec: 120, intro: 'You have one minute to prepare, then speak for one to two minutes. You can make notes.', cueTitle: 'Describe an interesting garden or park you have seen.', bullets: ['where this garden or park is', 'how big it is', 'what you saw in this garden/park'], finalPrompt: 'and explain why you think this garden/park is interesting.' },
    { id: 'part3', label: 'Part 3', subtitle: 'Two-way discussion', durationLabel: '4–5 minutes', intro: 'The examiner asks further questions connected to the Part 2 topic.', topics: [{ title: 'Homes and gardens', questions: ['What are the advantages of having a home with a garden?', 'How could people living in apartment blocks grow plants and vegetables?', 'How interested are people in your country in TV shows and magazines about gardens?'] }, { title: 'Gardening as a hobby', questions: ['Do you think that gardening is a hobby mainly for older people?', 'What are the benefits for people of gardening as a hobby?', 'Will gardening be a more popular hobby in the future?'] }] },
  ],
  4: [
    { id: 'part1', label: 'Part 1', subtitle: 'Introduction and interview', durationLabel: '4–5 minutes', intro: 'The examiner asks you about yourself, your home, work or studies and other familiar topics.', topics: [{ title: 'Bread', questions: ['When do you usually eat bread?', 'How important is bread in your culture?', 'Have you tried any kinds of bread from other countries?', 'Would you be interested in learning how to make bread?'] }] },
    { id: 'part2', label: 'Part 2', subtitle: 'Individual long turn', prepSec: 60, speakSec: 120, intro: 'You have one minute to prepare, then speak for one to two minutes. You can make notes.', cueTitle: 'Describe a person you know who is very competitive.', bullets: ['who this person is', 'what this person is competitive about', 'how successful this person is'], finalPrompt: 'and explain why you think this person is so competitive.' },
    { id: 'part3', label: 'Part 3', subtitle: 'Two-way discussion', durationLabel: '4–5 minutes', intro: 'The examiner asks further questions connected to the Part 2 topic.', topics: [{ title: 'Competitions', questions: ['What kinds of competitions do people like to enter in your country?', 'What do you think is the best kind of prize to win in a competition?', 'Why do people like watching quiz shows and other competitions on TV?'] }, { title: 'Being competitive in sports', questions: ['How important is it to be very competitive at sport?', 'Do you think sportspeople perform better when they play against competitors who are stronger than they are?', 'Why do some people think that taking part in sport is more important than winning?'] }] },
  ],
};

// ---------------- C20 page ranges & assembly ----------------
const C20_PAGES = {
  1: { listening: [1, 6], reading: [7, 16] },
  2: { listening: [17, 22], reading: [23, 31] },
  3: { listening: [32, 37], reading: [38, 48] },
  4: { listening: [49, 54], reading: [55, 63] },
};
const C21_PAGES = {
  1: { listening: [11, 16], reading: [17, 29], writing: [30, 31], speaking: [32, 32], keyL: 118, keyR: 119 },
  2: { listening: [33, 38], reading: [39, 51], writing: [52, 53], speaking: [54, 54], keyL: 120, keyR: 121 },
  3: { listening: [55, 60], reading: [61, 72], writing: [73, 74], speaking: [75, 75], keyL: 122, keyR: 123 },
  4: { listening: [76, 81], reading: [82, 94], writing: [95, 96], speaking: [97, 97], keyL: 124, keyR: 125 },
};

const buildC20Test = (id) => {
  const meta = C20_META.find((m) => m.id === id);
  const pg = C20_PAGES[id];
  const durations = C20_DURATIONS[id];
  return {
    ...meta, book: 20, mode: 'paper',
    availableSections: ['listening', 'reading'],
    unavailableNote: 'The supplied Cambridge 20 PDF contains the Listening and Reading tests and their answer keys only — Writing and Speaking are not included, so they are not mixed in from another book.',
    listening: {
      durationSec: Math.round(durations.reduce((a, b) => a + b, 0) + 120),
      durations, reviewSec: 120,
      pageFiles: range(pg.listening[0], pg.listening[1]).map(c20Page),
      audioUrl: (part) => assetUrl(`/audio/c20/t${id}-part${part}.m4a`),
    },
    reading: {
      durationSec: 3600,
      pageFiles: range(pg.reading[0], pg.reading[1]).map(c20Page),
      passages: [{ from: 1, to: 13, label: 'Passage 1' }, { from: 14, to: 26, label: 'Passage 2' }, { from: 27, to: 40, label: 'Passage 3' }],
    },
    writing: { available: false, durationSec: 3600, tasks: [] },
    speaking: { available: false, parts: [] },
    answers: C20_ANSWERS[id],
    keyPages: { listening: c20Page(63 + id), reading: c20Page(64 + id) },
    samplePages: [],
  };
};

const buildC21Test = (id) => {
  const meta = C21_META.find((m) => m.id === id);
  const pg = C21_PAGES[id];
  const durations = C21_DURATIONS[id];
  return {
    ...meta, book: 21, mode: 'paper',
    availableSections: ['listening', 'reading', 'writing', 'speaking'],
    unavailableNote: null,
    listening: {
      durationSec: Math.round(durations.reduce((a, b) => a + b, 0) + 120),
      durations, reviewSec: 120,
      pageFiles: range(pg.listening[0], pg.listening[1]).map(c21Page),
      audioUrl: (part) => assetUrl(`/audio/c21/t${id}-part${part}.mp3`),
    },
    reading: {
      durationSec: 3600,
      pageFiles: range(pg.reading[0], pg.reading[1]).map(c21Page),
      passages: [{ from: 1, to: 13, label: 'Passage 1' }, { from: 14, to: 26, label: 'Passage 2' }, { from: 27, to: 40, label: 'Passage 3' }],
    },
    writing: {
      available: true, durationSec: 3600,
      tasks: C21_WRITING[id].map((t) => ({ ...t })),
    },
    speaking: { available: true, parts: c21Speaking[id] },
    answers: C21_ANSWERS[id],
    keyPages: { listening: c21Key(pg.keyL), reading: c21Key(pg.keyR) },
    samplePages: C21_WRITING[id].flatMap((t) => t.samplePages),
  };
};

export const PAPER_BOOKS = {
  20: {
    id: 20, label: 'Cambridge 20', short: 'C20', edition: 'Cambridge IELTS 20 Academic',
    note: 'Listening & Reading only: Writing and Speaking are not in the supplied Cambridge 20 PDF.',
    books: { 1: buildC20Test(1), 2: buildC20Test(2), 3: buildC20Test(3), 4: buildC20Test(4) },
    meta: C20_META,
    answerKeyPages: range(64, 71).map(c20Page),
    writingSamplePages: [],
    speakingBank: null,
    writingAvailable: false,
  },
  21: {
    id: 21, label: 'Cambridge 21', short: 'C21', edition: 'Cambridge IELTS 21 Academic',
    note: 'All four skills, official answer keys and sample Writing answers from the supplied Cambridge 21 PDF.',
    books: { 1: buildC21Test(1), 2: buildC21Test(2), 3: buildC21Test(3), 4: buildC21Test(4) },
    meta: C21_META,
    answerKeyPages: [118, 119, 120, 121, 122, 123, 124, 125].map(c21Key),
    writingSamplePages: range(126, 140).map(c21Key),
    speakingBank: c21Speaking,
    writingAvailable: true,
    writingTasks: C21_WRITING,
  },
};
