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
      .set(updates as any)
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
    // Check if we have old seed images (from /images/high_res/) and replace with new ones
    const hasOldImages = currentItems.some(item => item.imageUrl.includes('/images/high_res/'));
    
    if (currentItems.length === 0 || hasOldImages) {
      // Clear old images if they exist
      if (hasOldImages) {
        for (const item of currentItems) {
          await this.deleteGalleryItem(item.id);
        }
      }
      
      const galleryImages = [
        { imageUrl: "/images/uploads/photo-1768934182043-461183085.jpg", category: "fashion", caption: "Fashion Look", featured: true },
        { imageUrl: "/images/uploads/photo-1768934222435-647765298.jpg", category: "lifestyle", caption: "Lifestyle", featured: true },
        { imageUrl: "/images/uploads/photo-1768934237127-602644716.jpg", category: "fashion", caption: "Fashion", featured: true },
        { imageUrl: "/images/uploads/photo-1768934253903-508971422.jpg", category: "lifestyle", caption: "Lifestyle", featured: true },
        { imageUrl: "/images/uploads/photo-1768934277748-684108939.jpg", category: "fashion", caption: "Fashion", featured: true },
        { imageUrl: "/images/uploads/photo-1768934311407-257966928.jpg", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768934350837-639805284.jpg", category: "fashion", caption: "Fashion", featured: true },
        { imageUrl: "/images/uploads/photo-1768934392490-846468165.jpg", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768934462392-225407961.jpg", category: "fashion", caption: "Fashion", featured: true },
        { imageUrl: "/images/uploads/photo-1768934484615-46166291.JPG", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768934532250-919699770.jpg", category: "lifestyle", caption: "Lifestyle", featured: true },
        { imageUrl: "/images/uploads/photo-1768934549909-776101726.JPG", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768934574606-607799734.JPG", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768934620488-40460627.jpg", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768934648575-620815165.jpg", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768934789941-593354346.JPG", category: "fashion", caption: "Fashion", featured: true },
        { imageUrl: "/images/uploads/photo-1768934906142-585328533.jpg", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768934916281-470752654.jpg", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768935034298-934904219.jpg", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768935193087-867006575.jpg", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768935252519-117750665.jpg", category: "portrait", caption: "Portrait", featured: true },
        { imageUrl: "/images/uploads/photo-1768935366986-533725535.jpg", category: "portrait", caption: "Portrait", featured: true },
      ];

      for (const img of galleryImages) {
        await this.createGalleryItem(img);
      }
    }
  }
}

export const storage = new DatabaseStorage();
