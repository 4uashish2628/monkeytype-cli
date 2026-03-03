export function calculateAccuracy(original: string, typed: string): number {
  let correct = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === original[i]) correct++;
  }

  return Number(((correct / original.length) * 100).toFixed(2));
}

export function calculateWPM(typed: string, seconds: number): number {
  const words = typed.trim().split(/\s+/).length;
  return Number(((words / seconds) * 60).toFixed(2));
}