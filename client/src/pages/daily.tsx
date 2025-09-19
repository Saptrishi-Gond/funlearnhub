import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, 
  Brain, 
  Keyboard, 
  Code, 
  Flame, 
  Trophy,
  Clock,
  Target,
  Zap
} from 'lucide-react';
import { Link } from 'wouter';

export default function DailyChallenge() {
  const [streakDays, setStreakDays] = useState(5);
  const [todayCompleted, setTodayCompleted] = useState(false);

  const dailyQuiz = {
    title: 'JavaScript ES6+ Features',
    description: 'Test your knowledge of modern JavaScript features',
    category: 'JavaScript',
    difficulty: 'Medium',
    questions: 10,
    timeLimit: 300, // 5 minutes
    points: 100
  };

  const typingChallenge = {
    title: 'Speed Test Challenge',
    description: 'Type 60+ WPM with 95% accuracy',
    target: '60 WPM',
    timeLimit: 60, // 1 minute
    points: 50
  };

  const codeChallenge = {
    title: 'Array Methods Mastery',
    description: 'Debug and complete array manipulation functions',
    difficulty: 'Medium',
    language: 'JavaScript',
    points: 75
  };

  const weeklyProgress = [
    { day: 'Mon', completed: true },
    { day: 'Tue', completed: true },
    { day: 'Wed', completed: true },
    { day: 'Thu', completed: true },
    { day: 'Fri', completed: true },
    { day: 'Sat', completed: false }, // Today
    { day: 'Sun', completed: false }
  ];

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Daily Challenge</h1>
          <p className="text-muted-foreground">Complete today's challenges to maintain your streak</p>
        </motion.div>

        {/* Streak Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card data-testid="stat-streak">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Streak</p>
                  <p className="text-3xl font-bold text-foreground flex items-center">
                    {streakDays} <Flame className="w-6 h-6 text-orange-500 ml-2" />
                  </p>
                </div>
                <Calendar className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-points">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Points Today</p>
                  <p className="text-3xl font-bold text-foreground">
                    {todayCompleted ? '225' : '0'}
                  </p>
                </div>
                <Trophy className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-completion">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Week</p>
                  <p className="text-3xl font-bold text-foreground">5/7</p>
                </div>
                <Target className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Challenges */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Quiz */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="w-5 h-5 text-purple-600" />
                    <span>Daily Quiz</span>
                    <Badge variant="outline">Required</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg">{dailyQuiz.title}</h3>
                      <p className="text-sm text-muted-foreground">{dailyQuiz.description}</p>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm">
                      <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                        {dailyQuiz.difficulty}
                      </Badge>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {Math.floor(dailyQuiz.timeLimit / 60)} min
                      </span>
                      <span className="flex items-center">
                        <Trophy className="w-4 h-4 mr-1" />
                        {dailyQuiz.points} pts
                      </span>
                    </div>
                    
                    <Link href="/quizzes">
                      <Button className="w-full" data-testid="start-daily-quiz">
                        Start Daily Quiz
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Typing Challenge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Keyboard className="w-5 h-5 text-green-600" />
                    <span>Typing Challenge</span>
                    <Badge variant="outline">Bonus</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg">{typingChallenge.title}</h3>
                      <p className="text-sm text-muted-foreground">{typingChallenge.description}</p>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm">
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        {typingChallenge.target}
                      </Badge>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {typingChallenge.timeLimit}s
                      </span>
                      <span className="flex items-center">
                        <Trophy className="w-4 h-4 mr-1" />
                        {typingChallenge.points} pts
                      </span>
                    </div>
                    
                    <Link href="/typing">
                      <Button className="w-full" data-testid="start-typing-challenge">
                        Start Typing Challenge
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Code Challenge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Code className="w-5 h-5 text-blue-600" />
                    <span>Code Challenge</span>
                    <Badge variant="outline">Bonus</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg">{codeChallenge.title}</h3>
                      <p className="text-sm text-muted-foreground">{codeChallenge.description}</p>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm">
                      <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {codeChallenge.difficulty}
                      </Badge>
                      <span className="text-muted-foreground">{codeChallenge.language}</span>
                      <span className="flex items-center">
                        <Trophy className="w-4 h-4 mr-1" />
                        {codeChallenge.points} pts
                      </span>
                    </div>
                    
                    <Link href="/challenges">
                      <Button className="w-full" data-testid="start-code-challenge">
                        Start Code Challenge
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Week Progress */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>This Week's Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-2">
                    {weeklyProgress.map((day, index) => (
                      <div key={day.day} className="text-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium mb-1 ${
                          day.completed 
                            ? 'bg-green-500 text-white' 
                            : index === 5 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-muted text-muted-foreground'
                        }`}>
                          {day.completed ? '✓' : index === 5 ? '!' : '○'}
                        </div>
                        <p className="text-xs text-muted-foreground">{day.day}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Week Progress</span>
                      <span>5/7</span>
                    </div>
                    <Progress value={71} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Streak Milestones */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Streak Milestones</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-2 bg-green-50 border border-green-200 rounded dark:bg-green-950 dark:border-green-800">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <Flame className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-green-800 dark:text-green-200">5 Day Streak</p>
                        <p className="text-xs text-green-600 dark:text-green-400">Achieved!</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-2 border-2 border-dashed border-border rounded">
                      <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                        <Trophy className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">7 Day Streak</p>
                        <p className="text-xs text-muted-foreground">2 days to go</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-2 border-2 border-dashed border-border rounded">
                      <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                        <Zap className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">30 Day Streak</p>
                        <p className="text-xs text-muted-foreground">25 days to go</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}