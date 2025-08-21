function getComputerChoice() {
  const options = ["Rock", "Paper", "Scissor"];

  const randomIndex = Math.floor(Math.random() * options.length);

  return options[randomIndex];
}

function getHumanChoice() {
  return window.prompt("What is your choice Rock, Paper or Scissor?");
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  let humanChoiceInput = humanChoice.toLowerCase();
  let computerChoiceInput = computerChoice.toLowerCase();

  if (humanChoiceInput === "rock" && computerChoiceInput === "paper") {
    computerScore += 1;
    console.log(`You lose! ${computerChoiceInput} beats ${humanChoiceInput}`);
  } else if (humanChoiceInput === "rock" && computerChoiceInput === "scissor") {
    humanScore += 1;
    console.log(`You win! ${humanChoiceInput} beats ${computerChoiceInput}`);
  } else if (humanChoiceInput === "paper" && computerChoiceInput === "rock") {
    humanScore += 1;
    console.log(`You win! ${humanChoiceInput} beats ${computerChoiceInput}`);
  } else if (
    humanChoiceInput === "paper" &&
    computerChoiceInput === "scissor"
  ) {
    computerScore += 1;
    console.log(`You lose! ${computerChoiceInput} beats ${humanChoiceInput}`);
  } else if (humanChoiceInput === "scissor" && computerChoiceInput === "rock") {
    computerScore += 1;
    console.log(`You lose! ${computerChoiceInput} beats ${humanChoiceInput}`);
  } else if (
    humanChoiceInput === "scissor" &&
    computerChoiceInput === "paper"
  ) {
    humanScore += 1;
    console.log(`You win! ${humanChoiceInput} beats ${computerChoiceInput}`);
  } else {
    console.log("It's a tie!");
  }

  console.log(`Scores -> Human: ${humanScore}, Computer: ${computerScore}`);
}

function playGame() {
  for (let i = 0; i < 5; i++) {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }
}

playGame();
