// Structured Reading questions for Cambridge 20 & 21 Academic, converted from
// the supplied PDFs so these tests render with the same passage-left /
// question-forms-right layout as Cambridge 19.
//
// Group kinds and fields match src/data/reading.js:
//  notes/table (html with [[n]] placeholders), matching (items + box.options),
//  single (MCQ), tfng, ynng, multi (choose TWO letters).
// Official answer keys remain in src/data/paperBooks.js (C20_ANSWERS/C21_ANSWERS).

export const PAPER_READING_QUESTIONS = {
 "20": {
  "1": [
   {
    "id": "p20-t1-p1-g1",
    "passage": 1,
    "from": 1,
    "to": 6,
    "kind": "tfng",
    "title": "Questions 1–6",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 1?",
     "In boxes 1–6 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "TRUE",
      "text": "if the statement agrees with the information"
     },
     {
      "key": "FALSE",
      "text": "if the statement contradicts the information"
     },
     {
      "key": "NOT GIVEN",
      "text": "if there is no information on this"
     }
    ],
    "items": [
     {
      "q": 1,
      "text": "There are other parrots that share the kakapo's inability to fly."
     },
     {
      "q": 2,
      "text": "Adult kakapo produce chicks every year."
     },
     {
      "q": 3,
      "text": "Adult male kakapo bring food back to nesting females."
     },
     {
      "q": 4,
      "text": "The Polynesian rat was a greater threat to the kakapo than Polynesian settlers."
     },
     {
      "q": 5,
      "text": "Kakapo were transferred from Rakiura Island to other locations because they were at risk from feral cats."
     },
     {
      "q": 6,
      "text": "One Recovery Plan initiative that helped increase the kakapo population size was caring for struggling young birds."
     }
    ]
   },
   {
    "id": "p20-t1-p1-g2",
    "passage": 1,
    "from": 7,
    "to": 13,
    "kind": "notes",
    "title": "Questions 7–13",
    "instructions": [
     "Complete the notes below.",
     "Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
     "Write your answers in boxes 7–13 on your answer sheet."
    ],
    "html": "\n      <div class=\"note-box\">\n        <h3>New Zealand's kākāpō</h3>\n        <h4>A type of parrot:</h4>\n        <ul>\n          <li>diet consists of fern fronds, various parts of a tree and [[7]]</li>\n          <li>nests are created in [[8]] where eggs are laid.</li>\n        </ul>\n        <h4>Arrival of Polynesian settlers</h4>\n        <ul>\n          <li>the [[9]] of the kākāpō were used to make clothes.</li>\n        </ul>\n        <h4>Arrival of European colonisers</h4>\n        <ul>\n          <li>[[10]] were an animal which they introduced that ate the kākāpō's food sources.</li>\n        </ul>\n        <h4>Protecting kākāpō</h4>\n        <ul>\n          <li>Richard Henry, a conservationist, tried to protect the kākāpō.</li>\n          <li>a definite sighting of female kākāpō on Rakiura Island was reported in the year [[11]]</li>\n          <li>the Recovery Plan included an increase in [[12]]</li>\n          <li>a current goal of the Recovery Plan is to maintain the involvement of [[13]] in kākāpō protection.</li>\n        </ul>\n      </div>"
   },
   {
    "id": "p20-t1-p2-g1",
    "passage": 2,
    "from": 14,
    "to": 18,
    "kind": "matching",
    "title": "Questions 14–18",
    "instructions": [
     "Reading Passage 2 has seven sections, A–G.",
     "Which section contains the following information?",
     "Write the correct letter, A–G, in boxes 14–18 on your answer sheet.",
     "NB You may use any letter more than once."
    ],
    "hideBox": true,
    "box": {
     "title": "Sections",
     "options": [
      {
       "key": "A",
       "text": ""
      },
      {
       "key": "B",
       "text": ""
      },
      {
       "key": "C",
       "text": ""
      },
      {
       "key": "D",
       "text": ""
      },
      {
       "key": "E",
       "text": ""
      },
      {
       "key": "F",
       "text": ""
      },
      {
       "key": "G",
       "text": ""
      }
     ]
    },
    "items": [
     {
      "q": 14,
      "text": "reference to the research problems that arise from there being only a few surviving large elms"
     },
     {
      "q": 15,
      "text": "details of a difference of opinion about the value of reintroducing elms to Britain"
     },
     {
      "q": 16,
      "text": "reference to how Dutch elm disease was brought into Britain"
     },
     {
      "q": 17,
      "text": "a description of the conditions that have enabled a location in Britain to escape Dutch elm disease"
     },
     {
      "q": 18,
      "text": "reference to the stage at which young elms become vulnerable to Dutch elm disease"
     }
    ]
   },
   {
    "id": "p20-t1-p2-g2",
    "passage": 2,
    "from": 19,
    "to": 23,
    "kind": "matching",
    "title": "Questions 19–23",
    "instructions": [
     "Look at the following statements (Questions 19–23) and the list of people below.",
     "Match each statement with the correct person, A, B, or C.",
     "Write the correct letter, A, B or C, in boxes 19–23 on your answer sheet.",
     "NB You may use any letter more than once."
    ],
    "hideBox": false,
    "box": {
     "title": "List of People",
     "options": [
      {
       "key": "A",
       "text": "Matt Elliot"
      },
      {
       "key": "B",
       "text": "Karen Russell"
      },
      {
       "key": "C",
       "text": "Peter Bourne"
      }
     ]
    },
    "items": [
     {
      "q": 19,
      "text": "If a tree gets infected with Dutch elm disease, the damage rapidly becomes visible."
     },
     {
      "q": 20,
      "text": "It may be better to wait and see if the mature elms that have survived continue to flourish."
     },
     {
      "q": 21,
      "text": "There must be an explanation for the survival of some mature elms."
     },
     {
      "q": 22,
      "text": "We need to be aware that insects carrying Dutch elm disease are not very far away."
     },
     {
      "q": 23,
      "text": "You understand the effect Dutch elm disease has had when you see evidence of how prominent the tree once was."
     }
    ]
   },
   {
    "id": "p20-t1-p2-g3",
    "passage": 2,
    "from": 24,
    "to": 26,
    "kind": "notes",
    "title": "Questions 24–26",
    "instructions": [
     "Complete the summary below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 24–26 on your answer sheet."
    ],
    "html": "\n      <div class=\"note-box summary-box\">\n        <h3>Uses of a popular tree</h3>\n        <p>For hundreds of years, the only tree that was more popular in Britain than elm was [[24]]. Starting in the Bronze Age, many tools were made from elm and people also used it to make weapons. In the 18th century, it was grown to provide wood for boxes and [[25]]. Due to its strength, elm was often used for mining equipment and the Cutty Sark's [[26]] was also constructed from elm.</p>\n      </div>"
   },
   {
    "id": "p20-t1-p3-g1",
    "passage": 3,
    "from": 27,
    "to": 30,
    "kind": "single",
    "title": "Questions 27–30",
    "instructions": [
     "Choose the correct letter, A, B, C or D.",
     "Write the correct letter in boxes 27–30 on your answer sheet."
    ],
    "items": [
     {
      "q": 27,
      "text": "In the first paragraph, the writer introduces the topic of the text by",
      "options": [
       {
        "key": "A",
        "text": "defining some commonly used terms."
       },
       {
        "key": "B",
        "text": "questioning a widely held assumption."
       },
       {
        "key": "C",
        "text": "mentioning a challenge faced by everyone."
       },
       {
        "key": "D",
        "text": "specifying a situation which makes us most anxious."
       }
      ]
     },
     {
      "q": 28,
      "text": "What point does the writer make about firefighters in the second paragraph?",
      "options": [
       {
        "key": "A",
        "text": "The regular changes of stress levels in their working lives make them ideal study subjects."
       },
       {
        "key": "B",
        "text": "The strategies they use to handle stress are of particular interest to researchers."
       },
       {
        "key": "C",
        "text": "The stressful nature of their job is typical of many public service professions."
       },
       {
        "key": "D",
        "text": "Their personalities make them especially well-suited to working under stress."
       }
      ]
     },
     {
      "q": 29,
      "text": "What is the writer doing in the fourth paragraph?",
      "options": [
       {
        "key": "A",
        "text": "explaining their findings"
       },
       {
        "key": "B",
        "text": "justifying their approach"
       },
       {
        "key": "C",
        "text": "setting out their objectives"
       },
       {
        "key": "D",
        "text": "describing their methodology"
       }
      ]
     },
     {
      "q": 30,
      "text": "In the seventh paragraph, the writer describes a mechanism in the brain which",
      "options": [
       {
        "key": "A",
        "text": "enables people to respond more quickly to stressful situations."
       },
       {
        "key": "B",
        "text": "results in increased ability to control our levels of anxiety."
       },
       {
        "key": "C",
        "text": "produces heightened sensitivity to indications of external threats."
       },
       {
        "key": "D",
        "text": "is activated when there is a need to communicate a sense of danger."
       }
      ]
     }
    ]
   },
   {
    "id": "p20-t1-p3-g2",
    "passage": 3,
    "from": 31,
    "to": 35,
    "kind": "matching",
    "title": "Questions 31–35",
    "instructions": [
     "Complete each sentence with the correct ending, A–G, below.",
     "Write the correct letter, A–G, in boxes 31–35 on your answer sheet."
    ],
    "hideBox": false,
    "box": {
     "title": "Endings",
     "options": [
      {
       "key": "A",
       "text": "made them feel optimistic"
      },
      {
       "key": "B",
       "text": "took relatively little notice of bad news."
      },
      {
       "key": "C",
       "text": "responded to negative and positive information in the same way."
      },
      {
       "key": "D",
       "text": "were feeling under stress."
      },
      {
       "key": "E",
       "text": "put them in a stressful situation."
      },
      {
       "key": "F",
       "text": "behaved in a similar manner, regardless of the circumstances."
      },
      {
       "key": "G",
       "text": "thought it more likely that they would experience something bad."
      }
     ]
    },
    "items": [
     {
      "q": 31,
      "text": "At times when they were relaxed, the firefighters usually"
     },
     {
      "q": 32,
      "text": "The researchers noted that when the firefighters were stressed, they"
     },
     {
      "q": 33,
      "text": "When the firefighters were told good news, they always"
     },
     {
      "q": 34,
      "text": "The students' cortisol levels and heart rates were affected when the researchers"
     },
     {
      "q": 35,
      "text": "In both experiments, negative information was processed better when the subjects"
     }
    ]
   },
   {
    "id": "p20-t1-p3-g3",
    "passage": 3,
    "from": 36,
    "to": 40,
    "kind": "ynng",
    "title": "Questions 36–40",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 3?",
     "In boxes 36–40 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "YES",
      "text": "if the statement agrees with the claims of the writer"
     },
     {
      "key": "NO",
      "text": "if the statement contradicts the claims of the writer"
     },
     {
      "key": "NOT GIVEN",
      "text": "if it is impossible to say what the writer thinks about this"
     }
    ],
    "items": [
     {
      "q": 36,
      "text": "The tone of the content we post on social media tends to reflect the nature of the posts in our feeds."
     },
     {
      "q": 37,
      "text": "Phones have a greater impact on our stress levels than other electronic media devices."
     },
     {
      "q": 38,
      "text": "The more we read about a stressful public event on social media, the less able we are to take the information in."
     },
     {
      "q": 39,
      "text": "Stress created by social media posts can lead us to take unnecessary precautions."
     },
     {
      "q": 40,
      "text": "Our tendency to be affected by other people's moods can be used in a positive way."
     }
    ]
   }
  ],
  "2": [
   {
    "id": "p20-t2-p1-g1",
    "passage": 1,
    "from": 1,
    "to": 6,
    "kind": "notes",
    "title": "Questions 1–6",
    "instructions": [
     "Complete the notes below.",
     "Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
     "Write your answers in boxes 1–6 on your answer sheet."
    ],
    "html": "\n      <div class=\"note-box\">\n        <h3>Manatees</h3>\n        <h4>Appearance</h4>\n        <ul>\n          <li>look similar to dugongs, but with a differently shaped [[1]]</li>\n        </ul>\n        <h4>Movement</h4>\n        <ul>\n          <li>have fewer neck bones than most mammals</li>\n          <li>need to use their [[2]] to help to turn their bodies around in order to look sideways</li>\n          <li>sense vibrations in the water by means of [[3]] on their skin</li>\n        </ul>\n        <h4>Feeding</h4>\n        <ul>\n          <li>eat mainly aquatic vegetation, such as [[4]]</li>\n          <li>grasp and pull up plants with their [[5]]</li>\n        </ul>\n        <h4>Breathing</h4>\n        <ul>\n          <li>come to the surface for air every 2–4 minutes when awake and every 15–20 while sleeping</li>\n          <li>may regulate the [[6]] of their bodies by using muscles of diaphragm to store air internally</li>\n        </ul>\n      </div>"
   },
   {
    "id": "p20-t2-p1-g2",
    "passage": 1,
    "from": 7,
    "to": 13,
    "kind": "tfng",
    "title": "Questions 7–13",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 1?",
     "In boxes 7–13 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "TRUE",
      "text": "if the statement agrees with the information"
     },
     {
      "key": "FALSE",
      "text": "if the statement contradicts the information"
     },
     {
      "key": "NOT GIVEN",
      "text": "if there is no information on this"
     }
    ],
    "items": [
     {
      "q": 7,
      "text": "West Indian manatees can be found in a variety of different aquatic habitats."
     },
     {
      "q": 8,
      "text": "The Florida manatee lives in warmer waters than the Antillean manatee."
     },
     {
      "q": 9,
      "text": "The African manatee's range is limited to coastal waters between the West African countries of Mauritania and Angola."
     },
     {
      "q": 10,
      "text": "The extent of the loss of Amazonian manatees in the mid-twentieth century was only revealed many years later."
     },
     {
      "q": 11,
      "text": "It is predicted that West Indian manatee populations will fall in the coming decades."
     },
     {
      "q": 12,
      "text": "The risk to manatees from entanglement and plastic consumption increased significantly in the period 2009–2020."
     },
     {
      "q": 13,
      "text": "There is some legislation in place which aims to reduce the likelihood of boat strikes on manatees in Florida."
     }
    ]
   },
   {
    "id": "p20-t2-p2-g1",
    "passage": 2,
    "from": 14,
    "to": 16,
    "kind": "matching",
    "title": "Questions 14–16",
    "instructions": [
     "Reading Passage 2 has six paragraphs, A–F.",
     "Which paragraph contains the following information?",
     "Write the correct letter, A–F, in boxes 14–16 on your answer sheet.",
     "NB You may use any letter more than once."
    ],
    "hideBox": true,
    "box": {
     "title": "Paragraphs",
     "options": [
      {
       "key": "A",
       "text": ""
      },
      {
       "key": "B",
       "text": ""
      },
      {
       "key": "C",
       "text": ""
      },
      {
       "key": "D",
       "text": ""
      },
      {
       "key": "E",
       "text": ""
      },
      {
       "key": "F",
       "text": ""
      }
     ]
    },
    "items": [
     {
      "q": 14,
      "text": "mention of false assumptions about why people procrastinate"
     },
     {
      "q": 15,
      "text": "reference to the realisation that others also procrastinate"
     },
     {
      "q": 16,
      "text": "neurological evidence of a link between procrastination and emotion"
     }
    ]
   },
   {
    "id": "p20-t2-p2-g2",
    "passage": 2,
    "from": 17,
    "to": 22,
    "kind": "notes",
    "title": "Questions 17–22",
    "instructions": [
     "Complete the summary below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 17–22 on your answer sheet."
    ],
    "html": "\n      <div class=\"note-box summary-box\">\n        <h3>What makes us procrastinate?</h3>\n        <p>Many people think that procrastination is the result of [[17]]. Others believe it to be the result of an inability to organise time efficiently.</p>\n        <p>But scientific studies suggest that procrastination is actually due to poor mood management. The tasks we are most likely to put off are those that could damage our self-esteem or cause us to feel [[18]] when we think about them. Research comparing chronic procrastinators with other people even found differences in the brain regions associated with regulating emotions and identifying [[19]]. Emotionally loaded and difficult tasks often cause us to procrastinate. Getting ready to take [[20]] might be a typical example of one such task.</p>\n        <p>People who are likely to procrastinate tend to be either [[21]] or those with low self-esteem. Procrastination is only a short-term measure for managing emotions. It's often followed by a feeling of [[22]], which worsens our mood and leads to more procrastination.</p>\n      </div>"
   },
   {
    "id": "p20-t2-p2-g3",
    "passage": 2,
    "from": 23,
    "to": 24,
    "kind": "multi",
    "title": "Questions 23 and 24",
    "instructions": [
     "Choose TWO letters, A–E.",
     "Write the correct letters in boxes 23 and 24 on your answer sheet."
    ],
    "prompt": "Which TWO comparisons between employees who often procrastinate and those who do not are mentioned in the text?",
    "options": [
     {
      "key": "A",
      "text": "Their salaries are lower."
     },
     {
      "key": "B",
      "text": "The quality of their work is inferior."
     },
     {
      "key": "C",
      "text": "They don't keep their jobs for as long."
     },
     {
      "key": "D",
      "text": "They don't enjoy their working lives as much."
     },
     {
      "key": "E",
      "text": "They have poorer relationships with colleagues."
     }
    ]
   },
   {
    "id": "p20-t2-p2-g4",
    "passage": 2,
    "from": 25,
    "to": 26,
    "kind": "multi",
    "title": "Questions 25 and 26",
    "instructions": [
     "Choose TWO letters, A–E.",
     "Write the correct letters in boxes 25 and 26 on your answer sheet."
    ],
    "prompt": "Which TWO recommendations for getting out of a cycle of procrastination does the writer give?",
    "options": [
     {
      "key": "A",
      "text": "not judging ourselves harshly"
     },
     {
      "key": "B",
      "text": "setting ourselves manageable aims"
     },
     {
      "key": "C",
      "text": "rewarding ourselves for tasks achieved"
     },
     {
      "key": "D",
      "text": "prioritising tasks according to their importance"
     },
     {
      "key": "E",
      "text": "avoiding things that stop us concentrating on our tasks"
     }
    ]
   },
   {
    "id": "p20-t2-p3-g1",
    "passage": 3,
    "from": 27,
    "to": 32,
    "kind": "ynng",
    "title": "Questions 27–32",
    "instructions": [
     "Do the following statements agree with the claims of the writer in Reading Passage 3?",
     "In boxes 27–32 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "YES",
      "text": "if the statement agrees with the claims of the writer"
     },
     {
      "key": "NO",
      "text": "if the statement contradicts the claims of the writer"
     },
     {
      "key": "NOT GIVEN",
      "text": "if it is impossible to say what the writer thinks about this"
     }
    ],
    "items": [
     {
      "q": 27,
      "text": "When DeJesus first used ABS, he shared decision-making about strikes with it."
     },
     {
      "q": 28,
      "text": "MLB considered it necessary to amend the size of the strike zone when criticisms were received from players."
     },
     {
      "q": 29,
      "text": "MLB is keen to justify the money spent on improving the accuracy of ABS's calculations."
     },
     {
      "q": 30,
      "text": "The hundred-mile-an-hour fastball led to a more exciting style of play."
     },
     {
      "q": 31,
      "text": "The differing proposals for alterations to the baseball bat led to fierce debate on Sword's team."
     },
     {
      "q": 32,
      "text": "ABS makes changes to the shape of the strike zone feasible."
     }
    ]
   },
   {
    "id": "p20-t2-p3-g2",
    "passage": 3,
    "from": 33,
    "to": 37,
    "kind": "notes",
    "title": "Questions 33–37",
    "instructions": [
     "Complete the summary using the list of phrases, A–H, below.",
     "Write the correct letter, A–H, in boxes 33–37 on your answer sheet."
    ],
    "box": {
     "title": "List of phrases",
     "options": [
      {
       "key": "A",
       "text": "pitch boundary"
      },
      {
       "key": "B",
       "text": "numerous disputes"
      },
      {
       "key": "C",
       "text": "team tactics"
      },
      {
       "key": "D",
       "text": "subjective assessment"
      },
      {
       "key": "E",
       "text": "widespread approval"
      },
      {
       "key": "F",
       "text": "former roles"
      },
      {
       "key": "G",
       "text": "total silence"
      },
      {
       "key": "H",
       "text": "perceived area"
      }
     ]
    },
    "html": "\n      <div class=\"note-box summary-box\">\n        <h3>Calls by the umpire</h3>\n        <p>Even after ABS was developed, MLB still wanted human umpires to shout out decisions as they had in their [[33:select]]. The umpire's job had, at one time, required a [[34:select]] about whether a ball was a strike. A ball is considered a strike when the batter does not hit it and it crosses through a [[35:select]] extending approximately from the batter's knee to his chest.</p>\n        <p>In the past, [[36:select]] over strike calls were not uncommon, but today everyone accepts the complete ban on pushing or shoving the umpire. One difference, however, is that during the first game DeJesus used ABS, strike calls were met with [[37:select]].</p>\n      </div>"
   },
   {
    "id": "p20-t2-p3-g3",
    "passage": 3,
    "from": 38,
    "to": 40,
    "kind": "single",
    "title": "Questions 38–40",
    "instructions": [
     "Choose the correct letter, A, B, C or D.",
     "Write the correct letter in boxes 38–40 on your answer sheet."
    ],
    "items": [
     {
      "q": 38,
      "text": "What does the writer suggest about ABS in the fifth paragraph?",
      "options": [
       {
        "key": "A",
        "text": "It is bound to make key decisions that are wrong."
       },
       {
        "key": "B",
        "text": "It may reduce some of the appeal of the game."
       },
       {
        "key": "C",
        "text": "It will lead to the disappearance of human umpires."
       },
       {
        "key": "D",
        "text": "It may increase calls for the rules of baseball to be changed."
       }
      ]
     },
     {
      "q": 39,
      "text": "Morgan Sword says that the introduction of ABS",
      "options": [
       {
        "key": "A",
        "text": "was regarded as an experiment without a guaranteed outcome."
       },
       {
        "key": "B",
        "text": "was intended to keep up with developments in other sports."
       },
       {
        "key": "C",
        "text": "was a response to changing attitudes about the role of sport."
       },
       {
        "key": "D",
        "text": "was an attempt to ensure baseball retained a young audience."
       }
      ]
     },
     {
      "q": 40,
      "text": "Why does the writer include the views of Noë and Russo?",
      "options": [
       {
        "key": "A",
        "text": "to show that attitudes to technology vary widely"
       },
       {
        "key": "B",
        "text": "to argue that people have unrealistic expectations of sport"
       },
       {
        "key": "C",
        "text": "to indicate that accuracy is not the same thing as enjoyment"
       },
       {
        "key": "D",
        "text": "to suggest that the number of baseball fans needs to increase"
       }
      ]
     }
    ]
   }
  ],
  "3": [
   {
    "id": "p20-t3-p1-g1",
    "passage": 1,
    "from": 1,
    "to": 7,
    "kind": "notes",
    "title": "Questions 1–7",
    "instructions": [
     "Complete the notes below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 1–7 on your answer sheet."
    ],
    "html": "\n          <div class=\"note-box\">\n            <h3>The history of frozen food</h3>\n            <h4>2,000 years ago, South America</h4>\n            <ul>\n              <li>People conserved the nutritional value of [[1]], using a method of freezing then drying.</li>\n            </ul>\n            <h4>1851, USA</h4>\n            <ul>\n              <li>[[2]] was kept cool by ice during transportation in specially adapted trains.</li>\n            </ul>\n            <h4>1880, Australia</h4>\n            <ul>\n              <li>Two kinds of [[3]] were the first frozen food shipped to England.</li>\n            </ul>\n            <h4>1917 onwards, USA</h4>\n            <p>Clarence Birdseye introduced innovations including:</p>\n            <ul>\n              <li>quick-freezing methods, so that [[4]] did not spoil the food.</li>\n              <li>packaging products with [[5]], so the product was visible.</li>\n            </ul>\n            <h4>Early 1940s, USA</h4>\n            <ul>\n              <li>Frozen food became popular because of a shortage of [[6]]</li>\n            </ul>\n            <h4>1950s, USA</h4>\n            <ul>\n              <li>A large number of homes now had a [[7]]</li>\n            </ul>\n          </div>"
   },
   {
    "id": "p20-t3-p1-g2",
    "passage": 1,
    "from": 8,
    "to": 13,
    "kind": "tfng",
    "title": "Questions 8–13",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 1?",
     "In boxes 8–13 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "TRUE",
      "text": "if the statement agrees with the information"
     },
     {
      "key": "FALSE",
      "text": "if the statement contradicts the information"
     },
     {
      "key": "NOT GIVEN",
      "text": "if there is no information on this"
     }
    ],
    "items": [
     {
      "q": 8,
      "text": "The ice transportation business made some Boston ship owners very wealthy in the early 1800s."
     },
     {
      "q": 9,
      "text": "A disadvantage of the freezing process invented in Australia was that it affected the taste of food."
     },
     {
      "q": 10,
      "text": "Clarence Birdseye travelled to Labrador in order to learn how the Inuit people froze fish."
     },
     {
      "q": 11,
      "text": "Swanson Foods invested a great deal of money in the promotion of the TV Dinner."
     },
     {
      "q": 12,
      "text": "Swanson Foods developed a new style of container for the launch of the TV Dinner."
     },
     {
      "q": 13,
      "text": "The US frozen food industry is currently the largest in the world."
     }
    ]
   },
   {
    "id": "p20-t3-p2-g1",
    "passage": 2,
    "from": 14,
    "to": 19,
    "kind": "matching",
    "title": "Questions 14–19",
    "instructions": [
     "Reading Passage 2 has six sections, A–F.",
     "Choose the correct heading for each section from the list of headings below.",
     "Write the correct number, i–vii, in boxes 14–19 on your answer sheet."
    ],
    "box": {
     "title": "List of Headings",
     "options": [
      {
       "key": "i",
       "text": "Tried and tested solutions"
      },
      {
       "key": "ii",
       "text": "Cooperation beneath the waves"
      },
      {
       "key": "iii",
       "text": "Working to lessen the problems"
      },
      {
       "key": "iv",
       "text": "Disagreement about the accuracy of a certain phrase"
      },
      {
       "key": "v",
       "text": "Two clear educational goals"
      },
      {
       "key": "vi",
       "text": "Promoting hope"
      },
      {
       "key": "vii",
       "text": "A warning of further trouble ahead"
      }
     ]
    },
    "items": [
     {
      "q": 14,
      "text": "Paragraph A"
     },
     {
      "q": 15,
      "text": "Paragraph B"
     },
     {
      "q": 16,
      "text": "Paragraph C"
     },
     {
      "q": 17,
      "text": "Paragraph D"
     },
     {
      "q": 18,
      "text": "Paragraph E"
     },
     {
      "q": 19,
      "text": "Paragraph F"
     }
    ]
   },
   {
    "id": "p20-t3-p2-g2",
    "passage": 2,
    "from": 20,
    "to": 21,
    "kind": "multi",
    "title": "Questions 20 and 21",
    "instructions": [
     "Choose TWO letters, A–E.",
     "Write the correct letters in boxes 20 and 21 on your answer sheet."
    ],
    "prompt": "Which TWO of these causes of damage to coral reefs are mentioned by the writer of the text?",
    "options": [
     {
      "key": "A",
      "text": "a rising number of extreme storms"
     },
     {
      "key": "B",
      "text": "the removal of too many fish from the sea"
     },
     {
      "key": "C",
      "text": "the contamination of the sea from waste"
     },
     {
      "key": "D",
      "text": "increased disease among marine species"
     },
     {
      "key": "E",
      "text": "alterations in the usual flow of water in the seas"
     }
    ]
   },
   {
    "id": "p20-t3-p2-g3",
    "passage": 2,
    "from": 22,
    "to": 23,
    "kind": "multi",
    "title": "Questions 22 and 23",
    "instructions": [
     "Choose TWO letters, A–E.",
     "Write the correct letters in boxes 22 and 23 on your answer sheet."
    ],
    "prompt": "Which TWO of the following statements are true of the researchers at London Zoo?",
    "options": [
     {
      "key": "A",
      "text": "They are hoping to expand the numbers of different corals being bred in laboratories."
     },
     {
      "key": "B",
      "text": "They want to identify corals that can cope well with the changed sea conditions."
     },
     {
      "key": "C",
      "text": "They are looking at ways of creating artificial reefs that corals could grow on."
     },
     {
      "key": "D",
      "text": "They are trying out methods that would speed up reproduction in some corals."
     },
     {
      "key": "E",
      "text": "They are investigating materials that might protect reefs from higher temperatures."
     }
    ]
   },
   {
    "id": "p20-t3-p2-g4",
    "passage": 2,
    "from": 24,
    "to": 26,
    "kind": "notes",
    "title": "Questions 24–26",
    "instructions": [
     "Complete the sentences below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 24–26 on your answer sheet."
    ],
    "html": "\n          <div class=\"sentence-list\">\n            <p><span class=\"qnum\">24</span> Corals have a number of [[24]] which they use to collect their food.</p>\n            <p><span class=\"qnum\">25</span> Algae gain [[25]] from being inside the coral.</p>\n            <p><span class=\"qnum\">26</span> Increases in the warmth of the sea water can remove the [[26]] from coral.</p>\n          </div>"
   },
   {
    "id": "p20-t3-p3-g1",
    "passage": 3,
    "from": 27,
    "to": 33,
    "kind": "matching",
    "title": "Questions 27–33",
    "instructions": [
     "Look at the following statements (Questions 27–33) and the list of experts below.",
     "Match each statement with the correct expert, A, B or C.",
     "Write the correct letter, A, B or C, in boxes 27–33 on your answer sheet.",
     "NB You may use any letter more than once."
    ],
    "box": {
     "title": "List of Experts",
     "options": [
      {
       "key": "A",
       "text": "Martin Rees"
      },
      {
       "key": "B",
       "text": "Daniel Wolpert"
      },
      {
       "key": "C",
       "text": "Kathleen Richardson"
      }
     ]
    },
    "items": [
     {
      "q": 27,
      "text": "For our own safety, humans will need to restrict the abilities of robots."
     },
     {
      "q": 28,
      "text": "The risk of robots harming us is less serious than humans believe it to be."
     },
     {
      "q": 29,
      "text": "It will take many decades for robot intelligence to be as imaginative as human intelligence."
     },
     {
      "q": 30,
      "text": "We may have to start considering whether we are treating robots fairly."
     },
     {
      "q": 31,
      "text": "Robots are probably of more help to us on Earth than in space."
     },
     {
      "q": 32,
      "text": "The ideas in high-quality science fiction may prove to be just as accurate as those found in the work of mediocre scientists."
     },
     {
      "q": 33,
      "text": "There are those who look forward to robots developing greater intelligence."
     }
    ]
   },
   {
    "id": "p20-t3-p3-g2",
    "passage": 3,
    "from": 34,
    "to": 36,
    "kind": "matching",
    "title": "Questions 34–36",
    "instructions": [
     "Complete each sentence with the correct ending, A–D, below.",
     "Write the correct letter, A–D, in boxes 34–36 on your answer sheet."
    ],
    "box": {
     "title": "Endings",
     "options": [
      {
       "key": "A",
       "text": "robots to explore outer space."
      },
      {
       "key": "B",
       "text": "advances made in machine intelligence so far."
      },
      {
       "key": "C",
       "text": "changes made to other planets for our own benefit."
      },
      {
       "key": "D",
       "text": "the harm already done by artificial intelligence."
      }
     ]
    },
    "items": [
     {
      "q": 34,
      "text": "Richardson and Rees express similar views regarding the ethical aspect of"
     },
     {
      "q": 35,
      "text": "Rees and Wolpert share an opinion about the extent of"
     },
     {
      "q": 36,
      "text": "Wolpert disagrees with Richardson on the question of"
     }
    ]
   },
   {
    "id": "p20-t3-p3-g3",
    "passage": 3,
    "from": 37,
    "to": 40,
    "kind": "single",
    "title": "Questions 37–40",
    "instructions": [
     "Choose the correct letter, A, B, C or D.",
     "Write the correct letter in boxes 37–40 on your answer sheet."
    ],
    "items": [
     {
      "q": 37,
      "text": "What point does Richardson make about fear of machines?",
      "options": [
       {
        "key": "A",
        "text": "It has grown alongside the development of ever more advanced robots."
       },
       {
        "key": "B",
        "text": "It is the result of our inclination to attribute human characteristics to non-human entities."
       },
       {
        "key": "C",
        "text": "It has its origins in basic misunderstandings about how inanimate objects function."
       },
       {
        "key": "D",
        "text": "It demonstrates a key difference between human intelligence and machine intelligence."
       }
      ]
     },
     {
      "q": 38,
      "text": "What potential advance does Rees see as a cause for concern?",
      "options": [
       {
        "key": "A",
        "text": "robots outnumbering people"
       },
       {
        "key": "B",
        "text": "robots having abilities which humans do not"
       },
       {
        "key": "C",
        "text": "artificial intelligence developing independent thought"
       },
       {
        "key": "D",
        "text": "artificial intelligence taking over every aspect of our lives"
       }
      ]
     },
     {
      "q": 39,
      "text": "What does Wolpert emphasise in his response to the question about science fiction?",
      "options": [
       {
        "key": "A",
        "text": "how science fiction influences our attitudes to robots"
       },
       {
        "key": "B",
        "text": "how fundamental robots are to the science fiction genre"
       },
       {
        "key": "C",
        "text": "how the image of robots in science fiction has changed over time"
       },
       {
        "key": "D",
        "text": "how reactions to similar portrayals of robots in science fiction may vary"
       }
      ]
     },
     {
      "q": 40,
      "text": "What is Richardson doing in her comment about reality and fantasy?",
      "options": [
       {
        "key": "A",
        "text": "warning people not to confuse one with the other"
       },
       {
        "key": "B",
        "text": "outlining ways in which one has impacted on the other"
       },
       {
        "key": "C",
        "text": "recommending a change of approach in how people view them"
       },
       {
        "key": "D",
        "text": "explaining why scientists have a different perspective on them from other people"
       }
      ]
     }
    ]
   }
  ],
  "4": [
   {
    "id": "p20-t4-p1-g1",
    "passage": 1,
    "from": 1,
    "to": 7,
    "kind": "notes",
    "title": "Questions 1–7",
    "instructions": [
     "Complete the notes below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 1–7 on your answer sheet."
    ],
    "html": "\n          <div class=\"note-box\">\n            <h3>The life and work of Georgia O'Keeffe</h3>\n            <h4>In her early career...</h4>\n            <ul>\n              <li>studied art, then worked as a [[1]] in various places in the USA</li>\n              <li>created drawings using [[2]] which were exhibited in New York City</li>\n            </ul>\n            <h4>During the 1920s</h4>\n            <ul>\n              <li>moved to New York and became famous for her paintings of the city's [[3]]</li>\n              <li>produced a series of innovative close-up paintings of [[4]]</li>\n            </ul>\n            <h4>After 1929</h4>\n            <ul>\n              <li>went to New Mexico and was initially inspired to paint the many [[5]] that could be found there</li>\n              <li>continued to paint various features that together formed the dramatic [[6]] of New Mexico for over forty years</li>\n            </ul>\n            <h4>In later life</h4>\n            <ul>\n              <li>travelled widely by plane in later years, and painted pictures of clouds and [[7]] seen from above</li>\n            </ul>\n          </div>"
   },
   {
    "id": "p20-t4-p1-g2",
    "passage": 1,
    "from": 8,
    "to": 13,
    "kind": "tfng",
    "title": "Questions 8–13",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 1?",
     "In boxes 8–13 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "TRUE",
      "text": "if the statement agrees with the information"
     },
     {
      "key": "FALSE",
      "text": "if the statement contradicts the information"
     },
     {
      "key": "NOT GIVEN",
      "text": "if there is no information on this"
     }
    ],
    "items": [
     {
      "q": 8,
      "text": "Georgia O'Keeffe's style was greatly influenced by the changing fashions in art over the seven decades of her career."
     },
     {
      "q": 9,
      "text": "When O'Keeffe finished high school, she had already made her mind up about the career that she wanted."
     },
     {
      "q": 10,
      "text": "Alfred Stieglitz first discovered O'Keeffe's work when she sent some abstract drawings to his gallery in New York City."
     },
     {
      "q": 11,
      "text": "O'Keeffe was the subject of Stieglitz's photographic work for many years."
     },
     {
      "q": 12,
      "text": "O'Keeffe's paintings of the patio of her house in Abiquiú were among the artist's favourite works."
     },
     {
      "q": 13,
      "text": "O'Keeffe produced a greater quantity of work during the 1950s to 1970s than at any other time in her life."
     }
    ]
   },
   {
    "id": "p20-t4-p2-g1",
    "passage": 2,
    "from": 14,
    "to": 17,
    "kind": "matching",
    "title": "Questions 14–17",
    "instructions": [
     "Reading Passage 2 has six paragraphs, A–F.",
     "Which paragraph contains the following information?",
     "Write the correct letter, A–F, in boxes 14–17 on your answer sheet."
    ],
    "hideBox": true,
    "box": {
     "title": "Paragraphs",
     "options": [
      {
       "key": "A",
       "text": ""
      },
      {
       "key": "B",
       "text": ""
      },
      {
       "key": "C",
       "text": ""
      },
      {
       "key": "D",
       "text": ""
      },
      {
       "key": "E",
       "text": ""
      },
      {
       "key": "F",
       "text": ""
      }
     ]
    },
    "items": [
     {
      "q": 14,
      "text": "how a type of plant functions as a natural protection for coastlines"
     },
     {
      "q": 15,
      "text": "a prediction about how long it could take to stop noticing the effects of climate change"
     },
     {
      "q": 16,
      "text": "a reference to the fact that a solution is particularly cost-effective"
     },
     {
      "q": 17,
      "text": "a mention of a technology used to locate areas most in need of intervention"
     }
    ]
   },
   {
    "id": "p20-t4-p2-g2",
    "passage": 2,
    "from": 18,
    "to": 22,
    "kind": "notes",
    "title": "Questions 18–22",
    "instructions": [
     "Complete the sentences below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 18–22 on your answer sheet."
    ],
    "html": "\n          <div class=\"sentence-list\">\n            <p><span class=\"qnum\">18</span> The stormwater-management programme in Miami Beach has involved the installation of efficient [[18]].</p>\n            <p><span class=\"qnum\">19</span> The construction of [[19]] was the first stage of a project to ensure the success of mangroves in Indonesia.</p>\n            <p><span class=\"qnum\">20</span> As a response to rising floodwaters in the Mekong Delta, a not-for-profit organization has been building houses that can [[20]].</p>\n            <p><span class=\"qnum\">21</span> Rising sea levels in Bangladesh have made it necessary to introduce various [[21]] that are suitable for areas of high salt content.</p>\n            <p><span class=\"qnum\">22</span> A project in LA has increased the number of [[22]] on the city's streets.</p>\n          </div>"
   },
   {
    "id": "p20-t4-p2-g3",
    "passage": 2,
    "from": 23,
    "to": 26,
    "kind": "matching",
    "title": "Questions 23–26",
    "instructions": [
     "Look at the following statements (Questions 23–26) and the list of people below.",
     "Match each statement with the correct person, A–E.",
     "Write the correct letter, A–E, in boxes 23–26 on your answer sheet."
    ],
    "box": {
     "title": "List of People",
     "options": [
      {
       "key": "A",
       "text": "Yanira Pineda"
      },
      {
       "key": "B",
       "text": "Susanna Tol"
      },
      {
       "key": "C",
       "text": "Elizabeth English"
      },
      {
       "key": "D",
       "text": "Raisa Chowdhury"
      },
      {
       "key": "E",
       "text": "Greg Spotts"
      }
     ]
    },
    "items": [
     {
      "q": 23,
      "text": "It is essential to adopt strategies which involve and help residents of the region."
     },
     {
      "q": 24,
      "text": "Interventions which reduce heat are absolutely vital for our survival in this location."
     },
     {
      "q": 25,
      "text": "More work will need to be done in future decades to deal with the impact of rising water levels."
     },
     {
      "q": 26,
      "text": "The number of locations requiring action to adapt to flooding has grown in recent years."
     }
    ]
   },
   {
    "id": "p20-t4-p3-g1",
    "passage": 3,
    "from": 27,
    "to": 31,
    "kind": "matching",
    "title": "Questions 27–31",
    "instructions": [
     "Reading Passage 3 has seven paragraphs, A–G.",
     "Which paragraph contains the following information?",
     "Write the correct letter, A–G, in boxes 27–31 on your answer sheet.",
     "NB You may use any letter more than once."
    ],
    "hideBox": true,
    "box": {
     "title": "Paragraphs",
     "options": [
      {
       "key": "A",
       "text": ""
      },
      {
       "key": "B",
       "text": ""
      },
      {
       "key": "C",
       "text": ""
      },
      {
       "key": "D",
       "text": ""
      },
      {
       "key": "E",
       "text": ""
      },
      {
       "key": "F",
       "text": ""
      },
      {
       "key": "G",
       "text": ""
      }
     ]
    },
    "items": [
     {
      "q": 27,
      "text": "an example of how one predator has been protected by the introduction of livestock guard dogs"
     },
     {
      "q": 28,
      "text": "an optimistic suggestion about the possible positive developments in the use of livestock guard dogs"
     },
     {
      "q": 29,
      "text": "a description of how the methods used by livestock guard dogs help to keep predators away"
     },
     {
      "q": 30,
      "text": "claims by different academics that the use of livestock guard dogs is a successful way of protecting farmers' herds"
     },
     {
      "q": 31,
      "text": "a reference to how livestock guard dogs gain their skills"
     }
    ]
   },
   {
    "id": "p20-t4-p3-g2",
    "passage": 3,
    "from": 32,
    "to": 36,
    "kind": "matching",
    "title": "Questions 32–36",
    "instructions": [
     "Look at the following statements (Questions 32–36) and the list of people below.",
     "Match each statement with the correct person, A–E.",
     "Write the correct letter, A–E, in boxes 32–36 on your answer sheet."
    ],
    "box": {
     "title": "List of People",
     "options": [
      {
       "key": "A",
       "text": "Dan Macon"
      },
      {
       "key": "B",
       "text": "Silvia Ribeiro"
      },
      {
       "key": "C",
       "text": "Linda van Bommel"
      },
      {
       "key": "D",
       "text": "Julie Young"
      },
      {
       "key": "E",
       "text": "Bethany Smith"
      }
     ]
    },
    "items": [
     {
      "q": 32,
      "text": "The use of guard dogs may save the lives of both livestock and wild animals."
     },
     {
      "q": 33,
      "text": "Claims of a change in behaviour from those using livestock guard dogs may not be totally accurate."
     },
     {
      "q": 34,
      "text": "There may be negative results if the use of livestock guard dogs is not sufficiently widespread."
     },
     {
      "q": 35,
      "text": "Livestock guard dogs are the best way of protecting farm animals, as long as the dogs are appropriately handled."
     },
     {
      "q": 36,
      "text": "Teaching a livestock guard dog how to do its work needs a different focus from teaching a house guard dog."
     }
    ]
   },
   {
    "id": "p20-t4-p3-g3",
    "passage": 3,
    "from": 37,
    "to": 40,
    "kind": "notes",
    "title": "Questions 37–40",
    "instructions": [
     "Complete the summary below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 37–40 on your answer sheet."
    ],
    "html": "\n          <div class=\"note-box summary-box\">\n            <h3>Unintended ecological effects of using guard dogs</h3>\n            <p>In Namibia, livestock guard dogs have been used to protect domestic animals from attacks by cheetahs. This has led to a rise in the deaths of other predators, particularly [[37]].</p>\n            <p>In addition, it has been suggested that the dogs could have [[38]] which may affect other species, and that they may reduce the amount of [[39]] available to certain wild animals.</p>\n            <p>On the other hand, these dogs may help birds by protecting their nests. These might otherwise be threatened by predators such as [[40]].</p>\n          </div>"
   }
  ]
 },
 "21": {
  "1": [
   {
    "id": "p21-t1-p1-g1",
    "passage": 1,
    "from": 1,
    "to": 7,
    "kind": "notes",
    "title": "Questions 1–7",
    "instructions": [
     "Complete the notes below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 1–7 on your answer sheet."
    ],
    "html": "\n          <div class=\"note-box\">\n            <h3>Gwendoline and Margaret Davies</h3>\n            <h4>Family and early life</h4>\n            <ul>\n              <li>their grandfather’s wealth came from [[1]] and transportation businesses</li>\n              <li>their upbringing gave them a sense of social responsibility</li>\n              <li>their [[2]] was designed to give them an interest in activities such as collecting art</li>\n              <li>their governess took them on trips to art galleries</li>\n              <li>they took lengthy [[3]] about the things they saw in art galleries</li>\n            </ul>\n            <h4>The sisters as art collectors</h4>\n            <ul>\n              <li>their [[4]] showed they liked Old Master paintings, but they were expensive to buy</li>\n              <li>their early purchases were safe, popular paintings</li>\n              <li>the first Impressionist paintings they bought showed places in [[5]]</li>\n            </ul>\n            <h4>Impact of First World War</h4>\n            <ul>\n              <li>they helped bring artists from Belgium to Wales</li>\n              <li>they worked in a [[6]] for soldiers in France</li>\n            </ul>\n            <h4>Opinions about the sisters as art collectors</h4>\n            <ul>\n              <li>were not considered typical collectors – they lived in isolation in the countryside and did not have any [[7]] who were artists</li>\n            </ul>\n          </div>"
   },
   {
    "id": "p21-t1-p1-g2",
    "passage": 1,
    "from": 8,
    "to": 13,
    "kind": "tfng",
    "title": "Questions 8–13",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 1?",
     "In boxes 8–13 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "TRUE",
      "text": "if the statement agrees with the information"
     },
     {
      "key": "FALSE",
      "text": "if the statement contradicts the information"
     },
     {
      "key": "NOT GIVEN",
      "text": "if there is no information on this"
     }
    ],
    "items": [
     {
      "q": 8,
      "text": "The Davies sisters’ childhood influenced the way they decided to use their wealth."
     },
     {
      "q": 9,
      "text": "The Jean-Baptiste-Camille Corot paintings in the Davies sisters’ collection were purchased from a gallery in France."
     },
     {
      "q": 10,
      "text": "Hugh Blaker opposed the Davies sisters’ decision to buy art by French Impressionists."
     },
     {
      "q": 11,
      "text": "The exhibition of Cezanne paintings at the Bath gallery was very popular with the public."
     },
     {
      "q": 12,
      "text": "The impact of the First World War encouraged Gwendoline to reconsider her interest in collecting art."
     },
     {
      "q": 13,
      "text": "The Davies sisters bought French Impressionist art during a period when very few people were doing so."
     }
    ]
   },
   {
    "id": "p21-t1-p2-g1",
    "passage": 2,
    "from": 14,
    "to": 17,
    "kind": "matching",
    "title": "Questions 14–17",
    "instructions": [
     "Reading Passage 2 has seven sections, A–G.",
     "Which section contains the following information?",
     "Write the correct letter, A–G, in boxes 14–17 on your answer sheet."
    ],
    "hideBox": true,
    "box": {
     "title": "Sections",
     "options": [
      {
       "key": "A",
       "text": ""
      },
      {
       "key": "B",
       "text": ""
      },
      {
       "key": "C",
       "text": ""
      },
      {
       "key": "D",
       "text": ""
      },
      {
       "key": "E",
       "text": ""
      },
      {
       "key": "F",
       "text": ""
      },
      {
       "key": "G",
       "text": ""
      }
     ]
    },
    "items": [
     {
      "q": 14,
      "text": "examples of strategies to decrease the noise that the public are exposed to"
     },
     {
      "q": 15,
      "text": "data indicating the extent of the problem of excessive noise"
     },
     {
      "q": 16,
      "text": "a description of physiological changes in our bodies when we hear sudden noises"
     },
     {
      "q": 17,
      "text": "evidence that a relatively quiet environment can be more beneficial than a totally silent one"
     }
    ]
   },
   {
    "id": "p21-t1-p2-g2",
    "passage": 2,
    "from": 18,
    "to": 21,
    "kind": "notes",
    "title": "Questions 18–21",
    "instructions": [
     "Complete the summary below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 18–21 on your answer sheet."
    ],
    "html": "\n          <div class=\"note-box summary-box\">\n            <h3>Flotation Tanks</h3>\n            <p>According to Justin Feinstein, flotation tanks allow people to concentrate on their own [[18]], which helps them relax and enables them to meditate.</p>\n            <p>Feinstein and his colleagues conducted an experiment in which 50 people, who were all suffering from stress and related issues, were given a [[19]] to complete before and after using a flotation tank. Participants reported a reduction in their symptoms after an hour in the tank, together with signs of relaxation and improved general [[20]].</p>\n            <p>In another experiment, the researchers had 48 people spend periods of 90 minutes either lying back in a chair or floating in a tank. Brain scans then revealed that those people who had been in a tank had decreased activity in parts of the brain associated with [[21]].</p>\n          </div>"
   },
   {
    "id": "p21-t1-p2-g3",
    "passage": 2,
    "from": 22,
    "to": 26,
    "kind": "matching",
    "title": "Questions 22–26",
    "instructions": [
     "Look at the following statements (Questions 22–26) and the list of people below.",
     "Match each statement with the correct person, A, B, C or D.",
     "Write the correct letter, A, B, C or D, in boxes 22–26 on your answer sheet.",
     "NB You may use any letter more than once."
    ],
    "box": {
     "title": "List of People",
     "options": [
      {
       "key": "A",
       "text": "Nick Antonio"
      },
      {
       "key": "B",
       "text": "Justin Feinstein"
      },
      {
       "key": "C",
       "text": "Tai Dotan Ben-Soussan"
      },
      {
       "key": "D",
       "text": "Eric Pfeifer"
      }
     ]
    },
    "items": [
     {
      "q": 22,
      "text": "It is unpleasant and upsetting for people to be placed in a silent environment against their will."
     },
     {
      "q": 23,
      "text": "The trend towards creating quieter urban locations is likely to increase in the coming years."
     },
     {
      "q": 24,
      "text": "When our body’s senses are completely deprived of input, our minds compensate for this by creating the illusion of images and sounds."
     },
     {
      "q": 25,
      "text": "Even a short amount of silent time can have a positive impact."
     },
     {
      "q": 26,
      "text": "External and internal quietness makes us more conscious of events occurring in our surroundings and helps us react appropriately to these events."
     }
    ]
   },
   {
    "id": "p21-t1-p3-g1",
    "passage": 3,
    "from": 27,
    "to": 30,
    "kind": "single",
    "title": "Questions 27–30",
    "instructions": [
     "Choose the correct letter, A, B, C or D.",
     "Write the correct letter in boxes 27–30 on your answer sheet."
    ],
    "items": [
     {
      "q": 27,
      "text": "What does the reviewer suggest about the cultivation and trading of sugar in the first paragraph?",
      "options": [
       {
        "key": "A",
        "text": "Sugar has played a major role in international relations."
       },
       {
        "key": "B",
        "text": "Beet sugar has been made more internationally competitive."
       },
       {
        "key": "C",
        "text": "Cane sugar is thought to be of superior quality to beet sugar."
       },
       {
        "key": "D",
        "text": "New locations for cultivating sugar have increased production."
       }
      ]
     },
     {
      "q": 28,
      "text": "In the second paragraph, when discussing the sugar market in Britain, the reviewer stresses",
      "options": [
       {
        "key": "A",
        "text": "how the sources used changed over time."
       },
       {
        "key": "B",
        "text": "how developments in agriculture affected trade."
       },
       {
        "key": "C",
        "text": "the increased demand for sugar over the years."
       },
       {
        "key": "D",
        "text": "the growing support for ethical methods of cultivation."
       }
      ]
     },
     {
      "q": 29,
      "text": "What is the reviewer doing in the third paragraph?",
      "options": [
       {
        "key": "A",
        "text": "describing an efficient approach to sugar cultivation"
       },
       {
        "key": "B",
        "text": "explaining why the use of sugar plantations declined"
       },
       {
        "key": "C",
        "text": "addressing a misconception about the growing of sugar cane"
       },
       {
        "key": "D",
        "text": "evaluating different approaches to the cultivation of sugar cane"
       }
      ]
     },
     {
      "q": 30,
      "text": "In the final paragraph, what does the reviewer suggest is the overall message of Bosma’s book?",
      "options": [
       {
        "key": "A",
        "text": "Sugar is a harmful and unnecessary product."
       },
       {
        "key": "B",
        "text": "Economic pressure is needed to control sugar production."
       },
       {
        "key": "C",
        "text": "Conditions for workers in sugar production should be improved."
       },
       {
        "key": "D",
        "text": "Intensive marketing of sugar has had disastrous consequences."
       }
      ]
     }
    ]
   },
   {
    "id": "p21-t1-p3-g2",
    "passage": 3,
    "from": 31,
    "to": 36,
    "kind": "notes",
    "title": "Questions 31–36",
    "instructions": [
     "Complete the summary using the list of words, A–I, below.",
     "Write the correct letter, A–I, in boxes 31–36 on your answer sheet."
    ],
    "box": {
     "title": "List of words",
     "options": [
      {
       "key": "A",
       "text": "national governments"
      },
      {
       "key": "B",
       "text": "agricultural developments"
      },
      {
       "key": "C",
       "text": "less wealthy nations"
      },
      {
       "key": "D",
       "text": "untrained workers"
      },
      {
       "key": "E",
       "text": "small-scale cultivation"
      },
      {
       "key": "F",
       "text": "outdated methods"
      },
      {
       "key": "G",
       "text": "financial controls"
      },
      {
       "key": "H",
       "text": "migrant workers"
      },
      {
       "key": "I",
       "text": "powerful individuals and businesses"
      }
     ]
    },
    "html": "\n          <div class=\"note-box summary-box\">\n            <h3>Sugar cultivation and production</h3>\n            <p>The book The World of Sugar points out the similarities in the way that sugar was cultivated around the world. In the big industries in both Germany and the US, sugar farming depended on [[31:select]]. However, in other parts of the world such as South Asia and Latin America, [[32:select]] continued.</p>\n            <p>Sugar production has also involved [[33:select]] who were eager to protect their markets. In countries such as Cuba the sugar industry therefore had a major influence on [[34:select]].</p>\n            <p>To support the interests of sugar producers, [[35:select]] were established. As a result of this, [[36:select]] were penalised.</p>\n          </div>"
   },
   {
    "id": "p21-t1-p3-g3",
    "passage": 3,
    "from": 37,
    "to": 40,
    "kind": "ynng",
    "title": "Questions 37–40",
    "instructions": [
     "Do the following statements agree with the views of the writer in Reading Passage 3?",
     "In boxes 37–40 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "YES",
      "text": "if the statement agrees with the views of the writer"
     },
     {
      "key": "NO",
      "text": "if the statement contradicts the views of the writer"
     },
     {
      "key": "NOT GIVEN",
      "text": "if it is impossible to say what the writer thinks about this"
     }
    ],
    "items": [
     {
      "q": 37,
      "text": "Sugar has now become available in large quantities due to a range of agricultural developments."
     },
     {
      "q": 38,
      "text": "Advertisers initially marketed sugar as a luxury product."
     },
     {
      "q": 39,
      "text": "The invention of high-fructose corn syrup was a positive development."
     },
     {
      "q": 40,
      "text": "High-fructose corn syrup is an ingredient in many processed foods."
     }
    ]
   }
  ],
  "2": [
   {
    "id": "p21-t2-p1-g1",
    "passage": 1,
    "from": 1,
    "to": 5,
    "kind": "table",
    "title": "Questions 1–5",
    "instructions": [
     "Complete the table below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 1–5 on your answer sheet."
    ],
    "html": "\n          <div class=\"table-wrap\">\n            <table class=\"exam-table\">\n              <caption>Research into sleep and dreaming</caption>\n              <thead><tr><th></th><th>Research findings</th><th>Comment</th></tr></thead>\n              <tbody>\n                <tr>\n                  <td>Humans</td>\n                  <td>• humans experience REM sleep and non-REM sleep<br>• in REM sleep, the eyes and muscles move</td>\n                  <td></td>\n                </tr>\n                <tr>\n                  <td>[[1]]</td>\n                  <td>• similar brain patterns were observed when active and sleeping</td>\n                  <td>indicative of dreaming</td>\n                </tr>\n                <tr>\n                  <td>Pigeons</td>\n                  <td>• when sleeping, pigeons displayed activity in parts of the brain that deal with [[2]] input</td>\n                  <td>may have been dreaming of flying</td>\n                </tr>\n                <tr>\n                  <td>Whales and dolphins</td>\n                  <td>• still have [[3]] their brain awake when they sleep<br>• don’t experience REM sleep, as this could affect their sensitivity to [[4]]</td>\n                  <td>their dreams are probably not very [[5]]</td>\n                </tr>\n              </tbody>\n            </table>\n          </div>"
   },
   {
    "id": "p21-t2-p1-g2",
    "passage": 1,
    "from": 6,
    "to": 13,
    "kind": "tfng",
    "title": "Questions 6–13",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 1?",
     "In boxes 6–13 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "TRUE",
      "text": "if the statement agrees with the information"
     },
     {
      "key": "FALSE",
      "text": "if the statement contradicts the information"
     },
     {
      "key": "NOT GIVEN",
      "text": "if there is no information on this"
     }
    ],
    "items": [
     {
      "q": 6,
      "text": "Dreaming about past experiences helps us to create lasting memories of them."
     },
     {
      "q": 7,
      "text": "It is now possible to tell what type of dream a dog is having."
     },
     {
      "q": 8,
      "text": "David Scheel’s documentary was influential on other research into the sleeping patterns of octopuses."
     },
     {
      "q": 9,
      "text": "While it was asleep, the octopus called Costello reacted as if it was hunting."
     },
     {
      "q": 10,
      "text": "Scheel believes more research into octopuses’ dreams should be carried out."
     },
     {
      "q": 11,
      "text": "We may soon be able to share the dreams of other human beings."
     },
     {
      "q": 12,
      "text": "Hearing may be an important part of the dreams of some animals."
     },
     {
      "q": 13,
      "text": "Interest in the reasons why humans dream has increased greatly in recent times."
     }
    ]
   },
   {
    "id": "p21-t2-p2-g1",
    "passage": 2,
    "from": 14,
    "to": 19,
    "kind": "matching",
    "title": "Questions 14–19",
    "instructions": [
     "Reading Passage 2 has seven paragraphs, A–G.",
     "Which paragraph contains the following information?",
     "Write the correct letter, A–G, in boxes 14–19 on your answer sheet."
    ],
    "hideBox": true,
    "box": {
     "title": "Paragraphs",
     "options": [
      {
       "key": "A",
       "text": ""
      },
      {
       "key": "B",
       "text": ""
      },
      {
       "key": "C",
       "text": ""
      },
      {
       "key": "D",
       "text": ""
      },
      {
       "key": "E",
       "text": ""
      },
      {
       "key": "F",
       "text": ""
      },
      {
       "key": "G",
       "text": ""
      }
     ]
    },
    "items": [
     {
      "q": 14,
      "text": "a mention of the uncertainty regarding the purpose of certain objects"
     },
     {
      "q": 15,
      "text": "the likelihood that a climatic factor increased the problems Mapungubwe faced"
     },
     {
      "q": 16,
      "text": "a mention of the location where members of the king’s family are thought to have lived"
     },
     {
      "q": 17,
      "text": "a reference to people who brought goods by ship"
     },
     {
      "q": 18,
      "text": "an estimate of the size to which the Mapungubwe community grew"
     },
     {
      "q": 19,
      "text": "a mention of agricultural produce being exchanged for other items"
     }
    ]
   },
   {
    "id": "p21-t2-p2-g2",
    "passage": 2,
    "from": 20,
    "to": 21,
    "kind": "multi",
    "title": "Questions 20 and 21",
    "instructions": [
     "Choose TWO letters, A–E.",
     "Write the correct letters in boxes 20 and 21 on your answer sheet."
    ],
    "prompt": "The archaeological record reveals information about gold and the kingdom of Mapungubwe. Which TWO pieces of information are mentioned by the writer?",
    "options": [
     {
      "key": "A",
      "text": "Not everyone in Mapungubwe used gold as a form of payment."
     },
     {
      "key": "B",
      "text": "Items of gold were placed close to where Mapungubwe kings were buried."
     },
     {
      "key": "C",
      "text": "The most valuable item discovered in Mapungubwe was a sceptre made of gold."
     },
     {
      "key": "D",
      "text": "The way gold was decorated in Mapungubwe was also practised in another kingdom."
     },
     {
      "key": "E",
      "text": "Working with gold was a respected occupation in the Mapungubwe community."
     }
    ]
   },
   {
    "id": "p21-t2-p2-g3",
    "passage": 2,
    "from": 22,
    "to": 26,
    "kind": "notes",
    "title": "Questions 22–26",
    "instructions": [
     "Complete the summary below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 22–26 on your answer sheet."
    ],
    "html": "\n          <div class=\"note-box summary-box\">\n            <h3>Archaeological discoveries</h3>\n            <p>The Mapungubwe community’s [[22]] is indicated by the amount of professionally made pottery discovered at the site. Many of these objects, such as beakers and bowls, are highly decorated and have been marked with stamps. Other finds include round ceramic objects, [[23]] and figures of various animals, as well as models of people with stretched [[24]]. It is possible that these had a role in ceremonies to honour [[25]]. In addition, pieces of [[26]] made from a local metal have been found at the site.</p>\n          </div>"
   },
   {
    "id": "p21-t2-p3-g1",
    "passage": 3,
    "from": 27,
    "to": 29,
    "kind": "single",
    "title": "Questions 27–29",
    "instructions": [
     "Choose the correct letter, A, B, C or D.",
     "Write the correct letter in boxes 27–29 on your answer sheet."
    ],
    "items": [
     {
      "q": 27,
      "text": "What is the writer doing in the first paragraph?",
      "options": [
       {
        "key": "A",
        "text": "predicting the future impact of AI"
       },
       {
        "key": "B",
        "text": "describing a public perception of AI"
       },
       {
        "key": "C",
        "text": "outlining some possible benefits of AI"
       },
       {
        "key": "D",
        "text": "highlighting the breadth of the influence of AI"
       }
      ]
     },
     {
      "q": 28,
      "text": "When discussing AI solutionism in the second paragraph, the writer",
      "options": [
       {
        "key": "A",
        "text": "points out a risk involved."
       },
       {
        "key": "B",
        "text": "specifies its probable origins."
       },
       {
        "key": "C",
        "text": "mentions its chief supporters."
       },
       {
        "key": "D",
        "text": "weighs up some pros and cons."
       }
      ]
     },
     {
      "q": 29,
      "text": "In the fourth paragraph, the writer suggests that many politicians may",
      "options": [
       {
        "key": "A",
        "text": "have failed to appreciate the true potential of AI initiatives."
       },
       {
        "key": "B",
        "text": "have misunderstood the function of the machine-learning sector."
       },
       {
        "key": "C",
        "text": "be unaware of the challenges of implementing national AI initiatives."
       },
       {
        "key": "D",
        "text": "be too keen to enter the race to dominate the machine-learning sector."
       }
      ]
     }
    ]
   },
   {
    "id": "p21-t2-p3-g2",
    "passage": 3,
    "from": 30,
    "to": 35,
    "kind": "notes",
    "title": "Questions 30–35",
    "instructions": [
     "Complete the summary using the list of words, A–I, below.",
     "Write the correct letter, A–I, in boxes 30–35 on your answer sheet."
    ],
    "box": {
     "title": "List of words",
     "options": [
      {
       "key": "A",
       "text": "reliability"
      },
      {
       "key": "B",
       "text": "funding"
      },
      {
       "key": "C",
       "text": "skills"
      },
      {
       "key": "D",
       "text": "prejudices"
      },
      {
       "key": "E",
       "text": "computers"
      },
      {
       "key": "F",
       "text": "equality"
      },
      {
       "key": "G",
       "text": "framework"
      },
      {
       "key": "H",
       "text": "confidentiality"
      },
      {
       "key": "I",
       "text": "approval"
      }
     ]
    },
    "html": "\n          <div class=\"note-box summary-box\">\n            <h3>AI in government, medicine and the law</h3>\n            <p>Neural networks are a promising area of AI technology for governments. However, many politicians overestimate their capabilities, believing that the mere addition of a neural network will produce solutions and promote [[30:select]].</p>\n            <p>Most public sector organisations have not set up the necessary [[31:select]] to manage the huge amount of data required to enable AI to function. Complex bureaucracy is another issue, as each person involved needs [[32:select]] to access the relevant data, which is often spread across different departments. But the main problem is that few public sector employees have the [[33:select]] to take full advantage of machine intelligence.</p>\n            <p>The medical profession experimented with an AI programme, but their experts had little faith in its [[34:select]], and the programme was abandoned. US courts also abandoned the use of algorithms when it was found that these reflected and magnified the existing [[35:select]] within the legal profession.</p>\n          </div>"
   },
   {
    "id": "p21-t2-p3-g3",
    "passage": 3,
    "from": 36,
    "to": 39,
    "kind": "ynng",
    "title": "Questions 36–39",
    "instructions": [
     "Do the following statements agree with the claims of the writer in Reading Passage 3?",
     "In boxes 36–39 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "YES",
      "text": "if the statement agrees with the claims of the writer"
     },
     {
      "key": "NO",
      "text": "if the statement contradicts the claims of the writer"
     },
     {
      "key": "NOT GIVEN",
      "text": "if it is impossible to say what the writer thinks about this"
     }
    ],
    "items": [
     {
      "q": 36,
      "text": "Stuart Russell’s proposals regarding the use of AI are impractical."
     },
     {
      "q": 37,
      "text": "Rodney Brooks’ view has attracted unfair criticism from supporters of AI."
     },
     {
      "q": 38,
      "text": "Nowadays, the need to protect AI systems is always taken into account when they are set up."
     },
     {
      "q": 39,
      "text": "In order to benefit from AI and minimise the harms, we have to explore people’s concerns about its use."
     }
    ]
   },
   {
    "id": "p21-t2-p3-g4",
    "passage": 3,
    "from": 40,
    "to": 40,
    "kind": "single",
    "title": "Question 40",
    "instructions": [
     "Choose the correct letter, A, B, C or D.",
     "Write the correct letter in box 40 on your answer sheet."
    ],
    "items": [
     {
      "q": 40,
      "text": "What would be a suitable subtitle for Reading Passage 3?",
      "options": [
       {
        "key": "A",
        "text": "How to make the most of what AI has to offer"
       },
       {
        "key": "B",
        "text": "Why AI may not be the answer to our problems"
       },
       {
        "key": "C",
        "text": "Why governments should not invest in AI systems"
       },
       {
        "key": "D",
        "text": "How AI could improve the efficiency of the public sector"
       }
      ]
     }
    ]
   }
  ],
  "3": [
   {
    "id": "p21-t3-p1-g1",
    "passage": 1,
    "from": 1,
    "to": 7,
    "kind": "notes",
    "title": "Questions 1–7",
    "instructions": [
     "Complete the notes below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 1–7 on your answer sheet."
    ],
    "html": "          <div class=\"note-box\">\n            <h3>The saiga</h3>\n            <h4>Adaptations</h4>\n            <ul>\n              <li>has a large bulbous nose with swollen nostrils that\n                <ul>\n                  <li>keep [[1]] out</li>\n                  <li>lower the temperature of its [[2]] in summer</li>\n                  <li>warm the air entering its lungs in winter</li>\n                </ul>\n              </li>\n              <li>grows a thick [[3]] in winter, which it loses in spring</li>\n            </ul>\n            <h4>Reasons for population decline</h4>\n            <ul>\n              <li>poaching, especially for the [[4]] of male saiga</li>\n              <li>expansion of farms and settlements, causing\n                <ul>\n                  <li>reduction in the size of the saiga’s [[5]]</li>\n                  <li>loss of access to the [[6]] which they use for migration</li>\n                </ul>\n              </li>\n              <li>various forms of disease, leading to mass mortality events</li>\n              <li>climate change, causing the disappearance of [[7]] which the saiga relied on</li>\n            </ul>\n          </div>\n        "
   },
   {
    "id": "p21-t3-p1-g2",
    "passage": 1,
    "from": 8,
    "to": 13,
    "kind": "tfng",
    "title": "Questions 8–13",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 1?",
     "In boxes 8–13 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "TRUE",
      "text": "if the statement agrees with the information"
     },
     {
      "key": "FALSE",
      "text": "if the statement contradicts the information"
     },
     {
      "key": "NOT GIVEN",
      "text": "if there is no information on this"
     }
    ],
    "items": [
     {
      "q": 8,
      "text": "Today, numbers of saiga are distributed evenly across four nations in Central Asia: Kazakhstan, Russia, Mongolia and Uzbekistan."
     },
     {
      "q": 9,
      "text": "For most of the 20th century, the population of saiga were falling."
     },
     {
      "q": 10,
      "text": "Efforts to protect rhinos in Africa had a significant effect on saiga populations."
     },
     {
      "q": 11,
      "text": "Unpredictable fluctuations in climate are threatening the wildlife of Central Asia more than in other parts of the world."
     },
     {
      "q": 12,
      "text": "The Altyn Dala Conservation Initiative was formed for the benefit of a number of different animals."
     },
     {
      "q": 13,
      "text": "The Altyn Dala Conservation Initiative’s recognition as a World Restoration Flagship project attracted additional international funding for the scheme."
     }
    ]
   },
   {
    "id": "p21-t3-p2-g1",
    "passage": 2,
    "from": 14,
    "to": 18,
    "kind": "tfng",
    "title": "Questions 14–18",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 2?",
     "In boxes 14–18 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "TRUE",
      "text": "if the statement agrees with the information"
     },
     {
      "key": "FALSE",
      "text": "if the statement contradicts the information"
     },
     {
      "key": "NOT GIVEN",
      "text": "if there is no information on this"
     }
    ],
    "items": [
     {
      "q": 14,
      "text": "The population of Dar es Salaam is rising more rapidly than was previously predicted."
     },
     {
      "q": 15,
      "text": "Most of the residents of Dar es Salaam live in high-rise blocks on the edge of the city."
     },
     {
      "q": 16,
      "text": "Residents have been consulted about their views on the suburban rail line in Dar es Salaam."
     },
     {
      "q": 17,
      "text": "The majority of the present residential development in Dar es Salaam is unplanned."
     },
     {
      "q": 18,
      "text": "Dar es Salaam’s authorities have decided to follow the public transport plan adopted by a large number of African cities."
     }
    ]
   },
   {
    "id": "p21-t3-p2-g2",
    "passage": 2,
    "from": 19,
    "to": 26,
    "kind": "notes",
    "title": "Questions 19–26",
    "instructions": [
     "Complete the notes below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 19–26 on your answer sheet."
    ],
    "html": "          <div class=\"note-box\">\n            <h3>Dar es Salaam’s DART Bus Rapid Transit system</h3>\n            <h4>Features</h4>\n            <ul>\n              <li>the buses use designated [[19]] to cut down on delays</li>\n              <li>passengers pay fares before [[20]]</li>\n              <li>passengers in [[21]] can use every part of the system</li>\n            </ul>\n            <h4>Problems</h4>\n            <ul>\n              <li>the temperature control is sometimes not activated in order to reduce [[22]] use</li>\n              <li>insufficient number of vehicles are available due to the effects of a severe [[23]]</li>\n              <li>passengers are unable to use [[24]] because some equipment is out of action</li>\n              <li>tickets have to be checked manually at station [[25]]</li>\n              <li>[[26]] frequently build up during rush hours</li>\n            </ul>\n          </div>\n        "
   },
   {
    "id": "p21-t3-p3-g1",
    "passage": 3,
    "from": 27,
    "to": 30,
    "kind": "single",
    "title": "Questions 27–30",
    "instructions": [
     "Choose the correct letter, A, B, C or D.",
     "Write the correct letter in boxes 27–30 on your answer sheet."
    ],
    "items": [
     {
      "q": 27,
      "text": "What is the writer doing in the second paragraph?",
      "options": [
       {
        "key": "A",
        "text": "pinpointing some key changes in our understanding of prehistory"
       },
       {
        "key": "B",
        "text": "outlining some aspects of prehistory which are still poorly understood"
       },
       {
        "key": "C",
        "text": "summarising some attitudes towards recent archaeological revelations"
       },
       {
        "key": "D",
        "text": "giving an overview of some current disagreements among archaeologists"
       }
      ]
     },
     {
      "q": 28,
      "text": "In the sixth paragraph, the writer mentions mobile phones to make the point that",
      "options": [
       {
        "key": "A",
        "text": "most developments happen in a gradual way."
       },
       {
        "key": "B",
        "text": "innovation can come from a variety of sources."
       },
       {
        "key": "C",
        "text": "not all technological advancements are positive."
       },
       {
        "key": "D",
        "text": "the path of evolution can often be unpredictable."
       }
      ]
     },
     {
      "q": 29,
      "text": "In the seventh paragraph, the phrase ‘unpick this stuff’ refers to the task of",
      "options": [
       {
        "key": "A",
        "text": "assessing the impact of certain recent research findings."
       },
       {
        "key": "B",
        "text": "questioning the authenticity of evidence used in earlier research."
       },
       {
        "key": "C",
        "text": "conducting research into how prehistoric societies were organised."
       },
       {
        "key": "D",
        "text": "reevaluating research influenced by outdated beliefs about society."
       }
      ]
     },
     {
      "q": 30,
      "text": "What does the writer suggest in the final paragraph?",
      "options": [
       {
        "key": "A",
        "text": "Studying past societies could help us create a fairer society today."
       },
       {
        "key": "B",
        "text": "We should not judge past societies by the standards of modern society."
       },
       {
        "key": "C",
        "text": "We still have much to learn about how societies have evolved over history."
       },
       {
        "key": "D",
        "text": "There is more than one way to interpret evidence about societies in prehistoric times."
       }
      ]
     }
    ]
   },
   {
    "id": "p21-t3-p3-g2",
    "passage": 3,
    "from": 31,
    "to": 34,
    "kind": "matching",
    "title": "Questions 31–34",
    "instructions": [
     "Complete each sentence with the correct ending, A–F, below.",
     "Write the correct letter, A–F, in boxes 31–34 on your answer sheet."
    ],
    "box": {
     "title": "Endings",
     "options": [
      {
       "key": "A",
       "text": "Homo sapiens emerged at an earlier point in time than experts previously believed."
      },
      {
       "key": "B",
       "text": "previous assumptions about who had power in the prehistoric world were inaccurate."
      },
      {
       "key": "C",
       "text": "gender roles in extinct hominin species were different from those in Homo sapiens societies."
      },
      {
       "key": "D",
       "text": "experts may have been mistaken about who looked for food in early human communities."
      },
      {
       "key": "E",
       "text": "Homo sapiens was probably not the only species capable of sophisticated workmanship."
      },
      {
       "key": "F",
       "text": "other species managed to survive in harsh environments before the arrival of Homo sapiens."
      }
     ]
    },
    "items": [
     {
      "q": 31,
      "text": "The findings at Kalambo Falls revealed that"
     },
     {
      "q": 32,
      "text": "Evidence from high-altitude regions suggests that"
     },
     {
      "q": 33,
      "text": "An academic publication from June 2023 shows that"
     },
     {
      "q": 34,
      "text": "Analysis of a 4000-year-old Iberian leader indicates that"
     }
    ]
   },
   {
    "id": "p21-t3-p3-g3",
    "passage": 3,
    "from": 35,
    "to": 40,
    "kind": "ynng",
    "title": "Questions 35–40",
    "instructions": [
     "Do the following statements agree with the views of the writer in Reading Passage 3?",
     "In boxes 35–40 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "YES",
      "text": "if the statement agrees with the views of the writer"
     },
     {
      "key": "NO",
      "text": "if the statement contradicts the views of the writer"
     },
     {
      "key": "NOT GIVEN",
      "text": "if it is impossible to say what the writer thinks about this"
     }
    ],
    "items": [
     {
      "q": 35,
      "text": "It seems likely that the Neanderthals’ cave paintings were the first examples of artwork ever created."
     },
     {
      "q": 36,
      "text": "It is very rare to find prehistoric artwork carved onto shells."
     },
     {
      "q": 37,
      "text": "The methods which the researchers used to examine the Rising Star cave system were rather unconventional."
     },
     {
      "q": 38,
      "text": "It is unclear how old the etchings in the Rising Star cave system are."
     },
     {
      "q": 39,
      "text": "The means used to publicise the findings from the Rising Star cave system added to the controversy that surrounds them."
     },
     {
      "q": 40,
      "text": "The size of H. naledi brains is a key factor in the question of whether these hominins were able to produce art."
     }
    ]
   }
  ],
  "4": [
   {
    "id": "p21-t4-p1-g1",
    "passage": 1,
    "from": 1,
    "to": 7,
    "kind": "tfng",
    "title": "Questions 1–7",
    "instructions": [
     "Do the following statements agree with the information given in Reading Passage 1?",
     "In boxes 1–7 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "TRUE",
      "text": "if the statement agrees with the information"
     },
     {
      "key": "FALSE",
      "text": "if the statement contradicts the information"
     },
     {
      "key": "NOT GIVEN",
      "text": "if there is no information on this"
     }
    ],
    "items": [
     {
      "q": 1,
      "text": "Water hyacinth was introduced as a decorative plant in east Africa."
     },
     {
      "q": 2,
      "text": "Fishermen took some water hyacinth plants to Lake Victoria."
     },
     {
      "q": 3,
      "text": "It is now difficult to force boats through the thick water hyacinth on Lake Victoria."
     },
     {
      "q": 4,
      "text": "Chemicals produced by the water hyacinth plants are affecting the numbers of fish in Lake Victoria."
     },
     {
      "q": 5,
      "text": "Cooking with charcoal has been proved to be even worse for people’s health than cooking with wood."
     },
     {
      "q": 6,
      "text": "People found it impossible to remove much water hyacinth from Lake Victoria."
     },
     {
      "q": 7,
      "text": "Scientists started investigating the possibility of using water hyacinth to generate biogas in the last century."
     }
    ]
   },
   {
    "id": "p21-t4-p1-g2",
    "passage": 1,
    "from": 8,
    "to": 10,
    "kind": "notes",
    "title": "Questions 8–10",
    "instructions": [
     "Complete the flow-chart below.",
     "Choose NO MORE THAN TWO WORDS from the passage for each answer.",
     "Write your answers in boxes 8–10 on your answer sheet."
    ],
    "html": "          <h3 class=\"block-title\">Generating biogas for domestic use in Dunga</h3>\n          <div class=\"flowchart\">\n            <div class=\"flow-step\">First, place water hyacinth together with some [[8]] into a digester</div>\n            <div class=\"flow-arrow\">↓</div>\n            <div class=\"flow-step\">Leave the mixture until the [[9]] is completed</div>\n            <div class=\"flow-arrow\">↓</div>\n            <div class=\"flow-step\">Capture the gas emitted by the digester and use [[10]] to transport it to individual homes</div>\n            <div class=\"flow-arrow\">↓</div>\n            <div class=\"flow-step\">Then use the gas for cooking as well as making water fit for human consumption</div>\n          </div>\n        "
   },
   {
    "id": "p21-t4-p1-g3",
    "passage": 1,
    "from": 11,
    "to": 13,
    "kind": "notes",
    "title": "Questions 11–13",
    "instructions": [
     "Complete the notes below.",
     "Choose ONE WORD ONLY from the passage for each answer.",
     "Write your answers in boxes 11–13 on your answer sheet."
    ],
    "html": "          <div class=\"note-box\">\n            <h3>Cooking with biogas in Dunga</h3>\n            <h4>Benefits for the women in the village of cooking with biogas</h4>\n            <ul>\n              <li>no need for them to spend so much [[11]] collecting fuel</li>\n              <li>they can focus on different tasks that bring in [[12]]</li>\n              <li>they are less likely to experience certain diseases connected to burning wood</li>\n            </ul>\n            <h4>Drawbacks of changing to biogas</h4>\n            <ul>\n              <li>the [[13]] of the digesters is beyond the reach of most villages</li>\n            </ul>\n          </div>\n        "
   },
   {
    "id": "p21-t4-p2-g1",
    "passage": 2,
    "from": 14,
    "to": 19,
    "kind": "notes",
    "title": "Questions 14–19",
    "instructions": [
     "Complete the summary using the list of words, A–J, below.",
     "Write the correct letter, A–J, in boxes 14–19 on your answer sheet."
    ],
    "box": {
     "title": "List of words",
     "options": [
      {
       "key": "A",
       "text": "basic outlook"
      },
      {
       "key": "B",
       "text": "employment opportunities"
      },
      {
       "key": "C",
       "text": "wealthy visitors"
      },
      {
       "key": "D",
       "text": "distant country"
      },
      {
       "key": "E",
       "text": "primary objective"
      },
      {
       "key": "F",
       "text": "similar advantages"
      },
      {
       "key": "G",
       "text": "thriving economy"
      },
      {
       "key": "H",
       "text": "nearby district"
      },
      {
       "key": "I",
       "text": "dense population"
      },
      {
       "key": "J",
       "text": "new immigrants"
      }
     ]
    },
    "html": "          <div class=\"note-box summary-box\">\n            <h3>Multilingualism in Delhi</h3>\n            <p>The city of Delhi has a [[14:select]] and as you walk through its streets you hear people speaking a variety of languages. Some of them have spent their entire life in Delhi, while others are [[15:select]]. Whether they have come from a [[16:select]] or have travelled from the other side of India, they have all come in search of things such as improved [[17:select]].</p>\n            <p>A team of researchers led by Professor Ianthi Tsimpli of Cambridge University is collecting data on primary-age schoolchildren in Delhi and other Indian cities. The [[18:select]] of the research is to discover why multilingual Indian schoolchildren do not experience [[19:select]] to those that multilingual schoolchildren in Europe experience.</p>\n          </div>\n        "
   },
   {
    "id": "p21-t4-p2-g2",
    "passage": 2,
    "from": 20,
    "to": 23,
    "kind": "ynng",
    "title": "Questions 20–23",
    "instructions": [
     "Do the following statements agree with the claims of the writer in Reading Passage 2?",
     "In boxes 20–23 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "YES",
      "text": "if the statement agrees with the claims of the writer"
     },
     {
      "key": "NO",
      "text": "if the statement contradicts the claims of the writer"
     },
     {
      "key": "NOT GIVEN",
      "text": "if it is impossible to say what the writer thinks about this"
     }
    ],
    "items": [
     {
      "q": 20,
      "text": "Ten-year-old Indian schoolchildren tend to perform better in literacy tests than in numeracy tests."
     },
     {
      "q": 21,
      "text": "Tsimpli had problems convincing some female students to take part in the study."
     },
     {
      "q": 22,
      "text": "Tsimpli and her team wanted to know if there is a connection between poor academic performance and being taught in an unfamiliar language."
     },
     {
      "q": 23,
      "text": "The researchers have decided against investigating the impact teaching methodology may have on learning outcomes."
     }
    ]
   },
   {
    "id": "p21-t4-p2-g3",
    "passage": 2,
    "from": 24,
    "to": 26,
    "kind": "single",
    "title": "Questions 24–26",
    "instructions": [
     "Choose the correct letter, A, B, C or D.",
     "Write the correct letter in boxes 24–26 on your answer sheet."
    ],
    "items": [
     {
      "q": 24,
      "text": "What point does the writer make about primary schools in India in the sixth paragraph?",
      "options": [
       {
        "key": "A",
        "text": "Exposure to English outside of school is of limited benefit."
       },
       {
        "key": "B",
        "text": "Children learn English more easily when they are well motivated."
       },
       {
        "key": "C",
        "text": "Poor children may be disadvantaged further by being instructed in English."
       },
       {
        "key": "D",
        "text": "There is little consistency across schools with regard to instruction in English."
       }
      ]
     },
     {
      "q": 25,
      "text": "What is Tsimpli suggesting when she uses the phrase ‘that ship has sailed’?",
      "options": [
       {
        "key": "A",
        "text": "The findings of the report may be of little help to some Indian schoolchildren."
       },
       {
        "key": "B",
        "text": "Instruction in English could be better adapted to the needs of schoolchildren."
       },
       {
        "key": "C",
        "text": "Schools have had limited success in teaching English as a separate subject."
       },
       {
        "key": "D",
        "text": "It is too late to remove English completely as a language of instruction in schools."
       }
      ]
     },
     {
      "q": 26,
      "text": "In the eighth paragraph, what do we learn has surprised researchers?",
      "options": [
       {
        "key": "A",
        "text": "Boys and girls from low socio-economic groups have similar general intelligence levels."
       },
       {
        "key": "B",
        "text": "The age at which children move into a slum does not affect their academic performance."
       },
       {
        "key": "C",
        "text": "Slum children and children from other urban poor backgrounds have similar life experiences."
       },
       {
        "key": "D",
        "text": "The literacy and numeracy skills of slum children are not lower than those of children from other urban poor backgrounds."
       }
      ]
     }
    ]
   },
   {
    "id": "p21-t4-p3-g1",
    "passage": 3,
    "from": 27,
    "to": 32,
    "kind": "notes",
    "title": "Questions 27–32",
    "instructions": [
     "Complete the summary using the list of words, A–J, below.",
     "Write the correct letter, A–J, in boxes 27–32 on your answer sheet."
    ],
    "box": {
     "title": "List of words",
     "options": [
      {
       "key": "A",
       "text": "educational use"
      },
      {
       "key": "B",
       "text": "rare materials"
      },
      {
       "key": "C",
       "text": "inferior makes"
      },
      {
       "key": "D",
       "text": "product exchange"
      },
      {
       "key": "E",
       "text": "necessary skills"
      },
      {
       "key": "F",
       "text": "international markets"
      },
      {
       "key": "G",
       "text": "challenging task"
      },
      {
       "key": "H",
       "text": "memorable object"
      },
      {
       "key": "I",
       "text": "internet purchase"
      },
      {
       "key": "J",
       "text": "numerous problems"
      }
     ]
    },
    "html": "          <div class=\"note-box summary-box\">\n            <h3>A birthday gift</h3>\n            <p>Peter Bellerby’s plan to give his father a globe for his birthday was an unexpectedly [[27:select]] for which he had to overcome [[28:select]]. He soon learnt that a straightforward [[29:select]] would not be possible. Some [[30:select]] that had been intended for [[31:select]] were available, as were some expensive antique globes, but these were beyond his budget. He even travelled to places where people might still have the [[32:select]], but Bellerby could not find what he wanted.</p>\n          </div>\n        "
   },
   {
    "id": "p21-t4-p3-g2",
    "passage": 3,
    "from": 33,
    "to": 36,
    "kind": "ynng",
    "title": "Questions 33–36",
    "instructions": [
     "Do the following statements agree with the claims of the writer in Reading Passage 3?",
     "In boxes 33–36 on your answer sheet, write"
    ],
    "options": [
     {
      "key": "YES",
      "text": "if the statement agrees with the claims of the writer"
     },
     {
      "key": "NO",
      "text": "if the statement contradicts the claims of the writer"
     },
     {
      "key": "NOT GIVEN",
      "text": "if it is impossible to say what the writer thinks about this"
     }
    ],
    "items": [
     {
      "q": 33,
      "text": "The assumption today that people in the past knew very little about geography is correct."
     },
     {
      "q": 34,
      "text": "Plato was criticised for saying the world was shaped like a leather ball."
     },
     {
      "q": 35,
      "text": "The globe made by Crates of Mallus was an accurate representation of the known world."
     },
     {
      "q": 36,
      "text": "Bellerby assumed he would have few problems locating a well-made globe."
     }
    ]
   },
   {
    "id": "p21-t4-p3-g3",
    "passage": 3,
    "from": 37,
    "to": 40,
    "kind": "single",
    "title": "Questions 37–40",
    "instructions": [
     "Choose the correct letter, A, B, C or D.",
     "Write the correct letter in boxes 37–40 on your answer sheet."
    ],
    "items": [
     {
      "q": 37,
      "text": "When Bellerby had to attach the gores to the globe surface,",
      "options": [
       {
        "key": "A",
        "text": "he decided it was best to work quickly."
       },
       {
        "key": "B",
        "text": "he became aware of an unexpected issue."
       },
       {
        "key": "C",
        "text": "he was worried about the quality of his materials."
       },
       {
        "key": "D",
        "text": "he nearly gave up the whole project."
       }
      ]
     },
     {
      "q": 38,
      "text": "The reviewer mentions other globe makers of the past because",
      "options": [
       {
        "key": "A",
        "text": "Bellerby was particularly inspired by them."
       },
       {
        "key": "B",
        "text": "their achievements are not widely known."
       },
       {
        "key": "C",
        "text": "Bellerby had something in common with each of them."
       },
       {
        "key": "D",
        "text": "their difficulties could have been avoided."
       }
      ]
     },
     {
      "q": 39,
      "text": "What point is made about Bellerby in the seventh paragraph?",
      "options": [
       {
        "key": "A",
        "text": "He had long working relationships with numerous craftsmen."
       },
       {
        "key": "B",
        "text": "He understands the lack of interest in traditional crafts."
       },
       {
        "key": "C",
        "text": "He appreciates the importance of careful planning."
       },
       {
        "key": "D",
        "text": "He regrets the loss of many globe-making skills."
       }
      ]
     },
     {
      "q": 40,
      "text": "What does the reviewer say about Bellerby’s book in the final paragraph?",
      "options": [
       {
        "key": "A",
        "text": "It does not tell you how to create a profitable business."
       },
       {
        "key": "B",
        "text": "It overlooks some important mapmakers."
       },
       {
        "key": "C",
        "text": "It fails to discuss the future of globe-making."
       },
       {
        "key": "D",
        "text": "It does not give enough details about individual customers."
       }
      ]
     }
    ]
   }
  ]
 }
};
