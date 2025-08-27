document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const errorMessage = document.getElementById("error-message");
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
  
      const email = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();
  
      errorMessage.textContent = "";
  
      if (!email || !password) {
        errorMessage.textContent = "Both fields are required.";
        return;
      }
  
      // Dummy login check
      if (email === "hr@company.com" && password === "password123") {
        alert("Login successful!");
        // window.location.href = "dashboard.html";
      } else {
        errorMessage.textContent = "Invalid email or password.";
      }
    });
  });
  
  
  