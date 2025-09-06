function renderListings(filteredData = listingsData) {
  const container = document.getElementById("listings");
  if (!container) return;
  container.innerHTML = "";

  filteredData.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${item.title}</h3>
      <img src="${item.image}" alt="${item.title}" />
      <p><strong>Fiyat:</strong> ${item.price}</p>
      <p><strong>Satıcı:</strong> ${item.seller}</p>
      <button class="btn" onclick="contactSeller('${item.seller}')">İletişime Geç</button>
    `;
    container.appendChild(card);
  });
}

function contactSeller(name) {
  alert(`${name} ile iletişime geçmek için giriş yapmalısınız.`);
}

function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function filterNearbyListings(userLat, userLon, maxDistance = 100) {
  const nearby = listingsData.filter(item => {
    const dist = getDistance(userLat, userLon, item.location.lat, item.location.lon);
    return dist <= maxDistance;
  });
  renderListings(nearby);
}

function applyFilters() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const type = document.getElementById("typeFilter").value;

  const filtered = listingsData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search);
    const matchesType = type === "" || item.title.includes(type);
    return matchesSearch && matchesType;
  });

  renderListings(filtered);
}

document.addEventListener("DOMContentLoaded", () => {
  renderListings();

  const searchInput = document.getElementById("searchInput");
  const typeFilter = document.getElementById("typeFilter");
  const nearbyBtn = document.getElementById("nearbyBtn");

  if (searchInput && typeFilter) {
    searchInput.addEventListener("input", applyFilters);
    typeFilter.addEventListener("change", applyFilters);
  }

  if (nearbyBtn) {
    nearbyBtn.addEventListener("click", () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          filterNearbyListings(lat, lon);
        }, () => {
          alert("Konum alınamadı. Lütfen izin verin.");
        });
      } else {
        alert("Tarayıcınız konum özelliğini desteklemiyor.");
      }
    });
  }
});