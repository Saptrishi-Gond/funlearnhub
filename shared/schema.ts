import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Quiz Categories
export const quizCategories = pgTable("quiz_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  difficulty: text("difficulty").notNull(), // 'Beginner', 'Intermediate', 'Advanced'
  color: text("color").notNull(), // CSS color class
  icon: text("icon").notNull(), // Icon identifier
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertQuizCategorySchema = createInsertSchema(quizCategories).omit({
  id: true,
  createdAt: true,
});

export type InsertQuizCategory = z.infer<typeof insertQuizCategorySchema>;
export type QuizCategory = typeof quizCategories.$inferSelect;

// Quiz Questions
export const quizQuestions = pgTable("quiz_questions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  categoryId: varchar("category_id").notNull().references(() => quizCategories.id),
  question: text("question").notNull(),
  options: text("options").array().notNull(), // Array of answer options
  correctAnswer: integer("correct_answer").notNull(), // Index of correct option (0-based)
  explanation: text("explanation"), // Optional explanation
  difficulty: text("difficulty").notNull(), // 'Easy', 'Medium', 'Hard'
  points: integer("points").notNull().default(10),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertQuizQuestionSchema = createInsertSchema(quizQuestions).omit({
  id: true,
  createdAt: true,
});

export type InsertQuizQuestion = z.infer<typeof insertQuizQuestionSchema>;
export type QuizQuestion = typeof quizQuestions.$inferSelect;

// Quiz Attempts
export const quizAttempts = pgTable("quiz_attempts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id), // Optional for guest users
  categoryId: varchar("category_id").notNull().references(() => quizCategories.id),
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  timeSpent: integer("time_spent").notNull(), // seconds
  answers: text("answers").array().notNull(), // Array of selected answer indices
  correctAnswers: boolean("correct_answers").array().notNull(), // Array of whether each answer was correct
  completedAt: timestamp("completed_at").defaultNow(),
});

export const insertQuizAttemptSchema = createInsertSchema(quizAttempts).omit({
  id: true,
  completedAt: true,
});

export type InsertQuizAttempt = z.infer<typeof insertQuizAttemptSchema>;
export type QuizAttempt = typeof quizAttempts.$inferSelect;

// User Progress (aggregate stats)
export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id), // Optional for guest users
  categoryId: varchar("category_id").notNull().references(() => quizCategories.id),
  bestScore: integer("best_score").notNull().default(0),
  totalAttempts: integer("total_attempts").notNull().default(0),
  averageScore: integer("average_score").notNull().default(0),
  totalTimeSpent: integer("total_time_spent").notNull().default(0), // seconds
  lastAttemptAt: timestamp("last_attempt_at"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  updatedAt: true,
});

export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;
