//objects are a collection of key value pairs. They are used to store data in a structured way. They can be used to represent real world objects like a product, a user, etc. They can also be used to represent complex data structures like a list of products, a list of users, etc.

//objects are created using the object literal syntax. They are defined using curly braces {}. The key value pairs are separated by a colon : and the pairs are separated by a comma ,.

//JASON stands for JavaScript Object Notation. It is a lightweight data interchange format that is easy for humans to read and write and easy for machines to parse and generate.JSON is a text format that is completely language independent but uses conventions that are familiar to programmers of the C-family of languages, including C, C++, C#, Java, JavaScript, Perl, Python, and many others. These properties make JSON an ideal data interchange language.

//localstorage is a web storage API that allows you to store data in the browser. It is a key value store that is accessible from the JavaScript code running in the browser. It is a simple way to store data on the client side and it is persistent across sessions. It is also a great way to store data that is not sensitive and does not need to be sent to the server.

//autoboxing is a feature of JavaScript that allows you to use primitive values as objects. For example, you can use a string as an object and call methods on it. This is because JavaScript automatically converts the primitive value to an object when you try to access a property or call a method on it. This is called autoboxing.

//OBJECT ARE REFERENCED TYPE. When you assign an object to a variable, you are assigning a reference to the object. This means that if you change the object through one variable, the change will be reflected in all variables that reference the same object.

// const product = {
//   name: 'socks',
//   price: 1000
// }

// console.log(product);
// console.log(product.name);
// console.log(product.price);

// product.name = 'cotton socks';
// console.log(product);

// product.newProperty = true;
// console.log(product);

// delete product.newProperty;
// console.log(product);

// console.log('Hello World!');

// function function1 () {
//   console.log('Hello');
//   console.log(2 + 2);
// }

// const product2 = {
//   name: 'shirt',
//   ['delivery-time']: '1 day',
//   rating: {
//     stars: 4.5,
//     count: 87
//   },
//   fun: function function1() {
//     console.log('Function inside a object')
//   }
// };

// console.log(product2);
// console.log(product2.name);
// console.log(product2['delivery-time']);

// console.log(product2.rating.count)
// console.log(product2.fun())

// //converting object to JSON string
// console.log(JSON.stringify(product2));

// //JSON.parse() convert a JSON to object
// const jsonString = JSON.stringify(product2);
// console.log(JSON.parse(jsonString))

// console.log("hello".length);
// console.log("hello".toUpperCase());

const object1 = {
  message: "hello",
};

const object2 = object1;

object1.message = "good job";
console.log(object1);
console.log(object2);

const object3 = {
  message: "Hello Adam!",
  price: 1000,
};
console.log(object3);

const { message, price } = object3;
console.log(price);
//shorthand property
const object4 = {
  message,
};
console.log(message);

//shorthand method
const object5 = {
  method: function function1() {
    console.log("method");
  },
};
object5.method();

//functions are a block of code that can be reused. They are defined using the function keyword followed by the function name and parentheses (). The code block is defined using curly braces {}. Functions can take parameters and can return a value.

// // function1();
// let score = JSON.parse(localStorage.getItem("score")) || {
//   wins: 0,
//   losses: 0,
//   ties: 0,
// };

// function playGame(playerMove) {
//   const computerMove = pickComputerMove();

//   result = "";
//   if (playerMove === "Rock") {
//     if (computerMove === "Rock") result = "Its a Tie!";
//     else if (computerMove === "Paper") result = "You Lose!";
//     else result = "You Win!";
//   } else if (playerMove === "Paper") {
//     if (computerMove === "Rock") result = "You Win!";
//     else if (computerMove === "Paper") result = "Its a Tie!";
//     else result = "You Lose!";
//   } else if (playerMove === "Scissors") {
//     if (computerMove === "Rock") result = "You Lose!";
//     else if (computerMove === "Paper") result = "You Win!";
//     else result = "Its a Tie!";
//   }

//   if (result === "You Win!") {
//     score.wins += 1;
//   } else if (result === "You Lose!") {
//     score.losses += 1;
//   } else if (result === "Its a Tie!") {
//     score.ties += 1;
//   }

//   localStorage.setItem("score", JSON.stringify(score));
//   console.log(localStorage.getItem("score"));

//   alert(`you pick ${playerMove}. Computer pick ${computerMove}. ${result}
// wins: ${score.wins}, losses: ${score.losses} ties: ${score.ties} `);
// }

// function pickComputerMove() {
//   let computerMove = "";

//   const randomNumber = Math.random();

//   if (randomNumber >= 0 && randomNumber < 1 / 3) computerMove = "Rock";
//   else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3)
//     computerMove = "Paper";

//   if (randomNumber >= 2 / 3 && randomNumber <= 1) computerMove = "Scissors";

//   return computerMove;
// }
