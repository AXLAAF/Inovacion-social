(function () {
  "use strict";

  const API_URL = "api/analizar.php";
  const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
  const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
  const API_TIMEOUT_MS = 45 * 1000;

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
  let lastAnalysis = SCAM_PATTERNS.nieto_ia;
  let activeRequest = null;
  let stopThinking = null;

  // Mensajes mientras piensa: cada paso trae su animación de thinking-orbs
  const THINKING_STEPS = [
    { orb: "listening", text: "Leyendo tu mensaje…" },
    { orb: "searching", text: "Buscando señales de urgencia, secreto y dinero…" },
    { orb: "connecting", text: "Comparando con casos reales de Yucatán…" },
    { orb: "composing", text: "Preparando qué hacer y a quién llamar…" }
  ];
  const THINKING_STEP_MS = 1800;
  const ORB_SIZE = 64;
  const ORB_INK = [0, 44, 114]; // azul marino del portal

  const whatsappBody = document.getElementById("whatsappInteractiveBody");
  const simRiskBadge = document.getElementById("simRiskBadge");
  const customScamInput = document.getElementById("customScamInput");
  const captureInput = document.getElementById("captureInput");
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

  // Dibuja un cuadro del motor de thinking-orbs con tinta azul sobre fondo claro
  function paintOrb(ctx, frame) {
    ctx.clearRect(0, 0, ORB_SIZE, ORB_SIZE);
    frame.lines.forEach((l) => {
      ctx.strokeStyle = orbInk(l.white, l.a);
      ctx.lineWidth = l.w;
      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();
    });
    frame.dots.forEach((d) => {
      ctx.fillStyle = orbInk(d.white, d.a);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function orbInk(white, alpha) {
    // El motor está afinado para tinta gris sobre blanco; se oscurece para el fondo verde claro
    const w = Math.min(1, Math.max(0, white)) * 0.4;
    const [r, g, b] = ORB_INK.map((c) => Math.round(c + (255 - c) * w));
    const a = alpha == null ? 1 : Math.min(1, alpha * 1.5);
    return `rgba(${r},${g},${b},${a})`;
  }

  // Corre el orbe y rota los mensajes; devuelve la función que lo detiene
  function startThinking(canvas, stepEl, steps) {
    const engine = window.ThinkingOrbsEngine;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ctx = canvas && engine ? canvas.getContext("2d") : null;
    if (ctx) {
      canvas.width = ORB_SIZE * dpr;
      canvas.height = ORB_SIZE * dpr;
      ctx.scale(dpr, dpr);
    }
    let stepIndex = 0;
    let rafId = 0;
    let swapId = 0;
    const startedAt = performance.now();

    function drawAt(tSec) {
      if (!ctx) return;
      const preset = engine.resolvePreset(steps[stepIndex].orb, ORB_SIZE);
      paintOrb(ctx, engine.MODE_FRAMES[preset.mode](ORB_SIZE, tSec * preset.speed, preset.opts));
    }

    function tick(now) {
      if (!document.hidden) drawAt((now - startedAt) / 1000);
      rafId = requestAnimationFrame(tick);
    }

    function nextStep() {
      // Después de la primera vuelta repite todo menos "Leyendo"
      stepIndex = stepIndex + 1 < steps.length ? stepIndex + 1 : 1;
      stepEl.classList.add("is-swapping");
      setTimeout(() => {
        stepEl.textContent = steps[stepIndex].text;
        stepEl.classList.remove("is-swapping");
        if (reduceMotion) drawAt(0.6);
      }, 200);
    }

    stepEl.textContent = steps[0].text;
    if (reduceMotion) drawAt(0.6);
    else rafId = requestAnimationFrame(tick);
    swapId = setInterval(nextStep, THINKING_STEP_MS);

    function stop() {
      cancelAnimationFrame(rafId);
      clearInterval(swapId);
    }
    // Deja de rotar mensajes y muestra el cierre; el orbe sigue hasta que se desvanece
    stop.settle = function settle(text) {
      clearInterval(swapId);
      stepEl.classList.remove("is-swapping");
      stepEl.textContent = text;
    };
    return stop;
  }

  const SETTLE_MS = 450;
  const FADE_MS = 300;
  const ENTER_MS = 1300;
  let enterTimer = 0;

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  // Cierre del "pensando": mensaje final, la burbuja se desvanece y luego aparece el resultado
  function finishThinking(doneText, showResult) {
    const thinkingEl = whatsappBody.querySelector(".thinking");
    if (!thinkingEl || prefersReducedMotion()) {
      showResult();
      return;
    }
    if (stopThinking && stopThinking.settle && doneText) {
      stopThinking.settle(doneText);
      thinkingEl.querySelector(".thinking__title").textContent = "El Guardián terminó de revisar";
    }
    // Ya no hay nada que cancelar
    thinkingEl.classList.add("is-settled");
    setTimeout(() => {
      if (!document.body.contains(thinkingEl)) return;
      thinkingEl.classList.add("is-done");
      setTimeout(() => {
        // Si mientras tanto se pidió otro análisis, no se pisa la pantalla
        if (!document.body.contains(thinkingEl)) return;
        showResult();
        playEntrance();
      }, FADE_MS);
    }, doneText ? SETTLE_MS : 0);
  }

  // Entrada escalonada del resultado; la clase se quita para no repetirla al re-renderizar
  function playEntrance() {
    clearTimeout(enterTimer);
    whatsappBody.classList.remove("is-entering");
    simRiskBadge.classList.remove("is-entering");
    void whatsappBody.offsetWidth;
    whatsappBody.classList.add("is-entering");
    simRiskBadge.classList.add("is-entering");
    enterTimer = setTimeout(() => {
      whatsappBody.classList.remove("is-entering");
      simRiskBadge.classList.remove("is-entering");
    }, ENTER_MS);
  }

  function renderSimulatorState(state, customAnalysis) {
    if (stopThinking) {
      stopThinking();
      stopThinking = null;
    }
    if (state !== "loading") abortActiveRequest();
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
        <div class="chat-bubble-bot thinking">
          <div class="thinking__row">
            <canvas class="thinking__orb" aria-hidden="true"></canvas>
            <div>
              <p class="thinking__title fz-18 fw-700 color-1n mb-1">El Guardián está pensando</p>
              <p class="thinking__step fz-16 color-11n mb-0" aria-hidden="true"></p>
              <span class="visually-hidden">Analizando tu mensaje. Toma unos segundos.</span>
            </div>
          </div>
          <button type="button" id="cancelAnalysisBtn" class="btn btn-round bg-color-5n px-3 py-1 fz-16 fw-600 color-1n mt-3">
            Cancelar
          </button>
        </div>
      `;
      const hasImage = Boolean(captureInput && captureInput.files && captureInput.files.length);
      const steps = hasImage
        ? [{ orb: "listening", text: "Leyendo tu captura de pantalla…" }].concat(THINKING_STEPS.slice(1))
        : THINKING_STEPS;
      stopThinking = startThinking(
        whatsappBody.querySelector(".thinking__orb"),
        whatsappBody.querySelector(".thinking__step"),
        steps
      );
      const cancelBtn = document.getElementById("cancelAnalysisBtn");
      if (cancelBtn) {
        cancelBtn.addEventListener("click", cancelAnalysis);
      }
      return;
    }

    if (state === "image-error") {
      setRiskBadge("Revisa la imagen", "bg-color-23", "color-1n");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-bot">
          <p class="fz-16 color-11n mb-0">La imagen debe ser JPEG, PNG o WebP y pesar menos de 8 MB.</p>
        </div>
      `;
      return;
    }

    if (state === "service-error") {
      setRiskBadge("Sin resultado", "bg-dfl-blue");
      const message = customAnalysis.status === 400
        ? "No pude leer el mensaje o la imagen. Revisa que el texto no esté vacío y que la imagen sea JPEG, PNG o WebP."
        : "El servicio de análisis no respondió. Intenta de nuevo en unos minutos.";
      whatsappBody.innerHTML = `
        <div class="chat-bubble-bot">
          <p class="fz-16 color-11n mb-2">${message}</p>
          <p class="fz-16 color-11n mb-3">Mientras tanto: si te piden dinero con prisa o en secreto, cuelga y verifica por otro medio.</p>
          <button type="button" id="retryAnalysisBtn" class="btn btn-round bg-color-2n px-3 py-1 fz-16 fw-600 text-white">Intentar de nuevo</button>
        </div>
      `;
      document.getElementById("retryAnalysisBtn").addEventListener("click", function retryAnalysis() {
        analyzeWithApi(customAnalysis.request);
      });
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
    lastAnalysis = pattern;
    setRiskBadge(pattern.riskBadge, pattern.riskClass, pattern.riskFg || "text-white");

    const signalsHtml = pattern.signals
      .map((s) => `<li class="signal-pill${pattern.isControl ? " signal-pill--ok" : ""}">${s}</li>`)
      .join("");

    whatsappBody.innerHTML = `
      <div class="chat-bubble-in">
        <p class="fz-14 fw-700 color-1n mb-1">${pattern.title}</p>
        <p class="fz-16 mb-0">«${escapeHtml(pattern.inputMessage)}»</p>
      </div>
      <div class="chat-bubble-bot">
        ${pattern.isCatalogFallback ? '<p class="fz-14 color-11n mb-2">Sin conexión con el servicio de análisis: este es el resultado de ejemplo del catálogo.</p>' : ""}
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
        ${pattern.isApiResult ? '<p class="fz-14 color-11n mt-2 mb-0">Análisis automático. Puede equivocarse: ante la duda, verifica por otro medio.</p>' : ""}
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
        if (captureInput) captureInput.value = "";
        abortActiveRequest();
        analyzeWithApi({ raw: SCAM_PATTERNS[key].inputMessage, file: null, catalogKey: key });
      }
    });
  });

  // Botones de estado de interfaz
  document.querySelectorAll("[data-ui-state]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetState = btn.getAttribute("data-ui-state");
      abortActiveRequest();
      renderSimulatorState(targetState);
    });
  });

  // Conserva los datos enviados para cancelar y reintentar sin cambios.
  function abortActiveRequest() {
    if (!activeRequest) return;
    const request = activeRequest;
    activeRequest = null;
    clearTimeout(request.timeoutId);
    request.controller.abort();
  }

  function cancelAnalysis() {
    const previousAnalysis = activeRequest ? activeRequest.previousAnalysis : null;
    abortActiveRequest();
    renderSimulatorState("success", previousAnalysis);
  }

  function mapApiAnalysis(data, request) {
    const types = {
      phishing_logistico: "paquetería falsa",
      banco: "suplantación de banco",
      extorsion: "extorsión",
      empleo: "empleo falso",
      otro: "otro engaño",
      no_es_estafa: "sin trampa"
    };
    const channels = {
      extorsion: "Cuelga y no deposites. Si te amenazan o te dicen que tienen a un familiar, marca al 911. Después llama tú a tu familiar al número que ya tenías.",
      banco: "No des datos ni códigos. Llama a tu banco al número impreso en tu tarjeta. Si ya hubo cargos que no reconoces, acude a la CONDUSEF.",
      phishing_logistico: "No abras el enlace ni pagues. Si esperas un paquete, revisa el envío en la página oficial de la paquetería.",
      empleo: "No pagues por un trabajo ni mandes tus documentos. Un empleo real no te cobra por contratarte.",
      no_es_estafa: "No encontré una trampa, pero el Guardián nunca dice que algo es seguro. Si te piden dinero o datos, verifica por otro medio."
    };
    const signalLabels = {
      urgencia: "Te apura",
      pide_dinero: "Pide dinero o datos de pago",
      enlace_enganoso: "Trae un enlace engañoso"
    };
    const type = Object.prototype.hasOwnProperty.call(types, data.tipo) ? data.tipo : "otro";
    const isHigh = data.estado === "estafa";
    const isDoubtful = data.estado === "dudoso";
    const indicators = data.indicadores && typeof data.indicadores === "object" ? data.indicadores : {};
    const signals = Object.entries(indicators)
      .filter(function dominantSignal(entry) {
        return typeof entry[1] === "number" && Number.isFinite(entry[1]) && entry[1] >= 0.5;
      })
      .sort(function highestFirst(a, b) { return b[1] - a[1]; })
      .map(function signalLabel(entry) {
        const key = entry[0];
        const label = Object.prototype.hasOwnProperty.call(signalLabels, key)
          ? signalLabels[key]
          : key.replace(/_/g, " ");
        return escapeHtml(label.charAt(0).toUpperCase() + label.slice(1));
      });
    if (!signals.length) {
      signals.push(isHigh || isDoubtful
        ? "No hay una sola señal dominante; revisa el mensaje completo"
        : "No encontré señales fuertes de estafa");
    }
    const senderData = [];
    if (Array.isArray(data.numeros_reservados)) senderData.push(...data.numeros_reservados);
    if (Array.isArray(data.nombres)) senderData.push(...data.nombres);
    let explanation = escapeHtml(data.motivo || "");
    if (senderData.length) {
      explanation += " Datos del remitente que aparecen: " + senderData.map(escapeHtml).join(", ");
    }
    return {
      title: request.raw ? "Tu mensaje" : "Tu captura de pantalla",
      inputMessage: request.raw || "Captura de pantalla: " + request.file.name,
      riskBadge: isHigh ? `Riesgo alto: ${types[type]}` : isDoubtful ? "Dudoso: verifica por otro medio" : "Sin señales claras",
      riskClass: isHigh ? "bg-color-17n" : isDoubtful ? "bg-color-23" : "bg-color-15n-dark",
      riskFg: isDoubtful ? "color-1n" : "text-white",
      isControl: !isHigh && !isDoubtful,
      signals: signals,
      explanation: explanation,
      channel: channels[type] || "No respondas ni pagues. Verifica por otro medio y consulta a tu contacto de confianza.",
      isApiResult: true
    };
  }

  async function analyzeWithApi(savedRequest) {
    if (activeRequest) return;
    const request = savedRequest || {
      raw: customScamInput ? customScamInput.value.trim() : "",
      file: captureInput && captureInput.files[0] ? captureInput.files[0] : null
    };
    const raw = request.raw;
    const file = request.file;
    if (!raw && !file) {
      renderSimulatorState("empty");
      return;
    }
    // Evita enviar un NIP o 16 dígitos de tarjeta.
    if (/\b\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\b|\bnip\s*[:=]?\s*\d{4}\b/i.test(raw)) {
      renderSimulatorState("error");
      return;
    }
    if (file && (!ALLOWED_IMAGE_TYPES.includes(file.type) || file.size > MAX_IMAGE_BYTES)) {
      renderSimulatorState("image-error");
      return;
    }
    if (!file && raw.length < 22) {
      renderSimulatorState("partial");
      return;
    }

    const pending = {
      controller: new AbortController(),
      previousAnalysis: lastAnalysis,
      timeoutId: null
    };
    activeRequest = pending;
    renderSimulatorState("loading");
    pending.timeoutId = setTimeout(function analysisTimeout() {
      pending.controller.abort();
    }, API_TIMEOUT_MS);
    let status = 0;
    let allowCatalogFallback = true;
    try {
      const formData = new FormData();
      if (raw) formData.append("texto", raw);
      if (file) formData.append("imagen", file);
      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
        signal: pending.controller.signal
      });
      status = response.status;
      allowCatalogFallback = status >= 500 && status <= 599;
      if (!response.ok) throw new Error("El servicio no devolvió un resultado");
      const data = await response.json();
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("La respuesta no es un análisis válido");
      }
      if (activeRequest !== pending) return;
      const analysis = mapApiAnalysis(data, request);
      clearTimeout(pending.timeoutId);
      activeRequest = null;
      finishThinking("Listo, ya tengo tu resultado.", () => renderSimulatorState("success", analysis));
    } catch (error) {
      // Una petición cancelada o sustituida no cambia la pantalla.
      if (activeRequest !== pending) return;
      clearTimeout(pending.timeoutId);
      activeRequest = null;
      if (request.catalogKey && allowCatalogFallback) {
        finishThinking("", () => renderSimulatorState("success", {
          ...SCAM_PATTERNS[request.catalogKey],
          isCatalogFallback: true
        }));
      } else {
        finishThinking("", () => renderSimulatorState("service-error", { status: status, request: request }));
      }
    } finally {
      clearTimeout(pending.timeoutId);
      if (activeRequest === pending) activeRequest = null;
    }
  }

  const analyzeScamBtn = document.getElementById("analyzeScamBtn");
  const clearScamBtn = document.getElementById("clearScamBtn");

  if (analyzeScamBtn && customScamInput) {
    analyzeScamBtn.addEventListener("click", function analyzeInput() {
      analyzeWithApi();
    });
  }

  if (clearScamBtn) {
    clearScamBtn.addEventListener("click", function clearAnalysis() {
      if (customScamInput) customScamInput.value = "";
      if (captureInput) captureInput.value = "";
      abortActiveRequest();
      renderSimulatorState("empty");
    });
  }

  if (familyKeywordInput) {
    familyKeywordInput.addEventListener("input", function updateFamilyKeyword() {
      if (currentUiState === "success" || currentUiState === "partial") {
        renderSimulatorState(currentUiState, lastAnalysis);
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
