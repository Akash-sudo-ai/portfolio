import heroCitadelImg from '../assets/images/hero_pixel_citadel_1798221930590.jpg';
import redRoomMainImg from '../assets/images/project_red_room_1798221930954.jpg';
import redRoomAltImg from '../assets/images/project_red_room_alt_1798221930403.jpg';
import penamoraMainImg from '../assets/images/project_penamora_1798221932773.jpg';
import penamoraCombatImg from '../assets/images/project_penamora_combat_1798221931677.jpg';
import inevitableHeroImg from '../assets/images/project_inevitable_hero_1798221932846.jpg';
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
  currentlyBuilding: 'Penamora',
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
        id: 'rr-1',
        label: 'Chamber 07',
        caption: 'Key-and-generator puzzle room bathed in emergency crimson lighting under the 10-minute clock.',
        type: 'image',
        src: redRoomMainImg,
        alt: 'Pixel-art illustration of Red Room chamber with red overhead emergency light, locked steel door, generator, wall clock, desk journal, and brass key',
      },
      {
        id: 'rr-2',
        label: 'Shifting Corridor',
        caption: 'Interconnected steel doors and control panels reorganized dynamically between runs.',
        type: 'image',
        src: redRoomAltImg,
        alt: 'Pixel-art illustration of Red Room dark steel corridor lined with vault doors, red lamps, and electrical terminal',
      },
      {
        id: 'rr-video',
        label: 'Gameplay Reel Slot',
        caption: 'Replaceable gameplay trailer placeholder. Drop your YouTube embed or MP4 recording in src/data/portfolioData.ts.',
        type: 'video-placeholder',
        src: redRoomMainImg,
        alt: 'Red Room gameplay reel preview placeholder',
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
    id: 'penamora',
    number: '02',
    title: 'Penamora',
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
    media: [
      {
        id: 'pn-1',
        label: 'Subterranean Ruins',
        caption: 'Atmospheric biome study — ancient arches, crimson ivy, and suspended grapple routes.',
        type: 'image',
        src: penamoraMainImg,
        alt: 'Pixel-art 2D Metroidvania scene showing a cloaked wanderer standing before ancient stone temple ruins draped in red ivy and hanging ropes',
      },
      {
        id: 'pn-2',
        label: 'Combat & Zipline',
        caption: 'Mid-air slash arc prototype against winged enemies beneath an angled zipline route.',
        type: 'image',
        src: penamoraCombatImg,
        alt: 'Pixel-art 2D action platformer combat scene with cloaked knight slashing a winged shadow creature beneath a zipline',
      },
      {
        id: 'pn-video',
        label: 'Devlog Clip Slot',
        caption: 'Replaceable development footage placeholder for movement and combat showcase reels.',
        type: 'video-placeholder',
        src: penamoraCombatImg,
        alt: 'Penamora devlog clip preview placeholder',
      },
    ],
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
        id: 'ih-1',
        label: 'Placement Chamber',
        caption: 'Drag-and-drop crates, springs, and traps onto the grid to guide a relentlessly marching hero.',
        type: 'image',
        src: inevitableHeroImg,
        alt: 'Pixel-art side-scrolling anti-platformer chamber with tiny knight marching toward a doorway while wooden crates, spring pad, and red spikes sit ready',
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
  project: 'Red Room' | 'Penamora';
  status: string;
  shortDesc: string;
  explanation: string;
  implementationDetails: string[];
  schematic: SchematicKind;
  previewImage: string;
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
    previewImage: redRoomMainImg,
    previewCaption: 'Red Room loop countdown environment and reset anchor.',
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
    previewImage: redRoomAltImg,
    previewCaption: 'Interconnected vault corridor with dynamically linked doorways.',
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
    previewImage: redRoomMainImg,
    previewCaption: 'Generator wiring feeding locked chamber access and clue props.',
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
    previewImage: redRoomMainImg,
    previewCaption: 'Journal, key items, and desk clue placement in Red Room.',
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
    previewImage: redRoomAltImg,
    previewCaption: 'Directional lamp falloff and shadow separation in corridor tests.',
  },
  {
    id: 'player-movement-controller',
    number: '06',
    title: 'Player Movement Controller',
    project: 'Penamora',
    status: 'In Development',
    shortDesc: 'Responsive 2D traversal suite with dash, wall physics, rope swinging, zipline, teleport, and pogo.',
    explanation:
      'Built to make moving through Penamora feel expressive and deliberate. Combines crisp grounded platforming with layered aerial traversal tools unlocked across exploration.',
    implementationDetails: [
      'Core walk, jump, double jump, ground dash, and aerial dash handling',
      'Wall cling detection and directional wall jump launches',
      'Rope hook latching, momentum-driven rope swinging, and zipline traversal',
      'Short-range teleportation and downward attack pogo bounce mechanics',
    ],
    schematic: 'movement',
    previewImage: penamoraMainImg,
    previewCaption: 'Subterranean cavern environment built around rope swings and vertical climbs.',
  },
  {
    id: 'combat-system',
    number: '07',
    title: 'Combat System',
    project: 'Penamora',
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
    previewImage: penamoraCombatImg,
    previewCaption: 'Mid-air directional slash arc and impact feedback prototype.',
  },
  {
    id: 'enemy-behaviour',
    number: '08',
    title: 'Enemy Behaviour',
    project: 'Penamora',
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
    previewImage: penamoraCombatImg,
    previewCaption: 'Winged aerial enemy engagement within vertical ruin geometry.',
  },
  {
    id: 'projectile-systems',
    number: '09',
    title: 'Projectile Systems',
    project: 'Penamora',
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
    previewImage: penamoraCombatImg,
    previewCaption: 'Ranged threat patterns interacting with dash and pogo spacing.',
  },
  {
    id: 'status-effects',
    number: '10',
    title: 'Status Effects',
    project: 'Penamora',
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
    previewImage: penamoraMainImg,
    previewCaption: 'Elemental effects built to complement Penamora fantasy biomes.',
  },
  {
    id: 'level-design-worldbuilding',
    number: '11',
    title: 'Level Design and Worldbuilding',
    project: 'Penamora',
    status: 'In Development',
    shortDesc: 'Original fantasy lore, biome architecture, progression flow, and interconnected LDtk mapping.',
    explanation:
      'Connects Penamora’s visual identity with spatial design — planning how biomes, secrets, vertical shortcuts, and ability-gated routes unfold as the player explores.',
    implementationDetails: [
      'Original fantasy worldbuilding guiding architectural tone and biome identity',
      'Map authoring and room layout iteration powered by LDtk',
      'Progression pacing aligned with traversal unlocks such as rope hook, double jump, and teleport',
      'Iterative playtesting to balance readability, risk-reward loops, and exploration flow',
    ],
    schematic: 'leveldesign',
    previewImage: penamoraMainImg,
    previewCaption: 'Interconnected cavern chambers planned across biome layers.',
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
      title: 'Penamora — 2D Fantasy Metroidvania',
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
