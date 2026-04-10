const container = document.getElementById("container");
const modal = document.getElementById("modal");
const modalName = document.getElementById("modalName");
const modalImg = document.getElementById("modalImg");
const modalType = document.getElementById("modalType");
const modalHeight = document.getElementById("modalHeight");
const modalWeight = document.getElementById("modalWeight");
const modalAbilities = document.getElementById("modalAbilities");
const closeBtn = document.getElementById("closeBtn");

let allPokemons = [];

// 🔹 CARGAR LISTA SIN ROMPER API
async function getPokemons() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10000");
  const data = await res.json();

  allPokemons = data.results.map(pokemon => {
    // 🔥 sacar ID real desde la URL
    const id = pokemon.url.split("/")[6];

    return {
      name: pokemon.name,
      id: id,
      url: pokemon.url
    };
  });

  renderPokemons(allPokemons);
}

// 🔹 RENDER
function renderPokemons(pokemons) {
  container.innerHTML = pokemons.map(pokemon => `
    <div class="card" onclick="openModal(${pokemon.id})">

      <img 
        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png"
        onerror="this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png'"
        loading="lazy"
      >

      <h3>${pokemon.name}</h3>
    </div>
  `).join("");
}

// 🔹 MODAL (fetch solo al abrir)
async function openModal(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const pokemon = await res.json();

  modalName.textContent = pokemon.name;
  modalImg.src = pokemon.sprites.other["official-artwork"].front_default;

  modalType.textContent =
    "Tipo: " + pokemon.types.map(t => t.type.name).join(", ");

  modalHeight.textContent = "Altura: " + pokemon.height;
  modalWeight.textContent = "Peso: " + pokemon.weight;

  modalAbilities.textContent =
    "Habilidades: " + pokemon.abilities.map(a => a.ability.name).join(", ");

  modal.style.display = "flex";
}

// 🔹 CERRAR MODAL
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

getPokemons();