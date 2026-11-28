// Datos verificados sobre accesibilidad del transporte en Palma de Mallorca

window.GUIA_PALMA_DATA = {
  transportCards: [
    {
      id: "emt-palma",
      transport: "emt",
      transportLabel: "Autobús Urbano · EMT Palma",
      title: "Autobuses urbanos de Palma (EMT)",
      disabilities: ["fisica", "visual", "auditiva", "cognitiva"],
      summaryStandard:
        "La flota urbana de Palma cuenta con piso bajo integral, inclinación lateral y rampas para sillas de ruedas, además de ayudas visuales, megafonía y señalización en braille.",
      summaryEasy:
        "Los autobuses de la ciudad de Palma no tienen escalones. Tienen rampa para entrar con silla de ruedas y pantallas y voz para saber cuál es tu parada.",
      features: {
        fisica:
          "Piso bajo sin escalones, inclinación lateral hacia la acera (kneeling), rampa eléctrica o manual, espacio reservado para silla de ruedas con cinturón de seguridad y asientos prioritarios cerca de la puerta.",
        visual:
          "Megafonía exterior que anuncia el número de línea al llegar a la parada, megafonía interior con la próxima parada, paneles de alta visibilidad, barras en colores contrastados y botones en braille. Acceso permitido con perro guía.",
        auditiva:
          "Pantallas informativas interiores que muestran las próximas paradas de forma visual para no depender del sonido, y web/correo electrónico de atención sin llamadas.",
        cognitiva:
          "Pulsadores de parada bien diferenciados por color y pictogramas claros en las zonas prioritarias."
      },
      steps: [
        "Haz una señal clara al conductor en la parada para indicar que necesitas la rampa.",
        "Sube por la puerta central cuando la rampa esté totalmente apoyada en la acera.",
        "Coloca la silla de ruedas en el espacio reservado (generalmente mirando hacia atrás) y abrocha el cinturón de sujeción.",
        "Pulsa el botón azul de solicitud de parada (también señalizado en braille) antes de bajar."
      ],
      warning:
        "En algunas paradas antiguas la acera puede ser estrecha. Si ves un obstáculo, avisa al conductor para que alinee el autobús.",
      contactLabel: "Web oficial EMT Palma",
      contactUrl: "https://www.emtpalma.cat",
      phone: "971 214 444 / 900 701 127"
    },
    {
      id: "sfm-tren-metro",
      transport: "sfm",
      transportLabel: "Tren y Metro · SFM",
      title: "Tren de Mallorca y Metro de Palma (SFM)",
      disabilities: ["fisica", "visual", "auditiva", "cognitiva"],
      summaryStandard:
        "Red ferroviaria (líneas T1 Inca, T2 Sa Pobla, T3 Manacor) y Metro (M1 UIB-ParcBit) con punto central en la Estació Intermodal de Plaça d'Espanya.",
      summaryEasy:
        "El tren y el metro salen de la Estació Intermodal en Plaza España. Tienen ascensores para bajar al andén y zona especial para sillas de ruedas dentro del tren.",
      features: {
        fisica:
          "Ascensores y rampas en las estaciones principales, nivelación entre andén y vagón (con suplementos en puertas para reducir el hueco), espacios reservados PMR y preferencia de acceso. Se permiten sillas de ruedas eléctricas y scooters PMR adaptados.",
        visual:
          "Pavimento podotáctil en andenes de estaciones como la Intermodal, avisos acústicos de paradas y acceso garantizado para perros guía.",
        auditiva:
          "Pantallas TFT dentro de los vagones con el recorrido y paradas en tiempo real, más paneles luminosos en los andenes.",
        cognitiva:
          "Señalética diferenciada por número de línea (M1, T1, T2, T3) y personal de atención en la Estació Intermodal."
      },
      steps: [
        "En la Estació Intermodal (Plaça d'Espanya), utiliza el ascensor adaptado para bajar al vestíbulo y a los andenes.",
        "Colócate en la zona del andén señalizada para Personas con Movilidad Reducida (PMR).",
        "Al entrar al tren o metro, sitúate en el espacio reservado para silla de ruedas o asiento preferente.",
        "Consulta las pantallas del vagón (visual) o escucha la megafonía para saber cuándo bajar."
      ],
      warning:
        "Aunque están prohibidos los patinetes eléctricos (VMP) en trenes y estaciones, las sillas de ruedas motorizadas y scooters eléctricos para personas con discapacidad SÍ están permitidos.",
      contactLabel: "Web oficial SFM / TIB",
      contactUrl: "https://www.tib.org",
      phone: "Información en Estació Intermodal y tib.org"
    },
    {
      id: "tib-interurbano",
      transport: "tib",
      transportLabel: "Bus Interurbano · TIB",
      title: "Autobuses por toda Mallorca (TIB)",
      disabilities: ["fisica", "visual", "auditiva", "cognitiva"],
      summaryStandard:
        "Conectan Palma (Estació Intermodal) con los pueblos, zonas costeras y el aeropuerto. Toda la flota de autobuses TIB es accesible con rampa.",
      summaryEasy:
        "Los autobuses rojos y amarillos del TIB salen desde Palma hacia toda la isla. Todos tienen rampa que saca el conductor y zona segura para sillas.",
      features: {
        fisica:
          "Flota 100 % accesible equipada con rampas (manuales o automáticas) accionadas por el conductor, más espacio reservado con anclajes y cinturones de seguridad para silla de ruedas.",
        visual:
          "Megafonía embarcada que anuncia la próxima parada, acceso con perro guía y códigos inteligentes NaviLens instalados progresivamente en estaciones como la Intermodal.",
        auditiva:
          "Pantallas visuales en el interior de los autobuses con el nombre de la parada, además de oficinas en la Estació Intermodal equipadas con bucle magnético para audífonos.",
        cognitiva:
          "Mostradores de atención al usuario a distintas alturas en la Estació Intermodal y líneas numeradas por zonas de la isla."
      },
      steps: [
        "Dirígete a la dársena correspondiente en la Estació Intermodal o espera en una parada visible.",
        "Pide al conductor que despliegue la rampa (solo el personal del autobús debe accionarla).",
        "Sitúa la silla de ruedas en el espacio reservado en el sentido indicado y usa los cinturones de sujeción.",
        "Si viajas con scooter eléctrico muy voluminoso, consulta antes sus medidas y peso en la oficina del TIB."
      ],
      warning:
        "Las rampas y plataformas tienen un límite máximo de peso y anchura. Si utilizas un scooter eléctrico grande, conviene confirmar compatibilidad antes del viaje.",
      contactLabel: "Web oficial TIB",
      contactUrl: "https://www.tib.org",
      phone: "Oficina Estació Intermodal (Plaça d'Espanya)"
    },
    {
      id: "eurotaxi-palma",
      transport: "taxi",
      transportLabel: "Taxi Adaptado · Eurotaxi",
      title: "Taxis adaptados en Palma (Eurotaxi)",
      disabilities: ["fisica", "visual", "auditiva", "cognitiva"],
      summaryStandard:
        "Taxis equipados con rampa o plataforma elevadora y anclajes homologados para viajar sentado en tu propia silla de ruedas sin hacer transferencias.",
      summaryEasy:
        "Son taxis especiales donde entras directamente con tu silla de ruedas por una rampa, sin tener que bajarte de ella.",
      features: {
        fisica:
          "Rampa trasera o lateral y sistema de anclaje homologado para sujetar la silla de ruedas y al pasajero con seguridad durante todo el recorrido.",
        visual:
          "Servicio puerta a puerta ideal cuando no conoces la ruta. Acceso permitido para perros guía sin coste adicional.",
        auditiva:
          "Puedes mostrar la dirección escrita en el móvil al conductor y pagar con tarjeta bancaria en la mayoría de vehículos.",
        cognitiva:
          "Trayecto directo desde tu origen hasta tu destino sin necesidad de hacer transbordos."
      },
      steps: [
        "Llama con antelación al teléfono específico de taxi adaptado de Palma: 971 703 529.",
        "Indica el lugar exacto de recogida, destino y si viajas en silla de ruedas manual o eléctrica.",
        "Confirma al subir si prefieres pagar con tarjeta o efectivo."
      ],
      warning:
        "La flota de eurotaxis es más limitada que la de taxis normales. Reserva con antelación siempre que vayas al aeropuerto, al médico o a la estación.",
      contactLabel: "Información de movilidad Palma",
      contactUrl: "https://www.mobipalma.mobi",
      phone: "971 703 529 (Eurotaxi Palma)"
    },
    {
      id: "aeropuerto-pmi",
      transport: "aeropuerto",
      transportLabel: "Aeropuerto de Palma · AENA",
      title: "Aeropuerto (PMI): Asistencia 'Sin Barreras' y enlaces",
      disabilities: ["fisica", "visual", "auditiva", "cognitiva"],
      summaryStandard:
        "Servicio gratuito de acompañamiento y asistencia (PMR) dentro de la terminal y hasta el avión, más conexión directa en bus adaptado con Palma y Son Espases.",
      summaryEasy:
        "En el aeropuerto hay un servicio gratuito que te ayuda en todo el recorrido hasta el avión. Para llegar al aeropuerto desde Palma puedes usar el autobús A1 o la línea 34.",
      features: {
        fisica:
          "Acompañamiento gratuito desde puntos de encuentro señalizados (parking, llegadas, salidas y facturación) hasta tu asiento en el avión. Conexión en bus adaptado EMT Línea A1 (centro) y Línea 34 (Son Espases).",
        visual:
          "Asistencia personalizada durante todo el tránsito por la terminal, embarque prioritario y acceso para perros de asistencia.",
        auditiva:
          "Solicitud del servicio por web (sin necesidad de llamada telefónica) y asistencia presencial desde los puntos de encuentro señalizados.",
        cognitiva:
          "Personal dedicado que te guía paso a paso por los controles de seguridad, puertas de embarque y recogida de equipajes."
      },
      steps: [
        "Reserva el servicio 'Sin Barreras' al menos 48 horas antes de tu vuelo en aena.es o en el 913 211 000.",
        "Al llegar al aeropuerto, acude a uno de los puntos de encuentro PMR señalizados o pulsa el intercomunicador.",
        "Si vas en autobús desde el centro de Palma al aeropuerto, toma la línea A1 de EMT (piso bajo y rampa)."
      ],
      warning:
        "Aunque se puede solicitar en el momento, pedir la asistencia con 48 horas de antelación garantiza que el personal te esté esperando sin retrasos.",
      contactLabel: "Web oficial AENA Sin Barreras",
      contactUrl: "https://www.aena.es",
      phone: "913 211 000 (Atención AENA)"
    },
    {
      id: "tarjetas-ayudas",
      transport: "tarjetas",
      transportLabel: "Tarjetas y Acreditaciones",
      title: "Tarjetas de transporte y aparcamiento PMR",
      disabilities: ["fisica", "visual", "auditiva", "cognitiva"],
      summaryStandard:
        "Acreditaciones oficiales para obtener tarifas bonificadas en bus, tren y metro (Tarjeta Intermodal) y plazas de aparcamiento reservadas en Palma.",
      summaryEasy:
        "Existen tarjetas especiales para pagar menos en el transporte público de Mallorca y tarjetas para poder aparcar en plazas azules o reservadas.",
      features: {
        fisica:
          "Tarjeta de Aparcamiento para Personas con Movilidad Reducida (gestionada por el Ayuntamiento de Palma / Policía Local) para usar plazas reservadas.",
        visual:
          "Perfiles especiales y bonificaciones en la Tarjeta Intermodal (CTM/TIB) acreditando la discapacidad.",
        auditiva:
          "Tramitación disponible de forma telemática a través de las sedes electrónicas oficiales sin necesidad de atención telefónica.",
        cognitiva:
          "Posibilidad de acudir presencialmente a los puntos de atención ciudadana u oficinas de la Estació Intermodal para recibir ayuda con el trámite."
      },
      steps: [
        "Reúne tu certificado o resolución oficial de grado de discapacidad / baremo de movilidad reducida.",
        "Para transporte público (TIB / Metro / Tren), solicita la Tarjeta Intermodal con tu perfil correspondiente.",
        "Para aparcamiento PMR en Palma, inicia la solicitud en la Sede Electrónica del Ayuntamiento de Palma (palma.cat)."
      ],
      warning:
        "La tarjeta de aparcamiento PMR es personal e intransferible: solo puede utilizarse cuando la persona titular viaja en el vehículo.",
      contactLabel: "Sede Electrónica Ayuntamiento de Palma",
      contactUrl: "https://www.palma.cat",
      phone: "Oficinas de atención ciudadana (OAC)"
    }
  ],

  keyPlaces: [
    {
      id: "intermodal",
      label: "Estació Intermodal (Plaça d'Espanya)",
      title: "Estació Intermodal — El corazón del transporte en Palma",
      summary:
        "Es la estación principal donde conectan los trenes (T1, T2, T3), el metro (M1), los autobuses de toda Mallorca (TIB) y muchas líneas urbanas de la EMT.",
      points: [
        {
          heading: "Acceso físico",
          items: [
            "Ascensores desde el nivel de calle (Plaça d'Espanya) hasta dársenas y andenes.",
            "Mostradores de atención adaptados a distinta altura.",
            "Escaleras mecánicas y recorridos sin escalones obligatorios."
          ]
        },
        {
          heading: "Ayuda visual y auditiva",
          items: [
            "Pavimento podotáctil para guiar el recorrido con bastón.",
            "Códigos NaviLens en señalización para lectura a distancia con el móvil.",
            "Bucles magnéticos en las oficinas de atención al cliente para usuarios de audífono."
          ]
        }
      ]
    },
    {
      id: "aeropuerto",
      label: "Aeropuerto de Palma (PMI)",
      title: "Cómo ir y moverte por el Aeropuerto de Palma",
      summary:
        "El aeropuerto cuenta con asistencia gratuita PMR 'Sin Barreras' y autobuses urbanos adaptados hasta la ciudad y el hospital de referencia.",
      points: [
        {
          heading: "Transporte adaptado",
          items: [
            "EMT Línea A1: conecta el aeropuerto con el centro de Palma y Passeig Mallorca.",
            "EMT Línea 34: conecta directamente el aeropuerto con el Hospital Son Espases.",
            "Parada oficial de taxis (puedes pedir Eurotaxi al 971 703 529)."
          ]
        },
        {
          heading: "Asistencia en terminal",
          items: [
            "Reserva gratuita recomendada 48 h antes en aena.es o 913 211 000.",
            "Puntos de encuentro señalizados en aparcamiento, llegadas, salidas y facturación."
          ]
        }
      ]
    },
    {
      id: "hospitales",
      label: "Hospital Son Espases y Centros Médicos",
      title: "Acceso a Hospitales en Palma",
      summary:
        "Para citas médicas o urgencias programadas, puedes combinar autobús urbano adaptado (EMT) o reservar un Eurotaxi puerta a puerta.",
      points: [
        {
          heading: "Cómo llegar",
          items: [
            "Autobuses urbanos EMT con piso bajo y rampa llegan directamente al recinto hospitalario (por ejemplo, Línea 34 desde el aeropuerto, y líneas urbanas desde el centro).",
            "Si necesitas puntualidad exacta o tienes movilidad muy reducida, reserva Eurotaxi con antelación al 971 703 529."
          ]
        },
        {
          heading: "Consejos prácticos",
          items: [
            "Las paradas principales de hospital disponen de marquesina y espacio amplio para desplegar rampa.",
            "Lleva tu tarjeta sanitaria y, si corresponde, tarjeta PMR si vas en vehículo particular."
          ]
        }
      ]
    },
    {
      id: "centro-maritimo",
      label: "Centro Histórico y Paseo Marítimo",
      title: "Moverse por el Centro y Paseo Marítimo",
      summary:
        "El centro histórico tiene calles peatonales y zonas empedradas; conviene priorizar ejes principales y paradas con acera rebajada.",
      points: [
        {
          heading: "Qué tener en cuenta",
          items: [
            "El Paseo Marítimo cuenta con aceras amplias y llanas ideales para silla de ruedas o andador.",
            "En el casco antiguo algunas calles estrechas tienen adoquines o bordillos altos: revisa los rebajes en cruces peatonales.",
            "Los autobuses EMT conectan Plaça d'Espanya, Avingudes, Catedral y Paseo Marítimo con piso bajo."
          ]
        },
        {
          heading: "Orientación",
          items: [
            "Usa Plaça d'Espanya (Estació Intermodal) como punto de referencia fácil para cualquier transbordo."
          ]
        }
      ]
    }
  ],

  faqs: [
    {
      q: "¿Cómo puedo consultar esta guía si soy ciego o tengo baja visión?",
      a: "Toda la web está estructurada con etiquetas claras para lectores de pantalla (VoiceOver en iPhone, TalkBack en Android, NVDA en ordenador). Además, arriba tienes botones para aumentar la letra, poner fondo de alto contraste negro/amarillo y escuchar cada tarjeta en voz alta."
    },
    {
      q: "¿Y si soy una persona sorda o con discapacidad auditiva?",
      a: "Toda la información de la guía es visual y escrita, sin audios obligatorios. En la sección de contactos incluimos las webs y correos oficiales para gestionar dudas sin necesidad de llamar por teléfono, y te indicamos qué oficinas (como la Estació Intermodal) cuentan con bucle magnético."
    },
    {
      q: "¿Puedo subir con un scooter eléctrico para movilidad reducida al tren o al bus?",
      a: "En los trenes y metro de SFM están prohibidos los patinetes eléctricos comunes, pero los vehículos eléctricos de apoyo para personas con discapacidad (sillas motorizadas y scooters PMR adaptados) SÍ están permitidos expresamente. En autobuses (EMT y TIB), deben caber dentro de las dimensiones y peso máximo de la rampa y el espacio reservado."
    },
    {
      q: "¿Puedo viajar con mi perro guía en todos los transportes de Palma?",
      a: "Sí. Los perros guía y de asistencia acreditados tienen garantizado por ley el acceso a toda la red pública (EMT Palma, TIB, trenes y metro de SFM, Eurotaxi y aeropuerto) sin restricciones."
    },
    {
      q: "¿Qué hago si la rampa de un autobús falla o un ascensor está averiado?",
      a: "Avisa inmediatamente al conductor o al personal de estación para que te ofrezcan alternativa o registren la incidencia. También puedes comunicarlo por escrito en el formulario de atención al cliente de emtpalma.cat o tib.org."
    }
  ],

  contacts: [
    {
      name: "EMT Palma (Autobús urbano)",
      written: "Web: emtpalma.cat · Correo: usuaris@emt.palma.cat",
      writtenUrl: "https://www.emtpalma.cat/es/atclient/reclamacions",
      phone: "971 214 444 / 900 701 127",
      note: "Ideal para consultar líneas urbanas, paradas e incidencias."
    },
    {
      name: "TIB y SFM (Tren, Metro y Bus Mallorca)",
      written: "Web oficial: tib.org (consultas, horarios y oficinas)",
      writtenUrl: "https://www.tib.org",
      phone: "Atención presencial en Estació Intermodal (con bucle magnético)",
      note: "Información unificada de tren, metro e interurbanos."
    },
    {
      name: "Eurotaxi Palma (Taxi adaptado)",
      written: "Información municipal en mobipalma.mobi",
      writtenUrl: "https://www.mobipalma.mobi",
      phone: "971 703 529",
      note: "Se recomienda reservar con antelación."
    },
    {
      name: "Aeropuerto de Palma (AENA Sin Barreras)",
      written: "Reserva online (recomendado 48h antes) en aena.es",
      writtenUrl: "https://www.aena.es",
      phone: "913 211 000",
      note: "Asistencia gratuita PMR en toda la terminal."
    }
  ]
};
