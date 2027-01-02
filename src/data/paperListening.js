// Structured Listening question forms for Cambridge 21 Academic (Tests 1–4).
// Same group schema as Cambridge 19 (`src/data/listening.js`) so the interactive
// ListeningExam can render real blanks, options and maps instead of a PDF.
// Official answer keys remain in `src/data/paperBooks.js` (C21_ANSWERS).

import { assetUrl } from '../lib/assets.js';

const letters = (from, to) => Array.from({ length: to.charCodeAt(0) - from.charCodeAt(0) + 1 }, (_, i) => String.fromCharCode(from.charCodeAt(0) + i));
const boxOf = (title, rows) => ({ title, options: rows.map(([key, text]) => ({ key, text })) });

export const PAPER_LISTENING = {
  20: {
    1: {
      parts: [
        {
          id: 'part1',
          label: 'Part 1',
          context: 'Conversation about restaurants recommended by a local',
          groups: [
            {
              id: 'c20-t1-p1-g1',
              from: 1,
              to: 10,
              kind: 'table',
              title: 'Questions 1–10',
              instructions: ['Complete the table below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
              html: `
                <div class="table-wrap">
                  <table class="exam-table">
                    <caption>Restaurants recommended by the speaker</caption>
                    <thead><tr><th>Name of restaurant</th><th>Location</th><th>Reason for recommendation</th><th>Other comments</th></tr></thead>
                    <tbody>
                      <tr><td><strong>The Junction</strong></td><td>Greyson Street, near the station</td><td>Good for people who are especially keen on [[1]]</td><td>Quite expensive<br><br>The [[2]] is a good place for a drink</td></tr>
                      <tr><td><strong>Paloma</strong></td><td>In Bow Street, next to the cinema</td><td>[[3]] food, good for sharing</td><td>Staff are very friendly<br><br>Need to pay £50 deposit<br><br>A limited selection of [[4]] food on the menu</td></tr>
                      <tr><td><strong>The [[5]]</strong></td><td>At the top of a [[6]]</td><td>A famous chef</td><td>All the [[7]] are very good<br><br>Only uses [[8]] ingredients<br><br>Set lunch costs 9 £[[9]] per person<br><br>Portions probably of [[10]] size</td></tr>
                    </tbody>
                  </table>
                </div>`,
            },
          ],
        },
        {
          id: 'part2',
          label: 'Part 2',
          context: 'Talk about pottery and a pottery class',
          groups: [
            {
              id: 'c20-t1-p2-g1',
              from: 11,
              to: 16,
              kind: 'single',
              title: 'Questions 11–16',
              instructions: ['Choose the correct letter, A, B or C.'],
              items: [
                {
                  q: 11,
                  text: 'Heather says pottery differs from other art forms because',
                  options: [
                    { key: 'A', text: 'it lasts longer in the ground.' },
                    { key: 'B', text: 'it is practised by more people.' },
                    { key: 'C', text: 'it can be repaired more easily.' },
                  ],
                },
                {
                  q: 12,
                  text: 'Archaeologists sometimes identify the use of ancient pottery from',
                  options: [
                    { key: 'A', text: 'the clay it was made with.' },
                    { key: 'B', text: 'the marks that are on it.' },
                    { key: 'C', text: 'the basic shape of it.' },
                  ],
                },
                {
                  q: 13,
                  text: 'Some people join Heather’s pottery class because they want to',
                  options: [
                    { key: 'A', text: 'create an item that looks very old.' },
                    { key: 'B', text: 'find something that they are good at.' },
                    { key: 'C', text: 'make something that will outlive them.' },
                  ],
                },
                {
                  q: 14,
                  text: 'What does Heather value most about being a potter?',
                  options: [
                    { key: 'A', text: 'its calming effect' },
                    { key: 'B', text: 'its messy nature' },
                    { key: 'C', text: 'its physical benefits' },
                  ],
                },
                {
                  q: 15,
                  text: 'Most of the visitors to Edelman Pottery',
                  options: [
                    { key: 'A', text: 'bring friends to join courses.' },
                    { key: 'B', text: 'have never made a pot before.' },
                    { key: 'C', text: 'try to learn techniques too quickly.' },
                  ],
                },
                {
                  q: 16,
                  text: 'Heather reminds her visitors that they should',
                  options: [
                    { key: 'A', text: 'put on their aprons.' },
                    { key: 'B', text: 'change their clothes.' },
                    { key: 'C', text: 'take off their jewellery.' },
                  ],
                },
              ],
            },
            {
              id: 'c20-t1-p2-g2',
              from: 17,
              to: 18,
              kind: 'multi',
              title: 'Questions 17 and 18',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO things does Heather explain about kilns?',
              options: [
                { key: 'A', text: 'what their function is' },
                { key: 'B', text: 'when they were invented' },
                { key: 'C', text: 'ways of keeping them safe' },
                { key: 'D', text: 'where to put one in your home' },
                { key: 'E', text: 'what some people use instead of one' },
              ],
            },
            {
              id: 'c20-t1-p2-g3',
              from: 19,
              to: 20,
              kind: 'multi',
              title: 'Questions 19 and 20',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO points does Heather make about a potter’s tools?',
              options: [
                { key: 'A', text: 'Some are hard to hold.' },
                { key: 'B', text: 'Some are worth buying.' },
                { key: 'C', text: 'Some are essential items.' },
                { key: 'D', text: 'Some have memorable names.' },
                { key: 'E', text: 'Some are available for use by participants.' },
              ],
            },
          ],
        },
        {
          id: 'part3',
          label: 'Part 3',
          context: 'Discussion between two students about loneliness',
          groups: [
            {
              id: 'c20-t1-p3-g1',
              from: 21,
              to: 22,
              kind: 'multi',
              title: 'Questions 21 and 22',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO things do the students both believe are responsible for the increase in loneliness?',
              options: [
                { key: 'A', text: 'social media' },
                { key: 'B', text: 'smaller nuclear families' },
                { key: 'C', text: 'urban design' },
                { key: 'D', text: 'longer lifespans' },
                { key: 'E', text: 'a mobile workforce' },
              ],
            },
            {
              id: 'c20-t1-p3-g2',
              from: 23,
              to: 24,
              kind: 'multi',
              title: 'Questions 23 and 24',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO health risks associated with loneliness do the students agree are based on solid evidence?',
              options: [
                { key: 'A', text: 'a weakened immune system' },
                { key: 'B', text: 'dementia' },
                { key: 'C', text: 'cancer' },
                { key: 'D', text: 'obesity' },
                { key: 'E', text: 'cardiovascular disease' },
              ],
            },
            {
              id: 'c20-t1-p3-g3',
              from: 25,
              to: 26,
              kind: 'multi',
              title: 'Questions 25 and 26',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO opinions do both the students express about the evolutionary theory of loneliness?',
              options: [
                { key: 'A', text: 'It has little practical relevance.' },
                { key: 'B', text: 'It needs further investigation.' },
                { key: 'C', text: 'It is misleading.' },
                { key: 'D', text: 'It should be more widely accepted.' },
                { key: 'E', text: 'It is difficult to understand.' },
              ],
            },
            {
              id: 'c20-t1-p3-g4',
              from: 27,
              to: 30,
              kind: 'single',
              title: 'Questions 27–30',
              instructions: ['Choose the correct letter, A, B or C.'],
              blockTitle: 'Loneliness and mental health',
              items: [
                {
                  q: 27,
                  text: 'When comparing loneliness to depression, the students',
                  options: [
                    { key: 'A', text: 'doubt that there will ever be a medical cure for loneliness.' },
                    { key: 'B', text: 'claim that the link between loneliness and mental health is overstated.' },
                    { key: 'C', text: 'express frustration that loneliness is not taken more seriously.' },
                  ],
                },
                {
                  q: 28,
                  text: 'Why do the students decide to start their presentation with an example from their own experience?',
                  options: [
                    { key: 'A', text: 'to explain how difficult loneliness can be' },
                    { key: 'B', text: 'to highlight a situation that most students will recognise' },
                    { key: 'C', text: 'to emphasise that feeling lonely is more common for men than women' },
                  ],
                },
                {
                  q: 29,
                  text: 'The students agree that talking to strangers is a good strategy for dealing with loneliness because',
                  options: [
                    { key: 'A', text: 'it creates a sense of belonging.' },
                    { key: 'B', text: 'it builds self-confidence.' },
                    { key: 'C', text: 'it makes people feel more positive.' },
                  ],
                },
                {
                  q: 30,
                  text: 'The students find it difficult to understand why solitude is considered to be',
                  options: [
                    { key: 'A', text: 'similar to loneliness.' },
                    { key: 'B', text: 'necessary for mental health.' },
                    { key: 'C', text: 'an enjoyable experience.' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'part4',
          label: 'Part 4',
          context: 'Lecture about reclaiming urban rivers',
          groups: [
            {
              id: 'c20-t1-p4-g1',
              from: 31,
              to: 40,
              kind: 'notes',
              title: 'Questions 31–40',
              instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Reclaiming urban rivers</h3>
                  <h4>Historical background</h4>
                  <ul>
                    <li>Nearly all major cities were built on a river.</li>
                    <li>Rivers were traditionally used by city dwellers for transport, fishing and recreation.</li>
                    <li>Industrial development and rising populations later led to:
                      <ul>
                        <li>more sewage from houses being discharged into the river</li>
                        <li>pollution from [[31]] on the river bank.</li>
                      </ul>
                    </li>
                    <li>In 1957, the River Thames in London was declared biologically [[32]] .</li>
                  </ul>
                  <h4>Recent improvements</h4>
                  <ul>
                    <li>Seals and even a [[33]] have been seen in the River Thames.</li>
                    <li>Riverside warehouses are converted to restaurants and [[34]] .</li>
                    <li>In Los Angeles, there are plans to:
                      <ul>
                        <li>build a riverside [[35]] .</li>
                        <li>display [[36]] projects.</li>
                      </ul>
                    </li>
                    <li>In Paris, [[37]] are created on the sides of the river every summer.</li>
                  </ul>
                  <h4>Transport possibilities</h4>
                  <ul>
                    <li>Over 2 billion passengers already travel by [[38]] in cities round the world.</li>
                    <li>Changes in shopping habits mean the number of deliveries that are made is increasing.</li>
                    <li>Instead of road transport, goods could be transported by large freight barges and electric [[39]] or, in the future, by [[40]] .</li>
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
          context: 'Conversation about practical support for carers',
          groups: [
            {
              id: 'c20-t2-p1-g1',
              from: 1,
              to: 10,
              kind: 'notes',
              title: 'Questions 1–10',
              instructions: ['Complete the notes below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Support for carers</h3>
                  <p>Local councils can arrange practical support to help those caring for elderly people at home.</p>
                  <p>This can give the carers:</p>
                  <ul>
                    <li>time for other responsibilities</li>
                    <li>a [[1]]</li>
                  </ul>
                  <h4>Assessment of mother’s needs</h4>
                  <p>This may include discussion of:</p>
                  <ul>
                    <li>how much [[2]] the caring involves</li>
                    <li>what types of tasks are involved, e.g.
                      <ul>
                        <li>help with dressing</li>
                        <li>helping her have a [[3]]</li>
                        <li>shopping</li>
                        <li>helping with meals</li>
                        <li>dealing with [[4]]</li>
                      </ul>
                    </li>
                    <li>any aspects of caring that are especially difficult, e.g.
                      <ul>
                        <li>loss of [[5]]</li>
                        <li>[[6]] her</li>
                        <li>preventing a [[7]]</li>
                      </ul>
                    </li>
                  </ul>
                  <h4>Types of support that may be offered to carers</h4>
                  <ul>
                    <li>transport costs, e.g. cost of a [[8]]</li>
                    <li>car-related costs, e.g. fuel and [[9]]</li>
                    <li>help with housework</li>
                    <li>help to reduce [[10]]</li>
                  </ul>
                </div>`,
            },
          ],
        },
        {
          id: 'part2',
          label: 'Part 2',
          context: 'Talk about volunteering for a local council',
          groups: [
            {
              id: 'c20-t2-p2-g1',
              from: 11,
              to: 16,
              kind: 'matching',
              title: 'Questions 11–16',
              instructions: [
                'What is the role of the volunteers in each of the following activities?',
                'Choose SIX answers from the box and write the correct letter, A–I, next to Questions 11–16.',
              ],
              box: boxOf('Roles', [
                ['A', 'providing entertainment'],
                ['B', 'providing publicity about a council service'],
                ['C', 'contacting local businesses'],
                ['D', 'giving advice to visitors'],
                ['E', 'collecting feedback on events'],
                ['F', 'selling tickets'],
                ['G', 'introducing guest speakers at an event'],
                ['H', 'encouraging cooperation between local organisations'],
                ['I', 'helping people find their seats'],
              ]),
              items: [
                { q: 11, text: 'walking around the town centre' },
                { q: 12, text: 'helping at concerts' },
                { q: 13, text: 'getting involved with community groups' },
                { q: 14, text: 'helping with a magazine' },
                { q: 15, text: 'participating at lunches for retired people' },
                { q: 16, text: 'helping with the website' },
              ],
            },
            {
              id: 'c20-t2-p2-g2',
              from: 17,
              to: 20,
              kind: 'single',
              title: 'Questions 17–20',
              instructions: ['Choose the correct letter, A, B or C.'],
              items: [
                {
                  q: 17,
                  text: 'Which event requires the largest number of volunteers?',
                  options: [
                    { key: 'A', text: 'the music festival' },
                    { key: 'B', text: 'the science festival' },
                    { key: 'C', text: 'the book festival' },
                  ],
                },
                {
                  q: 18,
                  text: 'What is the most important requirement for volunteers at the festivals?',
                  options: [
                    { key: 'A', text: 'interpersonal skills' },
                    { key: 'B', text: 'personal interest in the event' },
                    { key: 'C', text: 'flexibility' },
                  ],
                },
                {
                  q: 19,
                  text: 'New volunteers will start working in the week beginning',
                  options: [
                    { key: 'A', text: '2 September.' },
                    { key: 'B', text: '9 September.' },
                    { key: 'C', text: '23 September.' },
                  ],
                },
                {
                  q: 20,
                  text: 'What is the next annual event for volunteers?',
                  options: [
                    { key: 'A', text: 'a boat trip' },
                    { key: 'B', text: 'a barbecue' },
                    { key: 'C', text: 'a party' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'part3',
          label: 'Part 3',
          context: 'Discussion between two students about human geography and their cities',
          groups: [
            {
              id: 'c20-t2-p3-g1',
              from: 21,
              to: 25,
              kind: 'matching',
              title: 'Questions 21–25',
              instructions: [
                'What is Rosie and Colin’s opinion about each of the following aspects of human geography?',
                'Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 21–25.',
              ],
              box: boxOf('Opinions', [
                ['A', 'The information given about this was too vague.'],
                ['B', 'This may not be relevant to their course.'],
                ['C', 'This will involve only a small number of statistics.'],
                ['D', 'It will be easy to find facts about this.'],
                ['E', 'The facts about this may not be reliable.'],
                ['F', 'No useful research has been done on this.'],
                ['G', 'The information provided about this was interesting.'],
              ]),
              items: [
                { q: 21, text: 'Population' },
                { q: 22, text: 'Health' },
                { q: 23, text: 'Economies' },
                { q: 24, text: 'Culture' },
                { q: 25, text: 'Poverty' },
              ],
            },
            {
              id: 'c20-t2-p3-g2',
              from: 26,
              to: 30,
              kind: 'single',
              title: 'Questions 26–30',
              instructions: ['Choose the correct letter, A, B or C.'],
              items: [
                {
                  q: 26,
                  text: 'Rosie says that in her own city the main problem is',
                  options: [
                    { key: 'A', text: 'crime.' },
                    { key: 'B', text: 'housing.' },
                    { key: 'C', text: 'unemployment.' },
                  ],
                },
                {
                  q: 27,
                  text: 'What recent additions to the outskirts of their cities are both students happy about?',
                  options: [
                    { key: 'A', text: 'conference centres' },
                    { key: 'B', text: 'sports centres' },
                    { key: 'C', text: 'retail centres' },
                  ],
                },
                {
                  q: 28,
                  text: 'The students agree that developing disused industrial sites may',
                  options: [
                    { key: 'A', text: 'have unexpected costs.' },
                    { key: 'B', text: 'damage the urban environment.' },
                    { key: 'C', text: 'destroy valuable historical buildings.' },
                  ],
                },
                {
                  q: 29,
                  text: 'The students will mention Masdar City as an example of an attempt to achieve',
                  options: [
                    { key: 'A', text: 'daily collections for waste recycling.' },
                    { key: 'B', text: 'sustainable energy use.' },
                    { key: 'C', text: 'free transport for everyone.' },
                  ],
                },
                {
                  q: 30,
                  text: 'When discussing the ecotown of Greenhill Abbots, Colin is uncertain about',
                  options: [
                    { key: 'A', text: 'what its objectives were.' },
                    { key: 'B', text: 'why there was opposition to it.' },
                    { key: 'C', text: 'how much of it has actually been built.' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'part4',
          label: 'Part 4',
          context: 'Lecture about developing food trends',
          groups: [
            {
              id: 'c20-t2-p4-g1',
              from: 31,
              to: 40,
              kind: 'notes',
              title: 'Questions 31–40',
              instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Developing food trends</h3>
                  <ul>
                    <li>The growth in interest in food fashions started with [[31]] of food being shared on social media.</li>
                    <li>The UK food industry is constantly developing products which are new or different.</li>
                    <li>Influencers on social media become ‘ambassadors’ for a brand.
                      <ul><li>Sales of [[32]] food brands have grown rapidly this way.</li></ul>
                    </li>
                    <li>Supermarkets track demand for ingredients on social media.
                      <ul><li>Famous [[33]] are influential.</li></ul>
                    </li>
                  </ul>
                  <h4>Marketing campaigns</h4>
                  <ul>
                    <li><strong>The avocado:</strong>
                      <ul>
                        <li>[[34]] were invited to visit growers in South Africa.</li>
                        <li>Advertising focused on its [[35]] benefits.</li>
                      </ul>
                    </li>
                    <li><strong>Oat milk:</strong>
                      <ul>
                        <li>A Swedish brand’s media campaign received publicity by upsetting competitors.</li>
                        <li>Promotion in the USA through [[36]] shops reduced the need for advertising.</li>
                        <li>It appealed to consumers who are concerned about the [[37]] .</li>
                      </ul>
                    </li>
                    <li><strong>Norwegian skrei:</strong>
                      <ul><li>has helped strengthen the [[38]] of Norwegian seafood.</li></ul>
                    </li>
                  </ul>
                  <h4>Ethical concerns</h4>
                  <ul>
                    <li><strong>Quinoa:</strong>
                      <ul>
                        <li>Its success led to an increase in its [[39]] .</li>
                        <li>Overuse of resources resulted in poor quality [[40]] .</li>
                      </ul>
                    </li>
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
          context: 'Conversation about furniture rental companies',
          groups: [
            {
              id: 'c20-t3-p1-g1',
              from: 1,
              to: 10,
              kind: 'table',
              title: 'Questions 1–10',
              instructions: ['Complete the table below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
              html: `
                <div class="table-wrap">
                  <table class="exam-table">
                    <caption>Furniture Rental Companies</caption>
                    <thead><tr><th>Name of company</th><th>Information about costs</th><th>Additional notes</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Peak Rentals</strong></td><td>Prices range from $105 to $[[1]] per room per month</td><td>The furniture is very [[2]] .<br><br>Delivers in 1–2 days<br><br>Special offer: Free [[3]] with every living room set</td></tr>
                      <tr><td><strong>[[4]] and Oliver</strong></td><td>Mid-range prices<br><br>12% monthly fee for [[5]]</td><td>Also offers a cleaning service</td></tr>
                      <tr><td><strong>Larch Furniture</strong></td><td>Offers cheapest prices for renting furniture and [[6]] items</td><td>Must have own [[7]]<br><br>Minimum contract length: six months</td></tr>
                      <tr><td><strong>[[8]] Rentals</strong></td><td>See the [[9]] for the most up-to-date prices</td><td>[[10]] are allowed within 7 days of delivery</td></tr>
                    </tbody>
                  </table>
                </div>`,
            },
          ],
        },
        {
          id: 'part2',
          label: 'Part 2',
          context: 'Talk about a community archaeology project',
          groups: [
            {
              id: 'c20-t3-p2-g1',
              from: 11,
              to: 16,
              kind: 'single',
              title: 'Questions 11–16',
              instructions: ['Choose the correct letter, A, B or C.'],
              items: [
                {
                  q: 11,
                  text: 'Who was responsible for starting the community project?',
                  options: [
                    { key: 'A', text: 'the castle owners' },
                    { key: 'B', text: 'a national charity' },
                    { key: 'C', text: 'the local council' },
                  ],
                },
                {
                  q: 12,
                  text: 'How was the gold coin found?',
                  options: [
                    { key: 'A', text: 'Heavy rain had removed some of the soil.' },
                    { key: 'B', text: 'The ground was dug up by wild rabbits.' },
                    { key: 'C', text: 'A person with a metal detector searched the area.' },
                  ],
                },
                {
                  q: 13,
                  text: 'What led the archaeologists to believe there was an ancient village on this site?',
                  options: [
                    { key: 'A', text: 'the lucky discovery of old records' },
                    { key: 'B', text: 'the bases of several structures visible in the grass' },
                    { key: 'C', text: 'the unusual stones found near the castle' },
                  ],
                },
                {
                  q: 14,
                  text: 'What are the team still hoping to find?',
                  options: [
                    { key: 'A', text: 'everyday pottery' },
                    { key: 'B', text: 'animal bones' },
                    { key: 'C', text: 'pieces of jewellery' },
                  ],
                },
                {
                  q: 15,
                  text: 'What was found on the other side of the river to the castle?',
                  options: [
                    { key: 'A', text: 'the remains of a large palace' },
                    { key: 'B', text: 'the outline of fields' },
                    { key: 'C', text: 'a number of small huts' },
                  ],
                },
                {
                  q: 16,
                  text: 'What do the team plan to do after work ends this summer?',
                  options: [
                    { key: 'A', text: 'prepare a display for a museum' },
                    { key: 'B', text: 'take part in a television programme' },
                    { key: 'C', text: 'start to organise school visits' },
                  ],
                },
              ],
            },
            {
              id: 'c20-t3-p2-g2',
              from: 17,
              to: 20,
              kind: 'matching',
              title: 'Questions 17–20',
              instructions: ['Label the map below.', 'Write the correct letter, A–G, next to Questions 17–20.'],
              image: assetUrl('/images/c20-t3-listening-map.png'),
              imageAlt: 'Map of the Bidcaster archaeological dig with lettered locations A to G',
              hideBox: true,
              box: boxOf('Map letters', letters('A', 'G').map((k) => [k, ''])),
              items: [
                { q: 17, text: 'bridge foundations' },
                { q: 18, text: 'rubbish pit' },
                { q: 19, text: 'meeting hall' },
                { q: 20, text: 'fish pond' },
              ],
            },
          ],
        },
        {
          id: 'part3',
          label: 'Part 3',
          context: 'Discussion between two students about theatre programmes',
          groups: [
            {
              id: 'c20-t3-p3-g1',
              from: 21,
              to: 26,
              kind: 'single',
              title: 'Questions 21–26',
              instructions: ['Choose the correct letter, A, B or C.'],
              items: [
                {
                  q: 21,
                  text: 'Finn was pleased to discover that their topic',
                  options: [
                    { key: 'A', text: 'was not familiar to their module leader.' },
                    { key: 'B', text: 'had not been chosen by other students.' },
                    { key: 'C', text: 'did not prove to be difficult to research.' },
                  ],
                },
                {
                  q: 22,
                  text: 'Maya says a mistaken belief about theatre programmes is that',
                  options: [
                    { key: 'A', text: 'theatres pay companies to produce them.' },
                    { key: 'B', text: 'few theatre-goers buy them nowadays.' },
                    { key: 'C', text: 'they contain far more adverts than previously.' },
                  ],
                },
                {
                  q: 23,
                  text: 'Finn was surprised that, in early British theatre, programmes',
                  options: [
                    { key: 'A', text: 'were difficult for audiences to obtain.' },
                    { key: 'B', text: 'were given out free of charge.' },
                    { key: 'C', text: 'were seen as a kind of contract.' },
                  ],
                },
                {
                  q: 24,
                  text: 'Maya feels their project should include an explanation of why companies of actors',
                  options: [
                    { key: 'A', text: 'promoted their own plays.' },
                    { key: 'B', text: 'performed plays outdoors.' },
                    { key: 'C', text: 'had to tour with their plays.' },
                  ],
                },
                {
                  q: 25,
                  text: 'Finn and Maya both think that, compared to nineteenth-century programmes, those from the eighteenth century',
                  options: [
                    { key: 'A', text: 'were more original.' },
                    { key: 'B', text: 'were more colourful.' },
                    { key: 'C', text: 'were more informative.' },
                  ],
                },
                {
                  q: 26,
                  text: 'Maya doesn’t fully understand why, in the twentieth century,',
                  options: [
                    { key: 'A', text: 'very few theatre programmes were printed in the USA.' },
                    { key: 'B', text: 'British theatre programmes failed to develop for so long.' },
                    { key: 'C', text: 'theatre programmes in Britain copied fashions from the USA.' },
                  ],
                },
              ],
            },
            {
              id: 'c20-t3-p3-g2',
              from: 27,
              to: 30,
              kind: 'matching',
              title: 'Questions 27–30',
              instructions: [
                'What comment is made about the programme for each of the following shows?',
                'Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 27–30.',
              ],
              box: boxOf('Comments about the programme', [
                ['A', 'Its origin is somewhat controversial.'],
                ['B', 'It is historically significant for a country.'],
                ['C', 'It was effective at attracting audiences.'],
                ['D', 'It is included in a recent project.'],
                ['E', 'It contains insights into the show.'],
                ['F', 'It resembles an artwork.'],
              ]),
              items: [
                { q: 27, text: 'Ruy Blas' },
                { q: 28, text: 'Man of La Mancha' },
                { q: 29, text: 'The Tragedy of Jane Shore' },
                { q: 30, text: 'The Sailors’ Festival' },
              ],
            },
          ],
        },
        {
          id: 'part4',
          label: 'Part 4',
          context: 'Lecture about inclusive design',
          groups: [
            {
              id: 'c20-t3-p4-g1',
              from: 31,
              to: 40,
              kind: 'notes',
              title: 'Questions 31–40',
              instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Inclusive design</h3>
                  <h4>Definition</h4>
                  <ul>
                    <li>Designing products that can be accessed by a diverse range of people without the need for any [[31]] .</li>
                    <li>Not the same as universal design: that is design for everyone, including catering for people with [[32]] problems.</li>
                  </ul>
                  <h4>Examples of inclusive design</h4>
                  <ul>
                    <li>[[33]] which are adjustable, avoiding back or neck problems</li>
                    <li>[[34]] in public toilets which are easier to use</li>
                  </ul>
                  <h4>To assist the elderly</h4>
                  <ul>
                    <li>designers avoid using [[35]] in interfaces</li>
                    <li>people can make commands using a mouse, keyboard or their [[36]]</li>
                  </ul>
                  <h4>Impact of non-inclusive designs</h4>
                  <p><strong>Access</strong></p>
                  <ul><li>Loss of independence for disabled people.</li></ul>
                  <p><strong>Safety</strong></p>
                  <ul>
                    <li>Seatbelts are especially problematic for [[37]] women.</li>
                    <li>PPE jackets are often unsuitable because of the size of women’s [[38]] .</li>
                    <li>PPE for female [[39]] officers dealing with emergencies is the worst.</li>
                  </ul>
                  <p><strong>Comfort in the workplace</strong></p>
                  <ul><li>The [[40]] in offices is often too low for women.</li></ul>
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
          context: 'Conversation giving advice on a family visit',
          groups: [
            {
              id: 'c20-t4-p1-g1',
              from: 1,
              to: 10,
              kind: 'notes',
              title: 'Questions 1–10',
              instructions: ['Complete the notes below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Advice on family visit</h3>
                  <h4>Accommodation</h4>
                  <ul>
                    <li>[[1]] Hotel on George Street</li>
                    <li>cost of family room per night: 2 £[[2]] (approx.)</li>
                  </ul>
                  <h4>Recommended trips</h4>
                  <ul>
                    <li>a [[3]] tour of the city centre (starts in Carlton Square)</li>
                    <li>a trip by [[4]] to the old fort</li>
                  </ul>
                  <h4>Science Museum</h4>
                  <ul>
                    <li>best day to visit: [[5]]</li>
                    <li>see the exhibition about [[6]] , which opens soon</li>
                  </ul>
                  <h4>Food</h4>
                  <p><strong>Clacton Market:</strong></p>
                  <ul>
                    <li>good for [[7]] food</li>
                    <li>need to have lunch before [[8]] p.m.</li>
                  </ul>
                  <h4>Theatre tickets</h4>
                  <ul><li>save up to [[9]] % on ticket prices at bargaintickets.com</li></ul>
                  <h4>Free activities</h4>
                  <ul>
                    <li>Blakewell Gardens</li>
                    <li>Roots Music Festival</li>
                    <li>climb Telegraph Hill to see a view of the [[10]]</li>
                  </ul>
                </div>`,
            },
          ],
        },
        {
          id: 'part2',
          label: 'Part 2',
          context: 'Talk about visiting a football stadium and the history of football',
          groups: [
            {
              id: 'c20-t4-p2-g1',
              from: 11,
              to: 12,
              kind: 'multi',
              title: 'Questions 11 and 12',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO things does the speaker say about visiting the football stadium with children?',
              options: [
                { key: 'A', text: 'Children can get their photo taken with a football player.' },
                { key: 'B', text: 'There is a competition for children today.' },
                { key: 'C', text: 'Parents must stay with their children at all times.' },
                { key: 'D', text: 'Children will need sunhats and drinks.' },
                { key: 'E', text: 'The café has a special offer on meals for children.' },
              ],
            },
            {
              id: 'c20-t4-p2-g2',
              from: 13,
              to: 14,
              kind: 'multi',
              title: 'Questions 13 and 14',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO features of the stadium tour are new this year?',
              options: [
                { key: 'A', text: 'VIP tour' },
                { key: 'B', text: '360 cinema experience' },
                { key: 'C', text: 'audio guide' },
                { key: 'D', text: 'dressing room tour' },
                { key: 'E', text: 'tours in other languages' },
              ],
            },
            {
              id: 'c20-t4-p2-g3',
              from: 15,
              to: 20,
              kind: 'matching',
              title: 'Questions 15–20',
              instructions: [
                'Which event in the history of football in the UK took place in each of the following years?',
                'Choose SIX answers from the box and write the correct letter, A–H, next to Questions 15–20.',
              ],
              box: boxOf('Events in the history of football', [
                ['A', 'the introduction of pay for the players'],
                ['B', 'a change to the design of the goal'],
                ['C', 'the first use of lights for matches'],
                ['D', 'the introduction of goalkeepers'],
                ['E', 'the first international match'],
                ['F', 'two changes to the rules of the game'],
                ['G', 'the introduction of a fee for spectators'],
                ['H', 'an agreement on the length of a game'],
              ]),
              items: [
                { q: 15, text: '1870' },
                { q: 16, text: '1874' },
                { q: 17, text: '1875' },
                { q: 18, text: '1877' },
                { q: 19, text: '1878' },
                { q: 20, text: '1880' },
              ],
            },
          ],
        },
        {
          id: 'part3',
          label: 'Part 3',
          context: 'Discussion between two students about teaching handwriting',
          groups: [
            {
              id: 'c20-t4-p3-g1',
              from: 21,
              to: 22,
              kind: 'multi',
              title: 'Questions 21 and 22',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'Which TWO benefits for children of learning to write did both students find surprising?',
              options: [
                { key: 'A', text: 'improved fine motor skills' },
                { key: 'B', text: 'improved memory' },
                { key: 'C', text: 'improved concentration' },
                { key: 'D', text: 'improved imagination' },
                { key: 'E', text: 'improved spatial awareness' },
              ],
            },
            {
              id: 'c20-t4-p3-g2',
              from: 23,
              to: 24,
              kind: 'multi',
              title: 'Questions 23 and 24',
              instructions: ['Choose TWO letters, A–E.'],
              prompt: 'For children with dyspraxia, which TWO problems with handwriting do the students think are easiest to correct?',
              options: [
                { key: 'A', text: 'not spacing letters correctly' },
                { key: 'B', text: 'not writing in a straight line' },
                { key: 'C', text: 'applying too much pressure when writing' },
                { key: 'D', text: 'confusing letter shapes' },
                { key: 'E', text: 'writing very slowly' },
              ],
            },
            {
              id: 'c20-t4-p3-g3',
              from: 25,
              to: 30,
              kind: 'single',
              title: 'Questions 25–30',
              instructions: ['Choose the correct letter, A, B or C.'],
              blockTitle: 'Teaching handwriting',
              items: [
                {
                  q: 25,
                  text: 'What does the woman say about using laptops to teach writing to children with dyslexia?',
                  options: [
                    { key: 'A', text: 'Children often lack motivation to learn that way.' },
                    { key: 'B', text: 'Children become fluent relatively quickly.' },
                    { key: 'C', text: 'Children react more positively if they make a mistake.' },
                  ],
                },
                {
                  q: 26,
                  text: 'When discussing whether to teach cursive or print writing, the woman thinks that',
                  options: [
                    { key: 'A', text: 'cursive writing disadvantages a certain group of children.' },
                    { key: 'B', text: 'print writing is associated with lower academic performance.' },
                    { key: 'C', text: 'most teachers in the UK prefer a traditional approach to handwriting.' },
                  ],
                },
                {
                  q: 27,
                  text: 'According to the students, what impact does poor handwriting have on exam performance?',
                  options: [
                    { key: 'A', text: 'There is evidence to suggest grades are affected by poor handwriting.' },
                    { key: 'B', text: 'Neat handwriting is less important now than it used to be.' },
                    { key: 'C', text: 'Candidates write more slowly and produce shorter answers.' },
                  ],
                },
                {
                  q: 28,
                  text: 'What prediction does the man make about the future of handwriting?',
                  options: [
                    { key: 'A', text: 'Touch typing will be taught before writing by hand.' },
                    { key: 'B', text: 'Children will continue to learn to write by hand.' },
                    { key: 'C', text: 'People will dislike handwriting on digital devices.' },
                  ],
                },
                {
                  q: 29,
                  text: 'The woman is concerned that relying on digital devices has made it difficult for her to',
                  options: [
                    { key: 'A', text: 'take detailed notes.' },
                    { key: 'B', text: 'spell and punctuate.' },
                    { key: 'C', text: 'read old documents.' },
                  ],
                },
                {
                  q: 30,
                  text: 'How do the students feel about their own handwriting?',
                  options: [
                    { key: 'A', text: 'concerned they are unable to write quickly' },
                    { key: 'B', text: 'embarrassed by comments made about it' },
                    { key: 'C', text: 'regretful that they have lost the habit' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'part4',
          label: 'Part 4',
          context: 'Lecture about research around the Chembe Bird Sanctuary',
          groups: [
            {
              id: 'c20-t4-p4-g1',
              from: 31,
              to: 40,
              kind: 'notes',
              title: 'Questions 31–40',
              instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
              html: `
                <div class="note-box">
                  <h3>Research in the area around the Chembe Bird Sanctuary</h3>
                  <h4>The importance of birds of prey to the local communities</h4>
                  <ul>
                    <li>They destroy [[31]] and other rodents.</li>
                    <li>They help to prevent farmers from being bitten by [[32]] .</li>
                    <li>They have been an important part of the local culture for many years.</li>
                    <li>They now support the economy by encouraging [[33]] in the area.</li>
                  </ul>
                  <h4>Falling numbers of birds of prey</h4>
                  <p>The birds may be accidentally killed</p>
                  <ul>
                    <li>by [[34]] when they are hunting or sleeping</li>
                    <li>by electrocution from contact with power lines, especially at times when there is a lot of [[35]]</li>
                    <li>Local farmers may illegally shoot them or [[36]] them.</li>
                  </ul>
                  <h4>Ways of protecting chickens from birds of prey</h4>
                  <ul>
                    <li>clearing away vegetation from the area (unhelpful)</li>
                    <li>providing a [[37]] for chickens (expensive)</li>
                    <li>frightening birds of prey by
                      <ul>
                        <li>keeping a [[38]]</li>
                        <li>making a [[39]] e.g. with metal objects</li>
                      </ul>
                    </li>
                    <li>a [[40]] of methods is usually most effective.</li>
                  </ul>
                </div>`,
            },
          ],
        },
      ],
    },
  },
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
