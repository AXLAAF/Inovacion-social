// Textos de la página en español y en maya yucateco.
// La traducción al maya es un borrador hecho con IA y publicado sin revisión de
// hablantes nativos, por decisión del equipo. Para corregirla, edita los textos
// en maya de este archivo; no hace falta tocar index.html ni app.js.
//
// page:     [HTML original en español, HTML en maya] de cada bloque de la página.
// attrs:    placeholder, aria-label y title.
// ui:       textos del simulador por clave.
// patterns: casos del catálogo en maya (el mensaje del estafador queda en español).
// motivo:   frases fijas con las que la API arma su explicación.
window.KANAN_I18N = {
 "page": [
  [
   "Kanan IA: guardianes contra la estafa digital",
   "Kanan IA: j-kanáano'ob ti' tuus digital"
  ],
  [
   "<span class=\"text-white fz-14 fw-600\">Menú</span>",
   "<span class=\"text-white fz-14 fw-600\">Menú</span>"
  ],
  [
   "<a href=\"#guardian\" class=\"nav__link\">Probar</a>",
   "<a href=\"#guardian\" class=\"nav__link\">Tumtej</a>"
  ],
  [
   "<a href=\"#como-usarlo\" class=\"nav__link\">Cómo usarlo</a>",
   "<a href=\"#como-usarlo\" class=\"nav__link\">Bix u meyaj</a>"
  ],
  [
   "<a href=\"#senales\" class=\"nav__link\">Señales</a>",
   "<a href=\"#senales\" class=\"nav__link\">Chíikulo'ob</a>"
  ],
  [
   "<a href=\"#que-hacer\" class=\"nav__link\">Qué hacer</a>",
   "<a href=\"#que-hacer\" class=\"nav__link\">Ba'ax a beetik</a>"
  ],
  [
   "<a href=\"#a-donde-acudir\" class=\"nav__link\">A quién llamar</a>",
   "<a href=\"#a-donde-acudir\" class=\"nav__link\">Máax a t'aanik</a>"
  ],
  [
   "<a href=\"#acompanamiento\" class=\"nav__link\">Acompañamiento</a>",
   "<a href=\"#acompanamiento\" class=\"nav__link\">Áantaj</a>"
  ],
  [
   "<a href=\"#privacidad\" class=\"nav__link\">Privacidad</a>",
   "<a href=\"#privacidad\" class=\"nav__link\">Ta'akbil</a>"
  ],
  [
   "¿Te están llamando ahora? Si hay una amenaza, cuelga y marca <a href=\"tel:911\">911</a>.",
   "¿Táan wa u t'aanikech walkila'? Wa ku sajakkunsikech, ch'ak le t'aano' yéetel t'aan <a href=\"tel:911\">911</a>."
  ],
  [
   "Qué hacer ante una llamada",
   "Ba'ax unaj a beetik yéetel jump'éel t'aan"
  ],
  [
   "«Abuelita, <mark class=\"sig sig--vinculo\">soy tu nieto</mark>. Tuve un accidente y cambié de número. <mark class=\"sig sig--secreto\">No le digas a mi mamá</mark>. Necesito que me <mark class=\"sig sig--dinero\">transfieras $8,200</mark> <mark class=\"sig sig--urgencia\">ahora</mark>.»",
   "«Chiich, <mark class=\"sig sig--vinculo\">teene' a wáabil</mark>. Tu yúuchten jump'éel accidente yéetel tin k'exaj in número. <mark class=\"sig sig--secreto\">Ma' a wa'alik ti' in na'</mark>. K'a'abéet <mark class=\"sig sig--dinero\">a túuxtik ten $8,200</mark> <mark class=\"sig sig--urgencia\">bejla'e'</mark>.»"
  ],
  [
   "Vínculo",
   "Láak'tsil"
  ],
  [
   "Secreto",
   "Ta'akbil"
  ],
  [
   "Dinero",
   "Taak'in"
  ],
  [
   "Urgencia",
   "Séebil"
  ],
  [
   "Llamada de ejemplo con la modalidad «nieto» con voz clonada, documentada en Yucatán. Para clonar una voz bastan unos 3 segundos de audio.",
   "Jump'éel ejemplo ti' u tuusil «áabil» yéetel u t'aan kopiarta'an, ila'an tu Yucatán. Ti' u kopiarta'al u t'aan juntúul máak, chéen k'a'abéet óoxp'éel segundo audio."
  ],
  [
   "Esa voz puede no ser tu nieto. Bastan 3 segundos de audio para copiarla.",
   "Je'el u béeytal ma' a wáabil le t'aano'. Chéen k'a'abéet 3 segundos audio ti' u kopiarta'al."
  ],
  [
   "Si te llega una llamada o un mensaje así, el Guardián de Kanan IA te ayuda a revisarlo antes de pagar. Le mandas una captura y te dice si se parece a una estafa, qué hacer y a quién llamar. Nunca te pide tu NIP ni tus datos bancarios.",
   "Wa ku k'uchul ti' teech jump'éel t'aan wa jump'éel ts'íib bey le je'ela', le Guardián ti' Kanan IA ku yáantikech a xak'altik ma'ili' a bo'otik. Ka túuxtik ti' jump'éel captura yéetel ku ya'alik teech wa bey jump'éel tuus, ba'ax unaj a beetik yéetel máax unaj a t'aanik. Mix bik'in ku k'áatik teech a NIP mix u datos a banco."
  ],
  [
   "Pruébalo con un caso real de Yucatán",
   "Tumtej yéetel jump'éel jaajil caso ti' Yucatán"
  ],
  [
   "Elige un caso o pega un mensaje que te llegó, y si quieres agrega una captura. El Guardián lo analiza, te muestra las señales de la trampa y te dice a quién llamar. Es una versión de prueba: lo que mandes se analiza en un servidor del proyecto, así que no escribas tu NIP, contraseñas ni datos de tu tarjeta.",
   "Yéey jump'éel caso wa ts'áa le ts'íib k'uch ti' teech; wa a k'áat, ts'áa xan jump'éel captura. Le Guardián ku xak'altik, ku ye'esik teech u chíikulo'ob le tuuso' yéetel ku ya'alik teech máax unaj a t'aanik. Lela' jump'éel tumtajil: ba'ax ka túuxtik ku xak'alta'al tu servidor le proyectoo', le beetik ma' a ts'íibtik a NIP, a contraseñas mix u datos a tarjeta."
  ],
  [
   "Casos del catálogo de Yucatán",
   "Casos ti' u catálogo Yucatán"
  ],
  [
   "«Nieto» con voz clonada",
   "«Áabil» yéetel u t'aan kopiarta'an"
  ],
  [
   "Secuestro virtual",
   "Secuestro ma' jaaj"
  ],
  [
   "Falsa promotora de Bienestar (Tizimín)",
   "Promotora ti' Bienestar ma' jaaj (Tizimín)"
  ],
  [
   "Duplicar la pensión (Mérida)",
   "Ka'atéen u pensión (Jo')"
  ],
  [
   "Robo de cuenta de WhatsApp",
   "U yóokol u cuenta WhatsApp"
  ],
  [
   "Falso cobro de la CFE",
   "U bo'olil CFE ma' jaaj"
  ],
  [
   "Mensaje legítimo (control)",
   "Jaajil ts'íib (control)"
  ],
  [
   "Otras respuestas del Guardián",
   "U láak' núukilo'ob le Guardián"
  ],
  [
   "Resultado",
   "Núuk"
  ],
  [
   "Analizando",
   "Táan u xak'altik"
  ],
  [
   "Relato incompleto",
   "Ma' chúuka'an tsikbal"
  ],
  [
   "Sin mensaje",
   "Mina'an ts'íib"
  ],
  [
   "Sin coincidencia",
   "Mina'an u keet"
  ],
  [
   "Escribió su NIP",
   "Tu ts'íibtaj u NIP"
  ],
  [
   "Mensaje recibido o lo que te dijeron por teléfono",
   "Ts'íib k'uch ti' teech wa ba'ax a'ala'ab teech tu teléfono"
  ],
  [
   "Captura de pantalla (opcional)",
   "Captura (wa a k'áat)"
  ],
  [
   "JPEG, PNG o WebP, hasta 8 MB. Manda solo la parte del mensaje sospechoso, no el chat completo.",
   "JPEG, PNG wa WebP, tak 8 MB. Chéen túuxt u xóot'il le ts'íib ka a tuklik tuus, ma' tuláakal le chat."
  ],
  [
   "<span class=\"text-white fz-16 fw-600 text-none\">Analizar mensaje</span>",
   "<span class=\"text-white fz-16 fw-600 text-none\">Xak'alt le ts'íibo'</span>"
  ],
  [
   "<span class=\"color-1n fz-16 fw-600 text-none\">Borrar</span>",
   "<span class=\"color-1n fz-16 fw-600 text-none\">Tup</span>"
  ],
  [
   "Palabra clave familiar",
   "U ta'akbil t'aan a láak'tsil"
  ],
  [
   "La que acordaste con tu familia",
   "Le ts'o'ok a wa'alik yéetel a láak'tsil"
  ],
  [
   "<strong>Regla de oro:</strong> aunque la voz suene igual a la de tu nieto o tu hijo, si te pide dinero con prisa o en secreto, cuelga y pide la palabra clave por otro medio.",
   "<strong>U jach k'a'anan:</strong> kex jach bey u t'aan a wáabil wa a paal, wa ku k'áatik teech taak'in séeb wa ta'akbil, ch'ak le t'aano' yéetel k'áat u ta'akbil t'aan tu láak' bej."
  ],
  [
   "Guardián de Kanan IA",
   "Guardián ti' Kanan IA"
  ],
  [
   "Prototipo de la app y la página web",
   "U tumtajil le app yéetel le página web"
  ],
  [
   "Tres pasos para revisar un mensaje antes de pagar",
   "Óoxp'éel xíimbal ti' u xak'alta'al jump'éel ts'íib ma'ili' a bo'otik"
  ],
  [
   "El Guardián de Kanan IA es una app para tu celular y una página web. Le muestras el mensaje que te preocupa y te dice si se parece a una estafa, qué hacer y a quién llamar.",
   "Le Guardián ti' Kanan IA jump'éel app ti' a celular yéetel jump'éel página web. Ka ye'esik ti' le ts'íib ku chi'ichnaktech yéetel ku ya'alik teech wa bey jump'éel tuus, ba'ax unaj a beetik yéetel máax unaj a t'aanik."
  ],
  [
   "<strong>Te llega algo raro</strong> <span>Un mensaje, una llamada o alguien en tu puerta que te pide dinero, tu tarjeta o un código.</span>",
   "<strong>Ku k'uchul ti' teech jump'éel ba'al jela'an</strong> <span>Jump'éel ts'íib, jump'éel t'aan wa juntúul máak tu joonajil a wotoch ku k'áatik teech taak'in, a tarjeta wa jump'éel código.</span>"
  ],
  [
   "<strong>Se lo mandas al Guardián</strong> <span>Tomas una captura de pantalla, copias el texto o reenvías el mensaje. Si fue una llamada, le cuentas qué te dijeron.</span>",
   "<strong>Ka túuxtik ti' le Guardián</strong> <span>Ka ch'a'ik jump'éel captura, ka copiartik le ts'íibo' wa ka ka'a túuxtik. Wa jump'éel t'aan, ka tsikbaltik ti' ba'ax a'ala'ab teech.</span>"
  ],
  [
   "<strong>Lees lo que te contesta</strong> <span>Qué tan riesgoso parece, qué señales encontró, qué hacer ahora y a quién llamar. Con letra grande y sin palabras técnicas.</span>",
   "<strong>Ka xokik u núuk</strong> <span>Bajux sajbe'entsil, ba'ax chíikulo'ob tu kaxtaj, ba'ax unaj a beetik walkila' yéetel máax unaj a t'aanik. Yéetel nojoch letra yéetel ma' talam t'aano'ob.</span>"
  ],
  [
   "Dónde lo encuentras",
   "Tu'ux ka kaxtik"
  ],
  [
   "En tu celular",
   "Ti' a celular"
  ],
  [
   "Como app. Solo pide los permisos que necesita para leer tus capturas.",
   "Bey app. Chéen ku k'áatik u permisos k'a'abéet ti' u xokik a capturas."
  ],
  [
   "En la página web",
   "Tu página web"
  ],
  [
   "Desde cualquier computadora o celular, sin instalar nada.",
   "Tu je'el máakalmáak computadora wa celular, ma' k'a'abéet a instalartik mix ba'al."
  ],
  [
   "Por WhatsApp",
   "Tu WhatsApp"
  ],
  [
   "Un número del DIF y la Policía Municipal donde te contesta una persona, no un programa. Ahí puedes preguntar, reportar un caso y recibir los avisos de tu colonia.",
   "Jump'éel número ti' DIF yéetel u Policía Municipal tu'ux ku núukik teech juntúul máak, ma' jump'éel programa. Ti' je'el u páajtal a k'áatik, a ts'áak ojéeltbil jump'éel caso yéetel a k'amik u ts'íibil a colonia."
  ],
  [
   "Lo que el Guardián no puede hacer",
   "Ba'ax ma' tu páajtal u beetik le Guardián"
  ],
  [
   "No sabe si un número de teléfono es real o falso.",
   "Ma' u yojel wa jaaj wa ma' jaaj jump'éel número teléfono."
  ],
  [
   "No puede confirmar que quien sale en la foto sea quien dice ser.",
   "Ma' tu páajtal u ya'alik wa le máax ku chíikpajal tu foto leti' le máax ku ya'aliko'."
  ],
  [
   "No llama a nadie por ti. Tú decides si llamas y a quién.",
   "Ma' tu t'aanik mix máak ta wo'olal. Teech ka wa'alik wa ka t'aan yéetel máax."
  ],
  [
   "Nunca te va a decir «es seguro». Siempre te va a pedir que lo compruebes por otro medio.",
   "Mix bik'in bíin u ya'al teech «mina'an sajbe'entsil». Mantats' bíin u k'áat teech ka xak'altik tu láak' bej."
  ],
  [
   "Toda estafa usa alguna de estas cuatro trampas",
   "Tuláakal tuus ku meyajtik jump'éel ti' le kanp'éel trampa'oba'"
  ],
  [
   "Los estafadores cambian de disfraz, pero no de receta. Si un mensaje junta dos o más de estas piezas, detente antes de hacer cualquier cosa.",
   "Le j-tuuso'obo' ku k'exik u nook'o'ob, ba'ale' ma' u bix u beetiko'ob. Wa jump'éel ts'íib ku much'ik ka'ap'éel wa asab ya'ab ti' le xóot'ilo'oba', wa'alen ma'ili' a beetik mix ba'al."
  ],
  [
   "Dice ser alguien de confianza",
   "Ku ya'alik leti' juntúul máak a k'ajóol"
  ],
  [
   "Tu nieto, tu hijo, el banco, Bienestar o la CFE.",
   "A wáabil, a paal, le banco, Bienestar wa le CFE."
  ],
  [
   "Te pide guardar el secreto",
   "Ku k'áatik teech a ta'akik"
  ],
  [
   "«No le digas a nadie», «no cuelgues», «esto queda entre nosotros».",
   "«Ma' a wa'alik ti' mix máak», «ma' a ch'akik le t'aano'», «chéen to'on k ojel»."
  ],
  [
   "Te pide dinero o datos",
   "Ku k'áatik teech taak'in wa datos"
  ],
  [
   "Una transferencia, un depósito, tu tarjeta, tu NIP o un código.",
   "Jump'éel transferencia, jump'éel depósito, a tarjeta, a NIP wa jump'éel código."
  ],
  [
   "Te apura",
   "Ku séebkunsikech"
  ],
  [
   "«Es ahora», «te cortan la luz en 30 minutos», «se bloquea hoy».",
   "«Bejla'e'», «bíin u tu'upul a luz ichil 30 minutos», «bíin u k'aalal bejla'e'»."
  ],
  [
   "Así están engañando en Mérida y Yucatán",
   "Bey u tuusiko'ob máak tu Jo' yéetel tu Yucatán"
  ],
  [
   "Alguien con la voz de tu nieto dice que tuvo un accidente, que cambió de número y que necesita dinero sin que nadie se entere.",
   "Juntúul máak yéetel u t'aan a wáabil ku ya'alik yaan u accidente, tu k'exaj u número yéetel k'a'abéet ti' taak'in, ma' u yojéelta'al tumen mix máak."
  ],
  [
   "Te dicen que tienen a un familiar y no te dejan colgar para que no puedas comprobar que está bien. Cuelga y marca 911.",
   "Ku ya'aliko'ob teech yaan ti'ob juntúul a láak'tsil yéetel ma' tu cha'iko'ob a ch'akik le t'aano' ti' ma' u páajtal a wilik wa ma'alob yaan. Ch'ak le t'aano' yéetel t'aan 911."
  ],
  [
   "Falsa promotora de Bienestar",
   "Promotora ti' Bienestar ma' jaaj"
  ],
  [
   "Llega a tu casa a «actualizar» tu tarjeta de pensión, se la lleva y le toma foto a tu NIP. Pasó en Tizimín en mayo de 2026.",
   "Ku k'uchul ta wotoch ti' u «túumbenkunsik» a tarjeta pensión, ku bisik yéetel ku ch'a'ak u foto a NIP. Úuch tu Tizimín tu mayo 2026."
  ],
  [
   "Duplicar la pensión",
   "Ka'atéen u pensión"
  ],
  [
   "Te piden tu celular cinco minutos para un «trámite» y sacan un crédito a tu nombre. Pasó en Mérida en marzo de 2026.",
   "Ku k'áatiko'ob teech a celular jo'op'éel minuto ti' jump'éel «trámite» yéetel ku jóok'siko'ob jump'éel crédito tu k'aaba'. Úuch tu Jo' tu marzo 2026."
  ],
  [
   "Robo de WhatsApp",
   "U yóokol WhatsApp"
  ],
  [
   "Te piden un código de 6 dígitos que te llegó por mensaje. Con ese código se quedan con tu cuenta y piden dinero a tus contactos.",
   "Ku k'áatiko'ob teech jump'éel código ti' 6 números k'uch ti' teech tu ts'íib. Yéetel le códigoa' ku p'áatalo'ob yéetel a cuenta yéetel ku k'áatiko'ob taak'in ti' a contactos."
  ],
  [
   "Amenazan con cortarte la luz si no depositas a una cuenta personal. La CFE no cobra así.",
   "Ku ya'aliko'ob bíin u tu'upul a luz wa ma' ta ts'áaj taak'in tu cuenta juntúul máak. Le CFE ma' bey u k'áatik u bo'olil."
  ],
  [
   "Si te pasó, no es tu culpa. En Yucatán el fraude creció 143&nbsp;% en un año y casi nadie lo denuncia. Estos engaños están hechos para funcionar con cualquiera.",
   "Wa úuch teech, ma' a si'ipil. Tu Yucatán le tuus ya'abchaj 143&nbsp;% ichil jump'éel ja'ab yéetel ma' ya'ab máak ku ts'áak ojéeltbil. Le tuuso'oba' beeta'an ti' u meyaj yéetel je'el máaxake'."
  ],
  [
   "Cuelga, verifica y avisa",
   "Ch'ak, xak'alt yéetel a'al"
  ],
  [
   "Funciona aunque la voz suene idéntica. Nadie que te quiera se va a enojar porque cuelgues.",
   "Ku meyaj kex jach bey u t'aan. Mix máak ku yaabiltikech bíin u p'u'ujul tu yo'olal a ch'akik le t'aano'."
  ],
  [
   "<strong>Cuelga</strong> <span>No des nombres ni datos. Si te amenazan, marca 911.</span>",
   "<strong>Ch'ak le t'aano'</strong> <span>Ma' a ts'áak k'aaba'ob mix datos. Wa ku sajakkunsikech, t'aan 911.</span>"
  ],
  [
   "<strong>Verifica por otro medio</strong> <span>Llama tú al número que ya tenías guardado y pide la palabra clave de tu familia.</span>",
   "<strong>Xak'alt tu láak' bej</strong> <span>T'aan teech ti' le número ts'o'ok a k'amik ka'achij yéetel k'áat u ta'akbil t'aan a láak'tsil.</span>"
  ],
  [
   "<strong>Avisa</strong> <span>Cuéntale a tu contacto de confianza lo que pasó y repórtalo.</span>",
   "<strong>A'al</strong> <span>Tsikbalt ti' máax a k'ajóol ba'ax úuch yéetel ts'áa ojéeltbil.</span>"
  ],
  [
   "Acuerda una palabra clave con tu familia",
   "Ts'áa a t'aan yéetel a láak'tsil ti' jump'éel ta'akbil t'aan"
  ],
  [
   "Elijan una palabra que solo ustedes sepan. Si alguien te llama con la voz de un familiar y te pide dinero, pídele la palabra. Un estafador puede copiar una voz, pero no sabe su palabra. Tú decides con quién la compartes.",
   "Yéeyex jump'éel t'aan chéen te'ex a wojelex. Wa juntúul máak ku t'aanikech yéetel u t'aan juntúul a láak'tsil yéetel ku k'áatik teech taak'in, k'áat ti' le ta'akbil t'aano'. Juntúul j-tuus je'el u páajtal u kopiartik jump'éel t'aan, ba'ale' ma' u yojel a ta'akbil t'aan. Teech ka wa'alik yéetel máax ka t'oxik."
  ],
  [
   "Recuerda la regla de los tres no",
   "K'a'ajs u a'almajt'aanil le óoxp'éel ma'"
  ],
  [
   "Nadie te pide tu tarjeta, tu NIP ni tu contraseña. Ni el banco, ni el gobierno, ni tu familia. Si te los piden, es una trampa.",
   "Mix máak ku k'áatik teech a tarjeta, a NIP mix a contraseña. Mix le banco, mix le gobierno, mix a láak'tsil. Wa ku k'áatiko'ob teech, jump'éel tuus."
  ],
  [
   "A quién llamar según lo que te pasó",
   "Máax unaj a t'aanik yo'olal ba'ax úuch teech"
  ],
  [
   "El Guardián no puede recuperar tu dinero ni perseguir al estafador, pero sí te dice quién puede. Llegas con tu captura y con el caso ya explicado.",
   "Le Guardián ma' tu páajtal u suutik a taak'in mix u ch'a'ak u yóok'ol le j-tuuso', ba'ale' ku ya'alik teech máax je'el u páajtal. Ka k'uchul yéetel a captura yéetel le caso ts'o'ok u tsoolol."
  ],
  [
   "Te amenazan, te dicen que tienen a un familiar o te piden ir a depositar",
   "Ku sajakkunsikech, ku ya'aliko'ob yaan ti'ob juntúul a láak'tsil wa ku k'áatiko'ob ka xi'ikech ts'áak taak'in"
  ],
  [
   "Cuelga y marca. No esperes a analizar el mensaje.",
   "Ch'ak le t'aano' yéetel t'aan. Ma' a pa'atik u xak'alta'al le ts'íibo'."
  ],
  [
   "Ya perdiste dinero por un fraude",
   "Ts'o'ok a sa'atik taak'in tu yo'olal jump'éel tuus"
  ],
  [
   "Fiscalía General del Estado, Unidad de Delitos Informáticos y Cibernéticos: <a href=\"tel:9999303250,41248\">999 930 3250, ext. 41248</a>",
   "Fiscalía General del Estado, Unidad de Delitos Informáticos y Cibernéticos: <a href=\"tel:9999303250,41248\">999 930 3250, ext. 41248</a>"
  ],
  [
   "Recibe la denuncia e investiga. Lleva tu captura de pantalla.",
   "Ku k'amik le denuncia yéetel ku xak'altik. Bis a captura."
  ],
  [
   "Hay cargos que no reconoces en tu tarjeta o tu cuenta",
   "Yaan bo'olo'ob ma' a k'ajóol tu tarjeta wa tu cuenta"
  ],
  [
   "CONDUSEF, en su Unidad de Atención en Mérida",
   "CONDUSEF, tu Unidad de Atención tu Jo'"
  ],
  [
   "Presenta una reclamación para recuperar tu dinero.",
   "Ts'áa jump'éel reclamación ti' u suuta'al a taak'in."
  ],
  [
   "Sacaron un préstamo o un crédito a tu nombre",
   "Tu jóok'sajo'ob jump'éel préstamo wa crédito tu k'aaba'"
  ],
  [
   "CONDUSEF y la Fiscalía",
   "CONDUSEF yéetel le Fiscalía"
  ],
  [
   "El préstamo fantasma es delito: la CONDUSEF recupera y la Fiscalía investiga.",
   "Le préstamo ma' jaaj jump'éel si'ipil: le CONDUSEF ku suutik, le Fiscalía ku xak'altik."
  ],
  [
   "Te ofrecen o te piden algo a nombre de un programa social",
   "Ku ts'áako'ob wa ku k'áatiko'ob teech ba'al tu k'aaba' jump'éel programa social"
  ],
  [
   "El DIF o la oficina del programa",
   "Le DIF wa u oficina le programa"
  ],
  [
   "Confirma si el apoyo existe y si los requisitos son reales.",
   "Xak'alt wa yaan le áantaj yéetel wa jaaj le requisitos."
  ],
  [
   "Te piden tu NIP o tu tarjeta, aunque todavía no pierdes nada",
   "Ku k'áatiko'ob teech a NIP wa a tarjeta, kex ma' a sa'atmaj mix ba'al"
  ],
  [
   "Tu banco, al número impreso en tu tarjeta",
   "A banco, ti' le número ts'íibta'an tu tarjeta"
  ],
  [
   "Pide que la congelen. Nunca llames al número que te escribió.",
   "K'áat ka u k'aalo'ob. Mix bik'in a t'aanik le número ts'íibt teech."
  ],
  [
   "La misma trampa se repite en tu colonia",
   "Le tuus ku ka'a beeta'al tu colonia"
  ],
  [
   "Vecinos Vigilantes del Ayuntamiento",
   "Vecinos Vigilantes ti' u Ayuntamiento"
  ],
  [
   "Repórtala para que se avise a tu zona.",
   "Ts'áa ojéeltbil ti' u ts'a'abal ojéeltbil tu kaajil."
  ],
  [
   "Necesitas hablar con alguien ahora",
   "K'a'abéet a t'aan yéetel juntúul máak walkila'"
  ],
  [
   "El número de WhatsApp del DIF y la Policía Municipal",
   "U número WhatsApp ti' DIF yéetel u Policía Municipal"
  ],
  [
   "Te contesta una persona, no un programa.",
   "Ku núukik teech juntúul máak, ma' jump'éel programa."
  ],
  [
   "Para denunciar de forma anónima, marca el <a href=\"tel:089\" class=\"text-link\">089</a>.",
   "Ti' a ts'áak denuncia ma' ojéela'an a k'aaba', t'aan <a href=\"tel:089\" class=\"text-link\">089</a>."
  ],
  [
   "No tienes que hacerlo solo",
   "Ma' k'a'abéet a beetik chéen tu juunal"
  ],
  [
   "Además del Guardián, Kanan IA acompaña a las personas mayores y a sus familias en su colonia, en el DIF y en la escuela de sus nietos.",
   "Ka'aj tu yéetel le Guardián, Kanan IA ku yáantik nucuch máako'ob yéetel u láak'tsilo'ob tu colonia, tu DIF yéetel tu escuela u áabilo'ob."
  ],
  [
   "Talleres para personas mayores",
   "Talleres ti' nucuch máako'ob"
  ],
  [
   "En los clubes y sedes del DIF practicas con un simulador cómo suena una llamada falsa y qué hacer en ese momento. Son cuatro sesiones y un repaso.",
   "Tu clubes yéetel tu sedes DIF ka tumtik yéetel jump'éel simulador bix u yuuba'al jump'éel t'aan ma' jaaj yéetel ba'ax unaj a beetik. Kanp'éel sesión yéetel jump'éel ka'a xook."
  ],
  [
   "Un guardián joven a tu lado",
   "Juntúul táankelem j-kanan ta tséel"
  ],
  [
   "Jóvenes de servicio social acompañan a las personas mayores del programa. Son a quien llamas cuando algo no te cuadra. No piden datos ni entran a tus cuentas.",
   "Táankelem máako'ob ti' servicio social ku bin yéetel nucuch máako'ob ti' le programa. Leti'ob ka t'aanik ken yaanak ba'al ma' u na'atikech. Ma' tu k'áatiko'ob datos mix ku yokolo'ob ti' a cuentas."
  ],
  [
   "Tus nietos aprenden en la escuela",
   "A wáabilo'ob ku kanko'ob tu escuela"
  ],
  [
   "En primaria, secundaria y preparatoria aprenden a reconocer la trampa, y llegan a casa con una tarjeta y la idea de acordar una palabra clave.",
   "Tu primaria, secundaria yéetel preparatoria ku kaniko'ob u k'ajóolto'ob le tuus, yéetel ku k'uchulo'ob tu yotoch yéetel jump'éel tarjeta yéetel u tukul u ts'áako'ob u t'aan ti' jump'éel ta'akbil t'aan."
  ],
  [
   "Avisos de tu colonia",
   "U ts'íibil a colonia"
  ],
  [
   "Vecinos Vigilantes avisa cuando una trampa se repite en tu zona, por ejemplo llamadas de falso cobro de la CFE. Nunca se publica quién ni en qué casa.",
   "Vecinos Vigilantes ku ts'áak ojéeltbil ken u ka'a beeta'al jump'éel tuus tu kaajil, je'ex t'aano'ob ti' u bo'olil CFE ma' jaaj. Mix bik'in ku ts'a'abal ojéeltbil máax mix tu'ux najil."
  ],
  [
   "El taller también se da gratis en escuelas, centros de salud, unidades de medicina familiar y comisarías.",
   "Le taller ku ts'a'abal xan mix bo'olbil tu escuelas, centros de salud, unidades de medicina familiar yéetel comisarías."
  ],
  [
   "«¿Y si se equivoca?» Lo peor que pasa es que verifiques dos veces.",
   "«¿Ba'ax ku yúuchul wa ku sa'atal?» Le asab k'aas leti' ka xak'altik ka'atéen."
  ],
  [
   "El Guardián nunca mueve tu dinero, nunca bloquea nada y nunca denuncia por ti. Siempre te deja la última palabra.",
   "Le Guardián mix bik'in ku péeksik a taak'in, mix bik'in ku k'aalik mix ba'al yéetel mix bik'in ku ts'áak denuncia ta wo'olal. Mantats' teech ka wa'alik u ts'ook t'aan."
  ],
  [
   "Nunca te pide tu NIP",
   "Mix bik'in ku k'áatik teech a NIP"
  ],
  [
   "Ni contraseñas ni datos bancarios. Si alguien te los pide en su nombre, es una trampa.",
   "Mix contraseñas mix u datos a banco. Wa juntúul máak ku k'áatik teech tu k'aaba', jump'éel tuus."
  ],
  [
   "No guarda tus capturas",
   "Ma' tu much'ik a capturas"
  ],
  [
   "Las lee y las borra. Si prefieres, puedes escribir el texto en lugar de mandar la imagen.",
   "Ku xokik yéetel ku tupik. Wa a k'áat, je'el u páajtal a ts'íibtik le ts'íib ti' u k'eexil a túuxtik le oochelo'."
  ],
  [
   "Guarda tus mensajes 30 días como máximo",
   "Ku much'ik a ts'íibo'ob 30 k'iin, ma' asab ya'ab"
  ],
  [
   "Y no los usa para entrenar programas de otras empresas. No es anónimo: recibe tu número y lo que le mandas.",
   "Yéetel ma' tu k'a'abéetkunsik ti' u ka'ansik programas ti' u láak' empresas. Ma' ta'akbil: ku k'amik a número yéetel ba'ax ka túuxtik."
  ],
  [
   "No bloquea nada",
   "Ma' tu k'aalik mix ba'al"
  ],
  [
   "Ni llamadas, ni enlaces, ni tarjetas. Esa decisión es tuya.",
   "Mix t'aano'ob, mix enlaces, mix tarjetas. Teech ka wa'alik."
  ],
  [
   "No denuncia por ti",
   "Ma' tu ts'áak denuncia ta wo'olal"
  ],
  [
   "Ni marca a nadie como estafador. Denunciar es tu decisión.",
   "Mix ku ya'alik ti' mix máak j-tuus. Ts'áak denuncia, teech ka wa'alik."
  ],
  [
   "No llama a nadie por su cuenta",
   "Ma' tu t'aanik mix máak tu juunal"
  ],
  [
   "Ni siquiera a tu contacto de confianza, si tú no se lo pides.",
   "Mix ti' máax a k'ajóol, wa ma' ta k'áataj ti'."
  ],
  [
   "No te rastrea",
   "Ma' tu ch'úuktikech"
  ],
  [
   "La página no usa cookies de seguimiento y la app solo pide los permisos que necesita.",
   "Le página ma' tu k'a'abéetkunsik cookies ti' u ch'úuktikech yéetel le app chéen ku k'áatik u permisos k'a'abéet ti'."
  ],
  [
   "En WhatsApp te contestan personas",
   "Tu WhatsApp ku núukik teech máako'ob"
  ],
  [
   "Gente del DIF y de la Policía Municipal, no un programa.",
   "Máako'ob ti' DIF yéetel ti' u Policía Municipal, ma' jump'éel programa."
  ],
  [
   "Al programa lo supervisa un comité donde participan personas mayores y jóvenes guardianes, junto con el DIF y la Policía Municipal.",
   "Le programa ku xak'alta'al tumen jump'éel comité tu'ux yaan nucuch máako'ob yéetel táankelem j-kanano'ob, yéetel le DIF yéetel u Policía Municipal."
  ],
  [
   "Qué hacer ante una llamada sospechosa",
   "Ba'ax unaj a beetik yéetel jump'éel t'aan ka a tuklik tuus"
  ],
  [
   "<strong>Cuelga</strong><span>Aunque la voz suene igual a la de tu familiar. Nadie de confianza se enoja porque cuelgues.</span>",
   "<strong>Ch'ak le t'aano'</strong><span>Kex jach bey u t'aan a láak'tsil. Mix máak a k'ajóol ku p'u'ujul tu yo'olal a ch'akik.</span>"
  ],
  [
   "<strong>Verifica por otro medio</strong><span>Llama tú al número que ya tenías guardado y pide la palabra clave familiar.</span>",
   "<strong>Xak'alt tu láak' bej</strong><span>T'aan teech ti' le número ts'o'ok a k'amik ka'achij yéetel k'áat u ta'akbil t'aan a láak'tsil.</span>"
  ],
  [
   "<strong>Avisa</strong><span>Cuéntale a tu contacto de confianza o a tu Guardián Kanan lo que pasó.</span>",
   "<strong>A'al</strong><span>Tsikbalt ti' máax a k'ajóol wa ti' a Guardián Kanan ba'ax úuch.</span>"
  ],
  [
   "Si te amenazan o te dicen que tienen a un familiar, marca el <a href=\"tel:911\">911</a>. Para denunciar de forma anónima, el <a href=\"tel:089\">089</a>.",
   "Wa ku sajakkunsikech wa ku ya'aliko'ob yaan ti'ob juntúul a láak'tsil, t'aan <a href=\"tel:911\">911</a>. Ti' a ts'áak denuncia ma' ojéela'an a k'aaba', <a href=\"tel:089\">089</a>."
  ],
  [
   "Accesibilidad",
   "Ti' u yila'al ma'alob"
  ],
  [
   "Tamaño de letra y contraste de la página.",
   "U nojochil letra yéetel u contraste le página."
  ],
  [
   "Normal",
   "Suuk"
  ],
  [
   "Grande",
   "Nojoch"
  ],
  [
   "Muy grande",
   "Jach nojoch"
  ],
  [
   "Alto contraste",
   "Asab contraste"
  ],
  [
   "Subrayar enlaces",
   "Chíikbes le enlaces"
  ],
  [
   "Propuesta del Tercer Laboratorio de Innovación Social de Mérida, 2026. Eje de inteligencia artificial.",
   "U tukul ti' u Yóox Laboratorio de Innovación Social tu Jo', 2026. U jaatsil inteligencia artificial."
  ],
  [
   "Documento de trabajo del equipo, de uso educativo.",
   "U ju'unil u meyaj le múuch'kabilo', ti' kaambal."
  ],
  [
   "Probar el Guardián",
   "Tumtej le Guardián"
  ],
  [
   "Qué hacer si te llaman",
   "Ba'ax unaj a beetik wa ku t'aanikech"
  ]
 ],
 "attrs": {
  "Secciones de la página": "U jaatsilo'ob le página",
  "Las cuatro piezas del engaño en esta llamada": "Le kanp'éel xóot'il u tuus ti' le t'aana'",
  "Pega aquí el mensaje sospechoso o cuenta qué te dijeron en la llamada": "Ts'áa way le ts'íib ka a tuklik tuus wa tsikbalt ba'ax a'ala'ab teech tu t'aan",
  "Cerrar": "K'al",
  "Accesibilidad": "Ti' u yila'al ma'alob",
  "Tamaño de letra y contraste": "U nojochil letra yéetel contraste",
  "Ir al simulador del Guardián": "Xen ti' u simulador le Guardián",
  "Idioma": "T'aan"
 },
 "ui": {
  "es": {
   "badge.loading": "Analizando…",
   "thinking.title": "El Guardián está pensando",
   "thinking.doneTitle": "El Guardián terminó de revisar",
   "thinking.done": "Listo, ya tengo tu resultado.",
   "thinking.sr": "Analizando tu mensaje. Toma unos segundos.",
   "thinking.step1": "Leyendo tu mensaje…",
   "thinking.step1Image": "Leyendo tu captura de pantalla…",
   "thinking.step2": "Buscando señales de urgencia, secreto y dinero…",
   "thinking.step3": "Comparando con casos reales de Yucatán…",
   "thinking.step4": "Preparando qué hacer y a quién llamar…",
   "btn.cancel": "Cancelar",
   "imageError.badge": "Revisa la imagen",
   "imageError.text": "La imagen debe ser JPEG, PNG o WebP y pesar menos de 8 MB.",
   "serviceError.badge": "Sin resultado",
   "serviceError.400": "No pude leer el mensaje o la imagen. Revisa que el texto no esté vacío y que la imagen sea JPEG, PNG o WebP.",
   "serviceError.other": "El servicio de análisis no respondió. Intenta de nuevo en unos minutos.",
   "serviceError.meanwhile": "Mientras tanto: si te piden dinero con prisa o en secreto, cuelga y verifica por otro medio.",
   "serviceError.retry": "Intentar de nuevo",
   "empty.badge": "Esperando mensaje",
   "empty.hello": "Hola, soy el Guardián de Kanan IA.",
   "empty.before": "<strong>Antes de empezar:</strong> nunca te pediré datos bancarios, NIP ni contraseñas. Guardo tus mensajes 30 días como máximo, y las capturas de pantalla las leo y las descarto.",
   "empty.ask": "Pega el mensaje que te preocupa o cuéntame qué te dijeron por teléfono. En la app también puedes mandarme una captura de pantalla.",
   "empty.sample": "Probar con el ejemplo del «nieto»",
   "error.badge": "Datos bancarios detectados",
   "error.title": "Tu mensaje incluye datos bancarios",
   "error.body": "Parece que escribiste un <strong>NIP, una contraseña o un número de tarjeta</strong>. El Guardián no guarda ni analiza claves, y nadie de confianza te las pedirá por mensaje.",
   "error.ask": "Borra esos números y cuéntame solo lo que te pidieron.",
   "error.btn": "Borrar los datos y analizar",
   "partial.badge": "Relato incompleto",
   "partial.received": "Mensaje recibido",
   "partial.sample": "«Me marcaron de un número desconocido diciendo que…»",
   "partial.title": "Me falta información para darte un resultado",
   "partial.body": "Ya sé que te llamaron de un número que no conoces. ¿También te pidieron dinero con prisa, que guardaras el secreto o algún código?",
   "partial.meanwhile": "Mientras tanto, <strong>no transfieras dinero y pide la palabra clave «{keyword}»</strong>.",
   "partial.complete": "Completar el relato",
   "partial.call089": "Llamar al 089",
   "nomatch.badge": "Sin coincidencia",
   "nomatch.sample": "«Hola, ¿ya llegaste? Avísame cuando estés en la casa.»",
   "nomatch.title": "No coincide con ninguna modalidad del catálogo",
   "nomatch.body1": "No pide dinero, no pide secreto y no dice hablar en nombre de un banco, del gobierno o de un familiar. Prefiero decírtelo así que inventar un patrón que no está.",
   "nomatch.body2": "Eso no significa que sea seguro: no puedo saber quién lo escribió. Si no reconoces el número, <strong>pregunta quién es antes de responder nada más</strong>, o consúltalo con tu contacto de confianza.",
   "nomatch.back": "Volver al caso",
   "success.whatIChecked": "Lo que revisé",
   "success.signalsFound": "Señales que encontré",
   "success.whyLegit": "Por qué parece legítimo:",
   "success.whyCareful": "Por qué tener cuidado:",
   "success.whatNow": "Qué hacer ahora:",
   "success.callTrusted": "Llamar a mi contacto de confianza",
   "success.notFraud": "Esto no es un fraude",
   "success.fallback": "Sin conexión con el servicio de análisis: este es el resultado de ejemplo del catálogo.",
   "success.autoNote": "Análisis automático. Puede equivocarse: ante la duda, verifica por otro medio.",
   "success.motivoSpanishNote": "",
   "feedback.calling": "<strong>Llamando a tu contacto de confianza.</strong> Le compartimos un resumen de lo que recibiste. Cuando conteste, pídele la palabra clave: <strong>«{keyword}»</strong>.",
   "feedback.corrected": "<strong>Corrección registrada.</strong> Gracias. El Guardián nunca bloquea llamadas ni mensajes; tu reporte ayuda al Comité Kanan a reducir las falsas alarmas.",
   "api.titleText": "Tu mensaje",
   "api.titleImage": "Tu captura de pantalla",
   "api.imagePrefix": "Captura de pantalla: ",
   "api.badgeHigh": "Riesgo alto: {type}",
   "api.badgeDoubt": "Dudoso: verifica por otro medio",
   "api.badgeLow": "Sin señales claras",
   "api.noDominant": "No hay una sola señal dominante; revisa el mensaje completo",
   "api.noStrong": "No encontré señales fuertes de estafa",
   "api.sender": "Datos del remitente que aparecen: ",
   "api.type.phishing_logistico": "paquetería falsa",
   "api.type.banco": "suplantación de banco",
   "api.type.extorsion": "extorsión",
   "api.type.empleo": "empleo falso",
   "api.type.otro": "otro engaño",
   "api.type.no_es_estafa": "sin trampa",
   "api.signal.urgencia": "Te apura",
   "api.signal.pide_dinero": "Pide dinero o datos de pago",
   "api.signal.enlace_enganoso": "Trae un enlace engañoso",
   "api.channel.extorsion": "Cuelga y no deposites. Si te amenazan o te dicen que tienen a un familiar, marca al 911. Después llama tú a tu familiar al número que ya tenías.",
   "api.channel.banco": "No des datos ni códigos. Llama a tu banco al número impreso en tu tarjeta. Si ya hubo cargos que no reconoces, acude a la CONDUSEF.",
   "api.channel.phishing_logistico": "No abras el enlace ni pagues. Si esperas un paquete, revisa el envío en la página oficial de la paquetería.",
   "api.channel.empleo": "No pagues por un trabajo ni mandes tus documentos. Un empleo real no te cobra por contratarte.",
   "api.channel.no_es_estafa": "No encontré una trampa, pero el Guardián nunca dice que algo es seguro. Si te piden dinero o datos, verifica por otro medio.",
   "api.channel.otro": "No respondas ni pagues. Verifica por otro medio y consulta a tu contacto de confianza."
  },
  "yua": {
   "badge.loading": "Táan u xak'altik…",
   "thinking.title": "Le Guardián táan u tuklik",
   "thinking.doneTitle": "Le Guardián ts'o'ok u xak'altik",
   "thinking.done": "Ts'o'ok, yaan ten a núuk.",
   "thinking.sr": "Táan u xak'altik a ts'íib. Ku xáantal jayp'éel segundo.",
   "thinking.step1": "Táan u xokik a ts'íib…",
   "thinking.step1Image": "Táan u xokik a captura…",
   "thinking.step2": "Táan u kaxtik chíikulo'ob ti' séebil, ta'akbil yéetel taak'in…",
   "thinking.step3": "Táan u ketik yéetel jaajil casos ti' Yucatán…",
   "thinking.step4": "Táan u tsolik ba'ax unaj a beetik yéetel máax unaj a t'aanik…",
   "btn.cancel": "Wa'atal",
   "imageError.badge": "Xak'alt le oochelo'",
   "imageError.text": "Le oochel unaj u yantal JPEG, PNG wa WebP yéetel ma' u asab al ti' 8 MB.",
   "serviceError.badge": "Mina'an núuk",
   "serviceError.400": "Ma' tin páajtal in xokik le ts'íib wa le oochelo'. Xak'alt wa yaan ba'al ts'íibta'an yéetel wa le oochel JPEG, PNG wa WebP.",
   "serviceError.other": "Le servicio ti' xak'al ma' tu núukaj. Ka'a tumtej ichil jayp'éel minuto.",
   "serviceError.meanwhile": "Tu yóok'ol le je'ela': wa ku k'áatiko'ob teech taak'in séeb wa ta'akbil, ch'ak le t'aano' yéetel xak'alt tu láak' bej.",
   "serviceError.retry": "Ka'a tumtej",
   "empty.badge": "Táan u pa'atik ts'íib",
   "empty.hello": "Bix a beel, teene' u Guardián Kanan IA.",
   "empty.before": "<strong>Ma'ili' k káajal:</strong> mix bik'in bíin in k'áat teech u datos a banco, NIP mix contraseñas. Kin much'ik a ts'íibo'ob 30 k'iin, ma' asab ya'ab, yéetel le capturas kin xokik yéetel kin tupik.",
   "empty.ask": "Ts'áa le ts'íib ku chi'ichnaktech wa tsikbalt ten ba'ax a'ala'ab teech tu teléfono. Ti' le app je'el u páajtal xan a túuxtik ten jump'éel captura.",
   "empty.sample": "Tumtej yéetel u ejemplo «áabil»",
   "error.badge": "Yaan u datos banco",
   "error.title": "A ts'íib yaan u datos banco",
   "error.body": "Bey u yila'al ta ts'íibtaj jump'éel <strong>NIP, jump'éel contraseña wa u número jump'éel tarjeta</strong>. Le Guardián ma' tu much'ik mix tu xak'altik claves, yéetel mix máak a k'ajóol bíin u k'áat teech tu ts'íib.",
   "error.ask": "Tup le números yéetel chéen tsikbalt ten ba'ax k'áata'ab teech.",
   "error.btn": "Tup le datos yéetel xak'alt",
   "partial.badge": "Ma' chúuka'an tsikbal",
   "partial.received": "Ts'íib k'uch",
   "partial.sample": "«Tu t'aanajen jump'éel número ma' in k'ajóol, ku ya'alik…»",
   "partial.title": "K'a'abéet ten asab ba'al ti' in ts'áak teech jump'éel núuk",
   "partial.body": "In wojel t'aana'abech tumen jump'éel número ma' a k'ajóol. ¿K'áata'ab xan teech taak'in séeb, ka a ta'ak wa jump'éel código?",
   "partial.meanwhile": "Tu yóok'ol le je'ela', <strong>ma' a túuxtik taak'in yéetel k'áat le ta'akbil t'aan «{keyword}»</strong>.",
   "partial.complete": "Chukbes le tsikbalo'",
   "partial.call089": "T'aan 089",
   "nomatch.badge": "Mina'an u keet",
   "nomatch.sample": "«Bix a beel, ¿ts'o'ok wa a k'uchul? A'al ten ken yanakech ta wotoch.»",
   "nomatch.title": "Mina'an u keet yéetel mix jump'éel tuus ti' le catálogo",
   "nomatch.body1": "Ma' tu k'áatik taak'in, ma' tu k'áatik ta'akbil yéetel ma' tu ya'alik ku t'aan tu k'aaba' jump'éel banco, le gobierno wa juntúul láak'tsil. Asab ma'alob in wa'alik teech bey ti' in tukultik jump'éel patrón mina'an.",
   "nomatch.body2": "Ma' u k'áat u ya'al mina'an sajbe'entsil: ma' in wojel máax ts'íibtik. Wa ma' a k'ajóol le número, <strong>k'áat máax leti' ma'ili' a núukik mix ba'al</strong>, wa k'áat ti' máax a k'ajóol.",
   "nomatch.back": "Suut ti' le caso",
   "success.whatIChecked": "Ba'ax tin xak'altaj",
   "success.signalsFound": "Chíikulo'ob tin kaxtaj",
   "success.whyLegit": "Ba'axten jaaj u yila'al:",
   "success.whyCareful": "Ba'axten unaj a kanáantikech:",
   "success.whatNow": "Ba'ax unaj a beetik walkila':",
   "success.callTrusted": "T'aan ti' máax in k'ajóol",
   "success.notFraud": "Lela' ma' tuus",
   "success.fallback": "Mina'an u conexión yéetel u servicio xak'al: lela' u núuk ejemplo ti' le catálogo.",
   "success.autoNote": "Xak'al automático. Je'el u páajtal u sa'atal: wa ka tuklik, xak'alt tu láak' bej.",
   "success.motivoSpanishNote": "(Le ts'íiba' ku taal ti' kastelan t'aan tumen u servicio xak'al.)",
   "feedback.calling": "<strong>Táan u t'aanik máax a k'ajóol.</strong> K túuxtik ti' jump'éel ts'íib yo'olal ba'ax k'uch ti' teech. Ken u núuk, k'áat ti' le ta'akbil t'aan: <strong>«{keyword}»</strong>.",
   "feedback.corrected": "<strong>Ts'o'ok u ts'íibta'al.</strong> Dios bo'otik. Le Guardián mix bik'in ku k'aalik t'aano'ob mix ts'íibo'ob; ba'ax ka wa'alik ku yáantik u Comité Kanan ti' u yéemsik u alarmas ma' jaaj.",
   "api.titleText": "A ts'íib",
   "api.titleImage": "A captura",
   "api.imagePrefix": "Captura: ",
   "api.badgeHigh": "Ya'ab sajbe'entsil: {type}",
   "api.badgeDoubt": "Ma' chíikaan: xak'alt tu láak' bej",
   "api.badgeLow": "Mina'an chíikulo'ob chíikaan",
   "api.noDominant": "Mina'an jump'éel chíikul asab k'a'anan; xak'alt tuláakal le ts'íibo'",
   "api.noStrong": "Ma' tin kaxtaj chíikulo'ob muuk' ti' tuus",
   "api.sender": "U datos máax túuxt ku chíikpajal: ",
   "api.type.phishing_logistico": "paquetería ma' jaaj",
   "api.type.banco": "banco ma' jaaj",
   "api.type.extorsion": "extorsión",
   "api.type.empleo": "meyaj ma' jaaj",
   "api.type.otro": "u láak' tuus",
   "api.type.no_es_estafa": "mina'an tuus",
   "api.signal.urgencia": "Ku séebkunsikech",
   "api.signal.pide_dinero": "Ku k'áatik taak'in wa u datos bo'ol",
   "api.signal.enlace_enganoso": "Yaan jump'éel enlace ti' tuus",
   "api.channel.extorsion": "Ch'ak le t'aano' yéetel ma' a ts'áak taak'in. Wa ku sajakkunsikech wa ku ya'aliko'ob yaan ti'ob juntúul a láak'tsil, t'aan 911. Ts'o'okole' t'aan teech ti' a láak'tsil ti' le número ts'o'ok a k'amik ka'achij.",
   "api.channel.banco": "Ma' a ts'áak datos mix códigos. T'aan ti' a banco ti' le número ts'íibta'an tu tarjeta. Wa ts'o'ok u yantal bo'olo'ob ma' a k'ajóol, xen CONDUSEF.",
   "api.channel.phishing_logistico": "Ma' a je'ik le enlace mix a bo'otik. Wa ka pa'atik jump'éel paquete, xak'alt tu página oficial le paqueteríao'.",
   "api.channel.empleo": "Ma' a bo'otik ti' jump'éel meyaj mix a túuxtik a ju'unilo'ob. Jump'éel jaajil meyaj ma' tu k'áatik taak'in ti' a k'amal.",
   "api.channel.no_es_estafa": "Ma' tin kaxtaj tuus, ba'ale' le Guardián mix bik'in ku ya'alik mina'an sajbe'entsil. Wa ku k'áatiko'ob teech taak'in wa datos, xak'alt tu láak' bej.",
   "api.channel.otro": "Ma' a núukik mix a bo'otik. Xak'alt tu láak' bej yéetel k'áat ti' máax a k'ajóol."
  }
 },
 "patterns": {
  "yua": {
   "nieto_ia": {
    "title": "Tuus 1: «áabil» wa láak'tsil yéetel u t'aan kopiarta'an tumen IA",
    "riskBadge": "Ya'ab sajbe'entsil: 3 chíikulo'ob",
    "signals": [
     "Ku k'áatik taak'in séeb ($8,200)",
     "Ku k'áatik ka a ta'ak («ma' a wa'alik ti' in na'»)",
     "Ku ya'alik juntúul láak'tsil yéetel túumben número"
    ],
    "explanation": "Le ts'íiba' yaan u óoxp'éel chíikulo'ob u tuus: ku k'áatik teech taak'in séeb, ku k'áatik teech ma' a wa'alik ti' mix máak yéetel ku ya'alik a wáabil tu láak' número. Yéetel 3 segundos audio ti' redes sociales je'el u páajtal u kopiarta'al u t'aan je'el máaxake': le t'aano' ma' chíikul.",
    "channel": "Ch'ak le t'aano'. T'aan teech ti' le número ts'o'ok a k'amik ka'achij ti' a wáabil wa u na' yéetel k'áat le ta'akbil t'aan. Wa ku sajakkunsikech, t'aan 911."
   },
   "secuestro_virtual": {
    "title": "Tuus 2: secuestro ma' jaaj tu teléfono",
    "riskBadge": "Jach ya'ab sajbe'entsil: secuestro ma' jaaj",
    "signals": [
     "Ku sajakkunsikech ti' ma' a ch'akik le t'aano'",
     "Ku kaxtik u jóok'sikech ta wotoch tu juunal",
     "Ku k'áatik ka a ts'áa taak'in séeb"
    ],
    "explanation": "Tu Yucatán, 43 % ti' le extorsiones tuus tu teléfono, asab secuestros ma' jaaj. Le trampa leti' u p'áatal tu t'aan ti' ma' u páajtal a wilik wa ma'alob yaan a láak'tsil.",
    "channel": "Ch'ak le t'aano' ma' a ts'áak mix k'aaba' yéetel t'aan 911. Ts'o'okole' k'a'abéetkunt le botón yáanal ti' a t'aanik máax a k'ajóol."
   },
   "falso_banco": {
    "title": "Tuus 3: promotora ti' Bienestar wa máak ti' banco ma' jaaj (Tizimín, mayo 2026)",
    "riskBadge": "Ya'ab sajbe'entsil: ku k'áatik tarjeta yéetel NIP",
    "signals": [
     "Ku k'áatik le tarjeta yéetel jump'éel foto ti' le NIP",
     "Ku ya'alik ku taal ti' Bienestar wa ti' le banco",
     "Ku ya'alik bíin u k'aalal a áantaj bejla'e'"
    ],
    "explanation": "Tu Tizimín, tu mayo 2026, juntúul promotora ma' jaaj ti' Bienestar tu k'exaj tarjetas yéetel tu ch'a'aj u foto u NIP ka'atúul nucuch máako'ob; juntúul x-ch'úup ti' 82 ja'ab tu sa'atal u tarjeta yéetel u NIP. Mix jump'éel institución ku k'áatik a NIP mix ku bisik tarjetas ta wotoch.",
    "channel": "Ma' a ts'áak a tarjeta mix a cha'ik u ch'a'abal u foto a NIP. K'al u joonajil a wotoch yéetel t'aan ti' a banco ti' le número ts'íibta'an tu tarjeta. Wa ts'o'ok u bisa'al, k'áat ka u k'aalo'ob."
   },
   "merida_pension": {
    "title": "Tuus 4: ka'atéen u pensión (Jo', marzo 2026)",
    "riskBadge": "Ya'ab sajbe'entsil: ku k'áatik a celular",
    "signals": [
     "Ku ya'alik jump'éel ba'al jach nojoch («ka'atéen a pensión»)",
     "Ku k'áatik a celular je'ek'ab wa u instalartik aplicaciones",
     "Je'el u páajtal u jóok'siko'ob créditos tu k'aaba' ichil jayp'éel minuto"
    ],
    "explanation": "Jaajil caso tu Jo', marzo 2026: tu k'aaba' u ka'atéenkunsa'al u pensión, tu ch'a'ajo'ob u celular juntúul nucuch máak yéetel tu jóok'sajo'ob jump'éel crédito ti' $24,771 tu k'aaba'.",
    "channel": "Ma' a ts'áak a celular je'ek'ab yéetel beet a trámites chéen tu módulos oficiales. Wa ts'o'ok u jóok'sa'al jump'éel crédito tu k'aaba', xen CONDUSEF yéetel Fiscalía: le préstamo ma' jaaj jump'éel si'ipil."
   },
   "whatsapp_hackeado": {
    "title": "Tuus 5: u yóokol u cuenta WhatsApp yéetel jump'éel código ti' 6 números",
    "riskBadge": "Ya'ab sajbe'entsil: u yóokol WhatsApp",
    "signals": [
     "Ku k'áatik jump'éel código SMS ti' 6 números",
     "Ku k'a'abéetkunsik u yo'olal vecinos wa paquetería",
     "Yéetel le códigoa' je'el u k'áatiko'ob taak'in ti' a contactos"
    ],
    "explanation": "Le código ti' 6 números leti' u llave ti' u je'ebel a WhatsApp tu láak' teléfono. Wa ka t'oxik, le j-tuuso'obo' bíin u k'a'abéetkunsiko'ob a k'aaba' ti' u k'áatiko'ob taak'in ti' tuláakal a láak'tsil.",
    "channel": "Ma' a t'oxik mix jump'éel código. T'aan tu teléfono ti' a vecina wa a láak'tsil ti' a wa'alik ti' je'el u páajtal u yóokla'al u cuenta."
   },
   "falso_cfe": {
    "title": "Tuus 6: u bo'olil wa u tu'upul luz ti' CFE ma' jaaj",
    "riskBadge": "Ya'ab sajbe'entsil: u bo'olil CFE ma' jaaj",
    "signals": [
     "Ku ya'alik bíin u tu'upul a luz ichil 30 minutos",
     "Ku k'áatik ka a ts'áa taak'in tu cuenta juntúul máak",
     "Ku k'uchul kex ma' ta k'áataj"
    ],
    "explanation": "Le CFE mix bik'in ku k'áatik transferencias ti' u cuentas máako'ob mix ku tsikbal yo'olal u tu'upul luz tu WhatsApp.",
    "channel": "Ma' a bo'otik mix ba'al. Xak'alt a recibo yéetel t'aan 071 ti' CFE, wa k'áat ti' máax a k'ajóol."
   },
   "control_legitimo": {
    "title": "Ts'íib ti' control: jaajil k'a'ajsaj",
    "riskBadge": "Mina'an u chíikulo'ob tuus",
    "signals": [
     "Ma' tu k'áatik taak'in",
     "Ma' tu k'áatik ka a ta'ak ba'al",
     "Ma' tu k'áatik NIP, contraseñas mix códigos"
    ],
    "explanation": "Ma' tin kaxtaj mix jump'éel chíikul ti' le catálogo: ma' tu k'áatik taak'in séeb, ma' tu k'áatik ta'akbil yéetel ma' tu k'áatik datos k'a'anan. U k'ajóolta'al jump'éel jaajil ts'íib jach k'a'anan je'ex u kaxta'al jump'éel tuus, ti' ma' u ts'o'okol a sajaktal ti' tuláakal.",
    "channel": "Le Guardián mix bik'in ku ya'alik «100 % mina'an sajbe'entsil». Wa ka tuklik yo'olal le k'iino', xak'alt yéetel a club DIF wa yéetel a Guardián Kanan."
   }
  }
 },
 "motivo": {
  "prefixes": [
   [
    "Estafa altamente probable.",
    "Jach bey jump'éel tuus."
   ],
   [
    "Riesgo bajo: no aparecen señales fuertes de estafa.",
    "Chan sajbe'entsil: mina'an chíikulo'ob muuk' ti' tuus."
   ],
   [
    "El caso es ambiguo: no compartas contraseñas ni dinero y verifica a la persona por otro canal, por ejemplo una llamada a un número oficial.",
    "Le caso ma' chíikaan: ma' a t'oxik contraseñas mix taak'in yéetel xak'alt le máako' tu láak' bej, je'ex jump'éel t'aan ti' jump'éel número oficial."
   ]
  ],
  "signals": [
   [
    "el remitente presiona con urgencia",
    "máax túuxt ku séebkunsikech"
   ],
   [
    "piden dinero, cripto o datos de pago",
    "ku k'áatiko'ob taak'in, cripto wa u datos bo'ol"
   ],
   [
    "aparece un enlace o dominio sospechoso",
    "yaan jump'éel enlace wa dominio ti' tuus"
   ]
  ],
  "partialLabel": [
   "Señales parciales:",
   "Jayp'éel chíikulo'ob:"
  ],
  "casesLabel": [
   "Se parece a casos conocidos:",
   "Bey casos k'ajóola'ano'ob:"
  ],
  "and": [
   " y ",
   " yéetel "
  ],
  "cases": {
   "Paquete retenido en aduana": "Paquete k'aala'an tu aduana",
   "Devolución de impuestos": "U suuta'al impuestos",
   "Compra en marketplace": "Mano'ob tu marketplace",
   "Cargo bancario no reconocido": "Bo'ol ti' banco ma' k'ajóola'an",
   "Recibo de luz con corte": "Recibo ti' luz yéetel u tu'upul",
   "Familiar en un accidente": "Láak'tsil yéetel accidente",
   "Secuestro virtual por mensaje": "Secuestro ma' jaaj tu ts'íib",
   "Empleo con cuota por adelantado": "Meyaj yéetel bo'ol táanil",
   "Premio y enlace de cobro": "Premio yéetel enlace ti' bo'ol",
   "Inversión en criptomonedas": "Inversión tu criptomonedas"
  }
 }
};
