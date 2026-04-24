import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { initDB } from "../db/database";

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET not defined in environment variables");
}

const JWT_SECRET = process.env.JWT_SECRET;

export async function registerUser(name: string, email: string, password: string) {
  const db = await initDB();

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await db.run(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      name,
      email,
      hashedPassword
    );

    return { message: "User registered successfully" };
  } catch (error) {
    throw new Error("Email already exists");
  }
}

export async function loginUser(email: string, password: string) {
  const db = await initDB();

  const user = await db.get(
    "SELECT * FROM users WHERE email = ?",
    email
  );

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    JWT_SECRET as string,
    { expiresIn: "1h" }
  );

  return { token };
}

export async function updateProfile(userId: number, name: string) {
  const db = await initDB();

  await db.run(
    "UPDATE users SET name = ? WHERE id = ?",
    name,
    userId
  );

  return { message: "Profile updated successfully" };
}

export async function updatePassword(
  userId: number,
  currentPassword: string,
  newPassword: string
) {
  const db = await initDB();

  const user = await db.get(
    "SELECT * FROM users WHERE id = ?",
    userId
  );

  if (!user) {
    throw new Error("User not found");
  }

  const validPassword = await bcrypt.compare(
    currentPassword,
    user.password
  );

  if (!validPassword) {
    throw new Error("Current password is incorrect");
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await db.run(
    "UPDATE users SET password = ? WHERE id = ?",
    hashedPassword,
    userId
  );

  return { message: "Password updated successfully" };
}
