import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuizAttemptSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Quiz Categories
  app.get("/api/quiz-categories", async (req, res) => {
    try {
      const categories = await storage.getQuizCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching quiz categories:", error);
      res.status(500).json({ error: "Failed to fetch quiz categories" });
    }
  });

  app.get("/api/quiz-categories/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const category = await storage.getQuizCategory(id);
      
      if (!category) {
        return res.status(404).json({ error: "Quiz category not found" });
      }
      
      res.json(category);
    } catch (error) {
      console.error("Error fetching quiz category:", error);
      res.status(500).json({ error: "Failed to fetch quiz category" });
    }
  });

  // Quiz Questions
  app.get("/api/quiz-categories/:id/questions", async (req, res) => {
    try {
      const { id } = req.params;
      const questions = await storage.getQuestionsByCategory(id);
      res.json(questions);
    } catch (error) {
      console.error("Error fetching quiz questions:", error);
      res.status(500).json({ error: "Failed to fetch quiz questions" });
    }
  });

  app.get("/api/quiz-questions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const question = await storage.getQuestion(id);
      
      if (!question) {
        return res.status(404).json({ error: "Quiz question not found" });
      }
      
      res.json(question);
    } catch (error) {
      console.error("Error fetching quiz question:", error);
      res.status(500).json({ error: "Failed to fetch quiz question" });
    }
  });

  // Quiz Attempts
  app.post("/api/quiz-attempts", async (req, res) => {
    try {
      const validatedData = insertQuizAttemptSchema.parse(req.body);
      const attempt = await storage.createQuizAttempt(validatedData);
      res.status(201).json(attempt);
    } catch (error) {
      console.error("Error creating quiz attempt:", error);
      if (error.name === 'ZodError') {
        res.status(400).json({ error: "Invalid quiz attempt data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create quiz attempt" });
      }
    }
  });

  app.get("/api/quiz-attempts", async (req, res) => {
    try {
      const { userId, categoryId } = req.query;
      const attempts = await storage.getQuizAttempts(
        userId as string | undefined,
        categoryId as string | undefined
      );
      res.json(attempts);
    } catch (error) {
      console.error("Error fetching quiz attempts:", error);
      res.status(500).json({ error: "Failed to fetch quiz attempts" });
    }
  });

  app.get("/api/quiz-attempts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const attempt = await storage.getQuizAttempt(id);
      
      if (!attempt) {
        return res.status(404).json({ error: "Quiz attempt not found" });
      }
      
      res.json(attempt);
    } catch (error) {
      console.error("Error fetching quiz attempt:", error);
      res.status(500).json({ error: "Failed to fetch quiz attempt" });
    }
  });

  // User Progress
  app.get("/api/user-progress", async (req, res) => {
    try {
      const { userId, categoryId } = req.query;
      const progress = await storage.getUserProgress(
        userId as string | undefined,
        categoryId as string | undefined
      );
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ error: "Failed to fetch user progress" });
    }
  });

  app.get("/api/user-progress/:userId/:categoryId", async (req, res) => {
    try {
      const { userId, categoryId } = req.params;
      const progress = await storage.getUserProgressByCategory(
        userId === 'guest' ? undefined : userId,
        categoryId
      );
      
      if (!progress) {
        return res.status(404).json({ error: "User progress not found" });
      }
      
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ error: "Failed to fetch user progress" });
    }
  });

  // Quiz stats summary
  app.get("/api/quiz-stats", async (req, res) => {
    try {
      const { userId } = req.query;
      const categories = await storage.getQuizCategories();
      const userProgress = await storage.getUserProgress(userId as string | undefined);
      const attempts = await storage.getQuizAttempts(userId as string | undefined);
      
      const stats = {
        totalCategories: categories.length,
        completedCategories: userProgress.length,
        totalAttempts: attempts.length,
        averageScore: attempts.length > 0 
          ? Math.round(attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length)
          : 0,
        bestScore: attempts.length > 0 
          ? Math.max(...attempts.map(a => a.score))
          : 0,
        totalTimeSpent: attempts.reduce((sum, a) => sum + a.timeSpent, 0),
      };
      
      res.json(stats);
    } catch (error) {
      console.error("Error fetching quiz stats:", error);
      res.status(500).json({ error: "Failed to fetch quiz stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
