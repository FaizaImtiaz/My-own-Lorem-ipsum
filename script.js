const text = [
  "The world economy today is resilient on the surface but deeply fragile underneath. ",
  " Global growth is expected to slow to 2.7% in 2026, below both 2025 levels and the pre-pandemic average, with subdued investment and structural headwinds weighing on momentum despite easing inflation.",
  " Global growth is expected to slow to 2.7% in 2026, below both 2025 levels and the pre-pandemic average, with subdued investment and structural headwinds weighing on momentum despite easing inflation.",
  " Populism, polarization, and the weaponization of information have made democratic governance more difficult and more contested. ",
  "The dream of a seamlessly globalized economy is giving way to a more fragmented world of competing trade blocs, tariffs, and economic nationalism, where countries increasingly treat commerce as an extension of security policy.",
  "Education systems worldwide are under enormous pressure to reinvent themselves for a world they cannot yet fully see. ",
  "The rise of artificial intelligence alone threatens to make obsolete entire categories of knowledge that schools have spent generations teaching.",
];

let button = document.getElementById("button");
let searchbar = document.getElementById("searchbar");
let result = document.getElementById("result");

button.addEventListener("click", () => {
  let value = Number(searchbar.value);

  if (isNaN(value) || value <= 0) {
    result.innerHTML = `<p>Please enter a valid number</p>`;
    return;
  }

  let output = [];

  for (let i = 0; i < value; i++) {
    let random = Math.floor(Math.random() * text.length);
    output.push(`<p>${text[random]}</p>`);
  }

  result.innerHTML = output.join("");
});
