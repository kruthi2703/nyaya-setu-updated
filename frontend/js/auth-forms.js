(function () {
  const API = API_ORIGIN + "/api/auth";
  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");
  const form = registerForm || loginForm;
  if (!form) return;

  const isRegister = form === registerForm;
  const formError = document.getElementById("form-error");
  const submit = form.querySelector('button[type="submit"]');
  const idleLabel = submit.textContent;

  // Picking "Admin" on the register page opens the login page with Admin selected.
  if (isRegister) {
    const admin = form.querySelector('input[value="admin"]');
    admin.addEventListener("change", () => { window.location.href = "login.html?role=admin"; });
    window.addEventListener("pageshow", () => {
      if (admin.checked) form.querySelector('input[value="client"]').checked = true;
    });
  } else {
    const wanted = new URLSearchParams(window.location.search).get("role");
    const radio = form.querySelector(`input[name="login_as"][value="${wanted}"]`);
    if (radio) radio.checked = true;
  }

  function setError(control, message) {
    control.classList.add("invalid");
    const slot = control.parentElement.querySelector(".err");
    if (slot) slot.textContent = message;
  }

  function showFormError(message) {
    formError.textContent = message;
    formError.hidden = false;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    form.querySelectorAll(".err").forEach((n) => (n.textContent = ""));
    form.querySelectorAll(".invalid").forEach((n) => n.classList.remove("invalid"));
    formError.hidden = true;

    const payload = Object.fromEntries(new FormData(form));

    if (isRegister && payload.password !== payload.confirm_password) {
      setError(form.elements.confirm_password, "Passwords do not match.");
      return;
    }
    delete payload.confirm_password;

    submit.disabled = true;
    submit.textContent = "Please wait…";

    try {
      const res = await fetch(`${API}/${isRegister ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      const chosen = payload.login_as || (form.hasAttribute("data-admin") ? "admin" : null);
      if (res.ok && chosen && data.user.role !== chosen) {
        showFormError(`This account is not registered as ${chosen}. Choose the correct option.`);
      } else if (res.ok) {
        Auth.save(data.token, data.user);
        window.location.href = data.user.role === "client" ? "lawyers.html" : (data.user.role === "admin" ? "admin.html" : "dashboard.html");
        return;
      }

      if (res.ok) {
        // handled above
      } else if (data.errors) {
        Object.entries(data.errors).forEach(([key, message]) => {
          const control = form.elements[key];
          if (control && control.classList) setError(control, message);
          else showFormError(message);
        });
      } else {
        showFormError(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      showFormError("Could not reach the server. Please make sure the backend is running.");
    }

    submit.disabled = false;
    submit.textContent = idleLabel;
  });
})();
