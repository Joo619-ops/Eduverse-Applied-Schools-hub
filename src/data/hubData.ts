// ─── Eduverse Applied Schools – Sales Hub Data ───────────────────────────────
// Single source of truth. Swap placeholder URLs with real assets when ready.

export interface BookVariant {
  label: string;
  url: string;
  downloadUrl?: string;
}

export interface PhaseContent {
  academicImage: string;
  parentsImage: string;
  videoUrl: string;
  bookSampleUrl: string;
  bookDownloadUrl: string;
  books?: BookVariant[];
  summary: string;
}

export interface Phase {
  id: string;
  label: string;
  grades: string;
  content: PhaseContent;
}

export interface Track {
  id: string;
  title: string;
  tagline: string;
  icon: string; // Lucide icon name
  color: string; // accent hex
  scopeAndSequenceUrl?: string;
  phases: Phase[];
}

// ─── Tracks ──────────────────────────────────────────────────────────────────
export const tracks: Track[] = [
  {
    id: 'business',
    title: 'Business & Mini MBA',
    tagline: 'Entrepreneurship, finance & leadership from day one.',
    icon: 'Briefcase',
    color: '#C29FFA',
    scopeAndSequenceUrl: '/docs/business-scope-sequence.pdf',
    phases: [
      {
        id: 'lower-primary',
        label: 'Lower Primary',
        grades: 'KG3 – Grade 3',
        content: {
          academicImage: '/images/business-lower-academic.webp',
          parentsImage: '/images/business-parents.webp',
          videoUrl: 'https://www.youtube.com/embed/SkoVHvLESIM',
          bookSampleUrl: 'https://heyzine.com/flip-book/6bf461458f.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/6bf461458f.html',
          summary: 'Engaging, age-appropriate Business & Mini MBA curriculum for KG3 – Grade 3. Students build real-world entrepreneurial foundations, money awareness, and teamwork through fun project-based activities.',
        },
      },
      {
        id: 'upper-primary',
        label: 'Upper Primary',
        grades: 'Grade 4 – Grade 6',
        content: {
          academicImage: '/images/business-upper-academic.webp',
          parentsImage: '/images/business-parents.webp',
          videoUrl: 'https://www.youtube.com/embed/SkoVHvLESIM',
          bookSampleUrl: 'https://heyzine.com/flip-book/f040ccb537.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/f040ccb537.html',
          summary: 'Practical Mini MBA curriculum for Grade 4 – Grade 6. Learners explore market dynamics, product design, marketing basics, and budgeting through interactive classroom ventures.',
        },
      },
      {
        id: 'middle-school',
        label: 'Middle School',
        grades: 'Grade 7 – Grade 9',
        content: {
          academicImage: '/images/business-middle-academic.webp',
          parentsImage: '/images/business-parents.webp',
          videoUrl: 'https://www.youtube.com/embed/SkoVHvLESIM',
          bookSampleUrl: 'https://heyzine.com/flip-book/6bf461458f.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/6bf461458f.html',
          summary: 'Executive-level foundations for Grade 7 – Grade 9. Students study market research, financial statements, business ethics, and digital pitching with real startup scenarios.',
        },
      },
      {
        id: 'high-school',
        label: 'High School',
        grades: 'Grade 10 – Grade 12',
        content: {
          academicImage: '/images/business-senior-academic.webp',
          parentsImage: '/images/business-parents.webp',
          videoUrl: 'https://www.youtube.com/embed/SkoVHvLESIM',
          bookSampleUrl: 'https://heyzine.com/flip-book/6bf461458f.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/6bf461458f.html',
          summary: 'Advanced pre-college Mini MBA for Grade 10 – Grade 12. Students craft full business models, analyze unit economics, pitch to panels, and build portfolio-ready venture plans.',
        },
      },
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    tagline: 'Machine learning, data science & ethical AI for every age.',
    icon: 'Brain',
    color: '#00B4D8',
    scopeAndSequenceUrl: '/docs/ai-scope-sequence.pdf',
    phases: [
      {
        id: 'lower-primary',
        label: 'Lower Primary',
        grades: 'KG3 – Grade 3',
        content: {
          academicImage: '/images/ai-lower-academic.webp',
          parentsImage: '/images/ai-lower-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/Qn6e3WJ4At0',
          bookSampleUrl: 'https://heyzine.com/flip-book/f6c06c3b4d.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/f6c06c3b4d.html',
          summary: 'Foundational AI awareness and pattern recognition for KG3 – Grade 3. Young learners discover how smart machines perceive images, sounds, and instructions through interactive play.',
        },
      },
      {
        id: 'upper-primary',
        label: 'Upper Primary',
        grades: 'Grade 4 – Grade 6',
        content: {
          academicImage: '/images/ai-upper-academic.webp',
          parentsImage: '/images/ai-upper-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/Qn6e3WJ4At0',
          bookSampleUrl: 'https://heyzine.com/flip-book/6463b6ad3c.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/6463b6ad3c.html',
          summary: 'Applied AI and machine learning concepts for Grade 4 – Grade 6. Students train visual and audio classifiers, explore smart assistants, and build intelligent block-based projects.',
        },
      },
      {
        id: 'middle-school',
        label: 'Middle School',
        grades: 'Grade 7 – Grade 9',
        content: {
          academicImage: '/images/ai-middle-academic.webp',
          parentsImage: '/images/ai-middle-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/Qn6e3WJ4At0',
          bookSampleUrl: 'https://heyzine.com/flip-book/47386ee56c.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/47386ee56c.html',
          summary: 'Data science, computer vision, and natural language processing for Grade 7 – Grade 9. Learners work with datasets, decision trees, and ethical AI design frameworks.',
        },
      },
      {
        id: 'high-school',
        label: 'High School',
        grades: 'Grade 10 – Grade 12',
        content: {
          academicImage: '/images/ai-senior-academic.webp',
          parentsImage: '/images/ai-senior-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/Qn6e3WJ4At0',
          bookSampleUrl: 'https://heyzine.com/flip-book/47386ee56c.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/47386ee56c.html',
          summary: 'Advanced neural networks, predictive modeling, and generative AI engineering for Grade 10 – Grade 12. Students build and deploy real-world AI solutions in Python.',
        },
      },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & Coding',
    tagline: 'From block coding to full-stack development.',
    icon: 'Code',
    color: '#C29FFA',
    scopeAndSequenceUrl: '/docs/programming-scope-sequence.pdf',
    phases: [
      {
        id: 'lower-primary',
        label: 'Lower Primary',
        grades: 'KG3 – Grade 3',
        content: {
          academicImage: '/images/programming-lower-academic.webp',
          parentsImage: '/images/programming-lower-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/_VVrm11L9OM',
          bookSampleUrl: 'https://heyzine.com/flip-book/869c14bc5b.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/869c14bc5b.html',
          summary: 'Early computational thinking and visual sequencing for KG3 – Grade 3. Young learners build problem-solving habits through logic puzzles, block navigation, and creative storytelling.',
        },
      },
      {
        id: 'upper-primary',
        label: 'Upper Primary',
        grades: 'Grade 4 – Grade 6',
        content: {
          academicImage: '/images/programming-upper-academic.webp',
          parentsImage: '/images/programming-upper-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/_VVrm11L9OM',
          bookSampleUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          summary: 'Comprehensive hands-on coding curriculum for Grade 4 – Grade 6 (Upper Junior). Students master game loops, conditional branching, coordinates, and arcade mechanics using official Eduverse textbooks and platforms.',
        },
      },
      {
        id: 'middle-school',
        label: 'Middle School',
        grades: 'Grade 7 – Grade 9',
        content: {
          academicImage: '/images/programming-middle-academic.webp',
          parentsImage: '/images/programming-middle-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/_VVrm11L9OM',
          bookSampleUrl: 'https://heyzine.com/flip-book/3097d9b0bb.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/3097d9b0bb.html',
          summary: 'Bridge from visual blocks to text-based coding in Python for Grade 7 – Grade 9. Students construct algorithmic data processors, command-line applications, and interactive software modules.',
        },
      },
      {
        id: 'high-school',
        label: 'High School',
        grades: 'Grade 10 – Grade 12',
        content: {
          academicImage: '/images/programming-senior-academic.webp',
          parentsImage: '/images/programming-senior-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/_VVrm11L9OM',
          bookSampleUrl: 'https://heyzine.com/flip-book/3097d9b0bb.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/3097d9b0bb.html',
          summary: 'Advanced software engineering for Grade 10 – Grade 12. Covers full-stack web development (HTML/CSS/JavaScript), REST APIs, version control, and scalable digital portfolio projects.',
        },
      },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    tagline: 'Digital safety, ethical hacking & network defense.',
    icon: 'ShieldCheck',
    color: '#00B4D8',
    scopeAndSequenceUrl: '/docs/cybersecurity-scope-sequence.pdf',
    phases: [
      {
        id: 'lower-primary',
        label: 'Lower Primary',
        grades: 'KG3 – Grade 3',
        content: {
          academicImage: '/images/cyber-lower-academic.webp',
          parentsImage: '/images/cyber-lower-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/-vCqWb7elTA',
          bookSampleUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          summary: 'Digital citizenship, online safety, and privacy awareness for KG3 – Grade 3. Young learners practice safe browsing habits, password basics, and responsible digital behavior.',
        },
      },
      {
        id: 'upper-primary',
        label: 'Upper Primary',
        grades: 'Grade 4 – Grade 6',
        content: {
          academicImage: '/images/cyber-upper-academic.webp',
          parentsImage: '/images/cyber-upper-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/-vCqWb7elTA',
          bookSampleUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          summary: 'Foundations of cryptography, phishing detection, and device protection for Grade 4 – Grade 6. Students learn how encryption secures data and how to spot social engineering.',
        },
      },
      {
        id: 'middle-school',
        label: 'Middle School',
        grades: 'Grade 7 – Grade 9',
        content: {
          academicImage: '/images/cyber-middle-academic.webp',
          parentsImage: '/images/cyber-middle-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/-vCqWb7elTA',
          bookSampleUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          summary: 'Network architecture, firewall rules, and defensive security for Grade 7 – Grade 9. Learners analyze network packets, authentication protocols, and system vulnerabilities.',
        },
      },
      {
        id: 'high-school',
        label: 'High School',
        grades: 'Grade 10 – Grade 12',
        content: {
          academicImage: '/images/cyber-senior-academic.webp',
          parentsImage: '/images/cyber-senior-academic.webp',
          videoUrl: 'https://www.youtube.com/embed/-vCqWb7elTA',
          bookSampleUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          bookDownloadUrl: 'https://heyzine.com/flip-book/e609f9e7a2.html',
          summary: 'Ethical hacking, penetration testing, and security auditing for Grade 10 – Grade 12. Students write automated security validators in Python and practice incident response.',
        },
      },
    ],
  },
];

// ─── Operational Model cards ─────────────────────────────────────────────────
export interface OpCard {
  icon: string;
  title: string;
  body: string;
}

export interface StudentProject {
  id: string;
  title: string;
  studentName?: string;
  grade: string;
  summary: string;
  techStack: string[];
  videoUrl: string;
  thumbnail: string;
  duration: string;
  award?: string;
}

export const studentProjects: StudentProject[] = [
  {
    id: 'touleen-cyber-evaluator',
    title: 'CyberGuard: Password Strength & Vulnerability Auditor',
    studentName: 'Touleen Moamen Ghoneim',
    grade: 'Grade 10 · High School',
    summary: 'An automated Python cybersecurity script that analyzes password complexity across character length, case sensitivity, numbers, and symbols to evaluate resistance against brute-force attacks.',
    techStack: ['Python', 'Cybersecurity', 'Algorithm Design', 'Security Validation'],
    videoUrl: 'https://www.youtube.com/embed/7jXMvNO2AV8',
    thumbnail: '/images/projects/7jXMvNO2AV8.jpg',
    duration: '3:21 min',
    award: 'Certified High School Cybersecurity Capstone',
  },
  {
    id: 'roaa-flight-engine',
    title: 'AeroBook: Automated Flight Reservation Engine',
    studentName: 'Roaa Elzaablawy',
    grade: 'Grade 8 · Middle School',
    summary: 'A functional airline ticketing application written in Python that manages passenger details, seat preferences, dynamic class pricing, and automated boarding pass generation.',
    techStack: ['Python', 'CLI Applications', 'Conditional Pricing', 'Data Structures'],
    videoUrl: 'https://www.youtube.com/embed/pVl-mGgoK1U',
    thumbnail: '/images/projects/pVl-mGgoK1U.jpg',
    duration: '2:03 min',
    award: 'Outstanding Python Application Award',
  },
  {
    id: 'mona-web-assessment',
    title: 'Interactive Web Assessment Portal & Live Timer',
    studentName: 'Mona Zeineldin',
    grade: 'Grade 9 · Middle School',
    summary: 'A responsive full-stack web application programmed in vanilla JavaScript, HTML5, and CSS featuring dynamic DOM element rendering, countdown intervals, and interactive score tracking.',
    techStack: ['JavaScript (ES6)', 'HTML5 & CSS3', 'DOM Manipulation', 'Event Handling'],
    videoUrl: 'https://www.youtube.com/embed/B6eVPwTkD0k',
    thumbnail: '/images/projects/B6eVPwTkD0k.jpg',
    duration: '5:17 min',
    award: 'Web Development Showcase Selection',
  },
  {
    id: 'tennis-ball-physics',
    title: 'AceServe: 2D Tennis Arcade & Ball Physics',
    studentName: 'Eduverse Sports Tech Team',
    grade: 'Grade 4 · Upper Primary',
    summary: 'Interactive arcade sports simulator coded in Scratch featuring racket-to-ball reflection physics, smooth keyboard arrow controls, and competitive score tracking.',
    techStack: ['Scratch', 'Motion Vectors', 'Keyboard Event Listeners', 'Physics Loops'],
    videoUrl: 'https://www.youtube.com/embed/rIYfvKsV6Tc',
    thumbnail: '/images/projects/rIYfvKsV6Tc.jpg',
    duration: '1:40 min',
    award: 'Creative STEM Project Distinction',
  },
  {
    id: 'interactive-quizbot',
    title: 'SmartMentor: Conversational Educational Quizbot',
    studentName: 'Eduverse Learner',
    grade: 'Grade 6 · Middle School',
    summary: 'An interactive dialogue system in Scratch where an animated avatar asks subject-matter questions, evaluates user text input, and provides instant adaptive feedback.',
    techStack: ['Scratch', 'String Processing', 'Interactive Dialogue', 'Conditionals'],
    videoUrl: 'https://www.youtube.com/embed/GoO2M_Mzry0',
    thumbnail: '/images/projects/GoO2M_Mzry0.jpg',
    duration: '1:02 min',
    award: 'Interactive Logic Award',
  },
  {
    id: 'ocean-ecosystem-sim',
    title: 'AquaQuest: Marine Ecosystem & Predator Chase',
    studentName: 'Eduverse Young Coder',
    grade: 'Grade 5 · Upper Primary',
    summary: 'An engaging 2D marine biology simulation and arcade game in Scratch with randomized fish spawning, collision mechanics, sound effects, and predatory avoidance physics.',
    techStack: ['Scratch Blocks', 'Game Physics', 'Sound Effects', 'Collision Logic'],
    videoUrl: 'https://www.youtube.com/embed/kkiWEDiOvTU',
    thumbnail: '/images/projects/kkiWEDiOvTU.jpg',
    duration: '0:21 min',
    award: 'Applied Game Design Honor',
  },
  {
    id: 'aya-labyrinth-maze',
    title: 'StarNav: Labyrinth Maze & Coordinate Quest',
    studentName: 'Aya Rashad',
    grade: 'Grade 4 · Upper Primary',
    summary: 'A Scratch puzzle game challenging players to navigate complex maze corridors, avoid barrier boundaries, and collect glowing stars with dynamic score aggregation.',
    techStack: ['Scratch', 'Coordinate Navigation', 'Conditional Logic', 'Score Variables'],
    videoUrl: 'https://www.youtube.com/embed/w50aKirFjlk',
    thumbnail: '/images/projects/w50aKirFjlk.jpg',
    duration: '0:10 min',
    award: 'Primary Coding Excellence',
  },
  {
    id: 'ayman-traffic-crossing',
    title: 'CrossSafe: Traffic Safety & Obstacle Crossing',
    studentName: 'Ayman Farghaly',
    grade: 'Grade 3 · Lower Primary',
    summary: 'An arcade-style road safety game built with Scratch visual programming where players navigate across busy multi-lane traffic to reach goals while dodging oncoming cars.',
    techStack: ['Scratch', 'Game Loops', 'Sprite Animation', 'Timing & Speed Logic'],
    videoUrl: 'https://www.youtube.com/embed/K-pF4Gl2ni8',
    thumbnail: '/images/projects/K-pF4Gl2ni8.jpg',
    duration: '0:07 min',
    award: 'Junior Coder Milestone',
  },
];

export const operationalCards: OpCard[] = [
  {
    icon: 'BookOpenCheck',
    title: 'Accredited Curricula & Textbooks',
    body: 'Progressive KG3–G12 books and hands-on projects aligned with international & local standards.',
  },
  {
    icon: 'MonitorPlay',
    title: 'Integrated Multimedia LMS',
    body: 'Dedicated Learning Management System supporting interactive content, activities, and digital resources.',
  },
  {
    icon: 'GraduationCap',
    title: 'ICT Faculty Training (ICTodEd)',
    body: "Certified Eduverse instructors or specialized training to upskill your school's ICT teachers in AI & modern pedagogy.",
  },
  {
    icon: 'Award',
    title: 'Projects & Accredited Certificates',
    body: 'Real-world graduation projects and internationally accredited student certificates (Array – USA).',
  },
];
