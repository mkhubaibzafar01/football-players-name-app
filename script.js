// 1. سب سے پہلے تمام HTML ایلیمنٹس کو پکڑیں (Variables)
const listDiv = document.getElementById('players-list');
const searchInput = document.getElementById('search-bar');

// 2. کھلاڑیوں کی لسٹ (Array)
const footballers_part2 = [
    "Cristiano Ronaldo", "Lionel Messi", "Neymar Jr", "Kylian Mbappé", 
    "Erling Haaland", "Vinícius Júnior", "Luka Modrić", "Mohamed Salah",
    "Kevin De Bruyne", "Bruno Fernandes", "Harry Kane", "Bukayo Saka",
    "Robert Lewandowski", "Jude Bellingham", "Ronaldinho", "Pelé",
    "Diego Maradona", "Zinedine Zidane", "Thierry Henry", "Paolo Maldini"
    // (باقی 100 نام یہاں ڈال لیں)
];

// 3. لسٹ دکھانے والا فنکشن
function displayPlayers(playersArray) {
    listDiv.innerHTML = ''; 
    playersArray.forEach(player => {
        const p = document.createElement('p');
        p.textContent = player;
        listDiv.appendChild(p);
    });
}

// 4. پہلی بار لسٹ دکھانے کے لیے فنکشن کال (صرف ایک بار یہاں)
displayPlayers(footballers_part2);

// 5. سرچ کی لاجک (Input Event)
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filteredPlayers = footballers_part2.filter(player => {
        return player.toLowerCase().includes(term);
    });
    displayPlayers(filteredPlayers);
});

// 6. اینٹر بٹن کی لاجک (Keydown Event)
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const term = e.target.value.toLowerCase();
        const filteredPlayers = footballers_part2.filter(player => {
            return player.toLowerCase().includes(term);
        });
        displayPlayers(filteredPlayers);
        console.log("Searching for: " + term);
    }
});