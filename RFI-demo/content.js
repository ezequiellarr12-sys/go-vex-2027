/**
 * RFI — Rehabilitación Física Integral (Demo v2 Editorial)
 * Capa de contenido desacoplada (lista para Fase 2: Panel CMS ligero)
 */

window.RFI_CONTENT = {
  brand: {
    name: "RFI · Rehabilitación Física Integral",
    clinician: "Alberto Campos",
    phoneDisplay: "443 437 5784",
    whatsappNumber: "5214434375784",
    bookingBaseUrl: "https://rfi.reserve.innexa.com.mx/",
    googleReviewsUrl: "https://www.google.com/maps/place/Rehabilitacion+Fisica+Integral/@20.6775889,-103.3958774,17z/data=!3m1!4b1!4m6!3m5!1s0x8428af0628a610e5:0x70e408381bfdfc0b!8m2!3d20.6775889!4d-103.3933025!16s%2Fg%2F11xp2zn2qg",
    socials: {
      instagram: "https://www.instagram.com/fisio_rfi?psln=MXBhZDBxaTEybXRwNQ==",
      facebook: "https://www.facebook.com/share/1CQuGWWsJC/",
      tiktok: "https://www.tiktok.com/@fisio_rfi?_r=1&_t=ZS-9BRjmHl1Ssy"
    }
  },

  branches: {
    morelia: {
      id: "morelia",
      city: "Morelia",
      state: "Michoacán",
      address: "Cuautla 296, Morelia, Michoacán",
      hoursWeekday: "Lun – Vie · 10:00 a 19:00",
      hoursSaturday: "Sáb · 10:00 a 14:00",
      bookingUrl: "https://rfi.reserve.innexa.com.mx/",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cuautla+296+Morelia+Michoacan",
      services: [
        { name: "Valoración biomecánica", duration: "45 min" },
        { name: "Sesión de seguimiento / Terapia", duration: "45 min" },
        { name: "Órtesis plantares personalizadas", duration: "A medida" }
      ]
    },
    guadalajara: {
      id: "guadalajara",
      city: "Guadalajara",
      state: "Jalisco",
      address: "Av. Yaquis #136, Col. Vallarta Norte, Guadalajara, Jal.",
      hoursWeekday: "Lun – Vie · 10:00 a 19:00",
      hoursSaturday: "Sáb · 10:00 a 14:00",
      bookingUrl: "https://rfi.reserve.innexa.com.mx/",
      mapsUrl: "https://www.google.com/maps/place/Rehabilitacion+Fisica+Integral/@20.6775889,-103.3958774,17z/data=!3m1!4b1!4m6!3m5!1s0x8428af0628a610e5:0x70e408381bfdfc0b!8m2!3d20.6775889!4d-103.3933025!16s%2Fg%2F11xp2zn2qg",
      services: [
        { name: "Valoración biomecánica", duration: "45 min" },
        { name: "Sesión de seguimiento / Terapia", duration: "45 min" },
        { name: "Órtesis plantares personalizadas", duration: "A medida" }
      ]
    }
  },

  reviews: [
    {
      metric: "21K SIN DOLOR",
      metricSub: "Corredor · Fascitis plantar",
      quote: "Llevaba meses cargando dolor en el talón y la rodilla derecha al pasar del kilómetro 8. Con el estudio dinámico vimos exactamente dónde colapsaba mi arco; a las tres semanas con mis plantillas volví a entrenar sin molestias.",
      author: "Carlos M.",
      city: "Guadalajara, Jal."
    },
    {
      metric: "ALIVIO REAL",
      metricSub: "Paciente · Dolor de rodilla",
      quote: "Ya había probado plantillas comerciales sin resultado. Aquí te explican cada dato en pantalla con total claridad y el seguimiento con Alberto hace toda la diferencia. Se nota el nivel clínico desde la primera cita.",
      author: "Andrea R.",
      city: "Morelia, Mich."
    },
    {
      metric: "ALIANZA B2B",
      metricSub: "Traumatología y Ortopedia",
      quote: "Refiero pacientes con patología mecánica de pie y rodilla con total tranquilidad. RFI entrega un reporte claro, fabrica órtesis muy bien toleradas y respeta al cien por ciento el seguimiento del médico tratante.",
      author: "Dr. Javier H.",
      city: "Médico Especialista Aliado"
    }
  ],

  b2b: {
    whatsappMessage: "Hola Alberto / equipo RFI, soy médico especialista / fisioterapeuta y me interesa conocer el esquema de colaboración y referencia de pacientes."
  },

  videos: {
    "analisis-estatico-dinamico": {
      code: "VIDEO 01 · FORMATO 9:16",
      title: "Estudio Estático y Dinámico en Acción",
      duration: "0:45 – 0:60",
      location: "Sección Análisis Biomecánico",
      brief: "Video vertical (9:16) mostrando al paciente sobre la plataforma baropodométrica en reposo (estático) y caminando/corriendo (dinámico), con tomas limpias del mapa de presiones en pantalla."
    },
    "plantillas-medida": {
      code: "VIDEO 02 · FORMATO 9:16",
      title: "Órtesis Plantares 100% a Medida",
      duration: "0:30 – 0:45",
      location: "Sección Plantillas Personalizadas",
      brief: "Video vertical (9:16) mostrando las capas clínicas, flexibilidad y detalle de la plantilla personalizada terminada, y su ajuste real en calzado deportivo y de uso diario."
    },
    "alianzas-medicas": {
      code: "VIDEO 03 · FORMATO 9:16",
      title: "Esquema de Colaboración para Especialistas",
      duration: "0:45 – 0:60",
      location: "Sección Alianzas Médicas (B2B)",
      brief: "Video vertical (9:16) con Alberto Campos explicando directamente a traumatólogos y fisioterapeutas cómo RFI complementa su diagnóstico respetando al 100% el manejo del médico tratante."
    }
  }
};
