const user = getSession();
const container = document.getElementById("profileInfo");

if (!user) {
  alert("Giriş yapmadan profil sayfasına erişemezsiniz.");
  window.location.href = "login.html";
} else {
  container.innerHTML = `
    <p><strong>E-posta:</strong> ${user.email}</p>
    <p><strong>Şifre:</strong> ${user.password}</p>
  `;
}

function logout() {
  clearSession();
  alert("Oturum kapatıldı.");
  window.location.href = "index.html";
}