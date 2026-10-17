# Kanan IA — Propuesta final

Documento de síntesis de la propuesta presentada en el Tercer Laboratorio de Innovación Social de Mérida, 17 de octubre de 2026. Es la nota que resume las demás: si solo se lee una, es esta.

> [!info] Qué es este documento
> Reúne lo esencial de las tres líneas de trabajo: la propuesta original, la integración con el asistente diseñado, los talleres escolares y el marco de uso ético. El detalle largo está en las notas enlazadas al final, y el entregable en PDF en `Kanan IA propuesta final.pdf` (no incluido en el repositorio).

---

## 1. El problema

**Yucatán tiene menos víctimas de delito que el promedio nacional y es quinto lugar del país en fraude.**

No es un municipio inseguro. Es un municipio donde el delito dominante es el engaño, y ese engaño está dirigido a personas mayores.

| Dato | Cifra | Fuente |
| --- | --- | --- |
| Víctimas de delito por 100 mil habitantes | 18,634 en Yucatán, frente a 23,473 nacional | INEGI, ENVIPE 2026 |
| **Fraudes por 100 mil habitantes** | **9,894 · quinto lugar nacional** | ENVIPE 2026 |
| **Fraudes que no se denuncia** | **Más del 98 %** | SSP Yucatán |
| Expedientes de CONDUSEF que son de Mérida | 82.1 % del estado | CONDUSEF, 1er semestre 2026 |
| Reclamaciones de CONDUSEF por posible fraude | 28.8 % | CONDUSEF |
| Crecimiento del delito de fraude | **+143 % en un año** | SESNSP |
| Pérdida promedio por víctima | $8,200 MXN (cifra nacional) | INEGI, ENVIPE 2024 |
| **Audio para clonar una voz con IA** | **Unos 3 segundos** | CONDUSEF |

**El giro que rompe la defensa tradicional:** hasta hace poco el consejo era desconfiar de voces desconocidas. Con IA generativa ese consejo dejó de funcionar. **Tres segundos de un audio bastan para clonar la voz de un nieto**, y la llamada se hace desde el número del nieto, con su nombre y su forma de hablar.

La primera táctica se acabó. **La voz ya no es evidencia. Solo el patrón lo es.**

---

## 2. La respuesta

**Kanan IA** es un programa municipal de doce meses y $300,000 MXN que entrena a **300 personas mayores** de Mérida, y que deja funcionando el **Guardián**, un agente de IA disponible en app móvil y página web, abierto a toda la ciudad, más un número de WhatsApp atendido por personas del municipio.

Lo encabezan el **DIF y la Policía Municipal**, pero **cada institución hace lo que le corresponde**:
- **DIF:** acceso a las personas mayores, talleres y absorción del programa.
- **Policía Municipal:** cobertura territorial y la red de Vecinos Vigilantes.
- **Fiscalía General del Estado:** **la única que investiga**, por su Unidad de Delitos Informáticos y Cibernéticos.
- **CONDUSEF:** recuperación del dinero y recuperación de dinero.

**No crea ninguna estructura nueva, y no le pide a nadie una facultad que no tiene.** El detalle está en [[15 - Mapa de dependencias institucionales]].

### Los cuatro componentes

| Componente | Qué hace |
| --- | --- |
| **1 · Simulador Kanan** | En talleres, sobre tablets, las personas mayores enfrentan casos reales de Mérida: secuestro virtual, falso empleado del banco, «nieto» con voz clonada, WhatsApp hackeado y falso cobro de la CFE. La IA explica las señales y qué debió hacerse. Cuatro sesiones y un refuerzo |
| **2 · Guardián, agente de IA** | Un **agente entrenado con el catálogo de 8 modalidades y con casos reales de Yucatán**, disponible en **app móvil y página web**. La persona manda una **captura de pantalla**, copia el texto o reenvía el mensaje, y el agente devuelve nivel de riesgo, señales, acción y canal oficial. Nunca llama: solo responde |
| **3 · Guardianes Kanan** | Jóvenes de servicio social que acompañan a 10 personas mayores cada uno. Cada familia acuerda una **palabra clave** y recibe una tarjeta con el protocolo de tres pasos |
| **4 · Alertas por colonia** | La red de Vecinos Vigilantes reporta modalidades activas. «Esta semana hay llamadas de falso CFE en tu zona». Se publican agregadas por zona, nunca por domicilio |

---

## 3. Cómo funciona el Guardián

El Guardián es un **agente de inteligencia artificial entrenado con fuentes y casos de estafa reales**, no un traductor. La persona no escribe: **manda una captura de pantalla, copia el texto, o reenvía el mensaje.**

### Los canales

El Guardián vive en la **app móvil** y en la **página web**. WhatsApp existe, pero **no como canal del agente**.

| Canal | Para quién es |
| --- | --- |
| **App móvil** | La persona mayor que sí tiene celular y no sabe usarlo bien |
| **Página web** | Quien tiene computadora, o celular viejo, o no quiere instalar nada |
| **WhatsApp** | Un número municipal **atendido por personas**, no por el agente |

**Por qué el agente no vive en WhatsApp:** Meta lo prohíbe en sus términos desde el enero de 2026. Un detector de estafas es exactamente lo que la cláusula prohíbe, y meterlo expondría el número municipal a restricción o baneo sin garantía de apelación.

**Qué sí hay en WhatsApp:** un número del DIF y la Policía Municipal donde una **persona real** responde, se reportan casos y llegan las alertas por colonia.

> La decisión sale más fuerte: el servicio no depende de una plataforma privada. Si Meta cambia una regla, el Guardián sigue funcionando.

### Los tres caminos de entrada

Funcionan igual en cualquiera de los tres canales:

| Camino | Qué hace la persona |
| --- | --- |
| **Captura de pantalla** | Abre el chat, captura y se la manda al Guardián |
| **Copiar y pegar** | Copia el texto del mensaje y lo manda |
| **Reenviar** | Reenvía el mensaje directo al chat |

**Los tres terminan en lo mismo: el agente recibe el contenido y lo analiza.**

### El recorrido

```
1. LLEGA LA ESTAFA       mensaje, captura o llamada sospechosa
        ↓
2. LA PERSONA MANDA      una captura, copia el texto o reenvía
                         no escribe. no llena un formulario
        ↓
3. EL AGENTE LEE         la IA extrae el texto de la imagen,
                         o recibe el texto
        ↓
4. EL AGENTE CLASIFICA   contra el catálogo de 8 modalidades,
                         entrenado con casos reales
        ↓
5. EL AGENTE REDACTA     nivel de riesgo, señales, acción y canal
        ↓
6. LLEGA A LA PANTALLA    texto grande, sin jerga, con los números
```

### Por qué puede leer una captura

Los modelos actuales son **multimodales de forma nativa**: procesan imagen y texto en la misma red, sin OCR intermedio. Eso le da al Guardián tres cosas que un texto copiado no da:

- **El nombre y la foto del remitente.** La captura muestra de quién es el número.
- **La hora del mensaje.** La captura muestra la marca de tiempo.
- **El formato.** Un mensaje con audio, con foto o con muchos signos de exclamación es otra señal.

La capacidad técnica está verificada y es económica: multimodal por debajo de un dólar por millón de tokens.

### Qué hace el agente y qué no hace

| El agente sí | El agente no |
| --- | --- |
| Clasifica contra las ocho modalidades | **No dice si el número es real o falso** |
| Extrae el texto de una captura | No verifica bases de datos de números reportados |
| Lee quién envió el mensaje en la captura | **No sabe si la persona de la foto es quien dice ser** |
| Extrae las señales que aparecen | No llama a nadie. Solo responde |
| Explica por qué es peligroso | No pide datos bancarios ni diagnostica |

> [!important] Ver más no es saber más
> Una captura da más información que un texto, **pero no da certeza.** El Guardián ve quién escribió y cuándo. Lo que no puede hacer es confirmar que quien aparece sea quien dice ser.
>
> Por eso **nunca emite «es seguro»** y siempre termina con «verifica por otro canal».

### Con qué está entrenado

| Fuente | Qué le aporta |
| --- | --- |
| **Catálogo de 8 modalidades** | La estructura de cada trampa y sus señales |
| **Casos reales de Yucatán** | Tizimín: promotora que pide tarjeta y NIP. Mérida: crédito a nombre del pensionado |
| **Modus operandi nacional** | Chihuahua: falsas llamadas del IMSS, cobro del 10 % por adelantado |
| **Comunicados de CONDUSEF** | Las señales que la institución ha identificado como recurrentes |
| **Señales de descarte** | Cuándo **no** es una estafa, para evitar el falso positivo |

**El agente no inventa patrones.** Si el relato no coincide con ninguna modalidad, lo dice.

### Por qué la captura es menos trabajo

La persona **no describe: muestra.** Un toque, se ve todo lo que había en pantalla, y no requiere saber escribir. Ese es el diseño de inclusión.

### Los cuatro componentes de un engaño

**Urgencia**, **secreto**, **dinero**, y **autoridad o vínculo emocional**. Todo patrón de la documentación coincide con alguna combinación de los cuatro.

### Sin restricción de ventana

La regla de las 24 horas pertenece a WhatsApp. **Como el Guardián vive en la app y en la web, no tiene ese límite:** puede analizar cuando sea, sin plantillas y sin ventana de tiempo.

---

## 4. La difusión: instalar un número

**La propagación no es publicidad. Es instalar un número.**

Un joven por aula que deja el contacto guardado en su familia. Y cuando su tía recibe la llamada, lo primero que hace es mandar WhatsApp.

### Los talleres escolares, por nivel

| Nivel | Qué aprende | Qué se lleva |
| --- | --- | --- |
| **Primaria · 6 a 12** | Que nadie le pide su tarjeta, su NIP ni su contraseña | Una tarjeta para un familiar mayor |
| **Secundaria · 12 a 15** | Los cuatro componentes del engaño y a explicarlo | La palabra clave familiar |
| **Preparatoria · 15 a 18** | A ser guardián y a saber cuándo escalar: 911, 089, CONDUSEF | Rol de guardián y tres números |

La primaria siembra la advertencia, la secundaria enseña a reconocer el patrón, la preparatoria forma los guardianes que sostienen el programa.

**El detalle que lo hace posible:** el maestro no da una clase, **entrega una tarjeta y un número**. Sesenta segundos dentro de la hora de clase. El costo es coordinación, no tecnología.

### Los talleres también son educación comunitaria

El programa entrena a 300 personas con un simulador. Pero **el problema no lo tienen solo esas 300**, y el 98 % de los frauds ni siquiera se denuncia.

El mismo taller, sin la parte de simulación, se da en escuelas, centros de salud, UMF y comisarías, **sin costo**.

**El presupuesto compra profundidad; los talleres compran alcance.**

---

## 5. Uso ético y moral de la IA

Una IA que identifica mentiras puede usarse para **defender** a la gente o para **controlarla**. La diferencia no está en el modelo.

### Los cinco límites que no se cruzan

| No | Por qué |
| --- | --- |
| **No bloquea** | Bloquear le quita la decisión a la persona |
| **No denuncia** | Es un acto legal, y le corresponde a quien sufrió el daño |
| **No señala** | Marcar negocios o personas es difamación |
| **No pide datos** | El momento en que entregas una credencial es cuando la herramienta deja de protegerte |
| **No clona voces reales** | Existe software comercial que no pide consentimiento |
| **No guarda las capturas** | Una captura puede contener fotos y datos de terceros. Se procesa y se descarta |
| **No pone el agente en WhatsApp** | Meta lo prohíbe desde enero de 2026. El número municipal no se arriesga |

> [!danger] La línea que resume los cinco
> **Si una función le quita una decisión a una persona, no entra.**

### La tesis que gobierna todo

> **La persona que usa Kanan IA tiene que salir con más elementos para decidir, no con menos.** Señales a la vista, razonamiento explicado, canal oficial al alcance, y la certeza de que puede llamar a un humano.
>
> **Si en algún momento el sistema le quita una decisión, deja de servir.**

### La formación ética va dentro del taller

| Nivel | Lo técnico | Lo ético |
| --- | --- | --- |
| Primaria | La regla de los tres No | Que aplica **también** a las personas que uno quiere |
| Secundaria | Los cuatro componentes | Que la estafa es **ingeniería**, no ignorancia |
| Preparatoria | El protocolo y cuándo escalar | Los límites del guardián: no accede a cuentas, no denuncia, no señala |

**El mensaje que se repite: no es «desconfía», es «verifica».** Así se evita el daño más grave, que es la hipersospecha: que la persona deje de contestar llamadas legítimas.

### La corrección que hay que sostener

El asistente **no es anónimo por definición**: recibe números y mensajes. Se minimizan los datos y se retienen 30 días, pero **prometer anonimato sería mentirle a la persona**.

---

## 6. Viabilidad

| Concepto | Monto |
| --- | --- |
| Total, 12 meses | **$300,000 MXN** |
| Por persona | $1,000 |
| Por mes | $25,000 |
| Tecnología | $75,000, el 25 % |

**La tecnología es una cuarta parte del gasto; el resto llega a las personas.** El segundo año cuesta unos $244,000, que el DIF puede absorber.

Financiamiento: presupuesto del DIF y de prevención del delito, FORTAMUN, bancos y universidades en especie.

---

## 7. Alineación

**ODS 16 · Paz, justicia e instituciones sólidas**, como eje principal: 16.1, 16.3, 16.6 y 16.7. Secundarios: 4.4, 10.2 y 17.17.

Se monta sobre **cuatro de los seis ejes** del Plan Municipal de Desarrollo 2024–2027.

**Kanan IA no crea una estructura nueva. Lleva Vecinos Vigilantes al mundo digital y se suma al sistema de cuidados, con programas que el Ayuntamiento ya tiene.**

---

## 8. Lo que no hace

- No bloquea números, enlaces ni tarjetas
- No denuncia ante CONDUSEF ni ante la Fiscalía
- No pide datos bancarios, NIP ni contraseñas
- No marca negocios ni personas en un directorio público
- No clona la voz de ningún familiar real
- No certifica si una voz es falsa: no es confiable
- No es anónimo por definición
- No guarda ni reconoce caras en las capturas: las procesa y las descarta
- No pone un agente de IA en WhatsApp: ese número lo atienden personas

---

## 9. A qué institución acudir

**El Guardián detecta el patrón. No resuelve el caso.** Eso es deliberado: ninguna IA puede perseguir a un estafador ni devolver un peso.

Por eso la última pantalla del Guardián no es una respuesta. **Es un mapa: a dónde va este caso, según lo que es.** La persona elige, y la institución recibe algo ya clasificado.

### La regla del Guardián

> [!important] La IA deriva, no decide
> El Guardián **nunca denuncia, nunca bloquea y nunca llama automáticamente a nadie.** Lo que hace es decir: «esto parece un caso de extorsión. El lugar correcto es este».
>
> **La decisión de contactar a una institución siempre es de la persona.**

### El mapa de derivación

| Si lo que pasó es… | Acude a | Qué te van a hacer |
| --- | --- | --- |
| **Amenaza de vida, secuestro virtual, o te piden llegar a una caja** | **911** | Emergency. No esperes el análisis del mensaje: cuelga y marca |
| **Fraude con pérdida de dinero que ya ocurrió** | **Fiscalía General del Estado** · Unidad de Delitos Informáticos y Cibernéticos, 999 930 3250 ext. 41248 | Abre la denuncia y persiste el caso. Llega con tu captura |
| **Cargos no reconocidos o bronca en tu tarjeta o cuenta** | **CONDUSEF** · 942 0000, o la Unidad de Atención en Mérida | Reclamación. Con 28.9 millones recuperados en el estado en el primer semestre de 2026 |
| **Un préstamo o crédito que no existe** | **CONDUSEF** y **la Fiscalía**: el préstamo fantasma es delito | Reclamación y denuncia. CONDUSEF recupera, Justicia persiste |
| **Un programa social que te piden o «prometen»** | **DIF** · o la oficina del programa directamente | Verificar si el beneficio existe y si los requisitos son reales |
| **Te piden tu NIP o tu tarjeta, y no es fraude todavía** | **El banco o la institución financiera**, al número de la tarjeta, nunca al que te escribió | Congelar y verificar. El número oficial está en tu libreta o en el app |
| **Una modalidad que se repite en tu colonia** | **Vecinos Vigilantes** del Ayuntamiento | Reportar. Alimenta el mapa de modalidades activas |
| **Necesitas hablar con alguien ahora** | **El número de personas del DIF y la Policía Municipal** | Orientación y recepción. Ahí no hay bot |

### Lo que el Guardián le entrega a cada institución

No es lo mismo ir en blanco que llegar con el caso identificado:

| A quién va | Qué recibe |
| --- | --- |
| Al **911** | Que hay una amenaza en curso y se pide atención inmediata. **El Guardián no debe usarse en este caso** |
| A la **Fiscalía** | La captura de pantalla, el número, la cuenta, y las señales ya explicadas. **Es la evidencia que piden** |
| A la **CONDUSEF** | El tipo de fraude, el monto si lo sabe, y la fecha. Una reclamación ordenada |
| Al **banco** | Que la persona sabe que fue un fraude y puede pedir el congelamiento |
| Al **DIF** | Si hay una necesidad social de fondo detrás del engaño |

### La frase que cierra el chat

> «Esto no lo resuelve la máquina. Lo que sí hace es decirte **a dónde tienes que ir**, y llevarte el expediente listo.
>
> **Si hay una persona en riesgo, cuelga y marca 911 antes de leer esto.**
>
> Y si dudas: **llama a alguien de confianza.** El botón está aquí abajo, y la persona ya sabe de qué se trata.»

> [!important] Por qué esto strengthens la propuesta
> Un detector de estafas que dice «ya te protegí» es falso: no protegió de nada. Uno que dice «esto es una extorsión y aquí está la institución especializada» es honesto.
>
> **Y además conecta con el marco ético:** el sistema nunca le quita una decisión a la persona. Le quita el trabajo de averiguar a quién llamar.

---

## 10. Para el jurado

> En Mérida el problema no es la inseguridad general: **es el engaño**. Yucatán tiene menos víctimas de delito que el promedio nacional y es quinto lugar del país en fraude.
>
> Con inteligencia artificial, tres segundos de audio clonan la voz de un nieto, y la llamada suena a un familiar pidiendo ayuda. **La recomendación de desconfiar de la voz ya no funciona.**
>
> Por eso no proponemos un cartel: proponemos un mecanismo que **reconoce el patrón antes de que caiga el dinero**, y personas entrenadas para reaccionar bajo presión.
>
> **Kanan IA no crea ninguna estructura nueva.** Lleva Vecinos Vigilantes al mundo digital y se suma al sistema de cuidados.
>
> Y la difusión no es publicidad: **es instalar un número.** El presupuesto compra profundidad; los talleres compran alcance.

### Pitch de treinta segundos

> En Yucatán el fraude es el delito más común y casi nadie lo denuncia. Hoy los delincuentes clonan la voz de tu nieto con tres segundos de audio. Kanan IA usa esa misma IA del lado bueno: entrena a nuestras personas mayores con llamadas simuladas y seguras, les da un Guardián en la app y la web para preguntar «¿esto es real?», y convierte a los jóvenes en guardianes digitales de su familia. Un año, 300 personas mayores con cinco encuentros cada una, un asistente abierto a toda la ciudad, con el DIF y la Policía Municipal.

---

## 11. Lo que hay que tener claro antes de presentar

- **El nombre «Kanan» no pudo verificarse** en un diccionario mayista. La equivalencia con «cuidar» viene del documento original. **Validarla antes de proyectarla en material público.**
- **No prometer** detección de voz falsa: no es confiable.
- **No prometer** que el asistente es anónimo: no lo es.
- **No prometer** que reconoce a una persona en la foto: ver una cara no es verificar una identidad.
- **Decir** que las capturas se procesan y se descartan, y que la persona puede elegir escribir el texto en vez de mandar la imagen.
- **No prometer** que la app hace más de lo que hace: su alcance real es analizar capturas, texto y mensajes. No es guía de trámites ni reemplaza ningún servicio.
- **No decir** que hay un bot en WhatsApp: hay un número con personas del DIF y la Policía Municipal.
- **No decir** «el 40 % de las víctimas son mayores de 65»: no hay fuente para Mérida.
- **«Eulalia» no es Mérida Yucatán.** Es el Ayuntamiento de Mérida, España. No usarlo como antecedente.
- **NLLB-200 no incluye yucateco.** Verificado en la lista completa de 200 idiomas.

---

## Notas relacionadas

* [[11 - Kanan IA + Escudo (integración)]] — la integración con el asistente diseñado
* [[12 - Talleres escolares y cómo funciona la IA]] — los talleres por nivel y el funcionamiento de la IA
* [[13 - Uso ético y moral de la IA]] — el marco ético completo
* `Kanan IA propuesta final.pdf` (no incluido en el repositorio) — el entregable en PDF, 21 páginas
* [[03 - Estrategia de Propuesta]] — cómo estructurar el pitch y qué evalúa un jurado
* [[Índice]]