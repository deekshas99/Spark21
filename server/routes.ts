import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/waitlist", async (req, res) => {
    try {
      const schema = z.object({ email: z.string().email() });
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Please enter a valid email address." });
      }
      const entry = await storage.addToWaitlist({ email: parsed.data.email });
      return res.status(201).json(entry);
    } catch (error: any) {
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

  return httpServer;
}
