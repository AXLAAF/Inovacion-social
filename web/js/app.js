(function () {
  "use strict";

  // === 1. CATÁLOGO DE PATRONES DOCUMENTADOS EN YUCATÁN ===
  const SCAM_PATTERNS = {
    nieto_ia: {
      title: "Patrón 1: «nieto» o familiar con voz clonada por IA",
      inputMessage:
        "Abuela, soy tu nieto, tuve un accidente en carretera, cambié de número. No le digas a mi mamá porque se va a poner mal, necesito que me transfieras $8,200 urgente para el seguro.",
      riskBadge: "Riesgo alto: 3 señales",
      riskClass: "bg-color-17n",
      signals: [
        "Pide dinero con urgencia ($8,200)",
        "Pide guardar el secreto («no le digas a mi mamá»)",
        "Dice ser un familiar con número nuevo"
      ],
      explanation:
        "Este mensaje tiene las tres señales clásicas del engaño: te pide dinero urgente, te pide que no se lo cuentes a nadie y dice ser tu nieto desde otro número. Con 3 segundos de audio de redes sociales se puede clonar cualquier voz: la voz ya no es prueba.",
      channel: "Cuelga. Llama tú al número que ya tenías guardado de tu nieto o de su mamá y pide la palabra clave familiar. Si te amenazan, marca al 911.",
      isControl: false
    },
    secuestro_virtual: {
      title: "Patrón 2: secuestro virtual por teléfono",
      inputMessage:
        "Tenemos a tu hija retenida, no cuelgues el teléfono ni hables con nadie o le hacemos daño. Sal de tu casa y deposita en este momento en la tienda más cercana.",
      riskBadge: "Riesgo crítico: secuestro virtual",
      riskClass: "bg-color-17n",
      signals: [
        "Amenaza para que no cuelgues",
        "Busca aislarte y sacarte de casa",
        "Exige un depósito inmediato en efectivo"
      ],
      explanation:
        "En Yucatán, el 43 % de las extorsiones son engaños telefónicos, sobre todo secuestros virtuales. La trampa es mantenerte en la línea para que no puedas comprobar que tu familiar está bien.",
      channel: "Cuelga sin dar ningún nombre y marca al 911. Después usa el botón de abajo para llamar a tu contacto de confianza.",
      isControl: false
    },
    falso_banco: {
      title: "Patrón 3: falsa promotora de Bienestar o empleado bancario (Tizimín, mayo de 2026)",
      inputMessage:
        "Buenas tardes, vengo de Bienestar y de su banco para actualizar su tarjeta de pensión antes de que se bloquee hoy. Entrégueme su plástico actual y déjeme tomarle una foto a su NIP para activarla.",
      riskBadge: "Riesgo alto: piden tarjeta y NIP",
      riskClass: "bg-color-17n",
      signals: [
        "Pide la tarjeta física y una foto del NIP",
        "Se hace pasar por Bienestar o por el banco",
        "Amenaza con bloquear tu apoyo hoy mismo"
      ],
      explanation:
        "En Tizimín, en mayo de 2026, una falsa promotora de Bienestar cambió tarjetas y fotografió el NIP de dos personas mayores; una señora de 82 años perdió su tarjeta y su NIP. Ninguna institución pide tu NIP ni recoge tarjetas a domicilio.",
      channel: "No entregues tu tarjeta ni dejes que fotografíen tu NIP. Cierra la puerta y llama a tu banco al número impreso en tu tarjeta. Si ya se la llevaron, pide que la congelen.",
      isControl: false
    },
    merida_pension: {
      title: "Patrón 4: promesa de duplicar la pensión (Mérida, marzo de 2026)",
      inputMessage:
        "Señora, salió beneficiada para duplicar su pensión este mes. Préstenos su celular cinco minutos para instalarle la validación biométrica y autorizar el depósito doble.",
      riskBadge: "Riesgo alto: piden tu celular",
      riskClass: "bg-color-17n",
      signals: [
        "Promete algo extraordinario («duplicar su pensión»)",
        "Pide tu celular desbloqueado o instalar aplicaciones",
        "Pueden sacar créditos a tu nombre en minutos"
      ],
      explanation:
        "Caso real en Mérida, marzo de 2026: con la promesa de duplicar su pensión, tomaron el celular de una persona mayor y sacaron un crédito por $24,771 a su nombre.",
      channel: "No prestes tu celular desbloqueado y haz tus trámites solo en módulos oficiales. Si ya sacaron un crédito a tu nombre, acude a la CONDUSEF y a la Fiscalía: el préstamo fantasma es delito.",
      isControl: false
    },
    whatsapp_hackeado: {
      title: "Patrón 5: robo de cuenta de WhatsApp con un código de 6 dígitos",
      inputMessage:
        "Vecina, por error te mandé un código de 6 dígitos por mensaje SMS de verificación de la reunión de la colonia. ¿Me lo pasas rápido por favor?",
      riskBadge: "Riesgo alto: robo de WhatsApp",
      riskClass: "bg-color-17n",
      signals: [
        "Pide un código SMS de 6 dígitos",
        "Usa un pretexto vecinal o de paquetería",
        "Con ese código pueden pedir dinero a tus contactos"
      ],
      explanation:
        "Ese código de 6 dígitos es la llave para abrir tu WhatsApp en otro teléfono. Si lo compartes, los estafadores usarán tu nombre para pedir dinero a toda tu familia.",
      channel: "No compartas ningún código. Llama por teléfono a tu vecina o familiar para avisarle que su cuenta pudo haber sido robada.",
      isControl: false
    },
    falso_cfe: {
      title: "Patrón 6: falso cobro o corte de luz de la CFE",
      inputMessage:
        "Aviso urgente CFE Mérida: su medidor presenta anomalía y se cortará el suministro eléctrico en 30 minutos si no deposita $4,500 a esta cuenta personal CLABE.",
      riskBadge: "Riesgo alto: falso cobro de la CFE",
      riskClass: "bg-color-17n",
      signals: [
        "Amenaza con cortar la luz en 30 minutos",
        "Pide depositar en una cuenta personal",
        "Llega sin que lo hayas pedido"
      ],
      explanation:
        "La CFE nunca pide transferencias a cuentas de personas ni negocia cortes por WhatsApp.",
      channel: "No pagues nada. Revisa tu recibo y llama al 071 de la CFE, o consulta a tu contacto de confianza.",
      isControl: false
    },
    control_legitimo: {
      title: "Mensaje de control: recordatorio legítimo",
      inputMessage:
        "Club de Personas Mayores DIF Mérida: le recordamos que mañana martes a las 9:00 a.m. tenemos nuestra sesión matutina del taller. No necesita llevar dinero ni documentos bancarios.",
      riskBadge: "Sin señales de estafa",
      riskClass: "bg-color-15n-dark",
      signals: [
        "No pide dinero",
        "No pide guardar secretos",
        "No pide NIP, contraseñas ni códigos"
      ],
      explanation:
        "No encontré ninguna señal del catálogo: no pide dinero con prisa, no pide secreto y no solicita datos sensibles. Reconocer un mensaje legítimo importa tanto como detectar una estafa, para no terminar desconfiando de todo.",
      channel: "El Guardián nunca dice que algo es «100 % seguro». Si tienes dudas sobre el horario, confírmalo con tu club del DIF o con tu Guardián Kanan.",
      isControl: true
    }
  };

  let currentPatternKey = "nieto_ia";
  let currentUiState = "success";

  const whatsappBody = document.getElementById("whatsappInteractiveBody");
  const simRiskBadge = document.getElementById("simRiskBadge");
  const customScamInput = document.getElementById("customScamInput");
  const familyKeywordInput = document.getElementById("familyKeywordInput");

  // Escapa texto escrito por la persona antes de insertarlo como HTML
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setRiskBadge(text, bgClass, fgClass = "text-white") {
    simRiskBadge.textContent = text;
    simRiskBadge.className = `risk-badge ${bgClass} ${fgClass}`;
  }

  function renderSimulatorState(state, customAnalysis) {
    currentUiState = state;
    const keyword = escapeHtml((familyKeywordInput && familyKeywordInput.value.trim()) || "Xux-Marquesita");
    const pattern = customAnalysis || SCAM_PATTERNS[currentPatternKey];

    // Marca el botón de estado activo
    document.querySelectorAll("[data-ui-state]").forEach((btn) => {
      const isActive = btn.getAttribute("data-ui-state") === state;
      btn.setAttribute("aria-pressed", String(isActive));
      if (isActive) {
        btn.classList.add("bg-color-2n");
        btn.classList.remove("bg-dfl-blue");
      } else if (btn.getAttribute("data-ui-state") !== "error") {
        btn.classList.remove("bg-color-2n");
        btn.classList.add("bg-dfl-blue");
      }
    });

    if (state === "loading") {
      setRiskBadge("Analizando…", "bg-dfl-blue");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-bot text-center py-4">
          <p class="fz-18 fw-700 color-1n mb-2">Comparando tu mensaje con el catálogo de Yucatán</p>
          <p class="fz-16 color-11n mb-3">Busco señales de urgencia, secreto, petición de dinero y suplantación.</p>
          <button type="button" id="cancelAnalysisBtn" class="btn btn-round bg-color-5n px-3 py-1 fz-16 fw-600 color-1n">
            Cancelar
          </button>
        </div>
      `;
      const cancelBtn = document.getElementById("cancelAnalysisBtn");
      if (cancelBtn) {
        cancelBtn.addEventListener("click", () => renderSimulatorState("success"));
      }
      return;
    }

    if (state === "empty") {
      setRiskBadge("Esperando mensaje", "bg-dfl-blue");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-bot">
          <p class="fz-18 fw-700 color-1n mb-1">Hola, soy el Guardián de Kanan IA.</p>
          <p class="fz-16 color-11n mb-2">
            <strong>Antes de empezar:</strong> nunca te pediré datos bancarios, NIP ni contraseñas. Guardo tus mensajes 30 días como máximo, y las capturas de pantalla las leo y las descarto.
          </p>
          <p class="fz-16 color-11n mb-3">
            Pega el mensaje que te preocupa o cuéntame qué te dijeron por teléfono. En la app también puedes mandarme una captura de pantalla.
          </p>
          <button type="button" id="loadSampleBtn" class="btn btn-round bg-color-2n px-3 py-1 fz-16 fw-600 text-white">
            Probar con el ejemplo del «nieto»
          </button>
        </div>
      `;
      const loadBtn = document.getElementById("loadSampleBtn");
      if (loadBtn) {
        loadBtn.addEventListener("click", () => {
          currentPatternKey = "nieto_ia";
          customScamInput.value = SCAM_PATTERNS.nieto_ia.inputMessage;
          renderSimulatorState("success");
        });
      }
      return;
    }

    if (state === "error") {
      setRiskBadge("Datos bancarios detectados", "bg-color-17n");
      whatsappBody.innerHTML = `
        <div class="pdf-callout pdf-callout-danger my-0">
          <p class="fz-18 fw-700 color-1n mb-1">Tu mensaje incluye datos bancarios</p>
          <p class="fz-16 color-11n mb-2">
            Parece que escribiste un <strong>NIP, una contraseña o un número de tarjeta</strong>. El Guardián no guarda ni analiza claves, y nadie de confianza te las pedirá por mensaje.
          </p>
          <p class="fz-16 color-11n mb-3">
            Borra esos números y cuéntame solo lo que te pidieron.
          </p>
          <button type="button" id="sanitizeInputBtn" class="btn btn-round bg-color-1n px-3 py-1 fz-16 fw-600 text-white">
            Borrar los datos y analizar
          </button>
        </div>
      `;
      const sanitizeBtn = document.getElementById("sanitizeInputBtn");
      if (sanitizeBtn) {
        sanitizeBtn.addEventListener("click", () => {
          customScamInput.value = SCAM_PATTERNS[currentPatternKey].inputMessage;
          renderSimulatorState("success");
        });
      }
      return;
    }

    if (state === "partial") {
      setRiskBadge("Relato incompleto", "bg-color-23", "color-1n");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-in">
          <p class="fz-14 fw-700 color-1n mb-1">Mensaje recibido</p>
          <p class="fz-16 mb-0">«Me marcaron de un número desconocido diciendo que…»</p>
        </div>
        <div class="chat-bubble-bot">
          <p class="fz-18 fw-700 color-1n mb-1">Me falta información para darte un resultado</p>
          <p class="fz-16 color-11n mb-2">
            Ya sé que te llamaron de un número que no conoces. ¿También te pidieron dinero con prisa, que guardaras el secreto o algún código?
          </p>
          <p class="fz-16 color-11n mb-3">
            Mientras tanto, <strong>no transfieras dinero y pide la palabra clave «${keyword}»</strong>.
          </p>
          <div class="d-flex flex-wrap" style="gap: 8px;">
            <button type="button" id="completePartialBtn" class="btn btn-round bg-color-2n px-3 py-1 fz-16 fw-600 text-white">
              Completar el relato
            </button>
            <a href="tel:089" class="btn btn-round bg-color-1n px-3 py-1 fz-16 fw-600 text-white">
              Llamar al 089
            </a>
          </div>
        </div>
      `;
      const completeBtn = document.getElementById("completePartialBtn");
      if (completeBtn) {
        completeBtn.addEventListener("click", () => renderSimulatorState("success"));
      }
      return;
    }

    if (state === "nomatch") {
      setRiskBadge("Sin coincidencia", "bg-dfl-blue");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-in">
          <p class="fz-14 fw-700 color-1n mb-1">Mensaje recibido</p>
          <p class="fz-16 mb-0">«Hola, ¿ya llegaste? Avísame cuando estés en la casa.»</p>
        </div>
        <div class="chat-bubble-bot">
          <p class="fz-18 fw-700 color-1n mb-1">No coincide con ninguna modalidad del catálogo</p>
          <p class="fz-16 color-11n mb-2">
            No pide dinero, no pide secreto y no dice hablar en nombre de un banco, del gobierno o de un familiar. Prefiero decírtelo así que inventar un patrón que no está.
          </p>
          <p class="fz-16 color-11n mb-3">
            Eso no significa que sea seguro: no puedo saber quién lo escribió. Si no reconoces el número, <strong>pregunta quién es antes de responder nada más</strong>, o consúltalo con tu contacto de confianza.
          </p>
          <button type="button" id="backToResultBtn" class="btn btn-round bg-color-2n px-3 py-1 fz-16 fw-600 text-white">
            Volver al caso
          </button>
        </div>
      `;
      const backBtn = document.getElementById("backToResultBtn");
      if (backBtn) {
        backBtn.addEventListener("click", () => renderSimulatorState("success"));
      }
      return;
    }

    // Por defecto: state === "success"
    setRiskBadge(pattern.riskBadge, pattern.riskClass);

    const signalsHtml = pattern.signals
      .map((s) => `<li class="signal-pill${pattern.isControl ? " signal-pill--ok" : ""}">${s}</li>`)
      .join("");

    whatsappBody.innerHTML = `
      <div class="chat-bubble-in">
        <p class="fz-14 fw-700 color-1n mb-1">${pattern.title}</p>
        <p class="fz-16 mb-0">«${escapeHtml(pattern.inputMessage)}»</p>
      </div>
      <div class="chat-bubble-bot">
        <p class="fz-16 fw-700 color-1n mb-2">${pattern.isControl ? "Lo que revisé" : "Señales que encontré"}</p>
        <ul class="signal-list mb-2">${signalsHtml}</ul>
        <p class="fz-16 color-11n mb-2">
          <strong>${pattern.isControl ? "Por qué parece legítimo:" : "Por qué tener cuidado:"}</strong> ${pattern.explanation}
        </p>
        <p class="fz-16 color-15n-dark mb-3">
          <strong>Qué hacer ahora:</strong> ${pattern.channel}
        </p>
        <div class="d-flex flex-wrap align-items-center" style="gap: 8px;">
          <button type="button" id="callTrustedContactBtn" class="btn btn-round bg-color-2n px-3 py-2">
            <span class="text-white fz-16 fw-700 text-none">Llamar a mi contacto de confianza</span>
          </button>
          <button type="button" id="falsePositiveBtn" class="btn btn-round bg-white border px-3 py-2">
            <span class="color-1n fz-14 fw-600 text-none">Esto no es un fraude</span>
          </button>
        </div>
        <div id="trustedActionFeedback" class="mt-2 fz-16 color-1n" aria-live="polite"></div>
      </div>
    `;

    const callTrustedBtn = document.getElementById("callTrustedContactBtn");
    const falsePositiveBtn = document.getElementById("falsePositiveBtn");
    const feedbackEl = document.getElementById("trustedActionFeedback");

    if (callTrustedBtn && feedbackEl) {
      callTrustedBtn.addEventListener("click", () => {
        feedbackEl.innerHTML = `
          <div class="pdf-callout my-2 py-2">
            <strong>Llamando a tu contacto de confianza.</strong> Le compartimos un resumen de lo que recibiste. Cuando conteste, pídele la palabra clave: <strong>«${keyword}»</strong>.
          </div>
        `;
      });
    }

    if (falsePositiveBtn && feedbackEl) {
      falsePositiveBtn.addEventListener("click", () => {
        feedbackEl.innerHTML = `
          <div class="pdf-callout pdf-callout-amber my-2 py-2">
            <strong>Corrección registrada.</strong> Gracias. El Guardián nunca bloquea llamadas ni mensajes; tu reporte ayuda al Comité Kanan a reducir las falsas alarmas.
          </div>
        `;
      });
    }
  }

  // Selección de chips de escenario
  document.querySelectorAll(".pattern-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".pattern-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const key = chip.getAttribute("data-pattern");
      if (SCAM_PATTERNS[key]) {
        currentPatternKey = key;
        if (customScamInput) {
          customScamInput.value = SCAM_PATTERNS[key].inputMessage;
        }
        renderSimulatorState("success");
      }
    });
  });

  // Botones de estado de interfaz
  document.querySelectorAll("[data-ui-state]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetState = btn.getAttribute("data-ui-state");
      renderSimulatorState(targetState);
    });
  });

  // Analizar texto libre en el simulador
  const analyzeScamBtn = document.getElementById("analyzeScamBtn");
  const clearScamBtn = document.getElementById("clearScamBtn");

  if (analyzeScamBtn && customScamInput) {
    analyzeScamBtn.addEventListener("click", () => {
      const raw = customScamInput.value.trim();
      if (!raw) {
        renderSimulatorState("empty");
        return;
      }
      // Detectar si el usuario ingresó un NIP o 16 dígitos de tarjeta
      if (/\b\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\b|\bnip\s*[:=]?\s*\d{4}\b/i.test(raw)) {
        renderSimulatorState("error");
        return;
      }
      if (raw.length < 22) {
        renderSimulatorState("partial");
        return;
      }

      const lower = raw.toLowerCase();
      const detectedSignals = [];
      if (/(urgente|rápido|ahorita|minutos|inmediato|accidente|hospital|corte)/.test(lower)) {
        detectedSignals.push("Urgencia o presión de tiempo");
      }
      if (/(no le digas|secreto|nadie|no cuelgues|callado)/.test(lower)) {
        detectedSignals.push("Pide secreto o que no cuelgues");
      }
      if (/(dinero|deposita|transfiere|\$|pesos|cuenta|clabe|tarjeta|código|6 dígitos)/.test(lower)) {
        detectedSignals.push("Pide dinero, una cuenta o un código");
      }
      if (/(nieto|hijo|sobrino|familiar|banco|cfe|bienestar|imss|gobierno|policía|premio)/.test(lower)) {
        detectedSignals.push("Dice ser un familiar o una institución");
      }

      if (detectedSignals.length === 0) {
        renderSimulatorState("success", {
          title: "Tu mensaje",
          inputMessage: raw,
          riskBadge: "Verifica por otro medio",
          riskClass: "bg-color-15n-dark",
          signals: ["No encontré las frases típicas de una estafa"],
          explanation:
            "Aun así, el Guardián nunca dice que algo es seguro: la voz y el remitente se pueden imitar.",
          channel: "Confirma por otro medio con tu palabra clave familiar o consulta a tu Guardián Kanan.",
          isControl: true
        });
      } else {
        renderSimulatorState("success", {
          title: "Tu mensaje",
          inputMessage: raw,
          riskBadge: `Riesgo alto: ${detectedSignals.length} ${detectedSignals.length === 1 ? "señal" : "señales"}`,
          riskClass: "bg-color-17n",
          signals: detectedSignals,
          explanation:
            "Tu mensaje tiene la misma estructura que las estafas documentadas en Mérida: mezcla presión emocional con una petición de dinero o de códigos.",
          channel: "Cuelga o no contestes el mensaje. Toca el botón verde para llamar a tu contacto de confianza. Si te amenazan, marca al 911.",
          isControl: false
        });
      }
    });
  }

  if (clearScamBtn && customScamInput) {
    clearScamBtn.addEventListener("click", () => {
      customScamInput.value = "";
      renderSimulatorState("empty");
    });
  }

  if (familyKeywordInput) {
    familyKeywordInput.addEventListener("input", () => {
      if (currentUiState === "success" || currentUiState === "partial") {
        renderSimulatorState(currentUiState);
      }
    });
  }

  // === 2. MENÚ MÓVIL ===
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const primaryNavList = document.getElementById("primaryNavList");
  if (mobileMenuBtn && primaryNavList) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = primaryNavList.classList.toggle("mobile-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
    primaryNavList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNavList.classList.remove("mobile-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // === 3. QUÉ HACER ANTE UNA LLAMADA (MODAL) ===
  const protocoloModal = document.getElementById("protocoloModal");
  const openProtocolModalBtn = document.getElementById("openProtocolModalBtn");
  const closeProtocolModalBtn = document.getElementById("closeProtocolModalBtn");

  function closeProtocolModal() {
    if (!protocoloModal || !protocoloModal.classList.contains("open")) return;
    protocoloModal.classList.remove("open");
    if (openProtocolModalBtn) openProtocolModalBtn.focus();
  }

  if (openProtocolModalBtn && protocoloModal) {
    openProtocolModalBtn.addEventListener("click", () => {
      protocoloModal.classList.add("open");
      if (closeProtocolModalBtn) closeProtocolModalBtn.focus();
    });
  }
  if (closeProtocolModalBtn) closeProtocolModalBtn.addEventListener("click", closeProtocolModal);
  if (protocoloModal) {
    protocoloModal.addEventListener("click", (e) => {
      if (e.target === protocoloModal) closeProtocolModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProtocolModal();
  });

  // === 4. PANEL DE ACCESIBILIDAD ===
  const floatA11yBtn = document.getElementById("floatA11yBtn");
  const a11yPanel = document.getElementById("a11yPanel");
  const toggleContrastBtn = document.getElementById("toggleContrastBtn");
  const toggleUnderlineBtn = document.getElementById("toggleUnderlineBtn");

  if (floatA11yBtn && a11yPanel) {
    floatA11yBtn.addEventListener("click", () => {
      const open = a11yPanel.classList.toggle("open");
      floatA11yBtn.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll("[data-a11y-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const size = btn.getAttribute("data-a11y-font");
      document.documentElement.classList.remove("a11y-large-text", "a11y-xlarge-text");
      if (size === "large") document.documentElement.classList.add("a11y-large-text");
      if (size === "xlarge") document.documentElement.classList.add("a11y-xlarge-text");
    });
  });

  if (toggleContrastBtn) {
    toggleContrastBtn.addEventListener("click", () => {
      const on = document.documentElement.classList.toggle("a11y-high-contrast");
      toggleContrastBtn.setAttribute("aria-pressed", String(on));
    });
  }

  if (toggleUnderlineBtn) {
    toggleUnderlineBtn.addEventListener("click", () => {
      const on = document.documentElement.classList.toggle("a11y-underline-links");
      toggleUnderlineBtn.setAttribute("aria-pressed", String(on));
    });
  }

  // Estado inicial desde la URL (?state=loading|empty|partial|error|nomatch|success)
  const params = new URLSearchParams(window.location.search);
  const initialState = params.get("state");
  const validStates = ["loading", "empty", "partial", "error", "nomatch", "success"];
  if (initialState && validStates.includes(initialState)) {
    renderSimulatorState(initialState);
  } else {
    renderSimulatorState("success");
  }
})();
