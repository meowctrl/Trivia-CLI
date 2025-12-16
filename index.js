const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const questions = [
  {
    question: "What does the term API stand for?",
    choices: ["A) Actual Program Interface", "B) Application Programming Interface", "C) Answer Problem Intelligence"],
    answer: 'B',
  },
  {
    question: "Which language compliments HTML in creating and designing web pages?",
    choices: ["A) JavaScript", "B) Python", "C) CSS"],
    answer: 'C',
  },
  {
    question: "What system manages executing tasks between the Call Stack and Callback Queue?",
    choices: ["A) Global Object", "B) Event Loop", "C) Package Manager"],
    answer: 'B',
  },
  {
    question: "What command is used to clone a GitHub repository in Terminal?",
    choices: ["A) Git Clone", "B) Copy", "C) cd"],
    answer: 'A',
  },
  {
    question: "What does the term CLI stand for?",
    choices: ["A) Computer Line Interface", "B) Closely Linked Interfaces", "C) Command Line Interface"],
    answer: 'C',
  },
  {
    question: "What command is used to change directories in Terminal?",
    choices: ["A) Change", "B) cd", "C) cd .."],
    answer: 'B',
  },
  {
    question: "What does DOM stand for?",
    choices: ["A) Document Or Module", "B) Document Object Map", "C) Document Object Model"],
    answer: 'C',
  },
];

let score = 0;
let currentQuestionIndex = 0;
let gameTimer;
const GAME_DURATION = 60000; 

function startGame() {
  console.log('Welcome to my Trivia CLI Lab quiz!');
  console.log('There will be one minute to answer the questions! Ready, Set, Go!\n');
  
  startTimer();
  askNextQuestion();
}

function startTimer() {
  gameTimer = setTimeout(() => {
    console.log('\nOut of time!');
    endGame();
  }, GAME_DURATION);
}

function askNextQuestion() {
  if (currentQuestionIndex < questions.length) {
    const current = questions[currentQuestionIndex];
    console.log(current.question);
    current.choices.forEach(choice => console.log(choice));
    rl.question('Your answer (A, B, C): ', (userInput) => {
      answerFeedback(userInput.toUpperCase(), current.answer);
    });
  } else {
    endGame();
  }
}

function answerFeedback(userInput, correctAnswer) {
  if (userInput === correctAnswer) {
    console.log('Correct!\n');
    score++;
  } else {
    console.log(`Incorrect! Here is the correct answer,: ${correctAnswer}.\n`);
  }
  currentQuestionIndex++;
  askNextQuestion();
}

function endGame() {
  clearTimeout(gameTimer);
  console.log(`\n Trivia CLI quiz completed! Here's how you did,: ${score}/${questions.length}`);
  rl.close();
}

startGame();