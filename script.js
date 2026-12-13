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
