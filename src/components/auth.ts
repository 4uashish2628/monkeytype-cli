import { prisma } from "../db";
import bcrypt from "bcrypt";
import { clearSession, saveSession } from "../session";

export async function signup(
  email: string,
  password: string
) {

  const existing =
    await prisma.user.findUnique({
      where: { email }
    });

  if (existing) {
    console.log("User already exists");
    return;
  }

  const hashed =
    await bcrypt.hash(password, 10);

  const user =
    await prisma.user.create({
      data: {
        email,
        password: hashed
      }
    });

  saveSession(user.id);

  console.log("Account created & logged in");
}

export async function login(
  email: string,
  password: string
) {

  const user =
    await prisma.user.findUnique({
      where: { email }
    });

  if (!user) {
    console.log("User not found");
    return;
  }

  const valid =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!valid) {
    console.log("Incorrect password");
    return;
  }

  saveSession(user.id);

  console.log("Logged in");
}

export async function logout(){
    clearSession();
    console.log("Logged out");
}
