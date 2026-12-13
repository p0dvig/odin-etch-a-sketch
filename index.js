console.log("script loaded...");

const container = document.querySelector("#container");
let gridSize = 16;
generateGrid(gridSize);

const promptBtn = document.querySelector("#prompt");
promptBtn.addEventListener("click", () => {
  let userSize = prompt("How many squares per side? (1-100)");
  if (userSize === null || userSize.trim() === "") return;
  userSize = Number(userSize);
  if (!Number.isInteger(userSize) || userSize < 1 || userSize > 100) {
    alert("Invalid size specified, only values between 1 and 100 are allowed");
    return;
  }
  generateGrid(userSize);
});

function generateGrid(size) {
  container.replaceChildren();
  const containerWidth = 960;
  const cellPx = Math.floor(containerWidth / size);
  for (let i = 1; i <= size; i++) {
    let row = document.createElement("div");
    row.classList.toggle("row");
    for (let j = 1; j <= size; j++) {
      let cell = document.createElement("div");
      cell.classList.toggle("cell");
      cell.style.width = `${cellPx}px`;
      cell.style.height = `${cellPx}px`;
      /* Hover effect – darken the cell when the mouse is over it */
      cell.addEventListener('mouseenter', () => {
        cell.style.backgroundColor = '#000';
      });
      row.appendChild(cell);
    }
    container.appendChild(row);
  }
}
