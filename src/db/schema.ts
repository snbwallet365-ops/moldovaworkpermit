import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const companies = pgTable("companies", {
  slug: varchar("slug", { length: 120 }).primaryKey(),
  name: text("name").notNull(),
  logo: text("logo"),
  description: text("description").notNull().default("Angajăm:"),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 200 }).notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: varchar("role", { length: 20 }).notNull().default("candidate"),
  companyName: text("company_name"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 200 }).notNull(),
  title: text("title").notNull(),
  companySlug: varchar("company_slug", { length: 120 }).notNull(),
  companyName: text("company_name").notNull(),
  categorySlug: varchar("category_slug", { length: 60 }).notNull(),
  profession: text("profession").notNull().default(""),
  city: text("city").notNull(),
  salary: text("salary"),
  employment: text("employment").notNull().default("Normă întreagă"),
  description: text("description").notNull(),
  vip: boolean("vip").notNull().default(false),
  ownerId: integer("owner_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const cvs = pgTable("cvs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  name: text("name").notNull(),
  position: text("position").notNull(),
  city: text("city").notNull(),
  salary: text("salary"),
  experience: text("experience").notNull().default(""),
  about: text("about").notNull().default(""),
  phone: text("phone"),
  email: text("email"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const applications = pgTable("applications", {
  id: serial("id").primaryKey(),
  jobId: integer("job_id").notNull(),
  userId: integer("user_id"),
  name: text("name").notNull(),
  phone: text("phone"),
  email: text("email").notNull(),
  letter: text("letter"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 200 }).notNull().unique(),
  name: text("name").notNull(),
  position: text("position").notNull(),
  city: text("city").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const priceRequests = pgTable("price_requests", {
  id: serial("id").primaryKey(),
  plan: text("plan").notNull(),
  company: text("company").notNull(),
  phone: text("phone").notNull(),
  contact: text("contact"),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
