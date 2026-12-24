const choiceCards = document.querySelectorAll(".card")
const wrapper = document.querySelector(".wrapper")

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
  if (user == computer) return {winner: "This round was a tie!", why: `Choices are the same`, token: "tie-bg"};;
  if (
    (user == "rock" && computer == "scissors") ||
    (user == "paper" && computer == "rock") ||
    (user == "scissors" && computer == "paper")
  ) {
    playerScore += 1;
    return {winner: "You win this round!", why: `${user} beats ${computer}`, token: "win-bg"};
  }
  computerScore += 1;
  return {winner: "You lose this round!", why: `${computer} beats ${user}`, token: "lose-bg"};
}

//Display the result of esch game round
function displayResult(user, computer, result) {
  wrapper.innerHTML = (`
              <div class="display ${result.token}">
                <div class="human-choice choice-details">
                  <img src="./images/human.png" alt="" class="icon">
                  <div class="details human-details">
                      <div class="player">Human</div>
                      <div class="score human-score">
                        <div class="score-cell"></div>
                        <div class="score-cell"></div>
                        <div class="score-cell"></div>
                        <div class="score-cell"></div>
                        <div class="score-cell"></div>
                    </div>
                      <div class="choice">${user}</div>
                  </div>
              </div>
              <div class="result"><span>${result.winner}</span><br><span>${result.why}</span></div>
              <div class="computer-choice choice-details">
                  <img src="./images/computer.jpeg" alt="" class="icon">
                  <div class="details computer-details">
                      <div class="player">Computer</div>
                      <div class="score computer-score">
                        <div class="score-cell"></div>
                        <div class="score-cell"></div>
                        <div class="score-cell"></div>
                        <div class="score-cell"></div>
                        <div class="score-cell"></div>
                    </div>
                      <div class="choice">${computer}</div>
                  </div>
              </div>
              </div>
      `
    )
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


