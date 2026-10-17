# Ideas de Propuesta

Propuestas concretas para el Tercer Laboratorio de Innovación Social de Mérida. Cada una incluye el problema con su dato duro, el ángulo de IA, el argumento ante el jurado y qué se puede demostrar en doce horas.

> [!info] Tesis común
> No propongas un servicio nuevo. Propón un instrumento de medición que el municipio no tiene. Mérida ya tiene cientos de servicios; tiene muy pocos buenos medidores.

---

## 1. Baches que siguen reparados

### El problema

El municipio reporta **512,150 baches reparados** y **50,427 reportes ciudadanos**, operados por 22 cuadrillas. La métrica oficial cuenta lo que se reparó, no lo que **sigue reparado treinta días después**.

Esa es la falla de diseño. Una cuadrilla que repara un bache que vuelve a abrirse en tres semanas sigue sumando a su número. La cifra es cierta y está mal.

### El ángulo de IA

Foto geolocalizada y con hora antes y después de cada reparación, más un modelo que verifica si el trabajo se mantuvo. La IA no predice: **compara**. El resultado es una tasa de permanencia por cuadrilla y por colonia.

La IA entra por el lado del reconocimiento visual, que es donde rinde sin infraestructura.

### Por qué puede ganar

Un jurado que administra el municipio entiende el problema en la primera frase, porque lo ha vivido. La propuesta **no compite** con su trabajo: le da una métrica que lo hace verificable sin contradecir ningún número oficial.

Ese matiz importa. En innovación pública, una herramienta que corrige a la institución se percibe como amenaza; una que la hace auditable se percibe como apoyo.

### Demo en doce horas

Carga de fotos reales, mapa por colonia y tablero con dos números lado a lado: baches reparados contra baches que duraron. Se demuestra en dos minutos.

### El dato que hay que tener

El número oficial de baches reparados y el de reportes ciudadanos. Están publicados por el municipio en agosto de 2026. El resto del experimento se construye con fotos que el equipo recolecta durante la semana previa.

---

## 2. Agua: el aviso antes del corte

### El problema

El 8 de septiembre de 2026 una falla eléctrica dejó sin agua a **más de 90 colonias y fraccionamientos**. La JAPAY ya publica en PDF las áreas de influencia de cada planta potabilizadora, y el 11 de octubre la JAPAY emitió una alerta por baja presión.

El crédito estatal para la crisis hídrica es de **1,500 millones de pesos**. El dinero está. Lo que falta es anticiparse.

### El ángulo de IA

Predicción de baja presión por colonia a partir del estado de las plantas y el historial de fallas, con un mensaje proactivo por WhatsApp **antes** de que la población salga a buscar agua.

### Por qué funciona

El municipio no decide si hay agua: eso depende de la lluvia y la planta. El municipio decide **cuándo avisar**. Eso es un presupuesto de comunicación y una política de advertencia, no una obra hidráulica.

Es barato, es rápido de pilotear y es políticamente visible: el vecino recibe un mensaje antes de sufrir, en vez de enterarse por el grupo de WhatsApp del barrio.

### Demo en doce horas

Simular la falla de una planta y mostrar a qué colonias les caería el aviso y a qué hora. Los datos de áreas de influencia están en PDF público de la JAPAY.

### Riesgo

La predicción depende de datos operativos que no son públicos. El equipo debe declarar que el prototipo usa **estado de planta simulado** y no presentarlo como predicción operacional. La honestidad aquí es parte del argumento.

---

## 3. Mapa térmico de inequidad barrial

### El problema

Mérida alcanzó 43 grados en 2024 y se han registrado muertes por golpe de calor. El **norte de la ciudad es tres grados más caliente** que el resto, por efecto del concreto y la falta de arbolado.

### El ángulo de IA

Cruzar temperatura superficial con datos de arbolado y uso de suelo para responder una pregunta de asignación: **dónde rinde más una cuadra de árboles por metro cuadrado invertido**.

### Por qué es visual

Es el único de los cuatro que se demuestra con un mapa de color en pantalla, sin explicación. Un jurado lo entiende de inmediato.

### El ángulo correcto

No es «plantemos más árboles». Es «dónde plantamos si el presupuesto es limitado». Eso es un problema de asignación de recursos, y ahí la IA aporta de verdad: no predice el clima, optimiza bajo restricción.

### Riesgo

El arbolado urbano en Mérida es un tema sensible: hay colectivos vecinales organizados y una historia de conflictos por la distribución de árboles. Una propuesta que parezca decidir dónde **no** plantar va a chocar políticamente. Hay que plantearlo como herramienta de estudio, no como decisión.

---

## 4. Asistente de Decide Mérida

### El problema

El portal de Decide Mérida publica las reglas del proceso, el presupuesto municipal y las **propuestas ganadoras por distrito con sus votos**. Todo es oficial y descargable.

Redactar una propuesta en el formato correcto, con la evidencia que el proceso exige, es una barrera alta para quien tiene la idea pero no el_training.

### El ángulo de IA

Un asistente que recibe una idea en lenguaje natural y devuelve: el distrito al que pertenece, los precedentes de ese distrito, y cómo estructurar la propuesta.

### Cuándo elegirla

Si el equipo **no es fuerte técnicamente**, esta es la opción segura. Se construye sin código o con muy poco, y el riesgo es que parezca demasiado fácil y no destaque frente a propuestas más ambiciosas.

### El riesgo inverso

Demasiado predecible. Tres equipos pueden llegar a la misma idea leyendo los mismos PDFs públicos. Conviene añadir un ángulo propio antes de decidir.

---

## 5. La planta de residuos: el punto único de falla

### El problema

El Cabildo inició la **revocación de la concesión de la planta de residuos** que procesa **2,500 toneladas**. Si se queda sin operador, toda la ciudad pierde su punto de recolección.

### El ángulo de IA

Simulación de escenarios de ruteo y capacidad, para responder la pregunta que la revocación vuelve urgente: qué pasa con la recolección si la planta cambia de operador o seReduce su capacidad, y qué rutas sesfnen.

### Por qué no la encabezaría

Es un problema serio y con datos duros, pero es **políticamente cargado**: cualquier propuesta toca un litigio abierto en el Cabildo. En una hackathon de doce horas con un jurado de gobierno, entrar ahí es alto riesgo sin retorno claro.

La menciono como alternativa de último término, no como recomendación.

---

## Tabla comparativa

| | Viabilidad 12h | Impacto visual | Riesgo político | Dados públicos |
| --- | --- | --- | --- | --- |
| **1. Baches que duran** | Alta | Alto (mapa) | Bajo | Alto |
| **2. Alerta de agua** | Media | Medio | Bajo | Medio |
| **3. Mapa térmico** | Media | Muy alto | Medio | Medio |
| **4. Asistente Decide** | Muy alta | Bajo | Muy bajo | Muy alto |
| **5. Planta de residuos** | Baja | Medio | **Alto** | Medio |

**Recomendación: la 1.** Es la única donde el hallazgo no es la IA sino el defecto de medición, y eso no se puede copiar en doce horas. La 3 es la segunda opción si el equipo tiene perfil de datos y le gusta lo visual.

---

## Cómo dividir al equipo

Con hasta diez personas, **nunca más de tres trabajando en lo mismo**:

| Rol | Responsabilidad | Habilidad crítica |
| --- | --- | --- |
| **Servicio** | Decide qué se propone y cómo se cuenta al jurado | Claridad y criterio de qué omitir |
| **Construcción** | Monta el prototipo y la demo | Programar rápido con ayuda de IA |
| **Datos** | Consigue datos reales y valida que aguante el escrutinio | Rigor y escepticismo |

Las demás personas son apoyo de esos tres. Diez personas pensando producen menos que tres personas decidiendo.

## Estructura del pitch

1. **El problema en una frase** que cualquier vecino reconozca.
2. **El defecto** en cómo se mide o se maneja hoy.
3. **Qué hace la IA** que antes no se podía hacer.
4. **Demo en vivo**, dos minutos máximo.
5. **Qué pasa si el modelo se equivoca.** Siempre preguntan.
6. **Qué decisión municipal necesitan** para que arranque.

La pregunta 5 no es opcional. Un jurado de gobierno la va a hacer, y responderla con honestidad vale más que esquivarla.

## Notas relacionadas

* [[00 - Convocatoria|Convocatoria]]
* [[01 - Cronología y Preparación|Cronología y Preparación]]
* [[02 - Problemas de Mérida|Problemas de Mérida]]
* [[03 - Estrategia de Propuesta|Estrategia de Propuesta]]
* [[Índice]]