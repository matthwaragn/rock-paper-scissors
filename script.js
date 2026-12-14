playGame();

//Gameplay loop to five rounds and show a final score
function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let tiedScore = 0;

  for(i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  }

  alert(`Game over!
  Your points: ${humanScore}
  My points: ${computerScore}
  Tied games: ${tiedScore}`);

  //Decides a winner from the players' choices
  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      alert(`It's a tie! We both chose ${humanChoice}`);
      tiedScore++;
    } else if (humanChoice === "rock" && computerChoice === "scissors" ||
      humanChoice === "paper" && computerChoice === "rock" ||
      humanChoice === "scissors" && computerChoice === "paper") {
        alert(`You win! Your ${humanChoice} beats my ${computerChoice}`);
        humanScore++;
    } else {
      alert(`You lose! My ${computerChoice} beats your ${humanChoice}`);
      computerScore++;
    }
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
