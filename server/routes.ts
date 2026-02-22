import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/waitlist", async (req, res) => {
    console.log("WAITLIST HIT:", req.body);
    try {
      const schema = z.object({
        email: z.string().email(),
        question1: z.string().optional(),
        question2: z.string().optional(),
        question3: z.string().optional(),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Please enter a valid email address." });
      }
      const entry = await storage.addToWaitlist({
        email: parsed.data.email,
        question_1: parsed.data.question1 ?? null,
        question_2: parsed.data.question2 ?? null,
        question_3: parsed.data.question3 ?? null,
      });
      return res.status(201).json(entry);
    } catch (error: any) {
      console.error("WAITLIST ERROR:", error);
      if (error?.message?.includes("unique") || error?.code === "23505") {
        return res.status(409).json({ message: "This email is already on the waitlist." });
      }
      return res.status(500).json({ message: "Something went wrong. Please try again." });
    }
  });

  app.get("/api/products", async (_req, res) => {
    try {
      const products = await storage.getLaunchedProducts();
      return res.json(products);
    } catch (error) {
      return res.status(500).json({ message: "Failed to fetch products." });
    }
  });

  app.post("/api/products/:id/upvote", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ message: "Invalid product ID." });
      const product = await storage.upvoteProduct(id);
      return res.json(product);
    } catch (error: any) {
      if (error?.message === "Product not found") {
        return res.status(404).json({ message: "Product not found." });
      }
      return res.status(500).json({ message: "Failed to upvote." });
    }
  });

  app.patch("/api/waitlist", async (req, res) => {
    console.log("WAITLIST UPDATE HIT:", req.body);
    try {
      const schema = z.object({
        email: z.string().email(),
        question1: z.string().optional(),
        question2: z.string().optional(),
        question3: z.string().optional(),
      });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        console.error("Validation error:", parsed.error);
        return res.status(400).json({ message: "Invalid request data." });
      }
      const entry = await storage.updateWaitlistQuestions(parsed.data.email, {
        question_1: parsed.data.question1 ?? null,
        question_2: parsed.data.question2 ?? null,
        question_3: parsed.data.question3 ?? null,
      });
      return res.json(entry);
    } catch (error: any) {
      console.error("WAITLIST UPDATE ERROR:", error);
      console.error("Error details:", {
        message: error?.message,
        code: error?.code,
        stack: error?.stack,
      });
      if (error?.message === "Waitlist entry not found") {
        return res.status(404).json({ message: "Waitlist entry not found." });
      }
      // Check for database column errors (schema not updated)
      if (error?.message?.includes("column") && error?.message?.includes("does not exist")) {
        return res.status(500).json({ 
          message: "Database schema needs to be updated. Please run: npm run db:push" 
        });
      }
      return res.status(500).json({ 
        message: error?.message || "Something went wrong. Please try again." 
      });
    }
  });

  return httpServer;
}
