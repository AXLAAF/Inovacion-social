# Kanan IA — Innovación Social Mérida 2026

Documentación de la propuesta presentada en el **Tercer Laboratorio de Innovación Social de Mérida**, bajo el eje de Inteligencia Artificial.

**Kanan IA — Guardianes contra la estafa digital.** Programa municipal que entrena a 300 personas mayores de Mérida con un simulador de estafas, y deja funcionando el **Guardián**: un agente de inteligencia artificial disponible en app móvil y página web que analiza capturas de pantalla, textos copiados y mensajes reenviados contra un catálogo de ocho modalidades documentadas.

- **300 personas mayores** · **12 meses** · **$300,000 MXN** · **5 grupos de 60**
- **ODS 16** — Paz, justicia e instituciones sólidas
- **No crea ninguna estructura nueva** ni le pide a nadie una facultad que no tiene

---

## El problema

En Yucatán el fraude creció **143 % en un año** y el **82 % de los casos ocurre en Mérida**. Yucatán tiene menos víctimas de delito que el promedio nacional y es quinto lugar del país en fraude: no es un municipio inseguro, es un municipio donde el engaño es el delito dominante.

**El giro:** con inteligencia artificial, **tres segundos de audio clonan la voz de un nieto**, y la llamada suena a un familiar pidiendo ayuda. La recomendación de desconfiar de la voz ya no funciona. Solo funciona reconocer el patrón.

---

## Los documentos

| Documento | Para qué sirve |
| --- | --- |
| [14 - Kanan IA propuesta final](docs/14%20-%20Kanan%20IA%20propuesta%20final.md) | **La síntesis.** Problema, solución, funcionamiento del Guardián, difusión escolar, uso ético, viabilidad, alineación, derivación institucional y pitch. Si solo se lee una, es esta |
| [11 - Kanan IA + Escudo (integración)](docs/11%20-%20Kanan%20IA%20%2B%20Escudo%20%28integración%29.md) | Qué aporta cada línea de trabajo, qué se complementa y qué dato corrige a las demás ideas |
| [12 - Talleres escolares y cómo funciona la IA](docs/12%20-%20Talleres%20escolares%20y%20cómo%20funciona%20la%20IA.md) | Los tres talleres escolares por nivel, el funcionamiento completo del Guardián y el mapa de derivación a instituciones |
| [13 - Uso ético y moral de la IA](docs/13%20-%20Uso%20ético%20y%20moral%20de%20la%20IA.md) | Marco ético: ocho límites absolutos, formación ética por nivel y los cuatro riesgos morales del programa |
| [15 - Mapa de dependencias institucionales](docs/15%20-%20Mapa%20de%20dependencias%20institucionales.md) | Qué hace cada institución con qué facultades, y por qué el DIF y la Policía no son los operadores |
| [17 - Política pública (prevención social)](docs/17%20-%20Pol%C3%ADtica%20p%C3%BAblica%20%28prevenci%C3%B3n%20social%29.md) | La ley estatal que abarca el proyecto completo, con el artículo 18 verificado y la política enunciada en seis puntos |
| [18 - Fase 3 (ficha de insumos)](docs/18%20-%20Fase%203%20%28ficha%20de%20insumos%29.md) | El documento adjunto de la validación: ficha integral de insumos y matriz de criterios, con los siete pendientes de corroboración |

---

## Documento del equipo

**Cuadernillo de trabajo — Mesa 10:** [Mesa_10.docx en Google Docs](https://docs.google.com/document/d/1eK7y-yd3G3sWQwsawPV2OJAj4mq1mjMe/edit?pli=1)

Contiene las cinco fases del Laboratorio: inmersión, focalización, producción, validación y presentación. **La Fase 4 incluye el registro de las dos pruebas del prompt y la matriz de evaluación**, que son los documentos que este repositorio complementa.

Los integrantes: María Libertad García Meneses · Fernando Ceballos Palma · Jose Samuel Blanco Cervera · Axel Adolfo Caro Morales · Alex Novelo Fuentes · Samuel Diaz Rios · Martin Vazquez · Lina Aurora Ceballos Palma · Carlos Alberto Castañeda Benítez.

---

## La web

La carpeta [`web/`](web/) tiene la página de la propuesta: el simulador del Guardián y el contenido de estos documentos. Es HTML, CSS y JavaScript sin compilación; basta abrir `web/index.html` en el navegador.

Publicada en [kanan.skaar.com.mx](https://kanan.skaar.com.mx).

---

## Tres decisiones que conviene conocer

**1. El Guardián no vive en WhatsApp.** Meta lo prohíbe como producto principal desde el enero de 2026. La app y la web no tienen ese límite, y el número de WhatsApp queda atendido por personas del DIF y la Policía Municipal.

**2. El DIF y la Policía no investigan.** Encabezan el programa, pero la única que puede perseguir a un estafador es la **Fiscalía General del Estado**, por su Unidad de Delitos Informáticos y Cibernéticos. El Guardián no la sustituye: **la prepara**, porque le entrega la captura y las señales, que es la evidencia que pide.

**3. La IA deriva, no decide.** Nunca denuncia, nunca bloquea, nunca llama a nadie por su cuenta. Termina con un mapa: a qué institución acudir según el caso. La decisión siempre es de la persona.

---

## Advertencias de verificación

Todo lo que no pudo confirmarse con fuente primaria está marcado en el documento donde aparece. Los tres pendientes abiertos:

- **El nombre «Kanan»** como equivalente de «cuidar» no pudo confirmarse en un diccionario mayista. Validarlo antes de proyectarlo en material público.
- **El «SCP»** no se identificó como dependencia estatal de Yucatán vinculada a la prevención del delito. Las instancias pertinentes por nombre son la Secretaría de Seguridad Pública, su Secretariado Ejecutivo y sus Centros.
- **El DIF municipal de Mérida** no tiene directorio oficial localizado. Confirmar con qué instancia se firmaría el convenio.

Dos afirmaciones que se descartaron por verificación, y que son comprobables en segundos:

- **«Eulalia» no es Mérida Yucatán.** Es el Ayuntamiento de Mérida, **España**.
- **NLLB-200 y Whisper no incluyen yucateco.** Se revisaron las listas completas de los 200 y 99 idiomas respectivamente.

---

## Licencia

Documento de trabajo del equipo. Uso educativo.