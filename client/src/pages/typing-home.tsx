import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Clock, 
  Code, 
  Target, 
  Zap, 
  Flame, 
  Trophy,
  TrendingUp,
  Award,
  ChevronRight,
  Brain,
  Gamepad2,
  Keyboard,
  Calendar,
  Star,
  Puzzle,
  Users,
  BookOpen,
  PuzzleIcon,
  Lightbulb
} from 'lucide-react';
import { TypeLabStorage } from '@/lib/storage';
import { lessonData, getLessonsByLevel } from '@/lib/lesson-data';
import { useEffect, useState } from 'react';

export default function FunHub() {
  const [userProfile, setUserProfile] = useState(TypeLabStorage.getUserProfile());
  const [recentLessons, setRecentLessons] = useState<any[]>([]);

  useEffect(() => {
    const profile = TypeLabStorage.getUserProfile();
    setUserProfile(profile);

    // Get recent lessons with progress
    const allProgress = TypeLabStorage.getAllLessonProgress();
    const lessonsWithProgress = lessonData
      .map(lesson => ({
        ...lesson,
        progress: allProgress[lesson.id] || null
      }))
      .filter(lesson => lesson.progress?.attempts > 0)
      .sort((a, b) => new Date(b.progress?.lastAttempt || '').getTime() - new Date(a.progress?.lastAttempt || '').getTime())
      .slice(0, 3);
    
    setRecentLessons(lessonsWithProgress);
  }, []);

  const getLevelProgress = (level: string) => {
    const levelLessons = getLessonsByLevel(level);
    const allProgress = TypeLabStorage.getAllLessonProgress();
    const completed = levelLessons.filter(lesson => allProgress[lesson.id]?.completed).length;
    return {
      completed,
      total: levelLessons.length,
      percentage: Math.round((completed / levelLessons.length) * 100)
    };
  };

  const sections = [
    {
      title: 'Quizzes',
      description: '20+ categories including HTML, CSS, JavaScript, Python',
      icon: Brain,
      color: 'bg-purple-600',
      href: '/quizzes',
      stats: '15 categories'
    },
    {
      title: 'Games',
      description: 'Classic games and brain training puzzles',
      icon: Gamepad2,
      color: 'bg-blue-600',
      href: '/games',
      stats: '8 games'
    },
    {
      title: 'Code Challenges',
      description: 'Debug code, predict output, solve puzzles',
      icon: Code,
      color: 'bg-green-600',
      href: '/challenges',
      stats: '25 challenges'
    },
    {
      title: 'Typing',
      description: 'Improve your typing speed and accuracy',
      icon: Keyboard,
      color: 'bg-orange-600',
      href: '/typing',
      stats: 'Pro level'
    },
    {
      title: 'Daily Challenge',
      description: 'New challenge every day',
      icon: Calendar,
      color: 'bg-pink-600',
      href: '/daily',
      stats: '🔥 5 day streak'
    },
    {
      title: 'Achievements',
      description: 'Track your progress and unlock badges',
      icon: Trophy,
      color: 'bg-yellow-600',
      href: '/dashboard',
      stats: '8/12 badges'
    }
  ];

  const achievements = [
    {
      title: 'Week Streak!',
      description: `${userProfile.streak} days in a row`,
      icon: Flame,
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-950',
      borderColor: 'border-yellow-200 dark:border-yellow-800'
    },
    {
      title: 'Speed Demon',
      description: `Reached ${Math.max(...Object.values(userProfile.bestWPM))}+ WPM`,
      icon: Zap,
      color: 'bg-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Accuracy Master',
      description: '95% accuracy achieved',
      icon: Target,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
      borderColor: 'border-blue-200 dark:border-blue-800'
    }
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome to FunHub!</h1>
          <p className="text-muted-foreground">Learn, play, and challenge yourself in our interactive learning platform</p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card data-testid="stat-best-wpm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Best WPM</p>
                  <p className="text-2xl font-bold text-foreground">
                    {Math.max(...Object.values(userProfile.bestWPM))}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-accuracy">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Accuracy</p>
                  <p className="text-2xl font-bold text-foreground">94%</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-streak">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Streak</p>
                  <p className="text-2xl font-bold text-foreground">{userProfile.streak} days</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <Flame className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-level">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Level</p>
                  <p className="text-2xl font-bold text-foreground">Intermediate</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Explore FunHub</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sections.map((section, index) => {
                      const Icon = section.icon;
                      return (
                        <Link key={section.title} href={section.href}>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Card className="lesson-card cursor-pointer h-full border-2 hover:border-primary/50">
                              <CardContent className="p-4">
                                <div className="text-center">
                                  <div className={`w-16 h-16 ${section.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                                    <Icon className="w-8 h-8 text-white" />
                                  </div>
                                  <h3 className="font-semibold text-lg mb-2">{section.title}</h3>
                                  <p className="text-sm text-muted-foreground mb-2">{section.description}</p>
                                  <Badge variant="outline" className="text-xs">{section.stats}</Badge>
                                </div>
                              </CardContent>
                            </Card>
                          </motion.div>
                        </Link>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Lessons */}
            {recentLessons.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Continue Learning</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentLessons.map((lesson) => (
                        <Link key={lesson.id} href={`/lesson/${lesson.id}`}>
                          <div className="lesson-card border border-border rounded-lg p-4 cursor-pointer hover:border-primary/50" data-testid={`recent-lesson-${lesson.id}`}>
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <h3 className="font-medium text-foreground">{lesson.title}</h3>
                                  <Badge variant={lesson.difficulty === 'Easy' ? 'default' : lesson.difficulty === 'Medium' ? 'secondary' : 'destructive'}>
                                    {lesson.difficulty}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">{lesson.description}</p>
                                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                                  <span><Clock className="w-3 h-3 inline mr-1" />{lesson.duration} min</span>
                                  <span><Target className="w-3 h-3 inline mr-1" />Best: {lesson.progress?.bestWPM || 0} WPM</span>
                                </div>
                              </div>
                              <ChevronRight className="w-5 h-5 text-muted-foreground" />
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4">
                      <Link href="/lessons">
                        <Button variant="outline" className="w-full" data-testid="button-view-all-lessons">
                          View All Lessons
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Level Progress */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Level Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {['beginner', 'intermediate', 'advanced', 'pro'].map((level) => {
                      const progress = getLevelProgress(level);
                      return (
                        <div key={level} data-testid={`level-progress-${level}`}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-foreground capitalize">{level}</span>
                            <span className="text-sm text-muted-foreground">{progress.completed}/{progress.total}</span>
                          </div>
                          <Progress value={progress.percentage} className="h-2" />
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Recent Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {achievements.map((achievement, index) => {
                      const Icon = achievement.icon;
                      return (
                        <motion.div
                          key={achievement.title}
                          className={`achievement-badge flex items-center space-x-3 p-3 ${achievement.bgColor} rounded-lg border ${achievement.borderColor}`}
                          whileHover={{ scale: 1.02 }}
                          data-testid={`achievement-${index}`}
                        >
                          <div className={`w-10 h-10 ${achievement.color} rounded-full flex items-center justify-center`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{achievement.title}</p>
                            <p className="text-xs text-muted-foreground">{achievement.description}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Today's Challenge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Today's Challenge</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg border">
                      <div className="flex items-center space-x-2 mb-2">
                        <Brain className="w-4 h-4 text-blue-600" />
                        <span className="font-medium">Daily Quiz</span>
                      </div>
                      <p className="text-sm text-muted-foreground">JavaScript ES6+ Features</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950 dark:to-teal-950 rounded-lg border">
                      <div className="flex items-center space-x-2 mb-2">
                        <Keyboard className="w-4 h-4 text-green-600" />
                        <span className="font-medium">Typing Challenge</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Speed test - 60 WPM goal</p>
                    </div>
                    <Button className="w-full" data-testid="button-daily-challenge">
                      Start Today's Challenge
                    </Button>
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
