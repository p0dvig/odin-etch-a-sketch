console.log("script loaded...");

const container = document.querySelector("#container");

for (let i = 1; i <= 3; i++) {
  let row = document.createElement("div");
  row.classList.toggle("row");
  for (let j = 1; j <= 3; j++) {
    let cell = document.createElement("div");
    cell.classList.toggle("cell");
    row.appendChild(cell);
  }
  container.appendChild(row);
}
