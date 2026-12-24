const choiceCards = document.querySelectorAll(".card");
const wrapper = document.querySelector(".wrapper");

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
  if (user == computer) {
    return {
      winner: "This round was a tie!",
      why: `Choices are the same`,
      token: "tie-bg",
    };
  }
  if (
    (user == "rock" && computer == "scissors") ||
    (user == "paper" && computer == "rock") ||
    (user == "scissors" && computer == "paper")
  ) {
    playerScore += 1;
    return {
      winner: "You win this round!",
      why: `${user} beats ${computer}`,
      token: "win-bg",
    };
  }
  computerScore += 1;
  return {
    winner: "You lose this round!",
    why: `${computer} beats ${user}`,
    token: "lose-bg",
  };
}

function announceWinner(player) {
  //
  const gameBG = document.body;
  const announcementBoard = document.querySelector(".result");

  gameBG.className = player == "computer" ? "lose-game" : "win-game";

  announcementBoard.innerHTML =
    player == "computer"
      ? `<div class="announcement">You Lost the Game</div><div class="actions"><button class="replay-button">Play Again</button><button class="stats-button">View Stats</button></div>`
      : `<div class="announcement">You Won the Game</div><div class="actions"><button class="replay-button">Play Again</button><button class="stats-button">View Stats</button></div>`;

  const replayButtons = document.querySelectorAll(".replay-button");
  replayButtons.forEach((item) => {
    item.addEventListener("click", () => {
      window.location.reload();
    });
  });
  announcementBoard.firstElementChild.classList.add("after-result");

  choiceCards.forEach((item) => {
    item.removeEventListener("click", playRound);
    item.classList.add("card-disabled");
    item.style.cursor = "default"
  });
}

function updateScores() {
  let thePlayer = {
    score: playerScore,
    scoreCells: document.querySelectorAll(".human-cell"),
  };
  let theComputer = {
    score: computerScore,
    scoreCells: document.querySelectorAll(".computer-cell"),
  };

  for (let i = 0; i < thePlayer.score; i++) {
    if (i == 4) announceWinner("human");
    thePlayer.scoreCells[i].className =
      `score-cell ${thePlayer.scoreCells[thePlayer.scoreCells.length - 1].classList[1]} score-cell-full`;
  }
  for (let i = 0; i < theComputer.score; i++) {
    if (i == 4) announceWinner("computer");
    theComputer.scoreCells[i].className =
      `score-cell ${theComputer.scoreCells[theComputer.scoreCells.length - 1].classList[1]} score-cell-full`;
  }
}

//Display the result of each game round
function displayResult(user, computer, result) {
  wrapper.innerHTML = `
              <div class="display ${result.token}">
                <div class="human-choice choice-details">
                  <img src="./images/human.png" alt="" class="icon">
                  <div class="details human-details">
                      <div class="player">Human</div>
                      <div class="score human-score">
                        <div class="score-cell human-cell score-cell-empty"></div>
                        <div class="score-cell human-cell score-cell-empty"></div>
                        <div class="score-cell human-cell score-cell-empty"></div>
                        <div class="score-cell human-cell score-cell-empty"></div>
                        <div class="score-cell human-cell score-cell-empty"></div>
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
                        <div class="score-cell computer-cell score-cell-empty"></div>
                        <div class="score-cell computer-cell score-cell-empty"></div>
                        <div class="score-cell computer-cell score-cell-empty"></div>
                        <div class="score-cell computer-cell score-cell-empty"></div>
                        <div class="score-cell computer-cell score-cell-empty"></div>
                    </div>
                      <div class="choice">${computer}</div>
                  </div>
              </div>
              </div>
      `;
  updateScores();
}

//Invoke each round gameplay
function playRound(e) {
  const user = e.currentTarget.id;
  const computer = getComputerChoice();
  const result = determineWinner(user, computer);
  displayResult(user, computer, result);
}

choiceCards.forEach((item) => {
  item.addEventListener("click", playRound);
});
