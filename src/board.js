// src/board.js

// -------------------
// CONFIG AND STATE
// -------------------
const CONFIG = { boardSize: 10 };

const GAME_STATE = {
  board: [],
  turn: 1,
  gameOver: false,
  moves: [],
  score: { player1: 0, player2: 0 },
  moveCount: 0
};

// Directions for connect 4
const LINES = [
  [[0, 1], [0, 2], [0, 3]],   // East
  [[1, 1], [2, 2], [3, 3]],   // South-East
  [[1, 0], [2, 0], [3, 0]],   // South
  [[1, -1], [2, -2], [3, -3]] // South-West
];

// -------------------
// BUILD BOARD
// -------------------
function buildBoard(size) {
  const board = [];
  for (let i = 0; i < size; i++) board.push(Array(size).fill(0));
  return board;
}

// -------------------
// TURN LOGIC
// -------------------
function updateTurn() {
  GAME_STATE.turn = GAME_STATE.turn === 1 ? 2 : 1;
}

// -------------------
// UPDATE BOARD + CHECK WINNER
// -------------------
function updateBoard(row, col) {
  if (GAME_STATE.gameOver) return;
  const board = GAME_STATE.board;

  if (board[row][col] !== 0) {
    alert("Invalid move!");
    return;
  }

  board[row][col] = GAME_STATE.turn;
  GAME_STATE.moves.push({ row, col });
  GAME_STATE.moveCount++;

  const winner = checkBoardForWinner();
  if (winner) {
    GAME_STATE.gameOver = true;
    if (winner === 1) GAME_STATE.score.player1++;
    if (winner === 2) GAME_STATE.score.player2++;
    updateScoreboard();
    showWinnerOverlay(winner);
  }

  updateTurn();
}

// -------------------
// CHECK WINNER
// -------------------
function checkBoardForWinner() {
  const board = GAME_STATE.board;
  for (const [i, row] of board.entries()) {
    for (const [j] of row.entries()) {
      const winner = isConnectFour(i, j);
      if (winner !== 0) return winner;
    }
  }
  return 0;
}

function isConnectFour(row, col) {
  const board = GAME_STATE.board;
  for (const line of LINES) {
    const next = line.map(([r, c]) => {
      const nr = row + r, nc = col + c;
      if (nr < 0 || nc < 0 || nr >= board.length || nc >= board.length)
        return undefined;
      return board[nr][nc];
    });

    if (next.some((p) => p === undefined)) continue;
    const positions = [board[row][col], ...next];
    if (positions[0] === 0) continue;
    if (positions.every((p) => p === 1)) return 1;
    if (positions.every((p) => p === 2)) return 2;
  }
  return 0;
}

// -------------------
// UTILITIES
// -------------------
function updateScoreboard() {
  document.getElementById("score1").textContent = GAME_STATE.score.player1;
  document.getElementById("score2").textContent = GAME_STATE.score.player2;
  document.getElementById("moveCount").textContent = GAME_STATE.moveCount;
}

function resetGame() {
  GAME_STATE.board = buildBoard(CONFIG.boardSize);
  GAME_STATE.turn = 1;
  GAME_STATE.moves = [];
  GAME_STATE.moveCount = 0;
  GAME_STATE.gameOver = false;
  updateScoreboard();
  refreshBoard();
}

function undoMove() {
  if (GAME_STATE.moves.length === 0 || GAME_STATE.gameOver) return;
  const last = GAME_STATE.moves.pop();
  GAME_STATE.board[last.row][last.col] = 0;
  GAME_STATE.moveCount--;
  updateTurn();
  updateScoreboard();
  refreshBoard();
}

// Replay after win
function replayGame() {
  let tempBoard = buildBoard(CONFIG.boardSize);
  let i = 0;
  const interval = setInterval(() => {
    if (i >= GAME_STATE.moves.length) {
      clearInterval(interval);
      return;
    }
    const move = GAME_STATE.moves[i];
    tempBoard[move.row][move.col] = (i % 2 === 0) ? 1 : 2;
    refreshBoard(tempBoard);
    i++;
  }, 300);
}

function showWinnerOverlay(winner) {
  const overlay = document.createElement("div");
  overlay.classList.add("overlay");
  overlay.innerHTML = `
    <p>🎉 Player ${winner} wins!</p>
    <button id="replayBtn">Replay</button>
    <button id="resetOverlay">Play Again</button>
  `;
  document.body.appendChild(overlay);

  document.getElementById("resetOverlay").addEventListener("click", () => {
    overlay.remove();
    resetGame();
  });
  document.getElementById("replayBtn").addEventListener("click", () => {
    overlay.remove();
    replayGame();
  });
}
