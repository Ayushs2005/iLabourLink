// script.js – basic interactions only, no storage, no backend

document.addEventListener("DOMContentLoaded", function () {
  // ===== Explore Jobs button on Home =====
  var exploreJobsBtn = document.getElementById("explore-jobs-btn");
  if (exploreJobsBtn) {
    exploreJobsBtn.addEventListener("click", function () {
      window.location.href = "jobs.html";
    });
  }

  // ===== Apply buttons on Jobs page =====
  var applyButtons = document.querySelectorAll("[data-job-title]");
  applyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var title = btn.getAttribute("data-job-title") || "this role";
      alert('Your application for "' + title + '" has been submitted successfully.');
    });
  });

  // ===== View Profile buttons on Workers page =====
  var profileButtons = document.querySelectorAll("[data-worker-name]");
  profileButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-worker-name") || "this worker";
      alert(
        "Profile view triggered for " +
          name +
          ". In a full product, this would open a detailed worker profile."
      );
    });
  });

  // ===== Auth page: basic login & signup handlers =====
  var loginForm = document.getElementById("login-form");
  var signupForm = document.getElementById("signup-form");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var emailInput = document.getElementById("login-email");
      var passwordInput = document.getElementById("login-password");
      var errorBox = document.getElementById("login-error");

      if (errorBox) errorBox.textContent = "";

      var email = (emailInput && emailInput.value.trim()) || "";
      var password = (passwordInput && passwordInput.value) || "";

      if (email === "" || password === "") {
        if (errorBox) {
          errorBox.textContent = "Please enter both email and password.";
        }
        return;
      }
      if (password.length < 6) {
        if (errorBox) {
          errorBox.textContent = "Password should be at least 6 characters (demo rule).";
        }
        return;
      }

      alert(
        "Login successful (demo only). No real account is created or checked in this prototype."
      );
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = document.getElementById("signup-name");
      var emailInput = document.getElementById("signup-email");
      var passwordInput = document.getElementById("signup-password");
      var errorBox = document.getElementById("signup-error");

      if (errorBox) errorBox.textContent = "";

      var name = (nameInput && nameInput.value.trim()) || "";
      var email = (emailInput && emailInput.value.trim()) || "";
      var password = (passwordInput && passwordInput.value) || "";

      if (name === "" || email === "" || password === "") {
        if (errorBox) {
          errorBox.textContent = "Please fill in all fields.";
        }
        return;
      }
      if (password.length < 6) {
        if (errorBox) {
          errorBox.textContent = "Password should be at least 6 characters (demo rule).";
        }
        return;
      }

      alert(
        "Signup successful (demo only). This prototype does not save or store any data."
      );
    });
  }
});
