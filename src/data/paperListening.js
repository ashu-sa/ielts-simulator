// Structured Listening question forms for Cambridge 21 Academic (Tests 1–4).
// Same group schema as Cambridge 19 (`src/data/listening.js`) so the interactive
// ListeningExam can render real blanks, options and maps instead of a PDF.
// Official answer keys remain in `src/data/paperBooks.js` (C21_ANSWERS).

import { assetUrl } from '../lib/assets.js';

const letters = (from, to) => Array.from({ length: to.charCodeAt(0) - from.charCodeAt(0) + 1 }, (_, i) => String.fromCharCode(from.charCodeAt(0) + i));
const boxOf = (title, rows) => ({ title, options: rows.map(([key, text]) => ({ key, text })) });

export const PAPER_LISTENING = {
  21: {
    1: {
      parts: [
        {
          id: 'part1',
          label: 'Part 1',
          context: 'Conversation between a sailing club member of staff and a customer',
          groups: [
            {
              id: 'c21-t1-p1-g1',
              from: 1,
              to: 6,
              kind: 'table',
              title: 'Questions 1–6',
              instructions: ['Complete the table below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
              html: `
                <div class="table-wrap">
                  <table class="exam-table">
                    <caption>Oyster Bay Sailing Club Courses</caption>
                    <thead><tr><th>Name of course</th><th>What you learn</th><th>Cost</th><th>Other information</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Taster day</strong></td><td>introduction to sailing</td><td>£120 if booking one place</td><td>small groups (max [[1]] people)</td></tr>
                      <tr>
                        <td><strong>Level 1</strong></td>
                        <td>basic theory e.g. understanding the [[2]] and tides<br><br>basic sailing skills including [[3]] information</td>
                        <td>£200<br><br>[[4]] available for club members<br><br>all inclusive (plus a useful [[5]])</td>
                        <td>a [[6]] at the end of the course for all participants</td>
                      </tr>
                    </tbody>
                  </table>
                </div>`,
            },
            {
              id: 'c21-t1-p1-g2',
              from: 7,
              to: 10,
              kind: 'notes',
              title: 'Questions 7–10',
              instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box">
                  <h3>General information</h3>
                  <ul>
                    <li>Participants must be able to swim.</li>
                    <li>Bring suitable clothing, a [[7]] and toiletries (e.g. shampoo).</li>
                    <li>There is a [[8]] at the club.</li>
                    <li>Online training [[9]] are recommended.</li>
                    <li>[[10]] are available for course participants.</li>
                  </ul>
                </div>`,
            },
          ],
        },
        {
          id: 'part2',
          label: 'Part 2',
          context: 'Monologue about working as a makeup trainee',
          groups: [
            {
              id: 'c21-t1-p2-g1',
              from: 11,
              to: 16,
              kind: 'single',
              title: 'Questions 11–16',
              instructions: ['Choose the correct letter, A, B or C.'],
              blockTitle: 'Working as a makeup trainee',
              items: [
                {
                  q: 11,
                  text: 'What should trainees always expect to get when working on low budget short films?',
                  options: [
                    { key: 'A', text: 'travel expenses' },
                    { key: 'B', text: 'a minimum wage' },
                    { key: 'C', text: 'meals' },
                  ],
                },
                {
                  q: 12,
                  text: 'According to the speaker, on big budget films trainees may get experience of',
                  options: [
                    { key: 'A', text: 'makeup for special effects.' },
                    { key: 'B', text: 'working with different ethnicities.' },
                    { key: 'C', text: 'creating a variety of hair styles.' },
                  ],
                },
                {
                  q: 13,
                  text: 'The speaker says a problem for makeup artists is',
                  options: [
                    { key: 'A', text: 'dealing with difficult directors.' },
                    { key: 'B', text: 'being shouted at by their supervisor.' },
                    { key: 'C', text: 'waiting around for hours doing nothing.' },
                  ],
                },
                {
                  q: 14,
                  text: 'How did the speaker feel when she met famous actors for the first time?',
                  options: [
                    { key: 'A', text: 'very shy' },
                    { key: 'B', text: 'very proud' },
                    { key: 'C', text: 'very disappointed' },
                  ],
                },
                {
                  q: 15,
                  text: 'What advice does the speaker give about makeup kits?',
                  options: [
                    { key: 'A', text: 'Always carry a basic kit with you.' },
                    { key: 'B', text: 'Only buy the best products for a makeup kit.' },
                    { key: 'C', text: 'Ask other makeup artists to check your kit.' },
                  ],
                },
                {
                  q: 16,
                  text: 'What advice does the speaker give about creating a portfolio?',
                  options: [
                    { key: 'A', text: 'Keep print and digital photos.' },
                    { key: 'B', text: 'Only include a small selection of photos.' },
                    { key: 'C', text: 'Get permission to use photos.' },
                  ],
                },
              ],
            },
            {
              id: 'c21-t1-p2-g2',
              from: 17,
              to: 20,
              kind: 'matching',
              title: 'Questions 17–20',
              instructions: [
                'What ability is required for each of the following duties?',
                'Write the correct letter, A, B or C, next to Questions 17–20.',
              ],
              box: boxOf('Abilities', [
                ['A', 'being well-organised'],
                ['B', 'being flexible'],
                ['C', 'working quickly'],
              ]),
              items: [
                { q: 17, text: 'Prepping an actor' },
                { q: 18, text: 'Continuity' },
                { q: 19, text: 'General' },
                { q: 20, text: 'Applying makeup' },
              ],
            },
          ],
        },
        {
          id: 'part3',
          label: 'Part 3',
          context: 'Discussion between two students about a lecture and a research project',
          groups: [
            {
              id: 'c21-t1-p3-g1',
              from: 21,
              to: 22,
              kind: 'multi',
              title: 'Questions 21 and 22',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO features of the lecture on ocean biodiversity had the greatest impact on the students?',
              options: [
                { key: 'A', text: 'the references to local problems' },
                { key: 'B', text: 'the broad focus of the examples' },
                { key: 'C', text: 'the practical suggestions for solutions' },
                { key: 'D', text: 'the type of issues discussed' },
                { key: 'E', text: 'the implications for government policy' },
              ],
            },
            {
              id: 'c21-t1-p3-g2',
              from: 23,
              to: 24,
              kind: 'multi',
              title: 'Questions 23 and 24',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO details about the research project particularly impressed the students?',
              options: [
                { key: 'A', text: 'the team’s previous successes' },
                { key: 'B', text: 'its wide geographical scale' },
                { key: 'C', text: 'the use of new technology' },
                { key: 'D', text: 'the extensive statistical evidence' },
                { key: 'E', text: 'the large range of specialists involved' },
              ],
            },
            {
              id: 'c21-t1-p3-g3',
              from: 25,
              to: 30,
              kind: 'matching',
              title: 'Questions 25–30',
              instructions: [
                'What is the students’ opinion of each of the following resources related to ocean biodiversity?',
                'Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.',
              ],
              box: boxOf('Opinions', [
                ['A', 'This is aimed at a very specialist audience.'],
                ['B', 'This is now rather outdated.'],
                ['C', 'This was an effective description of a new danger.'],
                ['D', 'This suggests possible ways to improve the situation.'],
                ['E', 'This does not give a balanced account.'],
                ['F', 'This is too predictable to be useful.'],
                ['G', 'This gives insufficient evidence for its claims.'],
                ['H', 'This gives a clear explanation of the problems.'],
              ]),
              items: [
                { q: 25, text: 'Article on invasive lionfish' },
                { q: 26, text: 'Documentary on microplastics' },
                { q: 27, text: 'Podcast on ocean pollution' },
                { q: 28, text: 'Book on coastal ecosystems' },
                { q: 29, text: 'Article on metal toxicity' },
                { q: 30, text: 'Podcast on floating marine cities' },
              ],
            },
          ],
        },
        {
          id: 'part4',
          label: 'Part 4',
          context: 'Lecture about sources of rubber',
          groups: [
            {
              id: 'c21-t1-p4-g1',
              from: 31,
              to: 40,
              kind: 'notes',
              title: 'Questions 31–40',
              instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Sources of rubber</h3>
                  <h4>Three resources which are essential for industrial civilisation</h4>
                  <ul>
                    <li>[[31]]</li>
                    <li>fossil fuels</li>
                    <li>rubber</li>
                  </ul>
                  <h4>Natural rubber</h4>
                  <p>This mainly comes from the Para rubber tree, now cultivated in South-East Asia.</p>
                  <p>The supply is limited because</p>
                  <ul>
                    <li>the growth of the tree is [[32]] .</li>
                    <li>production cannot easily be adjusted because of increasing or decreasing [[33]] .</li>
                    <li>the tree only grows near the [[34]] .</li>
                    <li>extracting the latex (rubber) is labour-intensive</li>
                    <li>it is very difficult to [[35]] rubber after production.</li>
                  </ul>
                  <h4>New threats include</h4>
                  <ul>
                    <li>lack of genetic diversity, leading to danger of disease caused by a [[36]] .</li>
                    <li>a shift to the cultivation of palm oil</li>
                    <li>extreme [[37]] events.</li>
                  </ul>
                  <h4>Synthetic rubber</h4>
                  <ul>
                    <li>may be used for engine parts and cooking utensils</li>
                    <li>is less [[38]] than natural rubber</li>
                    <li>is unsuitable for many purposes e.g. the tyres of aircraft.</li>
                  </ul>
                  <h4>An alternative source of natural rubber</h4>
                  <ul>
                    <li>A wild flower (a type of dandelion) has rubber in its [[39]] .</li>
                    <li>It can be grown in many locations and does not require good [[40]] .</li>
                  </ul>
                </div>`,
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
          context: 'Conversation about one-day classes at a college',
          groups: [
            {
              id: 'c21-t2-p1-g1',
              from: 1,
              to: 10,
              kind: 'table',
              title: 'Questions 1–10',
              instructions: ['Complete the table below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
              html: `
                <div class="table-wrap">
                  <table class="exam-table">
                    <caption>One-day classes at Steynford College</caption>
                    <thead><tr><th>Course</th><th>Date</th><th>Cost</th><th>Notes</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Vietnamese food</strong></td><td>[[1]]</td><td>£59</td><td>It provides information on the use of herbs.<br><br>There are no places at present.</td></tr>
                      <tr><td><strong>Bread making</strong></td><td>20 March</td><td>2 £ [[2]]</td><td>There is also an extra charge for ingredients.<br><br>Participants make white bread, sourdough and [[3]] .</td></tr>
                      <tr><td><strong>Face massage</strong></td><td>23 February</td><td>£35</td><td>The teacher trained in [[4]] .<br><br>Bring a [[5]] .</td></tr>
                      <tr><td><strong>Candle making</strong></td><td>[[6]]</td><td>£52</td><td>Only [[7]] ingredients are used.<br><br>The candles can be used as presents.</td></tr>
                      <tr><td><strong>Silk painting</strong></td><td>18 May</td><td>8 £ [[8]]</td><td>Bring an apron or old [[9]] .</td></tr>
                      <tr><td><strong>DIY for beginners</strong></td><td>24 February</td><td>£125</td><td>Learn how to<br>• use a drill, saw and [[10]] .<br>• put up a shelf.</td></tr>
                    </tbody>
                  </table>
                </div>`,
            },
          ],
        },
        {
          id: 'part2',
          label: 'Part 2',
          context: 'Talk about coastal walks and a heritage site',
          groups: [
            {
              id: 'c21-t2-p2-g1',
              from: 11,
              to: 12,
              kind: 'multi',
              title: 'Questions 11 and 12',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO pieces of advice are given about the Marsden Coastal Walk?',
              options: [
                { key: 'A', text: 'Stop for lunch in an ancient town.' },
                { key: 'B', text: 'Don’t miss the ruins of a certain building.' },
                { key: 'C', text: 'Catch a boat to the start of this walk.' },
                { key: 'D', text: 'Be careful of the steep and rocky paths.' },
                { key: 'E', text: 'Don’t worry about getting lost.' },
              ],
            },
            {
              id: 'c21-t2-p2-g2',
              from: 13,
              to: 14,
              kind: 'multi',
              title: 'Questions 13 and 14',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO things are said about the Melby Heritage Walk?',
              options: [
                { key: 'A', text: 'This walk is mostly downhill.' },
                { key: 'B', text: 'The paths can get busy during the day.' },
                { key: 'C', text: 'This is a circular walk.' },
                { key: 'D', text: 'A tower stands on the site of an older structure.' },
                { key: 'E', text: 'There are far-reaching views the whole way.' },
              ],
            },
            {
              id: 'c21-t2-p2-g3',
              from: 15,
              to: 20,
              kind: 'matching',
              title: 'Questions 15–20',
              instructions: ['Label the map below.', 'Write the correct letter, A–I, next to Questions 15–20.'],
              image: assetUrl('/images/c21-t2-listening-map.png'),
              imageAlt: 'Map of Melby Coal Mine with lettered locations A to I',
              hideBox: true,
              box: boxOf('Map letters', letters('A', 'I').map((k) => [k, ''])),
              items: [
                { q: 15, text: 'Exhibition' },
                { q: 16, text: 'Baths' },
                { q: 17, text: 'Tools' },
                { q: 18, text: 'Vehicles' },
                { q: 19, text: 'Ponies' },
                { q: 20, text: 'Education centre' },
              ],
            },
          ],
        },
        {
          id: 'part3',
          label: 'Part 3',
          context: 'Discussion between two students about food safety and a course project',
          groups: [
            {
              id: 'c21-t2-p3-g1',
              from: 21,
              to: 22,
              kind: 'multi',
              title: 'Questions 21 and 22',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO facts in the sessions on food safety were new information for Nadia and Fergus?',
              options: [
                { key: 'A', text: 'the amount of plastic in the ocean' },
                { key: 'B', text: 'the number of diseases caused by contaminated food' },
                { key: 'C', text: 'the amount of food that is wasted' },
                { key: 'D', text: 'the number of people who are obese' },
                { key: 'E', text: 'the result of treating animals with antibiotics' },
              ],
            },
            {
              id: 'c21-t2-p3-g2',
              from: 23,
              to: 24,
              kind: 'multi',
              title: 'Questions 23 and 24',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO features of a project aiming to prevent food fraud impressed Fergus?',
              options: [
                { key: 'A', text: 'the new technology it used' },
                { key: 'B', text: 'the publicity it received' },
                { key: 'C', text: 'the use of multiple tests on food items' },
                { key: 'D', text: 'the variety of dietary requirements included' },
                { key: 'E', text: 'the way information was made widely accessible' },
              ],
            },
            {
              id: 'c21-t2-p3-g3',
              from: 25,
              to: 26,
              kind: 'multi',
              title: 'Questions 25 and 26',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO topics do both students recommend should be included in the course?',
              options: [
                { key: 'A', text: 'sustainable fishing' },
                { key: 'B', text: 'targeted nutrition' },
                { key: 'C', text: 'global differences in consumption' },
                { key: 'D', text: 'sustainable agriculture' },
                { key: 'E', text: 'digital technology and food' },
              ],
            },
            {
              id: 'c21-t2-p3-g4',
              from: 27,
              to: 30,
              kind: 'matching',
              title: 'Questions 27–30',
              instructions: [
                'Complete the flow-chart below.',
                'Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 27–30.',
              ],
              flow: true,
              box: boxOf('Comments', [
                ['A', 'This was challenging but enjoyable.'],
                ['B', 'This led to some disagreement.'],
                ['C', 'This was easy to decide on.'],
                ['D', 'This was helped by the guidelines provided.'],
                ['E', 'This seemed like an unnecessary stage.'],
                ['F', 'This involved selecting a new ingredient.'],
              ]),
              html: `
                <div class="flow-chart">
                  <h3>Student project: developing a new food product</h3>
                  <div class="flow-step"><span class="flow-label">Initial aim</span><span class="flow-gap">[[27]]</span></div>
                  <div class="flow-arrow">↓</div>
                  <div class="flow-step"><span class="flow-label">Literature review</span><span class="flow-gap">[[28]]</span></div>
                  <div class="flow-arrow">↓</div>
                  <div class="flow-step"><span class="flow-label">Product development</span><span class="flow-gap">[[29]]</span></div>
                  <div class="flow-arrow">↓</div>
                  <div class="flow-step"><span class="flow-label">Product production</span><span class="flow-gap">[[30]]</span></div>
                </div>`,
            },
          ],
        },
        {
          id: 'part4',
          label: 'Part 4',
          context: 'Lecture about challenges facing the cruise ship industry',
          groups: [
            {
              id: 'c21-t2-p4-g1',
              from: 31,
              to: 40,
              kind: 'notes',
              title: 'Questions 31–40',
              instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Challenges facing the cruise ship industry</h3>
                  <h4>Problems with overtourism</h4>
                  <ul>
                    <li>[[31]] is one of the worst problems.</li>
                    <li>A tourist [[32]] is being introduced in some cities to reduce numbers, e.g. Barcelona.</li>
                    <li>Bruges: action was taken to limit day trips from the nearby port because the city was becoming a ‘theme park’ (e.g. many shops were only stocking [[33]] and souvenirs).</li>
                    <li>Dubrovnik: limits the number of tourists by managing the [[34]] of cruise ship arrivals.</li>
                  </ul>
                  <h4>Problems of perception</h4>
                  <ul>
                    <li>Cruises are generally associated with the elderly.</li>
                    <li>There is an assumption about the [[35]] of cruises.</li>
                    <li>People think there may be too many [[36]] .</li>
                  </ul>
                  <h4>Solutions</h4>
                  <p>Cruise lines are attracting younger customers by:</p>
                  <ul>
                    <li>becoming more sustainable e.g. using hybrid engines.</li>
                    <li>having a wide range of activities e.g. boxing, [[37]] and well-being programmes.</li>
                    <li>offering a diverse selection of food including [[38]] options.</li>
                    <li>providing reliable [[39]] .</li>
                    <li>improving marketing on social media with high quality [[40]] .</li>
                  </ul>
                </div>`,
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
          context: 'Conversation about a ferry trip to the Shetland Islands',
          groups: [
            {
              id: 'c21-t3-p1-g1',
              from: 1,
              to: 10,
              kind: 'notes',
              title: 'Questions 1–10',
              instructions: ['Complete the notes below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Ferry to Shetland Islands</h3>
                  <ul>
                    <li>Name of ferry company: [[1]]</li>
                  </ul>
                  <h4>Ferries</h4>
                  <ul>
                    <li>Ferries depart seven times per [[2]] in summer</li>
                    <li>Cost for four people with car: a little less than 3 £ [[3]]</li>
                    <li>Cancellation policy: receive a [[4]] (if cancelled a month in advance)</li>
                  </ul>
                  <h4>Advice</h4>
                  <ul>
                    <li>Cabins: book one with a [[5]] — luxury cabins have a TV</li>
                    <li>Bring snacks and [[6]] for the children</li>
                    <li>A [[7]] is required for the dog kennels</li>
                    <li>Try to see [[8]] in the morning</li>
                    <li>If time, visit [[9]] Castle</li>
                    <li>The [[10]] restaurant in a nearby village is recommended</li>
                  </ul>
                </div>`,
            },
          ],
        },
        {
          id: 'part2',
          label: 'Part 2',
          context: 'Talk about setting up a street food business',
          groups: [
            {
              id: 'c21-t3-p2-g1',
              from: 11,
              to: 12,
              kind: 'multi',
              title: 'Questions 11 and 12',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO explanations for the popularity of street food are given?',
              options: [
                { key: 'A', text: 'low price' },
                { key: 'B', text: 'locally sourced' },
                { key: 'C', text: 'freshly made' },
                { key: 'D', text: 'convenience' },
                { key: 'E', text: 'unusual food' },
              ],
            },
            {
              id: 'c21-t3-p2-g2',
              from: 13,
              to: 14,
              kind: 'multi',
              title: 'Questions 13 and 14',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO places are recommended for new street food businesses?',
              options: [
                { key: 'A', text: 'music festivals' },
                { key: 'B', text: 'food markets' },
                { key: 'C', text: 'weddings' },
                { key: 'D', text: 'parties' },
                { key: 'E', text: 'parks' },
              ],
            },
            {
              id: 'c21-t3-p2-g3',
              from: 15,
              to: 16,
              kind: 'single',
              title: 'Questions 15–16',
              instructions: ['Choose the correct letter, A, B or C.'],
              items: [
                {
                  q: 15,
                  text: 'What does the speaker say about getting equipment for a street food business?',
                  options: [
                    { key: 'A', text: 'High quality equipment is a good investment.' },
                    { key: 'B', text: 'It’s best to buy second-hand equipment.' },
                    { key: 'C', text: 'Renting equipment can be cheap.' },
                  ],
                },
                {
                  q: 16,
                  text: 'What advice is given about creating a product for a street food business?',
                  options: [
                    { key: 'A', text: 'Provide information about the ingredients.' },
                    { key: 'B', text: 'It is important to have an original product.' },
                    { key: 'C', text: 'The presentation is an important factor.' },
                  ],
                },
              ],
            },
            {
              id: 'c21-t3-p2-g4',
              from: 17,
              to: 20,
              kind: 'matching',
              title: 'Questions 17–20',
              instructions: [
                'What problem did the owners of each of the following street food businesses experience?',
                'Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 17–20.',
              ],
              box: boxOf('Problems', [
                ['A', 'Some ingredients were too expensive.'],
                ['B', 'The meals took a long time to prepare.'],
                ['C', 'They had no money for marketing.'],
                ['D', 'It was difficult to get a permit to sell food.'],
                ['E', 'A competitor was selling similar food in their area.'],
                ['F', 'They worked very long hours.'],
              ]),
              items: [
                { q: 17, text: 'Thai Basil' },
                { q: 18, text: 'Basque' },
                { q: 19, text: 'Lou’s kitchen' },
                { q: 20, text: 'Chip Chop' },
              ],
            },
          ],
        },
        {
          id: 'part3',
          label: 'Part 3',
          context: 'Discussion between two students about ethical and sustainable fashion',
          groups: [
            {
              id: 'c21-t3-p3-g1',
              from: 21,
              to: 22,
              kind: 'multi',
              title: 'Questions 21 and 22',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO points do the speakers make about the terms ‘ethical’ and ‘sustainable’ fashion?',
              options: [
                { key: 'A', text: 'Their definitions keep changing.' },
                { key: 'B', text: 'People think they mean the same thing.' },
                { key: 'C', text: 'The term ‘eco-friendly’ is preferable.' },
                { key: 'D', text: 'They are often used imprecisely.' },
                { key: 'E', text: 'Companies should avoid using them on clothing labels.' },
              ],
            },
            {
              id: 'c21-t3-p3-g2',
              from: 23,
              to: 24,
              kind: 'multi',
              title: 'Questions 23 and 24',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO claims about wool production do the speakers disagree with?',
              options: [
                { key: 'A', text: 'Sheep are generally well-treated.' },
                { key: 'B', text: 'Wool is easy to recycle.' },
                { key: 'C', text: 'Wool is a long-lasting fabric.' },
                { key: 'D', text: 'Wool production involves few chemicals.' },
                { key: 'E', text: 'Sheep do less environmental damage than other livestock.' },
              ],
            },
            {
              id: 'c21-t3-p3-g3',
              from: 25,
              to: 30,
              kind: 'matching',
              title: 'Questions 25–30',
              instructions: [
                'What comment do the speakers make about each of the following semi-synthetic fabrics?',
                'Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.',
              ],
              box: boxOf('Comments', [
                ['A', 'The production process is fuel efficient.'],
                ['B', 'It is the least sustainable of alternative fabrics.'],
                ['C', 'Production costs are high.'],
                ['D', 'It provides additional health benefits.'],
                ['E', 'It is not durable in the long-term.'],
                ['F', 'It needs to be produced in a certain way to be sustainable.'],
                ['G', 'Chemicals required for production can be reused.'],
                ['H', 'This is from a wholly sustainable source.'],
              ]),
              items: [
                { q: 25, text: 'Lyocell' },
                { q: 26, text: 'Cupro' },
                { q: 27, text: 'Bamboo' },
                { q: 28, text: 'EcoVero' },
                { q: 29, text: 'Cork' },
                { q: 30, text: 'Hemp' },
              ],
            },
          ],
        },
        {
          id: 'part4',
          label: 'Part 4',
          context: 'Lecture about invasive species',
          groups: [
            {
              id: 'c21-t3-p4-g1',
              from: 31,
              to: 40,
              kind: 'notes',
              title: 'Questions 31–40',
              instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Invasive species</h3>
                  <p>Definition: an animal or plant that causes harm to an environment after being introduced by humans</p>
                  <h4>An invasive species can be a problem when it:</h4>
                  <ul>
                    <li>eats native species.</li>
                    <li>introduces a new [[31]] .</li>
                    <li>takes food from native species.</li>
                    <li>threatens an entire [[32]] .</li>
                  </ul>
                  <h4>How invasive species spread</h4>
                  <ul>
                    <li>accidentally e.g. via people returning from their [[33]] or on cargo ships</li>
                    <li>intentionally e.g. for pest control, or as [[34]] .</li>
                  </ul>
                  <h4>Examples of invasive species</h4>
                  <ul>
                    <li><strong>Rhinella marina</strong> (toads)
                      <ul>
                        <li>were introduced to Australia from Hawaii in 1935 to eat a type of insect that was damaging the [[35]] plantations.</li>
                        <li>failed to solve the problem and became widespread in the north of Australia.</li>
                        <li>are poisonous for any species that eats them and reduce the food available for native frogs.</li>
                      </ul>
                    </li>
                    <li><strong>Japanese knotweed</strong> plants were popular among 19th-century gardeners in the UK.</li>
                    <li><strong>Rhododendron</strong> plants prevent [[36]] from reaching native plants.</li>
                    <li><strong>Grey squirrels</strong> from N. America reduce sources of food for the UK’s native red squirrels and spread a [[37]] that kills red squirrels.</li>
                  </ul>
                  <h4>Tackling invasive species</h4>
                  <ul>
                    <li>Monitoring helps us to understand the [[38]] of invasive species and the impact they have.</li>
                    <li>Setting up a national [[39]] makes it easier to track them.</li>
                    <li>Asking the public to [[40]] and report them helps with monitoring.</li>
                  </ul>
                </div>`,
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
          context: 'Survey about shopping in Broadbeach town centre',
          groups: [
            {
              id: 'c21-t4-p1-g1',
              from: 1,
              to: 10,
              kind: 'notes',
              title: 'Questions 1–10',
              instructions: ['Complete the form below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box form-box">
                  <h3>Survey about shopping in Broadbeach</h3>
                  <p><strong>Name:</strong> Martyn [[1]]</p>
                  <h4>Today’s journey to Broadbeach town centre:</h4>
                  <p>used his [[2]] .</p>
                  <h4>Purpose of today’s trip:</h4>
                  <p>has visited the [[3]] .</p>
                  <p>looking for a new [[4]] .</p>
                  <p>collecting [[5]] (after repair)</p>
                  <h4>Preferred day for shopping:</h4>
                  <p>[[6]] .</p>
                  <h4>Opinions about shopping in the town centre</h4>
                  <p>Finds the service in shops is excellent</p>
                  <p>Thinks there are too many places selling [[7]] .</p>
                  <p>Would like more places to buy [[8]] .</p>
                  <h4>Opinions about new out-of-town Shopping Centre</h4>
                  <p>Likes the [[9]] best</p>
                  <p>Believes the [[10]] is unnecessary</p>
                </div>`,
            },
          ],
        },
        {
          id: 'part2',
          label: 'Part 2',
          context: 'Talk about a business exhibition',
          groups: [
            {
              id: 'c21-t4-p2-g1',
              from: 11,
              to: 12,
              kind: 'multi',
              title: 'Questions 11 and 12',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'In which TWO areas of the business exhibition did James Craig promote his company last year?',
              options: [
                { key: 'A', text: 'the Digital Marketing Centre' },
                { key: 'B', text: 'the TalkCon Zone' },
                { key: 'C', text: 'the Breakout area' },
                { key: 'D', text: 'the Business Village' },
                { key: 'E', text: 'the Business Connections Zone' },
              ],
            },
            {
              id: 'c21-t4-p2-g2',
              from: 13,
              to: 14,
              kind: 'multi',
              title: 'Questions 13 and 14',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO facts are given about discounts on popular brands available to exhibitors?',
              options: [
                { key: 'A', text: 'They are available to all members of exhibiting companies.' },
                { key: 'B', text: 'They can be used for both food and clothing.' },
                { key: 'C', text: 'They only apply if people spend at least £400.' },
                { key: 'D', text: 'They can be used by family members.' },
                { key: 'E', text: 'The percentage saved is always the same.' },
              ],
            },
            {
              id: 'c21-t4-p2-g3',
              from: 15,
              to: 20,
              kind: 'matching',
              title: 'Questions 15–20',
              instructions: [
                'Which topic will each of the following speakers focus on?',
                'Choose SIX answers from the box and write the correct letter, A–G, next to Questions 15–20.',
              ],
              box: boxOf('Topics', [
                ['A', 'Supporting job seekers'],
                ['B', 'Dealing with personal problems'],
                ['C', 'Effects of an unexpectedly rapid expansion'],
                ['D', 'A global range of business experiences'],
                ['E', 'Coping with financial set-backs'],
                ['F', 'Developing a company in response to changing markets'],
                ['G', 'Combining business success with contributions to charities'],
              ]),
              items: [
                { q: 15, text: 'Jim Clowrie' },
                { q: 16, text: 'David France' },
                { q: 17, text: 'Oliver Stanton' },
                { q: 18, text: 'Francesca Heptonstall' },
                { q: 19, text: 'Salman Khan' },
                { q: 20, text: 'Annie Craven' },
              ],
            },
          ],
        },
        {
          id: 'part3',
          label: 'Part 3',
          context: 'Discussion between two students about houses of the future',
          groups: [
            {
              id: 'c21-t4-p3-g1',
              from: 21,
              to: 23,
              kind: 'single',
              title: 'Questions 21–23',
              instructions: ['Choose the correct letter, A, B or C.'],
              blockTitle: 'Presentation on houses of the future',
              items: [
                {
                  q: 21,
                  text: 'Which aspect of their presentation are Mia and Leo both concerned about?',
                  options: [
                    { key: 'A', text: 'meeting the deadline' },
                    { key: 'B', text: 'finding suitable examples' },
                    { key: 'C', text: 'including original ideas' },
                  ],
                },
                {
                  q: 22,
                  text: 'The students decide to focus their assignment on housing for',
                  options: [
                    { key: 'A', text: 'family groups.' },
                    { key: 'B', text: 'old people.' },
                    { key: 'C', text: 'single people.' },
                  ],
                },
                {
                  q: 23,
                  text: 'The students agree that demand for accommodation in urban areas should be met by',
                  options: [
                    { key: 'A', text: 'repurposing offices and factories.' },
                    { key: 'B', text: 'constructing tall buildings.' },
                    { key: 'C', text: 'developing creative ideas for smaller homes.' },
                  ],
                },
              ],
            },
            {
              id: 'c21-t4-p3-g2',
              from: 24,
              to: 30,
              kind: 'matching',
              title: 'Questions 24–30',
              instructions: [
                'What opinion is given about each of the following developments?',
                'Choose SEVEN answers from the box and write the correct letter, A–I, next to Questions 24–30.',
              ],
              box: boxOf('Opinions', [
                ['A', 'This could cause unnecessary anxiety.'],
                ['B', 'This would be especially beneficial for city residents.'],
                ['C', 'This would be challenging for young people.'],
                ['D', 'This would have environmental benefits.'],
                ['E', 'This could encourage creativity.'],
                ['F', 'This could lead to social problems.'],
                ['G', 'This could enable retired people to share a project.'],
                ['H', 'This would help some people but cause problems for others.'],
                ['I', 'This would suit both existing and new members of a household.'],
              ]),
              items: [
                { q: 24, text: 'use of roof space for gardens' },
                { q: 25, text: 'shared working spaces' },
                { q: 26, text: 'moveable internal walls' },
                { q: 27, text: 'smart mirrors in bathrooms' },
                { q: 28, text: 'bike sheds with charging points' },
                { q: 29, text: 'restriction of cars to certain areas' },
                { q: 30, text: 'communal vegetable plots' },
              ],
            },
          ],
        },
        {
          id: 'part4',
          label: 'Part 4',
          context: 'Lecture about music therapy for surgical patients',
          groups: [
            {
              id: 'c21-t4-p4-g1',
              from: 31,
              to: 40,
              kind: 'notes',
              title: 'Questions 31–40',
              instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Music therapy for surgical patients</h3>
                  <h4>Background</h4>
                  <ul>
                    <li>Surgery impacts patients because they may experience discomfort or unwelcome changes to their [[31]] .</li>
                    <li>Current post-surgical strategies focus mainly on pain relief.</li>
                  </ul>
                  <h4>Recent research</h4>
                  <ul>
                    <li>A study reviewed data from about 100 [[32]] and found that listening to music
                      <ul>
                        <li>improved hospital patients’ sense of wellbeing.</li>
                        <li>reduced the length of their stay.</li>
                      </ul>
                    </li>
                    <li>The patients in the study all listened to music with a [[33]] effect.</li>
                    <li>The music was mostly played through music [[34]] .</li>
                    <li>Patients reported an absence or low levels of [[35]] .</li>
                    <li>Medical records confirmed that patients who were played music in hospital needed less [[36]] than those who weren’t played music.</li>
                    <li>The best results were achieved when patients were played music while they were [[37]] .</li>
                    <li>The study concluded that playing music was effective because it served as a [[38]] .</li>
                    <li>The researchers recommend playing either music or sounds from [[39]] to all surgical patients.</li>
                    <li>A future study will investigate the best [[40]] for the music.</li>
                  </ul>
                </div>`,
            },
          ],
        },
      ],
    },
  },
};

export function getPaperListeningParts(book, testId) {
  return PAPER_LISTENING[Number(book)]?.[Number(testId)]?.parts || null;
}
