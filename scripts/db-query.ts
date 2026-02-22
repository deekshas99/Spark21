#!/usr/bin/env tsx
/**
 * Database Query Script
 * Usage: tsx scripts/db-query.ts <command> [args]
 * 
 * Commands:
 *   list-products    - List all products
 *   list-waitlist    - List all waitlist entries
 *   list-users       - List all users
 *   list-projects    - List all projects
 *   add-product      - Add a new product (requires: name, category, author)
 */

import { db } from "../server/db";
import { products, waitlist, users, projects } from "@shared/schema";
import { eq } from "drizzle-orm";

const command = process.argv[2];

async function listProducts() {
  const allProducts = await db.select().from(products).orderBy(products.upvotes);
  console.log("\n📦 Products:");
  console.table(allProducts);
}

async function listWaitlist() {
  const entries = await db.select().from(waitlist);
  console.log("\n📧 Waitlist Entries:");
  console.table(entries);
}

async function listUsers() {
  const allUsers = await db.select().from(users);
  console.log("\n👤 Users:");
  console.table(allUsers.map(u => ({ id: u.id, username: u.username })));
}

async function listProjects() {
  const allProjects = await db.select().from(projects);
  console.log("\n🚀 Projects:");
  console.table(allProjects);
}

async function addProduct() {
  const name = process.argv[3];
  const category = process.argv[4];
  const author = process.argv[5];
  
  if (!name || !category || !author) {
    console.error("Usage: tsx scripts/db-query.ts add-product <name> <category> <author>");
    process.exit(1);
  }
  
  const [product] = await db.insert(products).values({
    name,
    category,
    author,
    upvotes: 0,
  }).returning();
  
  console.log("\n✅ Product added:");
  console.table([product]);
}

async function main() {
  try {
    switch (command) {
      case "list-products":
        await listProducts();
        break;
      case "list-waitlist":
        await listWaitlist();
        break;
      case "list-users":
        await listUsers();
        break;
      case "list-projects":
        await listProjects();
        break;
      case "add-product":
        await addProduct();
        break;
      default:
        console.log(`
Database Query Tool

Usage: tsx scripts/db-query.ts <command> [args]

Commands:
  list-products    - List all products
  list-waitlist    - List all waitlist entries
  list-users       - List all users
  list-projects    - List all projects
  add-product      - Add a new product
                     Usage: add-product <name> <category> <author>

Examples:
  tsx scripts/db-query.ts list-products
  tsx scripts/db-query.ts add-product "My AI Tool" "AI Assistant" "John Doe"
        `);
    }
  } catch (error: any) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

main();












