import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Trophy, 
  Calendar,
  Award,
  Zap,
  Flame
} from 'lucide-react';
import { TypeLabStorage } from '@/lib/storage';
import { lessonData } from '@/lib/lesson-data';
import { TypingCalculator } from '@/lib/typing-metrics';

export default function Dashboard() {
  const [userProfile, setUserProfile] = useState(TypeLabStorage.getUserProfile());
  const [allProgress, setAllProgress] = useState(TypeLabStorage.getAllLessonProgress());
  const [leaderboard, setLeaderboard] = useState(TypeLabStorage.getLeaderboard());

  useEffect(() => {
    setUserProfile(TypeLabStorage.getUserProfile());
    setAllProgress(TypeLabStorage.getAllLessonProgress());
    setLeaderboard(TypeLabStorage.getLeaderboard());
  }, []);

  const getProgressStats = () => {
    const totalLessons = lessonData.length;
    const completedLessons = Object.values(allProgress).filter(p => p.completed).length;
    const completionRate = Math.round((completedLessons / totalLessons) * 100);

    const allWPMs = Object.values(allProgress).map(p => p.bestWPM).filter(wpm => wpm > 0);
    const avgWPM = allWPMs.length > 0 ? Math.round(allWPMs.reduce((a, b) => a + b, 0) / allWPMs.length) : 0;
    
    const allAccuracies = Object.values(allProgress).map(p => p.accuracy).filter(acc => acc > 0);
    const avgAccuracy = allAccuracies.length > 0 ? Math.round(allAccuracies.reduce((a, b) => a + b, 0) / allAccuracies.length) : 0;

    return {
      totalLessons,
      completedLessons,
      completionRate,
      avgWPM,
      avgAccuracy
    };
  };

  const getLevelProgress = () => {
    const levels = ['beginner', 'intermediate', 'advanced', 'pro'];
    return levels.map(level => {
      const levelLessons = lessonData.filter(l => l.level === level);
      const completedCount = levelLessons.filter(l => allProgress[l.id]?.completed).length;
      return {
        level,
        total: levelLessons.length,
        completed: completedCount,
        percentage: Math.round((completedCount / levelLessons.length) * 100)
      };
    });
  };

  const getRecentActivity = () => {
    return Object.entries(allProgress)
      .filter(([_, progress]) => progress.lastAttempt)
      .sort(([, a], [, b]) => new Date(b.lastAttempt).getTime() - new Date(a.lastAttempt).getTime())
      .slice(0, 5)
      .map(([lessonId, progress]) => {
        const lesson = lessonData.find(l => l.id === lessonId);
        return {
          lesson,
          progress,
          date: new Date(progress.lastAttempt).toLocaleDateString()
        };
      });
  };

  const getBadges = () => {
    const badges = [
      {
        id: 'speed-50',
        title: 'Speed Demon',
        description: 'Reached 50+ WPM',
        icon: Zap,
        color: 'bg-yellow-500',
        earned: userProfile.badges.includes('speed-50')
      },
      {
        id: 'accuracy-95',
        title: 'Accuracy Master',
        description: '95%+ accuracy',
        icon: Target,
        color: 'bg-blue-500',
        earned: userProfile.badges.includes('accuracy-95')
      },
      {
        id: 'streak-7',
        title: 'Week Warrior',
        description: '7 day streak',
        icon: Flame,
        color: 'bg-orange-500',
        earned: userProfile.streak >= 7
      },
      {
        id: 'lessons-10',
        title: 'Dedicated Learner',
        description: 'Completed 10 lessons',
        icon: Trophy,
        color: 'bg-purple-500',
        earned: getProgressStats().completedLessons >= 10
      }
    ];

    return badges;
  };

  const progressStats = getProgressStats();
  const levelProgress = getLevelProgress();
  const recentActivity = getRecentActivity();
  const badges = getBadges();

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Dashboard</h1>
          <p className="text-muted-foreground">Track your typing progress and achievements</p>
        </motion.div>

        {/* Overview Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card data-testid="stat-overview-wpm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Best WPM</p>
                  <p className="text-2xl font-bold text-foreground">
                    {Math.max(...Object.values(userProfile.bestWPM))}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-overview-accuracy">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Accuracy</p>
                  <p className="text-2xl font-bold text-foreground">{progressStats.avgAccuracy}%</p>
                </div>
                <Target className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-overview-lessons">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Lessons Done</p>
                  <p className="text-2xl font-bold text-foreground">
                    {progressStats.completedLessons}/{progressStats.totalLessons}
                  </p>
                </div>
                <Trophy className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-overview-streak">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Streak</p>
                  <p className="text-2xl font-bold text-foreground">{userProfile.streak} days</p>
                </div>
                <Flame className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Level Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Level Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {levelProgress.map((level) => (
                      <div key={level.level} data-testid={`level-progress-${level.level}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium text-foreground capitalize">
                              {level.level}
                            </span>
                            <Badge variant="outline">
                              {level.completed}/{level.total}
                            </Badge>
                          </div>
                          <span className="text-sm text-muted-foreground">{level.percentage}%</span>
                        </div>
                        <Progress value={level.percentage} className="h-3" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  {recentActivity.length > 0 ? (
                    <div className="space-y-4">
                      {recentActivity.map(({ lesson, progress, date }, index) => (
                        <div key={lesson?.id || index} className="flex items-center justify-between py-2 border-b border-border last:border-0" data-testid={`recent-activity-${index}`}>
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{lesson?.title}</p>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span>{progress.bestWPM} WPM</span>
                              <span>{progress.accuracy}% accuracy</span>
                              <span>{date}</span>
                            </div>
                          </div>
                          {progress.completed && (
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              Completed
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">No recent activity to show. Start a lesson to see your progress!</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {badges.map((badge) => {
                      const Icon = badge.icon;
                      return (
                        <div
                          key={badge.id}
                          className={`flex items-center space-x-3 p-3 rounded-lg border ${
                            badge.earned 
                              ? 'bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800' 
                              : 'bg-gray-50 border-gray-200 dark:bg-gray-950 dark:border-gray-800 opacity-60'
                          }`}
                          data-testid={`badge-${badge.id}`}
                        >
                          <div className={`w-10 h-10 ${badge.color} rounded-full flex items-center justify-center ${!badge.earned && 'grayscale'}`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className={`font-medium ${badge.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {badge.title}
                            </p>
                            <p className="text-xs text-muted-foreground">{badge.description}</p>
                          </div>
                          {badge.earned && (
                            <Award className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Personal Best */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Personal Bests</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(userProfile.bestWPM).map(([level, wpm]) => (
                      <div key={level} className="flex items-center justify-between" data-testid={`best-wpm-${level}`}>
                        <span className="text-sm font-medium text-foreground capitalize">{level}</span>
                        <div className="text-right">
                          <p className="font-bold text-foreground">{wpm} WPM</p>
                          <p className="text-xs text-muted-foreground">
                            {TypingCalculator.getPerformanceLevel(wpm)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Stats Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Overall Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total Keystrokes</span>
                      <span className="font-bold text-foreground">{userProfile.totalKeystrokes.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Completion Rate</span>
                      <span className="font-bold text-foreground">{progressStats.completionRate}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Average WPM</span>
                      <span className="font-bold text-foreground">{progressStats.avgWPM}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Badges Earned</span>
                      <span className="font-bold text-foreground">{badges.filter(b => b.earned).length}/{badges.length}</span>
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
