import { TypingMetrics } from '@/lib/typing-metrics';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface MetricsBarProps {
  metrics: TypingMetrics | null;
  progress: number;
  timeElapsed: number;
  targetWPM?: number;
  targetAccuracy?: number;
}

export function MetricsBar({ 
  metrics, 
  progress, 
  timeElapsed, 
  targetWPM = 0, 
  targetAccuracy = 90 
}: MetricsBarProps) {
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getWPMColor = (wpm: number): string => {
    if (wpm >= targetWPM) return 'text-green-600';
    if (wpm >= targetWPM * 0.8) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getAccuracyColor = (accuracy: number): string => {
    if (accuracy >= targetAccuracy) return 'text-green-600';
    if (accuracy >= targetAccuracy * 0.9) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
      <Card className="p-3 text-center" data-testid="metric-wpm">
        <p className={`text-2xl font-bold ${metrics ? getWPMColor(metrics.wpm) : 'text-foreground'}`}>
          {metrics?.wpm || 0}
        </p>
        <p className="text-xs text-muted-foreground">WPM</p>
        {targetWPM > 0 && (
          <p className="text-xs text-muted-foreground">Target: {targetWPM}</p>
        )}
      </Card>
      
      <Card className="p-3 text-center" data-testid="metric-accuracy">
        <p className={`text-2xl font-bold ${metrics ? getAccuracyColor(metrics.accuracy) : 'text-foreground'}`}>
          {metrics?.accuracy || 100}%
        </p>
        <p className="text-xs text-muted-foreground">Accuracy</p>
        {targetAccuracy > 0 && (
          <p className="text-xs text-muted-foreground">Target: {targetAccuracy}%</p>
        )}
      </Card>
      
      <Card className="p-3 text-center" data-testid="metric-time">
        <p className="text-2xl font-bold text-foreground">
          {formatTime(timeElapsed)}
        </p>
        <p className="text-xs text-muted-foreground">Time</p>
      </Card>
      
      <Card className="p-3 text-center" data-testid="metric-errors">
        <p className="text-2xl font-bold text-foreground">
          {metrics?.errors || 0}
        </p>
        <p className="text-xs text-muted-foreground">Errors</p>
      </Card>
      
      <Card className="p-3" data-testid="metric-progress">
        <div className="text-center mb-2">
          <p className="text-lg font-bold text-foreground">{progress}%</p>
          <p className="text-xs text-muted-foreground">Progress</p>
        </div>
        <Progress value={progress} className="h-2" />
      </Card>
    </div>
  );
}
