export const WORDS = [
  "the","quick","brown","fox","jumps","over","lazy","dog",
  "typescript","node","developer","keyboard","terminal",
  "accuracy","performance","application","system","random",
  "practice","speed","screen","monitor","interface"
];

export function generateText(count: number): string {
  let result: string[] = [];

  for (let i = 0; i < count; i++) {
    const word = WORDS[Math.floor(Math.random() * WORDS.length)];
    result.push(word);
  }

  return result.join(" ");
}