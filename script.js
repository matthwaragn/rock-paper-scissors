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
