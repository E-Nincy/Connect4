// src/index.js

document.getElementById("startBtn").addEventListener("click", () => {
  const size = Number(document.getElementById("boardSizeInput").value);
  CONFIG.boardSize = size;
  GAME_STATE.board = buildBoard(CONFIG.boardSize);
  document.getElementById("intro").style.display = "none";
  document.getElementById("root").style.display = "block";
  resetGame();
});

document.getElementById("resetBtn").addEventListener("click", resetGame);
document.getElementById("undoBtn").addEventListener("click", undoMove);
