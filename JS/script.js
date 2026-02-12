
// EVENTOS DINÁMICOS PARA SPA
document.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON" && !e.target.closest("#age-gate")) {
        alert("Función de lectura completa próximamente 🔥");
    }
});



// AGE GATE +18 CON EXPIRACIÓN
const AGE_KEY = "ageVerifiedDate";
const EXP_DAYS = 1;

function acceptAge() {
    const now = new Date().getTime();
    localStorage.setItem(AGE_KEY, now);
    document.getElementById("age-gate").style.display = "none";
}

function denyAge() {
    window.location.href = "https://www.google.com";
}

document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem(AGE_KEY);
    const gate = document.getElementById("age-gate");

    if (!gate) return;

    if (!saved) {
        gate.style.display = "flex";
        return;
    }

    const now = new Date().getTime();
    const diffDays = (now - saved) / (1000 * 60 * 60 * 24);

    if (diffDays > EXP_DAYS) {
        gate.style.display = "flex";
    } else {
        gate.style.display = "none";
    }
});

