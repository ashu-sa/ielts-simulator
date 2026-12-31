// Speaking test prompts — Cambridge IELTS 19 Academic (Tests 1–4)

export const SPEAKING = {
  1: {
    parts: [
      {
        id: 'part1',
        label: 'Part 1',
        subtitle: 'Introduction and interview',
        durationLabel: '4–5 minutes',
        intro: 'The examiner asks you about yourself, your home, work or studies and other familiar topics.',
        topics: [
          {
            title: 'International food',
            questions: ['What food from your country would you recommend to people from other countries? [Why?]'],
          },
        ],
      },
      {
        id: 'part2',
        label: 'Part 2',
        subtitle: 'Individual long turn',
        prepSec: 60,
        speakSec: 120,
        intro: 'You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.',
        cueTitle: 'Describe a law that was introduced in your country and that you thought was a very good idea.',
        bullets: ['what the law was', 'who introduced it', 'when and why it was introduced'],
        finalPrompt: 'and explain why you thought this law was such a good idea.',
      },
      {
        id: 'part3',
        label: 'Part 3',
        subtitle: 'Two-way discussion',
        durationLabel: '4–5 minutes',
        intro: 'The examiner asks further questions connected to the Part 2 topic.',
        topics: [
          {
            title: 'School rules',
            questions: [
              'What kinds of rules are common in a school?',
              'How important is it to have rules in a school?',
              'What do you recommend should happen if children break school rules?',
            ],
          },
          {
            title: 'Working in the legal profession',
            questions: [
              'Can you suggest why many students decide to study law at university?',
              'What are the key personal qualities needed to be a successful lawyer?',
              'Do you agree that working in the legal profession is very stressful?',
            ],
          },
        ],
      },
    ],
  },
  2: {
    parts: [
      {
        id: 'part1',
        label: 'Part 1',
        subtitle: 'Introduction and interview',
        durationLabel: '4–5 minutes',
        intro: 'The examiner asks you about yourself, your home, work or studies and other familiar topics.',
        topics: [
          {
            title: 'Travelling by plane',
            questions: [
              'Have you travelled a lot by plane? [To where? / Why not?]',
              'Why do you think some people enjoy travelling by plane?',
              'Would you like to live near an airport? [Why / Why not?]',
              'In the future, do you think that you will travel by plane more often? [Why / Why not?]',
            ],
          },
        ],
      },
      {
        id: 'part2',
        label: 'Part 2',
        subtitle: 'Individual long turn',
        prepSec: 60,
        speakSec: 120,
        intro: 'You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.',
        cueTitle: 'Describe a person from your country who has won a prize, award or medal.',
        bullets: ['who this person is', 'which prize, award or medal they received', 'what they did to win this'],
        finalPrompt: 'and explain whether you think it was right that this person received this prize, award or medal.',
      },
      {
        id: 'part3',
        label: 'Part 3',
        subtitle: 'Two-way discussion',
        durationLabel: '4–5 minutes',
        intro: 'The examiner asks further questions connected to the Part 2 topic.',
        topics: [
          {
            title: 'Rewards for children at school',
            questions: [
              'What types of school prizes do children in your country receive?',
              'What do you think are the advantages of rewarding schoolchildren for good work?',
              'Do you agree that it’s more important for children to receive rewards from their parents than from teachers?',
            ],
          },
          {
            title: 'Rewards for sportspeople',
            questions: [
              'Do you think that some sportspeople (e.g., top footballers) are paid too much money?',
              'Should everyone on a team get the same prize money when they win?',
              'Do you agree with the view that, in sport, taking part is more important than winning?',
            ],
          },
        ],
      },
    ],
  },
  3: {
    parts: [
      {
        id: 'part1',
        label: 'Part 1',
        subtitle: 'Introduction and interview',
        durationLabel: '4–5 minutes',
        intro: 'The examiner asks you about yourself, your home, work or studies and other familiar topics.',
        topics: [
          {
            title: 'Holidays',
            questions: [
              'Do you prefer spending holidays with friends or with family? [Why?]',
              'What kind of holiday accommodation do you like to stay in? [Why?]',
              'What plans do you have for your next holiday?',
              'Is your city or region a good place for other people to visit on holiday? [Why / Why not?]',
            ],
          },
        ],
      },
      {
        id: 'part2',
        label: 'Part 2',
        subtitle: 'Individual long turn',
        prepSec: 60,
        speakSec: 120,
        intro: 'You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.',
        cueTitle: 'Describe a car journey you made that took longer than expected.',
        bullets: ['where you were going', 'who you were with', 'how you felt during the journey'],
        finalPrompt: 'and explain why this car journey took longer than expected.',
      },
      {
        id: 'part3',
        label: 'Part 3',
        subtitle: 'Two-way discussion',
        durationLabel: '4–5 minutes',
        intro: 'The examiner asks further questions connected to the Part 2 topic.',
        topics: [
          {
            title: 'Driving a car',
            questions: [
              'How interested are young people in your country in learning to drive?',
              'What are the differences between driving in the countryside and driving in the city?',
              'Do you consider most drivers where you live to be good drivers?',
            ],
          },
          {
            title: 'Electric cars',
            questions: [
              'How popular are electric cars in your country?',
              'In what ways could more people be persuaded to buy electric cars?',
              'Do you think all cars will be electric one day?',
            ],
          },
        ],
      },
    ],
  },
  4: {
    parts: [
      {
        id: 'part1',
        label: 'Part 1',
        subtitle: 'Introduction and interview',
        durationLabel: '4–5 minutes',
        intro: 'The examiner asks you about yourself, your home, work or studies and other familiar topics.',
        topics: [
          {
            title: 'Cafés',
            questions: [
              'Do you have a favourite café? [Why / Why not?]',
              'Do you often go to cafés by yourself? [Why / Why not?]',
              'What do you think helps to make a café very popular? [Why?]',
              'Why do some people prefer cafés that are part of large chains, rather than small, local cafés?',
            ],
          },
        ],
      },
      {
        id: 'part2',
        label: 'Part 2',
        subtitle: 'Individual long turn',
        prepSec: 60,
        speakSec: 120,
        intro: 'You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.',
        cueTitle: 'Describe a place you visited that has beautiful views.',
        bullets: ['where this place is', 'when and why you visited it', 'what views you can see from this place'],
        finalPrompt: 'and explain why you think these views are so beautiful.',
      },
      {
        id: 'part3',
        label: 'Part 3',
        subtitle: 'Two-way discussion',
        durationLabel: '4–5 minutes',
        intro: 'The examiner asks further questions connected to the Part 2 topic.',
        topics: [
          {
            title: 'The beauty industry',
            questions: [
              'Do you agree that most beauty products are a waste of money?',
              'How does the beauty industry advertise its products so successfully?',
              'What do you think of the view that beauty products should not be advertised to children?',
            ],
          },
          {
            title: 'Beauty and culture',
            questions: [
              'Why do many people equate youth with beauty?',
              'Do you think that being beautiful could affect a person’s success in life?',
              'Why might society’s ideas about beauty change over time?',
            ],
          },
        ],
      },
    ],
  },
};
