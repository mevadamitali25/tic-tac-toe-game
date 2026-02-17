let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset-btn');
let messageDisplay = document.querySelector('#message');
let isPlayerXNext = true;
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function displayMessage(message) {
    messageDisplay.textContent = message;
}

function updateUI() {
    boxes.forEach((box, index) => {
        box.textContent = gameBoard[index];
    });
}

function handleBoxClick(event) {
    const box = event.target;
    const index = parseInt(box.getAttribute('data-index'));

    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }

    gameBoard[index] = isPlayerXNext ? 'X' : 'O';
    isPlayerXNext = !isPlayerXNext;
    updateUI();
    checkWinner();
}

function checkWinner() {
    let winner = null;

    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            winner = gameBoard[a];
            break;
        }
    }

    if (winner) {
        displayMessage(`🎉 Player ${winner} Wins! 🎉`);
        gameActive = false;
        boxes.forEach(box => box.disabled = true);
    } else if (gameBoard.every(cell => cell !== '')) {
        displayMessage("🤝 It's a Draw!");
        gameActive = false;
        boxes.forEach(box => box.disabled = true);
    } else {
        displayMessage(`Player ${isPlayerXNext ? 'X' : 'O'}'s Turn`);
    }
}

function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    isPlayerXNext = true;
    gameActive = true;
    displayMessage("Player X's Turn");
    updateUI();
    boxes.forEach(box => box.disabled = false);
}

boxes.forEach(box => {
    box.addEventListener('click', handleBoxClick);
});

resetBtn.addEventListener('click', resetGame);

// Initialize game message
displayMessage("Player X's Turn");    