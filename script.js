/*
===========================================================
CYBERSECURITY AWARENESS GAME — JAVASCRIPT
Question content, scoring, progress saving and sharing live here.
===========================================================
*/

"use strict";

/* CONFIGURATION: change these values after publishing.
   Replace GAME_URL with your actual Neocities address.
   Leave LEARNING_RESOURCE_URL empty until you choose a trusted HTTPS resource.
*/
const GAME_URL = "https://cybersecurityawarenessmonth.neocities.org/";
const LEARNING_RESOURCE_URL = ""; // Example format only: "https://www.cisa.gov/secure-our-world"
const STORAGE_KEY = "cyberAwareQuizProgress_v1";
const ENABLE_OPTIONAL_STATISTICS = false; // No external submissions are implemented by default.
const SHOW_DIGITAL_RAIN = true; // Change to false to disable the background animation.

/* QUESTION DATA: edit question text, options, explanation and cyberTip here.
   correctIndex uses zero-based indexing: 0 = A, 1 = B, 2 = C.
*/
const QUESTIONS = [
  {
    question: "You receive an SMS saying your bank account will be frozen in 10 minutes unless you verify your details through a link. What is the safest response?",
    options: [
      "Open the link in incognito mode so your information cannot be tracked.",
      "Contact the bank using its official app or phone number to check whether there is an issue.",
      "Reply asking the sender to prove they work for the bank."
    ],
    correctIndex: 1,
     /*explanation: "Incognito mode does not protect you from phishing. Contact your bank through a trusted channel instead of using the suspicious link.",*/
    cyberTip: "Verify before you click. Open your bank's official app or call the number on your bank card. Don't use contact details supplied in a suspicious message.",
    help: "This is a common phishing tactic: a message creates urgency so you act before checking it. Do not use the message's link or phone number. Contact the bank through an app you already trust or a number from your bank card.",
    /*summary: "Use a trusted channel to contact your bank."*/
  },
  {
    question: "Why can reusing a password be dangerous even if the password is very strong?",
    options: [
      "A data breach at one service may let attackers try the same credentials elsewhere.",
      "Strong passwords become easier to guess after exactly 90 days.",
      "Password reuse matters only if you store the password in your browser."
    ],
    correctIndex: 0,
     /*explanation: "If attackers obtain your password from one breached service, they may try it on your other accounts.",*/
    cyberTip: "Use a unique password for every account. A reputable password manager can generate and store strong passwords for you.",
    help: "Attackers sometimes use stolen username-and-password pairs on many other websites, a tactic known as credential stuffing. A unique password limits the damage if one service is breached.",
     /*summary: "A password leak can put other accounts at risk."*/
  },
  {
    question: "You receive an unexpected email attachment called 'Invoice.pdf.exe'. What is the safest interpretation?",
    options: [
      "It is a PDF because the filename begins with 'Invoice.pdf'.",
      "It is safe if the sender's email address looks familiar.",
      "The final extension suggests it is an executable file, so do not open it without verification."
    ],
    correctIndex: 2,
     /*explanation: "The final extension is .exe, which indicates an executable file on Windows. The filename may be designed to disguise what the file really is.",*/
    cyberTip: "Check the complete filename and verify unexpected attachments through a trusted channel. Never open a suspicious file just because the sender looks familiar.",
    help: "A filename can be deliberately misleading. On Windows, .exe commonly identifies a program that can run code. Unexpected files should be verified independently before opening; familiar-looking sender details are not proof of safety.",
     /*summary: "The final file extension matters."*/
  },
  {
    question: "You get a notification that your email address appeared in a data breach. What does this necessarily mean?",
    options: [
      "Every account you own has already been taken over.",
      "Your device must have malware installed.",
      "Your information appeared in an exposed dataset, but the notification alone does not prove that any account was accessed."
    ],
    correctIndex: 2,
     /*explanation: "A breach notification does not automatically mean someone has accessed your accounts or installed malware on your device.",*/
    cyberTip: "Check which service was affected. Change exposed or reused passwords, enable multifactor authentication, and be alert for suspicious messages.",
    help: "A breach can expose different kinds of information, and the notification alone may not tell you whether anyone used it. Check the affected service through its official site, change relevant reused passwords and turn on multifactor authentication where possible.",
     /*summary: "An exposure alert is important, but it is not proof of account takeover."*/
  },
  {
    question: "You're at a coffee shop and see two networks: `CoffeeShop_Free_WiFi` and `CoffeeShop_Free_WiFi_5G`. Which one is safe?",
    options: [
      "The one with `5G` in its name because it's more advanced.",
      "The first one because it sounds like the official network.",
      "Neither is automatically trustworthy; ask the staff which network is legitimate and use secure connections."
    ],
    correctIndex: 2,
     /*explanation: "A network name alone cannot prove that a Wi-Fi network is genuine. A malicious network can imitate the name of a legitimate one.",*/
    cyberTip: "Confirm the correct network with staff. Avoid ignoring browser security warnings, and use your mobile connection for sensitive tasks if you cannot establish that the Wi-Fi is legitimate.",
    help: "A Wi-Fi name (SSID) is just a label; it does not prove who operates the network. Ask staff for the exact network name, avoid sensitive activity on untrusted connections and never bypass browser certificate warnings.",
     /*summary: "A familiar Wi-Fi name is not proof of legitimacy."*/
  },
  {
    question: "You're shopping online and notice a padlock next to the website address. Does this guarantee that the store is legitimate?",
    options: [
      "Yes, the padlock means the website has been approved as trustworthy.",
      "No, it generally means the connection is encrypted, but scammers can also use encrypted websites.",
      "Yes, as long as the website accepts credit cards."
    ],
    correctIndex: 1,
     /*explanation: "HTTPS encrypts the connection between your browser and the website, but it does not guarantee that the website owner is honest.",*/
    cyberTip: "Check the web address carefully, research unfamiliar stores, and use a trusted payment method. Don't mistake encryption for proof that a business is legitimate.",
    help: "HTTPS helps protect information while it travels between your browser and the site. It does not certify that a shop is honest. Check spelling in the address, look for independent reputation information and be cautious of deals that feel suspicious.",
     /*summary: "Encryption is useful, but it does not prove a store is honest."*/
  },
  {
    question: "You download a simple wallpaper app. It asks for access to your contacts, microphone, camera and location. What is the smartest response?",
    options: [
      "Review whether those permissions are genuinely necessary and deny unnecessary access.",
      "Accept everything because apps need lots of permissions to function properly.",
      "Accept everything, then uninstall the app after choosing your wallpaper."
    ],
    correctIndex: 0,
     /*explanation: "An app may request permissions it does not genuinely need. Unnecessary access can expose more information than you intended to share.",*/
    cyberTip: "Review app permissions before granting them. Deny unnecessary access and uninstall apps you don't trust.",
    help: "Permissions give an app access to parts of your device or data. A wallpaper app usually has no obvious need for your contacts or microphone. Deny permissions that do not fit the app's purpose and review them again later in settings.",
     /*summary: "Only grant permissions an app genuinely needs."*/
  },
  {
    question: "You receive an email that looks like it's from Netflix saying your payment failed. Which detail is the biggest warning sign?",
    options: [
      "The email says your payment needs attention and includes a button to update your details.",
      "The sender's address is `netflix-billing@support-account123.com`, rather than an official Netflix domain.",
      "The email contains the Netflix logo and uses red text to highlight the payment problem."
    ],
    correctIndex: 1,
    /* explanation: "The sender address uses a suspicious domain that does not appear to be Netflix's official domain. Logos and professional formatting can easily be copied.",*/
    cyberTip: "Check the full sender address, but remember that sender details can sometimes be spoofed. Instead of clicking an unexpected payment link, open the official service directly and check your account.",
    help: "Scammers can copy a company's logo and style. The domain after the @ sign is an important clue, but sender details can also be spoofed. The safer route is to open the service's official app or type its known address yourself.",
    /* summary: "The sender's domain is suspicious; verify through the official service."*/
  },
  {
    question: "You're creating a password for your email account. Which option is the safest choice?",
    options: [
      "`Nats2026!` — your name, the current year and a special character.",
      "`Summer2026!` — a familiar word, numbers and a symbol.",
      "A long, unique, randomly generated password stored in a reputable password manager."
    ],
    correctIndex: 2,
    /* explanation: "Predictable words, names and dates can be guessed. A long, unique password makes it harder for attackers to access your account, while a password manager helps you avoid reusing passwords.",*/
    cyberTip: "Use a different password for every account, enable multifactor authentication, and never share your passwords or verification codes.",
    help: "Length, uniqueness and randomness are more useful than predictable substitutions or adding a symbol to a familiar word. A password manager can generate and store unique passwords so you do not have to memorise every one.",
    /* summary: "Choose a long, unique, randomly generated password.",*/
  },
  {
    question: "An AI chatbot asks for your banking PIN to help with a payment. What do you do?",
    options: [
      "Give it the PIN.",
      "Share only part of it.",
      "Never share your PIN; use official support."
    ],
    correctIndex: 2,
     /*explanation: "AI can sound convincing, but it can still mislead you. A chatbot should not need your banking PIN to help you with a payment.",*/
    cyberTip: "Never share your banking PIN or one-time verification codes with a chatbot. Use your bank's official app or verified support channel.",
    help: "A chatbot can produce confident-sounding but incorrect or unsafe requests. Your banking PIN and one-time codes are secret credentials. Stop the interaction and contact your bank through its official app or verified support channel.",
     /*summary: "Keep your PIN private and use official support." */
  }
];

/* GAME STATE */
let currentQuestion = 0;
let answers = Array(QUESTIONS.length).fill(null);
let score = 0;
let firstWrongTooltipShown = false;
let gameStarted = false;
let lastFocusedAnswer = null;

/* DOM REFERENCES */
const introScreen = document.getElementById("intro-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");
const startButton = document.getElementById("start-button");
const questionCount = document.getElementById("question-count");
const progressTrack = document.getElementById("progress-track");
const progressFill = document.getElementById("progress-fill");
const questionTitle = document.getElementById("question-title");
const answerList = document.getElementById("answer-list");
const feedbackPanel = document.getElementById("feedback-panel");
const feedbackLabel = document.getElementById("feedback-label");
/*const feedbackSummary = document.getElementById("feedback-summary");*/
/*const explanationText = document.getElementById("explanation-text");*/
const cyberTipText = document.getElementById("cyber-tip-text");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");
const helpButton = document.getElementById("help-button");
const helpPanel = document.getElementById("help-panel");
const helpClose = document.getElementById("help-close");
const helpCopy = document.getElementById("help-copy");
const helpTooltip = document.getElementById("help-tooltip");
const finalScore = document.getElementById("final-score");
const shareGameButton = document.getElementById("share-game-button");
const downloadCardButton = document.getElementById("download-card-button");
const shareStatus = document.getElementById("share-status");
const replayButton = document.getElementById("replay-button");
const resultsRestartButton = document.getElementById("results-restart-button");
const resourceSection = document.getElementById("resource-section");
const resourceLink = document.getElementById("resource-link");

/* SAFER STORAGE: all storage operations can fail, so the game must not depend on them. */
function storageAvailable() {
  try {
    const testKey = "__cyber_quiz_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    return false;
  }
}

function saveProgress() {
  try {
    if (!storageAvailable()) return;
    const data = {
      version: 1,
      currentQuestion,
      answers,
      score,
      firstWrongTooltipShown,
      gameStarted,
      completed: currentQuestion >= QUESTIONS.length
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    /* Storage disabled/full: continue the game in memory only. */
  }
}

function loadProgress() {
  try {
    if (!storageAvailable()) return false;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data || data.version !== 1 || !Array.isArray(data.answers) ||
        data.answers.length !== QUESTIONS.length ||
        !Number.isInteger(data.currentQuestion) ||
        data.currentQuestion < 0 || data.currentQuestion > QUESTIONS.length ||
        typeof data.firstWrongTooltipShown !== "boolean") {
      window.localStorage.removeItem(STORAGE_KEY);
      return false;
    }

    const cleanAnswers = data.answers.map((answer) => {
      if (answer === null) return null;
      if (!answer || !Number.isInteger(answer.selectedIndex) ||
          answer.selectedIndex < 0 || answer.selectedIndex > 2 ||
          typeof answer.correct !== "boolean") return null;
      return { selectedIndex: answer.selectedIndex, correct: answer.correct };
    });

    /* Recalculate score from validated answer records; never trust saved score. */
    const calculatedScore = cleanAnswers.reduce((total, answer, index) => {
      return total + (answer && answer.selectedIndex === QUESTIONS[index].correctIndex ? 1 : 0);
    }, 0);

    currentQuestion = data.currentQuestion;
    answers = cleanAnswers;
    score = calculatedScore;
    firstWrongTooltipShown = data.firstWrongTooltipShown;
    gameStarted = data.gameStarted === true;

    /* Keep the current question if it was answered so its feedback can be restored after refresh. */
    if (currentQuestion < QUESTIONS.length && answers[currentQuestion] !== null) {
      /* renderQuestion() restores the locked answers, explanation and cyber tip. */
    }
    return gameStarted;
  } catch (error) {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (ignored) {}
    return false;
  }
}

function clearSavedProgress() {
  try { window.localStorage.removeItem(STORAGE_KEY); } catch (error) {}
}

/* NAVIGATION */
function showScreen(screen) {
  introScreen.hidden = screen !== "intro";
  quizScreen.hidden = screen !== "quiz";
  resultsScreen.hidden = screen !== "results";
}

function startGame() {
  gameStarted = true;
  showScreen("quiz");
  renderQuestion();
  saveProgress();
  questionTitle.focus();
}

function renderQuestion() {
  if (currentQuestion >= QUESTIONS.length) {
    showResults();
    return;
  }

  const question = QUESTIONS[currentQuestion];
  questionCount.replaceChildren();
  const countLabel = document.createTextNode("QUESTION ");
  const countStrong = document.createElement("strong");
  countStrong.textContent = String(currentQuestion + 1);
  const countTotal = document.createElement("span");
  countTotal.textContent = "/" + QUESTIONS.length;
  questionCount.append(countLabel, countStrong, countTotal);
  questionTitle.textContent = question.question;
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion));
  progressFill.style.width = ((currentQuestion / QUESTIONS.length) * 100) + "%";

  answerList.replaceChildren();
  feedbackPanel.hidden = true;
  feedbackPanel.classList.remove("is-incorrect");
  nextButton.hidden = true;
  helpPanel.hidden = true;
  helpButton.setAttribute("aria-expanded", "false");
  helpTooltip.hidden = true;
  helpCopy.textContent = question.help;

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.dataset.answerIndex = String(index);
    button.setAttribute("aria-label", String.fromCharCode(65 + index) + ". " + option);

    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.className = "answer-text";
    text.textContent = option;

    button.append(letter, text);
    button.addEventListener("click", () => submitAnswer(index));
    answerList.appendChild(button);
  });

  if (answers[currentQuestion]) {
    /* A previously answered question is rendered locked and with its feedback restored. */
    showFeedback(answers[currentQuestion].selectedIndex);
  }
}

function submitAnswer(selectedIndex) {
  if (currentQuestion >= QUESTIONS.length || answers[currentQuestion] !== null) return;
  if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex > 2) return;

  lastFocusedAnswer = document.activeElement;
  const question = QUESTIONS[currentQuestion];
  const correct = selectedIndex === question.correctIndex;
  answers[currentQuestion] = { selectedIndex, correct };
  if (correct) score += 1;

  if (!correct && !firstWrongTooltipShown) {
    firstWrongTooltipShown = true;
    helpTooltip.hidden = false;
    window.setTimeout(() => { helpTooltip.hidden = true; }, 5200);
  }

  showFeedback(selectedIndex);
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion + 1));
  progressFill.style.width = (((currentQuestion + 1) / QUESTIONS.length) * 100) + "%";
  saveProgress();
}

function showFeedback(selectedIndex) {
  const question = QUESTIONS[currentQuestion];
  const correct = selectedIndex === question.correctIndex;
  const buttons = answerList.querySelectorAll(".answer-button");

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correctIndex) button.classList.add("is-correct");
    else if (index === selectedIndex && !correct) button.classList.add("is-incorrect");
    else button.classList.add("is-muted");
    const letter = button.querySelector(".answer-letter");
    if (index === question.correctIndex) letter.textContent = "✓";
    else if (index === selectedIndex && !correct) letter.textContent = "×";
  });

  feedbackPanel.hidden = false;
  feedbackPanel.classList.toggle("is-incorrect", !correct);
  /*feedbackLabel.textContent = correct ? "CORRECT" : "NOT";*/

 /* if (correct) {
    feedbackSummary.textContent = question.summary;
  } else {
    feedbackSummary.textContent = "Correct answer: " + String.fromCharCode(65 + question.correctIndex) + ". " + question.options[question.correctIndex];
  }

  explanationText.textContent = question.explanation;*/
  cyberTipText.textContent = question.cyberTip;
  nextButton.hidden = false;
  nextButton.textContent = currentQuestion === QUESTIONS.length - 1 ? "SEE RESULTS" : "NEXT";
  saveProgress();
}

function goToNextQuestion() {
  if (currentQuestion >= QUESTIONS.length || answers[currentQuestion] === null) return;
  currentQuestion += 1;
  saveProgress();
  renderQuestion();
  if (!quizScreen.hidden) questionTitle.focus();
}

function showResults() {
  currentQuestion = QUESTIONS.length;
  progressTrack.setAttribute("aria-valuenow", String(QUESTIONS.length));
  progressFill.style.width = "100%";
  showScreen("results");

  finalScore.textContent = String(score);
  saveProgress();

  if (LEARNING_RESOURCE_URL && /^https:\/\/[^ ]+$/i.test(LEARNING_RESOURCE_URL) &&
      !LEARNING_RESOURCE_URL.includes("YOUR-") && !LEARNING_RESOURCE_URL.includes("example.com")) {
    resourceLink.href = LEARNING_RESOURCE_URL;
    resourceSection.hidden = false;
  } else {
    resourceSection.hidden = true;
  }
  document.getElementById("results-title").focus();
}

function restartQuiz() {
  currentQuestion = 0;
  answers = Array(QUESTIONS.length).fill(null);
  score = 0;
  firstWrongTooltipShown = false;
  clearSavedProgress();
  helpPanel.hidden = true;
  helpTooltip.hidden = true;
  gameStarted = true;
  saveProgress();
  showScreen("quiz");
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "auto" });
  questionTitle.focus();
}

function replayQuiz() {
  currentQuestion = 0;
  answers = Array(QUESTIONS.length).fill(null);
  score = 0;
  firstWrongTooltipShown = false;
  gameStarted = true;
  saveProgress();
  showScreen("quiz");
  renderQuestion();
  questionTitle.focus();
}

/* HELP PANEL: stays on the page and always describes the current question. */
function toggleHelp() {
  const opening = helpPanel.hidden;
  helpPanel.hidden = !opening;
  helpButton.setAttribute("aria-expanded", String(opening));
  helpTooltip.hidden = true;
  if (opening) helpClose.focus();
  else helpButton.focus();
}

/* SHARING: update GAME_URL after publishing. Never include individual answers. */
function getGameUrl() {
  if (GAME_URL && !GAME_URL.includes("YOUR-SITE")) return GAME_URL;
  return window.location.href;
}

async function copyText(textToCopy) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(textToCopy);
      return true;
    }
  } catch (error) {}
  /* Fallback for browsers without Clipboard API. */
  const temporary = document.createElement("textarea");
  temporary.value = textToCopy;
  temporary.setAttribute("readonly", "");
  temporary.style.position = "fixed";
  temporary.style.opacity = "0";
  temporary.style.pointerEvents = "none";
  document.body.appendChild(temporary);
  temporary.select();
  let copied = false;
  try { copied = document.execCommand("copy"); } catch (error) { copied = false; }
  temporary.remove();
  return copied;
}

async function shareGame() {
  const url = getGameUrl();
  const shareData = {
    title: "Cybersecurity Awareness Challenge",
    text: "Think you can spot phishing, password risks and online scams? Take the Cybersecurity Awareness Challenge.",
    url
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      shareStatus.textContent = "Share options opened.";
      return;
    } catch (error) {
      if (error && error.name === "AbortError") {
        shareStatus.textContent = "Sharing cancelled.";
        return;
      }
    }
  }
  const copied = await copyText(url);
  shareStatus.textContent = copied ? "Game link copied. Paste it into your post or message." : "Copy this game link from your browser address bar: " + url;
}

/* OPTIONAL RESULT CARD: generated locally with canvas; no upload or external service. */
function downloadResultCard() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas unavailable");

    context.fillStyle = "#090d0b";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "#2b3930";
    context.lineWidth = 3;
    context.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
    context.fillStyle = "#9cff57";
    context.fillRect(28, 28, 130, 5);
    context.font = "bold 25px monospace";
    context.fillText("CYBER AWARENESS CHALLENGE", 70, 100);
    context.fillStyle = "#f1f5f1";
    context.font = "900 58px sans-serif";
    context.fillText("I tested my cyber awareness.", 70, 190);
    context.fillStyle = "#9cff57";
    context.font = "900 112px sans-serif";
    context.fillText(score + "/10", 70, 345);
    context.fillStyle = "#b7c5ba";
    context.font = "bold 31px monospace";
    context.fillText(Math.round(score / QUESTIONS.length * 100) + "%  |  CYBER AWARENESS", 75, 410);
    context.fillStyle = "#dce7dd";
    context.font = "28px sans-serif";
    context.fillText("Think. Verify. Protect.", 70, 505);
    context.fillStyle = "#9cff57";
    context.font = "22px monospace";
    context.fillText(getGameUrl(), 70, 558);

    const link = document.createElement("a");
    link.download = "cyber-awareness-result.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    shareStatus.textContent = "Result card saved to your device.";
  } catch (error) {
    shareStatus.textContent = "This browser could not create the result card. Try a browser that supports canvas downloads.";
  }
}

/* DIGITAL RAIN: low-contrast canvas animation, paused when hidden/reduced-motion. */
function setupDigitalRain() {
  const canvas = document.getElementById("digital-rain");
  if (!SHOW_DIGITAL_RAIN || !canvas) {
    if (canvas) canvas.style.display = "none";
    return;
  }
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    canvas.style.display = "none";
    return;
  }

  const context = canvas.getContext("2d");
  if (!context) {
    canvas.style.display = "none";
    return;
  }

  const fragments = ["101010", "ACCESS", "FIREWALL", "ENCRYPT", "TCP/IP", "HASH", "010101", "AUTH", "SECURE", "PACKET", "0xAF", "VERIFY", "101", "NODE"];
  let width = 0;
  let height = 0;
  let columns = [];
  let animationFrame = null;
  let lastFrame = 0;
  const fontSize = 14;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.ceil(width / (fontSize * 5));
    columns = Array.from({ length: count }, () => Math.random() * -height / 3);
  }

  function draw(timestamp) {
    animationFrame = null;
    if (document.hidden) return;
    if (timestamp - lastFrame < 70) {
      animationFrame = window.requestAnimationFrame(draw);
      return;
    }
    lastFrame = timestamp;
    context.fillStyle = "rgba(9, 13, 11, 0.13)";
    context.fillRect(0, 0, width, height);
    context.font = fontSize + "px monospace";
    context.fillStyle = "rgba(156, 255, 87, 0.34)";
    for (let index = 0; index < columns.length; index += 1) {
      const text = fragments[(Math.random() * fragments.length) | 0];
      const x = index * fontSize * 5;
      const y = columns[index];
      context.fillText(text, x, y);
      columns[index] += fontSize * (Math.random() > 0.97 ? 2.4 : 0.8);
      if (columns[index] > height + 30 && Math.random() > 0.97) columns[index] = -20;
    }
    animationFrame = window.requestAnimationFrame(draw);
  }

  function start() {
    if (!document.hidden && animationFrame === null) {
      animationFrame = window.requestAnimationFrame(draw);
    }
  }
  function stop() {
    if (animationFrame !== null) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
  }

  resize();
  start();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
  window.addEventListener("resize", resize, { passive: true });
}

/* OPTIONAL STATISTICS: deliberately no external submission endpoint is implemented.
   ENABLE_OPTIONAL_STATISTICS remains false. Do not add a Google Form endpoint expecting
   private or verified results; client-side submissions can be discovered and altered.
*/
function initializeOptionalStatistics() {
  if (!ENABLE_OPTIONAL_STATISTICS) return;
  /* Add only after choosing a service and documenting its data collection and privacy terms. */
  console.warn("Optional statistics are enabled in configuration, but no endpoint is configured. No data was sent.");
}

/* EVENT LISTENERS */
startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", restartQuiz);
resultsRestartButton.addEventListener("click", restartQuiz);
replayButton.addEventListener("click", replayQuiz);
helpButton.addEventListener("click", toggleHelp);
helpClose.addEventListener("click", () => {
  helpPanel.hidden = true;
  helpButton.setAttribute("aria-expanded", "false");
  helpButton.focus();
});
shareGameButton.addEventListener("click", shareGame);
downloadCardButton.addEventListener("click", downloadResultCard);

/* Close help when Escape is pressed; no focus trap is used. */
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !helpPanel.hidden) {
    helpPanel.hidden = true;
    helpButton.setAttribute("aria-expanded", "false");
    helpButton.focus();
  }
});

/* INITIALIZE: always show the intro so saved attempts cannot skip the opening screen. */
setupDigitalRain();
initializeOptionalStatistics();
showScreen("intro");

/* Keep this line as a quick check when editing: the quiz must contain exactly ten questions. */
if (QUESTIONS.length !== 10) {
  console.error("Cyber Awareness Challenge must contain exactly 10 questions.");
}
