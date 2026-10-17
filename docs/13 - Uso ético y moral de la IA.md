# Kanan IA — Uso ético y moral de la IA

Marco de uso ético y moral para el uso de la inteligencia artificial dentro y fuera del programa Kanan IA. Documento de cierre: es lo último que se define y lo que puede bloquear el resto.

> [!warning] Momento
> Redactado el **sábado 17 de octubre de 2026, 11:50**. Cierra el trabajo de las notas 11 y 12. Complementa [[11 - Kanan IA + Escudo (integración)]] y [[12 - Talleres escolares y cómo funciona la IA]].

---

## 1. Por qué esto va al final

Una IA que identifica mentiras puede usarse para DEFENDER a la gente o para CONTROLARLA. La diferencia no está en el modelo: está en para qué se usa, quién decide y qué pasa cuando falla.

Por eso las reglas éticas y morales no son un anexo del proyecto. **Son la condición para que el proyecto exista.** Y por eso se dejan escritas al final: cuando ya se decidió qué se construye, es más fácil notar qué regla estorba y tratar de suavizarla. Escribirla primero y construir alrededor evita ese problema.

> [!important] La tesis del marco
> **La IA no es el juez, el policía ni el maestro. Es el que ordena la información que la persona ya tiene en la mano para que pueda decidir por sí misma.**
> Todo lo que sigue se deriva de esa frase.

---

## 2. Los cinco límites que no se cruzan

Estos son **absolutos**. No son preferencias ni reglas que se ajusten por caso:

| # | Límite | Por qué no se cruza |
| --- | --- | --- |
| 1 | **No bloquea.** Ni llamadas, ni enlaces, ni tarjetas, ni cuentas | Bloquear es una decisión que le corresponde a la persona o a una institución con facultades. Una IA que bloquea deja a la persona sin capacidad de elección |
| 2 | **No denuncia.** Ni ante la CONDUSEF, ni ante la Fiscalía | Denunciar es un acto legal. Automatizarlo quita la decisión a quien sufrió el daño y puede tener responsabilidad legal |
| 3 | **No señala.** No marca negocios, personas ni colonias como «de estafadores» | Eso es difamación, y además destruye la confianza en una herramienta que la persona necesita para protegerse |
| 4 | **No pide ni guarda datos bancarios, NIP ni contraseñas** | El mismo momento en que la persona entrega una credencial es el momento en que la herramienta deja de protegerla |
| 5 | **No clona la voz de ningún familiar real** | Existe software comercial de clonado que no necesita consentimiento. Clonar una voz real es un daño directo a una persona que no está presente |
| 6 | **No publica ni conserva las capturas** | Una captura puede contener fotos de terceros, nombres y datos personales ajenos al reporte |
| 7 | **No rastrea quién usa la app** | Saber quién consulta un detector de estafas no le corresponde a nadie. El registro es anónimo y agregado |
| 8 | **No pone un agente de IA en WhatsApp** | Meta lo prohíbe desde enero de 2026, y el número municipal no puede arriesgarse. WhatsApp existe, pero con personas |

> [!danger] La línea que resume los cinco
> **Si una función de la herramienta sirve para quitarle una decisión a una persona, no entra.** Todo lo demás es discusión de diseño.

Y un principio adicional con las capturas: **si una función sirve para guardar más de lo necesario, no entra.** El Guardián lee la imagen, extrae el texto, y la descarta.

---

## 3. El uso ético dentro del programa

### 3.1  El contrato con la persona mayor

Cinco compromisos que la persona debe entender antes de usar el servicio:

| Compromiso | Qué significa en la práctica |
| --- | --- |
| **Voluntario y gratuito** | Nadie está obligado a participar, y la participación no abre ninguna puerta a un trámite |
| **La persona decide** | El asistente informa. Quien recibe el mensaje es la persona, y la decisión es suya |
| **No la dejamos sola** | Si el caso es grave o la decisión es importante, siempre hay una persona real |
| **Podemos equivocarnos** | El sistema lo dice al inicio. Nunca presenta una certeza absoluta |
| **Puedes salir** | El consentimiento es revocable en cualquier momento, sin explicación y sin consecuencias |

### 3.2  El riesgo propio de la captura de pantalla

El Guardián acepta capturas de pantalla, y eso abre un riesgo que no existía con solo texto: **la imagen puede contener más de lo que la persona quiere compartir.**

Una captura de un chat puede incluir el nombre y la foto del remitente, el de otros participantes, mensajes anteriores, y números que no tienen que ver con la estafa. **El problema no es que la captura contenga datos: es que la persona no sabe qué va a capturar.**

Salvaguardas:

| Salvaguarda | Qué significa |
| --- | --- |
| **Se explica antes de capturar** | Un mensaje previo: «manda solo la parte del mensaje sospechoso, no el chat completo» |
| **La persona puede elegir** | Puede escribir el texto en vez de mandar la imagen, si prefiere no capturar |
| **Retención inmediata** | La captura se procesa y se elimina. No se guarda como archivo |
| **No se reconocimiento de caras** | El sistema no identifica personas ni construye perfiles a partir de caras |
| **Se avisa de la diferencia** | Se le explica que la imagen da más información que el texto, y que eso es útil pero también se guarda menos tiempo |

> [!warning] La pregunta que hay que poder contestar
> «Si la persona manda una captura, ¿el sistema guarda la imagen?» **No. Se procesa y se descarta.** Y eso hay que decirlo en la pantalla, no solo en la letra chica.
>
> El beneficio es real: la captura muestra quién escribió y a qué hora, que es más que un texto suelto. El costo también hay que hacerlo explícito.

### 3.3  Los dos canales del Guardián, y el tercero que no es del agente

El Guardián vive en dos lugares: **app móvil y página web.** WhatsApp existe, pero ahí no vive el agente: hay un número municipal atendido por personas.

| Canal | Riesgo específico | Cómo se mitiga |
| --- | --- | --- |
| **App móvil** | Una app de cámara y fotos puede ver más de lo que debería | Pide solo los permisos que usa. Sin contacto, sin ubicación, sin fondo |
| **Página web** | Puede dejar huella en el navegador y usar cookies de rastreo | Sin rastreo publicitario. Sin cookies de seguimiento. Registro anónimo |
| **WhatsApp (personas)** | No es riesgo del agente: es riesgo de privacidad de las personas que contestan | El número municipal se declara como del DIF. No es un bot. La gente sabe a quién escribe |

> [!warning] La regla que aplica a los tres
> **Tener el Guardián en el teléfono no es consentir que se guarde todo.** La app pide permisos puntuales, la web no rastrea, y el número de WhatsApp se declara con su nombre y su propósito.

> [!important] Por qué sacar el agente de WhatsApp refuerza la ética y no la debilita
> La cláusula 4.7 de los términos de Meta, vigente desde el 15 de enero de 2026, prohíbe que los asistentes de inteligencia artificial operen como producto principal en WhatsApp. Un detector de estafas es exactamente eso.
>
> **Cumplir la regla tiene tres efectos buenos:**
> 1. **El número municipal no se expone** a restricción o baneo. Un número del DIF no se puede perder.
> 2. **La persona habla con un humano.** Y la confianza de una persona mayor con una promotora del DIF es real, mientras que la de un bot no lo es.
> 3. **El servicio no depende de una plataforma privada.** Si Meta cambia una regla, el Guardián sigue funcionando en la app y en la web.
>
> Poner la regla por delante no es rendirse. Es que **la protección de una persona vulnerable no puede depender de que una empresa privada decida no cambiar sus términos.**

### 3.4  El consentimiento informado y revocable

- Se pide en **lenguaje claro y oral**, no en un contrato escrito que nadie va a leer.
- Se pide **con apoyo** cuando la persona tiene limitaciones de lectura o comprensión.
- Se puede **revocar en cualquier momento**, y la revocación es un trámite simple.
- **La palabra clave es un acto de cuidado, no un mecanismo de control.** La persona mayor decide si la comparte y con quién.

### 3.5  La supervisión humana, que no es un adorno

- **Los casos graves siempre los atiende una persona.** Extorsión con amenaza de vida, germanía, posible delito. Ninguna decisión automatizada.
- El personal del DIF y de la Policía Municipal recibe **capacitación específica** antes de operar el servicio. No es un chat que contesta.
- La IA **nunca llama**. Solo responde. Un bot que marca es indistinguible de un estafador.

---

## 4. El uso moral: el comportamiento del equipo

El uso ético de la IA no depende solo del código. Depende de cómo se comporta el equipo que la construye y lo opera.

### 4.1  La honestidad técnica como norma

| Se dice | No se dice |
| --- | --- |
| «Esto coincide con el patrón de una extorsión, y estas son las tres formas de comprobarlo» | «Esto es una estafa» |
| «No puedo verificar el número, pero detecto estas señales» | «El número es falso» |
| «No puedo decir si la voz es real o clonada» | «La voz es auténtica» |
| «No hay datos de personas mayores-por-colonia; los estamos levantando» | «Tenemos los datos» |
| «Esto es un prototipo y los escenarios son simulados» | «Esto ya funciona con datos reales» |

**Cada fila de la izquierda es defendible ante un jurado. Cada fila de la derecha es una trampa que se cierra en la pregunta difícil.**

### 4.2  El nombre y el lenguaje

- **Kanan significa «cuidar».** Esa equivalencia viene del documento original y **no pudo confirmarse en un diccionario mayista** durante este trabajo. **Antes de proyectarla en material público hay que verificarla.** Usar una palabra en lengua indígena con un significado no confirmado se lee como apropiación, y ante un jurado con criterio inclusivo cuesta más de lo que aporta.
- **La lengua maya se usa como puente de confianza, no como traducción de contenido.** Se trabaja con hablantes nativos remunerados, y la autoría y el pago de esos materiales quedan escritos.
- **El lema «Ponte xux» no ridiculiza a las víctimas.** La campaña muestra que la estafa engaña a cualquiera, no que engaña solo a las personas mayores.

### 4.3  El comportamiento del equipo frente al dato que no se tiene

Cuando un dato no está verificado, hay tres opciones y solo una es aceptable:

- **Correcto:** no usarlo, o usarlo marcado como supuesto y explicar cómo se validaría.
- **Malo:** inventar una cifra verosímil. Se descubre, y se pierde todo lo demás.
- **Peor:** usar una cifra de otra fuente sin decirlo, como si fuera del contexto.

Este trabajo ya aplicó esa regla en varios puntos, y esos puntos están marcados en cada nota.

---

## 5. Los riesgos morales que el programa no puede resolver solo

Un premortem honesto reconoce los riesgos que la herramienta puede causar por su propio funcionamiento.

### 5.1  La hipersospecha

**El riesgo:** si el programa enseña a desconfiar, las personas pueden dejar de contestar llamadas legítimas —del banco, de CFE, de familiares reales— incluso en emergencias. El daño sería peor que el que se busca prevenir.

**La mitigación:** el mensaje nunca es «desconfía», siempre es «**verifica**». Y el programa mide el equilibrium: no basta con detectar estafas, también hay que **no rechazar lo legítimo**. Esa métrica está en el semáforo de evaluación, con un umbral de paro del 35 %.

### 5.2  La vigilancia vecinal

**El riesgo:** las alertas por colonia pueden convertirse en vigilancia, y acabar señalando personas o barrios como «de estafadores».

**La mitigación:** las alertas hablan **solo de modalidades**, nunca de personas ni de domicilios. Se publican agregadas por zona amplia, con umbral mínimo de casos, y hay revisión humana antes de publicar.

### 5.3  El abuso intrafamiliar

**El riesgo:** el guardián o el familiar usan el programa como excusa para controlar el dinero de la persona mayor.

**La mitigación:** **el guardián no tiene acceso a cuentas**. El consentimiento es de la persona mayor, no de la familia. Hay un código de conducta y un protocolo de abuso patrimonial.

### 5.4  El extractivismo de datos

**El riesgo:** los mensajes y los números se quedan en los proveedores o se usan para entrenar modelos de terceros.

**La mitigación:** retención máxima de 30 días, identificadores no reversibles, contrato que prohíbe el uso para entrenar modelos de terceros, y un comité de datos con participación de personas mayores.

> [!warning] Una corrección que hay que hacer explícita
> El documento original promete «solo datos anónimos y agregados». **Un asistente de WhatsApp no es anónimo por definición:** recibe números telefónicos y mensajes que pueden contener nombres, cuentas y direcciones. Prometer lo contrario sería mentirle a la persona. El protocolo debe decirlo tal cual: se minimizan los datos, se retienen 30 días, pero **no se promete anonimato**.

---

### 3.6  La derivación: el límite que protege a la persona

La última pantalla del Guardián **no da una respuesta: da un mapa.** Y esa es la parte más ética del diseño, aunque parezca la más mundana.

**La IA deriva, no decide.** Nunca denuncia, nunca bloquea, nunca llama a nadie por su cuenta. Lo único que hace es decir «esto parece un caso de extorsión, y el lugar correcto es este».

| Lo que la IA **no** hace | Por qué |
| --- | --- |
| No denuncia ante la Fiscalía | Quien denuncia es la persona. Automatizarlo le quita la decisión y tiene consecuencias legales |
| No marca el número como fraudulento | Un falso positivo de la IA no puede convertirse en una acusación |
| No llama a la institución | Un sistema que llama se confunde con el estafador |
| No llama al contacto de confianza sin que la persona lo pida | Aunque sea por su bien, la decisión es suya |

**La institución recibe el caso ya clasificado. La persona conserva la decisión.** Ese es el reparto: la IA hace el trabajo pesado de averiguar a quién llamar, y la persona hace el trabajo humano de decidir.

> **Un detector que dice «ya te protegí» es falso.** No protegió de nada.
> Uno que dice «esto es una extorsión y aquí está la institución especializada» es honesto, y además le quita a la persona el trabajo más agotador: averiguar a quién llamar.

## 6. La formación ética como parte del servicio

La ética no se declara: **se enseña**. Por eso los talleres escolares tienen un componente explícito.

### En primaria

La regla de los tres No. **Nadie te pide tu tarjeta, tu NIP ni tu contraseña.** Ni tu mamá, ni el banco, ni el gobierno.

Lo que el niño se lleva: una frase y una tarjeta para su familia mayor.

### En secundaria

Los cuatro componentes del engaño —**urgencia, secreto, dinero y autoridad**— y la palabra clave familiar.

Lo que el joven se lleva: la capacidad de reconocer el patrón y de explicárselo a su abuela.

### En preparatoria

Qué cambia con la clonación de voz, el protocolo de tres pasos y **cuándo escalar**: 911, 089, CONDUSEF.

Lo que el joven se lleva: un rol, límites claros y tres números.

### Lo que la formación ética NO hace

- No enseña a desconfiar de todo. Enseña a **verificar**.
- No convence al joven de que su familia es ingenua.
- No convierte a la persona mayor en una carga.
- No presenta el engaño como problema de ignorancia, sino de **ingeniería** deliberada.

---

## 7. La regla de oro, en una frase

> **La persona que usa Kanan IA tiene que salir de la interacción con más elementos para decidir, no con menos.**
>
> Eso significa: las señales a la vista, el razonamiento explicado, el canal oficial al alcance, y la certeza de que puede llamar a un ser humano.
>
> **Si en algún momento el sistema le quita una decisión, deja de servir.**

---

## 8. Preguntas éticas que puede hacer el jurado

**«¿Y si la IA se equivoca y alguien pierde plata?»**
El daño máximo de un error es que alguien pierda cinco minutos comprobando, o que llame a un número oficial y confirme. **El sistema nunca mueve dinero, nunca bloquea y nunca denuncia.** Para que el daño fuera real, tendría que bajar la vigilancia de una persona, y ese es precisamente el comportamiento que la formación del guardián pretende evitar.

**«¿No están automatizando la seguridad de personas vulnerables?»**
Se automatiza el **reconocimiento del patrón**, no la decisión. Quien recibe el mensaje decide, y puede llamar a una persona en cualquier momento.

**«¿Y si el sistema marca a alguien inocente como estafador?»**
No hay directorio público de sospechosos, precisamente para que un error no tenga consecuencias sobre terceros. El sistema es privado, personal y reversible.

**«¿Qué pasa con los datos de las personas mayores?»**
Se minimizan, se retienen 30 días, no se comparten con nadie y no se usan para entrenar modelos de terceros. No se promete anonimato, porque el sistema recibe números. Se promete lo que sí se puede cumplir.

**«¿Quién decide si el programa funciona bien?»**
El Comité Kanan, con dos personas mayores y dos guardianes, más el DIF y la Policía Municipal. Y las colonias votan hacia dónde se expande.

---

## 9. Lo que este marco deja por escrito

Cinco compromisos que el equipo se compromete a no cruzar, cuatro riesgos morales que el programa asume y mitiga, y una regla que resume todo: **más elementos para decidir, nunca menos**.

Ese es el uso ético y moral de la IA en este programa. No es un anexo de cumplimiento. **Es la condición para que la herramienta exista.**

## Notas relacionadas

* [[11 - Kanan IA + Escudo (integración)]] — integración y límites técnicos
* [[12 - Talleres escolares y cómo funciona la IA]] — talleres y funcionamiento de la IA
* [[13 - Uso ético y moral de la IA]] — este marco
* [[Índice]]