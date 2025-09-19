import { useState, useMemo } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Clock, 
  Target, 
  ChevronRight, 
  Filter,
  CheckCircle,
  Lock
} from 'lucide-react';
import { lessonData, Lesson } from '@/lib/lesson-data';
import { TypeLabStorage } from '@/lib/storage';

export default function LessonBrowser() {
  const [selectedLevel, setSelectedLevel] = useState('beginner');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const allProgress = TypeLabStorage.getAllLessonProgress();

  const filteredLessons = useMemo(() => {
    return lessonData.filter(lesson => {
      const matchesLevel = lesson.level === selectedLevel;
      const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           lesson.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           lesson.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || lesson.category === selectedCategory;
      
      return matchesLevel && matchesSearch && matchesCategory;
    });
  }, [selectedLevel, searchQuery, selectedCategory]);

  const getLessonProgress = (lessonId: string) => {
    const progress = allProgress[lessonId];
    if (!progress) return { completed: false, progress: 0, bestWPM: 0 };
    
    return {
      completed: progress.completed,
      progress: progress.completed ? 100 : (progress.attempts > 0 ? 50 : 0),
      bestWPM: progress.bestWPM
    };
  };

  const isLessonUnlocked = (lesson: Lesson) => {
    // Pro lessons require completion of advanced lessons
    if (lesson.level === 'pro') {
      const advancedLessons = lessonData.filter(l => l.level === 'advanced');
      const completedAdvanced = advancedLessons.filter(l => allProgress[l.id]?.completed).length;
      return completedAdvanced >= advancedLessons.length * 0.5; // 50% of advanced lessons
    }
    
    // Advanced lessons require completion of intermediate lessons
    if (lesson.level === 'advanced') {
      const intermediateLessons = lessonData.filter(l => l.level === 'intermediate');
      const completedIntermediate = intermediateLessons.filter(l => allProgress[l.id]?.completed).length;
      return completedIntermediate >= intermediateLessons.length * 0.5;
    }
    
    // Intermediate lessons require completion of some beginner lessons
    if (lesson.level === 'intermediate') {
      const beginnerLessons = lessonData.filter(l => l.level === 'beginner');
      const completedBeginner = beginnerLessons.filter(l => allProgress[l.id]?.completed).length;
      return completedBeginner >= 2; // At least 2 beginner lessons
    }
    
    // Beginner lessons are always unlocked
    return true;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Hard': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'Pro': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'letters', label: 'Letters' },
    { value: 'words', label: 'Words' },
    { value: 'sentences', label: 'Sentences' },
    { value: 'numbers', label: 'Numbers' },
    { value: 'code', label: 'Code' }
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Typing Lessons</h1>
          <p className="text-muted-foreground">Choose from our comprehensive collection of typing lessons</p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div 
          className="mb-8 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search lessons..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="search-lessons"
              />
            </div>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-background border border-border rounded-md text-sm"
              data-testid="filter-category"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Level Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs value={selectedLevel} onValueChange={setSelectedLevel} className="mb-8">
            <TabsList className="grid w-full grid-cols-4" data-testid="level-tabs">
              <TabsTrigger value="beginner" data-testid="tab-beginner">Beginner</TabsTrigger>
              <TabsTrigger value="intermediate" data-testid="tab-intermediate">Intermediate</TabsTrigger>
              <TabsTrigger value="advanced" data-testid="tab-advanced">Advanced</TabsTrigger>
              <TabsTrigger value="pro" data-testid="tab-pro">Pro</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedLevel} className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLessons.map((lesson, index) => {
                  const progress = getLessonProgress(lesson.id);
                  const isUnlocked = isLessonUnlocked(lesson);
                  
                  return (
                    <motion.div
                      key={lesson.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className={`lesson-card cursor-pointer h-full ${!isUnlocked ? 'opacity-60' : ''}`} data-testid={`lesson-card-${lesson.id}`}>
                        <CardContent className="p-6">
                          {isUnlocked ? (
                            <Link href={`/lesson/${lesson.id}`}>
                              <div className="h-full flex flex-col">
                                <div className="flex items-start justify-between mb-3">
                                  <div className="flex-1">
                                    <h3 className="font-semibold text-foreground mb-1">{lesson.title}</h3>
                                    <div className="flex items-center space-x-2 mb-2">
                                      <Badge className={getDifficultyColor(lesson.difficulty)}>
                                        {lesson.difficulty}
                                      </Badge>
                                      {progress.completed && (
                                        <Badge variant="outline" className="text-green-600 border-green-600">
                                          <CheckCircle className="w-3 h-3 mr-1" />
                                          Completed
                                        </Badge>
                                      )}
                                    </div>
                                  </div>
                                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                                </div>
                                
                                <p className="text-sm text-muted-foreground mb-4 flex-1">{lesson.description}</p>
                                
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span className="flex items-center">
                                      <Clock className="w-3 h-3 mr-1" />
                                      {lesson.duration} min
                                    </span>
                                    <span className="flex items-center">
                                      <Target className="w-3 h-3 mr-1" />
                                      Target: {lesson.targetWPM} WPM
                                    </span>
                                  </div>
                                  
                                  {progress.bestWPM > 0 && (
                                    <div className="text-xs text-muted-foreground">
                                      Best: {progress.bestWPM} WPM
                                    </div>
                                  )}
                                  
                                  <div className="space-y-1">
                                    <div className="flex justify-between text-xs">
                                      <span>Progress</span>
                                      <span>{progress.progress}%</span>
                                    </div>
                                    <Progress value={progress.progress} className="h-2" />
                                  </div>
                                  
                                  <div className="flex flex-wrap gap-1">
                                    {lesson.tags.map(tag => (
                                      <Badge key={tag} variant="secondary" className="text-xs">
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </Link>
                          ) : (
                            <div className="h-full flex flex-col">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                  <h3 className="font-semibold text-foreground mb-1">{lesson.title}</h3>
                                  <div className="flex items-center space-x-2 mb-2">
                                    <Badge className={getDifficultyColor(lesson.difficulty)}>
                                      {lesson.difficulty}
                                    </Badge>
                                    <Badge variant="outline" className="text-muted-foreground">
                                      <Lock className="w-3 h-3 mr-1" />
                                      Locked
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                              
                              <p className="text-sm text-muted-foreground mb-4 flex-1">{lesson.description}</p>
                              
                              <div className="text-xs text-muted-foreground">
                                Complete more lessons to unlock
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
              
              {filteredLessons.length === 0 && (
                <div className="text-center py-12" data-testid="no-lessons-found">
                  <p className="text-muted-foreground">No lessons found matching your criteria.</p>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="mt-4"
                    data-testid="button-clear-filters"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}
