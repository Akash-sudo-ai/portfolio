import heroCitadelImg from '../assets/images/hero_pixel_citadel_1798221930590.jpg';
import redRoomKitchenImg from '../assets/images/red_room_kitchen.png';
import redRoomCorridorImg from '../assets/images/red_room_corridor.png';
import redRoomMonitorsImg from '../assets/images/red_room_monitors.png';
import inevitableHeroDayImg from '../assets/images/inevitable_hero_day.png';
import inevitableHeroNightImg from '../assets/images/inevitable_hero_night.png';
import akashProfileImg from '../assets/images/akash_profile_photo.png';

/**
 * Editable portfolio data store for Akash Anil.
 * Update URLs, screenshots, video embeds, and project notes here without touching layout components.
 */

/**
 * Dev-only media editor flag.
 * Keep `false` when pushing to GitHub Pages so public visitors cannot upload or remove images/videos.
 * Flip to `true` locally when previewing your own screenshots, gameplay clips, or portrait photo.
 */
export const ENABLE_MEDIA_EDITOR = false;

export const PROFILE = {
  name: 'Akash Anil',
  displayName: 'AKASH ANIL',
  heroHeading: 'Building Worlds. Developing Games.',
  heroSubtitle: 'Independent Game Developer · Unity Developer · Game Designer',
  heroIntro:
    "I'm an independent game developer passionate about gameplay programming, interactive systems, creative worldbuilding and building memorable gaming experiences.",
  currentlyBuilding: 'Project P',
  heroImage: heroCitadelImg,
  email: 'akashanil2005@gmail.com',
  phone: '+91 96339 15827',
  location: 'India',
  /** Portrait photo bundled cleanly via static import for GitHub Pages subpath compatibility */
  profilePhoto: akashProfileImg,
  socials: {
    linkedin: 'https://linkedin.com/in/akash-anil-ab8823317',
    github: 'https://github.com/Akash-sudo-ai',
    itch: 'https://2b2games.itch.io/',
  },
};

export type ProjectCategory = 'all' | 'completed' | 'in-development' | 'unity' | 'browser';

export interface ProjectMediaItem {
  id: string;
  label: string;
  caption: string;
  type: 'image' | 'video' | 'video-placeholder';
  src?: string;
  videoUrl?: string;
  alt: string;
  fit?: 'cover' | 'contain';
  isCustom?: boolean;
}

export interface ProjectSystemGroup {
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  statusLabel: string;
  statusKey: 'completed' | 'in-development';
  genre: string;
  engineOrPlatform: string;
  platformKey: 'unity' | 'browser';
  releaseNote: string;
  description: string;
  note?: string;
  ctaLabel: string;
  ctaSecondaryLabel?: string;
  /** Editable game or source URL */
  url: string;
  secondaryUrl?: string;
  media: ProjectMediaItem[];
  implementedSystems?: string[];
  systemGroups?: ProjectSystemGroup[];
  summaryBullets: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'red-room',
    number: '01',
    title: 'Red Room',
    statusLabel: 'Completed Project',
    statusKey: 'completed',
    genre: 'First-Person Psychological Puzzle Thriller',
    engineOrPlatform: 'Unity',
    platformKey: 'unity',
    releaseNote: 'Released on itch.io',
    description:
      'An independently developed psychological puzzle thriller centred around interconnected rooms, environmental puzzles and a ten-minute time-loop structure.',
    ctaLabel: 'Play / View Game',
    url: 'https://2b2games.itch.io/', // Editable Red Room itch.io URL
    media: [
      {
        id: 'rr-corridor',
        label: 'The Red Door',
        caption: 'Circular ceiling lights guiding the eye down a pitch-black corridor straight to the red door.',
        type: 'image',
        src: redRoomCorridorImg,
        fit: 'contain',
        alt: 'Dark corridor lined with circular recessed ceiling lights leading straight to a stark red door',
      },
      {
        id: 'rr-monitors',
        label: 'Monitor Room',
        caption: 'Red-lit surveillance room with exposed ceiling cables and rows of facing displays between locked doors.',
        type: 'image',
        src: redRoomMonitorsImg,
        fit: 'contain',
        alt: 'Dark tiled room bathed in red overhead fluorescent light with hanging cables and monitors facing away between two white doors',
      },
      {
        id: 'rr-kitchen',
        label: 'Kitchen Room',
        caption: 'Quiet green-walled kitchen lit by stark strip lights, holding environmental clues and a glowing oven.',
        type: 'image',
        src: redRoomKitchenImg,
        fit: 'contain',
        alt: 'Moody green-walled kitchen under bright linear ceiling lights with an open book and fruit on the island counter, glowing oven, and closed white door',
      },
      {
        id: 'rr-video',
        label: 'Gameplay Video',
        caption: 'Red Room gameplay footage on YouTube.',
        type: 'video',
        videoUrl: 'https://youtu.be/IYPgbjiZUoU?si=lhLx74JLKfQl7Lii',
        alt: 'Red Room YouTube gameplay video',
      },
    ],
    implementedSystems: [
      '10-minute time-loop framework',
      'Repeated runs with run-specific dialogue',
      'Random room swapping between runs',
      'Interconnected room progression',
      'Multi-step puzzles involving generators, keys and locked areas',
      'Environmental clues and bomb defusal',
      'Inventory and journal systems',
      'Dialogue and subtitle systems',
      'Multi-profile save system',
      'UI implementation and interaction systems',
      'Lighting, performance optimization, debugging and release testing',
    ],
    summaryBullets: [
      '10-minute time-loop framework with run-specific dialogue and random room swapping',
      'Multi-step environmental puzzles involving generators, keys, locked areas, and bomb defusal',
      'Inventory, journal, subtitle, and multi-profile save systems built in Unity (C#)',
      'Lighting, performance optimization, debugging, and public release testing on itch.io',
    ],
  },
  {
    id: 'project-p',
    number: '02',
    title: 'Project P',
    statusLabel: 'In Development',
    statusKey: 'in-development',
    genre: '2D Fantasy Metroidvania',
    engineOrPlatform: 'Unity',
    platformKey: 'unity',
    releaseNote: 'Ongoing development',
    description:
      'An original fantasy Metroidvania focused on expressive movement, combat mechanics, exploration and immersive worldbuilding.',
    note: 'Active development build — core traversal, combat, enemy, and status-effect foundations are implemented while world content, art, and levels continue to evolve.',
    ctaLabel: 'Follow on itch.io',
    url: 'https://2b2games.itch.io/',
    media: [],
    systemGroups: [
      {
        title: 'Player Movement',
        items: [
          'Walking and jumping',
          'Double jump',
          'Ground and aerial dash',
          'Wall cling and wall jump',
          'Rope swing and zipline',
          'Rope hook mechanics',
          'Teleportation',
          'Pogo mechanics',
        ],
      },
      {
        title: 'Combat System',
        items: [
          'Three-hit attack combo',
          'Upward and downward attacks',
          'Configurable attack damage and timing',
          'Hit detection and enemy knockback',
        ],
      },
      {
        title: 'Enemy Systems',
        items: [
          'Ground-based enemies',
          'Flying enemies',
          'Different enemy attack behaviours',
          'Adaptive enemy behaviour concepts',
        ],
      },
      {
        title: 'Status Effects',
        items: ['Poison', 'Fire', 'Electricity', 'Shadow and additional effects'],
      },
      {
        title: 'Projectile Systems',
        items: [
          'Multiple projectile types',
          'Different projectile patterns',
          'Reusable systems for enemy attacks',
        ],
      },
      {
        title: 'World & Level Design',
        items: [
          'Original fantasy worldbuilding',
          'Biome and environment planning',
          'Map development using LDtk',
          'Exploration and progression design',
        ],
      },
    ],
    summaryBullets: [
      'Expressive 2D movement controller: double jump, dash, wall cling/jump, rope swing, zipline, hook, teleport, and pogo',
      'Three-hit combo melee combat with directional upward/downward strikes, hit detection, and knockback',
      'Ground and flying enemy frameworks paired with reusable projectile and status-effect systems',
      'Ongoing biome planning and interconnected world mapping using LDtk',
    ],
  },
  {
    id: 'inevitable-hero',
    number: '03',
    title: 'The Inevitable Hero',
    statusLabel: 'Completed Browser Game',
    statusKey: 'completed',
    genre: 'Anti-Platformer Puzzle Game',
    engineOrPlatform: 'HTML Browser Game',
    platformKey: 'browser',
    releaseNote: 'Open source on GitHub',
    description:
      "An unconventional anti-platformer where the player controls the hero's path by dragging and dropping obstacles into the environment.",
    ctaLabel: 'View Source',
    url: 'https://github.com/Akash-sudo-ai/The_Inevitable_Hero',
    media: [
      {
        id: 'ih-day',
        label: 'Daytime Stage',
        caption: 'Daytime anti-platformer stage with the hero starting out beneath an overhanging obstacle.',
        type: 'image',
        src: inevitableHeroDayImg,
        fit: 'contain',
        alt: 'Minimalist daytime 2D platformer stage with a white stick-figure hero, yellow sun, cloud, orange ceiling pillar, and brown platforms',
      },
      {
        id: 'ih-night',
        label: 'Nighttime Stage',
        caption: 'Nighttime word-platform stage where the hero tries to cross platforms reading "He cannot stopped."',
        type: 'image',
        src: inevitableHeroNightImg,
        fit: 'contain',
        alt: 'Minimalist starry night 2D platformer stage with moon, cloud, stick-figure hero saying "I can\'t see!", red ledge, and word platforms reading He, cannot, and stopped.',
      },
    ],
    implementedSystems: [
      'Drag-and-drop obstacle placement mechanics',
      'Autonomous hero movement and collision response',
      'Puzzle level progression directly in the browser',
      'Built cleanly with HTML, CSS, and JavaScript',
    ],
    summaryBullets: [
      'Unconventional anti-platformer built for the web browser using HTML, CSS, and JavaScript',
      'Players place and manipulate obstacles in real time to steer the hero through each stage',
    ],
  },
];

export type SchematicKind =
  | 'timeloop'
  | 'roomswap'
  | 'puzzle'
  | 'inventory'
  | 'lighting'
  | 'movement'
  | 'combat'
  | 'enemy'
  | 'projectile'
  | 'status'
  | 'leveldesign';

export interface ArcadeSystem {
  id: string;
  number: string;
  title: string;
  project: 'Red Room' | 'Project P';
  status: string;
  shortDesc: string;
  explanation: string;
  implementationDetails: string[];
  schematic: SchematicKind;
  previewImage?: string;
  previewCaption: string;
}

export const ARCADE_SYSTEMS: ArcadeSystem[] = [
  {
    id: 'time-loop-framework',
    number: '01',
    title: 'Time Loop Framework',
    project: 'Red Room',
    status: 'Released',
    shortDesc: 'Ten-minute countdown architecture coordinating resets, persistence, and run-specific narrative cues.',
    explanation:
      'Drives the core tension of Red Room by counting down ten real-time minutes per run. When the timer expires or the loop resets, the game restores puzzle states while carrying over run counters so dialogue and events react to previous attempts.',
    implementationDetails: [
      'Central timer controller tracking remaining run duration and triggering reset sequences cleanly',
      'Run-count persistence separating temporary world state from cross-loop memory',
      'Hook system allowing dialogue lines and environmental triggers to adapt by iteration number',
      'Clean scene teardown and state initialization preventing leftover references across loops',
    ],
    schematic: 'timeloop',
    previewImage: redRoomCorridorImg,
    previewCaption: 'Red Room corridor approaching the central red door.',
  },
  {
    id: 'random-room-swapping',
    number: '02',
    title: 'Random Room Swapping',
    project: 'Red Room',
    status: 'Released',
    shortDesc: 'Dynamic layout reshuffling that re-routes interconnected doors between consecutive runs.',
    explanation:
      'Prevents players from relying purely on memorized paths across runs by reorganizing room connections while preserving solvability and clue coherence throughout the facility.',
    implementationDetails: [
      'Connection mapping between room entry and exit nodes reassigned at run initialization',
      'Validation rules keeping mandatory puzzle dependencies reachable from start rooms',
      'Consistent transition triggers updating player placement and ambient room states',
      'Designed to pair naturally with the ten-minute loop to sustain suspense and replayability',
    ],
    schematic: 'roomswap',
    previewImage: redRoomCorridorImg,
    previewCaption: 'Interconnected doorways linking rooms across consecutive runs.',
  },
  {
    id: 'puzzle-interaction-systems',
    number: '03',
    title: 'Puzzle and Interaction Systems',
    project: 'Red Room',
    status: 'Released',
    shortDesc: 'Modular interactables driving generators, locked doors, keys, clues, and bomb defusal.',
    explanation:
      'Provides a unified interaction framework for inspecting clues, picking up items, operating switches, powering generators, unlocking restricted rooms, and completing multi-step bomb defusal puzzles.',
    implementationDetails: [
      'Shared interaction interface unifying raycast prompts, hover feedback, and trigger actions',
      'Dependency chains connecting power generators, key items, and locked doors',
      'Environmental storytelling clues integrated directly into puzzle progression',
      'Timed bomb defusal sequence tying together knowledge gathered across interconnected rooms',
    ],
    schematic: 'puzzle',
    previewImage: redRoomKitchenImg,
    previewCaption: 'Kitchen environment with interactive props and environmental clues.',
  },
  {
    id: 'inventory-save-systems',
    number: '04',
    title: 'Inventory and Save Systems',
    project: 'Red Room',
    status: 'Released',
    shortDesc: 'Item management, journal tracking, subtitle flow, and multi-profile save persistence.',
    explanation:
      'Tracks collected keys and clues inside a structured inventory and journal while supporting dialogue subtitles and separate player save profiles for clean replay and testing.',
    implementationDetails: [
      'Inventory storage mapping collected items to puzzle checks and UI slots',
      'Readable journal log organizing discovered environmental notes and clues',
      'Dialogue and synchronized subtitle presenter reacting to run state',
      'Multi-profile save system isolating progress across independent player slots',
    ],
    schematic: 'inventory',
    previewImage: redRoomKitchenImg,
    previewCaption: 'Environmental clues, open book, and interactive objects in Red Room.',
  },
  {
    id: 'lighting-atmosphere',
    number: '05',
    title: 'Lighting and Atmosphere',
    project: 'Red Room',
    status: 'Released',
    shortDesc: 'Mood-driven crimson lighting, silhouette clarity, and frame-rate conscious optimization.',
    explanation:
      'Uses stark shadow contrast and focused emergency lighting to establish psychological tension without sacrificing visual readability around interactive props or runtime performance.',
    implementationDetails: [
      'Focused crimson practical lights guiding player attention toward key doors and interactables',
      'Deliberate dark-to-light framing balancing horror atmosphere with clear navigation',
      'Performance profiling and lighting adjustments carried out during pre-release testing',
      'Verified across iterative playtests and final itch.io release builds',
    ],
    schematic: 'lighting',
    previewImage: redRoomMonitorsImg,
    previewCaption: 'Overhead red tube lighting and shadow contrast in the monitor room.',
  },
  {
    id: 'player-movement-controller',
    number: '06',
    title: 'Player Movement Controller',
    project: 'Project P',
    status: 'In Development',
    shortDesc: 'Responsive 2D traversal suite with dash, wall physics, rope swinging, zipline, teleport, and pogo.',
    explanation:
      'Built to make moving through Project P feel expressive and deliberate. Combines crisp grounded platforming with layered aerial traversal tools unlocked across exploration.',
    implementationDetails: [
      'Core walk, jump, double jump, ground dash, and aerial dash handling',
      'Wall cling detection and directional wall jump launches',
      'Rope hook latching, momentum-driven rope swinging, and zipline traversal',
      'Short-range teleportation and downward attack pogo bounce mechanics',
    ],
    schematic: 'movement',
    previewCaption: 'Project P is still in development — gameplay media will be shared once builds are ready.',
  },
  {
    id: 'combat-system',
    number: '07',
    title: 'Combat System',
    project: 'Project P',
    status: 'In Development',
    shortDesc: 'Three-hit melee combo with upward/downward strikes, tunable timing, hit detection, and knockback.',
    explanation:
      'Delivers snappy 2D melee combat focused on spacing, rhythmic combo chaining, and aerial positioning through directional strikes and knockback response.',
    implementationDetails: [
      'Three-hit combo chain with configurable timing windows and attack damage values',
      'Upward and downward directional attacks supporting combat and pogo traversal',
      'Reliable hit detection resolving collisions cleanly against active enemy hurtboxes',
      'Configurable knockback impulses giving strikes tactile visual weight',
    ],
    schematic: 'combat',
    previewCaption: 'Project P is still in development — combat footage will be shared once builds are ready.',
  },
  {
    id: 'enemy-behaviour',
    number: '08',
    title: 'Enemy Behaviour',
    project: 'Project P',
    status: 'In Development',
    shortDesc: 'Ground and flying enemy templates with varied attack routines and adaptive behaviour concepts.',
    explanation:
      'Provides reusable foundations for distinct enemy archetypes patrolling caverns and aerial ruins, giving each encounter recognizable tells and varied combat pacing.',
    implementationDetails: [
      'Separate navigation and state logic for ground-based and flying enemy archetypes',
      'Configurable attack behaviour routines suited to melee and ranged threats',
      'Integration with hit detection, knockback, and status effect receivers',
      'Ongoing prototyping of adaptive enemy behaviour concepts during development',
    ],
    schematic: 'enemy',
    previewCaption: 'Project P is still in development — enemy showcase media will be added later.',
  },
  {
    id: 'projectile-systems',
    number: '09',
    title: 'Projectile Systems',
    project: 'Project P',
    status: 'In Development',
    shortDesc: 'Reusable launcher architecture supporting multiple projectile types and attack patterns.',
    explanation:
      'Decouples projectile behaviour from individual enemies so new ranged attacks, spreads, and rhythmic patterns can be authored and tuned rapidly across encounters.',
    implementationDetails: [
      'Reusable projectile base supporting varied speeds, trajectories, and collision behaviors',
      'Pattern-driven firing setups enabling single shots, spreads, and timed volleys',
      'Clean hook-in for status effect payloads such as fire, poison, or electricity',
      'Built to serve both current enemies and future boss encounter prototypes',
    ],
    schematic: 'projectile',
    previewCaption: 'Project P is still in development — projectile showcase media will be added later.',
  },
  {
    id: 'status-effects',
    number: '10',
    title: 'Status Effects',
    project: 'Project P',
    status: 'In Development',
    shortDesc: 'Modular affliction framework covering poison, fire, electricity, shadow, and future effects.',
    explanation:
      'Allows combat attacks, traps, and projectiles to apply timed or reactive gameplay modifiers without hardcoding effect logic inside every entity script.',
    implementationDetails: [
      'Poison and fire effects supporting ongoing damage-over-time pacing',
      'Electricity and shadow afflictions designed for distinct tactical disruption',
      'Extensible effect architecture allowing additional elemental types to plug in cleanly',
      'Consistent application flow shared between melee weapons, enemies, and projectiles',
    ],
    schematic: 'status',
    previewCaption: 'Project P is still in development — status effect visuals will be shared later.',
  },
  {
    id: 'level-design-worldbuilding',
    number: '11',
    title: 'Level Design and Worldbuilding',
    project: 'Project P',
    status: 'In Development',
    shortDesc: 'Original fantasy lore, biome architecture, progression flow, and interconnected LDtk mapping.',
    explanation:
      'Connects Project P’s visual identity with spatial design — planning how biomes, secrets, vertical shortcuts, and ability-gated routes unfold as the player explores.',
    implementationDetails: [
      'Original fantasy worldbuilding guiding architectural tone and biome identity',
      'Map authoring and room layout iteration powered by LDtk',
      'Progression pacing aligned with traversal unlocks such as rope hook, double jump, and teleport',
      'Iterative playtesting to balance readability, risk-reward loops, and exploration flow',
    ],
    schematic: 'leveldesign',
    previewCaption: 'Project P is still in development — world and level media will be shared later.',
  },
];

export const ABOUT = {
  name: 'Akash Anil',
  professionalTitle: 'Junior Game Developer · Unity Developer · Game Designer',
  summary:
    'Computer Science and Design Engineering student and indie game developer with hands-on experience building and releasing a Unity-based 3D game. Practical experience in C#, gameplay programming, puzzle and level design, player mechanics, UI systems, debugging and iterative testing. Interested in creating engaging gameplay experiences and contributing to collaborative game development teams.',
  philosophy:
    'I enjoy the process of turning ideas into playable experiences. For me, game development is a continuous process of experimentation, problem-solving, testing and refinement. I believe in quality over quantity and building experiences that players remember.',
  ambition:
    'Long-term, my ambition is to establish my own independent game studio — crafting distinctive, systems-driven worlds with an emphasis on atmosphere, tight feel, and lasting craft.',
};

export interface SkillGroup {
  id: string;
  title: string;
  categoryLabel: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    categoryLabel: 'Languages',
    items: ['C', 'C#', 'HTML', 'PHP', 'Java'],
  },
  {
    id: 'databases',
    title: 'Databases',
    categoryLabel: 'Data & Systems',
    items: ['MySQL', 'DBMS'],
  },
  {
    id: 'game-dev',
    title: 'Game Development',
    categoryLabel: 'Engineering',
    items: [
      'Unity',
      '2D and 3D gameplay systems',
      'Player controllers',
      'Physics and collision handling',
    ],
  },
  {
    id: 'game-design',
    title: 'Game Design',
    categoryLabel: 'Design',
    items: [
      'Level design',
      'Puzzle design',
      'Combat mechanics',
      'Progression systems',
      'Playtesting',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    categoryLabel: 'Workflow',
    items: ['Visual Studio', 'Visual Studio Code', 'LDtk', 'GitHub'],
  },
];

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Design Engineering',
  institution: 'Government Engineering College, Kozhikode',
  expectedGraduation: '2028',
  timeline: [
    {
      period: 'Ongoing',
      title: 'B.Tech in Computer Science and Design Engineering',
      subtitle: 'Government Engineering College, Kozhikode',
      detail: 'Balancing core computer science fundamentals with independent Unity game development, design systems, and iterative prototyping.',
    },
    {
      period: 'Released',
      title: 'Red Room — Solo Unity Release',
      subtitle: 'Published on itch.io',
      detail: 'Built and shipped a first-person psychological puzzle thriller featuring a 10-minute time loop, dynamic room swapping, and multi-profile saves.',
    },
    {
      period: 'Current Focus',
      title: 'Project P — 2D Fantasy Metroidvania',
      subtitle: 'In active development',
      detail: 'Expanding player traversal, melee combat, enemy AI, projectiles, status effects, and LDtk world maps.',
    },
    {
      period: 'Expected 2028',
      title: 'Graduation & Studio Path',
      subtitle: 'Independent Game Development',
      detail: 'Working toward joining collaborative game teams while growing toward launching an independent game studio.',
    },
  ],
};

export interface StrengthItem {
  id: string;
  code: string;
  title: string;
  description: string;
}

export const CORE_STRENGTHS: StrengthItem[] = [
  {
    id: 'problem-solving',
    code: '01',
    title: 'Independent problem-solving',
    description: 'Diagnosing gameplay bugs, edge cases, and architectural bottlenecks through structured testing.',
  },
  {
    id: 'systems-thinking',
    code: '02',
    title: 'Gameplay systems thinking',
    description: 'Connecting movement, combat, puzzles, and UI into cohesive, reusable rulesets.',
  },
  {
    id: 'creative-design',
    code: '03',
    title: 'Creative game design',
    description: 'Designing memorable concepts like ten-minute room-swapping loops and anti-platformer controls.',
  },
  {
    id: 'debugging-testing',
    code: '04',
    title: 'Debugging and testing',
    description: 'Refining builds from early prototypes to stable, playable releases.',
  },
  {
    id: 'iterative-dev',
    code: '05',
    title: 'Iterative development',
    description: 'Building fast prototypes, gathering playtest insights, and tightening game feel each cycle.',
  },
  {
    id: 'collaboration',
    code: '06',
    title: 'Team communication and collaboration',
    description: 'Documenting systems clearly and working openly toward shared creative goals.',
  },
];

export const NAV_LINKS = [
  { id: 'projects', label: 'Worlds' },
  { id: 'arcade', label: 'Arcade' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export interface StageCheckpoint {
  id: string;
  number: string;
  label: string;
}

export const STAGES: StageCheckpoint[] = [
  { id: 'top', number: '01', label: 'Intro' },
  { id: 'projects', number: '02', label: 'Worlds' },
  { id: 'arcade', number: '03', label: 'Arcade' },
  { id: 'about', number: '04', label: 'About' },
  { id: 'skills', number: '05', label: 'Skills' },
  { id: 'contact', number: '06', label: 'Contact' },
];
