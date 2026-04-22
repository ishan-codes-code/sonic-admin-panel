import { db } from "./index";
import { sql } from "drizzle-orm";
import "dotenv/config";

async function migrateManually() {
  console.log("Adding role column manually...");
  try {
    // 1. Create Enum
    await db.execute(sql`DO $$ BEGIN
      CREATE TYPE user_role AS ENUM ('user', 'admin');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;`);
    
    // 2. Add Column
    await db.execute(sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS role user_role NOT NULL DEFAULT 'user';`);
    
    console.log("Migration successful!");
  } catch (error) {
    console.error("Migration failed:", error);
  }
}

migrateManually();
