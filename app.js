const cells = document.querySelectorAll('.cell');
const turnIndicator = document.getElementById('turn-indicator');
const restartBtn = document.getElementById('restart-btn');

let currentPlayer = 'X';
let gameState = ["", "", "", "", "", "", "", "", ""];
let isGameActive = true;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function handleAction(e) {
    // Կանխում ենք կրկնակի աշխատանքը (և՛ touch, և՛ click)
    e.preventDefault(); 
    
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (gameState[clickedCellIndex] !== "" || !isGameActive) {
        return;
    }

    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.innerText = currentPlayer;
    clickedCell.style.color = currentPlayer === 'X' ? '#ff4d4d' : '#3b82f6';

    checkResult();
}

function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];

        if (a === '' || b === '' || c === '') continue;
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        turnIndicator.innerText = `Ուռա՜, ${currentPlayer}-ը հաղթեց։`;
        isGameActive = false;
        return;
    }

    let roundDraw = !gameState.includes("");
    if (roundDraw) {
        turnIndicator.innerText = "Ոչ-ոքի։";
        isGameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    turnIndicator.innerText = `Հերթը՝ ${currentPlayer}-ինն է`;
}

function restartGame() {
    currentPlayer = 'X';
    gameState = ["", "", "", "", "", "", "", "", ""];
    isGameActive = true;
    turnIndicator.innerText = "Հերթը՝ X-ինն է";
    cells.forEach(cell => {
        cell.innerText = "";
    });
}

// Լսում ենք և՛ մկնիկի սեղմումը, և՛ հեռախոսի հպումը
cells.forEach(cell => {
    cell.addEventListener('click', handleAction);
    cell.addEventListener('touchend', handleAction);
});

restartBtn.addEventListener('click', restartGame);
restartBtn.addEventListener('touchend', (e) => {
    e.preventDefault();
    restartGame();
});