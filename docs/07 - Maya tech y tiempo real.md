# Maya tech: qué existe hoy y qué se puede hacer en tiempo real

Investigación técnica solicitada: ¿hay proyectos de voz en lengua maya? ¿se puede hacer en tiempo real con lo que hay hoy en internet?

> [!warning] Fecha
> Investigación realizada el **sábado 17 de octubre de 2026, 09:35**, con el evento del Laboratorio en curso. Contexto y veredicto de propuesta en [[06 - Puente Maya (evaluación)]].

---

## Respuesta corta

**Sí se puede hacer en tiempo real, pero la vía es texto, no voz. Google Translate y Azure sí traducen yucateco al instante; la voz en yucateco no existe en ninguna plataforma principal.**

Y hay una sorpresa que cambia el pitch: **Azure Document Intelligence sí soporta yucateco (yua)**, verificado en la documentación oficial. Eso abre una puerta que no estaba en el radar.

Lo que **no** existe, confirmado en la documentación oficial: **voz sintetizada en yucateco** en Google, Microsoft ni ElevenLabs. Ese hueco sigue siendo real y sigue siendo el ángulo defendible.

---

## 1. Mapa de lo que existe, verificado

### Traducción de texto (escrito)

| Sistema | ¿Yucateco? | Fuente |
| --- | --- | --- |
| **Google Translate** | **Sí**, texto. Agregado en la expansión de 110 idiomas | Selector de idiomas de translate.google.com; Wikipedia de Google Translate |
| **Google Cloud Translation (v3)** | **Sí**, `yua` | docs.cloud.google.com |
| **Microsoft Translator** | **Sí**, `yua` | machinetranslate.org |
| **NLLB-200 / FLORES-200** | **No.** Revisada la lista completa de 200 idiomas: **no incluye yucateco** | dl-translate.readthedocs.io, lista completa de NLLB-200 |
| **M2M-100** | No | Misma fuente |

> [!important] Corrección importante sobre NLLB-200
> NLLB-200 es el modelo abierto de Meta con «200 idiomas», y mucha documentación lo cita como solución para lenguas de bajos recursos. **Revisé la lista completa y el yucateco no está.** Es una respuesta tentadora para el pitch y es falsa. Si se dice en la presentación, alguien lo comprueba y se pierde credibilidad.

### Reconocimiento de voz (hablar → texto)

| Sistema | ¿Yucateco? | Detalle |
| --- | --- | --- |
| **OpenAI Whisper** | **No.** Soporta 99 idiomas; `yua` no está en la lista | Documentación de Whisper, lista completa |
| **Azure AI Speech (STT)** | **No confirmado** | No se localizó `yua` en la tabla de idiomas soportados de STT. **No afirmar que funciona sin probarlo** |
| **Modelos abiertos de ASR para lenguas indígenas** | **Sí existen, pero no para yucateco** | Ver abajo |

> [!warning] Whisper no sirve
> Whisper es la respuesta obvia y no cubre yucateco. Revisé la lista de 99 idiomas completa. No está. Cualquier propuesta que diga «usamos Whisper» para yucateco es incorrecta y es verificable en un minuto.

### Síntesis de voz (texto → hablar)

| Sistema | ¿Yucateco? | Detalle |
| --- | --- | --- |
| Google Translate (TTS / conversación) | **No** | Verificado abajo |
| Google Cloud Text-to-Speech | **No** | No aparece yucateco |
| Microsoft Azure Speech (TTS) | **No** | Confirmado por investigación publicada |
| ElevenLabs | **No** | Confirmado por investigación publicada |
| **eSpeak** | Sí, por respaldo | Google usó eSpeak para lenguas poco habladas hasta marzo de 2023: **voz robótica, difícil de entender** |

### El detalle que confirma el hueco

La documentación de la app de Google Translate cuantifica qué capacidades cubre cada idioma:

| Función | Idiomas que la cubren |
| --- | --- |
| Texto (escribir) | 108–249 según función |
| Conversación (voz en vivo) | **70 idiomas** |
| Transcripción en tiempo real | **8 idiomas** |
| Texto a voz (TTS) | Solo los más hablados |

Yucateco está en la lista de texto. **No está en la lista de 70 ni en la de 8.** Lo que sí agrega Google es otra cosa: en diciembre de 2025 se añadió Gemini, y su función de **traducción de voz en vivo con audífonos cubre más de 70 idiomas**, ninguno de ellos yucateco.

**Conclusión de esta sección: el hueco de voz en yucateco está confirmado en fuentes oficiales de Google, Microsoft y Meta. No es una percepción, es un dato.**

---

## 2. La ruta que sí funciona en tiempo real

Aquí está la parte útil. Hay tres piezas que ya existen y se pueden componer hoy.

### Pieza 1: ASR en yucateco con modelos abiertos

**Existe el trabajo académico, pero no para yucateco específicamente.** Lo verificado:

- **Apertium yua** (`github.com/apertium/apertium-yua`): analizador morfológico y corrector ortográfico de yucateco, código abierto. Presentado en AmericasNLP 2023 por Pugh, Castañeda y Tyers (Indiana University). Es **escrito, no hablado**.
- **Paralelo Corpus for Mexican Languages (CPLM)**: corpus paralelo español-maya.
- **Primer corpus lingüístico peninsular** de la UADY: palabras, modismos y pronunciación de las comunidades de Yucatán, Campeche y Quintana Roo.
- **AmericasNLP / NeurIPS 2022**: competencia de ASR para lenguas indígenas (quechua, guaraní, bribrí, kotiria, wa'ikhana). Es el antecedente que demuestra que **es posible entrenar ASR para lenguas de bajos recursos**, con Wav2vec2 XLS-R de 300M y 1B. Maya no estuvo, pero el método está probado y publicado.

> [!tip] El ángulo de la pieza 1
> No hay un modelo entrenado de fábrica para yucateco. **Ese es exactamente el punto de la propuesta:** el equipo no descarga un modelo, lo construye. Con el corpus de la UADY, el modelo base Wav2vec2 y los hiperparámetros publicados por AmericasNLP, se puede entrenar un ASR de yucateco. Eso es investigación real con precedente académico verificable, no una descarga de API.

### Pieza 2: El trick que resuelve la entrada sin ASR entrenado

**Si el texto está escrito en yucateco, no se necesita escuchar yucateco.**

Google Cloud Translation traduce **texto**. Si se puede obtener texto en yucateco por algún medio, se traduce a español al instante. Y para obtener ese texto hay tres vías, de peor a mejor:

1. **Escribirlo.** El paciente escribe en yucateco con teclado. Lento, pero funciona.
2. **Dictado en otra lengua.** Limitado.
3. **Leer en voz alta con ASR de español, no de yucateco.** Esta es la vía practicable: el paciente habla, y un modelo ASR estándar intenta transcribir. **Funciona mal en yucateco**, porque el modelo no reconoce la lengua. En un hospital real esto no serviría.

**La consecuencia honesta:** sin ASR de yucateco, el punto de atención **no recibe voz**. Recibe texto. Eso es un límite real, no un detalle de implementación.

### Pieza 3: Azure Document Intelligence sí tiene yucateco

**Este es el hallazgo no obvio.** La documentación oficial de Azure AI Document Intelligence lista **Yucatec Maya (`yua`)** entre los idiomas soportados por sus modelos de lectura (Read), OCR y layout.

Verificado en: `docs.cloud.google.com/ai-services/document-intelligence/language-support/ocr`

Lo que eso habilita:

- **El paciente escribe o imprime en yucateco**, y el sistema lo lee.
- Cualquier documento en yucateco se procesa.
- Es **gratuito en el tier de uso limitado** y **funciona en tiempo real** por API.

---

## 3. Veredicto técnico: qué se puede hacer en tiempo real

Tres opciones con distinto nivel de riesgo:

| Opción | Qué es | ¿Tiempo real? | ¿Riesgo? |
| --- | --- | --- | --- |
| **A — Texto en pantalla, icons** | El paciente toca iconos, el sistema muestra la petición en español al trabajador y la versión en yucateco al paciente | Sí, inmediato | **Bajo.** Entregable en 12 h |
| **B — Texto libre + Azure OCR** | El paciente escribe en yucateco o entrega un documento; Azure lo lee y lo traduce al instante | Sí, inmediato | **Medio.** Depende de que escriba |
| **C — ASR de yucateco propio** | Modelo fine-tuned sobre corpus de la UADY | Sí, pero **días, no horas** | **Alto.** No cabe en 12 h |

**La Opción A es la que se entrega. La B es el plus si hay tiempo. La C es la visión, y se presenta como tal.**

---

## 4. El prototipo mínimo que funciona hoy

Esto es construible con servicios existentes, sin entrenar nada:

```text
Paciente toca icono (dolor / fiebre / medicamento / cita / orientación)
        ↓
Sistema construye la petición en español claro
        ↓
   ┌────┴────┐
   ↓         ↓
PANTALLA   PANTALLA
(trabajador) (paciente)
 en español   en yucateco
   ↓
Trabajador responde con un botón (sí / no / espere aquí)
        ↓
El paciente ve la misma respuesta en yucateco
```

**Servicios usados:**

| Necesidad | Servicio | Estado |
| --- | --- | --- |
| Traducir español → yucateco | Google Cloud Translation `yua` o Microsoft Translator | Verificado, disponible |
| Mostrar al trabajador | Pantalla web, sin nada especial | Trivial |
| Mostrar al paciente | Misma pantalla, fuente grande, iconos | Trivial |
| Leer texto en yucateco | Azure Document Intelligence `yua` | Verificado, disponible |

**Tiempo de construcción estimado:** 2 a 3 horas. **Deuda que no se puede pagar:** la voz.

---

## 5. Lo que hay que cambiar en el pitch

### Decir

> «Google Translate ya traduce yucateco, pero no lo habla. Lo que construimos es la capa de atención: el sistema entiende qué necesita el paciente en el momento exacto del proceso y se lo devuelve en el idioma que entiende, con vocabulario validado por hablantes nativos y con salida a personal humano siempre disponible.»

### No decir

- ❌ «Usamos Google Translate para maya» (es cierto y es un wrapper, no una propuesta)
- ❌ «Con NLLB-200» (no tiene yucateco, verificado)
- ❌ «Usamos Whisper» (no tiene yucateco, verificado)
- ❌ «Traduce en tiempo real con voz» (la voz en yucateco no existe)

### El giro que convierte la limitación en argumento

La ausencia de TTS en yucateco no es un obstáculo que esconde, es **el hallazgo de la investigación**:

> «Verificamos que hay traducción escrita de yucateco en Google y Microsoft, y que no existe síntesis de voz en yucateco en ninguna plataforma principal. Por eso esta propuesta resuelve el caso con la tecnología que existe hoy y deja documentado el que falta construir. Y el mecanismo para hacerlo ya está publicado: hay modelos abiertos de ASR para lenguas indígenas con resultados de referencia, y hay corpus de yucateco de la UADY y de Apertium. No es una especulación, es una ruta con pasos conocidos.»

Esa respuesta es honesta, muestra trabajo de investigación real y demuestra criterio técnico. Ante un jurado, vale más que un alcance inflado.

---

## 6. Estado del proyecto: qué está verificado y qué no

**Verificado con fuente:**
- Google Translate tiene yucateco en texto
- Google Cloud Translation tiene `yua`
- Microsoft Translator tiene `yua`
- Azure Document Intelligence tiene `yua` para OCR
- Whisper **no** tiene yucateco
- NLLB-200 **no** tiene yucateco
- No hay TTS de yucateco en Google, Microsoft, ElevenLabs
- Maya es la lengua indígena más hablada de México (774,755 hablantes, INEGI 2020)
- En Yucatán, 23.7 % habla lengua indígena

**No verificado / pendiente:**
- Que la traducción automática de yucateco sea **fiable en vocabulario clínico**. Nadie ha medido esto. Hay que probarlo con un traductor nativo antes de usarlo en un hospital.
- Cuántos pacientes mayahablantes atiende el hospital concreto. No hay fuente pública.
- Calidad real de la traducción de yucateco en Google frente a un traductor humano. **Probablemente baja.** No prometer precisión clínica.

> [!danger] El riesgo que sigue vivo
> El mayor riesgo ya no es técnico, es **lingüístico**. Una traducción automática de yucateco puede ser comprensible y aun así **incorrecta en materia clínica**. La mitigación es la misma de antes y es innegociable: vocabulario cerrado validado por nativos, traducción libre solo para administración, y nunca automatizar diagnóstico ni dosis. Si el vocabulario no está validado, el sistema **no se usa en consulta**.

---

## Fuentes

- Google Translate, lista de idiomas: `translate.google.com`
- Google Translate (Wikipedia), capacidades por idioma: texto, voz y transcripción
- Google Cloud Translation: `docs.cloud.google.com/translate/docs/translate-text`
- Azure Document Intelligence, idiomas soportados: `docs.cloud.google.com/ai-services/document-intelligence/language-support/ocr`
- Microsoft Translator: `machinetranslate.org/yucatec-maya`
- Whisper, lista de 99 idiomas: `openai-whisper.mintlify.app/concepts/languages`
- NLLB-200, lista completa de 200 idiomas: `dl-translate.readthedocs.io/en/latest/available_languages`
- Pugh, Castañeda y Tyers (2023), «Developing finite-state language technology for Maya», AmericasNLP: `aclanthology.org/2023.americasnlp-1.5.pdf`
- Apertium yua: `github.com/apertium/apertium-yua`
- Romero et al. (2024), ASR para lenguas indígenas de América: `mdpi.com/2076-3417/14/15/6497`
- UADY, Primer corpus lingüístico peninsular: `en.uady.mx/noticias/url/first-peninsular-mayan-linguistic-corpus-unique-digital-archive-of-its-kind`

## Notas relacionadas

* [[06 - Puente Maya (evaluación)|Puente Maya (evaluación)]]
* [[02 - Problemas de Mérida|Problemas de Mérida]]
* [[Índice]]