export interface UserProfile {
  bestWPM: {
    beginner: number;
    intermediate: number;
    advanced: number;
    pro: number;
  };
  totalKeystrokes: number;
  streak: number;
  badges: string[];
  settings: {
    keyboardLayout: 'QWERTY' | 'AZERTY' | 'Dvorak';
    showHands: boolean;
    sound: boolean;
    darkMode: boolean;
  };
}

export interface LessonProgress {
  attempts: number;
  bestWPM: number;
  accuracy: number;
  lastAttempt: string;
  completed: boolean;
}

export interface LeaderboardEntry {
  mode: string;
  score: number;
  date: string;
  wpm: number;
  accuracy: number;
}

export class TypeLabStorage {
  private static readonly PROFILE_KEY = 'funhub_typing_profile';
  private static readonly LESSONS_KEY = 'funhub_typing_lessons_progress';
  private static readonly SETTINGS_KEY = 'funhub_typing_settings';
  private static readonly LEADERBOARD_KEY = 'funhub_typing_local_leaderboard';

  static getUserProfile(): UserProfile {
    const stored = localStorage.getItem(this.PROFILE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    
    const defaultProfile: UserProfile = {
      bestWPM: { beginner: 0, intermediate: 0, advanced: 0, pro: 0 },
      totalKeystrokes: 0,
      streak: 0,
      badges: [],
      settings: {
        keyboardLayout: 'QWERTY',
        showHands: true,
        sound: true,
        darkMode: false
      }
    };
    
    this.saveUserProfile(defaultProfile);
    return defaultProfile;
  }

  static saveUserProfile(profile: UserProfile): void {
    localStorage.setItem(this.PROFILE_KEY, JSON.stringify(profile));
  }

  static getLessonProgress(lessonId: string): LessonProgress | null {
    const stored = localStorage.getItem(this.LESSONS_KEY);
    if (!stored) return null;
    
    const allProgress = JSON.parse(stored);
    return allProgress[lessonId] || null;
  }

  static saveLessonProgress(lessonId: string, progress: LessonProgress): void {
    const stored = localStorage.getItem(this.LESSONS_KEY);
    const allProgress = stored ? JSON.parse(stored) : {};
    
    allProgress[lessonId] = progress;
    localStorage.setItem(this.LESSONS_KEY, JSON.stringify(allProgress));
  }

  static getAllLessonProgress(): Record<string, LessonProgress> {
    const stored = localStorage.getItem(this.LESSONS_KEY);
    return stored ? JSON.parse(stored) : {};
  }

  static getLeaderboard(): LeaderboardEntry[] {
    const stored = localStorage.getItem(this.LEADERBOARD_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  static addLeaderboardEntry(entry: LeaderboardEntry): void {
    const leaderboard = this.getLeaderboard();
    leaderboard.push(entry);
    
    // Keep only top 100 entries, sorted by score
    leaderboard.sort((a, b) => b.score - a.score);
    const trimmed = leaderboard.slice(0, 100);
    
    localStorage.setItem(this.LEADERBOARD_KEY, JSON.stringify(trimmed));
  }

  static updateBestWPM(level: keyof UserProfile['bestWPM'], wpm: number): void {
    const profile = this.getUserProfile();
    if (wpm > profile.bestWPM[level]) {
      profile.bestWPM[level] = wpm;
      this.saveUserProfile(profile);
    }
  }

  static addKeystrokes(count: number): void {
    const profile = this.getUserProfile();
    profile.totalKeystrokes += count;
    this.saveUserProfile(profile);
  }

  static updateStreak(): void {
    const profile = this.getUserProfile();
    profile.streak += 1;
    this.saveUserProfile(profile);
  }

  static addBadge(badge: string): void {
    const profile = this.getUserProfile();
    if (!profile.badges.includes(badge)) {
      profile.badges.push(badge);
      this.saveUserProfile(profile);
    }
  }
}
