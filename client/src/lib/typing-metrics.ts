export interface TypingMetrics {
  wpm: number;
  rawWPM: number;
  accuracy: number;
  cpm: number;
  errors: number;
  correctKeystrokes: number;
  totalKeystrokes: number;
  timeElapsed: number; // in seconds
}

export class TypingCalculator {
  static calculateWPM(correctCharacters: number, timeElapsedMinutes: number): number {
    if (timeElapsedMinutes === 0) return 0;
    return Math.round((correctCharacters / 5) / timeElapsedMinutes);
  }

  static calculateRawWPM(totalCharacters: number, timeElapsedMinutes: number): number {
    if (timeElapsedMinutes === 0) return 0;
    return Math.round((totalCharacters / 5) / timeElapsedMinutes);
  }

  static calculateAccuracy(correctKeystrokes: number, totalKeystrokes: number): number {
    if (totalKeystrokes === 0) return 100;
    return Math.round((correctKeystrokes / totalKeystrokes) * 100);
  }

  static calculateCPM(correctCharacters: number, timeElapsedMinutes: number): number {
    if (timeElapsedMinutes === 0) return 0;
    return Math.round(correctCharacters / timeElapsedMinutes);
  }

  static calculateMetrics(
    correctKeystrokes: number,
    totalKeystrokes: number,
    errors: number,
    startTime: number,
    currentTime: number = Date.now()
  ): TypingMetrics {
    const timeElapsed = (currentTime - startTime) / 1000; // seconds
    const timeElapsedMinutes = timeElapsed / 60;
    
    const correctCharacters = correctKeystrokes;
    const totalCharacters = totalKeystrokes;

    return {
      wpm: this.calculateWPM(correctCharacters, timeElapsedMinutes),
      rawWPM: this.calculateRawWPM(totalCharacters, timeElapsedMinutes),
      accuracy: this.calculateAccuracy(correctKeystrokes, totalKeystrokes),
      cpm: this.calculateCPM(correctCharacters, timeElapsedMinutes),
      errors,
      correctKeystrokes,
      totalKeystrokes,
      timeElapsed
    };
  }

  static formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  static getPerformanceLevel(wpm: number): string {
    if (wpm >= 80) return 'Expert';
    if (wpm >= 60) return 'Advanced';
    if (wpm >= 40) return 'Intermediate';
    if (wpm >= 20) return 'Beginner';
    return 'Novice';
  }

  static getAccuracyGrade(accuracy: number): string {
    if (accuracy >= 98) return 'A+';
    if (accuracy >= 95) return 'A';
    if (accuracy >= 90) return 'B';
    if (accuracy >= 85) return 'C';
    if (accuracy >= 80) return 'D';
    return 'F';
  }
}
