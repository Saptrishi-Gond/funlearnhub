import { useState, useEffect } from 'react';
import { useRoute } from 'wouter';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Eye, 
  EyeOff,
  Home,
  ArrowLeft,
  CheckCircle,
  Trophy
} from 'lucide-react';
import { Link } from 'wouter';
import { getLessonById } from '@/lib/lesson-data';
import { useTypingSession } from '@/hooks/use-typing-session';
import { MetricsBar } from '@/components/metrics-bar';
import { VirtualKeyboard } from '@/components/keyboard';
import { TypeLabStorage } from '@/lib/storage';
import { TypingCalculator } from '@/lib/typing-metrics';
import { useToast } from '@/hooks/use-toast';

export default function LessonPlayer() {
  const [, params] = useRoute('/lesson/:id');
  const { toast } = useToast();
  const lessonId = params?.id;
  const lesson = lessonId ? getLessonById(lessonId) : null;
  
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showResults, setShowResults] = useState(false);
  
  const {
    typingState,
    characterStates,
    metrics,
    isActive,
    isPaused,
    currentChar,
    progress,
    isCompleted,
    startSession,
    pauseSession,
    resumeSession,
    resetSession,
    endSession
  } = useTypingSession(lesson?.content || '');

  useEffect(() => {
    if (isCompleted && lesson) {
      handleLessonComplete();
    }
  }, [isCompleted, lesson]);

  const handleLessonComplete = () => {
    if (!lesson || !metrics || !typingState) return;

    // Save lesson progress
    const existingProgress = TypeLabStorage.getLessonProgress(lesson.id);
    const newProgress = {
      attempts: (existingProgress?.attempts || 0) + 1,
      bestWPM: Math.max(existingProgress?.bestWPM || 0, metrics.wpm),
      accuracy: metrics.accuracy,
      lastAttempt: new Date().toISOString(),
      completed: metrics.accuracy >= lesson.targetAccuracy && metrics.wpm >= lesson.targetWPM * 0.8
    };

    TypeLabStorage.saveLessonProgress(lesson.id, newProgress);
    
    // Update user profile
    TypeLabStorage.updateBestWPM(lesson.level as any, metrics.wpm);
    TypeLabStorage.addKeystrokes(typingState.correctCharacters + typingState.incorrectCharacters);
    
    // Check for achievements
    if (metrics.wpm >= 50 && !TypeLabStorage.getUserProfile().badges.includes('speed-50')) {
      TypeLabStorage.addBadge('speed-50');
      toast({
        title: "Achievement Unlocked!",
        description: "Speed Demon - You reached 50+ WPM!",
      });
    }
    
    if (metrics.accuracy >= 95 && !TypeLabStorage.getUserProfile().badges.includes('accuracy-95')) {
      TypeLabStorage.addBadge('accuracy-95');
      toast({
        title: "Achievement Unlocked!",
        description: "Accuracy Master - You achieved 95%+ accuracy!",
      });
    }

    setShowResults(true);
    endSession();
  };

  const handleRestart = () => {
    resetSession();
    setShowResults(false);
  };

  const handleStart = () => {
    startSession();
  };

  const togglePause = () => {
    if (isPaused) {
      resumeSession();
    } else {
      pauseSession();
    }
  };

  const renderTypingText = () => {
    if (!characterStates.length) return null;

    return (
      <div className="font-mono text-lg leading-relaxed p-4 bg-background border border-border rounded-lg min-h-[200px]" data-testid="typing-text">
        {characterStates.map((charState, index) => (
          <span
            key={index}
            className={`${
              charState.status === 'current' ? 'bg-primary text-primary-foreground typing-cursor' :
              charState.status === 'correct' ? 'text-green-600 dark:text-green-400' :
              charState.status === 'incorrect' ? 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900' :
              'text-muted-foreground'
            }`}
          >
            {charState.char === '\n' ? <br /> : charState.char}
          </span>
        ))}
      </div>
    );
  };

  if (!lesson) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-4">Lesson Not Found</h2>
            <p className="text-muted-foreground mb-4">The requested lesson could not be found.</p>
            <Link href="/lessons">
              <Button data-testid="button-back-to-lessons">Back to Lessons</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-background">
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <Card>
              <CardContent className="p-8">
                <div className="mb-6">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h1 className="text-3xl font-bold text-foreground mb-2">Lesson Complete!</h1>
                  <p className="text-muted-foreground">Great job on completing "{lesson.title}"</p>
                </div>

                {metrics && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-foreground">{metrics.wpm}</p>
                      <p className="text-sm text-muted-foreground">WPM</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-foreground">{metrics.accuracy}%</p>
                      <p className="text-sm text-muted-foreground">Accuracy</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-foreground">{TypingCalculator.formatTime(metrics.timeElapsed)}</p>
                      <p className="text-sm text-muted-foreground">Time</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-foreground">{metrics.errors}</p>
                      <p className="text-sm text-muted-foreground">Errors</p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={handleRestart} data-testid="button-restart">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Try Again
                  </Button>
                  <Link href="/lessons">
                    <Button variant="outline" data-testid="button-next-lesson">
                      Next Lesson
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button variant="ghost" data-testid="button-home">
                      <Home className="w-4 h-4 mr-2" />
                      Home
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/lessons">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{lesson.title}</h1>
              <div className="flex items-center space-x-2 mt-1">
                <Badge>{lesson.difficulty}</Badge>
                <Badge variant="outline">{lesson.level}</Badge>
                <span className="text-sm text-muted-foreground">Target: {lesson.targetWPM} WPM</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowKeyboard(!showKeyboard)}
              data-testid="button-toggle-keyboard"
            >
              {showKeyboard ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSoundEnabled(!soundEnabled)}
              data-testid="button-toggle-sound"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Metrics */}
        <MetricsBar
          metrics={metrics}
          progress={progress}
          timeElapsed={typingState?.startTime ? (Date.now() - typingState.startTime) / 1000 : 0}
          targetWPM={lesson.targetWPM}
          targetAccuracy={lesson.targetAccuracy}
        />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Typing Area */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Typing Text</h2>
              <div className="flex space-x-2">
                {!isActive && (
                  <Button onClick={handleStart} data-testid="button-start">
                    <Play className="w-4 h-4 mr-2" />
                    Start
                  </Button>
                )}
                {isActive && (
                  <Button onClick={togglePause} variant="outline" data-testid="button-pause">
                    {isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
                    {isPaused ? 'Resume' : 'Pause'}
                  </Button>
                )}
                <Button onClick={handleRestart} variant="outline" data-testid="button-reset">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Restart
                </Button>
              </div>
            </div>
            
            {renderTypingText()}
            
            {isPaused && (
              <div className="text-center py-4">
                <p className="text-muted-foreground">Lesson paused. Click Resume to continue.</p>
              </div>
            )}
          </div>

          {/* Virtual Keyboard */}
          {showKeyboard && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Virtual Keyboard</h2>
              <VirtualKeyboard
                activeKey={currentChar}
                showFingerHints={true}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
