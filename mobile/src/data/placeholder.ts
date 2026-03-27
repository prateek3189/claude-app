export const student = {
  name: 'Alex',
  grade: '9th Grade',
  avatar: '🎓',
  streak: 7,
  totalPoints: 1240,
  level: 'Algebra Explorer',
};

export const todayStats = {
  problemsSolved: 8,
  quizScore: 85,
  minutesStudied: 42,
  topicsCovered: 3,
};

export const recentProblems = [
  {
    id: '1',
    topic: 'Algebra',
    question: 'Solve for x: 2x + 5 = 17',
    difficulty: 'Easy',
    solved: true,
    timeAgo: '10 min ago',
  },
  {
    id: '2',
    topic: 'Geometry',
    question: 'Find the area of a circle with radius 7cm',
    difficulty: 'Medium',
    solved: true,
    timeAgo: '25 min ago',
  },
  {
    id: '3',
    topic: 'Calculus',
    question: 'Differentiate f(x) = 3x² + 2x - 5',
    difficulty: 'Hard',
    solved: false,
    timeAgo: '1 hr ago',
  },
  {
    id: '4',
    topic: 'Statistics',
    question: 'Find the mean of: 12, 15, 18, 22, 8',
    difficulty: 'Easy',
    solved: true,
    timeAgo: '2 hrs ago',
  },
];

export const savedProblems = [
  {
    id: '1',
    topic: 'Algebra',
    question: 'Solve the quadratic: x² - 5x + 6 = 0',
    difficulty: 'Medium',
    savedAt: 'Mar 20, 2026',
    hasNotes: true,
  },
  {
    id: '2',
    topic: 'Trigonometry',
    question: 'Find sin(45°) using the unit circle',
    difficulty: 'Medium',
    savedAt: 'Mar 19, 2026',
    hasNotes: false,
  },
  {
    id: '3',
    topic: 'Geometry',
    question: 'Prove that the sum of angles in a triangle is 180°',
    difficulty: 'Hard',
    savedAt: 'Mar 18, 2026',
    hasNotes: true,
  },
  {
    id: '4',
    topic: 'Statistics',
    question: 'Calculate the standard deviation for dataset: 4,7,2,9,1',
    difficulty: 'Hard',
    savedAt: 'Mar 17, 2026',
    hasNotes: false,
  },
  {
    id: '5',
    topic: 'Calculus',
    question: 'Evaluate the integral ∫(2x + 3)dx',
    difficulty: 'Hard',
    savedAt: 'Mar 15, 2026',
    hasNotes: true,
  },
];

export const learnTopics = [
  { id: '1', name: 'Algebra', icon: '⚡', color: '#6C63FF', progress: 72, lessons: 24 },
  { id: '2', name: 'Geometry', icon: '📐', color: '#43C6AC', progress: 55, lessons: 18 },
  { id: '3', name: 'Calculus', icon: '∫', color: '#FF6584', progress: 30, lessons: 32 },
  { id: '4', name: 'Statistics', icon: '📊', color: '#FFB347', progress: 88, lessons: 16 },
  { id: '5', name: 'Trigonometry', icon: '🔺', color: '#9B59B6', progress: 45, lessons: 20 },
  { id: '6', name: 'Number Theory', icon: '#', color: '#E74C3C', progress: 20, lessons: 14 },
];

export const featuredLesson = {
  title: 'Mastering Quadratic Equations',
  topic: 'Algebra',
  duration: '15 min',
  difficulty: 'Medium',
  rating: 4.8,
  studentsEnrolled: 2340,
  description: 'Learn to solve quadratic equations using factoring, completing the square, and the quadratic formula.',
};

export const quizHistory = [
  {
    id: '1',
    topic: 'Algebra',
    score: 90,
    total: 10,
    date: 'Mar 22, 2026',
    duration: '8 min',
  },
  {
    id: '2',
    topic: 'Geometry',
    score: 70,
    total: 10,
    date: 'Mar 21, 2026',
    duration: '12 min',
  },
  {
    id: '3',
    topic: 'Statistics',
    score: 100,
    total: 10,
    date: 'Mar 20, 2026',
    duration: '6 min',
  },
  {
    id: '4',
    topic: 'Trigonometry',
    score: 60,
    total: 10,
    date: 'Mar 18, 2026',
    duration: '15 min',
  },
];

export const quizTopics = [
  { id: '1', name: 'Algebra', icon: '⚡', questions: 20 },
  { id: '2', name: 'Geometry', icon: '📐', questions: 15 },
  { id: '3', name: 'Calculus', icon: '∫', questions: 25 },
  { id: '4', name: 'Statistics', icon: '📊', questions: 12 },
  { id: '5', name: 'Mixed', icon: '🎲', questions: 30 },
];
