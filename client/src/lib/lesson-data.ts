export interface Lesson {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'pro';
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Pro';
  content: string;
  duration: number; // in minutes
  tags: string[];
  category: 'letters' | 'words' | 'sentences' | 'code' | 'numbers';
  targetWPM: number;
  targetAccuracy: number;
}

export const lessonData: Lesson[] = [
  // Beginner Lessons
  {
    id: 'beginner-1',
    title: 'Home Row Mastery',
    description: 'Master the home row keys: asdf jkl;',
    level: 'beginner',
    difficulty: 'Easy',
    content: 'asdf jkl; asdf jkl; asdf jkl; sad lad fad ask; flask flask flask; add add add; all all all; fall fall fall;ask ask ask; sad sad sad; lad lad lad; fad fad fad; flask flask flask;',
    duration: 5,
    tags: ['home row', 'basics'],
    category: 'letters',
    targetWPM: 25,
    targetAccuracy: 90
  },
  {
    id: 'beginner-2',
    title: 'Top Row Letters',
    description: 'Practice typing with the top row keys: qwerty uiop',
    level: 'beginner',
    difficulty: 'Easy',
    content: 'qwerty uiop qwerty uiop; quit quit quit; wet wet wet; pure pure pure; tire tire tire; quote quote quote; toy toy toy; wet wet wet; quiet quiet quiet; pier pier pier; type type type; upper upper upper;',
    duration: 6,
    tags: ['top row', 'letters'],
    category: 'letters',
    targetWPM: 30,
    targetAccuracy: 85
  },
  {
    id: 'beginner-3',
    title: 'Bottom Row Challenge',
    description: 'Learn the bottom row letters: zxcv bnm',
    level: 'beginner',
    difficulty: 'Easy',
    content: 'zxcv bnm zxcv bnm; zoom zoom zoom; box box box; cab cab cab; van van van; ban ban ban; mix mix mix; cave cave cave; maze maze maze; zero zero zero; vine vine vine; beam beam beam;',
    duration: 6,
    tags: ['bottom row', 'letters'],
    category: 'letters',
    targetWPM: 28,
    targetAccuracy: 88
  },
  {
    id: 'beginner-4',
    title: 'Basic Words',
    description: 'Type common English words',
    level: 'beginner',
    difficulty: 'Easy',
    content: 'the and for are but not you all can had her was one our out day get has him his how man new now old see two way who boy did its let put say she too use',
    duration: 8,
    tags: ['words', 'common'],
    category: 'words',
    targetWPM: 35,
    targetAccuracy: 90
  },
  {
    id: 'beginner-5',
    title: 'Simple Sentences',
    description: 'Practice with short, simple sentences',
    level: 'beginner',
    difficulty: 'Medium',
    content: 'The cat sat on the mat. She can run fast. He likes to read books. We are going to the park. They have a big house. I am learning to type. You can do it too. This is a simple sentence.',
    duration: 10,
    tags: ['sentences', 'punctuation'],
    category: 'sentences',
    targetWPM: 32,
    targetAccuracy: 92
  },

  // Intermediate Lessons
  {
    id: 'intermediate-1',
    title: 'Numbers and Symbols',
    description: 'Practice typing numbers and basic symbols',
    level: 'intermediate',
    difficulty: 'Medium',
    content: '123 456 789 0 123 456 789 0; $5.99 $12.50 $8.75 $100.00; #1 #2 #3 #4 #5; 50% 75% 100% 25%; email@domain.com; phone: (555) 123-4567; address: 123 Main St.',
    duration: 12,
    tags: ['numbers', 'symbols', 'special characters'],
    category: 'numbers',
    targetWPM: 40,
    targetAccuracy: 88
  },
  {
    id: 'intermediate-2',
    title: 'Punctuation Practice',
    description: 'Master punctuation marks and their usage',
    level: 'intermediate',
    difficulty: 'Medium',
    content: 'Hello, world! How are you today? I\'m fine, thank you. "This is a quote," she said. Don\'t forget to save your work. What time is it? It\'s 3:30 PM. The book costs $15.99; it\'s worth it.',
    duration: 10,
    tags: ['punctuation', 'quotes', 'apostrophes'],
    category: 'sentences',
    targetWPM: 45,
    targetAccuracy: 90
  },
  {
    id: 'intermediate-3',
    title: 'Capitalization Rules',
    description: 'Practice proper capitalization in sentences',
    level: 'intermediate',
    difficulty: 'Medium',
    content: 'John lives in New York City. The United States of America is a large country. Microsoft Corporation was founded by Bill Gates. She studied at Harvard University. The Pacific Ocean is the largest ocean.',
    duration: 12,
    tags: ['capitalization', 'proper nouns'],
    category: 'sentences',
    targetWPM: 42,
    targetAccuracy: 93
  },
  {
    id: 'intermediate-4',
    title: 'Long Paragraphs',
    description: 'Type longer passages of text',
    level: 'intermediate',
    difficulty: 'Hard',
    content: 'The quick brown fox jumps over the lazy dog. This pangram contains every letter of the English alphabet at least once. It has been used for decades to test typewriters and computer keyboards. In the digital age, it remains a popular tool for font testing and typing practice. Many typing instructors use this sentence because it provides comprehensive letter coverage while remaining memorable and easy to understand.',
    duration: 15,
    tags: ['paragraphs', 'pangram', 'comprehensive'],
    category: 'sentences',
    targetWPM: 48,
    targetAccuracy: 92
  },

  // Advanced Lessons
  {
    id: 'advanced-1',
    title: 'Speed Drills',
    description: 'High-speed typing exercises for accuracy',
    level: 'advanced',
    difficulty: 'Hard',
    content: 'Faster typing requires consistent practice and proper finger placement. Focus on accuracy first, then gradually increase your speed. Remember to maintain good posture and take regular breaks. The key to improvement is daily practice with challenging material that pushes your comfort zone.',
    duration: 20,
    tags: ['speed', 'accuracy', 'advanced'],
    category: 'sentences',
    targetWPM: 60,
    targetAccuracy: 95
  },
  {
    id: 'advanced-2',
    title: 'Complex Punctuation',
    description: 'Advanced punctuation and special characters',
    level: 'advanced',
    difficulty: 'Hard',
    content: 'The company\'s Q3 earnings (up 15% year-over-year) exceeded expectations. "We\'re thrilled," said the CEO, "but we must remain focused." Key metrics include: revenue $2.5M, profit margin 18.3%, and customer satisfaction 94%. The board meeting is scheduled for 2:30 PM on Friday, October 15th.',
    duration: 18,
    tags: ['punctuation', 'business', 'complex'],
    category: 'sentences',
    targetWPM: 55,
    targetAccuracy: 94
  },

  // Pro (Code) Lessons
  {
    id: 'pro-1',
    title: 'HTML Basics',
    description: 'Type HTML tags and attributes',
    level: 'pro',
    difficulty: 'Pro',
    content: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Document</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>This is a paragraph.</p>\n</body>\n</html>',
    duration: 25,
    tags: ['html', 'web development', 'markup'],
    category: 'code',
    targetWPM: 45,
    targetAccuracy: 96
  },
  {
    id: 'pro-2',
    title: 'JavaScript Functions',
    description: 'Practice typing JavaScript code',
    level: 'pro',
    difficulty: 'Pro',
    content: 'function calculateSum(a, b) {\n  return a + b;\n}\n\nconst numbers = [1, 2, 3, 4, 5];\nconst total = numbers.reduce((sum, num) => sum + num, 0);\n\nif (total > 10) {\n  console.log("Sum is greater than 10");\n} else {\n  console.log("Sum is 10 or less");\n}',
    duration: 30,
    tags: ['javascript', 'functions', 'programming'],
    category: 'code',
    targetWPM: 40,
    targetAccuracy: 98
  },
  {
    id: 'pro-3',
    title: 'Python Loops',
    description: 'Type Python loops and control structures',
    level: 'pro',
    difficulty: 'Pro',
    content: 'for i in range(10):\n    if i % 2 == 0:\n        print(f"Even number: {i}")\n    else:\n        print(f"Odd number: {i}")\n\ndata = [1, 2, 3, 4, 5]\nfiltered = [x for x in data if x > 2]\nprint(filtered)',
    duration: 28,
    tags: ['python', 'loops', 'programming'],
    category: 'code',
    targetWPM: 38,
    targetAccuracy: 97
  }
];

export function getLessonsByLevel(level: string): Lesson[] {
  return lessonData.filter(lesson => lesson.level === level);
}

export function getLessonById(id: string): Lesson | undefined {
  return lessonData.find(lesson => lesson.id === id);
}

export function getAllLevels(): string[] {
  return ['beginner', 'intermediate', 'advanced', 'pro'];
}
