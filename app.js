// Lógica interactiva y funciones de accesibilidad de la Guía de Palma

(function () {
  const data = window.GUIA_PALMA_DATA;
  if (!data) return;

  const state = {
    disability: "all",
    transport: "all",
    search: "",
    fontScale: 1,
    highContrast: false,
    easyRead: false,
    activePlace: data.keyPlaces[0].id
  };

  // Referencias del DOM
  const htmlEl = document.documentElement;
  const searchInput = document.getElementById("input-search");
  const clearBtn = document.getElementById("btn-clear-filters");
  const disabilityGroup = document.getElementById("disability-filters");
  const transportGroup = document.getElementById("transport-filters");
  const cardsContainer = document.getElementById("cards-container");
  const resultsStatus = document.getElementById("results-status");
  const placesTablist = document.getElementById("places-tablist");
  const placePanel = document.getElementById("place-panel");
  const faqContainer = document.getElementById("faq-container");
  const contactsContainer = document.getElementById("contacts-container");

  // Controles de accesibilidad
  const btnFontDown = document.getElementById("btn-font-down");
  const btnFontReset = document.getElementById("btn-font-reset");
  const btnFontUp = document.getElementById("btn-font-up");
  const btnContrast = document.getElementById("btn-contrast");
  const btnEasyRead = document.getElementById("btn-easy-read");
  const btnSpeakPage = document.getElementById("btn-speak-page");
  const btnPrint = document.getElementById("btn-print");

  const disabilityLabels = {
    fisica: "Movilidad física / silla de ruedas",
    visual: "Discapacidad visual",
    auditiva: "Discapacidad auditiva",
    cognitiva: "Orientación / Lectura fácil"
  };

  function loadPreferences() {
    try {
      const saved = JSON.parse(localStorage.getItem("guia_palma_a11y") || "{}");
      if (saved.fontScale) state.fontScale = saved.fontScale;
      if (typeof saved.highContrast === "boolean") state.highContrast = saved.highContrast;
      if (typeof saved.easyRead === "boolean") state.easyRead = saved.easyRead;
    } catch (_) {
      // Ignorar si el almacenamiento local está bloqueado
    }
    applyA11ySettings();
  }

  function savePreferences() {
    try {
      localStorage.setItem(
        "guia_palma_a11y",
        JSON.stringify({
          fontScale: state.fontScale,
          highContrast: state.highContrast,
          easyRead: state.easyRead
        })
      );
    } catch (_) {
      // Ignorar errores de almacenamiento
    }
  }

  function applyA11ySettings() {
    htmlEl.setAttribute("data-font-scale", String(state.fontScale));
    htmlEl.setAttribute("data-contrast", state.highContrast ? "high" : "normal");
    htmlEl.setAttribute("data-easy-read", state.easyRead ? "true" : "false");

    btnContrast.setAttribute("aria-pressed", String(state.highContrast));
    btnEasyRead.setAttribute("aria-pressed", String(state.easyRead));
    savePreferences();
  }

  // Síntesis de voz (para lectura en voz alta)
  let currentSpeakingId = null;

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    currentSpeakingId = null;
    btnSpeakPage.setAttribute("aria-pressed", "false");
    btnSpeakPage.innerHTML = '<span aria-hidden="true">🔊</span> Escuchar guía';
    document.querySelectorAll(".btn-speak").forEach((btn) => {
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "🔊 Escuchar";
    });
  }

  function speakText(text, triggerId, triggerBtn) {
    if (!("speechSynthesis" in window)) {
      alert("Tu navegador no dispone de lectura en voz alta automática, pero la página es compatible con lectores de pantalla.");
      return;
    }

    if (currentSpeakingId === triggerId) {
      stopSpeaking();
      return;
    }

    stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = 0.96;

    currentSpeakingId = triggerId;
    if (triggerBtn) {
      triggerBtn.setAttribute("aria-pressed", "true");
      if (triggerId === "global-page") {
        triggerBtn.innerHTML = '<span aria-hidden="true">⏹️</span> Detener voz';
      } else {
        triggerBtn.textContent = "⏹️ Detener";
      }
    }

    utterance.onend = () => stopSpeaking();
    utterance.onerror = () => stopSpeaking();
    window.speechSynthesis.speak(utterance);
  }

  function normalize(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function matchesFilters(card) {
    if (state.transport !== "all" && card.transport !== state.transport) {
      return false;
    }
    if (state.disability !== "all" && !card.disabilities.includes(state.disability)) {
      return false;
    }
    if (state.search.trim()) {
      const q = normalize(state.search);
      const haystack = normalize(
        [
          card.title,
          card.transportLabel,
          card.summaryStandard,
          card.summaryEasy,
          Object.values(card.features).join(" "),
          card.steps.join(" "),
          card.warning
        ].join(" ")
      );
      return haystack.includes(q);
    }
    return true;
  }

  function buildCardAudioText(card) {
    const summary = state.easyRead ? card.summaryEasy : card.summaryStandard;
    const featureEntries =
      state.disability === "all"
        ? Object.entries(card.features)
        : [[state.disability, card.features[state.disability]]];
    const featuresText = featureEntries
      .filter(([, value]) => Boolean(value))
      .map(([key, value]) => `${disabilityLabels[key]}: ${value}`)
      .join(". ");
    const stepsText = `Cómo usarlo paso a paso: ${card.steps.join(". ")}`;
    return `${card.title}. ${summary}. ${featuresText}. ${stepsText}. Aviso importante: ${card.warning}`;
  }

  function renderCards() {
    const filtered = data.transportCards.filter(matchesFilters);
    resultsStatus.textContent =
      filtered.length === 1
        ? "Mostrando 1 opción de transporte accesible."
        : `Mostrando ${filtered.length} opciones de transporte accesible.`;

    cardsContainer.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = `
        <h3>No hemos encontrado coincidencias con ese filtro</h3>
        <p>Prueba a borrar el texto de búsqueda o pulsar "Limpiar filtros" para ver todas las opciones de Palma.</p>
      `;
      cardsContainer.appendChild(empty);
      return;
    }

    filtered.forEach((card) => {
      const article = document.createElement("article");
      article.className = "card";
      article.setAttribute("aria-label", card.title);

      const featureKeys =
        state.disability === "all"
          ? ["fisica", "visual", "auditiva", "cognitiva"]
          : [state.disability];

      const featuresHtml = featureKeys
        .filter((k) => card.features[k])
        .map(
          (k) => `<li><strong>${disabilityLabels[k]}:</strong> ${card.features[k]}</li>`
        )
        .join("");

      const stepsHtml = card.steps.map((s) => `<li>${s}</li>`).join("");

      article.innerHTML = `
        <div>
          <div class="card__header">
            <div>
              <span class="card__badge">${card.transportLabel}</span>
              <h3 class="card__title">${card.title}</h3>
            </div>
            <button type="button" class="btn-speak" aria-pressed="false" aria-label="Escuchar información sobre ${card.title}">
              🔊 Escuchar
            </button>
          </div>
          <p class="card__summary">${state.easyRead ? card.summaryEasy : card.summaryStandard}</p>
          <ul class="card__list">${featuresHtml}</ul>
          <div class="card__steps">
            <h4>Cómo utilizarlo paso a paso</h4>
            <ol>${stepsHtml}</ol>
          </div>
          <div class="card__warning" role="note">
            <strong>Ten en cuenta:</strong> ${card.warning}
          </div>
        </div>
        <div class="card__footer">
          <span><strong>Teléfono / Atención:</strong> ${card.phone}</span>
          <a class="card__link" href="${card.contactUrl}" target="_blank" rel="noopener noreferrer">${card.contactLabel} ↗</a>
        </div>
      `;

      const speakBtn = article.querySelector(".btn-speak");
      speakBtn.addEventListener("click", () => {
        speakText(buildCardAudioText(card), card.id, speakBtn);
      });

      cardsContainer.appendChild(article);
    });
  }

  function renderPlaces() {
    placesTablist.innerHTML = "";
    data.keyPlaces.forEach((place) => {
      const isSelected = place.id === state.activePlace;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isSelected));
      btn.id = `tab-${place.id}`;
      btn.textContent = place.label;
      btn.addEventListener("click", () => {
        state.activePlace = place.id;
        renderPlaces();
      });
      placesTablist.appendChild(btn);
    });

    const current = data.keyPlaces.find((p) => p.id === state.activePlace) || data.keyPlaces[0];
    placePanel.setAttribute("aria-labelledby", `tab-${current.id}`);

    const boxesHtml = current.points
      .map(
        (pt) => `
        <div class="place-box">
          <h4>${pt.heading}</h4>
          <ul>${pt.items.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>`
      )
      .join("");

    placePanel.innerHTML = `
      <div class="place-panel__top">
        <h3>${current.title}</h3>
        <button type="button" class="btn-speak" id="btn-speak-place" aria-pressed="false">
          🔊 Escuchar
        </button>
      </div>
      <p>${current.summary}</p>
      <div class="place-grid">${boxesHtml}</div>
    `;

    const speakPlaceBtn = document.getElementById("btn-speak-place");
    speakPlaceBtn.addEventListener("click", () => {
      const text = `${current.title}. ${current.summary}. ${current.points
        .map((pt) => `${pt.heading}: ${pt.items.join(". ")}`)
        .join(". ")}`;
      speakText(text, `place-${current.id}`, speakPlaceBtn);
    });
  }

  function renderFaqs() {
    faqContainer.innerHTML = "";
    data.faqs.forEach((item, index) => {
      const details = document.createElement("details");
      details.className = "faq-item";
      if (index === 0) details.open = true;
      details.innerHTML = `
        <summary>${item.q}</summary>
        <div class="faq-item__body">${item.a}</div>
      `;
      faqContainer.appendChild(details);
    });
  }

  function renderContacts() {
    contactsContainer.innerHTML = "";
    data.contacts.forEach((c) => {
      const div = document.createElement("article");
      div.className = "contact-card";
      div.innerHTML = `
        <h3>${c.name}</h3>
        <p><strong>Atención escrita / web:</strong> <a href="${c.writtenUrl}" target="_blank" rel="noopener noreferrer">${c.written} ↗</a></p>
        <p><strong>Teléfono / Presencial:</strong> ${c.phone}</p>
        <p>${c.note}</p>
      `;
      contactsContainer.appendChild(div);
    });
  }

  // Eventos de filtros
  disabilityGroup.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-disability]");
    if (!btn) return;
    state.disability = btn.dataset.disability;
    disabilityGroup.querySelectorAll("button").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderCards();
  });

  transportGroup.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-transport]");
    if (!btn) return;
    state.transport = btn.dataset.transport;
    transportGroup.querySelectorAll("button").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderCards();
  });

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    renderCards();
  });

  clearBtn.addEventListener("click", () => {
    state.disability = "all";
    state.transport = "all";
    state.search = "";
    searchInput.value = "";
    disabilityGroup.querySelectorAll("button").forEach((b) => {
      const active = b.dataset.disability === "all";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    transportGroup.querySelectorAll("button").forEach((b) => {
      const active = b.dataset.transport === "all";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderCards();
    searchInput.focus();
  });

  // Eventos barra accesibilidad
  btnFontDown.addEventListener("click", () => {
    state.fontScale = Math.max(1, state.fontScale - 1);
    applyA11ySettings();
  });
  btnFontReset.addEventListener("click", () => {
    state.fontScale = 1;
    applyA11ySettings();
  });
  btnFontUp.addEventListener("click", () => {
    state.fontScale = Math.min(3, state.fontScale + 1);
    applyA11ySettings();
  });
  btnContrast.addEventListener("click", () => {
    state.highContrast = !state.highContrast;
    applyA11ySettings();
  });
  btnEasyRead.addEventListener("click", () => {
    state.easyRead = !state.easyRead;
    applyA11ySettings();
    renderCards();
  });
  btnSpeakPage.addEventListener("click", () => {
    const summary =
      "Guía de Movilidad Accesible de Palma de Mallorca. Puedes consultar cómo moverte en autobús urbano EMT, tren y metro SFM, autobuses interurbanos TIB, taxi adaptado Eurotaxi y asistencia en el aeropuerto. Usa los botones superiores para elegir tu necesidad o tipo de transporte.";
    speakText(summary, "global-page", btnSpeakPage);
  });
  btnPrint.addEventListener("click", () => window.print());

  // Inicialización
  loadPreferences();
  renderCards();
  renderPlaces();
  renderFaqs();
  renderContacts();
})();
