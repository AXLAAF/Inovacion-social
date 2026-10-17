# Problemas de Mérida

Banco de problemáticas urbanas de Mérida documentadas con fuentes verificables, para elegir en la fase de focalización. Cada bloque incluye la evidencia, por qué es un problema específico de Mérida, y una idea de cómo la IA puede ayudar de forma realista y ética.

> [!info] Cómo usar esta nota
> La sección 9 del informe original (`RANKING`) recomienda los cinco problemas con mayor potencial. Empieza por ahí y usa el resto como respaldo cuando el jurado pregunte por qué no elegiste otro.

---


Informe de investigación para el Tercer Laboratorio de Innovación Social del Ayuntamiento de Mérida (17 de octubre de 2026, Universidad Tecmilenio, 12 horas continuas). La convocatoria, a través de la Secretaría de Participación y Atención Ciudadana, invita a jóvenes de 18 a 29 años y exige propuestas que promuevan el uso de IA «ético, seguro, inclusivo, transparente y responsable», con equipos de hasta 10 integrantes y cinco fases: inmersión, focalización, producción, validación y presentación.[29]

Criterio metodológico: toda cifra va acompañada de la fuente efectivamente consultada. Los datos que no fue posible localizar en fuente verificable se marcan explícitamente como NO VERIFICADO. Las colonias, unidades habitacionales, fraccionamientos y comandas se nombran tal como aparecen en las fuentes.

---

### 1. CALOR Y CLIMA

### 1.1 Olas de calor y muertes por temperaturas extremas

**(a) Evidencia.**
El Servicio Meteorológico Nacional (SMN) prevé que la ola de calor de 2025 comenzó el 15 de julio, con una duración de entre cuatro y siete semanas, y con temperaturas «cerca de 40 grados» en Quintana Roo y «más altas en Campeche, Yucatán y varios otros estados».[1] Por separado, estudios citados por la prensa reportan que Yucatán alcanzó 43 °C en 2024, con una deforestación estatal cuatro veces superior al promedio nacional y más de 110,000 hectáreas de bosque perdidas entre 2019 y 2023.[3] En cuanto a morbilidad y mortalidad, la Secretaría de Salud de México reportó que durante la temporada de calor de 2025 la Península de Yucatán registró 150 hospitalizaciones por Temperaturas Naturales Extremas (TNE), con Yucatán como el estado más afectado: 76 casos (61 por agotamiento por calor, 10 por deshidratación y 5 por radiación solar), sexto lugar nacional y 10.17% del total del país; a nivel nacional hubo 1,422 casos y 57 muertes confirmadas en 14 estados.[2] En 2026, Yucatán confirmó su primera muerte por golpe de calor.[4]

Humedad: Mérida registra humedad relativa mensual promedio del 63% al 76% según el mes.[35] Este dato es pertinente porque en climas tropicales la sensación térmica se dispara: la humedad impide la evaporación. La cifra aparece en fuente secundaria, no en el registro climatológico oficial de CONAGUA (NO VERIFICADO en fuente primaria del SMN).

**(b) Por qué es específico de Mérida.**
Mérida es capital de un estado de la Península donde el agua, no el calor, es la restricción urbana vinculante. El problema del calor agrava el del agua (bloque 2): la respuesta de la ciudad al estrés térmico es aumentar el consumo y la reserva de agua, por lo que ambas crisis no son separables. El récord de 43 °C[3] y la mortalidad peninsular[2] establecen que no se trata de una anomalía puntual sino de una exposición estructural.

**(c) Cómo ayuda la IA, de forma realista y ética.**
Un sistema de pronóstico térmico de corto horizonte que combine datos abiertos meteorológicos (CONAGUA/SMN)[33] con insumos de vulnerabilidad por barrio (pirámide de edad, presencia de trabajadores al aire libre, cobertura arbórea) para emitir alertas hiperlocales del tipo «mañana abre punto de hidratación aquí». La aprobación de cada alerta corresponde a la autoridad sanitaria (human-in-the-loop). Construcción viable en 12 horas a partir de datos públicos. La IA no debe asignar puntajes de riesgo a personas identificables: sólo orienta la logística municipal.

### 1.2 Islas de calor urbanas y pérdida de vegetación

**(a) Evidencia.**
La zona norte de Mérida, más construida con concreto, opera según el reporte aproximadamente tres grados más caliente que el resto de la ciudad.[26] A escala estatal, la pérdida de vegetación está documentada como «un factor principal en el aumento de las temperaturas, agravando los efectos del cambio climático y las islas de calor urbanas», con Yucatán registrando temperaturas récord de 43 °C en 2024.[3]

**(b) Por qué es específico de Mérida.**
Mérida es una ciudad plana, de baja altura y previamente poco reflectiva, que hoy se urbaniza rápidamente. El efecto de isla de calor es espacialmente nítido y medible a nivel de colonia — el diferencial de tres grados[26] es una señal detectable, no una abstracción. Esto convierte a Mérida en un caso inusualmente bueno para cartografía térmica a nivel de calle: el gradiente es suficientemente grande para verse en datos gruesos en una sola jornada de trabajo.

**(c) Cómo ayuda la IA.**
Capas de temperatura superficial derivadas de satélite (Landsat/Sentinel, de dominio público) clasificadas por colonia, superpuestas al inventario de árboles de calle y a la ubicación de escuelas y clínicas, produciendo un «mapa de prioridad de sombra». Un modelo de visión puede además calificar imágenes de calle para detectar dosel ausente. Ética: las salidas son insumos de planeación, con banda de incertidumbre explícita, y ninguna asignación de inversión municipal se hace por algoritmo; sólo se ordenan para decisión humana.

### 1.3 Dengue y enfermedades transmitidas por vector

**(a) Evidencia.**
En 2025 Yucatán registró un fuerte rebote de dengue a mitad de año: durante la semana epidemiológica 40 (30 de septiembre a 6 de octubre de 2025) el estado acumuló 225 casos probables y 12 confirmados, con aumentos de 99.1% y 50% respectivamente respecto a la semana previa, 32 pacientes consultando por día (uno cada 45 minutos), y 12 defunciones en el año con síntomas de dengue (2 confirmadas, 7 descartadas y 3 en estudio).[7] Anteriormente, en la semana epidemiológica 30 de 2025, Yucatán tenía 97 casos confirmados, una reducción de 43.6% frente al mismo periodo de 2024, y el estado eliminó más de 110 toneladas de criaderos de mosquito en Mérida y sus comisarías entre el 27 de junio y el 7 de agosto.[5] En 2026 el estado reportó una caída de 87.8% en casos de dengue frente al mismo periodo, con cero muertes, lograda en parte mediante la liberación de mosquitos con la bacteria Wolbachia en 75 municipios que cubren más de 42,000 hectáreas.[6]

El vínculo con basura y agua estancada está documentado: la campaña posterior a «Mi hogar sin criaderos de moscos» eliminó más de 110 toneladas de criaderos[5] y el auge de casos de 2025 coincidió con lluvias intensas de fines de septiembre e inicios de octubre que generaron inundaciones en Mérida y una plaga de mosquitos.[7]

Zoonosis: NO VERIFICADO. No se localizó en fuente primaria verificable una cifra de incidencia de zoonosis específicas de Yucatán (teniasis, mordeduras de perro, rabia). Existe material institucional sobre acciones de bienestar animal y prevención sanitaria en Yucatán[NO VERIFICADO en cifras], pero sin dato duro recuperable en esta investigación.

**(b) Por qué es específico de Mérida.**
La dinámica del dengue en Mérida está estrechamente acoplada a dos variables urbanas: el agua estancada inducida por lluvias (el rebote de 2025 se vinculó explícitamente a lluvias que inundaron Mérida)[7] y los contenedores no gestionados en lotes baldíos y predios. El estado ya demostró que el control vectorial biológico funciona a escala;[6] lo que no ha hecho a escala municipal es una predicción y focalización a nivel de calle: la intervención sigue siendo mediante campañas estatales de fumigación.

**(c) Cómo ayuda la IA.**
Un modelo de visión computacional que detecte criaderos potenciales a partir de fotos remitidas por la ciudadanía vía WhatsApp, fusionado con pronóstico de lluvia y los datos municipales de control larvario, para dirigir visitas domiciliarias. Ética: la geolocalización de hogares es sensible; el diseño debe permitir que cada ciudadano verifique y borre su propio registro, nunca inferir estatus migratorio o patrimonial a partir de imágenes, y nunca automatizar sanciones — la norma oficial asigna a los ayuntamientos responsabilidades de campaña, no de castigo automatizado.[5] El estado ya publica boletines semanales, por lo que la ingesta de datos abiertos es viable.

---

### 2. AGUA

### 2.1 Abasto intermitente y falla de infraestructura

**(a) Evidencia.**
El hecho documentado más consecuente: en los foros del Plan de Agua, Vialidades y Seguridad se reportó que las plantas de abastecimiento, los warcamos de bombeo y las redes de distribución tienen «entre 50 y 60 años de antigüedad».[12] El mismo diagnóstico señala que únicamente el 24% de la población metropolitana cuenta con drenaje sanitario, mientras que el 76% restante descarga aguas residuales directamente al subsuelo, lo que representa un riesgo para el manto freático.[12] El gobernador describió la infraestructura hídrica de Mérida con más de 50 años de antigüedad y señaló que el crecimiento acelerado de la ciudad rebasó la capacidad operativa de los servicios urbanos básicos.[8] En lo operativo: el 8 de septiembre de 2026 una falla eléctrica dejó fuera de operación la Planta Potabilizadora Mérida I, dejando sin agua a más de 90 colonias y fraccionamientos.[10] El 11 de octubre de 2026 la JAPAY advirtió que la planta Mérida III operaba al 60%, causando baja presión en decenas de colonias, fraccionamientos y privadas.[11] El «Plan Renacimiento para Mérida», que incluiría agua, movilidad y seguridad, contempla solicitar un crédito de 1,500 millones de pesos.[8] La JAPAY publica las áreas de influencia geográfica de sus plantas potabilizadoras.[13]

**(b) Por qué es específico de Mérida.**
Ésta es la definición de una ciudad limitada por infraestructura: el acuífero es somero y vulnerable a contaminación, la red tiene medio siglo, y el crecimiento urbano se atiende con una red fija. Mérida tiene por tanto un problema de agua crónico, de alcance municipal, políticamente saliente — y ya cuenta con un historial documentado de protestas y un amparo contra la JAPAY.[8]

**(c) Cómo ayuda la IA.**
Dos componentes realistas. (1) Un modelo de predicción de baja presión y corte que ingiera las áreas de influencia publicadas por la JAPAY[13] más el estado operativo de cada planta, para producir una alerta hiperlocal en lenguaje claro («hoy te va a faltar agua en tu colonia y aquí hay tinacos») — un beneficio ciudadano directo y visible. (2) Un ranking de prioridad de infraestructura que identifique los tramos de red cuya falla explica más horas de suministro perdido, para orientar el presupuesto de rehabilitación. Ética: el sistema informa y advierte, no decide racionamiento; las predicciones se etiquetan con nivel de confianza y nunca se usan para penalizar barrios.

### 2.2 Riesgo de vertimiento de aguas negras

**(a) Evidencia.**
El director general de la JAPAY, Francisco Torres Rivas, advirtió que la red de agua potable y las plantas de saneamiento «no aguantan más» y requieren «cirugía mayor» antes de que el sistema colapse, y que sin intervención urgente en tuberías antiguas, sus ligas de unión, la renovación de equipos de bombeo y rebombeo de los warcamos, y especialmente las plantas de aguas negras —que tienen alto grado de deterioro— se corre el riesgo de vertimiento de aguas negras que contaminarían el acuífero de Yucatán.[9] Además, el 76% de la población metropolitana carece de drenaje sanitario y descarga aguas residuales al subsuelo.[12]

**(b) Por qué es específico de Mérida.**
El agua potable de Mérida proviene de un acuífero kárstico. En un contexto kárstico, una sola descarga incontrolada es una vía de contaminación rápida, distribuida y difícil de contener: el riesgo no es sólo de higiene municipal sino una amenaza al recurso del que bebe toda la ciudad. Esto eleva de forma única las aguas negras de mera molestia municipal a emergencia de salud pública.

**(c) Cómo ayuda la IA.**
Detector de descargas clandestine por imagen: clasificar registros y drenajes abiertos (coladas y bocas de drenaje) a partir de fotos de calle aportadas por la ciudadanía o por imágenesGobierno periódicas, marcar los puntos probables de descarga ilegal y canalizarlos a inspección. Ética: es ayuda de señalamiento para inspectores humanos, explícitamente no un sistema de sanción ni de multa; quien autobreporta queda protegido; revisión obligatoria de falsos positivos antes de cualquier acción. Fuentes de datos: imágenes públicas y reportes de JAPAY/SEMARNATT.

### 2.3 Crecimiento poblacional contra capacidad instalada

**(a) Evidencia.**
En los foros oficiales del Plan de Agua, Vialidades y Seguridad se reportó que la población de Mérida aumentó 19% entre 2010 y 2020 mientras que la de su zona metropolitana creció 26%; que el número de personas que viajan diariamente a la ciudad por motivos laborales pasó de 44 mil (2000) a 105 mil (2020); y que 30.81% de los habitantes de municipios como Kanasín, Umán, Progreso y Ucú se trasladan todos los días a la capital.[12]

**(b) Por qué es específico de Mérida.**
Mérida funciona como imán metropolitano de empleo: los desplazamientos diarios por motivos laborales desde la zona conurbada superan el propio incremento poblacional, de modo que la población diurna excede a la residencial y la infraestructura se estresa muy por encima de las cifras de planeación basadas en censo. Cualquier solución de IA que planee sólo sobre población residencial subdimensionará sistemáticamente a la ciudad.

**(c) Cómo ayuda la IA.**
Un estimador de «población diurna» que combine Censo, movilidad agregada anónima de dispositivos móviles y datos de consumo de JAPAY para producir una superficie de población efectiva por hora, usada en planeación de agua, transporte, basura y calor. Ética: sólo agregados anónimos con k-anonimato; sin rastreo individual; la salida se publica con método y barras de error.

---

### 3. MOVILIDAD Y TRÁNSITO

### 3.1 Baches: escala masiva, daño persistente y reporte ciudadano denso

**(a) Evidencia.**
Este es el defecto urbano mejor documentado de Mérida y las cifras son inequívocas. En agosto de 2026 el municipio reportó 512,150 baches reparados y 50,427 reportes ciudadanos, con mayor concentración de solicitudes en el Centro y Ciudad Caucel, y 22 cuadrillas trabajando diariamente.[14] En un informe municipal de marzo de 2026 la cifra era 412,540 baches atendidos y más de 146 kilómetros de calles repavimentadas o construidas, con los reportes ciudadanos a Ayuntatel cayendo 33% en octubre de 2025 frente al mismo mes de 2024; seenade tres cuadrillas permanentes adicionales y tres nuevas desazolvadoras, y se anunció un chatbot de atención ciudadana.[15] Para octubre de 2026 la cifra acumulada superó los 558,000 baches reparados, junto con repavimentación en la unidad habitacional Polígono 108.[16]

**(b) Por qué es específico de Mérida.**
La magnitud misma — cientos de miles de reparaciones anuales — es la señal: es una ciudad cuyo pavimento falla más rápido de lo que se alcanza a mantener, impulsado por lluvias estacionales (el municipio aceleró el bacheo por el aumento de daños por lluvias)[14] sobre infraestructura subterránea antigua. Un problema tan medible, tan localizado y tan constantemente reportado por la ciudadanía es ideal para automatizar.

**(c) Cómo ayuda la IA.**
El municipio ya anunció un chatbot de atención ciudadana para reportes,[15] así que un prototipo en 12 horas que cierre el ciclo es viable: (i) un bot de WhatsApp que geolocalice una foto al segmento de calle y deduplique reportes casi idénticos; (ii) un modelo de riesgo por segmento vial que prediga dónde fallará en el siguiente periodo, a partir de reportes previos, jerarquía vial, lluvia e historia de cortes de servicios, para priorizar las 22 cuadrillas;[14] (iii) verificación automática «antes/después» por similitud de imagen, de modo que las reparaciones se confirmen y cuenten. Ética: el ciudadano siempre ve y puede editar la ubicación detectada; el ranking es recomendación para un planificador humano; sin automatización punitiva.

### 3.2 Transporte público: pérdida de flota y presión metropolitana

**(a) Evidencia.**
Al menos 10 autobuses que formaron parte del sistema Va y Ven de Yucatán fueron transferidos permanentemente a Aguascalientes, lo que reignitó la preocupación comunitaria sobre la estabilidad y gestión de largo plazo de la movilidad pública en Mérida y municipios circundantes.[32] El sistema Va y Ven y las rutas interbus son la espina dorsal del transporte público regional.[32]

Cobertura y pasajeros actuales del transporte público de Mérida: NO VERIFICADO. No se localizó una cifra primaria de pasajeros activos o de cobertura actual del sistema en esta investigación.

**(b) Por qué es específico de Mérida.**
El corredor de-feat abarca varios municipios (Kanasín, Umán, Progreso, Ucú — 30.81% de sus residentes se traslada diariamente a la capital)[12]. Cuando se retiran autobuses regionales, el costo recae enteramente en la capacidad de la capital para absorber una carga desplazada. Es un problema interjurisdiccional que el presupuesto de un solo municipio no resuelve y que ningún tablero existente expone.

**(c) Cómo ayuda la IA.**
Un mapa de flujos de desplazamiento y huecos que combine datos de rutas (tipo GTFS) con patrones de viaje agregados y anónimos para visualizar dónde las reducciones de capacidad del Va y Ven crean la mayor demanda no cubierta, y proponer rutas alimentadoras candidatas. Ética: sólo datos agregados; la salida informa la planeación de la autoridad de transporte, no penaliza operadores; supuestos siempre visibles.

### 3.3 Peatones y bicicletas: infraestructura insuficiente, resultados mixtos

**(a) Evidencia.**
La infraestructura ciclista de Mérida ha sido objeto de escrutinio y de evaluaciones mixtas sobre ciclovías varios años después de su lanzamiento.[NO VERIFICADO: no se localizó en fuente primaria un conteo actual de kilómetros de ciclovía ni una cifra actual de atropellamientos a peatones o ciclistas en Mérida.]

El diagnóstico metropolitano sí confirma la  Answer: la propuesta de intervenir integralmente el Anillo Periférico «para completar carriles laterales, mejorar cruces viales e infraestructura peatonal» confirma que la infraestructura peatonal y ciclista está incompleta.[12]

**(b) Por qué es específico de Mérida.**
La retícula de baja altura de Mérida y su calor extremo hacen de la caminata y la bicicleta los modos naturales de baja carbono, y al mismo tiempo el calor funciona como freno de la movilidad activa gran parte del año: una interacción propia de una ciudad tropical. La propia Mérida ya ha añadido 46,745 lámparas LED en colonias, avenidas y comisarías como parte del programa Mérida Iluminada, con meta de 100% de luminarias LED antes del fin del mandato.[15]

**(c) Cómo ayuda la IA.**
Una capa de rutas peatonales y ciclistas consciente del calor: un planificador que pondera los segmentos no sólo por distancia sino por sombra (dosel arbóreo), calidad de superficie, iluminación e historial de accidentes, y advierte sobre ventanas de exposición al calor. Ética: sin rastreo individual; el objetivo es promover rutas más seguras y frescas, no vigilar la conducta peatonal.

---

### 4. BASURA Y RECICLAJE

### 4.1 Fragilidad de la planta de separación de residuos

**(a) Evidencia.**
En sesión extraordinaria de Cabildo del 17 de abril de 2026, el Ayuntamiento de Mérida aprobó por amplia mayoría el inicio del procedimiento administrativo para la posible revocación de la concesión de la planta de separación de residuos inorgánicos, operada por Servicios Ambientales Urbanos S.A. de C.V. — una instalación con capacidad para procesar hasta 2,500 toneladas de desechos. La decisión responde a presumidos incumplimientos en la prestación del servicio público concesionado durante 2025, documentados en expedientes de verificación elaborados por la Secretaría Técnica de Gestión Integral de Residuos Municipales. Se constituuyó además una Comisión Especial con regidores de todas las fracciones edilicias para dar seguimiento al caso.[17]

**(b) Por qué es específico de Mérida.**
La capacidad de reciclaje de Mérida no es una red diversificada sino que depende efectivamente de una concesión privada única. Cuando ese contrato único está en riesgo, la ciudad no tiene alternativa evidente para procesar 2,500 toneladas: un punto único de falla para todo su flujo de reciclaje.[17] La respuesta de gobernanza —una comisión especial multipartidista— es en sí misma notable: la transparencia y la supervisión ya son el asunto público del caso.

**(c) Cómo ayuda la IA.**
Un tablero de flujo de residuos abierto y auditable: datos de báscula y de rutas visualizados para que la ciudadanía y la Comisión Especial vean, casi en tiempo real, cuánta material llega realmente a la planta frente a cuánta se recolecta, exponiendo la brecha entre lo recolectado y la capacidad procesada. Ética: es instrumento de transparencia, no motor de acusaciones; se presume el cumplimiento de la concesionaria hasta que el proceso administrativo diga lo contrario (como stressful Livestres la Excerpt mayaora,[17] el modelo reporta flujos, no adjudica cumplimiento).

### 4.2 Residuos orgánicos, rebose y su vínculo con el vector

**(a) Evidencia.**
El portal de sustentabilidad municipal documenta un programa de separación de residuos sólidos y composta,[19] y el municipio mantiene un Reglamento detallado de Limpia y Manejo de Residuos Sólidos No Peligrosos.[18] El vínculo con dengue está documentado: lluvias intensas generaron encharcamientos prolongados en calles de Mérida y se pidió a la población no tirar basura para evitarlos, y las campañas de control vectorial eliminaron más de 110 toneladas de criaderos en Mérida y sus comisarías.[5] Una semana de auge de dengue a escala estatal coincidió con lluvias que causaron inundaciones en Mérida y una plaga de mosquitos.[7]

Toneladas generadas por día y porcentaje de fracción orgánica en Mérida: NO VERIFICADO (no se localizó cifra primaria).

**(b) Por qué es específico de Mérida.**
El residuo orgánico dejado en la calle durante la temporada de lluvias no es aquí un problema meramente estético o de servicio: es el sustrato directo de la cría de Aedes aegypti, que es el principal vector de enfermedad de la ciudad.[5][7] Por tanto, gestión de basura y prevención del dengue son la misma intervención, y la temporada de lluvias (aproximadamente junio–octubre) es la ventana de presión anual.

**(c) Cómo ayuda la IA.**
Un optimizador de rutas de recolección basándose en predicciones de nivel de llenado por punto de recolección (a partir de imágenes o sensores simples), de modo que las rutas se expandan durante el auge lluvioso sin añadir camiones. Ética: eficiencia operativa pura; la métrica es calidad del servicio, no vigilancia de hogares.

---

### 5. INSEGURIDAD Y SALUD

### 5.1 Ascenso del delito y composición cambiante

**(a) Evidencia.**
En enero de 2026 Yucatán registró 562 delitos denunciados, 49.9% más que los 375 de enero de 2025 y por encima de los 399 de enero de 2024. Cambió la composición del «top ten» delictivo: el daño a la propiedad pasó a ser el delito principal y el robo cayó del primer al tercer lugar. El primer delito registrado en el estado en 2026 fue un intento de feminicidio cometido el 1 de enero en la colonia Sambulá de Mérida.[20] Aun así, Yucatán ascendió a ser el segundo estado más seguro de México en ese periodo.[23]

**(b) Por qué es específico de Mérida.**
Ésta es la brecha clásica entre medición y experiencia: el estado ocupa el lugar nacional n.º 2 en seguridad[23] mientras la tendencia subyacente de 2026 es un aumento cercano al 50% interanual, con el daño a la propiedad desplazando al robo en el primer lugar.[20] Los residentes experimentan un problema creciente dentro de un relato formalmente mejorador — exactamente la situación en la que los datos ciudadanos hiperlocales aportan lo que los agregados oficiales no capturan.

**(c) Cómo ayuda la IA.**
Un sistema de alerta temprana de seguridad comunitaria que geolocalice y agrupe reportes ciudadanos de incidentes (como hizo la asociación de vecinos de Jesús Carranza, que compiló un expediente de evidencias para la policía)[21] en mapas de puntos calientes en tiempo real, con un piso de privacidad estricto: los reportes se agregan a nivel de segmento de calle, se eliminan identificadores personales y nada se comparte con laätz fiscalización sin revisión humana. Ética: debe ser herramienta de protección comunitaria, nunca de vigilancia; sin «predicción policing» de personas individuales; publicar el modelo y sus límites de sesgo.

### 5.2 Espacios urbanos Enables: predios abandonados como refugio

**(a) Evidencia.**
En la colonia Jesús Carranza de Mérida, la asociación vecinal reporta que por alrededor de siete años los vecinos han sufrido robos y agresiones físicas a manos de personas que usan lotes abandonados como refugio; los vecinos dicen que el patrón se repite tras arrestos breves que devuelven a las mismas personas a los mismos lotes; la propiedad de algunos predios abandonados no pudo determinarse, lo que abre preguntas sobre la efectividad de las multas administrativas.[21]

**(b) Por qué es específico de Mérida.**
Los predios abandonados dispersos en el tejido expansivo de Mérida ofrecen refugio de baja visibilidad al que la patrulla urbana convencional no llega, y la propiedad no clara bloquea el remedio convencional (aplicar sanción a un propietario identificable). La persistencia de siete años documentada en una sola colonia[21] indica que es una brecha estructural, no episodica.

**(c) Cómo ayuda la IA.**
Un registro cívico de propiedades abandonadas: un mapa público, de participación voluntaria, donde vecinos y personal municipal registran estructuras vacías con fotografías, cruzadas contra datos catastrales/registrales para detectar cuellos de botella de propiedad y generar una cola de remediación priorizada y lícita. Ética: guardarraíles legales estrictos — sin doxxing de propietarios, sin acoso masivo, minimización de datos personales, y triaje administrativo regido por debido proceso; los falsos reportes no tienen penalización automática. Enmarca la solución como activación del patrimonio, no como desalojo.

### 5.3 Manifestaciones de la violencia de género

**(a) Evidencia.**
Se reportó que Mérida estuvo entre los 20 municipios del país con más víctimas de feminicidio durante el primer semestre de 2026.[22] El primer delito registrado en el estado en 2026 fue igualmente un intento de feminicidio: la Fiscalía lo imputó como tentativa de feminicidio en la colonia Sambulá de Mérida.[20] Yucatán ha implementado estrategias como «Yucatán Identifica y Actúa» y presenta instrumentos de medición como el «Acosómetro» y el «Violentómetro» para canalizar reportes.[NO VERIFICADO: el conteo exacto de víctimas en Mérida en el periodo; lo verificado es la posición en el top-20.]

**(b) Por qué es específico de Mérida.**
Una capital de crecimiento rápido con población joven numerosa y, según la sección 3.2, decenas de miles de desplazamientos diarios es el entorno donde los canales de reporte anónimo y oportunos importan más; y el uso estatal de instrumentos como Acosómetro/Violentómetro muestra apetito institucional por la intervención guiada por medición.

**(c) Cómo ayuda la IA.**
Un asistente de reporte anónimo y de baja fricción: un chatbot que guíe a una sobreviviente a través de una entrevista estructurada y con enfoque de trauma, encamine el reporte al canal institucional correcto y genere una línea de tiempo del caso. Ética: la más estricta de este informe — anónimo por diseño, sin datos compartidos más allá de la autoridad receptora, sin «evaluación» de IA sobre la sobreviviente, sin puntaje predictivo de riesgo de individuos o parejas, transparencia total sobre qué se almacena y quién lo ve, y una vía de línea de ayuda humana en cada paso. Sólo ético si estas garantías son demostrables en la demo, no sólo declaradas.

---

### 6. MEDIO AMBIENTE

### 6.1 Degradación del arbolado urbano y su vínculo con el calor

**(a) Evidencia.**
El vínculo documental entre pérdida de árboles y calor es explícito: la pérdida de vegetación en Yucatán y México «se ha convertido en un factor principal en el aumento de las temperaturas, agravando los efectos del cambio climático y las islas de calor urbanas», con una deforestación en Yucatán cuatro veces superior al promedio nacional, más de 110,000 hectáreas de bosque perdidas entre 2019 y 2023, y Yucatán alcanzando 43 °C en 2024.[3] Existe literatura académica sobre áreas verdes y arbolado en Mérida hacia una sostenibilidad urbana, y sobre el efecto de las áreas verdes en la salud (parques y enfermedades cardiovasculares en Mérida, 2020).[NO VERIFICADO: porcentajes específicos de cobertura de dosel o de inventario arbóreo de Mérida no se extrajeron de esas fuentes en esta investigación.] El PMOTDU de Mérida, aprobado en agosto de 2026 con horizonte 2050, se construyó con participación ciudadana en colonias y comisarías y se compromete explícitamente a cuidar «sus comisarías, su cultura y sus áreas naturales protegidas».[24]

**(b) Por qué es específico de Mérida.**
Mérida se ubica en una península con un buffer natural limitado alrededor del núcleo urbano, por lo que el dosel urbano es un activo localmente irreemplazable para enfriar y purificar el aire; perderlo degrada simultáneamente la resiliencia térmica y la calidad del aire. El plan urbano 2050 recién aprobado convierte la protección de árboles y áreas verdes en un compromiso municipal explícito,[24] lo que da una contraparte institucional a cualquier herramienta ciudadana en torno a ello.

**(c) Cómo ayuda la IA.**
Un inventario y monitor de salud del arbolado urbano: un pipeline de visión que cuenta, geolocaliza y clasifica árboles de calle a partir de imágenes de calle y fotos ciudadanas, marca dosel en riesgo o ausente, y prioriza la reforestación. Ética: modelo abierto y auditable; las correcciones ciudadanas son datos de primer orden; el objetivo es reverdecer, no sancionar propietarios; respeto del reglamento municipal de protección del arbolado.

### 6.2 Presión de la turistificación (Airbnb) sobre el tejido urbano

**(a) Evidencia.**
Entre junio y septiembre de 2025 Mérida registró 6,662 publicaciones en Airbnb, lo que coloca a la capital yucateca en el lugar 10 nacional por disponibilidad de alquiler de corta estancia (Playa del Carmen encabeza con casi 15,000). El Consejo Empresarial de Turismo de Yucatán ha solicitado a las autoridades regular los alquileres de corta estancia, argumentando que el modelo de acceso automatizado de muchos alquileres hace imposible verificar la identidad de los ocupantes y aumenta el riesgo de actividades ilícitas en barrios residenciales; los legisladores aún no han entregado un borrador de reglamento. Se señala además que Mérida tiene más de 7,000 publicaciones activas en Airbnb.[25]

**(b) Por qué es específico de Mérida.**
El centro histórico y los barrios residenciales de Mérida se están convirtiendo en alquileres de corta estancia a una tasa del top-10 nacional,[25] lo que afecta la disponibilidad de vivienda y la composición de los barrios: es un problema vivo de política urbana precisamente porque el marco regulatorio municipal no lo ha alcanzado.

**(c) Cómo ayuda la IA.**
Un análisis abierto y reproducible de concentración de alquileres por colonia con datos públicos de listados, alimentando de forma transparente la consulta regulatoria en curso del consejo. Ética: sólo agregados a nivel colonia (nunca publicación a nivel de dirección), sin scraping de datos personales de plataforma, metodología totalmente publicada para que el consejo pueda contestarla, y reconocimiento explícito de los límites de la fuente.

### 6.3 Gestión de la interfaz urbana (acoplamiento clima–basura)

**(a) Evidencia.**
El municipio mantiene programas públicos de separación de residuos sólidos y composta,[19] y existe el Reglamento de Limpia y Manejo de Residuos Sólidos No Peligrosos.[18]

Tonelaje actual de generación diaria y porcentaje de fracción orgánica de Mérida: NO VERIFICADO (no se localizó cifra primaria).

**(b) Por qué es específico de Mérida.**
Basura, calor y agua están acoplados en el clima monzónico tropical meridano: el residuo orgánico dejado afuera durante las lluvias alimenta al vector del dengue,[5][7] y la cadena de reciclaje de la ciudad depende de una concesión única en riesgo.[17] La estacionalidad climática convierte la logística de basura en un problema estacional, no de estado estable.

**(c) Cómo ayuda la IA.**
Véase 4.2: un optimizador estacional de rutas y capacidad, alineado con el auge lluvioso en cría vectorial e inundación.

---

### 7. CULTURA, EDUCACIÓN Y DESIGUALDAD

### 7.1 Rezago educativo persistente

**(a) Evidencia.**
Yucatán aparece en el bloque de estados con mayor proporción de población en rezago educativo, junto con Puebla y Zacatecas.[30] Los indicadores de desempeño del primer trimestre de 2025 de la Secretaría de Educación de Yucatán fijan la línea base del indicador de rezago educativo en 21.80% con una meta bianual de 20.40% (fuente: CONEVAL/INEGI, análisis de pobreza), y reportan una tasa neta de escolarización en educación básica de 60.96%.[31]

**(b) Por qué es específico de Mérida.**
Yucatán suele leerse como polo de educación superior, y a la vez carga con rezago educativo a nivel estatal,[30][31] que se concentra en colonias periféricas y comandas. Tanto el PMOTDU[24] como los informes municipales[15] singularizan a las comandas —la parte rural/periférica del municipio— como foco de inversión en vivienda, agua y parques. Es una desigualdad centro-periferia dentro de una sola ciudad bien provista de recursos.

**(c) Cómo ayuda la IA.**
Un tutor IA offline-first, en español y en maya, y un mapa de brechas de aprendizaje para comandas y escuelas periféricas, que identifique estudiantes en riesgo a partir de patrones agregados y genere material de práctica. Ética: estrictamente educativo, sin uso punitivo, sin perfilar menores sin consentimiento de tutores, con privacidad por diseño, modelo transparente, y contenido revisado para pertinencia cultural y lingüística.

### 7.2 Brecha digital como barrera de participación

**(a) Evidencia.**
Ocho de cada diez hogares en Yucatán cuentan con internet, pero persiste una brecha digital en las comunidades rurales.[38] El propio modelo de participación de Mérida exige credencial oficial vigente de INE con domicilio en el municipio para presentar una propuesta de presupuesto participativo,[27] lo que estructuralmente excluye a residentes no registrados ante el INE y a algunos migrantes.

**(b) Por qué es específico de Mérida.**
El canal insignia de participación ciudadana de Mérida (Decidim)[27] es digital y está condicionado a la INE, por lo que los mismos residentes más afectados por las brechas de infraestructura (colonias periféricas, comandas, arrendatarios sin registro) son los menos capaces de influir en las prioridades: una exclusión estructural en una ciudad por demás celebérada por su participación.

**(c) Cómo ayuda la IA.**
Una capa de participación inclusiva: un asistente Telefónico/de voz que ayude a residentes no digitales y no registrados ante el INE a comprender y comentar propuestas, y traduzca el contenido cívico a lenguaje claro (y a maya cuando proceda). Ética: la herramienta asiste e informa; nunca fabrica elegibilidad, nunca presenta una propuesta en nombre de alguien sin consentimiento explícito, y es transparente sobre qué hace y qué no habilita.

### 7.3 Desigualdad de acceso a la cultura

**(a) Evidencia.**
El PMOTDU aprobado en 2026 se compromete, en palabras de la alcaldesa, con una Mérida que «no renuncie a su identidad … y que cuide su patrimonio tangible e intangible: sus comisarías, su cultura y sus áreas naturales protegidas».[24] La participación ciudadana en la construcción del plan se dio a través de colonias, comandas, universidades, cámaras y organizaciones de la sociedad civil.[24]

Infraestructura cultural per cápita actual (bibliotecas, centros culturales por habitante) en Mérida: NO VERIFICADO (no se localizó figura primaria).

**(b) Por qué es específico de Mérida.**
La infraestructura cultural de Mérida es célebre por estar concentrada en el centro histórico, lo que arriesga infra-servicio a una población periférica y suburbana muy numerosa — la misma población implicada en los problemas de agua y baches de arriba. La mención explícita de la herencia de las comandas en el plan confirma que la tensión es reconocida institucionalmente.[24]

**(c) Cómo ayuda la IA.**
Un servicio de mapeo y recomendación de acceso cultural que muestre a los residentes de cada colonia/comisaría qué recursos culturales, de salud y educativos son alcanzables, y marque zonas desatendidas. Ética: datos abiertos, sin rastreo, recomendaciones al servicio de la equidad de acceso.

---

### 8. TRANSPARENCIA Y PARTICIPACIÓN

### 8.1 El portal Decidim y el Presupuesto Participativo «Diseña tu Ciudad»

**(a) Evidencia.**
La plataforma de participación de Mérida es «Mérida Decide Contigo», alojada sobre Decidim en decide.merida.gob.mx.[27] Su convocatoria de Presupuesto Participativo 2026 «Diseña tu Ciudad» (15 de enero a 19 de abril de 2026, referencia mid-PART-2025-12-16) permite a la ciudadanía decidir sobre un porcentaje del presupuesto de egresos anual mediante propuestas ciudadanas y consultas directas, restringida a de INE vigente con domicilio en Mérida, dirigida a construcción o remodelación de parques o áreas deportivas, una propuesta por persona, y con exclusión de predios previamente beneficiados.[27] El documento de propuestas ganadoras 2025 lista las propuestas ganadoras por distrito con sus votos (p. ej., Distrito 6 Comisaría Molas con 383 votos;[28] Distrito 2 Montejo con 187 votos[28]). El proceso 2026 se encuentra en «Fase 5 de 6: PROPUESTAS GANADORAS» (24–30 abril 2026).[27]

**(b) Por qué es específico de Mérida.**
Mérida es una referencia nacional genuina en participación ciudadana: un portal Decidim, un presupuesto participativo institucionalizado con conteos de votos por distrito publicados,[28] y un documento de presupuesto publicado.[36] Esto es una infraestructura municipal inusual — la mayoría de las ciudades no tiene nada de esto. La brecha no es el acceso a participar sino la capa analítica sobre ella: se publican propuestas y conteos, pero no existe herramienta que muestre qué distritos están crónicamente desatendidos, si los ganadores anteriores se entregaron, ni cómo redactar una propuesta técnica y legalmente viable.

**(c) Cómo ayuda la IA.**
Un copiloto de inteligencia participativa: ante un problema en una colonia o espacio público, recupera ganadores previos de ese distrito,[28] cruza el presupuesto municipal,[36] los reglamentos publicados de residuos y agua,[18] y las reglas del proceso participativo,[27] y redacta una propuesta estructurada para cumplir los criterios de viabilidad del municipio (jurídica, social, técnica y económica). Ética: es un asistente que ayuda a cualquiera —incluidos residentes no registrados ante el INE— a comprender el proceso y a preparar su propuesta, que luego presenta bajo su propio nombre; nunca vota, nunca suplanta, y muestra la fuente de cada afirmación factual.

### 8.2 Transparencia activa y datos abiertos municipales

**(a) Evidencia.**
El municipio opera una unidad y portal de transparencia dedicados (merida.gob.mx/transparencia) y publica obligaciones en materia de transparencia;[37] el portal estatal de transparencia de Yucatán (INAIP) también está activo.[37] La infraestructura nacional de datos abiertos, incluido el portal de datos abiertos del INEGI y su API del Banco de Indicadores,[33][34] aporta las capas demográficas y geográficas sobre las que se construiría cualquier producto de analítica municipal. El presupuesto municipal 2026 está publicado en el formato armonizado de egresos.[36]

**(b) Por qué es específico de Mérida.**
Mérida superpone una arquitectura estatal de madurez en transparencia[37] con datos abiertos nacionales[33][34] y su propio portal Decidim[27]: la materia prima para la experimentación cívico-tecnológica está inusualmente disponible. La oportunidad es hacer legible y accionable para el ciudadano común los datos ya publicados, que es exactamente la brecha de transparencia que afecta a la mayoría de los portales de datos abiertos.

**(c) Cómo ayuda la IA.**
Un asistente cívico de datos en lenguaje claro que responda preguntas como «¿qué propuesta ganó en mi colonia, cuánto se invirtió en baches aquí y qué presupuesto hay para el parque más cercano?» recuperando y citando los documentos oficiales. Ética: cada respuesta cita su documento fuente y muestra la cifra subyacente; sin fabricación, sin interpolación más allá de los datos; «no encontrado en datos oficiales» explícito cuando aplique; transparencia total sobre qué fuentes lee el modelo.

### 8.3 El problema de fondo: datos que no existen aunque la participación sí

**(a) Evidencia.**
Las propias reglas del presupuesto participativo exigen una evaluación de viabilidad (jurídica, social, técnica y económica) antes de aceptar una propuesta,[27] pero la plataforma publica propuestas y conteos y no, a nivel municipal, un conjunto de datos legible por máquina de entrega/seguimiento de propuestas ganadoras anteriores.[NO VERIFICADO: no se confirmó en esta investigación si Mérida publica tal conjunto de datos de seguimiento; su ausencia en los documentos oficiales localizados es la base de esta observación.]

**(b) Por qué es específico de Mérida.**
La brecha de transparencia en Mérida no es el secreto: es el último kilómetro que falta entre una decisión publicada y un resultado verificado. Un presupuesto participativo que no puede mostrar la entrega de vuelta a quienesman's votaron erosiona la confianza misma que hizo de la ciudad un líder en participación.

**(c) Cómo ayuda la IA.**
Un «rastreador de promesas»: toma cada propuesta ganadora,[28] la cruza contra la ejecución presupuestal municipal[36] y los informes de obra, y produce un estado público, sustentado en evidencia (entregado / en proceso / estancado) por distrito. Ética: sólo fáctico y con documentos citados; «estancado» es un estado documentado, jamás una asignación de culpa; metodología y enlaces a fuentes totalmente publicados paraPomoc pública contestable.

---

### 9. Los 5 problemas con mayor potencial de ganar una hackathon de 12 horas con IA

Criterio de selección, en el orden pedido por la convocatoria (IA ética, segura, inclusiva, transparente y responsable)[29]: (i) viabilidad real en 12 horas continuas con datos públicos; (ii) impacto visible y demostrable ante un jurado en minutos; (iii) alineación explícita con el criterio de la convocatoria; (iv) alineación con un plan municipal ya existente, que da permiso institucional para pilotear; (v) riesgo ético bajo o controlable.

**1. Baches: cierre del ciclo reporte → reparación → verificación con IA (bloque 3.1).**
Viabilidad: máxima. El municipio ya reportó 512,150 baches y 50,427 reportes ciudadanos con 22 cuadrillas,[14] ya tiene un chatbot anunciado para atención ciudadana[15] y ya publica reglas de reporte. Todo se construye con fotos de ciudadanos, segmentación de calles y lógica de priorización: 12 horas bastan para un prototipo funcional de captura, geolocalización, deduplicación, predicción de riesgo por segmento y verificación por imagen.
Impacto ante jurado: altísimo; el jurado lo ve en una pantalla de mapa con fotos reales y en vivo, es visual y emocionalmente inmediato.
Alineación: la IA opera bajo supervisión humana (una persona reporta, prioriza, repara y verifica) y el ciudadano siempre controla la ubicación detectada — responsable, transparente y seguro. Inclusivo: cualquier vecino con celular y WhatsApp reporta, sin app ni conocimiento técnico.
Ventaja institucional: se apoya en un programa municipal ya anunciado,[15] con meta de reducción de reportes, así que hay un contraparte claro del Ayuntamiento.

**2. Alerta hiperlocal de agua: «¿me va a faltar agua y dónde?» (bloque 2.1).**
Viabilidad: alta. Se apoya en datos oficiales publicados (áreas de influencia de plantas de la JAPAY,[13] estado de operación de plantas, que ha sido publicado en comunicados,[11] y una crisis hídrica documentada[8][12]). Un modelo de predicción de baja presión por colonia más un bot de WhatsApp es construible en 12 horas.
Impacto ante jurado: muy alto; se puede demostrar en vivo el día de la hackathon y afecta literalmente a más de 90 colonias en un solo evento,[10] lo que hace la demostración tangible y actual.
Alineación: es una herramienta de información y alerta, no de racionamiento ni de sanción; no infiere datos personales y es transparente sobre su incertidumbre. Es claramente inclusivo (llega por WhatsApp) y responsable (sólo informa; la decisión operativa es de la JAPAY).
Ventaja institucional: ataca el problema políticamente más saliente de Mérida —la crisis hídrica,[8] que motivó un compromiso de la Presidencia y un crédito de 1,500 millones de pesos[8]— por lo que apunta directamente a donde la ciudad está invirtiendo.

**3. Asistente de participación ciudadana «Diseña tu Ciudad» para redactar propuestas (bloque 8.1).**
Viabilidad: máxima y con datos 100% oficiales y públicos: reglas del proceso,[27] propuestas ganadoras por distrito con votos[28] presupuesto municipal[36] reglamentos[18]. Un asistente de recuperación sobre documentos que cita la fuente de cada afirmación es 12 horas de trabajo.
Impacto ante jurado: alto, porque conecta directamente con el programa insignia de participación de Mérida y con la plataforma real del Ayuntamiento (Decidim), que el jurado puede abrir en su celular.
Alineación: es el ejemplo más puro de «IA transparente» — cada respuesta cita el documento oficial; es «inclusivo» porque reduce la barrera de entrada (incluidos residentes no registrados que no pueden proponer pero sí comprender el proceso) y «responsable» porque asiste y prepara, pero nunca vota ni suplanta a nadie.
Ventaja institucional: el portal y las reglas ya existen,[27] de modo que la propuesta es una extensión natural, no una invención.

**4. Mapa participativo de calor y sombra por colonia (bloques 1.2 y 6.1).**
Viabilidad: media-alta. Usa Landsat/Sentinel (público) y fotos aéreas; la ventaja es que el gradiente térmico de Mérida es grande y medible (≈3 °C entre el norte y el resto,[26] 43 °C registrado en el estado[3]), así que el resultado se ve rápido.
Impacto ante jurado: alto y visual; un mapa de color con árboles, escuelas y una narrativa del «equidad de sombra» es un mensaje poderoso, y encaja con el compromiso del plan 2050 de proteger áreas verdes y comandas.[24]
Alineación: transparente (cada píxel es trazable a una fuente), responsable (prioriza inversión, no asigna castigo), seguro (sin datos personales). Riesgo ético bajo.
Nota: ocupa el cuarto lugar porque su demo, aunque visualmente fuerte, depende de la calidad de la imagen satelital disponible en el momento; si la descarga satelital falla, el time-box de 12 h se corre más riesgo que en los tres anteriores.

**5. Detector de descargas de aguas negras por imagen (bloque 2.2).**
Viabilidad: media. El problema está documentado y es grave (riesgo de contaminar el acuífero[9] y 76% de la población sin drenaje[12]), pero el prototipo depende de contar con imágenes adecuadas (dron o vehiculares) y con ejemplos etiquetados, lo que añade incertidumbre en 12 horas.
Impacto ante jurado: muy alto si funciona (conecta salud pública, agua y acuífero; una foto de una descarga ilegal es un momento de alto impacto); las apuestas son visibles y serias.
Alineación: bien alineada si se presenta estrictamente como herramienta de inspección humana (señalamientos, no sanciones), con protección para el que autobreporta y sin identificación de personas — responsable y segura por diseño.
Ventaja institucional: está conectada con la fiscalización que la propia JAPAY ya describe (riesgo de vertimiento)[9] y con la planta de residuos en revisión,[17] lo que da contexto de urgencia real.

Nota de descarte para el resto de la lista: dengue (1.3), rezago educativo (7.1), violencia de género (5.3), pérdida de flota del Va y Ven (3.2), regulación de Airbnb (6.2) y el rastreador de promesas (8.3) son todos problemas genuinamente documentados y merecedores de IA, pero quedan fuera del top-5 de hackathon por: (a) requerir datos, etiquetado o alianzas no obtenibles en 12 horas, (b) mayor riesgo ético o legal de demostrar (violencia de género, predicción policing), o (c) menor claridad de «puede construirse HOY aquí». Se conservan en este informe como problemas reales, no como descartados por su importancia.

---

#### Advertencias de verificación (qué NO pudo comprobarse)

Para no inducir a error, se listan explícitamente los datos que se buscaron y no se localizaron en fuente primaria verificable en esta investigación:

- Cifras actuales de toneladas de basura generada por día en Mérida y porcentaje de fracción orgánica.
- Porcentaje actual de cobertura de arbolado urbano en Mérida.
- Kilómetros actuales de ciclovía y cifras actuales de atropellamientos a peatones o ciclistas en Mérida.
- Cifra actual de pasajeros activos o de cobertura del transporte público de Mérida.
- Incidencia específica de zoonosis en Yucatán (teniasis, mordeduras de perro, rabia).
- Número exacto de víctimas de homicidios por razón de género / feminicidio en Mérida en el primer semestre de 2026 (la posición en el top-20 sí está verificada; el conteo exacto no).
- Porcentaje exacto y fuente primaria de la brecha digital rural de Yucatán (sólo se verificó la nota de prensa de «8 de cada 10 hogares»).
- Si Mérida publica un conjunto de datos legible por máquina de seguimiento de propuestas ganadoras del presupuesto participativo.
- Registro oficial del SMN/CONAGUA de la humedad relativa de Mérida (la cifra de 63–76% procede de fuente secundaria,[35] no de normales climatológicas oficiales).

Cada uno de estos puntos está marcado como NO VERIFICADO en el bloque correspondiente del informe.

#### Sources

[1] https://theyucatantimes.com/2025/07/heatwave-hits-the-yucatan-peninsula-with-temperatures-of-up-to-40-degrees — SMN: ola de calor 2025, 40 grados y mas en Yucatan
[2] https://theyucatantimes.com/2025/08/health-authorities-report-three-heat-related-deaths-in-the-yucatan-peninsula — SSA: 150 muertes por TNE en la Peninsula; Yucatan sexto nacional
[3] https://theyucatantimes.com/2025/06/vegetation-loss-drives-rising-temperatures-in-yucatan-and-across-mexico — Yucatan 43 grados en 2024; deforestacion 4 veces el promedio nacional
[4] https://eltiempomx.com/noticia/2026/reportan-primera-muerte-por-golpe-de-calor-en-yucatan.html — Primera muerte por golpe de calor en Yucatan 2026
[5] https://www.yucatan.gob.mx/saladeprensa/ver_nota.php?id=9260 — SSY: 97 casos confirmados Semana 30, -43.6%; 110 ton de criaderos eliminados
[6] https://theyucatantimes.com/2026/06/yucatan-records-nearly-90-drop-in-dengue-cases-following-targeted-health-campaign — Yucatan: -87.8% dengue, liberacion de mosquito Wolbachia
[7] https://www.yucatan.com.mx/merida/2025/10/13/dengue-en-yucatan-se-duplica-la-demanda-de-consultas-medicas-y-los-casos-confirmados-suben-50.html — SSA S40 2025: 225 probables, 12 confirmados, 12 defunciones
[8] https://www.proceso.com.mx/nacional/estados/2026/5/16/tras-meses-de-protestas-sheinbaum-promete-intervenir-en-la-crisis-hidrica-de-merida-372002.html — Crisis hidrica Merida: infraestructura 50+ anos, Plan Renacimiento 1500 MDP
[9] https://www.yucatan.com.mx/merida/2026/06/10/infraestructura-del-agua-potable-en-yucatan-necesita-cirugia.html — Japay: plantas de aguas negras deterioradas, riesgo de vertimiento al acuifero
[10] https://www.poresto.com/yucatan/merida/2026/9/8/falla-electrica-dejo-sin-agua-a-mas-de-90-colonias-y-fraccionamientos-de-merida-reporta-la-japay.html — Falla electrica planta Merida I: mas de 90 colonias sin agua
[11] https://www.yucatan.com.mx/merida/2026/10/11/japay-alerta-por-baja-presion-de-agua-en-merida-colonias-y-fraccionamientos-afectados.html — JAPAY: planta Merida III al 60% de operacion
[12] https://nuevavisiondelcaribe.com/2026/07/15/merida-al-limite-crecimiento-poblacional-pone-bajo-presion-agua-vialidades-y-seguridad — Diagnostico: solo 24% de la poblacion metropolitana con drenaje sanitario
[13] https://japay.yucatan.gob.mx/pdf/infra/plantas_areas_influencia.pdf — JAPAY: areas de influencia de plantas potabilizadoras
[14] https://www.yucatan.com.mx/merida/2026/08/20/ayuntamiento-de-merida-acelera-el-bacheo-ante-el-aumento-de-danos-por-lluvias.html — Merida: 512,150 baches atendidos y 50427 reportes ciudadanos; 22 cuadrillas
[15] https://alinteriordelestado.com.mx/reportan-caida-del-33-en-baches-en-merida-anuncian-chatbot-y-nuevas-cuadrillas-de-atencion — 412540 baches; reportes a Ayuntatel -33%; chatbot anunciado; 46,745 luminarias LED
[16] https://yucatanacontece.com/2026/10/reparan-mas-de-558-mil-baches-y-renovaran-infraestructura-en-colonias-y-comisarias — 558 mil baches repuestos; repavimentacionn en unidad habitacional Poligono 108
[17] https://yucatan.quadratin.com.mx/principal/aprueban-revocar-la-concesion-a-la-planta-de-residuos-en-merida — Cabildo inicia revocacion de concesion de planta de residuos (2500 ton)
[18] https://merida.gob.mx/mejoraregulatoria/content/documents/residuos/reglamento.pdf — Reglamento de Limpia y Manejo de Residuos Solidos de Merida
[19] https://www.merida.gob.mx/sustentable/separacion-residuos-solidos.php — Merida: separacion de residuos solidos y composta
[20] https://www.yucatan.com.mx/merida/2026/02/26/suben-los-delitos-en-yucatan-y-se-duplican-los-ilicitos-patrimoniales-y-contra-la-vida-asi-cambio-el-top-ten.html — Yucatan +49.9% delitos enero 2026; robo cae al tercer lugar
[21] https://www.yucatan.com.mx/merida/2026/09/29/inseguridad-merida-jesus-carranza-robos-agresiones-predios-abandonados.html — Colonia Jesus Carranza: 7 anos de robos por predios abandonados
[22] https://www.poresto.com/yucatan/sucesos/2026/7/29/merida-entre-los-20-municipios-del-pais-con-mas-victimas-de-feminicidio-durante-el-primer-semestre-de-2026.html — Merida entre los 20 municipios con mas victimas deuğnel(Collectors 2026
[23] https://www.yucatan.com.mx/merida/2026/09/10/yucatan-sube-a-segundo-estado-mas-seguro-de-mexico.html — Yucatan sube a segundo estado mas seguro de Mexico
[24] https://www.lajornadamaya.mx/yucatan/267350/merida-aprueba-nuevo-plan-urbano-con-vision-hacia-2050 — PMOTDU Merida vision 2050 aprobado por unanimidad
[25] https://yucatanmagazine.com/merida-lands-on-airbnb-top-10-rental — Merida: 6,662 listings Airbnb (jun-sep 2025), 10o lugar nacional; push a regular
[26] https://yucatanmagazine.com/concrete-laden-north-is-3-degrees-hotter-than-the-rest-of-merida — Norte de Merida 3 grados mas caliente por concreto
[27] https://decide.merida.gob.mx/processes/disenatuciudad2026 — Presupuesto Participativo Disena tu Ciudad 2026 (Decidim)
[28] https://decide.merida.gob.mx/uploads/decidim/attachment/file/915/PropuestasGanadoras2025.pdf — Propuestas ganadoras del Presupuesto Participativo 2025 por distrito
[29] https://eltiempodeyucatan.com/abre-merida-registro-para-el-tercer-laboratorio-de-innovacion-social — Convocatoria 3er Laboratorio de Innovacion Social: IA etico, seguro, inclusivo
[30] https://www.eleconomista.com.mx/politica/rezago-educativo-mexico-niveles-registrados-entidad-federativa-20260517-813913.html — Yucatan entre las entidades con mayor rezago educativo
[31] https://educacion.yucatan.gob.mx/infopro/files/2025_1er_Trimestre_TID_SEGEY.pdf — SEGEY: linea base rezago 21.80%, meta 20.40%; TNE 60.96%
[32] https://www.yucatanmagazine.com/va-y-ven-buses-to-aguascalientes — Va y Ven: 10 autobuses transferidos a Aguascalientes
[33] https://www.inegi.org.mx/datosabiertos — INEGI datos abiertos
[34] https://www.inegi.org.mx/servicios/api_indicadores.html — INEGI API Banco de Indicadores
[35] https://weather-and-climate.com/average-monthly-Humidity-perc,merida-mx,Mexico — Merida humedad relativa mensual 63%-76%
[36] https://merida.gob.mx/finanzas/content/conac/2026/presupuesto_egresos_armonizado.pdf — Presupuesto de Egresos Armonizado Merida 2026
[37] https://transparenciayucatan.org.mx/DirectorioArt70.aspx — Transparencia Yucatan: obligaciones_art70
[38] https://www.poresto.com/yucatan/2026/6/25/ocho-de-cada-10-hogares-en-yucatan-cuentan-con-internet-persiste-brecha-digital-en-comunidades-rurales.html — 8 de cada 10 hogares en Yucatan con internet; brecha digital rural persiste

---

## Nota de verificación

Trece afirmaciones quedaron marcadas como NO VERIFICADO en el informe original. Ninguna de ellas es una cifra usada para sostener una recomendación: son datos que no se pudieron confirmar con fuente primaria y que están señalados para que no se citen como hechos.

## Notas relacionadas

* [[00 - Convocatoria|Convocatoria]]
* [[01 - Cronología y Preparación|Cronología y Preparación]]
* [[03 - Estrategia de Propuesta|Estrategia de Propuesta]]
