import { db } from "./db";
import { profile, galleryItems, type Profile, type InsertProfile, type GalleryItem, type InsertGalleryItem } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProfile(): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
  getGalleryItems(): Promise<GalleryItem[]>;
  createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getProfile(): Promise<Profile | undefined> {
    const result = await db.select().from(profile).limit(1);
    return result[0];
  }

  async createProfile(insertProfile: InsertProfile): Promise<Profile> {
    const [newProfile] = await db.insert(profile).values(insertProfile).returning();
    return newProfile;
  }

  async getGalleryItems(): Promise<GalleryItem[]> {
    return await db.select().from(galleryItems);
  }

  async createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem> {
    const [newItem] = await db.insert(galleryItems).values(item).returning();
    return newItem;
  }

  async seedData(): Promise<void> {
    const existingProfile = await this.getProfile();
    if (!existingProfile) {
      await this.createProfile({
        name: "Lakshmi Narayana Reddy",
        title: "Fashion Enthusiast & Tech Professional",
        bio: "Bridging the gap between technology and high fashion. Based in the USA, with roots in Tirupati, India. I am passionate about fitness, travel, and exploring the cutting edge of style.",
        height: "5'11\"",
        location: "Phoenix, AZ, USA",
        email: "contact@example.com",
        salary: "$120,000/yr", // Placeholder as requested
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

      const images = [
        // Portraits
        ...Array.from({ length: 12 }, (_, i) => ({
          imageUrl: `/images/portrait_${i + 1}.jpg`,
          category: 'portrait',
          caption: 'Lakshmi Narayana Reddy',
          featured: i < 4
        })),
        // Fashion
        ...Array.from({ length: 6 }, (_, i) => ({
          imageUrl: `/images/fashion_${i + 1}.jpg`,
          category: 'fashion',
          caption: 'Style & Trends',
          featured: i < 2
        }))
      ];

      for (const img of images) {
        await this.createGalleryItem(img);
      }
    }
  }
}

export const storage = new DatabaseStorage();
