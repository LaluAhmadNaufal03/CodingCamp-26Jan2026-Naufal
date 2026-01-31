// Welcome text
let userName = prompt("Masukkan nama kamu:");
const welcomeText = document.getElementById("welcomeText");

if (userName === null || userName.trim() === "") {
  userName = "Guest";
}

welcomeText.innerText = `Hi ${userName}, Welcome to Our Website`;

// Form validation & output
document.getElementById("messageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("messageText").value;

  if (!name || !email || !phone || !message) {
    alert("Semua field wajib diisi!");
    return;
  }

  document.getElementById("resultOutput").innerHTML = `
    <strong>Nama:</strong> ${name}<br>
    <strong>Email:</strong> ${email}<br>
    <strong>Phone:</strong> ${phone}<br>
    <strong>Message:</strong> ${message}
  `;
});
