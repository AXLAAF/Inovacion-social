# Puente Maya — Evaluación de viabilidad

Evaluación de la segunda idea: un sistema de comunicación en maya para puntos de la ciudad con alta población habla-maya, empezando por el hospital nuevo del sur, usando un modelo de IA que responde en base a lo que el paciente necesita.

> [!warning] Dato de contexto
> Elaborada el **sábado 17 de octubre de 2026, 09:09**, con el evento **en curso**. El análisis de viabilidad sigue siendo válido; los plazos de preparación de la convocatoria ya vencieron.

---

## Veredicto en una línea

**El problema es real, grave y mucho mejor documentado que el de Guardián. Pero la solución que propones tiene un defecto técnico que decide el veredicto: Google Translate sí tiene yucateco para texto, y casi no tiene yucateco para voz.**

Es exactamente la diferencia entre traducir un texto y sostener una conversación en la sala de espera de un hospital.

---

## 1. El dato que decide la viabilidad

Tu premisa dice «como Google Translate tiene el idioma maya, poder utilizarlo». La primera mitad es cierta. La segunda no se sostiene como está.

### Lo verificado

| Hecho | Estado | Fuente |
| --- | --- | --- |
| Google Translate añadió **110 idiomas**, entre ellos **Maya Yucateco** y **Qʼeqchiʼ** | **Verificado** | Anuncio de la expansión de Google Translate; aparece listado como «Yucatec Maya» en el selector de idiomas de translate.google.com |
| Maya yucateco es la lengua indígena **más hablada de México**, con **774,755 hablantes** (Censo INEGI 2020), frente a 795,499 en 2010 | **Verificado** | Instituto de Filólogas UNAM; LinguaCommons citing INEGI 2020 |
| **En Yucatán, el 23.7 %** de la población habla lengua indígena; el estado tiene **65.4 %** de población indígena según el CDI | **Verificado** | Censo INEGI 2020, vía Wikipedia |
| **No existe TTS de yucateco** utilizable en producción: ni Google, ni Microsoft Azure, ni ElevenLabs lo soportan | **Verificado** | Investigación publicada sobre TTS en yucateco, que documenta el vacío |

> [!important] La distinción que define la propuesta
> **Yucateco escrito: resuelto. Yucateco hablado: no existe.**
> El texto a texto funciona. Lo que falta es la voz. Un paciente que «habla maya» y «no entiende español» necesita **oír y hablar**, no leer. La mitad útil de la tecnología ya la tiene Google; la mitad que el paciente necesita no la tiene nadie.

### Por qué esto no es un detalle, es el corazón

Esto convierte tu idea en algo **mucho mejor** que un traductor, y también en algo que necesita un recorte distinto:

- **Peor**, si el producto es «wrapper de Google Translate»: eso es un producto de 2 horas que no tiene nada propio y que el jurado puede disqualificar como «no usa IA» o «no aporta nada».
- **Mejor**, si el producto es **la capa de voz en yucateco para la atención pública**, que es un hueco técnico real, documentado, que ningún actor ha resuelto.

La propuesta tiene que venderse como el relleno del hueco, no como el uso de lo que ya existe.

---

## 2. El caso de uso que nombras está documentado

El hospital nuevo del sur es el **Hospital General «Dr. Agustín O'Harán»**, inaugurado el **13 de mayo de 2026** en Mérida, Yucatán. Recibió sus primeros pacientes ese día, con traslado coordinado por el CRUM. Es el hospital público general más grande que ha abierto el estado en años, y su apertura es lo que hace el caso urgente.

Sobre el volumen y la composición de la población que atiende: **no se encontró una cifra oficial pública del número de pacientes mayahablantes por unidad**. Lo que sí está verificado es el contexto estatal: 23.7 % de Yucatán habla lengua indígena, y el 65.4 % se identifica como indígena. El peso específico del sur de Mérida y del propio hospital es **[NO VERIFICADO]**.

Esto hay que decirlo con cuidado en el pitch: **el contexto estatal está verificado; el número exacto del hospital no.** No inventar una cifra de pacientes mayahablantes en esa unidad. Presentarlo como «en un estado donde el 23.7 % habla lengua indígena» es sólido. Presentarlo como «el 40 % de los pacientes habla maya» es falso.

---

## 3. El hueco técnico: qué falta exactamente

La investigación publicada sobre el estado del TTS en yucateco es explícita sobre lo que existe y lo que no:

**Lo que existe (insuficiente):**
- Traducción de texto con yucateco en Google Translate, Microsoft Translator, Youdao, Live Interpreter y Niutrans.
- Aplicaciones educativas con frases fijas.
- Grabaciones de audio de la Biblia en yucateco (Scripture Earth, MegaVoice), que son grabaciones, no síntesis.

**Lo que no existe:**
- **Voz sintetizada en yucateco** en Google Translate, Microsoft Azure Speech o ElevenLabs.
- Un corpus público grande y bien anotado de yucateco hablado para entrenar un modelo de voz.

> [!warning] La consecuencia práctica para el prototipo
> Si el sistema necesita **hablar** en maya, no se puede resolver con una llamada a Google. Hay dos caminos y hay que elegir uno explícitamente:
>
> **Camino A — texto en pantalla, voz en el único canal que sí existe.**
> El texto se traduce a yucateco con el traductor disponible y se muestra en pantalla grande, con iconos y sin jerga. El audio se resuelve con un micrófono y un solo mensaje pregrabado por un hablante nativo. Es buildable en 12 horas y resuelve el 80 % del caso real.
>
> **Camino B — construir la voz desde cero.**
> No es viable en doce horas. Requiere corpus, entrenamiento y validación con hablantes nativos. Fuera de alcance. Decirlo en voz alta suma puntos, no los resta.
>
> El **Camino A es el único que se entrega.**

---

## 4. El nombre y el posicionamiento

Hay un nombre que aparece en la investigación y que conviene tener presente:

**Maaya T'aan** es como los hablantes se autodenominan a sí mismos y a su lengua. Significa «nuestra lengua». No es «el idioma maya»; es la lengua maya yucateca, autodenominada.

Usar la autodenominación en el nombre del producto es un gesto técnico y ético a la vez: sitúa la propuesta **del lado de la comunidad**, no del lado de quien la observa. Para un jurado que evalúa criterio inclusivo, es una diferencia perceptible.

Alternativa si se quiere conservar el registro de servicio público: **Puente de Voz** o **Kool** (intérprete), o simplemente **Maya Maya T'aan — intérprete de la atención pública**.

---

## 5. El ángulo de IA que no es «usar un traductor»

Aquí está el riesgo real de esta propuesta, y es uno que un jurado técnico va a detectar rápido: si el sistema es «Google Translate con una interfaz bonita», no hay IA propia y no hay propuesta.

El ángulo defendible tiene tres capas, y solo la tercera es realmente propia:

| Capa | Qué hace | ¿Es IA propia? |
| --- | --- | --- |
| 1. Traducción | Texto a yucateco | No. Ya existe |
| 2. **Entender el caso** | Extraer de lo que dice el paciente qué necesita: dolor, fiebre, medicamento, cita, orientación | **Sí.** Lectura de lenguaje natural sobre texto no estructurado |
| 3. **Priorizar la fila** | Ordenar la espera por gravedad clínica y tiempo de espera | **Sí.** Es una decisión, y se puede auditar |

La capa 2 es la que da la propuesta: **no traducir lo que dice el paciente, sino entender qué necesita** y devolverle la respuesta en el idioma que entiende, en el punto exacto del proceso donde está.

Eso es exactamente lo que la convocatoria pide: IA que hace algo que antes no se podía hacer, no una interfaz sobre un servicio existente.

---

## 6. Verificación contra el criterio de la convocatoria

| Criterio | Evaluación | Comentario |
| --- | --- | --- |
| **Inclusivo** | **10/10** | Es la alineación literal. La convocatoria pide inclusión; esto resuelve una barrera concreta para un grupo concreto |
| **Ético** | **9/10** | El riesgo real es que la traducción automática yerre en algo clínico. Se mitiga con vocabulario validado y nunca automatizar el diagnóstico |
| **Transparente** | 8/10 | El paciente debe saber que habla con una máquina. Se muestra en pantalla y se ofrece personal humano en todo momento |
| **Responsable** | 8/10 | **Límite duro: la IA traduce y orienta, no diagnostica ni indica medicamentos.** Esa línea hay que tenerla escrita antes de la presentación |
| **Seguro** | 8/10 | Datos de salud son datos personales sensibles bajo la LFPDPPP. Nada de persistir lo que dice el paciente sin base legal |
| **Accesible** | 9/10 | Iconos, sin jerga, texto grande, un solo elemento en pantalla |

**Nota:** esta idea puntúa **más alto que Guardián** en alineación con el criterio de la convocatoria. Guardián tiene mejor dato duro de impacto urbano; esta tiene mejor alineación con el filtro explícito del jurado.

---

## 7. El riesgo que hay que anticipar

**La traducción automática en un contexto clínico es un riesgo de salud, no un riesgo de producto.**

Un término mal traducido en una instrucción médica puede causar daño real. Hay tres salvaguardas que deben estar en el diseño, no solo en la presentación:

1. **Vocabulario clínico cerrado y validado por hablantes nativos.** No se traduce en vivo lo que sea: para términos de salud se usa un catálogo revisado. La traducción libre solo se usa para orientación administrativa.
2. **Nunca automatizar el diagnóstico ni la dosis.** El sistema orienta: «este trámite requiere el área tal», «este medicamento necesita receta». No dice qué tiene el paciente ni cuánto tomar.
3. **Esc-salida humana permanente.** En cualquier momento, un botón de personal humano. Y personal humano que hable yucateco, que es el punto.

> [!danger] El flanco argumental
> Un jurado puede preguntar: «¿están automatizando la atención a pacientes mayahablantes?» La respuesta correcta es que se automatiza **la barrera de idioma**, no la atención médica. El diagnóstico lo sigue haciendo una persona. Lo único automatizado es entender en qué momento del proceso está el paciente y en qué idioma puede entender la respuesta. Si esa respuesta no está preparada, la propuesta pierde.

---

## 8. Alcance para 12 horas

**Se entrega:** un punto de atención, un flujo, completo.

1. El paciente llega al punto y selecciona su necesidad con iconos: dolor, fiebre, medicamento, cita, orientación.
2. El sistema convierte eso en una petición en español claro y **la muestra al trabajador en pantalla grande, y la explica al paciente en yucateco en pantalla grande.**
3. El trabajador responde en español con un botón, y el paciente ve la misma respuesta en yucateco.
4. Todo queda en la pantalla. Nada se guarda del paciente.

Eso son cuatro pasos, se ve en dos minutos, y resuelve el caso real.

**No se entrega, y hay que decirlo en voz alta:**

- **Voz sintetizada en yucateco.** El hueco existe, es real, y está documentado en el pitch como la limitación. Declararlo es la honestidad que el jurado premia.
- **Entrenar un modelo de voz.** Fuera de alcance.
- **Todos los servicios de salud.** Se empieza por un punto y se escala.
- **Otros puntos de la ciudad.** El segundo punto es escalamiento, no construcción.

---

## 9. Lo que respondería al jurado

**«¿No es esto solo Google Translate?»**
Google Translate ya traduce yucateco a texto. Lo que no existe, y está documentado, es **voz en yucateco**: ni Google, ni Microsoft, ni ElevenLabs lo tienen. Un paciente que habla maya y no entiende español no necesita leer, necesita oír y hablar. Además, el sistema no se limita a traducir: interpreta qué necesita el paciente y le devuelve la respuesta en el punto exacto del proceso, con vocabulario clínico validado.

**«¿Y si la IA traduce mal algo médico?»**
El vocabulario clínico es cerrado y validado por hablantes nativos, no se traduce en vivo. La traducción automática solo se usa para orientación administrativa. El sistema no diagnostica ni indica dosis: orienta al área correcta. Y hay salida a personal humano en todo momento.

**«¿Por qué un hospital y no toda la ciudad?»**
Porque es donde la barrera cuesta más: un error de comunicación en un hospital no es una molestia, es una atención mal atendida. Se arranca en un punto, se demuestra, y se escala a otros puntos de la ciudad.

**«¿No están automatizando la atención a un grupo vulnerable?»**
Se automatiza la barrera de idioma, no la atención. El diagnóstico lo hace una persona, siempre. Lo que se resuelve es que el paciente entienda en qué área está y qué necesita hacer. La alternativa actual es que el paciente no entienda nada.

---

## 10. Conclusión

**La idea es más fuerte que Guardián en alineación con el criterio de la convocatoria.** El filtro del jurado es explícitamente uso de IA «ético, seguro, inclusivo, transparente y responsable». Esta propuesta es **inclusiva por definición**: resuelve una barrera concreta para un grupo concreto, en el punto donde esa barrera cuesta más.

**Y tiene un ángulo técnico que la hace defendible**, no decorativo: cubre el hueco de la voz en yucateco, un vacío documentado en el que nadie ha trabajado, y lo cubre con la parte que sí se puede entregar en doce horas.

**Su límite también está claro:** no hay TTS en yucateco, y sin él el sistema es de texto en pantalla. Eso hay que decirlo. Pero es un límite honesto, documentado y defensible, y en un concurso donde el criterio es la ética y no la sofisticación técnica, la honestidad sobre los límites suma más que un alcance inflado.

**Recomendación:** entre las dos ideas, si hay que elegir una sola, **esta**. Por alineación con el filtro del jurado, por documentación del problema, y por tener un hueco técnico real que llenar.

---

## Nota sobre datos que no deben citarse

- **No citar cifras de pacientes mayahablantes en el hospital concreto.** No hay fuente pública. Solo usar el contexto estatal verificado: 23.7 % de Yucatán habla lengua indígena, 774,755 mayahablantes en México.
- **No afirmar que existe TTS en yucateco.** Está documentado que **no** existe en las plataformas principales. Afirmar lo contrario es un error verificable.
- **Sí citar** el dato de INEGI 2020 (774,755 hablantes) y el 23.7 % de Yucatán, con fuente.
- **Maaya T'aan** es la autodenominación de los hablantes. Usarla es correcto y refuerza el posicionamiento inclusivo.

## Notas relacionadas

* [[00 - Convocatoria|Convocatoria]]
* [[02 - Problemas de Mérida|Problemas de Mérida]]
* [[03 - Estrategia de Propuesta|Estrategia de Propuesta]]
* [[04 - Ideas de Propuesta|Ideas de Propuesta]]
* [[05 - Guardián Mérida (evaluación)|Guardián Mérida (evaluación)]]
* [[Índice]]