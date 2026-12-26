export const SUBJECTS = [
  {
    id: 'blockchain',
    name: 'Blockchain',
    category: 'Technology',
    detail: 'Distributed ledgers, cryptography, transactions, and consensus.',
    color: '#6d54de',
    icon: 'cube',
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Technology',
    detail: 'Widgets, reactive state management, layouts, and Dart.',
    color: '#1f9d73',
    icon: 'layers',
  },
  {
    id: 'nosql',
    name: 'NoSQL',
    category: 'Technology',
    detail: 'Document, key-value, columnar, and graph databases.',
    color: '#e06743',
    icon: 'database',
  },
  {
    id: 'physics',
    name: 'Physics',
    category: 'STEM',
    detail: 'Motion, forces, energy, waves, and electricity.',
    color: '#c98a18',
    icon: 'atom',
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    category: 'STEM',
    detail: 'Algebra, geometry, probability, and number theory.',
    color: '#2e78c7',
    icon: 'sigma',
  },
  {
    id: 'science',
    name: 'Science',
    category: 'STEM',
    detail: 'Biology, chemistry, ecosystems, and scientific inquiry.',
    color: '#2b9a8f',
    icon: 'flask',
  },
  {
    id: 'english',
    name: 'English',
    category: 'Humanities',
    detail: 'Grammar, vocabulary, sentence structure, and comprehension.',
    color: '#b84f82',
    icon: 'book',
  },
  {
    id: 'social',
    name: 'Social Studies',
    category: 'Humanities',
    detail: 'Geography, civics, cultures, and world history.',
    color: '#5a72b5',
    icon: 'globe',
  },
]

export const QUESTION_BANK = {
  blockchain: [
    {
      prompt: 'What is a block in a blockchain?',
      choices: [
        'A single database table row',
        'A grouped collection of verified transactions',
        'A user password vault',
        'A mobile app screen',
      ],
      answer: 'A grouped collection of verified transactions',
      explanation:
        'Each block bundles transactions and links cryptographically to the hash of the previous block.',
    },
    {
      prompt: 'What is proof of work primarily used for?',
      choices: [
        'Compressing media files',
        'Validating and securing new blocks',
        'Designing user interfaces',
        'Storing browser cookies',
      ],
      answer: 'Validating and securing new blocks',
      explanation:
        'Proof of work requires participants to expend computational effort to propose and secure blocks.',
    },
    {
      prompt: 'Which property makes tampering with past blockchain records easy to detect?',
      choices: [
        'Random font styling',
        'Cryptographic hash chaining',
        'Weekly manual backups',
        'Single-server hosting',
      ],
      answer: 'Cryptographic hash chaining',
      explanation:
        'Changing an older block changes its hash, breaking the link stored in every subsequent block.',
    },
    {
      prompt: 'What is a smart contract?',
      choices: [
        'A PDF signed in email',
        'Self-executing code stored on a blockchain',
        'A hardware wallet cable',
        'A search engine index',
      ],
      answer: 'Self-executing code stored on a blockchain',
      explanation:
        'Smart contracts automatically enforce agreed rules when specified conditions are met.',
    },
    {
      prompt: 'Why is decentralization valued in public blockchains?',
      choices: [
        'It removes any single point of control or failure',
        'It makes storage completely unlimited',
        'It eliminates the need for internet access',
        'It guarantees zero software bugs',
      ],
      answer: 'It removes any single point of control or failure',
      explanation:
        'Distributing the ledger across independent nodes prevents one central party from altering records alone.',
    },
    {
      prompt: 'What is a private key used for in cryptocurrency wallets?',
      choices: [
        'Receiving public notifications',
        'Signing transactions to prove ownership',
        'Speeding up Wi-Fi downloads',
        'Browsing block explorers',
      ],
      answer: 'Signing transactions to prove ownership',
      explanation:
        'A private key generates digital signatures authorizing transfers, so it must stay secret.',
    },
    {
      prompt: 'In Proof of Stake, validators are typically selected based on:',
      choices: [
        'How much cryptocurrency they lock up as collateral',
        'Their email provider',
        'The color of their hardware case',
        'How many tabs they keep open',
      ],
      answer: 'How much cryptocurrency they lock up as collateral',
      explanation:
        'Validators stake tokens to earn the right to propose and attest blocks without massive mining energy use.',
    },
    {
      prompt: 'What is the very first block in a blockchain called?',
      choices: ['Root table', 'Genesis block', 'Seed node', 'Master page'],
      answer: 'Genesis block',
      explanation:
        'Block 0, known as the genesis block, has no preceding block hash.',
    },
    {
      prompt: 'What does a Merkle tree help a blockchain node do efficiently?',
      choices: [
        'Render 3D graphics',
        'Verify whether a transaction is included in a block',
        'Translate website text',
        'Host video streams',
      ],
      answer: 'Verify whether a transaction is included in a block',
      explanation:
        'Merkle proofs let light clients confirm inclusion with only a logarithmic number of hashes.',
    },
    {
      prompt: 'Which term describes a transaction fee paid to execute operations on Ethereum?',
      choices: ['Bandwidth', 'Gas', 'Latency', 'Cache'],
      answer: 'Gas',
      explanation:
        'Gas measures the computational effort required to process transactions and smart contracts.',
    },
  ],
  flutter: [
    {
      prompt: 'Which programming language is primarily used to build Flutter apps?',
      choices: ['Kotlin', 'Dart', 'Swift', 'Ruby'],
      answer: 'Dart',
      explanation:
        'Flutter uses Dart for both UI composition and application logic, compiling to native code.',
    },
    {
      prompt: 'What best describes a StatelessWidget?',
      choices: [
        'A widget whose configuration does not change over time internally',
        'A local SQLite database driver',
        'An asynchronous HTTP client',
        'A platform permission request',
      ],
      answer: 'A widget whose configuration does not change over time internally',
      explanation:
        'StatelessWidget builds UI solely from its constructor arguments and inherited context.',
    },
    {
      prompt: 'Which method triggers a rebuild after updating fields inside a StatefulWidget’s State?',
      choices: ['rebuildNow()', 'setState()', 'refreshView()', 'render()'],
      answer: 'setState()',
      explanation:
        'Calling setState() notifies the Flutter framework that internal state changed so build() runs again.',
    },
    {
      prompt: 'Which widget arranges its children horizontally in a single line?',
      choices: ['Column', 'Stack', 'Row', 'Scaffold'],
      answer: 'Row',
      explanation:
        'Row lays out children along the horizontal main axis; Column lays them out vertically.',
    },
    {
      prompt: 'What does Hot Reload let developers do during Flutter development?',
      choices: [
        'Publish directly to app stores',
        'Inject updated code quickly while preserving app state',
        'Replace the Dart compiler with Python',
        'Delete unused packages automatically',
      ],
      answer: 'Inject updated code quickly while preserving app state',
      explanation:
        'Hot Reload updates the widget tree in sub-second time without restarting the entire app.',
    },
    {
      prompt: 'Which file declares dependencies, assets, and metadata in a Flutter project?',
      choices: ['package.json', 'pubspec.yaml', 'Cargo.toml', 'settings.ini'],
      answer: 'pubspec.yaml',
      explanation:
        'pubspec.yaml lists Dart packages, fonts, images, and SDK constraints for Flutter.',
    },
    {
      prompt: 'Which widget overlays children on top of one another?',
      choices: ['Row', 'ListView', 'Stack', 'Padding'],
      answer: 'Stack',
      explanation:
        'Stack positions children relative to the edges of its box, commonly paired with Positioned.',
    },
    {
      prompt: 'What is BuildContext in Flutter?',
      choices: [
        'A handle to the location of a widget in the widget tree',
        'A JSON serialization format',
        'An image compression algorithm',
        'A Git commit identifier',
      ],
      answer: 'A handle to the location of a widget in the widget tree',
      explanation:
        'Widgets use BuildContext to look up ancestors like Theme, MediaQuery, and Navigator.',
    },
    {
      prompt: 'Which widget lazily builds items in a potentially long scrollable list?',
      choices: ['Column', 'ListView.builder', 'Container', 'SizedBox'],
      answer: 'ListView.builder',
      explanation:
        'ListView.builder only creates visible child widgets on demand, saving memory and CPU.',
    },
    {
      prompt: 'What class represents an asynchronous computation producing a single value later in Dart?',
      choices: ['Widget', 'Future', 'Map', 'Color'],
      answer: 'Future',
      explanation:
        'A Future resolves with a value or an error and works smoothly with async/await.',
    },
  ],
  nosql: [
    {
      prompt: 'Which NoSQL category is MongoDB most commonly associated with?',
      choices: [
        'Document database',
        'Spreadsheet engine',
        'Strict relational tables only',
        'Key-value cache only',
      ],
      answer: 'Document database',
      explanation:
        'MongoDB stores flexible, JSON-like documents (BSON) grouped inside collections.',
    },
    {
      prompt: 'What does horizontal scaling mean for a database?',
      choices: [
        'Adding more machines to share the load',
        'Upgrading a single server’s CPU',
        'Deleting older collections',
        'Normalizing every table',
      ],
      answer: 'Adding more machines to share the load',
      explanation:
        'Horizontal scaling (scaling out) distributes data and traffic across multiple servers.',
    },
    {
      prompt: 'Which NoSQL database model is optimized for modeling relationships like social networks?',
      choices: ['Graph database', 'Flat text log', 'Key-value cache', 'CSV archive'],
      answer: 'Graph database',
      explanation:
        'Graph databases represent data as nodes and edges, making relationship traversals fast and natural.',
    },
    {
      prompt: 'What is Redis most widely known as?',
      choices: [
        'An in-memory key-value data store',
        'A desktop video editor',
        'A CSS preprocessor',
        'A static site host',
      ],
      answer: 'An in-memory key-value data store',
      explanation:
        'Redis excels at low-latency caching, sessions, queues, and leaderboards in memory.',
    },
    {
      prompt: 'What does “eventual consistency” mean in distributed databases?',
      choices: [
        'Writes are lost after every restart',
        'Replicas converge to the same state over time if no new writes occur',
        'Only one user can read at a time',
        'Every query must scan all servers synchronously',
      ],
      answer: 'Replicas converge to the same state over time if no new writes occur',
      explanation:
        'Many distributed stores trade immediate strict consistency for higher availability and lower latency.',
    },
    {
      prompt: 'In the CAP theorem, what do the letters C, A, and P stand for?',
      choices: [
        'Cache, API, Protocol',
        'Consistency, Availability, Partition tolerance',
        'Cluster, Archive, Privacy',
        'Columns, Arrays, Pointers',
      ],
      answer: 'Consistency, Availability, Partition tolerance',
      explanation:
        'When a network partition occurs, a distributed system must choose between consistency and availability.',
    },
    {
      prompt: 'What is sharding in a distributed database?',
      choices: [
        'Splitting data across multiple servers by a shard key',
        'Converting JSON files to images',
        'Removing all indexes',
        'Running only on one laptop',
      ],
      answer: 'Splitting data across multiple servers by a shard key',
      explanation:
        'Sharding partitions large datasets so reads and writes spread across nodes.',
    },
    {
      prompt: 'Which database is a well-known wide-column NoSQL store?',
      choices: ['Apache Cassandra', 'SQLite', 'Excel', 'Figma'],
      answer: 'Apache Cassandra',
      explanation:
        'Cassandra stores rows with dynamic columns optimized for high write throughput across clusters.',
    },
    {
      prompt: 'What is a major benefit of a flexible (schema-less) document model?',
      choices: [
        'Different documents can evolve fields without costly table migrations',
        'Disk space becomes completely free',
        'Queries never need indexes',
        'Data validation is impossible',
      ],
      answer: 'Different documents can evolve fields without costly table migrations',
      explanation:
        'Flexible schemas speed up iteration when nested or varying attributes are common.',
    },
    {
      prompt: 'Why do developers create indexes on frequently queried NoSQL fields?',
      choices: [
        'To avoid scanning the entire collection on every lookup',
        'To increase network latency',
        'To turn documents into PDFs',
        'To disable replication',
      ],
      answer: 'To avoid scanning the entire collection on every lookup',
      explanation:
        'Indexes trade a small amount of write/storage overhead for dramatically faster read queries.',
    },
  ],
  physics: [
    {
      prompt: 'What is the SI unit of force?',
      choices: ['Joule', 'Newton', 'Watt', 'Pascal'],
      answer: 'Newton',
      explanation:
        'One newton is the force needed to accelerate a 1 kg mass at 1 m/s².',
    },
    {
      prompt: 'Which physical quantity is measured in joules?',
      choices: ['Speed', 'Energy', 'Temperature', 'Voltage'],
      answer: 'Energy',
      explanation:
        'Energy and mechanical work are both measured in joules (1 J = 1 N·m).',
    },
    {
      prompt: 'According to Newton’s Second Law, force equals:',
      choices: ['Mass ÷ acceleration', 'Mass × acceleration', 'Velocity × time', 'Work ÷ mass'],
      answer: 'Mass × acceleration',
      explanation:
        'Newton’s Second Law states F = m × a for a constant mass.',
    },
    {
      prompt: 'What is the SI unit of electrical power?',
      choices: ['Ohm', 'Ampere', 'Watt', 'Volt'],
      answer: 'Watt',
      explanation:
        'Power is the rate of energy transfer, measured in watts (1 W = 1 J/s).',
    },
    {
      prompt: 'When light bends as it passes from air into glass, this is called:',
      choices: ['Reflection', 'Refraction', 'Diffraction', 'Polarization'],
      answer: 'Refraction',
      explanation:
        'Refraction happens because light changes speed when entering a medium with a different refractive index.',
    },
    {
      prompt: 'Ohm’s Law relates voltage (V), current (I), and resistance (R) as:',
      choices: ['V = I × R', 'V = I ÷ R', 'R = V × I', 'I = V × R'],
      answer: 'V = I × R',
      explanation:
        'Voltage across an ohmic conductor equals the current through it multiplied by its resistance.',
    },
    {
      prompt: 'What distinguishes velocity from speed?',
      choices: [
        'Velocity includes direction',
        'Speed is always negative',
        'Velocity has no units',
        'Speed measures mass',
      ],
      answer: 'Velocity includes direction',
      explanation:
        'Velocity is a vector quantity (magnitude and direction), whereas speed is a scalar.',
    },
    {
      prompt: 'Which form of energy depends on an object’s motion?',
      choices: ['Kinetic energy', 'Chemical energy', 'Nuclear energy', 'Elastic energy'],
      answer: 'Kinetic energy',
      explanation:
        'Kinetic energy equals ½mv² and grows with mass and the square of speed.',
    },
    {
      prompt: 'Which type of wave requires a medium such as air or water to travel?',
      choices: ['Sound wave', 'Radio wave', 'Visible light', 'X-ray'],
      answer: 'Sound wave',
      explanation:
        'Sound is a mechanical longitudinal wave; electromagnetic waves can travel through a vacuum.',
    },
    {
      prompt: 'What happens to the frequency of a wave if its wavelength gets shorter at constant speed?',
      choices: ['It increases', 'It decreases', 'It becomes zero', 'It stays unchanged'],
      answer: 'It increases',
      explanation:
        'Because v = f × λ, lowering λ at constant wave speed v raises the frequency f.',
    },
  ],
  mathematics: [
    {
      prompt: 'What is the value of x in the equation 2x + 6 = 14?',
      choices: ['2', '4', '6', '8'],
      answer: '4',
      explanation:
        'Subtract 6 from both sides to get 2x = 8, then divide by 2 to find x = 4.',
    },
    {
      prompt: 'Which of the following is a prime number?',
      choices: ['9', '15', '17', '21'],
      answer: '17',
      explanation:
        '17 has exactly two positive divisors: 1 and 17.',
    },
    {
      prompt: 'What is the sum of the interior angles of a triangle?',
      choices: ['90°', '180°', '270°', '360°'],
      answer: '180°',
      explanation:
        'In Euclidean geometry, the three interior angles of any triangle always sum to 180°.',
    },
    {
      prompt: 'If a fair six-sided die is rolled once, what is the probability of rolling an even number?',
      choices: ['1/6', '1/3', '1/2', '2/3'],
      answer: '1/2',
      explanation:
        'Three outcomes are even (2, 4, 6) out of six total outcomes: 3/6 = 1/2.',
    },
    {
      prompt: 'What is 15% of 200?',
      choices: ['15', '25', '30', '45'],
      answer: '30',
      explanation:
        '10% of 200 is 20 and 5% is 10, so 15% equals 30.',
    },
    {
      prompt: 'What is the area of a rectangle with length 9 cm and width 4 cm?',
      choices: ['13 cm²', '26 cm²', '36 cm²', '40 cm²'],
      answer: '36 cm²',
      explanation:
        'Area of a rectangle equals length × width: 9 × 4 = 36 cm².',
    },
    {
      prompt: 'Which value equals √144?',
      choices: ['10', '11', '12', '14'],
      answer: '12',
      explanation:
        'Because 12 × 12 = 144, the principal square root of 144 is 12.',
    },
    {
      prompt: 'In y = 3x − 2, what is the slope of the line?',
      choices: ['-2', '2', '3', '5'],
      answer: '3',
      explanation:
        'In slope-intercept form y = mx + b, m represents the slope (3).',
    },
    {
      prompt: 'What is the median of the set {3, 7, 9, 12, 20}?',
      choices: ['7', '9', '10.2', '12'],
      answer: '9',
      explanation:
        'The data is already sorted in order, so the middle value is 9.',
    },
    {
      prompt: 'What is the Pythagorean theorem for a right triangle with legs a, b and hypotenuse c?',
      choices: ['a + b = c', 'a² + b² = c²', '2a + 2b = c', 'a² − b² = c²'],
      answer: 'a² + b² = c²',
      explanation:
        'The sum of the squares of the two legs equals the square of the hypotenuse.',
    },
  ],
  science: [
    {
      prompt: 'Which part of a plant is primarily responsible for photosynthesis?',
      choices: ['Roots', 'Leaves', 'Flowers', 'Seeds'],
      answer: 'Leaves',
      explanation:
        'Leaves contain chlorophyll inside chloroplasts, which capture light energy to make glucose.',
    },
    {
      prompt: 'What is the chemical symbol for water?',
      choices: ['O₂', 'CO₂', 'H₂O', 'NaCl'],
      answer: 'H₂O',
      explanation:
        'Each water molecule consists of two hydrogen atoms bonded to one oxygen atom.',
    },
    {
      prompt: 'Which gas makes up the largest share of Earth’s atmosphere?',
      choices: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'],
      answer: 'Nitrogen',
      explanation:
        'Dry air is roughly 78% nitrogen, 21% oxygen, and about 1% other gases.',
    },
    {
      prompt: 'Which organelle is commonly called the powerhouse of the cell?',
      choices: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Cell wall'],
      answer: 'Mitochondrion',
      explanation:
        'Mitochondria generate most of a cell’s chemical energy in the form of ATP.',
    },
    {
      prompt: 'At standard atmospheric pressure, pure water boils at:',
      choices: ['0°C', '50°C', '100°C', '212°C'],
      answer: '100°C',
      explanation:
        'Water boils at 100°C (212°F) at sea level.',
    },
    {
      prompt: 'What is the pH of a neutral aqueous solution at 25°C?',
      choices: ['0', '5', '7', '14'],
      answer: '7',
      explanation:
        'Below 7 is acidic, above 7 is basic (alkaline), and 7 is neutral.',
    },
    {
      prompt: 'Which organ pumps oxygenated blood throughout the human body?',
      choices: ['Lungs', 'Heart', 'Liver', 'Kidneys'],
      answer: 'Heart',
      explanation:
        'The heart acts as a muscular pump driving circulation through arteries and veins.',
    },
    {
      prompt: 'Which subatomic particle carries a negative electrical charge?',
      choices: ['Proton', 'Neutron', 'Electron', 'Photon'],
      answer: 'Electron',
      explanation:
        'Electrons orbit the nucleus and carry a −1 elementary charge.',
    },
    {
      prompt: 'What process changes liquid water into water vapor?',
      choices: ['Condensation', 'Evaporation', 'Freezing', 'Deposition'],
      answer: 'Evaporation',
      explanation:
        'Evaporation occurs when surface molecules gain enough energy to escape into the gas phase.',
    },
    {
      prompt: 'Which planet in our solar system is known as the Red Planet?',
      choices: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      answer: 'Mars',
      explanation:
        'Iron oxide (rust) dust on the Martian surface gives it its reddish appearance.',
    },
  ],
  english: [
    {
      prompt: 'Which word is the noun in “The bright star shines”?',
      choices: ['bright', 'star', 'shines', 'the'],
      answer: 'star',
      explanation:
        '“Star” names a thing, making it the noun; “bright” is an adjective and “shines” is a verb.',
    },
    {
      prompt: 'Choose the sentence with correct subject–verb agreement.',
      choices: [
        'The team are ready for the match tomorrow.',
        'The books on the shelf is dusty.',
        'She walks to school every morning.',
        'They goes to the library on Fridays.',
      ],
      answer: 'She walks to school every morning.',
      explanation:
        'A singular third-person subject (“She”) takes the singular verb form (“walks”).',
    },
    {
      prompt: 'Which word is a synonym for “concise”?',
      choices: ['Lengthy', 'Brief', 'Confusing', 'Loud'],
      answer: 'Brief',
      explanation:
        'Concise means expressing ideas clearly in few words — similar in meaning to brief.',
    },
    {
      prompt: 'Which punctuation mark correctly joins two closely related independent clauses?',
      choices: ['Comma alone', 'Semicolon (;)', 'Question mark', 'Apostrophe'],
      answer: 'Semicolon (;)',
      explanation:
        'A semicolon links two complete, closely related sentences without a coordinating conjunction.',
    },
    {
      prompt: 'What part of speech is “quickly” in “He quickly solved the puzzle”?',
      choices: ['Noun', 'Adjective', 'Adverb', 'Preposition'],
      answer: 'Adverb',
      explanation:
        '“Quickly” modifies the verb “solved,” describing how the action happened.',
    },
    {
      prompt: 'Which word is an antonym for “transparent”?',
      choices: ['Clear', 'Opaque', 'Fragile', 'Simple'],
      answer: 'Opaque',
      explanation:
        'Transparent lets light pass through clearly, while opaque blocks light.',
    },
    {
      prompt: 'Which literary device compares two unlike things using “like” or “as”?',
      choices: ['Metaphor', 'Simile', 'Alliteration', 'Irony'],
      answer: 'Simile',
      explanation:
        'A simile makes an explicit comparison using “like” or “as” (e.g., “as fast as wind”).',
    },
    {
      prompt: 'Choose the correctly spelled word.',
      choices: ['Definately', 'Definitely', 'Definatly', 'Definetely'],
      answer: 'Definitely',
      explanation:
        '“Definitely” comes from “finite” — keeping the “i” makes it easy to remember.',
    },
    {
      prompt: 'In “The students celebrated their victory,” what kind of word is “their”?',
      choices: ['Possessive determiner', 'Action verb', 'Preposition', 'Interjection'],
      answer: 'Possessive determiner',
      explanation:
        '“Their” shows ownership over “victory,” referring back to “The students.”',
    },
    {
      prompt: 'What is the plural form of “analysis”?',
      choices: ['Analysises', 'Analyses', 'Analysi', 'Analys'],
      answer: 'Analyses',
      explanation:
        'Words ending in -is from Greek typically change to -es in the plural (axis → axes, analysis → analyses).',
    },
  ],
  social: [
    {
      prompt: 'Which imaginary line divides Earth into the northern and southern hemispheres?',
      choices: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'International Date Line'],
      answer: 'Equator',
      explanation:
        'The Equator lies at 0° latitude and circles Earth halfway between the two poles.',
    },
    {
      prompt: 'Which continent is the largest by land area?',
      choices: ['Africa', 'Asia', 'North America', 'Europe'],
      answer: 'Asia',
      explanation:
        'Asia covers about 30% of Earth’s total land area.',
    },
    {
      prompt: 'What does a democracy allow citizens to do?',
      choices: [
        'Participate in choosing their leaders and laws',
        'Avoid paying any taxes',
        'Ignore court rulings freely',
        'Hold lifetime hereditary rule',
      ],
      answer: 'Participate in choosing their leaders and laws',
      explanation:
        'In a democracy, governing power derives from the people, typically through free elections.',
    },
    {
      prompt: 'What is the Prime Meridian used as the starting reference for?',
      choices: ['Latitude', 'Longitude', 'Altitude', 'Population density'],
      answer: 'Longitude',
      explanation:
        'The Prime Meridian marks 0° longitude, running through Greenwich, London.',
    },
    {
      prompt: 'Which map feature explains the meaning of symbols and colors?',
      choices: ['Compass rose', 'Legend (key)', 'Scale bar', 'Grid line'],
      answer: 'Legend (key)',
      explanation:
        'A legend decodes the symbols, shading, and line styles used on a map.',
    },
    {
      prompt: 'Which ocean is the largest and deepest on Earth?',
      choices: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
      answer: 'Pacific Ocean',
      explanation:
        'The Pacific Ocean covers roughly a third of Earth’s surface and contains the Mariana Trench.',
    },
    {
      prompt: 'What does GDP measure in economics?',
      choices: [
        'Total value of goods and services produced within a country',
        'Average daily rainfall',
        'Total length of national highways',
        'Number of languages spoken',
      ],
      answer: 'Total value of goods and services produced within a country',
      explanation:
        'Gross Domestic Product tracks the monetary value of final goods and services over a period.',
    },
    {
      prompt: 'Which ancient civilization built the pyramids at Giza?',
      choices: ['Ancient Greece', 'Ancient Egypt', 'Mesopotamia', 'Roman Empire'],
      answer: 'Ancient Egypt',
      explanation:
        'The Great Pyramid and neighboring pyramids at Giza were built as royal tombs in Egypt’s Old Kingdom.',
    },
    {
      prompt: 'What is the purpose of a constitution in a country?',
      choices: [
        'Setting the fundamental laws and structure of government',
        'Printing daily weather forecasts',
        'Designing school uniforms',
        'Managing sports league schedules',
      ],
      answer: 'Setting the fundamental laws and structure of government',
      explanation:
        'A constitution outlines citizens’ rights and defines how branches of government share power.',
    },
    {
      prompt: 'What causes the four seasons on Earth?',
      choices: [
        'The tilt of Earth’s axis as it orbits the Sun',
        'Clouds blocking sunlight each month',
        'Changes in ocean salt levels',
        'The Moon’s gravity pulling air',
      ],
      answer: 'The tilt of Earth’s axis as it orbits the Sun',
      explanation:
        'Earth’s ~23.5° axial tilt changes the angle and duration of sunlight reaching each hemisphere.',
    },
  ],
}

export const QUIZ_SESSION_SIZE = 5
export const DAILY_GOAL_TARGET = 3
