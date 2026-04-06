// ─── Personal Info ───────────────────────────────────────────────────────────
export const personal = {
  name: 'Akshay Boya',
  role: 'Senior Frontend Engineer',
  tagline: 'Building high-performance OTT apps for Smart TVs, mobile & web.',
  location: 'Hyderabad, India',
  email: 'akshay151248@gmail.com',
  phone: '+91 7036006307',
  linkedin: 'https://www.linkedin.com/in/akshay-boya-a8b724151/',
  github: 'https://github.com/Akshay151248?tab=repositories',
  summary:
    'Frontend Developer with 4+ years of experience delivering high-performance OTT applications across React.js, React Native, and Lightning JS — deployed to Smart TVs, Set-Top Boxes, mobile, and web. Deep expertise in TypeScript, Redux Toolkit, REST API integration, and cross-device UI optimisation. Track record of architecting scalable component systems, integrating analytics pipelines, and boosting streaming performance across low-end and high-end device categories.',
}

// ─── Skills ──────────────────────────────────────────────────────────────────
export const skillGroups = [
  {
    category: 'Languages & Frameworks',
    skills: ['JavaScript', 'TypeScript', 'React.js', 'React Native', 'Lightning JS'],
  },
  {
    category: 'State Management',
    skills: ['Redux', 'Redux Toolkit', 'Context API'],
  },
  {
    category: 'Streaming & Media',
    skills: ['DASH', 'HLS', 'SSAI', 'CSAI', 'DRM', 'Bitmovin Player', 'WebSockets'],
  },
  {
    category: 'Analytics & Tracking',
    skills: ['Firebase', 'AppsFlyer', 'Google Analytics 4'],
  },
  {
    category: 'UI & Design',
    skills: ['HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design', 'RTL', 'Performance Optimisation'],
  },
  {
    category: 'DevTools & Platforms',
    skills: ['Git', 'GitHub', 'Bitbucket', 'Azure Repos', 'Android Studio', 'VS Code', 'Cursor AI', 'Copilot'],
  },
  {
    category: 'Testing',
    skills: ['Jest'],
  },
]

// ─── Experience ───────────────────────────────────────────────────────────────
export const experience = [
  {
    id: 'tata-elxsi',
    company: 'Tata Elxsi',
    role: 'Senior Engineer',
    period: 'Present',
    location: 'Hyderabad, India',
    points: [
      'Engineered and shipped React.js + Redux OTT features serving large-scale end-users across web and mobile, maintaining responsive UI performance on mid-range Android devices.',
      'Resolved production incidents with root-cause fixes, improving app crash-free rate and overall stability across multiple device categories.',
      'Integrated Firebase Analytics and AppsFlyer event tracking across multiple user journeys, enabling data-driven decisions that improved content discovery engagement.',
      'Optimised bundle size and lazy-loading strategy, reducing initial load time on low-bandwidth networks.',
    ],
  },
  {
    id: 'tv2z-se',
    company: 'TV2Z',
    role: 'Software Engineer',
    period: '2022 – 2023',
    location: 'Hyderabad, India',
    points: [
      'Led end-to-end OTT app development in Lightning JS and JavaScript for multiple live products deployed across STB and Smart TV platforms.',
      'Delivered a cross-platform Lightning JS framework enabling a single codebase across STBs and Smart TVs, eliminating multiple separate codebases.',
      'Built Electronic Program Guide (EPG) with sub-100ms channel-switch latency — received the TV2Z Budding Star Award 2022.',
      'Implemented SSAI/CSAI ad insertion pipelines and HLS/DASH player controls including subtitles, multi-audio, and quality ladders.',
      'Refactored legacy codebase to MVC architecture, reducing defect escape rate and cutting new-engineer onboarding time.',
    ],
  },
  {
    id: 'tv2z-intern',
    company: 'TV2Z',
    role: 'JavaScript Developer Intern',
    period: '2021 – 2022',
    location: 'Hyderabad, India',
    points: [
      'Built a Lightning JS music streaming app from scratch with custom carousel, animations, and linear channel playback components still in production use.',
      'Developed reusable UI components adopted across subsequent product lines, saving significant engineering hours.',
    ],
  },
]

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 'starzplay',
    title: 'STARZPLAY',
    subtitle: 'Premium OTT Platform',
    tech: ['React.js', 'Redux', 'TypeScript', 'Bitmovin Player', 'DRM', 'REST APIs'],
    description:
      'Premium OTT streaming platform with advanced player integration. Built RTL layout support, Zapper channel-switching experience, DRM-protected playback flows, and AVOD ad transitions.',
    points: [
      'Integrated & optimised Bitmovin player for seamless live and VOD playback.',
      'Implemented DRM and stream selection covering token-based, DRM-protected, and free-play content.',
      'Built full RTL layout support across the player and all UI surfaces.',
      'Delivered the Zapper experience — in-player live channel switching overlay.',
      'Drove performance optimisation and rendering improvements across player components.',
    ],
    color: '#c8fa5f',
    link: null,
  },
  {
    id: 'supersports',
    title: 'Supersports Web',
    subtitle: 'Sports Streaming Platform',
    tech: ['React.js', 'Redux', 'TypeScript', 'REST APIs'],
    description:
      'Sports content streaming web application. Delivered pixel-perfect footer component and a full end-to-end search feature from UI to API integration.',
    points: [
      'Implemented footer from scratch with pixel-perfect accuracy across all screen sizes.',
      'Built the search feature end-to-end — UI implementation to REST API integration.',
      'Delivered smooth and responsive search experience aligned with design requirements.',
    ],
    color: '#5fc8fa',
    link: null,
  },
  {
    id: 'mydstv',
    title: 'MyDStv-Streama',
    subtitle: 'STB & Smart TV App',
    tech: ['Lightning JS', 'Stream RDK', 'STB', 'REST APIs'],
    description:
      'Set-Top Box streaming application built with Lightning JS. Contributed to My Stuff personalisation feature and delivered a fast search experience on STB hardware.',
    points: [
      'Worked on My Stuff feature — personalised content management for users.',
      'Built search feature with full REST API integration for fast content discovery on STB.',
      'Resolved all critical and blocker issues post-release, ensuring high stability on STB platform.',
    ],
    color: '#fa5fc8',
    link: null,
  },
  {
    id: 'music-app',
    title: 'Lightning JS Music App',
    subtitle: 'Streaming App from Scratch',
    tech: ['Lightning JS', 'JavaScript', 'Custom Components'],
    description:
      'Built a full music streaming app from scratch for TV/STB platforms with custom carousel, animations, and linear channel playback — still in production use.',
    points: [
      'Custom carousel and animation components built from zero.',
      'Linear channel playback integrated end-to-end.',
      'Reusable components adopted across subsequent product lines.',
    ],
    color: '#fa8c5f',
    link: null,
  },
  {
    id: 'epg',
    title: 'Electronic Program Guide',
    subtitle: 'Sub-100ms Channel Switching',
    tech: ['Lightning JS', 'JavaScript', 'WebSockets', 'REST APIs'],
    description:
      'High-performance EPG for Smart TV/STB with sub-100ms channel-switch latency. Won the TV2Z Budding Star Award 2022 for outstanding innovation on this feature.',
    points: [
      'Sub-100ms channel-switch latency on STB hardware.',
      'Won TV2Z Budding Star Award 2022 for this feature.',
      'Integrated live channel data with real-time schedule updates.',
    ],
    color: '#a05ffa',
    link: null,
  },
]

// ─── Achievements ─────────────────────────────────────────────────────────────
export const achievements = [
  {
    title: 'TV2Z Budding Star Award',
    year: '2022',
    desc: 'Recognised for EPG feature delivery and Lightning JS innovation.',
  },
  {
    title: 'IoT Workshop with Arduino',
    year: '',
    desc: 'IBM Groups — hands-on IoT prototyping and embedded systems.',
  },
  {
    title: 'Web Development with Flask',
    year: '',
    desc: 'APSSDC — full-stack web development fundamentals.',
  },
  {
    title: 'MIT App Inventor Workshop',
    year: '',
    desc: 'Mobile application prototyping and design.',
  },
  {
    title: 'Chegg Expert',
    year: '',
    desc: 'Solved computer science problems with high accuracy.',
  },
]

// ─── Education ────────────────────────────────────────────────────────────────
export const education = {
  degree: 'B.Tech — Computer Science & Engineering',
  institution: 'RGUKT IIIT Nuzvid',
  fullName: 'Rajiv Gandhi University of Knowledge Technologies',
  location: 'Andhra Pradesh, India',
}
