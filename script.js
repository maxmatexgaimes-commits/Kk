const filters = document.querySelectorAll(".filter");
const specimens = [...document.querySelectorAll(".specimen")];
const empty = document.getElementById("empty");

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    let visible = 0;
    specimens.forEach(card => {
      const show = category === "all" || card.dataset.category === category;
      card.hidden = !show;
      if (show) visible++;
    });
    empty.hidden = visible !== 0;
  });
});

const modal = document.getElementById("modal");
const closeModal = () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
};
document.querySelectorAll(".dossier").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("modalTitle").textContent = button.dataset.name;
    document.getElementById("modalDetail").textContent = button.dataset.detail;
    document.getElementById("modalRisk").textContent = button.dataset.risk;
    document.getElementById("modalNumber").textContent = String([...document.querySelectorAll(".dossier")].indexOf(button) + 1).padStart(3, "0");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("closeModal").focus();
  });
});
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

const roasts = [
  "Esse grupo não precisa de terapia. Precisa de atualização de sistema e talvez de um exorcismo com nota fiscal.",
  "A seleção natural viu essas fotos e pediu transferência para outro planeta.",
  "Se carisma fosse Wi-Fi, esse elenco estaria sem sinal até perto do roteador.",
  "A NASA procura vida inteligente há décadas. Claramente ainda não passou por essa galeria.",
  "Não é uma reunião de amigos. É o episódio piloto de um documentário investigativo.",
  "O fotógrafo pediu para sorrir e a realidade pediu demissão.",
  "A humanidade evoluiu por milhões de anos para produzir exatamente esse resultado. Parabéns a todos os envolvidos.",
  "Cada foto é uma prova de que o botão 'desfazer' deveria existir na vida real.",
  "O algoritmo tentou classificar essas imagens e agora está fazendo terapia.",
  "Se beleza fosse crime, esse arquivo seria liberado por falta de provas."
];
let lastRoast = -1;
document.getElementById("roastBtn").addEventListener("click", () => {
  let next;
  do { next = Math.floor(Math.random() * roasts.length); } while (next === lastRoast);
  lastRoast = next;
  const target = document.getElementById("roastText");
  target.style.opacity = 0;
  setTimeout(() => {
    target.textContent = roasts[next];
    target.style.opacity = 1;
  }, 160);
});
document.getElementById("roastText").style.transition = "opacity .16s";
