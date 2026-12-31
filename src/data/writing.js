// Writing tasks and the official sample answers with examiner comments
// from Cambridge IELTS 19 Academic (Sample Writing answers, pp. 128–138).

import { assetUrl } from '../lib/assets.js';

export const WRITING = {
  1: {
    tasks: [
      {
        id: 1,
        label: 'Task 1',
        recommendedMinutes: 20,
        minWords: 150,
        prompt:
          'The graph below gives information on the numbers of participants for different activities at one social centre in Melbourne, Australia for the period 2000 to 2020.',
        instructions: ['Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', 'Write at least 150 words.'],
        image: assetUrl('/images/writing-t1.png'),
        imageAlt: 'Line graph showing the number of participants in five activities at a Melbourne social centre between 2000 and 2020.',
        chartSummary: 'Line graph • 5 activities • 2000–2020 • participants (0–70)',
        sample: {
          band: 6.5,
          text: `The line graph highlights data about how many people participated in five various activities at one social club in Melbourne, Australia for the first two decades of the XXI century.

Overall, over the years more participants got involved in activities on table tennis and musical performances, while amateur dramatics lost its interest for public. Being flactuated, two types of activities, which are film club and martial arts, levelled off. Another striking point is that over a twenty-year period between 2000 and 2020, the film club kept its position as the most popular activity.

Looking at the details of table tennis, in 2000, there were about 15 participants in club for it. In the next 10 years, it attracted 5 more members, before dramatic surge from 20 to below 60 participants. In 2005, the activity on musical performances introduced and over the following 15 years, it saw a steady increase on the number of participants by about 20 in the last year.

Regarding next two activities, film club and martial arts, they saw fluctuations, but without any changes in the overall position. Film club started the process with about 60 members and finished it just below 70, while the participants of martial arts kept their numbers at around 35.

The number of participants of amateur dramatics was about 25 and it saw a steady decrease then by 10.`,
          comment: `This good response begins with an introduction, then in the second paragraph summarises the main trends. The next few paragraphs contain the data and cover each of the participant groups. The information is organised logically and a range of linking devices are used [Overall | Another striking point | In the next 10 years]. There is also some flexible reference and substitution [while | which | it | their] with a few inaccuracies.

Vocabulary is generally good [got involved in | levelled off | dramatic surge], but there are some errors [flactuated / fluctuated | amateurs on draturgy / amateur dramatics]. This response has a variety of grammatical structures and the past simple tense is well controlled. There are sentences with multiple clauses, including superlatives [most popular], but also some errors in verb forms [introduced / was introduced], some missing articles [public / the public | dramatic surge / a dramatic surge | next two / the next two], some errors with prepositions [in club for it / in the club | by about 20 / to about 20] and inconsistent capitalisation. The candidate should demonstrate a greater level of accuracy with grammatical structures.`,
        },
      },
      {
        id: 2,
        label: 'Task 2',
        recommendedMinutes: 40,
        minWords: 250,
        prompt:
          'Some people think that competition at work, at school and in daily life is a good thing. Others believe that we should try to cooperate more, rather than competing against each other.\n\nDiscuss both these views and give your own opinion.',
        instructions: ['Give reasons for your answer and include any relevant examples from your own knowledge or experience.', 'Write at least 250 words.'],
        sample: {
          band: 6.0,
          text: `In my opinion competition at work, at school and in daily life can both be a good thing and a bad thing. Why? because I think too much of anything can be destructive. Yes, it's a very good thing to be competitive but don't overdo it! Having no competition in your life at all can be very depressing, because you have no motivation, no goals you want to achieve, everytime you wake up in the morning. I don't believe that there is such thing as "co-operating" too much, when you work with someone you should work together as a team and co-operate, but also do things for yourself, like something career-wise. You should think of your future in your work. That goes the same if you are still in school, take my school life for example. If I am very good at one subject in particular, lots of other students may come up to me and ask for pointers. I would be very glad to help them. If there is any homework, school mates may come over to do it together. this is also fine and very good for building relationship. But sometimes there are people who think you are so nice and ask you to do their work for them. This is where you should draw the line, yes you are friends and you should help each other, but that doesn't mean that you have to do their homework or give them answers when there is a test. Remember life is a competition, be a winner.`,
          comment: `This response covers the task and is engaging to read. The candidate starts by saying competition can be good and bad, too much can be [destructive] and too little can be [depressing] as you would have [no motivation, no goals]. No specific examples are given, and they would improve the response. The rest of the response addresses 'cooperation' but is mostly about how people can cooperate rather than comparing 'cooperation' with 'competition' in line with the question. The conclusion [... be a winner] slightly contradicts the earlier point [I don't believe that there is such a thing as "co-operating" too much].

Unfortunately, there is no paragraphing to group ideas together or indicate main topics. This affects the rating for coherence and cohesion.

There is some higher-level vocabulary [destructive | motivation | career-wise] with some idiomatic use [draw the line] which makes vocabulary the strongest area in this response. A wider range would be needed for a higher score. There is a range of grammatical structures, including comparative forms and conditional [if] structures.

Although they do address the task and present relevant ideas, to achieve a higher score, the candidate should organise the response into paragraphs and discuss both views. They could also demonstrate a greater level of accuracy with vocabulary and grammatical structures.`,
        },
      },
    ],
  },
  2: {
    tasks: [
      {
        id: 1,
        label: 'Task 1',
        recommendedMinutes: 20,
        minWords: 150,
        prompt: 'The plans below show a harbour in 2000 and how it looks today.',
        instructions: ['Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', 'Write at least 150 words.'],
        image: assetUrl('/images/writing-t2.png'),
        imageAlt: 'Two plans comparing Porth Harbour in 2000 and today.',
        chartSummary: 'Two maps • Porth Harbour in 2000 and today',
        sample: {
          band: 6.5,
          text: `The maps give the information about the improvement of the Porth Harbour from 2000 to today. The first impression is that the Harbour today made use of more areas than in the past.

It can be seen that there are several areas that still stay the same today as in 2000. These include the Carpark and the Showers and Toilets which are located in the north west of the map. However, one more Showers and Toilets are built between the two Carpark today. Besides, the Porth Harbour today also has one more Passenger ferries which right next to the left of the existing one from 2000. Moreover, an area for Cafés and shops is added next to the Lifeboat one. Another significant difference is the relocation of the Marina (private yachts) and the fishing boats areas. Today, the Marina is moved down to the place of the old Fishing boats area to have more space and vice-versa, the Fishing boats area is relocated at the old Marina area. The last noticeable change in this Harbour is the Construction in the South East. The disused old Castle was destroyed and a new Hotel was built there today and another Hotel is also added in the Private beach area.

Overall, even that the harbour still keeps some areas unchanged, there are many reconstructions and improvements for the Porth Harbour today.`,
          comment: `Overall, this is a strong response. The candidate has covered the main features of the changes and has included an overview to summarise the changes, in the first and the last paragraph. The main details are accurate, apart from the addition of [another Hotel] in the private beach area.

The reader can follow the ideas as they are logically organised. This is due to the linking words [However | Besides | also | Another | Overall] and cohesive features [existing one | vice-versa], but there are some errors.

Vocabulary demonstrates some flexibility [first impression | relocated | noticeable change], but there is also some inaccuracy and repetition. The weakest area, though, is the use of grammatical structures. There is a mix of sentence forms, with some good complex use [made use of | can be seen that | These include... which are] but some errors, such as inaccurate use of the plural [one more Showers | boats areas] (because the candidate has copied the plural form from the question) and incorrect verb form [is moved down | has been moved down].

To achieve a higher score, the candidate should present an overview to summarise the main stages, for example: The changes to the harbour between 2000 and now focus on improvements that are targeted towards attracting visitors or tourists to the harbour, and include a new hotel, with private beach, more capacity for the passenger ferries and expanded facilities.`,
        },
      },
      {
        id: 2,
        label: 'Task 2',
        recommendedMinutes: 40,
        minWords: 250,
        prompt: 'The working week should be shorter and workers should have a longer weekend.\n\nDo you agree or disagree?',
        instructions: ['Give reasons for your answer and include any relevant examples from your own knowledge or experience.', 'Write at least 250 words.'],
        sample: {
          band: 6.0,
          text: `I personally disagree with the issue whether the working days should be one day less. By no means should we make the weekend three days long. There are two aspects that support my point of view.

First of all, now all over the world are facing an unprecedented economic recession caused by COVID-19. Many factories are forced to close and the shops shut down. The economic loss is substantial. Nevertheless, with the advent of vaccine, I perceive that now people can go back to their work. This would certainly be conducive to our economy. If we reduce one day from work, even just from a week, it would cause repercussions on our society in terms of the development of economy.

Secondly, I am used to do my leisure activities in Saturday and Sunday. If there is one day more, I would wonder what to do on that day, and that means I have to rearrange my weekend plans. I think it would be tiring. Most importantly, I come to admit that, to some degree, I am a workaholic. I cannot even image if I am separated from my favourite place - my office. It is the place where I retreat to when I feel anxious and want to get rid of everything. Working, indeed, gives me a sense of achievement and contentment. I, therefore, would oppose to the idea of cutting one working day.

Though some people may argue that they need one day more in the week to reduce their stress from work, it could be harmful to our economic growth in this harsh time. Also, I believe that many people are used to the current working system, which provides two days for break. The sudden change will make people confused. Unless the government enacts a comprehensive policy for this new system, I think the idea does not work, and it would surely bring chaos in our society.`,
          comment: `In this good response, the candidate presents their opinion at the start, then gives two main points about why the current working week should not change: economic development and the disruption to our existing pattern of a two-day weekend. In the final paragraph, they consider the other side of the argument and people who might like an additional day off. (However, a counter argument is not necessary for this type of question.)

Overall, ideas are presented in a clear order, and there is some good use of linking words and expressions [First of all | Nevertheless | Most importantly | Unless]. The response contains some good vocabulary with effective collocation [unprecedented economic recession | conducive to | sense of achievement], and there is a range of structures including conditionals [if], modals [would | may | could] and multi-clause sentences. There are some errors in prepositions and other structures [I am used to do / I am used to doing], but the impact is not disruptive.

To achieve a higher score, ideas could be more fully extended, for example, by giving more detail on how removing a working day could be negative for the economy or for workers.`,
        },
      },
    ],
  },
  3: {
    tasks: [
      {
        id: 1,
        label: 'Task 1',
        recommendedMinutes: 20,
        minWords: 150,
        prompt: 'The diagram below shows how a biofuel called ethanol is produced.',
        instructions: ['Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', 'Write at least 150 words.'],
        image: assetUrl('/images/writing-t3.png'),
        imageAlt: 'Circular process diagram showing how plants and trees are harvested and processed into ethanol, which is used as fuel and releases carbon dioxide.',
        chartSummary: 'Process diagram • biofuel (ethanol) production cycle',
        sample: {
          band: 6.5,
          text: `The given diagram illustrates the various stages in the process of producing ethanol, a kind of biofuel. Overall, there are about 9 main phrases in the ethanol production, starting with growing plants and tress, and finishing with supplying ethanol for transportation and gas emission.

At the first stage in the process of making ethanol, a large number of trees and plants are grown. Thanks to the source of energy from sunlight and carbon dioxide from humman and transportattin, plants and trees grow up and are harvested when they are mature enough. After being collected by machine, they are put into another machine where slice them into small pieces to form cellulose. This step is call pre-processing.

In the following stage, cellulose are taken to a factory where "processing" stage occurs. Subsequently, sugars are extracted from original cellulose before microbes are added to make ethanol. It is then used as a tupe of fuel for a lot of means of transportation such as cars, trucks, airplanes. Finally, a huge amount of carbon dioxide which is released into the air become energy for process of "photosynthesis" of plants and trees.`,
          comment: `This is a strong response. The first short paragraph is an introduction, then the second paragraph contains an overview of the process [starting with growing plants] and [finishing with supplying ethanol]. This is sufficient as an overview, but the candidate should also summarise the main stages. The rest of the response presents and highlights the process.

Ideas are logically organised and the response follows the order given in the diagram. There is good use of linking words to describe a process [At the first stage | After being | Subsequently] and other linking devices, including reference and substitution [they | then used].

The candidate uses vocabulary well with some flexibility [extracted | photosynthesis], but there are a handful of errors [phrases / phases | tress / trees | humman / human | transportattin / transportation | tupe / type]. These errors do not get in the way of the meaning.

Grammatical range is quite broad and there is a variety of complex structures and sentences with multiple clauses. There are a few errors [where slice them / which slices them].

To achieve a higher score, an overview which summarises the main stages should be presented, for example: This cycle for biofuel production involves three main stages: harvesting and preparing plant material for processing, producing ethanol by chemical processing, then using the fuel for transportation, before the cycle begins again.`,
        },
      },
      {
        id: 2,
        label: 'Task 2',
        recommendedMinutes: 40,
        minWords: 250,
        prompt: 'It is important for everyone, including young people, to save money for their future.\n\nTo what extent do you agree or disagree with this statement?',
        instructions: ['Give reasons for your answer and include any relevant examples from your own knowledge or experience.', 'Write at least 250 words.'],
        sample: {
          band: 7.0,
          text: `Saving money for the future is always a very good idea. First of all money is something that is needed in almost all areas in life. Whether you are young or old you need money to buy everyday things like food, clothing, living etc.

Young people are usually full of enthusiasm about life and their future. They are looking forward to their first job, to meeting new people or to getting to know as much of the world as they can. Many tend to live in the present rather than in the future so that they don't always plan ahead. When young people get older and settle down they realize that buying a house, starting a family or caring for your health takes up a considerable amount of money and everybody who began saving money in younger years is glad to have done so. However, saving money is not always possible when you are young. Sometimes unforeseen expenses cannot be avoided, life situations are suddenly changing or there is never even enough money available even for the most necessary things. So how could you save money for the future in this case? In general, you have to ask yourself what your priorities in life are. What are the things you cherish most? Is it more important for you to plan ahead or do you prefer to just enjoy the moment that you live in?

Everybody has to make own choices and to consider what is really essential for him or herself. In any age taking a moment to reflect on your life and looking back at the choices and things you have already done is always a good thing to do.

If you know yourself well and all about the things that really make you happy you will be able to make the right decisions in financial issues as well as other areas in life. In what way money plays an important role will be easy to be found out then. Perhaps you need less than you first thought years ago.`,
          comment: `This is a strong response to the task. In the first paragraph, the candidate makes their view clear, agreeing with the statement that saving money for the future is a good idea. In the next two paragraphs, they present ideas on how saving money is actually quite challenging: young people can [tend to live in the present], so [don't always plan ahead], the cost of housing, starting families and health care can be high, and [unforeseen expenses cannot be avoided]. The rest of the response is about how people can decide how much to spend and how much to save. The last line [Perhaps you need less than you first thought years ago] suggests that saving is not the answer for everyone. The ending gives advice to the reader, rather than summarising the main ideas.

Ideas are easy to follow and logically organised. Linking expressions are well integrated [Whether | Sometimes | Perhaps] and generally accurate, and cohesive devices are used well [Many tend to | everybody who] with some errors [own choices / their own choices]. Paragraphing at the start is appropriate, but the last four sentences are set out separately and inappropriately, which affects the score.

There is some higher-level vocabulary, with effective collocation [full of enthusiasm | tend to live in the present | settle down | unforeseen expenses]. The candidate uses a variety of structures, including comparative forms [rather than | do you prefer], conditionals [if] and a range of multi-clause sentences. Errors remain, with some missing punctuation and incorrect tenses [be found out / find out] and prepositions [In any age / At any age], but this does not affect the reader's understanding.

To achieve a higher score, the candidate should ensure that the conclusion summarises the main ideas, and use effective paragraphing, especially in the second half of the response.`,
        },
      },
    ],
  },
  4: {
    tasks: [
      {
        id: 1,
        label: 'Task 1',
        recommendedMinutes: 20,
        minWords: 150,
        prompt: 'The charts below give information on the location and types of dance classes young people in a town in Australia are currently attending.',
        instructions: ['Summarise the information by selecting and reporting the main features, and make comparisons where relevant.', 'Write at least 150 words.'],
        image: assetUrl('/images/writing-t4.png'),
        imageAlt: 'Pie chart of dance class locations and bar chart comparing three types of dance classes by age group.',
        chartSummary: 'Pie chart + bar chart • location and types of dance classes by age',
        sample: {
          band: 5.0,
          text: `The table and chart provide information about the location and different types of dance class undertaken by young people in Australia.

The chart says in Private Studios 48% young people are taking dance classes. And in community halls and other 18% folks are taking dance classes. And other location after school classes 24% people are taking classes and other last one location college based studios these are 10% people taking classes. The table reveal in Ballet type dance 600 students under age of 11 learning. And 300 age of 11-16 are learning. And 420 students age of 11-16 learning and last type of Dance Modern these are 515 students are learning who are under age of 11 and 300 other students who are age of 11-16.

To conclusion in Private Studio the numbers of people much higher than other locations. And type of ballet dance classes number of student much higher in under age of 11 than other type of dance classes.`,
          comment: `This candidate has worked hard to report all data contained in the graphs. The key areas are covered, but the overall effect is rather mechanical, as each point is presented in a linear sequence.

The ideas are set out in the correct order, following the order of the graphs in the question, but linking between and within the sentences is not strong. The format is quite repetitive [taking classes | learning] because of the lack of linking devices.

Similarly, vocabulary is limited and a wider range would be needed for a higher score. Grammatical range is also minimal. There is a noticeable level of error, but the reader is still able to understand the message.

To improve the score, this candidate should use a wider range of linking devices and take a less mechanical approach. A stronger and wider range of vocabulary and grammar would also be beneficial.`,
        },
      },
      {
        id: 2,
        label: 'Task 2',
        recommendedMinutes: 40,
        minWords: 250,
        prompt: 'In many countries nowadays, consumers can go to a supermarket and buy food produced all over the world.\n\nDo you think this is a positive or negative development?',
        instructions: ['Give reasons for your answer and include any relevant examples from your own knowledge or experience.', 'Write at least 250 words.'],
        sample: {
          band: 6.0,
          text: `Today there are a lot of different shops where we can buy all kind of stuff produced all over the world. Is it right to buy food produced in other countries? Is this idea useful for people nowadays? I suppose this to be a good idea. When supermarkets and even small shops provide people food from abroad then there are much more possibilities for us to choose something. When shops have only food and things produced in our country, it is really hard to make a good choise. Sometimes people want to try something new and interesting maybe even something extraordinary which they never buy before. In this cases food which is produced in other countries will help them to be satisfied with their demands. When supermarkets have a good suply of different food produced anywhere than people can find delicious things depending on their tastes. For example, people who like French products can buy some kinds of French cheese or wine not only in France.

Food from other countries is also very good when you want to buy some fresh vegetables and fruits in winter. It is really useful thing because some people are vegetarians and they need vegetables and fruits during the whole year.

The only disadvantage of food which is produced in other countries is the way how it has been delivered. In some cases products can be not so fresh especialy in summer, when it is very hot outside.

To sum it up, I can surely say that buying products from other countries is a good thing to become more closer to other culturies. You can certainly cook something unusial at home and it will taste like in very good expensive restaurant somewhere abroad.`,
          comment: `This is a good response to the task. The candidate clearly agrees with the idea that people should be able to buy international food in supermarkets. The main reason given is that people want to try something [new and interesting] and different. Examples are given of French products and seasonal produce for vegetarians. One disadvantage is given, related to the impact of hot weather on transportation. The conclusion includes bringing cultures together through food but does not summarise the points made in the full answer. A more relevant conclusion would help the candidate achieve a higher score, as well as further extending the ideas.

Generally, the candidate organises the ideas well, and we can follow them clearly. Some good linking devices are used [where | maybe even | which | who], but some errors remain [this cases / these cases | than / then]. The response is set out across five paragraphs, but three of them have only two sentences. These are short paragraphs and could be extended to illustrate the central topic in more detail.

Again, vocabulary is generally appropriate for the question, with some strong examples [extraordinary | depending on their tastes], but there is a lack of precision [stuff] and frequent minor spelling errors [choise | suply | especialy | culturies | unusial]. However, we can still understand what is meant.

There are attempts at a wider range of structures and a number of multi-clause sentences. However, the level of error [which they never buy before / which they have never bought before | the way how it has been delivered / the way it has been delivered] detracts from the score.

Overall, a more comprehensive conclusion, longer paragraphs, a wider range of vocabulary and fewer grammatical slips would improve the response and achieve a higher score.`,
        },
      },
    ],
  },
};
