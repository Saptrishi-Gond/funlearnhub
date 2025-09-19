import { 
  type User, 
  type InsertUser,
  type QuizCategory,
  type InsertQuizCategory,
  type QuizQuestion,
  type InsertQuizQuestion,
  type QuizAttempt,
  type InsertQuizAttempt,
  type UserProgress,
  type InsertUserProgress
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Quiz Category methods
  getQuizCategories(): Promise<QuizCategory[]>;
  getQuizCategory(id: string): Promise<QuizCategory | undefined>;
  createQuizCategory(category: InsertQuizCategory): Promise<QuizCategory>;

  // Quiz Question methods
  getQuestionsByCategory(categoryId: string): Promise<QuizQuestion[]>;
  getQuestion(id: string): Promise<QuizQuestion | undefined>;
  createQuizQuestion(question: InsertQuizQuestion): Promise<QuizQuestion>;

  // Quiz Attempt methods
  createQuizAttempt(attempt: InsertQuizAttempt): Promise<QuizAttempt>;
  getQuizAttempts(userId?: string, categoryId?: string): Promise<QuizAttempt[]>;
  getQuizAttempt(id: string): Promise<QuizAttempt | undefined>;

  // User Progress methods
  getUserProgress(userId?: string, categoryId?: string): Promise<UserProgress[]>;
  updateUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getUserProgressByCategory(userId: string | undefined, categoryId: string): Promise<UserProgress | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private quizCategories: Map<string, QuizCategory>;
  private quizQuestions: Map<string, QuizQuestion>;
  private quizAttempts: Map<string, QuizAttempt>;
  private userProgress: Map<string, UserProgress>;

  constructor() {
    this.users = new Map();
    this.quizCategories = new Map();
    this.quizQuestions = new Map();
    this.quizAttempts = new Map();
    this.userProgress = new Map();
    
    // Initialize with some default quiz categories
    this.initializeQuizData();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Quiz Category methods
  async getQuizCategories(): Promise<QuizCategory[]> {
    return Array.from(this.quizCategories.values()).filter(category => category.isActive);
  }

  async getQuizCategory(id: string): Promise<QuizCategory | undefined> {
    return this.quizCategories.get(id);
  }

  async createQuizCategory(insertCategory: InsertQuizCategory): Promise<QuizCategory> {
    const id = randomUUID();
    const category: QuizCategory = {
      ...insertCategory,
      id,
      createdAt: new Date(),
    };
    this.quizCategories.set(id, category);
    return category;
  }

  // Quiz Question methods
  async getQuestionsByCategory(categoryId: string): Promise<QuizQuestion[]> {
    return Array.from(this.quizQuestions.values()).filter(
      question => question.categoryId === categoryId
    );
  }

  async getQuestion(id: string): Promise<QuizQuestion | undefined> {
    return this.quizQuestions.get(id);
  }

  async createQuizQuestion(insertQuestion: InsertQuizQuestion): Promise<QuizQuestion> {
    const id = randomUUID();
    const question: QuizQuestion = {
      ...insertQuestion,
      id,
      createdAt: new Date(),
    };
    this.quizQuestions.set(id, question);
    return question;
  }

  // Quiz Attempt methods
  async createQuizAttempt(insertAttempt: InsertQuizAttempt): Promise<QuizAttempt> {
    const id = randomUUID();
    const attempt: QuizAttempt = {
      ...insertAttempt,
      id,
      completedAt: new Date(),
    };
    this.quizAttempts.set(id, attempt);
    
    // Update user progress
    await this.updateUserProgressAfterAttempt(attempt);
    
    return attempt;
  }

  async getQuizAttempts(userId?: string, categoryId?: string): Promise<QuizAttempt[]> {
    return Array.from(this.quizAttempts.values()).filter(attempt => {
      const userMatch = !userId || attempt.userId === userId;
      const categoryMatch = !categoryId || attempt.categoryId === categoryId;
      return userMatch && categoryMatch;
    });
  }

  async getQuizAttempt(id: string): Promise<QuizAttempt | undefined> {
    return this.quizAttempts.get(id);
  }

  // User Progress methods
  async getUserProgress(userId?: string, categoryId?: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(progress => {
      const userMatch = !userId || progress.userId === userId;
      const categoryMatch = !categoryId || progress.categoryId === categoryId;
      return userMatch && categoryMatch;
    });
  }

  async getUserProgressByCategory(userId: string | undefined, categoryId: string): Promise<UserProgress | undefined> {
    return Array.from(this.userProgress.values()).find(
      progress => progress.userId === userId && progress.categoryId === categoryId
    );
  }

  async updateUserProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const existing = await this.getUserProgressByCategory(insertProgress.userId, insertProgress.categoryId);
    
    if (existing) {
      const updated: UserProgress = {
        ...existing,
        ...insertProgress,
        updatedAt: new Date(),
      };
      this.userProgress.set(existing.id, updated);
      return updated;
    } else {
      const id = randomUUID();
      const progress: UserProgress = {
        ...insertProgress,
        id,
        updatedAt: new Date(),
      };
      this.userProgress.set(id, progress);
      return progress;
    }
  }

  private async updateUserProgressAfterAttempt(attempt: QuizAttempt): Promise<void> {
    const existing = await this.getUserProgressByCategory(attempt.userId, attempt.categoryId);
    const userAttempts = await this.getQuizAttempts(attempt.userId, attempt.categoryId);
    
    const newBestScore = Math.max(existing?.bestScore || 0, attempt.score);
    const totalAttempts = userAttempts.length;
    const averageScore = Math.round(
      userAttempts.reduce((sum, a) => sum + a.score, 0) / totalAttempts
    );
    const totalTimeSpent = userAttempts.reduce((sum, a) => sum + a.timeSpent, 0);

    await this.updateUserProgress({
      userId: attempt.userId,
      categoryId: attempt.categoryId,
      bestScore: newBestScore,
      totalAttempts,
      averageScore,
      totalTimeSpent,
      lastAttemptAt: attempt.completedAt,
    });
  }

  private initializeQuizData(): void {
    // Initialize default quiz categories
    const categories = [
      {
        id: randomUUID(),
        title: 'HTML Basics',
        description: 'Tags, attributes, structure fundamentals',
        difficulty: 'Beginner',
        color: 'bg-orange-500',
        icon: 'Code',
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: 'CSS Basics',
        description: 'Selectors, colors, fonts, styling',
        difficulty: 'Beginner',
        color: 'bg-blue-500',
        icon: 'Palette',
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: 'JavaScript Basics',
        description: 'Variables, loops, functions',
        difficulty: 'Beginner',
        color: 'bg-yellow-500',
        icon: 'Zap',
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: 'React Basics',
        description: 'Components, props, state management',
        difficulty: 'Intermediate',
        color: 'bg-cyan-500',
        icon: 'Component',
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: 'Python Basics',
        description: 'Syntax, data types, control structures',
        difficulty: 'Beginner',
        color: 'bg-green-500',
        icon: 'Code2',
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: 'Web Security',
        description: 'XSS, CSRF, HTTPS, safe coding practices',
        difficulty: 'Advanced',
        color: 'bg-red-500',
        icon: 'Shield',
        isActive: true,
        createdAt: new Date(),
      }
    ];

    categories.forEach(category => {
      this.quizCategories.set(category.id, category);
    });

    // Add sample questions for HTML Basics
    const htmlCategoryId = categories[0].id;
    const htmlQuestions = [
      {
        id: randomUUID(),
        categoryId: htmlCategoryId,
        question: 'What does HTML stand for?',
        options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink and Text Markup Language'],
        correctAnswer: 0,
        explanation: 'HTML stands for HyperText Markup Language, the standard markup language for creating web pages.',
        difficulty: 'Easy',
        points: 10,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        categoryId: htmlCategoryId,
        question: 'Which HTML element is used for the largest heading?',
        options: ['<h6>', '<heading>', '<h1>', '<header>'],
        correctAnswer: 2,
        explanation: 'The <h1> element represents the largest heading in HTML.',
        difficulty: 'Easy',
        points: 10,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        categoryId: htmlCategoryId,
        question: 'What is the correct HTML element for inserting a line break?',
        options: ['<break>', '<br>', '<lb>', '<newline>'],
        correctAnswer: 1,
        explanation: 'The <br> element is used to insert a line break in HTML.',
        difficulty: 'Easy',
        points: 10,
        createdAt: new Date(),
      }
    ];

    htmlQuestions.forEach(question => {
      this.quizQuestions.set(question.id, question);
    });
  }
}

export const storage = new MemStorage();
