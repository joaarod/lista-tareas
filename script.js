// 🌙 Alternar Modo Oscuro / Claro
const modoBtn = document.getElementById("modo-btn");
modoBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const esOscuro = document.body.classList.contains("dark-mode");
  modoBtn.textContent = esOscuro ? "☀️" : "🌙";
  localStorage.setItem("modo", esOscuro ? "oscuro" : "claro");
});

// Mantener preferencia
window.addEventListener("load", () => {
  const modoGuardado = localStorage.getItem("modo");
  if (modoGuardado === "oscuro") {
    document.body.classList.add("dark-mode");
    modoBtn.textContent = "☀️";
  }
});

// 🚀 Navegación Suave
const header = document.querySelector("header");
const headerAltura = header.offsetHeight;

document.querySelectorAll("nav a").forEach(enlace => {
  enlace.addEventListener("click", e => {
    e.preventDefault();
    const destino = document.querySelector(enlace.getAttribute("href"));
    const top = destino.offsetTop - headerAltura;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

// 📩 Envío de Formulario con Formspree
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);

  const response = await fetch(form.action, {
    method: form.method,
    body: data,
    headers: { Accept: "application/json" },
  });

  if (response.ok) {
    status.textContent = "✅ ¡Mensaje enviado con éxito!";
    status.style.color = "green";
    form.reset();
  } else {
    status.textContent = "❌ Ocurrió un error. Intenta nuevamente.";
    status.style.color = "red";
  }
});
