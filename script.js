// console.log('Hello World!');

// function function1 () {
//   console.log('Hello');
//   console.log(2 + 2);
// }

// function1();

function pickComputerMove() {
  let computerMove = "";
  const randomNumber = Math.random();

  if (randomNumber >= 0 && randomNumber < 1 / 3)
    computerMove = "Rock";
  else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3)
    computerMove = "paper";

  if (randomNumber >= 2 / 3 && randomNumber <= 1)
    computerMove = "Scissors";

  return computerMove;
}


function playGame(playerMove) {
  const computerMove = pickComputerMove();

  result = "";
  if (playerMove === 'Rock') {
    if (computerMove === "Rock")
      result = "Tie";
    else if (computerMove === "paper")
      result = "You lose!";
    else
      result = "You win!";

    alert(`you pick ${playerMove}. Computer pick ${computerMove}. ${result}`);
  }
  else if (playerMove === 'paper') {
    if (computerMove === "Rock")
      result = "You Win!";
    else if (computerMove === "paper")
      result = "Its a Tie!";
    else
      result = "You Lose!";

    alert(`you pick ${playerMove}. Computer pick ${computerMove}. ${result}`);
  }
  else {
    if (computerMove === "Rock")
      result = "You Lose!";
    else if (computerMove === "paper")
      result = "You Win!";
    else
      result = "Its a Draw!";

    alert(`you pick ${playerMove}. Computer pick ${computerMove}. ${result}`);
  }

}
