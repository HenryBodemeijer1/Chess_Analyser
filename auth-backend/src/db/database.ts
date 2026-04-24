import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";

export async function initDB() {
  const dbPath = path.resolve(process.cwd(), "users.db");

  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )
  `);

  return db;
}
