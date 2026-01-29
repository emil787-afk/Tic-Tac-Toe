/**
 * Tic Tac Toe Game Logic
 */

const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status-text');
const resetBtn = document.getElementById('reset-btn');

let currentPlayer = 'x'; // 'x' or 'o'
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// Initialize Game
function initGame() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
        cell.classList.remove('x', 'o', 'winning-cell');
        cell.textContent = '';
    });
    resetBtn.addEventListener('click', restartGame);
    updateStatus();
}

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (gameState[clickedCellIndex] !== "" || !gameActive) {
        return;
    }

    handleCellPlayed(clickedCell, clickedCellIndex);
    handleResultValidation();
}

function handleCellPlayed(clickedCell, clickedCellIndex) {
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer.toUpperCase();
    clickedCell.classList.add(currentPlayer); // Add class for color
}

function handleResultValidation() {
    let roundWon = false;
    let winningCombo = [];

    for (let i = 0; i <= 7; i++) {
        const winCondition = WINNING_COMBINATIONS[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];

        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            winningCombo = winCondition;
            break;
        }
    }

    if (roundWon) {
        statusText.innerHTML = `Player <span class="highlight-${currentPlayer}">${currentPlayer.toUpperCase()}</span> Wins!`;
        gameActive = false;
        highlightWinningCells(winningCombo);
        return;
    }

    let roundDraw = !gameState.includes("");
    if (roundDraw) {
        statusText.textContent = `It's a Draw!`;
        gameActive = false;
        return;
    }

    handlePlayerChange();
}

function handlePlayerChange() {
    currentPlayer = currentPlayer === "x" ? "o" : "x";
    updateStatus();
}

function updateStatus() {
    statusText.innerHTML = `Player <span class="highlight-${currentPlayer}">${currentPlayer.toUpperCase()}</span>'s Turn`;
}

function highlightWinningCells(combo) {
    combo.forEach(index => {
        const cell = document.querySelector(`.cell[data-index='${index}']`);
        cell.classList.add('winning-cell');
    });
}

function restartGame() {
    gameActive = true;
    currentPlayer = "x";
    gameState = ["", "", "", "", "", "", "", "", ""];
    updateStatus();
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('x', 'o', 'winning-cell');
    });
}

// Start the game
initGame();
