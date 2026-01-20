import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const profile = pgTable("profile", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  title: text("title").notNull(),
  bio: text("bio").notNull(),
  height: text("height"),
  location: text("location"),
  email: text("email"),
  phone: text("phone"),
  salary: text("salary"), // Stored as text for flexibility (e.g. "$120k/yr")
  details: jsonb("details").$type<{
    dob: string;
    zodiac: string;
    education: { degree: string; year: string; school?: string }[];
    family: { father: string; mother: string; sister: string };
  }>(),
});

export const galleryItems = pgTable("gallery_items", {
  id: serial("id").primaryKey(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(), // 'portrait', 'fashion', 'lifestyle'
  caption: text("caption"),
  featured: boolean("featured").default(false),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: text("created_at").notNull(),
  read: boolean("read").default(false),
});

// === SCHEMAS ===

export const insertProfileSchema = createInsertSchema(profile);
export const insertGalleryItemSchema = createInsertSchema(galleryItems);
export const insertContactMessageSchema = createInsertSchema(contactMessages).omit({ id: true, read: true });

// === TYPES ===

export type Profile = typeof profile.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;

export type GalleryItem = typeof galleryItems.$inferSelect;
export type InsertGalleryItem = z.infer<typeof insertGalleryItemSchema>;

export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
