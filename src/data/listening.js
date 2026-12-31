// Listening test content — Cambridge IELTS 19 Academic (Tests 1–4)
// `[[n]]` renders a text answer box; `[[n:select]]` renders a letter selector.

import { assetUrl } from '../lib/assets.js';

const LETTERS_A_H = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const LETTERS_A_E = ['A', 'B', 'C', 'D', 'E'];

export const LISTENING = {
  1: {
    parts: [
      {
        id: 'part1',
        label: 'Part 1',
        context: 'Conversation between two speakers in a social situation',
        groups: [
          {
            id: 't1l-p1-g1',
            from: 1,
            to: 10,
            kind: 'notes',
            title: 'Questions 1–10',
            instructions: ['Complete the notes below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
            html: `
              <div class="note-box">
                <h3>Hinchingbrooke Country Park</h3>
                <h4>The park</h4>
                <p>Area: [[1]] hectares</p>
                <p>Habitats: wetland, grassland and woodland</p>
                <p>Wetland: lakes, ponds and a [[2]]</p>
                <p>Wildlife includes birds, insects and animals</p>
                <h4>Subjects studied in educational visits include</h4>
                <p>Science: Children look at [[3]] about plants, etc.</p>
                <p>Geography: includes learning to use a [[4]] and compass</p>
                <p>History: changes in land use</p>
                <p>Leisure and tourism: mostly concentrates on the park’s [[5]]</p>
                <p>Music: Children make [[6]] with natural materials, and experiment with rhythm and speed.</p>
                <h4>Benefits of outdoor educational visits</h4>
                <p>They give children a feeling of [[7]] that they may not have elsewhere.</p>
                <p>Children learn new [[8]] and gain self-confidence.</p>
                <h4>Practical issues</h4>
                <p>Cost per child: £ [[9]]</p>
                <p>Adults, such as [[10]], free</p>
              </div>`,
          },
        ],
      },
      {
        id: 'part2',
        label: 'Part 2',
        context: 'Monologue in a social situation',
        groups: [
          {
            id: 't1l-p2-g1',
            from: 11,
            to: 15,
            kind: 'single',
            title: 'Questions 11–15',
            instructions: ['Choose the correct letter, A, B or C.'],
            blockTitle: 'Stanthorpe Twinning Association',
            items: [
              {
                q: 11,
                text: 'During the visit to Malatte, in France, members especially enjoyed',
                options: [
                  { key: 'A', text: 'going to a theme park.' },
                  { key: 'B', text: 'experiencing a river trip.' },
                  { key: 'C', text: 'visiting a cheese factory.' },
                ],
              },
              {
                q: 12,
                text: 'What will happen in Stanthorpe to mark the 25th anniversary of the Twinning Association?',
                options: [
                  { key: 'A', text: 'A tree will be planted.' },
                  { key: 'B', text: 'A garden seat will be bought.' },
                  { key: 'C', text: 'A footbridge will be built.' },
                ],
              },
              {
                q: 13,
                text: 'Which event raised most funds this year?',
                options: [
                  { key: 'A', text: 'the film show' },
                  { key: 'B', text: 'the pancake evening' },
                  { key: 'C', text: 'the cookery demonstration' },
                ],
              },
              {
                q: 14,
                text: 'For the first evening with the French visitors host families are advised to',
                options: [
                  { key: 'A', text: 'take them for a walk round the town.' },
                  { key: 'B', text: 'go to a local restaurant.' },
                  { key: 'C', text: 'have a meal at home.' },
                ],
              },
              {
                q: 15,
                text: 'On Saturday evening there will be the chance to',
                options: [
                  { key: 'A', text: 'listen to a concert.' },
                  { key: 'B', text: 'watch a match.' },
                  { key: 'C', text: 'take part in a competition.' },
                ],
              },
            ],
          },
          {
            id: 't1l-p2-g2',
            from: 16,
            to: 20,
            kind: 'matching',
            title: 'Questions 16–20',
            instructions: ['Label the map below.', 'Write the correct letter, A–H, next to Questions 16–20.'],
            image: assetUrl('/images/listening-t1-map.png'),
            imageAlt: 'Map of Farley House with lettered locations A to H',
            hideBox: true,
            box: {
              title: 'Map letters',
              options: LETTERS_A_H.map((key) => ({ key, text: '' })),
            },
            items: [
              { q: 16, text: 'Farm shop' },
              { q: 17, text: 'Disabled entry' },
              { q: 18, text: 'Adventure playground' },
              { q: 19, text: 'Kitchen gardens' },
              { q: 20, text: 'The Temple of the Four Winds' },
            ],
          },
        ],
      },
      {
        id: 'part3',
        label: 'Part 3',
        context: 'Discussion between two students and their tutor',
        groups: [
          {
            id: 't1l-p3-g1',
            from: 21,
            to: 22,
            kind: 'multi',
            title: 'Questions 21 and 22',
            instructions: ['Choose TWO letters, A–E.', 'Which TWO things did Colin find most satisfying about his bread reuse project?'],
            prompt: 'Which TWO things did Colin find most satisfying about his bread reuse project?',
            options: [
              { key: 'A', text: 'receiving support from local restaurants' },
              { key: 'B', text: 'finding a good way to prevent waste' },
              { key: 'C', text: 'overcoming problems in a basic process' },
              { key: 'D', text: 'experimenting with designs and colours' },
              { key: 'E', text: 'learning how to apply 3-D printing' },
            ],
          },
          {
            id: 't1l-p3-g2',
            from: 23,
            to: 24,
            kind: 'multi',
            title: 'Questions 23 and 24',
            instructions: ['Choose TWO letters, A–E.'],
            prompt: 'Which TWO ways do the students agree that touch-sensitive sensors for food labels could be developed in future?',
            options: [
              { key: 'A', text: 'for use on medical products' },
              { key: 'B', text: 'to show that food is no longer fit to eat' },
              { key: 'C', text: 'for use with drinks as well as foods' },
              { key: 'D', text: 'to provide applications for blind people' },
              { key: 'E', text: 'to indicate the weight of certain foods' },
            ],
          },
          {
            id: 't1l-p3-g3',
            from: 25,
            to: 30,
            kind: 'matching',
            title: 'Questions 25–30',
            instructions: [
              'What is the students’ opinion about each of the following food trends?',
              'Choose SIX answers from the box and write the correct letter, A–H, next to Questions 25–30.',
            ],
            box: {
              title: 'Opinions',
              options: [
                { key: 'A', text: 'This is only relevant to young people.' },
                { key: 'B', text: 'This may have disappointing results.' },
                { key: 'C', text: 'This already seems to be widespread.' },
                { key: 'D', text: 'Retailers should do more to encourage this.' },
                { key: 'E', text: 'More financial support is needed for this.' },
                { key: 'F', text: 'Most people know little about this.' },
                { key: 'G', text: 'There should be stricter regulations about this.' },
                { key: 'H', text: 'This could be dangerous.' },
              ],
            },
            items: [
              { q: 25, text: 'Use of local products' },
              { q: 26, text: 'Reduction in unnecessary packaging' },
              { q: 27, text: 'Gluten-free and lactose-free food' },
              { q: 28, text: 'Use of branded products related to celebrity chefs' },
              { q: 29, text: 'Development of ‘ghost kitchens’ for takeaway food' },
              { q: 30, text: 'Use of mushrooms for common health concerns' },
            ],
          },
        ],
      },
      {
        id: 'part4',
        label: 'Part 4',
        context: 'Monologue on an academic subject',
        groups: [
          {
            id: 't1l-p4-g1',
            from: 31,
            to: 40,
            kind: 'notes',
            title: 'Questions 31–40',
            instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
            html: `
              <div class="note-box">
                <h3>Céide Fields</h3>
                <ul>
                  <li>an important Neolithic archaeological site in the northwest of Ireland</li>
                </ul>
                <h4>Discovery</h4>
                <ul>
                  <li>In the 1930s, a local teacher realised that stones beneath the bog surface were once [[31]].</li>
                  <li>His [[32]] became an archaeologist and undertook an investigation of the site:
                    <ul>
                      <li>a traditional method used by local people to dig for [[33]] was used to identify where stones were located</li>
                      <li>carbon dating later proved the site was Neolithic.</li>
                    </ul>
                  </li>
                  <li>Items are well preserved in the bog because of a lack of [[34]].</li>
                </ul>
                <h4>Neolithic farmers</h4>
                <ul>
                  <li>Houses were [[35]] in shape and had a hole in the roof.</li>
                  <li>Neolithic innovations include:
                    <ul>
                      <li>cooking indoors</li>
                      <li>pots used for storage and to make [[36]].</li>
                    </ul>
                  </li>
                  <li>Each field at Céide was large enough to support a big [[37]].</li>
                  <li>The fields were probably used to restrict the grazing of animals – no evidence of structures to house them during [[38]].</li>
                </ul>
                <h4>Reasons for the decline in farming</h4>
                <ul>
                  <li>a decline in [[39]] quality</li>
                  <li>an increase in [[40]]</li>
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
        context: 'Conversation between two speakers in a social situation',
        groups: [
          {
            id: 't2l-p1-g1',
            from: 1,
            to: 6,
            kind: 'notes',
            title: 'Questions 1–6',
            instructions: ['Complete the form below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
            html: `
              <div class="note-box form-box">
                <h3>Guitar Group</h3>
                <div class="form-row"><span>Coordinator:</span><span>Gary [[1]]</span></div>
                <div class="form-row"><span>Level:</span><span>[[2]]</span></div>
                <div class="form-row"><span>Place:</span><span>the [[3]]</span></div>
                <div class="form-row"><span></span><span>[[4]] Street</span></div>
                <div class="form-row"><span></span><span>First floor, Room T347</span></div>
                <div class="form-row"><span>Time:</span><span>Thursday morning at [[5]]</span></div>
                <div class="form-row"><span>Recommended website:</span><span>‘The perfect [[6]]’</span></div>
              </div>`,
          },
          {
            id: 't2l-p1-g2',
            from: 7,
            to: 10,
            kind: 'table',
            title: 'Questions 7–10',
            instructions: ['Complete the table below.', 'Write ONE WORD ONLY for each answer.'],
            html: `
              <div class="table-wrap">
                <table class="exam-table">
                  <caption>A typical 45-minute guitar lesson</caption>
                  <thead><tr><th>Time</th><th>Activity</th><th>Notes</th></tr></thead>
                  <tbody>
                    <tr><td>5 minutes</td><td>tuning guitars</td><td>using an app or by [[7]]</td></tr>
                    <tr><td>10 minutes</td><td>strumming chords using our thumbs</td><td>keeping time while the teacher is [[8]]</td></tr>
                    <tr><td>15 minutes</td><td>playing songs</td><td>often listening to a [[9]] of a song</td></tr>
                    <tr><td>10 minutes</td><td>playing single notes and simple tunes</td><td>playing together, then [[10]]</td></tr>
                    <tr><td>5 minutes</td><td>noting things to practise at home</td><td></td></tr>
                  </tbody>
                </table>
              </div>`,
          },
        ],
      },
      {
        id: 'part2',
        label: 'Part 2',
        context: 'Monologue in a social situation',
        groups: [
          {
            id: 't2l-p2-g1',
            from: 11,
            to: 16,
            kind: 'single',
            title: 'Questions 11–16',
            instructions: ['Choose the correct letter, A, B or C.'],
            blockTitle: 'Working as a lifeboat volunteer',
            items: [
              {
                q: 11,
                text: 'What made David leave London and move to Northsea?',
                options: [
                  { key: 'A', text: 'He was eager to develop a hobby.' },
                  { key: 'B', text: 'He wanted to work shorter hours.' },
                  { key: 'C', text: 'He found his job in website design unsatisfying.' },
                ],
              },
              {
                q: 12,
                text: 'The Lifeboat Institution in Northsea was built with money provided by',
                options: [
                  { key: 'A', text: 'a local organisation.' },
                  { key: 'B', text: 'a local resident.' },
                  { key: 'C', text: 'the local council.' },
                ],
              },
              {
                q: 13,
                text: 'In his health assessment, the doctor was concerned about the fact that David',
                options: [
                  { key: 'A', text: 'might be colour blind.' },
                  { key: 'B', text: 'was rather short-sighted.' },
                  { key: 'C', text: 'had undergone eye surgery.' },
                ],
              },
              {
                q: 14,
                text: 'After arriving at the lifeboat station, they aim to launch the boat within',
                options: [
                  { key: 'A', text: 'five minutes.' },
                  { key: 'B', text: 'six to eight minutes.' },
                  { key: 'C', text: 'eight and a half minutes.' },
                ],
              },
              {
                q: 15,
                text: 'As a ‘helmsman’, David has the responsibility of deciding',
                options: [
                  { key: 'A', text: 'who will be the members of his crew.' },
                  { key: 'B', text: 'what equipment it will be necessary to take.' },
                  { key: 'C', text: 'if the lifeboat should be launched.' },
                ],
              },
              {
                q: 16,
                text: 'As well as going out on the lifeboat, David',
                options: [
                  { key: 'A', text: 'gives talks on safety at sea.' },
                  { key: 'B', text: 'helps with fundraising.' },
                  { key: 'C', text: 'recruits new volunteers.' },
                ],
              },
            ],
          },
          {
            id: 't2l-p2-g2',
            from: 17,
            to: 18,
            kind: 'multi',
            title: 'Questions 17 and 18',
            instructions: ['Choose TWO letters, A–E.'],
            prompt: 'Which TWO things does David say about the lifeboat volunteer training?',
            options: [
              { key: 'A', text: 'The residential course developed his leadership skills.' },
              { key: 'B', text: 'The training in use of ropes and knots was quite brief.' },
              { key: 'C', text: 'The training exercises have built up his mental strength.' },
              { key: 'D', text: 'The casualty care activities were particularly challenging for him.' },
              { key: 'E', text: 'The wave tank activities provided practice in survival techniques.' },
            ],
          },
          {
            id: 't2l-p2-g3',
            from: 19,
            to: 20,
            kind: 'multi',
            title: 'Questions 19 and 20',
            instructions: ['Choose TWO letters, A–E.'],
            prompt: 'Which TWO things does David find most motivating about the work he does?',
            options: [
              { key: 'A', text: 'working as part of a team' },
              { key: 'B', text: 'experiences when working in winter' },
              { key: 'C', text: 'being thanked by those he has helped' },
              { key: 'D', text: 'the fact that it keeps him fit' },
              { key: 'E', text: 'the chance to develop new equipment' },
            ],
          },
        ],
      },
      {
        id: 'part3',
        label: 'Part 3',
        context: 'Discussion between two students',
        groups: [
          {
            id: 't2l-p3-g1',
            from: 21,
            to: 24,
            kind: 'single',
            title: 'Questions 21–24',
            instructions: ['Choose the correct letter, A, B or C.'],
            items: [
              {
                q: 21,
                text: 'At first, Don thought the topic of recycling footwear might be too',
                options: [
                  { key: 'A', text: 'limited in scope.' },
                  { key: 'B', text: 'hard to research.' },
                  { key: 'C', text: 'boring for listeners.' },
                ],
              },
              {
                q: 22,
                text: 'When discussing trainers, Bella and Don disagree about',
                options: [
                  { key: 'A', text: 'how popular they are among young people.' },
                  { key: 'B', text: 'how suitable they are for school.' },
                  { key: 'C', text: 'how quickly they wear out.' },
                ],
              },
              {
                q: 23,
                text: 'Bella says that she sometimes recycles shoes because',
                options: [
                  { key: 'A', text: 'they no longer fit.' },
                  { key: 'B', text: 'she no longer likes them.' },
                  { key: 'C', text: 'they are no longer in fashion.' },
                ],
              },
              {
                q: 24,
                text: 'What did the article say that confused Don?',
                options: [
                  { key: 'A', text: 'Public consumption of footwear has risen.' },
                  { key: 'B', text: 'Less footwear is recycled now than in the past.' },
                  { key: 'C', text: 'People dispose of more footwear than they used to.' },
                ],
              },
            ],
          },
          {
            id: 't2l-p3-g2',
            from: 25,
            to: 28,
            kind: 'matching',
            title: 'Questions 25–28',
            instructions: [
              'What reasons did the recycling manager give for rejecting footwear, according to the students?',
              'Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 25–28.',
            ],
            box: {
              title: 'Reasons',
              options: [
                { key: 'A', text: 'one shoe was missing' },
                { key: 'B', text: 'the colour of one shoe had faded' },
                { key: 'C', text: 'one shoe had a hole in it' },
                { key: 'D', text: 'the shoes were brand new' },
                { key: 'E', text: 'the shoes were too dirty' },
                { key: 'F', text: 'the stitching on the shoes was broken' },
              ],
            },
            items: [
              { q: 25, text: 'the high-heeled shoes' },
              { q: 26, text: 'the ankle boots' },
              { q: 27, text: 'the baby shoes' },
              { q: 28, text: 'the trainers' },
            ],
          },
          {
            id: 't2l-p3-g3',
            from: 29,
            to: 30,
            kind: 'single',
            title: 'Questions 29 and 30',
            instructions: ['Choose the correct letter, A, B or C.'],
            items: [
              {
                q: 29,
                text: 'Why did the project to make ‘new’ shoes out of old shoes fail?',
                options: [
                  { key: 'A', text: 'People believed the ‘new’ pairs of shoes were unhygienic.' },
                  { key: 'B', text: 'There were not enough good parts to use in the old shoes.' },
                  { key: 'C', text: 'The shoes in the ‘new’ pairs were not completely alike.' },
                ],
              },
              {
                q: 30,
                text: 'Bella and Don agree that they can present their topic',
                options: [
                  { key: 'A', text: 'from a new angle.' },
                  { key: 'B', text: 'with relevant images.' },
                  { key: 'C', text: 'in a straightforward way.' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'part4',
        label: 'Part 4',
        context: 'Monologue on an academic subject',
        groups: [
          {
            id: 't2l-p4-g1',
            from: 31,
            to: 40,
            kind: 'notes',
            title: 'Questions 31–40',
            instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
            html: `
              <div class="note-box">
                <h3>Tardigrades</h3>
                <ul>
                  <li>more than 1,000 species, 0.05–1.2 millimetres long</li>
                  <li>also known as water ‘bears’ (due to how they [[31]]) and ‘moss piglets’</li>
                </ul>
                <h4>Physical appearance</h4>
                <ul>
                  <li>a [[32]] round body and four pairs of legs</li>
                  <li>claws or [[33]] for gripping</li>
                  <li>absence of respiratory organs</li>
                  <li>body filled with a liquid that carries both [[34]] and blood</li>
                  <li>mouth shaped like a [[35]] with teeth called stylets</li>
                </ul>
                <h4>Habitat</h4>
                <ul>
                  <li>often found at the bottom of a lake or on plants</li>
                  <li>very resilient and can exist in very low or high [[36]]</li>
                </ul>
                <h4>Cryptobiosis</h4>
                <ul>
                  <li>In dry conditions, they roll into a ball called a ‘tun’.</li>
                  <li>They stay alive with a much lower metabolism than usual.</li>
                  <li>A type of [[37]] ensures their DNA is not damaged.</li>
                  <li>Research is underway to find out how many days they can stay alive in [[38]].</li>
                </ul>
                <h4>Feeding</h4>
                <ul>
                  <li>consume liquids, e.g., those found in moss or [[39]]</li>
                  <li>may eat other tardigrades</li>
                </ul>
                <h4>Conservation status</h4>
                <ul>
                  <li>They are not considered to be [[40]].</li>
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
        context: 'Conversation between two speakers in a social situation',
        groups: [
          {
            id: 't3l-p1-g1',
            from: 1,
            to: 6,
            kind: 'notes',
            title: 'Questions 1–6',
            instructions: ['Complete the notes below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
            html: `
              <div class="note-box">
                <h3>Local food shops</h3>
                <h4>Where to go</h4>
                <ul>
                  <li>Kite Place – near the [[1]]</li>
                </ul>
                <h4>Fish market</h4>
                <ul>
                  <li>cross the [[2]] and turn right</li>
                  <li>best to go before [[3]] pm, earlier than closing time</li>
                </ul>
                <h4>Organic shop</h4>
                <ul>
                  <li>called ‘[[4]]’</li>
                  <li>below a restaurant in the large, grey building</li>
                  <li>look for the large [[5]] outside</li>
                </ul>
                <h4>Supermarket</h4>
                <ul>
                  <li>take a [[6]] minibus, number 289</li>
                </ul>
              </div>`,
          },
          {
            id: 't3l-p1-g2',
            from: 7,
            to: 10,
            kind: 'table',
            title: 'Questions 7–10',
            instructions: ['Complete the table below.', 'Write ONE WORD ONLY for each answer.'],
            html: `
              <div class="table-wrap">
                <table class="exam-table">
                  <caption>Shopping</caption>
                  <thead><tr><th></th><th>To buy</th><th>Other ideas</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Fish market</strong></td><td>a dozen prawns</td><td>a handful of [[7]] (type of seaweed)</td></tr>
                    <tr><td><strong>Organic shop</strong></td><td>beans and a [[8]] for dessert</td><td>spices and [[9]]</td></tr>
                    <tr><td><strong>Bakery</strong></td><td>a brown loaf</td><td>a [[10]] tart</td></tr>
                  </tbody>
                </table>
              </div>`,
          },
        ],
      },
      {
        id: 'part2',
        label: 'Part 2',
        context: 'Monologue in a social situation',
        groups: [
          {
            id: 't3l-p2-g1',
            from: 11,
            to: 16,
            kind: 'matching',
            title: 'Questions 11–16',
            instructions: [
              'What information is given about each of the following festival workshops?',
              'Choose SIX answers from the box and write the correct letter, A–H, next to Questions 11–16.',
            ],
            box: {
              title: 'Information',
              options: [
                { key: 'A', text: 'involves painting and drawing' },
                { key: 'B', text: 'will be led by a prize-winning author' },
                { key: 'C', text: 'is aimed at children with a disability' },
                { key: 'D', text: 'involves a drama activity' },
                { key: 'E', text: 'focuses on new relationships' },
                { key: 'F', text: 'is aimed at a specific age group' },
                { key: 'G', text: 'explores an unhappy feeling' },
                { key: 'H', text: 'raises awareness of a particular culture' },
              ],
            },
            items: [
              { q: 11, text: 'Superheroes' },
              { q: 12, text: 'Just do it' },
              { q: 13, text: 'Count on me' },
              { q: 14, text: 'Speak up' },
              { q: 15, text: 'Jump for joy' },
              { q: 16, text: 'Sticks and stones' },
            ],
          },
          {
            id: 't3l-p2-g2',
            from: 17,
            to: 18,
            kind: 'multi',
            title: 'Questions 17 and 18',
            instructions: ['Choose TWO letters, A–E.'],
            prompt: 'Which TWO reasons does the speaker give for recommending Alive and Kicking?',
            options: [
              { key: 'A', text: 'It will appeal to both boys and girls.' },
              { key: 'B', text: 'The author is well known.' },
              { key: 'C', text: 'It has colourful illustrations.' },
              { key: 'D', text: 'It is funny.' },
              { key: 'E', text: 'It deals with an important topic.' },
            ],
          },
          {
            id: 't3l-p2-g3',
            from: 19,
            to: 20,
            kind: 'multi',
            title: 'Questions 19 and 20',
            instructions: ['Choose TWO letters, A–E.'],
            prompt: 'Which TWO pieces of advice does the speaker give to parents about reading?',
            options: [
              { key: 'A', text: 'Encourage children to write down new vocabulary.' },
              { key: 'B', text: 'Allow children to listen to audio books.' },
              { key: 'C', text: 'Get recommendations from librarians.' },
              { key: 'D', text: 'Give children a choice about what they read.' },
              { key: 'E', text: 'Only read aloud to children until they can read independently.' },
            ],
          },
        ],
      },
      {
        id: 'part3',
        label: 'Part 3',
        context: 'Discussion between two students and their tutor',
        groups: [
          {
            id: 't3l-p3-g1',
            from: 21,
            to: 25,
            kind: 'single',
            title: 'Questions 21–25',
            instructions: ['Choose the correct letter, A, B or C.'],
            blockTitle: 'Science experiment for Year 12 students',
            items: [
              {
                q: 21,
                text: 'How does Clare feel about the students in her Year 12 science class?',
                options: [
                  { key: 'A', text: 'worried that they are not making progress' },
                  { key: 'B', text: 'challenged by their poor behaviour in class' },
                  { key: 'C', text: 'frustrated at their lack of interest in the subject' },
                ],
              },
              {
                q: 22,
                text: 'How does Jake react to Clare’s suggestion about an experiment based on children’s diet?',
                options: [
                  { key: 'A', text: 'He is concerned that the results might not be meaningful.' },
                  { key: 'B', text: 'He feels some of the data might be difficult to obtain.' },
                  { key: 'C', text: 'He suspects that the conclusions might be upsetting.' },
                ],
              },
              {
                q: 23,
                text: 'What problem do they agree may be involved in an experiment involving animals?',
                options: [
                  { key: 'A', text: 'Any results may not apply to humans.' },
                  { key: 'B', text: 'It may be complicated to get permission.' },
                  { key: 'C', text: 'Students may not be happy about animal experiments.' },
                ],
              },
              {
                q: 24,
                text: 'What question do they decide the experiment should address?',
                options: [
                  { key: 'A', text: 'Are mice capable of controlling their food intake?' },
                  { key: 'B', text: 'Does an increase in sugar lead to health problems?' },
                  { key: 'C', text: 'How much do supplements of different kinds affect health?' },
                ],
              },
              {
                q: 25,
                text: 'Clare might also consider doing another experiment involving',
                options: [
                  { key: 'A', text: 'other types of food supplement.' },
                  { key: 'B', text: 'different genetic strains of mice.' },
                  { key: 'C', text: 'varying amounts of exercise.' },
                ],
              },
            ],
          },
          {
            id: 't3l-p3-g2',
            from: 26,
            to: 30,
            kind: 'matching',
            flow: true,
            title: 'Questions 26–30',
            instructions: [
              'Complete the flowchart below.',
              'Choose FIVE answers from the box and write the correct letter, A–H, next to Questions 26–30.',
            ],
            box: {
              title: 'Answers',
              options: [
                { key: 'A', text: 'size' },
                { key: 'B', text: 'escape' },
                { key: 'C', text: 'age' },
                { key: 'D', text: 'water' },
                { key: 'E', text: 'cereal' },
                { key: 'F', text: 'calculations' },
                { key: 'G', text: 'changes' },
                { key: 'H', text: 'colour' },
              ],
            },
            html: `
              <div class="flowchart">
                <div class="flow-step">Choose mice which are all the same [[26:select]].</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step">Divide the mice into two groups, each with a different [[27:select]].</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step">Put each group in a separate cage.<br>Feed group A commercial mouse food.<br>Feed group B the same, but also sugar contained in [[28:select]].</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step">Take measurements using an electronic scale.<br>Place them in a weighing chamber to prevent [[29:select]].</div>
                <div class="flow-arrow">↓</div>
                <div class="flow-step">Do all necessary [[30:select]].</div>
              </div>`,
          },
        ],
      },
      {
        id: 'part4',
        label: 'Part 4',
        context: 'Monologue on an academic subject',
        groups: [
          {
            id: 't3l-p4-g1',
            from: 31,
            to: 40,
            kind: 'notes',
            title: 'Questions 31–40',
            instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
            html: `
              <div class="note-box">
                <h3>Microplastics</h3>
                <h4>Where microplastics come from</h4>
                <ul>
                  <li>fibres from some [[31]] during washing</li>
                  <li>the breakdown of large pieces of plastic</li>
                  <li>waste from industry</li>
                  <li>the action of vehicle tyres on roads</li>
                </ul>
                <h4>Effects of microplastics</h4>
                <ul>
                  <li>They cause injuries to the [[32]] of wildlife and affect their digestive systems.</li>
                  <li>They enter the food chain, e.g., in bottled and tap water, [[33]] and seafood.</li>
                  <li>They may not affect human health, but they are already banned in skin cleaning products and [[34]] in some countries.</li>
                  <li>Microplastics enter the soil through the air, rain and [[35]].</li>
                </ul>
                <h4>Microplastics in the soil – a study by Anglia Ruskin University</h4>
                <ul>
                  <li>Earthworms are important because they add [[36]] to the soil.</li>
                  <li>The study aimed to find whether microplastics in earthworms affect the [[37]] of plants.</li>
                  <li>The study found that microplastics caused:
                    <ul>
                      <li>[[38]] loss in earthworms</li>
                      <li>fewer seeds to germinate</li>
                      <li>a rise in the level of [[39]] in the soil.</li>
                    </ul>
                  </li>
                </ul>
                <p class="note-lead">The study concluded:</p>
                <ul>
                  <li>soil should be seen as an important natural process.</li>
                  <li>changes to soil damage both ecosystems and [[40]].</li>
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
        context: 'Conversation between two speakers in a social situation',
        groups: [
          {
            id: 't4l-p1-g1',
            from: 1,
            to: 6,
            kind: 'notes',
            title: 'Questions 1–6',
            instructions: ['Complete the notes below.', 'Write ONE WORD AND/OR A NUMBER for each answer.'],
            html: `
              <div class="note-box">
                <h3>First day at work</h3>
                <ul>
                  <li>Name of supervisor: [[1]]</li>
                  <li>Where to leave coat and bag: use [[2]] in staffroom</li>
                  <li>See Tiffany in HR:
                    <ul>
                      <li>to give [[3]] number</li>
                      <li>to collect [[4]]</li>
                    </ul>
                  </li>
                  <li>Location of HR office: on [[5]] floor</li>
                  <li>Supervisor’s mobile number: [[6]]</li>
                </ul>
              </div>`,
          },
          {
            id: 't4l-p1-g2',
            from: 7,
            to: 10,
            kind: 'table',
            title: 'Questions 7–10',
            instructions: ['Complete the table below.', 'Write ONE WORD ONLY for each answer.'],
            html: `
              <div class="table-wrap">
                <table class="exam-table">
                  <caption>Responsibilities</caption>
                  <thead><tr><th></th><th>Task 1</th><th>Task 2</th><th>Notes</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Bakery section</strong></td><td>Check sell-by dates</td><td>Change price labels</td><td>Use [[7]] labels</td></tr>
                    <tr><td><strong>Sushi takeaway counter</strong></td><td>Re-stock with [[8]] boxes if needed</td><td>Wipe preparation area and clean the sink</td><td>Do not clean any knives</td></tr>
                    <tr><td><strong>Meat and fish counters</strong></td><td>Clean the serving area, including the weighing scales</td><td>Collect [[9]] for the fish from the cold-room</td><td>Must wear special [[10]]</td></tr>
                  </tbody>
                </table>
              </div>`,
          },
        ],
      },
      {
        id: 'part2',
        label: 'Part 2',
        context: 'Monologue in a social situation',
        groups: [
          {
            id: 't4l-p2-g1',
            from: 11,
            to: 12,
            kind: 'multi',
            title: 'Questions 11 and 12',
            instructions: ['Choose TWO letters, A–E.'],
            prompt: 'Which TWO problems with some training programmes for new runners does Liz mention?',
            options: [
              { key: 'A', text: 'There is a risk of serious injury.' },
              { key: 'B', text: 'They are unsuitable for certain age groups.' },
              { key: 'C', text: 'They are unsuitable for people with health issues.' },
              { key: 'D', text: 'It is difficult to stay motivated.' },
              { key: 'E', text: 'There is a lack of individual support.' },
            ],
          },
          {
            id: 't4l-p2-g2',
            from: 13,
            to: 14,
            kind: 'multi',
            title: 'Questions 13 and 14',
            instructions: ['Choose TWO letters, A–E.'],
            prompt: 'Which TWO tips does Liz recommend for new runners?',
            options: [
              { key: 'A', text: 'doing two runs a week' },
              { key: 'B', text: 'running in the evening' },
              { key: 'C', text: 'going on runs with a friend' },
              { key: 'D', text: 'listening to music during runs' },
              { key: 'E', text: 'running very slowly' },
            ],
          },
          {
            id: 't4l-p2-g3',
            from: 15,
            to: 18,
            kind: 'matching',
            title: 'Questions 15–18',
            instructions: [
              'What reason prevented each of the following members of the Compton Park Runners Club from joining until recently?',
              'Write the correct letter, A, B or C next to Questions 15–18.',
            ],
            box: {
              title: 'Reasons',
              options: [
                { key: 'A', text: 'a lack of confidence' },
                { key: 'B', text: 'a dislike of running' },
                { key: 'C', text: 'a lack of time' },
              ],
            },
            items: [
              { q: 15, text: 'Ceri' },
              { q: 16, text: 'James' },
              { q: 17, text: 'Leo' },
              { q: 18, text: 'Mark' },
            ],
          },
          {
            id: 't4l-p2-g4',
            from: 19,
            to: 20,
            kind: 'single',
            title: 'Questions 19 and 20',
            instructions: ['Choose the correct letter, A, B or C.'],
            items: [
              {
                q: 19,
                text: 'What does Liz say about running her first marathon?',
                options: [
                  { key: 'A', text: 'It had always been her ambition.' },
                  { key: 'B', text: 'Her husband persuaded her to do it.' },
                  { key: 'C', text: 'She nearly gave up before the end.' },
                ],
              },
              {
                q: 20,
                text: 'Liz says new runners should sign up for a race',
                options: [
                  { key: 'A', text: 'every six months.' },
                  { key: 'B', text: 'within a few weeks of taking up running.' },
                  { key: 'C', text: 'after completing several practice runs.' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'part3',
        label: 'Part 3',
        context: 'Discussion between two students',
        groups: [
          {
            id: 't4l-p3-g1',
            from: 21,
            to: 25,
            kind: 'single',
            title: 'Questions 21–25',
            instructions: ['Choose the correct letter, A, B or C.'],
            items: [
              {
                q: 21,
                text: 'Kieran thinks the packing advice given by Jane’s grandfather is',
                options: [
                  { key: 'A', text: 'common sense.' },
                  { key: 'B', text: 'hard to follow.' },
                  { key: 'C', text: 'over-protective.' },
                ],
              },
              {
                q: 22,
                text: 'How does Jane feel about the books her grandfather has given her?',
                options: [
                  { key: 'A', text: 'They are not worth keeping.' },
                  { key: 'B', text: 'They should go to a collector.' },
                  { key: 'C', text: 'They have sentimental value for her.' },
                ],
              },
              {
                q: 23,
                text: 'Jane and Kieran agree that hardback books should be',
                options: [
                  { key: 'A', text: 'put out on display.' },
                  { key: 'B', text: 'given as gifts to visitors.' },
                  { key: 'C', text: 'more attractively designed.' },
                ],
              },
              {
                q: 24,
                text: 'While talking about taking a book from a shelf, Jane',
                options: [
                  { key: 'A', text: 'describes the mistakes other people make doing it.' },
                  { key: 'B', text: 'reflects on a significant childhood experience.' },
                  { key: 'C', text: 'explains why some books are easier to remove than others.' },
                ],
              },
              {
                q: 25,
                text: 'What do Jane and Kieran suggest about new books?',
                options: [
                  { key: 'A', text: 'Their parents liked buying them as presents.' },
                  { key: 'B', text: 'They would like to buy more of them.' },
                  { key: 'C', text: 'Not everyone can afford them.' },
                ],
              },
            ],
          },
          {
            id: 't4l-p3-g2',
            from: 26,
            to: 30,
            kind: 'matching',
            title: 'Questions 26–30',
            instructions: [
              'Where does Jane’s grandfather keep each of the following types of books in his shop?',
              'Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.',
            ],
            box: {
              title: 'Location of books',
              options: [
                { key: 'A', text: 'near the entrance' },
                { key: 'B', text: 'in the attic' },
                { key: 'C', text: 'at the back of the shop' },
                { key: 'D', text: 'on a high shelf' },
                { key: 'E', text: 'near the stairs' },
                { key: 'F', text: 'in a specially designed space' },
                { key: 'G', text: 'within the café' },
              ],
            },
            items: [
              { q: 26, text: 'rare books' },
              { q: 27, text: 'children’s books' },
              { q: 28, text: 'unwanted books' },
              { q: 29, text: 'requested books' },
              { q: 30, text: 'coursebooks' },
            ],
          },
        ],
      },
      {
        id: 'part4',
        label: 'Part 4',
        context: 'Monologue on an academic subject',
        groups: [
          {
            id: 't4l-p4-g1',
            from: 31,
            to: 40,
            kind: 'notes',
            title: 'Questions 31–40',
            instructions: ['Complete the notes below.', 'Write ONE WORD ONLY for each answer.'],
            html: `
              <div class="note-box">
                <h3>Tree planting</h3>
                <h4>Reforestation projects should:</h4>
                <ul>
                  <li>include a range of tree species</li>
                  <li>not include invasive species because of possible [[31]] with native species</li>
                  <li>aim to capture carbon, protect the environment and provide sustainable sources of [[32]] for local people</li>
                  <li>use tree seeds with a high genetic diversity to increase resistance to [[33]] and climate change</li>
                  <li>plant trees on previously forested land which is in a bad condition, not select land which is being used for [[34]]</li>
                </ul>
                <h4>Large-scale reforestation projects</h4>
                <ul>
                  <li>Base planning decisions on information from accurate [[35]].</li>
                  <li>Drones are useful for identifying areas in Brazil which are endangered by keeping [[36]] and illegal logging.</li>
                </ul>
                <h4>Lampang Province, Northern Thailand</h4>
                <ul>
                  <li>A forest was restored in an area damaged by mining.</li>
                  <li>A variety of native fig trees were planted, which are important for
                    <ul>
                      <li>supporting many wildlife species</li>
                      <li>increasing the [[37]] of recovery by attracting animals and birds, e.g., [[38]] were soon attracted to the area.</li>
                    </ul>
                  </li>
                </ul>
                <h4>Involving local communities</h4>
                <ul>
                  <li>Destruction of mangrove forests in Madagascar made it difficult for people to make a living from [[39]].</li>
                  <li>The mangrove reforestation project:
                    <ul>
                      <li>provided employment for local people</li>
                      <li>restored a healthy ecosystem</li>
                      <li>protects against the higher risk of [[40]].</li>
                    </ul>
                  </li>
                </ul>
              </div>`,
          },
        ],
      },
    ],
  },
};

// Actual recording lengths (seconds) measured from the supplied MP3 files.
export const LISTENING_DURATIONS = {
  1: [472.633469, 437.211429, 420.231837, 414.772245],
  2: [481.880816, 384.130612, 410.77551, 426.945306],
  3: [396.173061, 371.800816, 422.138776, 410.409796],
  4: [405.133061, 389.093878, 429.374694, 518.896327],
};
