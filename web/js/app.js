(function () {
  "use strict";

  const I18N = window.KANAN_I18N;
  const params = new URLSearchParams(window.location.search);
  const BLOCK = 'title, h1, h2, h3, p, li, dt, dd, label, th, td, figcaption, button, span.visually-hidden';
  const pageTranslations = new Map(I18N.page);
  let lang = initialLanguage();

  function norm(text) {
    return text.replace(/\s+/g, " ").trim();
  }

  function skip(el) {
    return el.closest("#whatsappInteractiveBody, .navbar-brand, [data-i18n-skip]");
  }

  // Conserva el HTML antes de dibujar o traducir cualquier texto.
  const leaves = Array.from(document.querySelectorAll(BLOCK)).filter(function isLeaf(el) {
    return !skip(el) && norm(el.textContent) &&
      !Array.from(el.querySelectorAll(BLOCK)).some(function hasText(child) {
        return norm(child.textContent);
      });
  });
  const links = Array.from(document.querySelectorAll("a")).filter(function isSeparateLink(el) {
    return !skip(el) && !el.closest(BLOCK) && norm(el.textContent);
  });
  const pageOriginals = leaves.concat(links).map(function saveBlock(el) {
    return { el: el, html: el.innerHTML };
  });
  const attrOriginals = [];
  document.querySelectorAll("[placeholder], [aria-label], [title]").forEach(function saveAttributes(el) {
    if (el.closest("#whatsappInteractiveBody")) return;
    const owner = pageOriginals.find(function containsElement(block) {
      return block.el.contains(el);
    });
    const path = [];
    if (owner) {
      let child = el;
      while (child !== owner.el) {
        path.unshift(Array.from(child.parentElement.children).indexOf(child));
        child = child.parentElement;
      }
    }
    ["placeholder", "aria-label", "title"].forEach(function saveAttribute(name) {
      if (el.hasAttribute(name)) {
        attrOriginals.push({ el: el, owner: owner, path: path, name: name, value: el.getAttribute(name) });
      }
    });
  });

  function initialLanguage() {
    const fromUrl = params.get("lang");
    if (fromUrl === "es" || fromUrl === "yua") return fromUrl;
    try {
      const saved = localStorage.getItem("kanan-lang");
      if (saved === "es" || saved === "yua") return saved;
    } catch (error) {
      // El selector funciona aunque el almacenamiento esté bloqueado.
    }
    return "es";
  }

  function t(key, vars = {}) {
    return I18N.ui[lang][key].replace(/\{(keyword|type)\}/g, function substitute(match, name) {
      return Object.prototype.hasOwnProperty.call(vars, name) ? vars[name] : match;
    });
  }

  function translatePage() {
    pageOriginals.forEach(function translateBlock(block) {
      const html = lang === "yua" && pageTranslations.has(norm(block.html))
        ? pageTranslations.get(norm(block.html)) : block.html;
      if (block.el.innerHTML !== html) block.el.innerHTML = html;
    });
    attrOriginals.forEach(function translateAttribute(attr) {
      // Los descendientes pueden haberse reemplazado al traducir el bloque.
      const el = attr.owner ? attr.path.reduce(function findChild(parent, index) {
        return parent && parent.children[index];
      }, attr.owner.el) : attr.el;
      if (!el) return;
      const value = lang === "yua" && Object.prototype.hasOwnProperty.call(I18N.attrs, attr.value)
        ? I18N.attrs[attr.value] : attr.value;
      el.setAttribute(attr.name, value);
    });
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(function markLanguage(btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });
  }

  function changeLanguage(nextLang) {
    if (nextLang !== "es" && nextLang !== "yua") return;
    lang = nextLang;
    try {
      localStorage.setItem("kanan-lang", lang);
    } catch (error) {
      // No hace falta almacenamiento para cambiar el idioma.
    }
    translatePage();
    if (currentUiState === "loading") {
      setRiskBadge(t("badge.loading"), "bg-dfl-blue");
      const thinking = whatsappBody.querySelector(".thinking");
      if (thinking) {
        thinking.querySelector(".thinking__title").textContent = t(thinking.classList.contains("is-settled")
          ? "thinking.doneTitle" : "thinking.title");
        thinking.querySelector(".visually-hidden").textContent = t("thinking.sr");
        thinking.querySelector("#cancelAnalysisBtn").textContent = t("btn.cancel");
      }
      if (stopThinking) stopThinking.refresh();
    } else {
      renderSimulatorState(lastRender.state, lastRender.source, lastRender.feedback);
    }
  }

  // Solo traduce motivos que coincidan por completo con las frases conocidas.
  function translateMotivo(motivo) {
    const dictionary = I18N.motivo;
    const text = norm(String(motivo));
    const prefix = dictionary.prefixes.find(function matchesPrefix(pair) {
      return text.startsWith(pair[0]);
    });
    if (!prefix) return null;
    let rest = text.slice(prefix[0].length);
    const output = [prefix[1]];
    if (rest && !rest.startsWith(" ")) return null;
    rest = rest.slice(1);
    if (rest && !rest.startsWith(dictionary.casesLabel[0])) {
      const partial = rest.startsWith(dictionary.partialLabel[0] + " ");
      if (partial) rest = rest.slice(dictionary.partialLabel[0].length + 1);
      const signals = [];
      while (true) {
        const signal = dictionary.signals.find(function matchesSignal(pair) {
          return rest.toLowerCase().startsWith(pair[0].toLowerCase());
        });
        if (!signal) return null;
        signals.push(signal[1]);
        rest = rest.slice(signal[0].length);
        if (rest.startsWith(".")) {
          rest = rest.slice(1);
          break;
        }
        if (rest.startsWith(", ")) rest = rest.slice(2);
        else if (rest.startsWith(dictionary.and[0])) rest = rest.slice(dictionary.and[0].length);
        else return null;
      }
      const last = signals.pop();
      let list = signals.length ? signals.join(", ") + dictionary.and[1] + last : last;
      list = (partial ? list.charAt(0).toLowerCase() : list.charAt(0).toUpperCase()) + list.slice(1);
      output.push((partial ? dictionary.partialLabel[1] + " " : "") + list + ".");
      if (rest && !rest.startsWith(" ")) return null;
      rest = rest.slice(1);
    }
    if (rest) {
      const label = dictionary.casesLabel[0] + " ";
      if (!rest.startsWith(label) || !rest.endsWith(".")) return null;
      const cases = rest.slice(label.length, -1).split("; ");
      if (!cases.every(function knownCase(name) {
        return Object.prototype.hasOwnProperty.call(dictionary.cases, name);
      })) return null;
      output.push(dictionary.casesLabel[1] + " " + cases.map(function translateCase(name) {
        return dictionary.cases[name];
      }).join("; ") + ".");
    }
    return output.join(" ");
  }

  translatePage();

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
  let lastAnalysis = { kind: "catalog", key: "nieto_ia" };
  let lastRender = { state: "success", source: lastAnalysis };
  let activeRequest = null;
  let stopThinking = null;

  // Mensajes mientras piensa: cada paso trae su animación de thinking-orbs
  const THINKING_STEPS = [
    { orb: "listening", key: "thinking.step1" },
    { orb: "searching", key: "thinking.step2" },
    { orb: "connecting", key: "thinking.step3" },
    { orb: "composing", key: "thinking.step4" }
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
    let stepTimer = 0;
    let settled = false;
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
      stepTimer = setTimeout(() => {
        stepEl.textContent = t(steps[stepIndex].key);
        stepEl.classList.remove("is-swapping");
        if (reduceMotion) drawAt(0.6);
      }, 200);
    }

    stepEl.textContent = t(steps[0].key);
    if (reduceMotion) drawAt(0.6);
    else rafId = requestAnimationFrame(tick);
    swapId = setInterval(nextStep, THINKING_STEP_MS);

    function stop() {
      cancelAnimationFrame(rafId);
      clearInterval(swapId);
      clearTimeout(stepTimer);
    }
    stop.refresh = function refresh() {
      stepEl.textContent = t(settled ? "thinking.done" : steps[stepIndex].key);
    };
    // Deja de rotar mensajes y muestra el cierre; el orbe sigue hasta que se desvanece
    stop.settle = function settle(text) {
      clearInterval(swapId);
      clearTimeout(stepTimer);
      settled = true;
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
      thinkingEl.querySelector(".thinking__title").textContent = t("thinking.doneTitle");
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

  function renderSimulatorState(state, customAnalysis, feedback = "") {
    if (stopThinking) {
      stopThinking();
      stopThinking = null;
    }
    if (state !== "loading") abortActiveRequest();
    currentUiState = state;
    const source = state === "success"
      ? customAnalysis || { kind: "catalog", key: currentPatternKey }
      : customAnalysis;
    lastRender = { state: state, source: source, feedback: feedback };
    const keyword = escapeHtml((familyKeywordInput && familyKeywordInput.value.trim()) || "Xux-Marquesita");
    let pattern;
    if (state === "success") {
      if (source.kind === "api") {
        pattern = mapApiAnalysis(source.data, source.request);
      } else {
        pattern = {
          ...SCAM_PATTERNS[source.key],
          ...(lang === "yua" ? I18N.patterns.yua[source.key] : {}),
          inputMessage: SCAM_PATTERNS[source.key].inputMessage,
          isCatalogFallback: Boolean(source.isCatalogFallback)
        };
      }
    }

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
      setRiskBadge(t("badge.loading"), "bg-dfl-blue");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-bot thinking">
          <div class="thinking__row">
            <canvas class="thinking__orb" aria-hidden="true"></canvas>
            <div>
              <p class="thinking__title fz-18 fw-700 color-1n mb-1">${t("thinking.title")}</p>
              <p class="thinking__step fz-16 color-11n mb-0" aria-hidden="true"></p>
              <span class="visually-hidden">${t("thinking.sr")}</span>
            </div>
          </div>
          <button type="button" id="cancelAnalysisBtn" class="btn btn-round bg-color-5n px-3 py-1 fz-16 fw-600 color-1n mt-3">
            ${t("btn.cancel")}
          </button>
        </div>
      `;
      const hasImage = activeRequest ? Boolean(activeRequest.request.file)
        : Boolean(captureInput && captureInput.files && captureInput.files.length);
      const steps = hasImage
        ? [{ orb: "listening", key: "thinking.step1Image" }].concat(THINKING_STEPS.slice(1))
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
      setRiskBadge(t("imageError.badge"), "bg-color-23", "color-1n");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-bot">
          <p class="fz-16 color-11n mb-0">${t("imageError.text")}</p>
        </div>
      `;
      return;
    }

    if (state === "service-error") {
      setRiskBadge(t("serviceError.badge"), "bg-dfl-blue");
      const message = customAnalysis.status === 400
        ? t("serviceError.400")
        : t("serviceError.other");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-bot">
          <p class="fz-16 color-11n mb-2">${message}</p>
          <p class="fz-16 color-11n mb-3">${t("serviceError.meanwhile")}</p>
          <button type="button" id="retryAnalysisBtn" class="btn btn-round bg-color-2n px-3 py-1 fz-16 fw-600 text-white">${t("serviceError.retry")}</button>
        </div>
      `;
      document.getElementById("retryAnalysisBtn").addEventListener("click", function retryAnalysis() {
        analyzeWithApi(customAnalysis.request);
      });
      return;
    }

    if (state === "empty") {
      setRiskBadge(t("empty.badge"), "bg-dfl-blue");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-bot">
          <p class="fz-18 fw-700 color-1n mb-1">${t("empty.hello")}</p>
          <p class="fz-16 color-11n mb-2">
            ${t("empty.before")}
          </p>
          <p class="fz-16 color-11n mb-3">
            ${t("empty.ask")}
          </p>
          <button type="button" id="loadSampleBtn" class="btn btn-round bg-color-2n px-3 py-1 fz-16 fw-600 text-white">
            ${t("empty.sample")}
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
      setRiskBadge(t("error.badge"), "bg-color-17n");
      whatsappBody.innerHTML = `
        <div class="pdf-callout pdf-callout-danger my-0">
          <p class="fz-18 fw-700 color-1n mb-1">${t("error.title")}</p>
          <p class="fz-16 color-11n mb-2">
            ${t("error.body")}
          </p>
          <p class="fz-16 color-11n mb-3">
            ${t("error.ask")}
          </p>
          <button type="button" id="sanitizeInputBtn" class="btn btn-round bg-color-1n px-3 py-1 fz-16 fw-600 text-white">
            ${t("error.btn")}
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
      setRiskBadge(t("partial.badge"), "bg-color-23", "color-1n");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-in">
          <p class="fz-14 fw-700 color-1n mb-1">${t("partial.received")}</p>
          <p class="fz-16 mb-0">${t("partial.sample")}</p>
        </div>
        <div class="chat-bubble-bot">
          <p class="fz-18 fw-700 color-1n mb-1">${t("partial.title")}</p>
          <p class="fz-16 color-11n mb-2">
            ${t("partial.body")}
          </p>
          <p class="fz-16 color-11n mb-3">
            ${t("partial.meanwhile", { keyword: keyword })}
          </p>
          <div class="d-flex flex-wrap" style="gap: 8px;">
            <button type="button" id="completePartialBtn" class="btn btn-round bg-color-2n px-3 py-1 fz-16 fw-600 text-white">
              ${t("partial.complete")}
            </button>
            <a href="tel:089" class="btn btn-round bg-color-1n px-3 py-1 fz-16 fw-600 text-white">
              ${t("partial.call089")}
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
      setRiskBadge(t("nomatch.badge"), "bg-dfl-blue");
      whatsappBody.innerHTML = `
        <div class="chat-bubble-in">
          <p class="fz-14 fw-700 color-1n mb-1">${t("partial.received")}</p>
          <p class="fz-16 mb-0">${t("nomatch.sample")}</p>
        </div>
        <div class="chat-bubble-bot">
          <p class="fz-18 fw-700 color-1n mb-1">${t("nomatch.title")}</p>
          <p class="fz-16 color-11n mb-2">
            ${t("nomatch.body1")}
          </p>
          <p class="fz-16 color-11n mb-3">
            ${t("nomatch.body2")}
          </p>
          <button type="button" id="backToResultBtn" class="btn btn-round bg-color-2n px-3 py-1 fz-16 fw-600 text-white">
            ${t("nomatch.back")}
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
    lastAnalysis = source;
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
        ${pattern.isCatalogFallback ? `<p class="fz-14 color-11n mb-2">${t("success.fallback")}</p>` : ""}
        <p class="fz-16 fw-700 color-1n mb-2">${pattern.isControl ? t("success.whatIChecked") : t("success.signalsFound")}</p>
        <ul class="signal-list mb-2">${signalsHtml}</ul>
        <p class="fz-16 color-11n mb-2">
          <strong>${pattern.isControl ? t("success.whyLegit") : t("success.whyCareful")}</strong> ${pattern.explanation}
        </p>
        <p class="fz-16 color-15n-dark mb-3">
          <strong>${t("success.whatNow")}</strong> ${pattern.channel}
        </p>
        <div class="d-flex flex-wrap align-items-center" style="gap: 8px;">
          <button type="button" id="callTrustedContactBtn" class="btn btn-round bg-color-2n px-3 py-2">
            <span class="text-white fz-16 fw-700 text-none">${t("success.callTrusted")}</span>
          </button>
          <button type="button" id="falsePositiveBtn" class="btn btn-round bg-white border px-3 py-2">
            <span class="color-1n fz-14 fw-600 text-none">${t("success.notFraud")}</span>
          </button>
        </div>
        <div id="trustedActionFeedback" class="mt-2 fz-16 color-1n" aria-live="polite"></div>
        ${pattern.isApiResult ? `<p class="fz-14 color-11n mt-2 mb-0">${t("success.autoNote")}</p>` : ""}
      </div>
    `;

    const callTrustedBtn = document.getElementById("callTrustedContactBtn");
    const falsePositiveBtn = document.getElementById("falsePositiveBtn");
    const feedbackEl = document.getElementById("trustedActionFeedback");

    if (callTrustedBtn && feedbackEl) {
      callTrustedBtn.addEventListener("click", () => {
        renderFeedback("feedback.calling");
      });
    }

    if (falsePositiveBtn && feedbackEl) {
      falsePositiveBtn.addEventListener("click", () => {
        renderFeedback("feedback.corrected");
      });
    }
    if (feedback) renderFeedback(feedback);
  }

  function renderFeedback(key) {
    const feedbackEl = document.getElementById("trustedActionFeedback");
    if (!feedbackEl) return;
    lastRender.feedback = key;
    const keyword = escapeHtml((familyKeywordInput && familyKeywordInput.value.trim()) || "Xux-Marquesita");
    feedbackEl.innerHTML = `
      <div class="pdf-callout${key === "feedback.corrected" ? " pdf-callout-amber" : ""} my-2 py-2">
        ${t(key, { keyword: keyword })}
      </div>
    `;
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
    const type = Object.prototype.hasOwnProperty.call(I18N.ui.es, "api.type." + data.tipo)
      ? data.tipo : "otro";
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
        const label = Object.prototype.hasOwnProperty.call(I18N.ui.es, "api.signal." + key)
          ? t("api.signal." + key)
          : key.replace(/_/g, " ");
        return escapeHtml(label.charAt(0).toUpperCase() + label.slice(1));
      });
    if (!signals.length) {
      signals.push(isHigh || isDoubtful
        ? t("api.noDominant")
        : t("api.noStrong"));
    }
    const senderData = [];
    if (Array.isArray(data.numeros_reservados)) senderData.push(...data.numeros_reservados);
    if (Array.isArray(data.nombres)) senderData.push(...data.nombres);
    const motivo = data.motivo || "";
    const translatedMotivo = lang === "yua" ? translateMotivo(motivo) : null;
    let explanation = escapeHtml(translatedMotivo === null ? motivo : translatedMotivo);
    if (lang === "yua" && translatedMotivo === null) {
      explanation += " " + t("success.motivoSpanishNote");
    }
    if (senderData.length) {
      explanation += " " + t("api.sender") + senderData.map(escapeHtml).join(", ");
    }
    return {
      title: request.raw ? t("api.titleText") : t("api.titleImage"),
      inputMessage: request.raw || t("api.imagePrefix") + request.file.name,
      riskBadge: isHigh ? t("api.badgeHigh", { type: t("api.type." + type) }) : isDoubtful ? t("api.badgeDoubt") : t("api.badgeLow"),
      riskClass: isHigh ? "bg-color-17n" : isDoubtful ? "bg-color-23" : "bg-color-15n-dark",
      riskFg: isDoubtful ? "color-1n" : "text-white",
      isControl: !isHigh && !isDoubtful,
      signals: signals,
      explanation: explanation,
      channel: t("api.channel." + type),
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
      request: request,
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
      const analysis = { kind: "api", data: data, request: request };
      clearTimeout(pending.timeoutId);
      activeRequest = null;
      finishThinking(t("thinking.done"), () => renderSimulatorState("success", analysis));
    } catch (error) {
      // Una petición cancelada o sustituida no cambia la pantalla.
      if (activeRequest !== pending) return;
      clearTimeout(pending.timeoutId);
      activeRequest = null;
      if (request.catalogKey && allowCatalogFallback) {
        finishThinking("", () => renderSimulatorState("success", {
          kind: "catalog",
          key: request.catalogKey,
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
        renderSimulatorState(currentUiState, lastRender.source, lastRender.feedback);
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
    primaryNavList.addEventListener("click", function closeMobileMenu(event) {
      if (!event.target.closest("a")) return;
      primaryNavList.classList.remove("mobile-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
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

  document.querySelectorAll("[data-lang]").forEach(function bindLanguage(btn) {
    btn.addEventListener("click", function selectLanguage() {
      changeLanguage(btn.getAttribute("data-lang"));
    });
  });
  // Estado inicial desde la URL (?state=loading|empty|partial|error|nomatch|success)
  const initialState = params.get("state");
  const validStates = ["loading", "empty", "partial", "error", "nomatch", "success"];
  if (initialState && validStates.includes(initialState)) {
    renderSimulatorState(initialState);
  } else {
    renderSimulatorState("success");
  }
})();
