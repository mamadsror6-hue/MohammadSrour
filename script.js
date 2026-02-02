const BASE_GAMES = [
    {
        name: "Cyberpunk 2077",
        price: "$59.99",
        image: "https://placehold.co/400x200/111/fff?text=Cyberpunk+2077",
        downloadSources: ["Steam", "Epic Games", "GOG"],
        about: "A deep open-world RPG set in Night City with rich storytelling and futuristic combat.",
        tags: ["RPG", "Open World"]
    },
    {
        name: "Elden Ring",
        price: "$59.99",
        image: "https://placehold.co/400x200/222/fff?text=Elden+Ring",
        downloadSources: ["Steam"],
        about: "Dark fantasy action RPG with challenging combat and massive exploration.",
        tags: ["RPG", "Soulslike"]
    },
    {
        name: "GTA V",
        price: "$29.99",
        image: "https://placehold.co/400x200/333/fff?text=GTA+V",
        downloadSources: ["Steam", "Epic"],
        about: "Open-world crime game with story mode and GTA Online.",
        tags: ["Open World", "Action"]
    }
];

// 🔥 Generate 100 MORE games automatically
const EXTRA_GAMES = Array.from({ length: 100 }, (_, i) => ({
    name: `Game Title ${i + 1}`,
    price: `$${(19 + (i % 5) * 10)}.99`,
    image: `https://placehold.co/400x200/0${i % 9}1/fff?text=Game+${i + 1}`,
    downloadSources: ["Steam", "Epic Games"],
    about: "High-quality AAA/Indie game with immersive gameplay, story, and replay value.",
    tags: ["Action", "Adventure"]
}));

const GAMES_DATA = [...BASE_GAMES, ...EXTRA_GAMES];

function render(games, id) {
    const el = document.getElementById(id);
    el.innerHTML = "";

    games.forEach(g => {
        el.innerHTML += `
        <div class="bg-card-bg rounded-xl overflow-hidden shadow-lg">
            <img src="${g.image}" alt="${g.name}" class="w-full h-40 object-cover">
            <div class="p-5">
                <h2 class="text-xl font-bold mb-1">${g.name}</h2>
                <p class="text-sm text-gray-300 mb-2">${g.about}</p>

                <div class="text-primary font-bold mb-2">💰 ${g.price}</div>

                <div class="text-sm mb-2">
                    <span class="text-gray-400">Platforms:</span>
                    ${g.downloadSources.join(", ")}
                </div>

                <div class="flex flex-wrap gap-2 mt-3">
                    ${g.tags.map(t => `<span class="text-xs bg-primary/20 px-2 py-1 rounded">${t}</span>`).join("")}
                </div>
            </div>
        </div>`;
    });
}

function navigate(id) {
    ["search-section", "games-section", "support-section"].forEach(s =>
        document.getElementById(s).classList.add("hidden")
    );
    document.getElementById(id).classList.remove("hidden");
    render(GAMES_DATA, "game-list-full");
}

document.getElementById("search-input")?.addEventListener("input", e => {
    const q = e.target.value.toLowerCase();
    render(GAMES_DATA.filter(g => g.name.toLowerCase().includes(q)), "game-list");
});

window.onload = () => navigate("games-section");
