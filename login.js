document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    setSession(user);
    message.style.color = "green";
    message.textContent = "Giriş başarılı! Profil sayfasına yönlendiriliyorsunuz...";
    setTimeout(() => {
      window.location.href = "profile.html";
    }, 1500);
  } else {
    message.style.color = "red";
    message.textContent = "Hatalı e-posta veya şifre!";
  }
});