const choiceCards = document.querySelectorAll(".card")

let playerScore = 0;
let computerScore = 0;
let winner = "";

// Get Computer Choice
function getComputerChoice() {
  const choice = ["Rock", "Paper", "Scissors"][Math.floor(Math.random() * 3)];
  return choice.toLowerCase();
}

// Compare Choices to Determine Winner
function determineWinner(user, computer) {
  if (user == computer) return "tie";
  if (
    (user == "rock" && computer == "scissors") ||
    (user == "paper" && computer == "rock") ||
    (user == "scissors" && computer == "paper")
  ) {
    playerScore += 1;
    return "win";
  }
  computerScore += 1;
  return "lose";
}

//Display the result of esch game round
function displayResult(user, computer, result) {
  if (result == "tie")
    console.log(`You: ${user} \nMo: ${computer} \nResult: It's a tie`);
  else console.log(`You: ${user} \nMo: ${computer} \nResult: You ${result}`);
}

//Invoke each round gameplay
function playRound(e) {
  const user = e.currentTarget.id;
  console.log(user)
  const computer = getComputerChoice();
  const result = determineWinner(user, computer);
  displayResult(user, computer, result);
}

choiceCards.forEach(item => {
  item.addEventListener("click", playRound)
})

// choiceCards.forEach(item => {
//   item.addEventListener("click", (e) => {
//   console.log(e.currentTarget)
// })
// })
