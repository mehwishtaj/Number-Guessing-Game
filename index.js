let secretNumber, attemptsLeft, min, max;

function setLevel(level) {
  if (level === "easy") {
    min = 1;
    max = 20;
    attemptsLeft = 5;
  }
  if (level === "medium") {
    min = 1;
    max = 50;
    attemptsLeft = 10;
  }
  if (level === "hard") {
    min = 1;
    max = 100;
    attemptsLeft = 15;
  }

  secretNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  document.getElementById(
    "range"
  ).textContent = `Guess a number between ${min} and ${max}`;
  document.getElementById("attempts").textContent = attemptsLeft;
  document.getElementById("message").textContent = "";
  document.getElementById("game").style.display = "block";
}

function checkGuess() {
  const guess = Number(document.getElementById("guess").value);
  attemptsLeft--;
  document.getElementById("attempts").textContent = attemptsLeft;

  if (guess === secretNumber) {
    document.getElementById("message").textContent = " Congratulation! You win 🎉.";
    endGame();
  } else if (attemptsLeft === 0) {
    document.getElementById(
      "message"
    ).textContent = `Oops😮! The number was ${secretNumber}`;
    endGame();
  } else if (guess > secretNumber) {
    document.getElementById("message").textContent = "Too high! Try again.";
  } else {
    document.getElementById("message").textContent = "Too low! Try again.";
  }
  document.getElementById("guess").value = "";
}

function endGame() {
  document.getElementById("guess").disabled = true;
}

function resetGame() {
  document.getElementById("game").style.display = "none";
  document.getElementById("guess").disabled = false;
  document.getElementById("guess").value = "";
}
