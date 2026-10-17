# Escudo Mérida — Evaluación de viabilidad

Evaluación de la tercera idea: un sistema para evitar que las personas de Mérida, en especial adultos mayores y gente de pueblo, caigan en estafas digitales.

> [!warning] Fecha
> Elaborada el **sábado 17 de octubre de 2026, 09:29**, con el evento del Laboratorio en curso. Comparte método con [[05 - Guardián Mérida (evaluación)]] y [[06 - Puente Maya (evaluación)]].

---

## Veredicto en una línea

**Es la idea con el dato más duro y más documentado de las tres: el fraude en Yucatán creció 143 % en un año. Pero tiene el riesgo de colisión más alto de las tres, porque CONDUSEF ya opera un portal de consulta de fraudes desde 2018. La propuesta gana solo si se reenquadra como el detector que actúa antes de que la víctima escriba el número, no como el catálogo donde se consulta después.**

Este veredicto es el más favorable de los tres en impacto documentado, y el más exigente en ejecución.

---

## 1. El dato duro: el problema está documentado y creciendo

Verificado el 17 de octubre de 2026 con fuente oficial de CONDUSEF y notas de prensa:

| Dato                                                     | Cifra                                                                        | Fuente                                                |
| -------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------- |
| **Crecimiento del delito de fraude en Yucatán**          | **+143 %** entre ene-may 2025 y ene-may 2026 (de 67 a 163 denuncias, SESNSP) | Sol Yucatán, julio 2026                               |
| Reclamaciones atendidas en Yucatán ene-jun 2026          | **4,121**, con **+11.2 %** contra el año anterior                            | CONDUSEF, comunicado 099, 14 julio 2026               |
| Reclamaciones relacionadas con posible fraude en Yucatán | **28.8 %** del total                                                         | CONDUSEF, comunicado 099                              |
| Concentración de los casos en Mérida                     | **82.1 %** de las reclamaciones del estado                                   | CONDUSEF, comunicado 099                              |
| Recuperación en favor de usuarios                        | **28.9 millones de pesos** en seis meses                                     | CONDUSEF, comunicado 099                              |
| Reclamaciones por posible fraude a nivel nacional        | **37.4 %** de 22,199 (ene-mar 2026)                                          | CONDUSEF, comunicado 081, 28 mayo 2026                |
| Producto con más reclamaciones                           | Tarjeta de crédito, débito y crédito personal: **72.3 %** del total          | CONDUSEF, comunicado 099                              |
| Reclamaciones de tarjeta de crédito                      | +**47.3 %** interanual (de 811 a 1,195)                                      | México Daily Post, resumen del comunicado de CONDUSEF |

> [!important] El dato que más pesa ante el jurado
> **143 % en un año, y 82.1 % de los casos concentrados en Mérida.** Ese es un titular que el jurado no ha visto en la sala. Pocas propuestas tienen un número así de limpio y de reciente.

### El grupo vulnerable está documentado, no supuesto

La situación del grupo vulnerable está verificada en la misma fuente oficial:

- **CONDUSEF admite explícitamente que los adultos mayores están entre los grupos más vulnerables**, por su menor familiaridad con las herramientas financieras digitales (titular Osmaida Santiago Leonel, enero 2026).
- Las reclamaciones de adultos mayores se concentran en **tarjeta de crédito, tarjeta de débito y crédito personal** (CONDUSEF, comunicado 099).

Y hay un dato de campo muy concreto, de un caso real documentado en Yucatán:

> **21 de mayo de 2026, Tizimín.** Dos adultos mayores, de **82 y 76 años**, presentaron una denuncia formal ante la Fiscalía General del Estado. Una mujer se hizo pasar por promotora de salud del plan Bienestar, llegó al domicilio con el argumento de entregar despensas, **les pidió las tarjetas bancarias, les cambió las micas y fotografió los NIP**. El dinero fue retirado de sus cuentas.

Otro caso, **Mérida, acusación del 31 de marzo de 2026:** un adulto mayor de 76 años fue engañado por un grupo que prometía duplicar su pensión, **le tomaron el celular y le abrieron un crédito a su nombre por 24,771 pesos**, que fue transferido de inmediato a una cuenta externa. La página de Facebook cambió de nombre después de la denuncia: primero «Solución Jurídica», luego «GN Mérida».

> [!tip] Estos dos casos son oro para el pitch
> No son casos hipotéticos. Documentan el **modus operandi** exacto: suplantar a una promotora oficial, pedir la tarjeta física, manipular el dispositivo, ofrecer un «trámite» que requiere dinero. La IA puede detectar **precisamente esos patrones**, no «estafas en general».

---

## 2. Lo que ya existe (y por qué eso no mata la idea, pero sí la cambia)

### Lo que ya está operando

| Ya existe | Qué hace | Fuente |
| --- | --- | --- |
| **Portal de Fraudes Financieros de CONDUSEF** | Desde 2018. Permite consultar si un **teléfono, página web, perfil de redes o correo** ha sido reportado como fraudulento. Incluye un «Monitor de Reportes» | CONDUSEF, gob.mx |
| **Unidad de Atención a Usuarios de CONDUSEF en Mérida** | Calle 29 int. A, B y C No. 479, esquina con 46 A, col. Gonzalo Guerrero, CP 97115. Tel. 942 0000 | CONDUSEF, comunicado 099 |
| **Educación financiera** | CONDUSEF publica material preventivo y llama a fortalecerla (comunicado 081) | CONDUSEF |
| **Alertas de la Fiscalía y la SSPE** | Sobre esquemas concretos contra pensionados | Notas de prensa estatales, abril–mayo 2026 |

### El hueco real que queda

> [!important] La diferencia entre el portal existente y lo que esta idea propone
> El Portal de Fraudes Financieros **funciona**: el usuario entra, **escribe** un número o URL, y consulta si fue reportado. Eso significa que:
>
> 1. **Requiere que la persona ya sepa que está siendo estafada**, o tenga el número a la mano.
> 2. **Requiere que sepa escribir un número en un formulario web.** Para el público objetivo —adultos mayores, gente de pueblo— eso es una barrera enorme.
> 3. **Es reactivo**: se consulta después de la duda, no antes del riesgo.
>
> **La propuesta no compite con ese portal: lo hace accesible en el momento en que ocurre el riesgo y con el menor número de pasos posible.** La IA no consulta la base: la reconoce.

Este es el mismo patrón de reencuadre que funcionó en [[05 - Guardián Mérida (evaluación)]]: no construir lo que ya existe, sino cerrar la distancia entre la persona y la herramienta que ya existe.

---

## 3. El ángulo de IA que sí es propio

Aquí está la diferencia entre esto y un cartel de prevención. Un cartel no necesita IA. Esto sí:

| Capa | Qué hace | ¿Es IA propia? |
| --- | --- | --- |
| 1. **Reconocer el patrón de fraude** | Detectar que un mensaje o llamada sigue un modus operandi conocido: «me piden tu tarjeta», «te van a subir la pensión», «necesito tu NIP», «soy promotora del plan», «cobra 10 % por adelantado» | **Sí.** Clasificación de texto y audio contra catálogo de patrones |
| 2. **Explicar el peligro** | Traducir el lenguaje del estafador a lenguaje llano: «esto es una trampa porque pide tu NIP, y ningún banco te lo pide por teléfono» | **Sí.** Lectura de lenguaje natural y generación de respuesta |
| 3. **Verificar la fuente** | Distinguir un mensaje real de un banco de uno falso, y dar el canal oficial correcto para comprobar | Sí. Cruce con fuentes oficiales |

La **capa 1** es la que da la propuesta. Un catálogo estático de avisos no es IA; un sistema que reconoce el patrón en el momento es IA.

### La función más valiosa para el público objetivo

No es el análisis. Es **la llamada a un familiar**.

El caso de Tizimín documenta algo que un análisis de texto no resuelve: **La vulnerabilidad no es que la persona no sepa que es un fraude: es que no tiene a quién pedirle ayuda en el momento.** El dañoNapiervtico ocurre porque la persona no verificó «` se 

Un sistema que reconoce el peligro **y encamina a un contacto de confianza en un solo toque** resuelve la parte que el portal de CONDUSEF no toca. Eso es diseño de producto con criterio de inclusión, y vale más que una pantalla de advertencia.

---

## 4. Verificación contra el criterio de la convocatoria

| Criterio | Evaluación | Comentario |
| --- | --- | --- |
| **Inclusivo** | **10/10** | Diseñado explícitamente para el público con menor alfabetización digital. Es inclusión en su definición más literal |
| **Transparente** | 9/10 | El sistema explica qué vio y por qué lo marca como sospechoso. No una caja negra que dice «fraude» |
| **Responsable** | 8/10 | **Límite duro: alerta, no bloquea ni denuncia automáticamente.** La denuncia la presenta la persona, no la máquina |
| **Seguro** | 8/10 | Datos bancarios son sensibles (LFPDPPP). El sistema no pide ni guarda credenciales. Solo analiza lo que el usuario le muestra |
| **Ético** | 9/10 | Cuidado con el falso positivo: alertar a alguien legitimate es un daño. Hay que declarar el margen y la vía de corrección |
| **Seguro** (uso) | 9/10 | Un solo toque. Sin formularios. Sin contraseñas. Legible por voz |

**Nota:** esta idea, como Puente Maya, **puntúa más alto que Guardián en alineación con el filtro del jurado.** El criterio de la convocatoria pide «inclusivo» y esto lo es de la forma más directa posible.

---

## 5. Los riesgos que hay que anticipar

### Riesgo 1: la colisión con CONDUSEF

**Es el riesgo principal.** Si el jurado pregunta «¿esto no es lo que ya hace CONDUSEF?», la respuesta es:

> «CONDUSEF publica y consulta un catálogo donde el usuario **escribe** un número para saber si fue reportado. Eso funciona y hay que decirlo. Lo que no existe es el paso previo: que alguien reconozca, en el momento en que le llega el mensaje, que ese mensaje sigue un patrón de fraude, y que le encamine a verificar por el canal oficial y a llamar a su contacto de confianza. CONDUSEF detecta; nosotros anticipamos. Y todo lo que detectamos se puede reportar al portal que ya existe.»

Es una respuesta fuerte: **no se presenta como sustituto, sino como capa de acceso y de anticipación.**

### Riesgo 2: el falso positivo

Alertar a alguien que está haciendo un trámite legítimo es un daño real: pierde tiempo, se asusta, desconfia de un canal oficial. Salvaguardas:

1. **Nunca bloquear ni impedir una acción.** Solo advertir y explicar.
2. **Mostrar siempre el razonamiento.** «Esto coincide con 3 señales de un patrón reportado: te piden tu NIP, prometen aumentar tu pensión, y exigen un pago por adelantado.»
3. **Dar el canal oficial de verificación** en el mismo momento de la alerta.
4. **Vía de corrección.** Si el usuario marca «esto no es un fraude», se registra y el sistema aprende.

### Riesgo 3: el uso indebido de la herramienta

Un detector de estafas también puede usarse para **acusar a un negocio legítimo** sin fundamento. Salvaguarda: la alerta se dirige al **usuario**, nunca publica accusations. No es un directorio público de «empresas sospechosas». Es una ayuda privada, personal, en el momento del riesgo.

> [!danger] La línea que no hay que cruzar
> **Nada de perfil público donde se marque «esto es un estafador» sobre negocios o personas.** Eso es difamación, y ante un jurado de gobierno es descalificador. El sistema es un asistente privado que ayuda a una persona a verificar antes de actuar. Nada más.

---

## 6. Alcance para 12 horas

**Se entrega:** un asistente de un solo flujo, en la punto de uso.

1. La persona **forwardea o dicta** el mensaje, la llamada o la situación que le preocupa. Sin escribir casi nada.
2. El sistema lo analiza y devuelve, en dos segundos: **qué patrón de fraude coincide** y **por qué**, en lenguaje llano.
3. Le da el **canal oficial para verificar** (el número real del banco, del IMSS, del plan, del what's del municipio).
4. Le ofrece **un botón para llamar a su contacto de confianza** con el contexto ya explicado.

Eso es un solo flujo, completo, y se demuestra en dos minutos con casos reales ya documentados en Yucatán.

**No se entrega, y se dice en voz alta:**

- **Conexión directa con cuentas bancarias.** Imposible y no necesario. No se pide ni se guarda ninguna credencial.
- **Bloqueo automático de enlaces o números.** Fuera. El sistema informa, no bloquea.
- **Denuncia automática ante CONDUSEF.** La denuncia la presenta la persona, con assistance. Automatizar una denuncia es un acto legal que no corresponde a un prototipo.
- **App nativa en tiendas de aplicaciones.** No, por razones de tiempo. Un enlace web es suficiente.
- **Todos los tipos de estafa.** Se empieza con el patrón documentado: suplantación de promotora/gobierno, «ampliación de pensión», «préstamo fantasma», petición de NIP o de tarjeta física.

---

## 7. Lo que respondería al jurado

**«¿No es esto lo que ya hace CONDUSEF?»**
CONDUSEF tiene un portal donde el usuario escribe un número o URL y consulta si fue reportado. Eso funciona y es un antecedente que hay que reconocer. Pero requiere que la persona ya sepa que la están estafando, y que sepa escribir un número en un formulario. Lo que no existe es el paso anterior: que alguien reconozca, en el momento en que le llega el mensaje, que sigue un patrón de fraude, y que le digan a quién llamar para verificar. Nosotros no sustituimos al portal: le quitamos la barrera de entrada y le damos el resultado.

**«¿Y si el sistema marca algo legítimo como fraude?»**
Nunca bloquea. Solo advierte y explica qué señales encontró, para que la persona decida. Y le da el canal oficial para verificar. Si marca un error, el usuario lo reporta y eso corrige el sistema. El daño máximo de un falso positivo es que alguien pierda cinco minutos comprobando.

**«¿Cómo saben que los adultos mayores son el blanco?»**
Por dos vías, ambas verificables. CONDUSEF lo admite explícitamente en su propia comunicación oficial, y en Yucatán hay casos documentados: dos adultos mayores de 82 y 76 años en Tizimín a quienes una falsa promotora les cambió las micas y les fotografió los NIP; y un adulto mayor de 76 años en Mérida al que leTOHaron un crédito a nombre de 24,771 pesos. El patrón no es hipotético, está documentado.

**«¿Qué pasa con la privacidad?»**
El sistema no pide credenciales bancarias ni las guarda. Analiza lo que la persona le muestra —un mensaje, una nota de voz, una descripción— y no guarda nada. Los datos personales no se comparten con nadie: no hayenvío a la Fiscal ni al banco. Es una ayuda privada y personal.

---

## 8. Conclusión

**La idea es la más fuerte de las tres en impacto documentado.** Un crecimiento de 143 % en un año, con 82.1 % de los casos en Mérida, es el mejor dato duro que hay en esta mesa de trabajo.

**Y es la más alineada con el filtro del jurado**, porque la convocatoria pide «inclusivo» y esto está diseñado desde el inicio para el público con menor alfabetización digital: un solo toque, sin formularios, sin contraseñas, con voz.

**Su executions requisito es el más alto**, porque se opone a algo que ya existe. Pero la reencuadre lo resuelve: no es un catálogo donde se busca un fraude ya conocido, es el paso previo que reconoce el patrón en el momento y encamina a verificar.

**El elemento más valioso del producto no es el detector, es el botón de «llamar a mi contacto de confianza».** El daño en el caso de Tizimín no fue solo la credencial robada: fue que la persona no tenía a quién preguntar en ese momento. Eso lo resuelve un producto de una pantalla, y ningún portal lo tiene.

---

## Nota sobre datos que no deben citarse

- **Sí citar:** +143 % de fraude (SESNSP vía Sol Yucatán), 4,121 reclamaciones y 28.8 % por posible fraude (CONDUSEF 099), 82.1 % en Mérida, los dos casos documentados de Tizimín y Mérida, y la declaración oficial de CONDUSEF sobre vulnerabilidad de adultos mayores.
- **No inventar:** cifras de cuántos adultos mayores specific^* son víctimas en Mérida. La fuente oficial habla del grupo vulnerable, no da un número para Mérida. Decir «CONDUSEF identifica a los adultos mayores como grupo más expuesto» es verificable; decir «el 40 % de las víctimas de Mérida son mayores de 65» no lo es.
- **No afirmar** que el portal de CONDUSEF es ineficiente. Funciona. La propuesta es complementar el acceso, no criticarlo.

## Notas relacionadas

* [[00 - Convocatoria|Convocatoria]]
* [[02 - Problemas de Mérida|Problemas de Mérida]]
* [[05 - Guardián Mérida (evaluación)|Guardián Mérida (evaluación)]]
* [[06 - Puente Maya (evaluación)|Puente Maya (evaluación)]]
* [[Índice]]