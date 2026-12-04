document.addEventListener("DOMContentLoaded", () => {
  // 1. FORÇA O CARREGAMENTO IMEDIATO DAS IMAGENS NO GITHUB PAGES
  document.querySelectorAll(".photo img").forEach((img) => {
    img.removeAttribute("loading"); // Evita que o navegador trave o carregamento
    img.style.opacity = "1";
    img.style.visibility = "visible";
    img.style.display = "block";

    // Recarrega se a imagem ainda não tiver sido baixada
    if (!img.complete || img.naturalWidth === 0) {
      const currentSrc = img.getAttribute("src");
      img.setAttribute("src", currentSrc);
    }

    // Só esconde se realmente der erro de arquivo inexistente
    img.addEventListener("error", () => {
      img.style.opacity = "0";
      if (!img.parentElement.querySelector(".image-error")) {
        const notice = document.createElement("span");
        notice.className = "image-error";
        notice.textContent = "FOTO NÃO ENCONTRADA";
        img.parentElement.appendChild(notice);
      }
    });
  });

  // 2. FILTRO DE CATEGORIAS E BUSCA (se existirem botões/input no topo)
  const filterButtons = document.querySelectorAll("[data-filter]");
  const searchInput = document.querySelector("#searchInput, input[type='search'], input[type='text']");
  const cards = document.querySelectorAll(".specimen");
  const emptyMsg = document.getElementById("empty");

  let activeCategory = "all";

  function filterSpecimens() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    let visibleCount = 0;

    cards.forEach((card) => {
      const category = (card.getAttribute("data-category") || "").toLowerCase();
      const text = card.textContent.toLowerCase();

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch = !query || text.includes(query);

      if (matchesCategory && matchesSearch) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (emptyMsg) {
      emptyMsg.hidden = visibleCount > 0;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = (btn.getAttribute("data-filter") || "all").toLowerCase();
      filterSpecimens();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterSpecimens);
  }

  // 3. MODAL DE DOSSIÊ ("ABRIR FICHA")
  const modal = document.getElementById("modal");
  const closeModalBtn = document.getElementById("closeModal");
  const modalNumber = document.getElementById("modalNumber");
  const modalTitle = document.getElementById("modalTitle");
  const modalDetail = document.getElementById("modalDetail");
  const modalRisk = document.getElementById("modalRisk");

  document.querySelectorAll(".dossier").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".specimen");
      const indexSpan = card ? card.querySelector(".photo-index") : null;

      if (modalNumber) modalNumber.textContent = indexSpan ? indexSpan.textContent : "000";
      if (modalTitle) modalTitle.textContent = button.getAttribute("data-name") || "Criatura Desconhecida";
      if (modalDetail) modalDetail.textContent = button.getAttribute("data-detail") || "";
      if (modalRisk) modalRisk.textContent = button.getAttribute("data-risk") || "INDEFINIDO";

      if (modal) {
        modal.classList.add("open");
        modal.style.display = "flex";
        modal.setAttribute("aria-hidden", "false");
      }
    });
  });

  function closeModal() {
    if (modal) {
      modal.classList.remove("open");
      modal.style.display = "";
      modal.setAttribute("aria-hidden", "true");
    }
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // 4. GERADOR DE HUMILHAÇÕES ("GERAR HUMILHAÇÃO")
  const roastBtn = document.getElementById("roastBtn");
  const roastText = document.getElementById("roastText");

  const roasts = [
    "Você tem cara de quem parcela compra de R$ 19,90 em 12 vezes sem juros e ainda esquece de pagar.",
    "Seu histórico do navegador tem mais red flags do que a exposição inteira deste museu.",
    "Até o Estagiário do Apocalipse entrega mais resultado que você numa segunda-feira.",
    "O Rato de Óculos analisou suas escolhas de vida e pediu transferência de esgoto.",
    "Você não é um espécime raro, é só uma atualização mal otimizada da humanidade.",
    "O Alien do Serasa olhou seu score e decidiu voltar para o espaço por vergonha alheia.",
    "Se preguiça desse XP, você já estava no nível máximo antes mesmo de levantar da cama.",
    "Seu currículo tem tanto plot twist que até o Cachorro do RH pediu demissão."
  ];

  let lastRoastIndex = -1;

  if (roastBtn && roastText) {
    roastBtn.addEventListener("click", () => {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * roasts.length);
      } while (randomIndex === lastRoastIndex && roasts.length > 1);

      lastRoastIndex = randomIndex;
      roastText.textContent = roasts[randomIndex];
    });
  }
});
      
