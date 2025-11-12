function verifyAge() {

let age = prompt("Enter your age:");
age = Number(age);

let message;
if (age >=21) {
  message = "You are allowed to enter this venue and purchase the drink.";
} else if (age >= 19) {
  message  = "You are allowed to enter this venue but cannot purchase the drink.";
}
else {
  message = "You are not allowed to ednter this venue";
}
document.getElementById("ageOutput").textContent = message;
}