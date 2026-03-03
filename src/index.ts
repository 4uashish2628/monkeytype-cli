#!/usr/bin/env node
import * as blessed from "blessed";
import { generateText } from "./words";
import { calculateAccuracy, calculateWPM } from "./engine";
import prompts from "prompts";
import { signup, login, logout } from "./components/auth";
import { getStats, saveTest } from "./components/stats";


const cmd = process.argv[2];

async function main() {

  if (cmd === "signup") {

    const res = await prompts([
      { type: "text", name: "email", message: "Email" },
      { type: "password", name: "password", message: "Password" }
    ]);

    await signup(res.email, res.password);
  }

  else if (cmd === "login") {

    const res = await prompts([
      { type: "text", name: "email", message: "Email" },
      { type: "password", name: "password", message: "Password" }
    ]);

    await login(res.email, res.password);
  }

  else if (cmd === "logout") {

    logout();
  }

  else if (cmd === "stats") {

    await getStats();
  }

  else if (cmd == "test"){
    startTypingTest();
  }

  else {

    console.log(`
Commands:
  monkey signup
  monkey login
  monkey logout
  monkey stats
  monkey test
`);
  }
}

async function startTypingTest(){
    const TEST_DURATION = 60;

const screen = blessed.screen({
  smartCSR: true,
  title: "Monkeytype CLI"
});

const text = generateText(40);

let typed = "";
let startTime: number | null = null;
let timeLeft = TEST_DURATION;

const textBox = blessed.box({
  top: 2,
  left: "center",
  width: "90%",
  height: 5,
  tags: true
});

const statsBox = blessed.box({
  top: 0,
  left: "center",
  width: "90%",
  height: 1
});

screen.append(statsBox);
screen.append(textBox);

function renderText() {

  let output = "";

  for (let i = 0; i < text.length; i++) {

    if (typed[i] == null)
      output += `{gray-fg}${text[i]}{/gray-fg}`;

    else if (typed[i] === text[i])
      output += `{green-fg}${text[i]}{/green-fg}`;

    else
      output += `{red-fg}${text[i]}{/red-fg}`;
  }

  textBox.setContent(output);
}

async function updateStats() {

  if (!startTime) return;

  const elapsed = (Date.now() - startTime) / 1000;

  const wpm = calculateWPM(typed, elapsed);
  const acc = calculateAccuracy(text, typed);

  statsBox.setContent(
    `Time: ${timeLeft}s | WPM: ${wpm} | Accuracy: ${acc}%`
  );
}

let testCompleted = false;

screen.on("keypress", (_, key) => {

  if (!startTime)
    startTime = Date.now();

  if (key.name === "escape" || key.ctrl && key.name === "c")
    process.exit();

  if (key.name === "backspace")
    typed = typed.slice(0, -1);

  else if (key.sequence)
    typed += key.sequence;

  renderText();
  updateStats();

  screen.render();
});

const timerInterval = setInterval(async() => {

  if (!startTime) return;

  timeLeft--;

  if (timeLeft <= 0 && !testCompleted) {
    testCompleted = true;
    clearInterval(timerInterval);

  const elapsed = TEST_DURATION;

  const wpm = calculateWPM(typed, elapsed);
  const acc = calculateAccuracy(text, typed);

  await saveTest(wpm, acc);

  screen.children.forEach(child => child.destroy());

  const resultBox = blessed.box({
    content:
      `Finished!\n\nWPM: ${wpm}\nAccuracy: ${acc}%\n\nPress Ctrl+C`,
    top: "center",
    left: "center",
    align: "center"
  });

  screen.append(resultBox);

  screen.render();
  
  setTimeout(() => {
    screen.destroy();
    process.exit(0);
  }, 3000);
}

}, 1000);

renderText();
screen.render();
}

main();