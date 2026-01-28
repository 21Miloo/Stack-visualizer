const stack = new Stack();

const input = document.getElementById("valueInput");
const pushBtn = document.getElementById("pushBtn");
const popBtn = document.getElementById("popBtn");
const stackEl = document.getElementById("stack");
const topValueEl = document.getElementById("topValue");

function render() {
  stackEl.innerHTML = "";

  stack.items.forEach((item) => {
    const li = document.createElement("li");
    li.style.backgroundColor = item.color;
    li.textContent = item.value;
    stackEl.appendChild(li);
  });

  const peeked = stack.peek();
  topValueEl.textContent = peeked && peeked.value ? peeked.value : "Empty Stack";
}

pushBtn.addEventListener("click", () => {
  if (!input.value) return;
  const color = randomColor();
  stack.push({ value: input.value, color: color });
  input.value = "";
  render();
});

popBtn.addEventListener("click", () => {
  stack.pop();
  render();
});

render();

// random color
function randomColor() {
  let digits = "0123456789ABCDEF"; // <-- Code Hex Digits
  let colorHex = "#";

  for (let i = 0; i < 6; i++) {
    let randomIndex = Math.floor(Math.random() * 16);
    colorHex += digits[randomIndex];
  }

  return colorHex;
}
