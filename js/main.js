function showDetail(yearId) {
  document.querySelectorAll(".details").forEach(d => d.classList.remove("active"));
  const section = document.getElementById(yearId);
  if(section) {
    section.classList.add("active");
    section.scrollIntoView({behavior:"smooth", block:"start"});
  }
  document.querySelector(".wheel").style.display = "flex";
}

// Cerrar overlay de un año
function hideDetail(yearId) {
  const section = document.getElementById(yearId);
  if(section) section.classList.remove("active");
  document.querySelector(".wheel").style.display = "none";
}

// Abrir modal
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if(modal) modal.style.display="flex";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if(modal) modal.style.display="none";
}

// Cerrar modal haciendo clic fuera del contenido
window.addEventListener("click", e => {
  if(e.target.classList.contains("modal")) e.target.style.display="none";
});
/////////////////////////////////////////////////
// RUEDA LATERAL
const wheel = document.querySelector(".wheel");
const events = document.querySelectorAll(".year-block");
window.addEventListener("scroll", () => {
  let currentEvent = null;
  events.forEach(event => {
    const rect = event.getBoundingClientRect();
    if(rect.top <= window.innerHeight/2 && rect.bottom >= window.innerHeight/2) currentEvent = event;
  });
  if(currentEvent) {
    const title = currentEvent.querySelector("h3")?.textContent || "Evento";
    wheel.textContent = title;
    const colors = ["#375b35ff","#639467ff","#159c4dff","#2b5308ff"];
    const index = [...events].indexOf(currentEvent) % colors.length;
    wheel.style.background = colors[index];
  }
});