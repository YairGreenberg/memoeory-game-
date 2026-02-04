const gameBord = document.getElementById("game-bord");
const colors = [
  "aqua",
  "aquamarine",
  "crimson",
  "blue",
  "dodgerblue",
  "gold",
  "greenyellow",
  "teal",
];
const pickList = [...colors, ...colors];
const tileCount = pickList.length;
console.log(pickList);

let matchedCount = 0;
let activeTile = null;
let flipped = false;

function buildCard(color) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.setAttribute("data-color", color);
  card.setAttribute("data-revealed", "false");

  card.addEventListener("click", () => {
    const revealed = card.getAttribute('data-revealed');
    if (flipped || revealed === "true" || card === activeTile) {
      return;
    }
    card.style.backgroundColor = color;
    if (!activeTile) {
      activeTile = card;
      console.log(card);

      return;
    }
    const colorToMatch = activeTile.getAttribute("data-color");

    if (colorToMatch === color) {
        activeTile.setAttribute("data-revealed","true");
        card.setAttribute("data-revealed","true");


      flipped = false;
      activeTile = null;
      matchedCount += 2;

      if (matchedCount === tileCount) {
        alert("You win Refresh to play agin");
      }
      return;
    }

    flipped = true;

    setTimeout(() => {
      card.style.backgroundColor = null;
      activeTile.style.backgroundColor = null;

      flipped = false;
      activeTile = null;
    }, 1000);
  });

  return card;
}

for (let i = 1; i <= tileCount; i++) {
  const randomIndex = Math.floor(Math.random() * pickList.length);
  const item = pickList[randomIndex];
  const cards = buildCard(item);

  pickList.splice(randomIndex, 1);
  console.log(item, cards);

  gameBord.appendChild(cards);
}
