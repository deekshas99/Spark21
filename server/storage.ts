import { users, type User, type InsertUser, type Project, type InsertProject, type Waitlist, type InsertWaitlist, type Product, type InsertProduct, projects, waitlist, products } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Project operations
  getProject(id: number): Promise<Project | undefined>;
  getProjectsByUser(userId: number): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;

  // Waitlist operations
  addToWaitlist(entry: InsertWaitlist): Promise<Waitlist>;
  updateWaitlistQuestions(email: string, questions: { question_1?: string | null; question_2?: string | null; question_3?: string | null }): Promise<Waitlist>;

  // Product operations
  getLaunchedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  upvoteProduct(id: number): Promise<Product>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getProject(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async getProjectsByUser(userId: number): Promise<Project[]> {
    return await db.select().from(projects).where(eq(projects.userId, userId));
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db.insert(projects).values(insertProject).returning();
    return project;
  }

  async addToWaitlist(entry: InsertWaitlist): Promise<Waitlist> {
    const [waitlistEntry] = await db.insert(waitlist).values(entry).returning();
    return waitlistEntry;
  }

  async updateWaitlistQuestions(email: string, questions: { question_1?: string | null; question_2?: string | null; question_3?: string | null }): Promise<Waitlist> {
    const [updated] = await db
      .update(waitlist)
      .set(questions)
      .where(eq(waitlist.email, email))
      .returning();
    if (!updated) throw new Error("Waitlist entry not found");
    return updated;
  }

  async getLaunchedProducts(): Promise<Product[]> {
    return await db.select().from(products).orderBy(desc(products.upvotes));
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }

  async upvoteProduct(id: number): Promise<Product> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    if (!product) throw new Error("Product not found");
    
    const [updatedProduct] = await db
      .update(products)
      .set({ upvotes: product.upvotes + 1 })
      .where(eq(products.id, id))
      .returning();
    return updatedProduct;
  }
}

export const storage = new DatabaseStorage();
