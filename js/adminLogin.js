import { auth } from "../firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.3.0/firebase-auth.js";

const adminEmailID = "admin@swarnandhra.edu"; // Set your admin email here

const form = document.getElementById("adminLoginForm");
const errorMsg = document.getElementById("loginError");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = form.adminEmail.value.trim();
  const password = form.adminPassword.value.trim();

  if (email !== adminEmailID) {
    errorMsg.textContent = "You are not authorized to login!";
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "adminDashboard.html";
  } catch (error) {
    errorMsg.textContent = error.message;
  }
});
