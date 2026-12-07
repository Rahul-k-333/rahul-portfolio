const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`;
import {
  Code2,
  Cpu,
  Layers,
  Database,
  Brain,
  Wrench,
  Trophy,
  Medal,
  BarChart3,
  GraduationCap,
  Binary,
  Boxes,
  Puzzle,
  Bug,
  Network,
} from 'lucide-react';

/* ────────────────────────────────────────────────
   PROFILE  (edit everything below in one place)
   ──────────────────────────────────────────────── */
export const profile = {
  name: 'Rahul K',
  initials: 'RK',
  role: 'Full-Stack Developer | AI/ML Enthusiast',
  title: 'B.Tech Information Technology Student',
  tagline: 'Building Intelligent Solutions Through Code.',
  heroDescription:
    "I'm a B.Tech Information Technology student passionate about full-stack development, problem-solving, and AI/ML. I enjoy transforming ideas into practical, user-friendly applications.",
  email: 'rahulrahulk333@gmail.com',
  phone: '+91-9843665074',
  location: 'Chennai, India',
  linkedin: 'https://www.linkedin.com/in/rahul-k-333/',
  github: 'https://github.com/Rahul-k-333',
  // Put your resume PDF inside /public and keep this path in sync.
  resumeUrl: asset('resume.pdf'),
  // Optional: place a photo at /public/profile.jpg and set to '/profile.jpg'.
  profileImage: asset('profile.jpeg'),
  availability: 'Open to Opportunities',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' }, // <-- Moved up
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
export const about = {
  paragraphs: [
    "I'm an Information Technology student with a strong foundation in Data Structures, Algorithms, Object-Oriented Programming, and software development. I have hands-on experience building full-stack applications using React, Node.js, Express, MongoDB, and REST APIs.",
    "I'm also interested in Artificial Intelligence and Machine Learning, particularly in developing practical solutions that solve real-world problems. I have solved 1000+ programming problems on SkillRack and 100+ problems on LeetCode, and I continuously work on improving my technical knowledge and building meaningful projects.",
  ],
  stats: [
    { value: '1000+', label: 'SkillRack Problems' },
    { value: '100+', label: 'LeetCode Problems' },
    { value: '3+', label: 'Projects' },
    { value: '8.30', label: 'CGPA' },
  ],
};

/* ────────────────────────────────────────────────
   SKILLS
   ──────────────────────────────────────────────── */
export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    accent: 'from-violet-500/25 to-fuchsia-500/10',
    skills: [
      { name: 'Java',       iconName: 'SiJava',       color: '#F89820' },
      { name: 'Python',     iconName: 'SiPython',     color: '#3776AB' },
      { name: 'JavaScript', iconName: 'SiJavascript', color: '#F7DF1E' },
      { name: 'TypeScript', iconName: 'SiTypescript', color: '#3178C6' },
      { name: 'HTML',       iconName: 'SiHtml5',      color: '#E34F26' },
      { name: 'CSS',        iconName: 'SiCss3',       color: '#1572B6' },
    ],
  },
  {
    title: 'Core Computer Science',
    icon: Cpu,
    accent: 'from-blue-500/25 to-cyan-500/10',
    skills: [
      { name: 'Data Structures & Algorithms', iconName: 'SiThealgorithms', color: '#8b5cf6', lucide: Binary },
      { name: 'Object-Oriented Programming',  iconName: '',                color: '#3b82f6', lucide: Boxes },
      { name: 'Problem Solving',              iconName: '',                color: '#10b981', lucide: Puzzle },
      { name: 'Debugging',                    iconName: '',                color: '#f43f5e', lucide: Bug },
    ],
  },
  {
    title: 'Web Development',
    icon: Layers,
    accent: 'from-cyan-500/25 to-teal-500/10',
    skills: [
      { name: 'React.js',   iconName: 'SiReact',     color: '#61DAFB' },
      { name: 'Node.js',    iconName: 'SiNodedotjs', color: '#339933' },
      { name: 'Express.js', iconName: 'SiExpress',   color: '#ffffff' },
      { name: 'Flask',      iconName: 'SiFlask',     color: '#ffffff' },
      { name: 'REST APIs',  iconName: '',            color: '#06b6d4', lucide: Network },
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    accent: 'from-emerald-500/25 to-lime-500/10',
    skills: [
      { name: 'MongoDB', iconName: 'SiMongodb', color: '#47A248' },
      { name: 'MySQL',   iconName: 'SiMysql',   color: '#4479A1' },
      { name: 'SQLite',  iconName: 'SiSqlite',  color: '#0F80CC' },
      { name: 'SQL',     iconName: '',          color: '#f59e0b', lucide: Database },
      { name: 'NoSQL',   iconName: '',          color: '#f97316', lucide: Database },
    ],
  },
  {
    title: 'AI / ML & Data',
    icon: Brain,
    accent: 'from-amber-500/25 to-orange-500/10',
    skills: [
      { name: 'Artificial Intelligence', iconName: '',              color: '#a855f7', lucide: Brain },
      { name: 'Machine Learning',        iconName: '',              color: '#3b82f6', lucide: Cpu },
      { name: 'TensorFlow',              iconName: 'SiTensorflow',  color: '#FF6F00' },
      { name: 'NumPy',                   iconName: 'SiNumpy',       color: '#4DABCF' },
      { name: 'Pandas',                  iconName: 'SiPandas',      color: '#E70488' },
    ],
  },
  {
    title: 'Tools',
    icon: Wrench,
    accent: 'from-rose-500/25 to-pink-500/10',
    skills: [
      { name: 'Git',              iconName: 'SiGit',              color: '#F05032' },
      { name: 'GitHub',           iconName: 'SiGithub',           color: '#ffffff' },
      { name: 'Jupyter Notebook', iconName: 'SiJupyter',          color: '#F37626' },
      { name: 'VS Code',          iconName: 'SiVisualstudiocode', color: '#007ACC' },
      { name: 'Tableau',          iconName: 'SiTableau',          color: '#E97627' },
    ],
  },
];

/* ────────────────────────────────────────────────
   EXPERIENCE
   ──────────────────────────────────────────────── */
export const experiences = [

    {
    company: 'InternPe',
    role: 'Web Development Intern',
    duration: 'June 2024',
    type: 'Internship',
    points: [
      'Developed dynamic web applications including a seat booking system and a food ordering site.',
      'Implemented responsive front-end interfaces and interactive features to enhance user experience.',
      'Collaborated within the Web Development domain to deliver functional project requirements.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
    // TODO: Paste your InternPe certificate Google Drive link here
    driveUrl: 'https://drive.google.com/file/d/1leuvLkVHN30LTkBd-1ucrl0wS_ht6vSQ/view?usp=drive_link', 
  },

  {
    company: 'SkillCraft Technology',
    role: 'Front-End Development Intern',
    duration: 'June 2025',
    type: 'Internship',
    points: [
      'Developed responsive web interfaces using HTML, CSS, and JavaScript with interactive functionality.',
      'Built a stopwatch application with start, pause, and reset features using JavaScript and DOM manipulation.',
      'Developed a responsive landing page with clean layout and cross-browser compatibility.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'DOM Manipulation'],
    // TODO: Paste your SkillCraft certificate Google Drive link here
    driveUrl: 'https://drive.google.com/file/d/1I926-SnCGBgzXDB5Hfzs1uwUZ5YHe4Dq/view?usp=drive_link', 
  },

];

/* ────────────────────────────────────────────────
   PROJECTS
   Each project: add `image` (e.g. '/projects/wellbeing.png'),
   `repo` and `live` URLs when available.
   ──────────────────────────────────────────────── */
export const projects = [
  {
    id: 'wellbeing-at-work',
    title: 'Wellbeing at Work',
    subtitle: 'AI-Based Employee Wellbeing System',
    short: 'WB',
    gradient: 'from-violet-600/35 via-indigo-600/20 to-blue-600/35',
    tech: ['Python', 'AI/ML', 'Data Analysis', 'Web Development'],
    description:
      'Developed an AI-based system to analyze workload, breaks, and meetings for employee wellbeing.',
    features: [
      'Evaluates employee energy and stress levels.',
      'Identifies potential burnout risks using workplace activity patterns.',
      'Provides personalized recommendations to improve wellbeing and productivity.',
      'Generates actionable insights for better workload management and work-life balance.',
    ],
    // TODO: replace with the exact repository URL
    repo: 'https://github.com/Rahul-k-333/wellbeing-at-work',
    // TODO: add a live demo URL only if one actually exists
    live: 'https://wellbeing-at-work-app.vercel.app',
    image: asset('projects/wellbeing-at-work.png'),
  },
  {
    id: 'pureskin',
    title: 'PureSkin',
    subtitle: 'Deep Learning Based Facial Skin Analysis & Product Recommendation',
    short: 'PS',
    gradient: 'from-fuchsia-600/35 via-purple-600/20 to-indigo-600/35',
    tech: ['Python', 'Flask', 'TensorFlow', 'OpenCV', 'SQLite'],
    description:
      'Developed a deep learning-based application that analyzes facial images to classify skin types and detect acne.',
    features: [
      'Classifies skin types into Oily, Dry, and Normal.',
      'Detects acne using deep learning models.',
      'Uses MobileNetV2 for image classification.',
      'Includes image preprocessing and facial analysis.',
      'Provides user authentication.',
      'Recommends personalized skincare products.',
    ],
    // TODO: replace with the exact repository URL
    repo: 'https://github.com/Rahul-k-333/PureSkin-A-Deep-Learning-Based-Facial-Skin-Analysis-and-Personalized-Product-Recommendation-System',
    live: 'https://pureskin-a-deep-learning-based-facial.onrender.com',
    image: asset('projects/pureskin.png'),  
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe Game',
    subtitle: 'Interactive Two-Player Browser Game',
    short: 'TT',
    gradient: 'from-cyan-600/35 via-teal-600/20 to-emerald-600/35',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description:
      'Built an interactive two-player game with real-time win, draw, and reset functionality.',
    features: [
      'Interactive two-player gameplay.',
      'Real-time win and draw detection.',
      'Reset functionality.',
      'Reusable JavaScript functions and event-driven programming.',
    ],
    // TODO: replace with the exact repository URL
    repo: 'https://github.com/Rahul-k-333/TIC_TAC_TOE_APP',
    live: '',
    image: asset('projects/tic-tac-toe.png'), 
  },
];

/* ────────────────────────────────────────────────
   CERTIFICATIONS
   Add a separate Google Drive link + preview image
   for EACH certificate (never one shared link).
   ──────────────────────────────────────────────── */
export const certifications = [
  // ── ORIGINAL 4 ──
  {
    id: 'wipro-db',
    title: 'Database Solutions Expert',
    issuer: 'Wipro TalentNext',
    date: '',
    driveUrl: 'https://drive.google.com/file/d/1VBAluxAZqWr4q8lEUYVfujAlOhB5MWnS/view?usp=drive_link',
    image: asset('certificates/wipro-db.webp'),
    accent: 'from-blue-500/25 to-cyan-500/10',
  },
  {
    id: 'oracle-ai',
    title: 'AI Foundations',
    issuer: 'Oracle',
    date: '',
    driveUrl: 'https://drive.google.com/file/d/1nfo7oRxxQWZ3D-fpkg4RuS3aHu6tLtWF/view?usp=drive_link',
    image: asset('certificates/oracle-ai.webp'),
    accent: 'from-red-500/25 to-orange-500/10',
  },
  {
    id: 'infosys-web',
    title: 'HTML, CSS & JavaScript',
    issuer: 'Infosys Springboard',
    date: '',
    driveUrl: 'https://drive.google.com/file/d/1Zt9coSMKwRMKgxWa54gE_p0d9K2nX3UB/view?usp=drive_link',
    image: asset('certificates/infosys-web.webp'),
    accent: 'from-emerald-500/25 to-teal-500/10',
  },
  {
    id: 'nptel-python',
    title: 'Python for Data Science',
    issuer: 'NPTEL',
    date: '',
    driveUrl: 'https://drive.google.com/file/d/1nmEH3M3qb28i2Wvg3M0Bq2HUmpIJd7KL/view?usp=drive_link',
    image: asset('certificates/nptel-python.webp'),
    accent: 'from-violet-500/25 to-fuchsia-500/10',
  },

  // ── NEW 5 ──
  {
    id: 'ibm-ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Feb 2025',
    driveUrl: 'https://drive.google.com/file/d/1QOxthS3CyUNUd-fXClw0OxYuQMhwpU5i/view?usp=drive_link',
    image: asset('certificates/ibm-ai-fundamentals.webp'),
    accent: 'from-indigo-500/25 to-blue-500/10',
  },
  {
    id: 'infosys-bootstrap',
    title: 'BootStrap - Advanced',
    issuer: 'Infosys Springboard',
    date: 'Feb 2025',
    driveUrl: 'https://drive.google.com/file/d/1lA1mB14XPK9mbv-s6XsT-k-ALXNG2R5c/view?usp=drive_link',
    image: asset('certificates/infosys-bootstrap.webp'),
    accent: 'from-sky-500/25 to-cyan-500/10',
  },
  {
    id: '8queens-flutter',
    title: 'Mobile App Development Using Flutter',
    issuer: '8Queens Software Technologies',
    date: 'Feb 2026',
    driveUrl: 'https://drive.google.com/file/d/1yhHSTss3exFhewkSpMLaIjMEhvrjSkrt/view?usp=drive_link',
    image: asset('certificates/8queens-flutter.webp'),
    accent: 'from-teal-500/25 to-emerald-500/10',
  },
  {
    id: 'nptel-google-cloud',
    title: 'Google Cloud Computing Foundations',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: 'Aug - Oct 2024',
    driveUrl: 'https://drive.google.com/file/d/1l9Abi-CMhi6uDuzbjA5_yohUmCH0LW7F/view?usp=drive_link',
    image: asset('certificates/nptel-google-cloud.webp'),
    accent: 'from-amber-500/25 to-yellow-500/10',
  },
  {
    id: 'nptel-mobile-vr',
    title: 'Mobile Virtual Reality and Artificial Intelligence',
    issuer: 'NPTEL (IIT Mandi)',
    date: 'Aug - Sep 2025',
    driveUrl: 'https://drive.google.com/file/d/1nBkiM_33FuKUC0u-QitQRSq5MIQrv9xj/view?usp=drive_link',
    image: asset('certificates/nptel-mobile-vr.webp'),
    accent: 'from-rose-500/25 to-pink-500/10',
  },
];

/* ────────────────────────────────────────────────
   ACHIEVEMENTS
   ──────────────────────────────────────────────── */
export const achievements = [
  {
    title: '3rd Place — Frankenstein Event',
    subtitle: 'Trojans National Level Technical Symposium, CIT (Feb 2025)',
    description:
      'Secured 3rd place as part of Trojans — a national-level technical symposium organized by the Department of Information Technology, Chennai Institute of Technology. Developed an innovative UI/UX prototype using Figma.',
    icon: Trophy,
    accent: 'from-amber-500/25 to-orange-500/10',
    // TODO: Paste your CIT Symposium certificate Google Drive link here
    linkUrl: 'https://drive.google.com/file/d/1OPToSs1tVLRuCBKKo9TTiTz0tOyb3mEu/view?usp=drive_link',
    linkLabel: 'View Certificate',
  },
  {
    title: '1000+ Problems Solved',
    subtitle: 'SkillRack',
    description:
      'Consistently solved 1000+ programming problems, strengthening data structures and algorithmic thinking.',
    icon: Medal,
    accent: 'from-violet-500/25 to-blue-500/10',
    linkUrl:
      'http://www.skillrack.com/profile/449648/7e0fd9032b948b510e724f94dc84a564e007afb2',
    linkLabel: 'View SkillRack Profile',
  },
  {
    title: 'Datathon Participant',
    subtitle: 'SRM Institute of Science and Technology (Feb 2025)',
    description:
      'Participated in Datathon — a Machine Learning Hackathon organized by IntellectA Systems Club, Faculty of Management, SRM IST. Analyzed datasets, extracted insights, and presented visualizations.',
    icon: BarChart3,
    accent: 'from-emerald-500/25 to-cyan-500/10',
    // TODO: Paste your Datathon participation certificate Google Drive link here
    linkUrl: 'https://drive.google.com/file/d/1U1Ry2kJCRihOcEVhV0gsJDiiwNMS15LX/view?usp=drive_link',
    linkLabel: 'View Certificate',
  },
];

/* ────────────────────────────────────────────────
   EDUCATION
   ──────────────────────────────────────────────── */
export const education = [
  {
    degree: 'B.Tech Information Technology',
    institution: "St. Joseph's College of Engineering, Chennai",
    period: 'Sept 2023 – Present',
    score: 'CGPA: 8.30',
    icon: GraduationCap,
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'Indira Public Higher Secondary School',
    period: '2022 – 2023',
    score: 'Percentage: 91%',
    icon: GraduationCap,
  },
  {
    degree: 'Secondary School Leaving Certificate (10th Grade)',
    institution: 'Indira Public Higher Secondary School',
    period: '2020 – 2021',
    score: 'Percentage: 100%',
    icon: GraduationCap,
  },
];