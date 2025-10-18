// GameBoard module
const Gameboard = (() => {
    let board = ['', '', '', '', '', '', '', '', ''];

    const setMark = (index, mark) => {
        if (board[index] === '') {
            board[index] = mark;
        }
    };

    const getBoard = () => board;

    const resetBoard = () => {
        board = ['', '', '', '', '', '', '', '', ''];
    };

    return { setMark, getBoard, resetBoard };
})();

// Player factory
const Player = (name, mark) => ({ name, mark });

const player1 = Player('Sho', 'X');
const player2 = Player('Aubrey', 'O');

// DOM elements
const boardDiv = document.getElementById('board');
const message = document.getElementById('message');
const resetBtn = document.getElementById('reset');

// Game logic module
const Game = (() => {
    let currentPlayer = player1;
    let gameOver = false;

    const winningPattern = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    // Check for a winner and return { winner, pattern } if found
    const checkWinner = () => {
        const board = Gameboard.getBoard();
        for (let pattern of winningPattern) {
            const [a, b, c] = pattern;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return { winner: board[a], pattern };
            }
        }
        return null;
    };

    // Handle a player's turn
    const playTurn = (index) => {
        if (gameOver) return; // Stop if the game is already over

        const board = Gameboard.getBoard();
        if (board[index] !== '') return; // Ignore clicks on filled cells

        Gameboard.setMark(index, currentPlayer.mark);
        renderBoard();

        const result = checkWinner();

        if (result) {
            const { winner, pattern } = result;
            message.textContent = `${currentPlayer.name} wins! 🎉`;
            highlightWinningCells(pattern);
            gameOver = true;
            return;
        }

        // Check for a tie (if all cells are filled)
        if (board.every(cell => cell !== '')) {
            message.textContent = "It's a tie!";
            gameOver = true;
            return;
        }

        // Switch turns
        currentPlayer = currentPlayer === player1 ? player2 : player1;
        message.textContent = `${currentPlayer.name}'s turn`;
    };

    // Reset the game to its initial state
    const resetGame = () => {
        Gameboard.resetBoard();
        currentPlayer = player1;
        gameOver = false;
        message.textContent = `${currentPlayer.name}'s turn`;
        renderBoard();
    };

    // Highlight the 3 winning cells
    const highlightWinningCells = (pattern) => {
        const cells = document.querySelectorAll('.cell');
        pattern.forEach(i => {
            cells[i].classList.add('highlight');
        });
    };

    return { playTurn, resetGame };
})();

// Render the board on screen
const renderBoard = () => {
    const board = Gameboard.getBoard();
    boardDiv.innerHTML = ''; // Clear previous content

    board.forEach((cell, index) => {
        const cellDiv = document.createElement('div');
        cellDiv.classList.add('cell');
        cellDiv.textContent = cell;

        // Add click event
        cellDiv.addEventListener('click', () => {
            Game.playTurn(index);
        });

        boardDiv.appendChild(cellDiv);
    });
};

// Reset button event
resetBtn.addEventListener('click', () => {
    Game.resetGame();
});

// Initial render
renderBoard();
message.textContent = `${player1.name}'s turn`;
