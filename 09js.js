//document .title
// console.log(document.title);
// document.title = "changed";
// console.log(document.title);

// //document.body
// console.log(document.body);

// console.log(typeof document.body);

// // console.log(document.body.innerHTML);
// document.body.innerHTML = "changed";
// document.body.innerHTML = "<button> good job </button>";

//document.querySelector()
// document.querySelector("button");
// console.log(document.querySelector("button").innerHTML);
// document.querySelector("button").innerHTML = "changed";
// console.log(document.querySelector("button").innerHTML);

// const buttonElement = (document.querySelector('.js-button'));

// console.log(buttonElement);
// document.body.innerHTML = "hello";
// document.title = "good job";

function subscribeButton() {
  const buttonElement = (document.querySelector('.js-subscribe-button'));
  if (buttonElement.innerText === 'Subscribe') {
    buttonElement.innerText = 'Subscribed';
  }
  else {
    buttonElement.innerText = 'Subscribe';
  }
}
let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};


function playGame(playerMove) {
  const computerMove = pickComputerMove();

  result = "";
  if (playerMove === "Rock") {
    if (computerMove === "Rock") result = "Its a Tie!";
    else if (computerMove === "Paper") result = "You Lose!";
    else result = "You Win!";
  } else if (playerMove === "Paper") {
    if (computerMove === "Rock") result = "You Win!";
    else if (computerMove === "Paper") result = "Its a Tie!";
    else result = "You Lose!";
  } else if (playerMove === "Scissors") {
    if (computerMove === "Rock") result = "You Lose!";
    else if (computerMove === "Paper") result = "You Win!";
    else result = "Its a Tie!";
  }

  if (result === "You Win!") {
    score.wins += 1;
  } else if (result === "You Lose!") {
    score.losses += 1;
  } else if (result === "Its a Tie!") {
    score.ties += 1;
  }

  localStorage.setItem("score", JSON.stringify(score));
  // console.log(localStorage.getItem("score"));

  updateScoreElement();



  document.querySelector('.js-result').innerHTML = result;

  document.querySelector('.js-moves').innerHTML = `You ${playerMove} - ${computerMove} Computer`;


  function pickComputerMove() {
    let computerMove = "";

    const randomNumber = Math.random();

    if (randomNumber >= 0 && randomNumber < 1 / 3) computerMove = "Rock";
    else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3)
      computerMove = "Paper";

    if (randomNumber >= 2 / 3 && randomNumber <= 1) computerMove = "Scissors";

    return computerMove;
  }
}

function updateScoreElement() {
  document.querySelector('.js-score').innerHTML =
    ` wins: ${score.wins}, losses: ${score.losses} ties: ${score.ties}`;
}

function calculateTotal() {
  const inputElement = document.querySelector('.js-cost-input');
  let cost = Number(inputElement.value);

  if (cost < 40) {
    cost = (cost) + 10;
  }
  document.querySelector('.js-total-cost').innerHTML = `$${cost}`;

}



function handleCostkeydown(event) {
  console.log(event.key);
  if (event.key === 'Enter') {
    calculateTotal();
  }
}
