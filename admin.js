function login() {
  const password = document.getElementById("adminPassword").value;
  if (password === "admin123") {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    renderAdminListings();
  } else {
    alert("Hatalı şifre!");
  }
}

function renderAdminListings() {
  const container = document.getElementById("adminListings");
  container.innerHTML = "";
  listingsData.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "listing-card";
    div.innerHTML = `
      <strong>${item.title}</strong><br>
      Fiyat: ${item.price}<br>
      Satıcı: ${item.seller}<br>
      <button onclick="deleteListing(${index})">Sil</button>
    `;
    container.appendChild(div);
  });
}

function deleteListing(index) {
  listingsData.splice(index, 1);
  renderAdminListings();
}

document.getElementById("addListingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const newItem = {
    title: document.getElementById("title").value,
    price: document.getElementById("price").value,
    seller: document.getElementById("seller").value,
    image: document.getElementById("image").value
  };
  listingsData.push(newItem);
  renderAdminListings();
  this.reset();
});