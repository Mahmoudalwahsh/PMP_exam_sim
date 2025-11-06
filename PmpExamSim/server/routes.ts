import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { promises as fs } from "fs";
import path from "path";
import { examSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/exams", async (req, res) => {
    try {
      const examsDir = path.join(process.cwd(), "exams");
      const files = await fs.readdir(examsDir);
      const jsonFiles = files.filter(file => file.endsWith(".json") && file !== "exam-template.json");
      
      const examsResults = await Promise.all(
        jsonFiles.map(async (file) => {
          try {
            const filePath = path.join(examsDir, file);
            const content = await fs.readFile(filePath, "utf-8");
            const examData = JSON.parse(content);
            
            if (examData.totalQuestions !== examData.questions?.length) {
              console.warn(`Validation warning in ${file}: totalQuestions (${examData.totalQuestions}) does not match questions array length (${examData.questions?.length})`);
            }
            
            const validatedExam = examSchema.parse(examData);
            return { success: true, exam: validatedExam, file };
          } catch (error) {
            console.error(`Error loading exam file ${file}:`, error);
            return { success: false, file, error: error instanceof Error ? error.message : "Unknown error" };
          }
        })
      );
      
      const successfulExams = examsResults
        .filter(result => result.success)
        .map(result => result.exam);
      
      const failedFiles = examsResults
        .filter(result => !result.success)
        .map(result => ({ file: result.file, error: result.error }));
      
      if (failedFiles.length > 0) {
        console.warn("Failed to load some exam files:", failedFiles);
      }
      
      if (successfulExams.length === 0) {
        return res.status(400).json({ 
          error: "No valid exam files found", 
          failedFiles 
        });
      }
      
      res.json(successfulExams);
    } catch (error) {
      console.error("Error reading exams directory:", error);
      res.status(500).json({ error: "Failed to access exams directory" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
