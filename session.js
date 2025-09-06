function setSession(user) {
  sessionStorage.setItem("loggedInUser", JSON.stringify(user));
}

function getSession() {
  const user = sessionStorage.getItem("loggedInUser");
  return user ? JSON.parse(user) : null;
}

function clearSession() {
  sessionStorage.removeItem("loggedInUser");
}