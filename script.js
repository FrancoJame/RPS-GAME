let pScore = 0;
let cScore = 0;

// Grab weapon elements and control items
const weaponButtons = document.querySelectorAll(".weapon-btn");
const statusCircle = document.getElementById("status-circle");
const startButton = document.getElementById("start-btn");

function startCountdown() {
    let count = 3;
    startButton.disabled = true; // Block clicking start again mid-count
    statusCircle.textContent = count;
    document.getElementById("game-outcome").textContent = "Waiting for countdown...";

    // Run this block of code repeatedly every 1 second (1000ms)
    const timer = setInterval(() => {
        count--;

        if (count > 0) {
            statusCircle.textContent = count;
        } else {
            // Countdown hit 0! Clean up timer loop
            clearInterval(timer);
            statusCircle.textContent = "Go!";
            document.getElementById("game-outcome").textContent = "Make your choice!";
            
            // Unlock all the weapon buttons loop
            weaponButtons.forEach(btn => btn.disabled = false);
        }
    }, 1000);
}

function playGame(playerChoice) {
    const options = ['👊', '✋', '✌️'];
    const randomIndex = Math.floor(Math.random() * 3);
    const computerChoice = options[randomIndex];

    document.getElementById("player-choice").textContent = playerChoice;
    document.getElementById("computer-choice").textContent = computerChoice;

    let outcome = "";

    if (playerChoice === computerChoice) {
        outcome = "It's a tie! 👔";
    } 
    else if (
        (playerChoice === '👊' && computerChoice === '✌️') ||
        (playerChoice === '✋' && computerChoice === '👊') ||
        (playerChoice === '✌️' && computerChoice === '✋')
    ) {
        outcome = "You win! 🎉";
        pScore++;
    } 
    else {
        outcome = "Computer wins! 🤖";
        cScore++;
    }

    document.getElementById("game-outcome").textContent = outcome;
    document.getElementById("player-score").textContent = pScore;
    document.getElementById("computer-score").textContent = cScore;

    // Lock the weapons again and unlock the start button for the next round
    weaponButtons.forEach(btn => btn.disabled = true);
    startButton.disabled = false;
}