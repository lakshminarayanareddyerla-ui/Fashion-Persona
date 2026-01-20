import { db } from "./db";
import { profile, galleryItems, contactMessages, type Profile, type InsertProfile, type GalleryItem, type InsertGalleryItem, type ContactMessage, type InsertContactMessage } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getProfile(): Promise<Profile | undefined>;
  updateProfile(updates: Partial<InsertProfile>): Promise<Profile>;
  getGalleryItems(): Promise<GalleryItem[]>;
  createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem>;
  deleteGalleryItem(id: number): Promise<void>;
  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(msg: InsertContactMessage): Promise<ContactMessage>;
  markMessageRead(id: number): Promise<void>;
  deleteContactMessage(id: number): Promise<void>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getProfile(): Promise<Profile | undefined> {
    const result = await db.select().from(profile).limit(1);
    return result[0];
  }

  async updateProfile(updates: Partial<InsertProfile>): Promise<Profile> {
    const existing = await this.getProfile();
    if (!existing) {
      const [newProfile] = await db.insert(profile).values(updates as any).returning();
      return newProfile;
    }
    const [updated] = await db.update(profile)
      .set(updates)
      .where(eq(profile.id, existing.id))
      .returning();
    return updated;
  }

  async getGalleryItems(): Promise<GalleryItem[]> {
    return await db.select().from(galleryItems);
  }

  async createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem> {
    const [newItem] = await db.insert(galleryItems).values(item).returning();
    return newItem;
  }

  async deleteGalleryItem(id: number): Promise<void> {
    await db.delete(galleryItems).where(eq(galleryItems.id, id));
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return await db.select().from(contactMessages).orderBy(desc(contactMessages.id));
  }

  async createContactMessage(msg: InsertContactMessage): Promise<ContactMessage> {
    const [newMsg] = await db.insert(contactMessages).values(msg).returning();
    return newMsg;
  }

  async markMessageRead(id: number): Promise<void> {
    await db.update(contactMessages).set({ read: true }).where(eq(contactMessages.id, id));
  }

  async deleteContactMessage(id: number): Promise<void> {
    await db.delete(contactMessages).where(eq(contactMessages.id, id));
  }

  async seedData(): Promise<void> {
    const existingProfile = await this.getProfile();
    if (!existingProfile) {
      await this.updateProfile({
        name: "Lakshmi Narayana Reddy",
        title: "Fashion Enthusiast & Tech Professional",
        bio: "Bridging the gap between technology and high fashion. Based in the USA, with roots in Tirupati, India. I am passionate about fitness, travel, and exploring the cutting edge of style.",
        height: "5'11\"",
        location: "Phoenix, AZ, USA",
        email: "contact@example.com",
        salary: "$120,000/yr",
        details: {
          dob: "20 October 1996",
          zodiac: "Capricorn (Makara)",
          education: [
            { degree: "M.S. in Information Technology", year: "2022", school: "University in USA" },
            { degree: "B.Tech in Electronics and Communication", year: "2018", school: "India" }
          ],
          family: {
            father: "Mr. Venkat Ramana Reddy (Businessman)",
            mother: "Mrs. Sarada (Homemaker)",
            sister: "Ms. Dhanashree (MS IT, Los Angeles)"
          }
        }
      });
    }

    const currentItems = await this.getGalleryItems();
    if (currentItems.length <= 18) { // Only seed if we haven't added the new ones
      const newImages = [
        { imageUrl: "/images/high_res/me_1.jpg", category: "portrait", caption: "Personal Style 1", featured: true },
        { imageUrl: "/images/high_res/me_2.jpg", category: "fashion", caption: "Personal Style 2", featured: true },
        { imageUrl: "/images/high_res/me_3.jpg", category: "portrait", caption: "Personal Style 3", featured: true },
        { imageUrl: "/images/high_res/me_4.jpg", category: "lifestyle", caption: "Personal Style 4", featured: true },
        { imageUrl: "/images/high_res/me_5.jpg", category: "portrait", caption: "Personal Style 5", featured: true },
        { imageUrl: "/images/high_res/me_6.jpg", category: "fashion", caption: "Personal Style 6", featured: true },
        { imageUrl: "/images/high_res/me_7.jpg", category: "lifestyle", caption: "Personal Style 7", featured: true },
        { imageUrl: "/images/high_res/me_8.jpg", category: "portrait", caption: "Personal Style 8", featured: true },
        { imageUrl: "/images/high_res/me_9.jpg", category: "fashion", caption: "Personal Style 9", featured: true },
      ];

      for (const img of newImages) {
        // Check if already exists to avoid duplicates
        if (!currentItems.find(item => item.imageUrl === img.imageUrl)) {
          await this.createGalleryItem(img);
        }
      }
    }
  }
}

export const storage = new DatabaseStorage();
