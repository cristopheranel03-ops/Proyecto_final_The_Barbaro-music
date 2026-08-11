// contact-validation.js — validación nativa HTML5 + JavaScript
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");

  const rules = {
    nombre: (v) => v.trim().length >= 3 || "Ingresa tu nombre completo (mínimo 3 caracteres).",
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Ingresa un correo electrónico válido.",
    telefono: (v) =>
      v.trim() === "" || /^[\d\s()+-]{7,15}$/.test(v.trim()) || "Ingresa un teléfono válido (7-15 dígitos).",
    asunto: (v) => v.trim().length > 0 || "Selecciona un asunto.",
    mensaje: (v) => v.trim().length >= 10 || "El mensaje debe tener al menos 10 caracteres.",
  };

  function validateField(field) {
    const rule = rules[field.name];
    const errorEl = document.getElementById(`error-${field.name}`);
    if (!rule) return true;

    const result = rule(field.value);
    if (result === true) {
      field.setCustomValidity("");
      if (errorEl) errorEl.textContent = "";
      return true;
    } else {
      field.setCustomValidity(result);
      if (errorEl) errorEl.textContent = result;
      return false;
    }
  }

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.value.trim() !== "") validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let allValid = true;
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      const valid = validateField(field);
      allValid = allValid && valid;
    });

    status.classList.remove("is-success", "is-error");

    if (!allValid) {
      status.textContent =
        "Revisa los campos marcados en rojo antes de enviar el formulario.";
      status.classList.add("is-visible", "is-error");
      status.setAttribute("role", "alert");
      return;
    }

    // Simulación de envío (prototipo académico, sin backend real)
    status.textContent =
      "¡Mensaje enviado! El equipo de THE BÁRBARO MUSIC te contactará pronto.";
    status.classList.add("is-visible", "is-success");
    status.setAttribute("role", "status");
    form.reset();
  });
});
