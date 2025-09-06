document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const message = document.getElementById("registerMessage");

  const exists = users.find(u => u.email === email);
  if (exists) {
    message.style.color = "red";
    message.textContent = "Bu e-posta zaten kayıtlı!";
    return;
  }

  users.push({ email, password });
  message.style.color = "green";
  message.textContent = "Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...";
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
});