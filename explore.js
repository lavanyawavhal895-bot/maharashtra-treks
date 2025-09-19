const treks = [
  { name: "Rajgad Fort Trek", district: "Pune", location: "Maharashtra", date: "2025-08-15", price: 1200, image: "torna.jpg" },
  { name: "Torna Fort Trek", district: "Pune", location: "Maharashtra", date: "2025-09-05", price: 1000, image: "torna.jpg" },
  { name: "Harishchandragad Trek", district: "Ahmednagar", location: "Maharashtra", date: "2025-08-25", price: 1500, image: "torna.jpg" },
  { name: "Sinhagad Trek", district: "Pune", location: "Maharashtra", date: "2025-09-12", price: 800, image: "torna.jpg" },
  { name: "Kalsubai Peak Trek", district: "Ahmednagar", location: "Maharashtra", date: "2025-10-01", price: 1400, image: "torna.jpg" },
  { name: "Visapur Fort Trek", district: "Pune", location: "Maharashtra", date: "2025-08-20", price: 1100, image: "torna.jpg" },
  { name: "Lohagad Trek", district: "Pune", location: "Maharashtra", date: "2025-09-18", price: 900, image: "torna.jpg" },
  { name: "Tikona Fort Trek", district: "Pune", location: "Maharashtra", date: "2025-10-10", price: 950, image: "torna.jpg" },
  { name: "Raigad Fort Trek", district: "Raigad", location: "Maharashtra", date: "2025-09-28", price: 1300, image: "torna.jpg" }
];

function displayTreks(list) {
  const trekGrid = document.getElementById('trekGrid');
  trekGrid.innerHTML = "";
  list.forEach(trek => {
    trekGrid.innerHTML += `
      <div class="trek-card">
        <img src="${trek.image}" alt="₹{trek.name}">
        <div class="trek-info">
          <h3>${trek.name}</h3>
          <p>📍 ${trek.location} (${trek.district})</p>
          <p>📅 ${trek.date}</p>
          <p>💰 $${trek.price}</p>
        </div>
      </div>
    `;
  });
}

function filterTreks() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const district = document.getElementById('districtInput').value.toLowerCase();
  const date = document.getElementById('dateFilter').value;
  const minPrice = parseInt(document.getElementById('minPrice').value) || 0;
  const maxPrice = parseInt(document.getElementById('maxPrice').value) || Infinity;

  const filtered = treks.filter(trek => 
    trek.name.toLowerCase().includes(search) &&
    trek.district.toLowerCase().includes(district) &&
    (!date || trek.date === date) &&
    trek.price >= minPrice &&
    trek.price <= maxPrice
  );
  
  displayTreks(filtered);
}

document.getElementById('searchInput').addEventListener('input', filterTreks);
document.getElementById('districtInput').addEventListener('input', filterTreks);
document.getElementById('dateFilter').addEventListener('change', filterTreks);
document.getElementById('minPrice').addEventListener('input', filterTreks);
document.getElementById('maxPrice').addEventListener('input', filterTreks);

displayTreks(treks);
