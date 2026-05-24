console.log("js file loaded");

let currentOffset = 0;
const limit = 10;

async function loadPokemonBatch() {
    let responseList = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${currentOffset}&limit=${limit}`);
    let listData = await responseList.json();
    let pokemonList = listData.results;

    const pokemonDetails = await Promise.all(
    pokemonList.map(p =>
        fetch(p.url)
        .then(res => res.json())
    ));

    pokemonDetails.forEach(renderPokemonCard);

    currentOffset += limit;
}

function renderPokemonCard(pokemon) {
    const container = document.getElementById('pokemonList');
    
    const imgUrl = pokemon.sprites.other['official-artwork'].front_default;
    const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

    const cardHTML = `
        <div class="card mb-4" style="width: 475px;">
            <img src="${imgUrl}" class="card-img-top" alt="${name}">
            <div class="card-body" style="background-color:#f8f8f8;">
                <h3 class="card-title">${name}</h3>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', cardHTML);
}

document.addEventListener("scroll", function () {
    let scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    let scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
    let clientHeight = document.documentElement.clientHeight || document.body.clientHeight;
    let scrollbuffer = 5;

    if (scrollTop + clientHeight + scrollbuffer >= scrollHeight) {
        loadPokemonBatch();
    }
});

loadPokemonBatch();
