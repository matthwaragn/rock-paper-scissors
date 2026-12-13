const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    alert(`It's a tie! We both chose ${humanChoice}`);
  } else if (humanChoice === "rock" && computerChoice === "scissors" ||
    humanChoice === "paper" && computerChoice === "rock" ||
    humanChoice === "scissors" && computerChoice === "paper") {
      alert(`You win! Your ${humanChoice} beats my ${computerChoice}`);
  } else {
    alert(`You lose! My ${computerChoice} beats your ${humanChoice}`);
  }
}

//Randomly picks "rock", "paper" or "scissors" for the computer
function getComputerChoice() {
  const randomFloat = Math.random();
  if (randomFloat < (1/3) ) {
    return "rock";
  } else if (randomFloat < (2/3) ) {
    return "paper";
  } else {
    return "scissors";
  }
}

//Prompts the user to choose "rock", "paper" or "scissors"
function getHumanChoice() {
  const userInput = prompt('Enter your choice as "rock", "paper" or "scissors".');
  return userInput.toLowerCase();
}
