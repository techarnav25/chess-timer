let timers = {
    player1: { seconds: 0, interval: null },
    player2: { seconds: 0, interval: null },
};

function updateDisplay(player) {
    const totalSeconds = timers[`player${player}`].seconds;

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById(`time${player}`).textContent =
        String(hours).padStart(2, '0') + ":" +
        String(minutes).padStart(2, '0') + ":" +
        String(seconds).padStart(2, '0');
}

function setTimer(player) {
    const input = document.getElementById(`setTime${player}`);
    const unitSelect = document.getElementById(`timeUnit${player}`);

    const value = parseInt(input.value);
    if (isNaN(value) || value <= 0) return;

    let seconds;

    if (unitSelect.value === "hr") {
        seconds = value * 3600;
    } else if (unitSelect.value === "sec") {
        seconds = value;
    } else {
        seconds = value * 60; // DEFAULT: minutes
    }

    timers[`player${player}`].seconds = seconds;
    updateDisplay(player);
}

function startTimer(player) {
    const otherPlayer = player === 1 ? 2 : 1;

    // Reset the other player's timer
    resetTimer(otherPlayer);

    // Start the current player's timer
    if (!timers[`player${player}`].interval) {
        timers[`player${player}`].interval = setInterval(() => {
            if (timers[`player${player}`].seconds > 0) {
                timers[`player${player}`].seconds--;
                updateDisplay(player);
            } else {
                pauseTimer(player);
            }
        }, 1000);
    }
}

function pauseTimer(player) {
    clearInterval(timers[`player${player}`].interval);
    timers[`player${player}`].interval = null;
}

function resetTimer(player) {
    pauseTimer(player);
    timers[`player${player}`].seconds = 0;
    updateDisplay(player);
}

function startOpponentTimer(opponent) {
    const player = opponent === 1 ? 2 : 1;
    setTimer(opponent);
    startTimer(opponent);
}
function editPlayerName(player) {
    const nameElement = document.getElementById(`player${player}Name`);
    const currentName = nameElement.textContent;
    const newName = prompt("Enter player name:", currentName);

    if (newName && newName.trim() !== "") {
        nameElement.textContent = newName.trim();
    }
}
