const wincondtions = [
  [2, 5, 8],
  [1, 4, 7],
  [3, 6, 9],
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [1, 5, 9],
  [3, 5, 7],
];
function player(number) {
  let name;
  if (number == 1) {
    name = "Player 1";
  } else {
    name = "Player 2";
  }
  const values = [];
  const input = function input(id) {
    let input = Number(id);
    values.push(input);
  };
  let win = 0;
  return { values, input, name, win };
}
function game(player, id) {
  player.input(id);
  if (player.values.length >= 3) {
    const answer = wincondtions.map((element) => {
      return element.every((element) => player.values.includes(element));
    });

    if (answer.includes(true)) {
      player.win = 1;
      return `${player.name} has one the game`;
    }
  }
  return;
}

let flag = 0;
const playerOne = player(1);
const playerTwo = player(2);
const gameConatainer = document.querySelector("#tilesContainer");
const currentStatus = document.querySelector("#status");

gameConatainer.addEventListener("click", (e) => {
  let play;
  if (e.target.classList == "tiles" && flag < 9) {
    if (flag % 2 == 0) {
      currentStatus.textContent = "Player Two's turn";
      e.target.textContent = "X";
      play = game(playerOne, e.target.id);
      e.target.classList.add("display-x");
    } else {
      currentStatus.textContent = "Player One's turn";
      e.target.textContent = "O";
      play = game(playerTwo, e.target.id);
      e.target.classList.add("display-o");
    }
    flag++;
    if (playerOne.win == 1) {
      currentStatus.textContent = "Player One has won";
      flag = 9;
    } else if (playerTwo.win == 1) {
      currentStatus.textContent = "Player Two has won";
      flag = 9;
    } else if (flag == 9) {
      currentStatus.textContent = "Its a tie";
    }
  }
});
