import { prisma } from "../db";
import { getSession } from "../session";
import test from "@prisma/client";

export async function saveTest(
  wpm: number,
  accuracy: number
) {

  const userId = getSession();

  if (!userId) {
    console.log("Not logged in");
    return;
  }

  await prisma.test.create({
    data: {
      wpm,
      accuracy,
      userId
    }
  });

  console.log("Test saved to cloud");
}

export async function getStats() {

  const userId = getSession();

  if (!userId) {
    console.log("Login first");
    return;
  }

  const tests =
    await prisma.test.findMany({
      where: { userId }
    });

  const avg =
    tests.reduce((sum : number, t : {wpm : number}) => sum + t.wpm, 0) /
    (tests.length || 1);

  console.log("Tests:", tests.length);
  console.log("Average WPM:", avg.toFixed(2));
}