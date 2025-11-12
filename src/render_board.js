// src/render_board.js

function createCell(value, row, col) {
  const cell = c("td", null, "cell");
  cell.setAttribute("row", row);
  cell.setAttribute("col", col);

  if (value !== 0) {
    const img = c("img", null, "piece");
    img.src = value === 1 ? "imgs/black.jpg" : "imgs/red.jpg";
    cell.appendChild(img);
  }
  return cell;
}

function buildBoardElement(board) {
  const table = c("table", null, "board");

  board.forEach((row, i) => {
    const tr = c("tr", null, "board-row");
    row.forEach((val, j) => tr.appendChild(createCell(val, i, j)));
    table.appendChild(tr);
  });

  // Event bubbling: only one listener
  table.addEventListener("click", (e) => {
    const cell = e.target.closest(".cell");
    if (!cell || GAME_STATE.gameOver) return;
    const row = Number(cell.getAttribute("row"));
    const col = Number(cell.getAttribute("col"));
    updateBoard(row, col);
    refreshBoard();
  });

  return table;
}

function refreshBoard(customBoard = null) {
  const container = document.getElementById("boardContainer");
  container.innerHTML = "";
  const boardElement = buildBoardElement(customBoard || GAME_STATE.board);
  container.appendChild(boardElement);
  updateScoreboard();
}

