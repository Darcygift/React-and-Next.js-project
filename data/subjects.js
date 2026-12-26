// List of all subjects shown in StudyNest.
// Each subject includes at least 3 learning material topics for its detail page.

export const subjects = [
  {
    id: 'blockchain',
    name: 'Blockchain',
    category: 'Technology',
    shortDesc: 'Distributed ledgers, transactions, and how consensus works.',
    overview:
      'Blockchain is a shared digital ledger that stores records in linked blocks. Instead of one company controlling the database, many computers verify and keep copies of the same history.',
    badgeClass: 'bg-indigo-100 text-indigo-700',
    barColor: 'bg-indigo-600',
    topics: [
      {
        title: '1. Blocks and Hash Linking',
        summary: 'How transactions are grouped and chained together securely.',
        content:
          'A block stores a group of verified transactions, a timestamp, and the cryptographic hash of the block before it. If someone tries to edit an old transaction, the hash changes and breaks the link to every block that comes after it.',
      },
      {
        title: '2. Consensus Mechanisms',
        summary: 'How nodes agree on the next valid block without a central boss.',
        content:
          'Networks use rules called consensus mechanisms to decide who adds the next block. Proof of Work relies on solving difficult math puzzles, while Proof of Stake selects validators based on the coins they lock up as collateral.',
      },
      {
        title: '3. Smart Contracts and Wallets',
        summary: 'Running automatic rules on-chain and keeping private keys safe.',
        content:
          'A smart contract is a small program stored on the blockchain that runs automatically when its conditions are met. Users sign transactions with a private key stored in their wallet, so a private key should never be shared.',
      },
    ],
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Technology',
    shortDesc: 'Widgets, state management, layouts, and Dart basics.',
    overview:
      'Flutter is Google’s UI toolkit for building mobile, web, and desktop apps from one codebase using the Dart programming language.',
    badgeClass: 'bg-emerald-100 text-emerald-700',
    barColor: 'bg-emerald-600',
    topics: [
      {
        title: '1. Widgets and Layout Basics',
        summary: 'Building screens out of small reusable pieces.',
        content:
          'Almost everything in Flutter is a widget. You use Row to place items side by side, Column to stack items vertically, and Stack to layer widgets on top of each other. For long lists, ListView.builder only builds items that fit on screen.',
      },
      {
        title: '2. Stateless vs Stateful Widgets',
        summary: 'Knowing when your UI needs to update on screen.',
        content:
          'A StatelessWidget never changes its own data after it is built. A StatefulWidget holds changing data inside a State class. Whenever that data changes, you call setState() so Flutter knows to redraw the widget.',
      },
      {
        title: '3. Dart Essentials and Hot Reload',
        summary: 'Working fast with async data and pubspec.yaml.',
        content:
          'Flutter dependencies, fonts, and images are listed inside pubspec.yaml. In Dart, a Future represents a value that arrives later (like a network call). While coding, Hot Reload updates your UI in under a second without losing app state.',
      },
    ],
  },
  {
    id: 'nosql',
    name: 'NoSQL',
    category: 'Technology',
    shortDesc: 'Document, key-value, wide-column, and graph databases.',
    overview:
      'NoSQL databases offer flexible ways to store data when strict SQL tables are not the best fit, especially for large or fast-changing web applications.',
    badgeClass: 'bg-orange-100 text-orange-700',
    barColor: 'bg-orange-500',
    topics: [
      {
        title: '1. Main NoSQL Data Models',
        summary: 'Comparing document, key-value, column, and graph stores.',
        content:
          'Document databases like MongoDB store JSON-like objects. Key-value stores like Redis keep data in memory for fast lookups. Wide-column stores like Cassandra handle massive write volume, and graph databases focus on connected relationships.',
      },
      {
        title: '2. Scaling and Sharding',
        summary: 'Growing a database across multiple servers.',
        content:
          'Instead of only buying one bigger server (vertical scaling), NoSQL systems focus on horizontal scaling by adding more machines. Sharding splits a large dataset across those servers using a shard key so traffic stays balanced.',
      },
      {
        title: '3. Consistency and Indexing',
        summary: 'Understanding CAP theorem trade-offs and faster queries.',
        content:
          'The CAP theorem covers Consistency, Availability, and Partition tolerance. Many distributed databases use eventual consistency so replicas sync up over time. Adding indexes on fields you search often prevents slow full collection scans.',
      },
    ],
  },
  {
    id: 'physics',
    name: 'Physics',
    category: 'STEM',
    shortDesc: 'Motion, forces, energy, electricity, and waves.',
    overview:
      'Physics explains how matter and energy behave in the universe using clear formulas, units, and real-world measurements.',
    badgeClass: 'bg-amber-100 text-amber-700',
    barColor: 'bg-amber-500',
    topics: [
      {
        title: '1. Motion and Forces',
        summary: 'Speed, velocity, and Newton’s Second Law.',
        content:
          'Speed tells you how fast an object moves, while velocity also includes direction. Force is measured in newtons (N). According to Newton’s Second Law, force equals mass multiplied by acceleration (F = m × a).',
      },
      {
        title: '2. Energy and Power',
        summary: 'Work, kinetic energy, and electrical power units.',
        content:
          'Energy and work are measured in joules (J). Moving objects carry kinetic energy equal to ½mv². Power measures how fast energy is transferred and uses the watt (W), where 1 watt equals 1 joule per second.',
      },
      {
        title: '3. Electricity and Waves',
        summary: 'Ohm’s Law, sound waves, and light refraction.',
        content:
          'Ohm’s Law connects voltage, current, and resistance with V = I × R. Sound is a mechanical wave that needs a medium like air or water, while light can travel through a vacuum and bends (refracts) when moving between air and glass.',
      },
    ],
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    category: 'STEM',
    shortDesc: 'Algebra, geometry, statistics, and probability.',
    overview:
      'Mathematics trains problem-solving through equations, shapes, percentages, and data analysis that appear in everyday life and national exams.',
    badgeClass: 'bg-blue-100 text-blue-700',
    barColor: 'bg-blue-600',
    topics: [
      {
        title: '1. Linear Equations and Slopes',
        summary: 'Solving for x and reading y = mx + b.',
        content:
          'To solve a linear equation like 2x + 6 = 14, do the same operation to both sides until x is alone (x = 4). In the line equation y = mx + b, m is the slope (rate of change) and b is where the line crosses the y-axis.',
      },
      {
        title: '2. Geometry Essentials',
        summary: 'Angles in triangles, area, and Pythagoras.',
        content:
          'The interior angles of any triangle add up to 180°. The area of a rectangle is length × width. For any right-angled triangle with legs a and b and hypotenuse c, the Pythagorean theorem gives a² + b² = c².',
      },
      {
        title: '3. Probability and Statistics',
        summary: 'Working with percentages, medians, and fair chance.',
        content:
          'The median is the middle value after sorting a dataset from smallest to largest. Probability equals favorable outcomes divided by total outcomes—for example, rolling an even number on a 6-sided die is 3/6 = 1/2.',
      },
    ],
  },
  {
    id: 'science',
    name: 'Science',
    category: 'STEM',
    shortDesc: 'Biology, chemistry, Earth science, and simple experiments.',
    overview:
      'General science connects living cells, chemical reactions, the atmosphere, and our solar system.',
    badgeClass: 'bg-teal-100 text-teal-700',
    barColor: 'bg-teal-600',
    topics: [
      {
        title: '1. Cells and Human Body',
        summary: 'How plants make food and how the heart pumps blood.',
        content:
          'Plant leaves contain chlorophyll to carry out photosynthesis using sunlight. Inside most cells, mitochondria produce usable energy (ATP). In humans, the heart pumps oxygenated blood through the body.',
      },
      {
        title: '2. Atoms, Water, and pH',
        summary: 'Basic chemistry symbols, charges, and boiling points.',
        content:
          'Water has the chemical formula H₂O and boils at 100°C at sea level. Electrons carry a negative charge around the atomic nucleus. On the pH scale from 0 to 14, a value of 7 is neutral.',
      },
      {
        title: '3. Earth and Space',
        summary: 'Atmosphere gases, the water cycle, and Mars.',
        content:
          'Earth’s dry air is mostly nitrogen (about 78%) and oxygen (about 21%). Liquid water turns into vapor through evaporation. Mars is called the Red Planet because iron oxide dust covers its surface.',
      },
    ],
  },
  {
    id: 'english',
    name: 'English',
    category: 'Humanities',
    shortDesc: 'Grammar, punctuation, vocabulary, and clear writing.',
    overview:
      'Strong English skills help you read exam questions accurately and express ideas clearly in both speech and writing.',
    badgeClass: 'bg-pink-100 text-pink-700',
    barColor: 'bg-pink-600',
    topics: [
      {
        title: '1. Parts of Speech',
        summary: 'Spotting nouns, verbs, adverbs, and determiners.',
        content:
          'A noun names a person, place, or thing (like “star”). An adverb describes how an action happens (like “quickly”). Possessive determiners such as “their” show ownership before a noun.',
      },
      {
        title: '2. Agreement and Punctuation',
        summary: 'Keeping sentences grammatically correct.',
        content:
          'Subjects and verbs must match in number: singular “she” pairs with “walks,” not “walk.” Use a semicolon (;) to join two complete sentences that are closely related in thought.',
      },
      {
        title: '3. Vocabulary and Style',
        summary: 'Synonyms, antonyms, similes, and spelling.',
        content:
          'Synonyms share similar meanings (concise and brief), while antonyms have opposite meanings (transparent and opaque). A simile compares two things using “like” or “as.”',
      },
    ],
  },
  {
    id: 'social',
    name: 'Social Studies',
    category: 'Humanities',
    shortDesc: 'Geography, civics, economics, and world history.',
    overview:
      'Social Studies helps students understand maps, seasons, government systems, economies, and early civilizations.',
    badgeClass: 'bg-sky-100 text-sky-700',
    barColor: 'bg-sky-600',
    topics: [
      {
        title: '1. Maps and Earth’s Lines',
        summary: 'Latitude, longitude, continents, and oceans.',
        content:
          'The Equator (0° latitude) splits Earth into northern and southern hemispheres, while the Prime Meridian (0° longitude) starts east-west measurements. A map legend explains symbols, and the Pacific Ocean is the largest ocean.',
      },
      {
        title: '2. Civics and Economics',
        summary: 'How democracies, constitutions, and GDP work.',
        content:
          'In a democracy, citizens take part in choosing leaders and shaping laws. A constitution sets the main rules of a country’s government. GDP measures the total value of goods and services produced in a country.',
      },
      {
        title: '3. History and Seasons',
        summary: 'Ancient Egypt and why Earth has four seasons.',
        content:
          'Ancient Egypt built the famous pyramids at Giza as royal tombs during the Old Kingdom. Seasons change because Earth’s axis is tilted about 23.5° as it orbits the Sun.',
      },
    ],
  },
]

export function getSubjectById(id) {
  return subjects.find((subject) => subject.id === id) || null
}
