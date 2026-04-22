import { hash } from "bcryptjs";
import { db } from "./index";
import { users } from "./schema";
import "dotenv/config";

async function seedAdmin() {
  console.log("Seeding admin user...");
  
  const passwordHash = await hash("admin123", 12);
  
  try {
    await db.insert(users).values({
      name: "Sonic Admin",
      email: "admin@sonic.com",
      passwordHash: passwordHash,
      role: "admin",
    });
    console.log("Admin user created: admin@sonic.com / admin123");
  } catch (error) {
    console.error("Error seeding admin:", error);
  }
}

seedAdmin();
