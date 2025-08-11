document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Simple fake login check (you can replace with real backend logic)
  if (email === "admin@123.com" && password === "123456") {
    alert("Login successful!");
    // window.location.href = "dashboard.html";
  } else {
    alert("Invalid email or password.");
  }
});
