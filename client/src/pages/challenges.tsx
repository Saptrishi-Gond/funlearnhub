import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Code, 
  Bug, 
  Lightbulb, 
  Puzzle, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Trophy,
  Target
} from 'lucide-react';

const challenges = {
  'predict-output': [
    {
      id: 'js-hoisting',
      title: 'JavaScript Hoisting',
      description: 'Predict the output of this hoisting example',
      difficulty: 'Medium',
      points: 50,
      completed: true,
      code: `console.log(x);
var x = 5;
console.log(x);`,
      language: 'javascript'
    },
    {
      id: 'async-await',
      title: 'Async/Await Timing',
      description: 'What order will these console.logs execute?',
      difficulty: 'Hard',
      points: 75,
      completed: false,
      code: `async function test() {
  console.log('1');
  await Promise.resolve();
  console.log('2');
}
console.log('3');
test();
console.log('4');`,
      language: 'javascript'
    }
  ],
  'debug-code': [
    {
      id: 'array-sum',
      title: 'Array Sum Bug',
      description: 'Fix the bug in this array sum function',
      difficulty: 'Easy',
      points: 25,
      completed: true,
      code: `function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i <= arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}`,
      language: 'javascript'
    },
    {
      id: 'react-component',
      title: 'React Component Bug',
      description: 'Fix the rendering issue in this React component',
      difficulty: 'Medium',
      points: 50,
      completed: false,
      code: `function UserList({ users }) {
  return (
    <div>
      {users.map(user => (
        <div>{user.name}</div>
      ))}
    </div>
  );
}`,
      language: 'jsx'
    }
  ],
  'fill-blanks': [
    {
      id: 'css-flexbox',
      title: 'CSS Flexbox Center',
      description: 'Fill in the blanks to center content with flexbox',
      difficulty: 'Easy',
      points: 25,
      completed: false,
      code: `.container {
  display: _____;
  justify-content: _____;
  align-items: _____;
}`,
      language: 'css'
    },
    {
      id: 'python-list-comp',
      title: 'Python List Comprehension',
      description: 'Complete this list comprehension',
      difficulty: 'Medium',
      points: 50,
      completed: false,
      code: `# Create a list of squares for even numbers from 0 to 10
squares = [____ for ____ in range(11) if ____]`,
      language: 'python'
    }
  ],
  'coding-puzzles': [
    {
      id: 'fizzbuzz',
      title: 'FizzBuzz',
      description: 'Classic FizzBuzz implementation',
      difficulty: 'Easy',
      points: 30,
      completed: true,
      code: `// Write a function that prints numbers 1-100
// For multiples of 3: print "Fizz"
// For multiples of 5: print "Buzz"  
// For multiples of both: print "FizzBuzz"`,
      language: 'javascript'
    },
    {
      id: 'reverse-string',
      title: 'Reverse String',
      description: 'Reverse a string without using built-in methods',
      difficulty: 'Easy',
      points: 25,
      completed: true,
      code: `// Write a function to reverse a string
// Input: "hello"
// Output: "olleh"`,
      language: 'javascript'
    },
    {
      id: 'palindrome',
      title: 'Palindrome Check',
      description: 'Check if a string is a palindrome',
      difficulty: 'Medium',
      points: 40,
      completed: false,
      code: `// Write a function to check if a string is a palindrome
// Input: "racecar"
// Output: true`,
      language: 'javascript'
    }
  ]
};

export default function Challenges() {
  const [activeTab, setActiveTab] = useState('predict-output');

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'predict-output': return Lightbulb;
      case 'debug-code': return Bug;
      case 'fill-blanks': return Target;
      case 'coding-puzzles': return Puzzle;
      default: return Code;
    }
  };

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case 'predict-output': return 'Predict Output';
      case 'debug-code': return 'Debug Code';
      case 'fill-blanks': return 'Fill in Blanks';
      case 'coding-puzzles': return 'Coding Puzzles';
      default: return category;
    }
  };

  const getTotalStats = () => {
    let total = 0;
    let completed = 0;
    let points = 0;

    Object.values(challenges).forEach(categoryItems => {
      categoryItems.forEach(item => {
        total++;
        if (item.completed) {
          completed++;
          points += item.points;
        }
      });
    });

    return { total, completed, points };
  };

  const stats = getTotalStats();

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Code Challenges</h1>
          <p className="text-muted-foreground">Sharpen your programming skills with hands-on challenges</p>
        </motion.div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card data-testid="stat-completed">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold text-foreground">{stats.completed}/{stats.total}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-points">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Points Earned</p>
                  <p className="text-2xl font-bold text-foreground">{stats.points}</p>
                </div>
                <Trophy className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-accuracy">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                  <p className="text-2xl font-bold text-foreground">89%</p>
                </div>
                <Target className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Challenge Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 mb-6" data-testid="challenge-tabs">
              {Object.keys(challenges).map((category) => {
                const Icon = getCategoryIcon(category);
                return (
                  <TabsTrigger key={category} value={category} data-testid={`tab-${category}`}>
                    <Icon className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">{getCategoryTitle(category)}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {Object.entries(challenges).map(([category, items]) => (
              <TabsContent key={category} value={category}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {items.map((challenge, index) => (
                    <motion.div
                      key={challenge.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="lesson-card cursor-pointer h-full hover:border-primary/50" data-testid={`challenge-card-${challenge.id}`}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg mb-2">{challenge.title}</h3>
                              <p className="text-sm text-muted-foreground mb-3">{challenge.description}</p>
                            </div>
                            {challenge.completed && (
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                            )}
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <Badge className={getDifficultyColor(challenge.difficulty)}>
                                {challenge.difficulty}
                              </Badge>
                              <span className="text-sm font-medium text-foreground">{challenge.points} pts</span>
                            </div>
                            
                            <div className="bg-secondary/50 rounded p-3">
                              <pre className="text-xs text-foreground overflow-x-auto">
                                <code>{challenge.code}</code>
                              </pre>
                            </div>
                            
                            <Button className="w-full" data-testid={`start-challenge-${challenge.id}`}>
                              {challenge.completed ? 'Review Solution' : 'Start Challenge'}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}