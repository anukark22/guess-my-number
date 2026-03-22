let number = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    const guess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");
    const attemptsDisplay = document.getElementById("attempts");

    if (!guess) {
        message.textContent = "Enter a valid number 😐";
        return;
    }

    attempts++;
    attemptsDisplay.textContent = attempts;

    if (guess < number) {
        message.textContent = "Too low 📉";
    } else if (guess > number) {
        message.textContent = "Too high 📈";
    } else {
        message.textContent = `Correct 🎉 You got it in ${attempts} tries!`;
    }
}

function resetGame() {
    number = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById("attempts").textContent = 0;
    document.getElementById("message").textContent = "Game reset. Start guessing!";
    document.getElementById("guessInput").value = "";
}