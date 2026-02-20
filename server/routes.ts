import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Waitlist
  app.post("/api/waitlist", async (req, res) => {
    try {
      const data = insertWaitlistSchema.parse(req.body);
      const entry = await storage.addToWaitlist(data);
      res.json(entry);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // Projects (Mocked for dashboard preview)
  app.get("/api/projects", async (req, res) => {
    // In a real app, this would be filtered by session user
    const projects = await storage.getProjectsByUser(1); // Mock user 1
    res.json(projects);
  });

  // Products Leaderboard
  app.get("/api/products", async (req, res) => {
    const products = await storage.getLaunchedProducts();
    res.json(products);
  });

  app.post("/api/products/:id/upvote", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const product = await storage.upvoteProduct(id);
      res.json(product);
    } catch (err: any) {
      res.status(404).json({ error: err.message });
    }
  });

  return httpServer;
}
