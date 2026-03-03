import fs from "fs";

const FILE = ".session";

export function saveSession(userId: string) {
  fs.writeFileSync(FILE, userId);
}

export function getSession(): string | null {
  if (!fs.existsSync(FILE)) return null;
  return fs.readFileSync(FILE, "utf8");
}

export function clearSession() {
  if (fs.existsSync(FILE))
    fs.unlinkSync(FILE);
}