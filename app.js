const searchInput = document.getElementById("student-search");
const searchForm = document.getElementById("search-form");
const routineArea = document.getElementById("routine-area");
const suggestions = document.getElementById("suggestions");

document.getElementById("year").textContent = new Date().getFullYear();

function normalize(value) {
  return value.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function renderStudent(student) {
  const exerciseCards = student.exercises.map(([name, dose, description]) => `
    <article class="exercise">
      <div class="exercise-top">
        <h4>${escapeHtml(name)}</h4>
        <span class="dose">${escapeHtml(dose)}</span>
      </div>
      <p>${escapeHtml(description)}</p>
      <a class="video-link" href="${videoSearchUrl(name)}" target="_blank" rel="noopener noreferrer">
        <span>▶</span> Ver demostración
      </a>
    </article>
  `).join("");

  routineArea.innerHTML = `
    <div class="student-head">
      <div><p class="eyebrow">RUTINA PERSONALIZADA</p><h2>${escapeHtml(student.name)}</h2></div>
      <span class="level-tag">${escapeHtml(student.group)}</span>
    </div>
    <div class="routine-content">
      <div class="routine-meta">
        <span class="meta-chip">↻ ${escapeHtml(student.frequency)}</span>
        <span class="meta-chip">◷ Calentamiento: ${escapeHtml(student.warmup)}</span>
        <span class="meta-chip">✓ Técnica antes que cantidad</span>
      </div>
      <h3 class="section-title">01 · Calentamiento</h3>
      <div class="exercise-grid">
        ${warmup.map((item, i) => `<article class="exercise"><div class="exercise-top"><h4>${i + 1}. ${escapeHtml(item)}</h4></div><p>Realiza el movimiento de forma suave y controlada. No debe causar dolor.</p></article>`).join("")}
      </div>
      <h3 class="section-title">02 · Rutina principal</h3>
      <div class="exercise-grid">${exerciseCards}</div>
      <h3 class="section-title">03 · Vuelta a la calma</h3>
      <div class="exercise-grid">
        ${cooldown.map((item, i) => `<article class="exercise"><h4>${i + 1}. ${escapeHtml(item)}</h4><p>Mantén cada posición de manera cómoda, sin rebotes ni dolor.</p></article>`).join("")}
      </div>
      <div class="tip"><b>Nota del profesor:</b> Descansa entre ejercicios y series. La rutina debe adaptarse a cómo se siente cada estudiante ese día. En niños pequeños, prioriza el juego, las pausas y la supervisión cercana.</div>
    </div>
  `;
  routineArea.scrollIntoView({ behavior: "smooth", block: "start" });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function findStudent(query) {
  const normalized = normalize(query);
  if (!normalized) return null;
  return students.find(student => normalize(student.name) === normalized)
    || students.find(student => normalize(student.name).startsWith(normalized));
}

function showNotFound(query) {
  routineArea.innerHTML = `<div class="error"><h3>No encontramos ese nombre</h3><p>Revisa la escritura o consulta con el profesor para confirmar cómo está registrado el estudiante.</p></div>`;
}

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  const student = findStudent(searchInput.value);
  if (student) renderStudent(student);
  else showNotFound(searchInput.value);
  suggestions.style.display = "none";
});

searchInput.addEventListener("input", () => {
  const query = normalize(searchInput.value);
  if (!query) {
    suggestions.style.display = "none";
    suggestions.textContent = "";
    return;
  }
  const matches = students.filter(student => normalize(student.name).includes(query)).slice(0, 5);
  suggestions.style.display = "block";
  suggestions.textContent = matches.length
    ? "Coincidencias: " + matches.map(student => student.name).join(" · ")
    : "Sigue escribiendo el nombre completo.";
});
