import { MedicalTool } from "../types/index.ts";

export const BATCH25_TOOLS: MedicalTool[] = [
  {
    id: "tool-amt-973",
    catalogNumber: 973,
    slug: "bateria-sppb-rendimiento-fisico",
    name: "Short Physical Performance Battery (SPPB de Guralnik)",
    shortName: "Short Physical Performance Battery (SPPB de Guralnik)",
    synonyms: ["Short Physical Performance Battery (SPPB de Guralnik)", "bateria-sppb-rendimiento-fisico"],
    description: "Short Physical Performance Battery (SPPB de Guralnik). Entradas: 3 pruebas objetivas puntuadas de 0 a 4: Equilibrio en bipedestación (juntos, semitándem, tándem), Velocidad de marcha en 4 metros y Levantarse de la silla 5 veces seguidas sin brazos. Salida e interpretación: Puntuación total 0-12; valor < 10 predice pérdida de movilidad, discapacidad y muerte.",
    shortDescription: "Puntuación total 0-12; valor < 10 predice pérdida de movilidad, discapacidad y muerte",
    category: "geriatrics",
    specialties: ["geriatrics","general"],
    type: "calculator",
    keywords: ["bateria-sppb-rendimiento-fisico", "geriatrics", "medicina", "calculadora"],
    route: "/calculadoras/bateria-sppb-rendimiento-fisico",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/bateria-sppb-rendimiento-fisico",
    status: "needs-review",
    seoTitle: "Short Physical Performance Battery (SPPB de Guralnik) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Short Physical Performance Battery (SPPB de Guralnik). Puntuación total 0-12; valor < 10 predice pérdida de movilidad, discapacidad y muerte",
    references: [
      {
        title: "Guralnik JM, et al. J Gerontol 1994;49(2):M85-M94.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-974",
    catalogNumber: 974,
    slug: "mna-evaluacion-nutricional-geriatrica",
    name: "Mini Nutritional Assessment (MNA Versión Completa)",
    shortName: "Mini Nutritional Assessment (MNA Versión Completa)",
    synonyms: ["Mini Nutritional Assessment (MNA Versión Completa)", "mna-evaluacion-nutricional-geriatrica"],
    description: "Mini Nutritional Assessment (MNA Versión Completa). Entradas: 18 ítems antropométricos, dietéticos, globales y subjetivos evaluando desnutrición en ancianos. Salida e interpretación: Puntuación 0-30: Estado nutricional satisfactorio (>= 24), En riesgo de desnutrición (17-23.5), Desnutrido (< 17).",
    shortDescription: "Puntuación 0-30: Estado nutricional satisfactorio (>= 24), En riesgo de desnutrición (17-23.5), Desnutrido (< 17)",
    category: "geriatrics",
    specialties: ["geriatrics","general"],
    type: "assessment",
    keywords: ["mna-evaluacion-nutricional-geriatrica", "geriatrics", "medicina", "calculadora"],
    route: "/calculadoras/mna-evaluacion-nutricional-geriatrica",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/mna-evaluacion-nutricional-geriatrica",
    status: "needs-review",
    seoTitle: "Mini Nutritional Assessment (MNA Versión Completa) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Mini Nutritional Assessment (MNA Versión Completa). Puntuación 0-30: Estado nutricional satisfactorio (>= 24), En riesgo de desnutrición (17-23.5), Desnutrido (< 17)",
    references: [
      {
        title: "Vellas B, et al. Nutrition 1999;15(2):116-122.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-975",
    catalogNumber: 975,
    slug: "mna-sf-cribado-nutricional",
    name: "MNA-SF (Mini Nutritional Assessment Short-Form de Cribado Rápido)",
    shortName: "MNA-SF (Mini Nutritional Assessment Short-Form de Cribado Rápido)",
    synonyms: ["MNA-SF (Mini Nutritional Assessment Short-Form de Cribado Rápido)", "mna-sf-cribado-nutricional"],
    description: "MNA-SF (Mini Nutritional Assessment Short-Form de Cribado Rápido). Entradas: 6 preguntas de cribado: Pérdida de apetito, pérdida de peso en 3 meses, movilidad, enfermedad aguda, problemas neuropsicológicos e IMC (o circunferencia de pantorrilla). Salida e interpretación: Puntuación 0-14; score <= 11 requiere completar evaluación diagnóstica de desnutrición.",
    shortDescription: "Puntuación 0-14; score <= 11 requiere completar evaluación diagnóstica de desnutrición",
    category: "geriatrics",
    specialties: ["geriatrics","general"],
    type: "assessment",
    keywords: ["mna-sf-cribado-nutricional", "geriatrics", "medicina", "calculadora"],
    route: "/calculadoras/mna-sf-cribado-nutricional",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/mna-sf-cribado-nutricional",
    status: "needs-review",
    seoTitle: "MNA-SF (Mini Nutritional Assessment Short-Form de Cribado Rápido) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para MNA-SF (Mini Nutritional Assessment Short-Form de Cribado Rápido). Puntuación 0-14; score <= 11 requiere completar evaluación diagnóstica de desnutrición",
    references: [
      {
        title: "Rubenstein LZ, et al. J Gerontol A Biol Sci Med Sci 2001;56(6):M366-M372.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-976",
    catalogNumber: 976,
    slug: "escala-braden-ulceras-presion",
    name: "Escala de Braden para Predicción del Riesgo de Úlceras por Presión (UPP)",
    shortName: "Escala de Braden para Predicción del Riesgo de Úlceras por Presión (UPP)",
    synonyms: ["Escala de Braden para Predicción del Riesgo de Úlceras por Presión (UPP)", "escala-braden-ulceras-presion"],
    description: "Escala de Braden para Predicción del Riesgo de Úlceras por Presión (UPP). Entradas: 6 subescalas puntuadas de 1 a 4: Percepción sensorial, Exposición a la humedad, Actividad física, Movilidad, Nutrición y Fricción/cizallamiento. Salida e interpretación: Puntuación total 6-23; riesgo alto <= 12, moderado 13-14, bajo 15-18; guía protocolos de cambios posturales y superficies especiales de manejo de presión (SEMP).",
    shortDescription: "Puntuación total 6-23; riesgo alto <= 12, moderado 13-14, bajo 15-18; guía protocolos de cambios posturales y superficies especiales de manejo de presión (SEMP)",
    category: "geriatrics",
    specialties: ["geriatrics","general"],
    type: "assessment",
    keywords: ["escala-braden-ulceras-presion", "geriatrics", "medicina", "calculadora"],
    route: "/calculadoras/escala-braden-ulceras-presion",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-braden-ulceras-presion",
    status: "needs-review",
    seoTitle: "Escala de Braden para Predicción del Riesgo de Úlceras por Presión (UPP) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Escala de Braden para Predicción del Riesgo de Úlceras por Presión (UPP). Puntuación total 6-23; riesgo alto <= 12, moderado 13-14, bajo 15-18; guía protocolos de cambios posturales y superficies especiales de manejo de presión (SEMP)",
    references: [
      {
        title: "Bergstrom N, et al. Nurs Res 1987;36(4):205-210.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-977",
    catalogNumber: 977,
    slug: "escala-norton-ulceras-presion",
    name: "Escala de Norton para Riesgo de Úlceras por Presión",
    shortName: "Escala de Norton para Riesgo de Úlceras por Presión",
    synonyms: ["Escala de Norton para Riesgo de Úlceras por Presión", "escala-norton-ulceras-presion"],
    description: "Escala de Norton para Riesgo de Úlceras por Presión. Entradas: 5 factores puntuados de 1 a 4: Estado físico general, Estado mental, Actividad, Movilidad e Incontinencia. Salida e interpretación: Puntuación 5-20; corte <= 14 define paciente en riesgo que requiere medidas preventivas inmediatas.",
    shortDescription: "Puntuación 5-20; corte <= 14 define paciente en riesgo que requiere medidas preventivas inmediatas",
    category: "geriatrics",
    specialties: ["geriatrics","general"],
    type: "assessment",
    keywords: ["escala-norton-ulceras-presion", "geriatrics", "medicina", "calculadora"],
    route: "/calculadoras/escala-norton-ulceras-presion",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-norton-ulceras-presion",
    status: "needs-review",
    seoTitle: "Escala de Norton para Riesgo de Úlceras por Presión - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Escala de Norton para Riesgo de Úlceras por Presión. Puntuación 5-20; corte <= 14 define paciente en riesgo que requiere medidas preventivas inmediatas",
    references: [
      {
        title: "Norton D, et al. An Investigation of Geriatric Nursing Problems in Hospital. 1962.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-978",
    catalogNumber: 978,
    slug: "criterios-beers-farmacos-inapropiados",
    name: "Criterios de Beers 2023 de Medicación Potencialmente Inapropiada en el Anciano (AGS)",
    shortName: "Criterios de Beers 2023 de Medicación Potencialmente Inapropiada en el Anciano (AGS)",
    synonyms: ["Criterios de Beers 2023 de Medicación Potencialmente Inapropiada en el Anciano (AGS)", "criterios-beers-farmacos-inapropiados"],
    description: "Criterios de Beers 2023 de Medicación Potencialmente Inapropiada en el Anciano (AGS). Entradas: Listado de fármacos a evitar en adultos mayores en general, en enfermedades específicas (demencia, caídas, IC, ERC) y combinaciones de alto riesgo. Salida e interpretación: Detección sistematizada de prescripción inadecuada para deprescripción farmacológica.",
    shortDescription: "Detección sistematizada de prescripción inadecuada para deprescripción farmacológica",
    category: "geriatrics",
    specialties: ["geriatrics","general"],
    type: "assessment",
    keywords: ["criterios-beers-farmacos-inapropiados", "geriatrics", "medicina", "calculadora"],
    route: "/calculadoras/criterios-beers-farmacos-inapropiados",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/criterios-beers-farmacos-inapropiados",
    status: "needs-review",
    seoTitle: "Criterios de Beers 2023 de Medicación Potencialmente Inapropiada en el Anciano (AGS) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Criterios de Beers 2023 de Medicación Potencialmente Inapropiada en el Anciano (AGS). Detección sistematizada de prescripción inadecuada para deprescripción farmacológica",
    references: [
      {
        title: "American Geriatrics Society 2023 Updated Beers Criteria. J Am Geriatr Soc 2023;71(7):2052-2081.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-979",
    catalogNumber: 979,
    slug: "criterios-stopp-start-v3-geriatria",
    name: "Criterios STOPP/START Versión 3 (Consenso Europeo de Prescripción en Geriatría)",
    shortName: "Criterios STOPP/START Versión 3 (Consenso Europeo de Prescripción en Geriatría)",
    synonyms: ["Criterios STOPP/START Versión 3 (Consenso Europeo de Prescripción en Geriatría)", "criterios-stopp-start-v3-geriatria"],
    description: "Criterios STOPP/START Versión 3 (Consenso Europeo de Prescripción en Geriatría). Entradas: Reglas STOPP de interrupción de fármacos potencialmente lesivos y reglas START de inicio de fármacos indicados con evidencia omitidos. Salida e interpretación: Reducción de reacciones adversas medicamentosas e ingresos hospitalarios en ancianos polimedicados.",
    shortDescription: "Reducción de reacciones adversas medicamentosas e ingresos hospitalarios en ancianos polimedicados",
    category: "geriatrics",
    specialties: ["geriatrics","general"],
    type: "assessment",
    keywords: ["criterios-stopp-start-v3-geriatria", "geriatrics", "medicina", "calculadora"],
    route: "/calculadoras/criterios-stopp-start-v3-geriatria",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/criterios-stopp-start-v3-geriatria",
    status: "needs-review",
    seoTitle: "Criterios STOPP/START Versión 3 (Consenso Europeo de Prescripción en Geriatría) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Criterios STOPP/START Versión 3 (Consenso Europeo de Prescripción en Geriatría). Reducción de reacciones adversas medicamentosas e ingresos hospitalarios en ancianos polimedicados",
    references: [
      {
        title: "O'Mahony D, et al. Eur Geriatr Med 2023;14(4):625-632.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-980",
    catalogNumber: 980,
    slug: "escala-yesavage-depresion-geriatrica",
    name: "Escala de Depresión Geriátrica de Yesavage (GDS-15 Versión Corta)",
    shortName: "Escala de Depresión Geriátrica de Yesavage (GDS-15 Versión Corta)",
    synonyms: ["Escala de Depresión Geriátrica de Yesavage (GDS-15 Versión Corta)", "escala-yesavage-depresion-geriatrica"],
    description: "Escala de Depresión Geriátrica de Yesavage (GDS-15 Versión Corta). Entradas: 15 preguntas dicotómicas (Sí/No) adaptadas a la población mayor evitando ítems somáticos que confunden con envejecimiento normal. Salida e interpretación: Puntuación 0-15: 0-4 normal, 5-8 depresión leve, 9-11 moderada, 12-15 severa.",
    shortDescription: "Puntuación 0-15: 0-4 normal, 5-8 depresión leve, 9-11 moderada, 12-15 severa",
    category: "geriatrics",
    specialties: ["geriatrics","general"],
    type: "assessment",
    keywords: ["escala-yesavage-depresion-geriatrica", "geriatrics", "medicina", "calculadora"],
    route: "/calculadoras/escala-yesavage-depresion-geriatrica",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-yesavage-depresion-geriatrica",
    status: "needs-review",
    seoTitle: "Escala de Depresión Geriátrica de Yesavage (GDS-15 Versión Corta) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Escala de Depresión Geriátrica de Yesavage (GDS-15 Versión Corta). Puntuación 0-15: 0-4 normal, 5-8 depresión leve, 9-11 moderada, 12-15 severa",
    references: [
      {
        title: "Sheikh JI, Yesavage JA. Clin Gerontol 1986;5(1-2):165-173.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-981",
    catalogNumber: 981,
    slug: "escala-tinetti-marcha-equilibrio",
    name: "Índice de Movilidad y Equilibrio de Tinetti (POMA)",
    shortName: "Índice de Movilidad y Equilibrio de Tinetti (POMA)",
    synonyms: ["Índice de Movilidad y Equilibrio de Tinetti (POMA)", "escala-tinetti-marcha-equilibrio"],
    description: "Índice de Movilidad y Equilibrio de Tinetti (POMA). Entradas: 9 ítems de equilibrio estático (0-16) y 8 ítems de marcha dinámica (0-12). Salida e interpretación: Puntuación global 0-28; valor < 19 confiere alto riesgo de caídas frecuentes.",
    shortDescription: "Puntuación global 0-28; valor < 19 confiere alto riesgo de caídas frecuentes",
    category: "geriatrics",
    specialties: ["geriatrics","general"],
    type: "calculator",
    keywords: ["escala-tinetti-marcha-equilibrio", "geriatrics", "medicina", "calculadora"],
    route: "/calculadoras/escala-tinetti-marcha-equilibrio",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-tinetti-marcha-equilibrio",
    status: "needs-review",
    seoTitle: "Índice de Movilidad y Equilibrio de Tinetti (POMA) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Índice de Movilidad y Equilibrio de Tinetti (POMA). Puntuación global 0-28; valor < 19 confiere alto riesgo de caídas frecuentes",
    references: [
      {
        title: "Tinetti ME. J Am Geriatr Soc 1986;34(2):119-126.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-982",
    catalogNumber: 982,
    slug: "score-pasi-psoriasis",
    name: "Score PASI (Psoriasis Area and Severity Index)",
    shortName: "Score PASI (Psoriasis Area and Severity Index)",
    synonyms: ["Score PASI (Psoriasis Area and Severity Index)", "score-pasi-psoriasis"],
    description: "Score PASI (Psoriasis Area and Severity Index). Entradas: Eritema (0-4), Induración/Grosor (0-4) y Descamación (0-4) multiplicado por el porcentaje de superficie comprometida en 4 regiones (Cabeza 10%, Brazos 20%, Tronco 30%, Piernas 40%). Salida e interpretación: Puntaje 0-72; estándar de gravedad de psoriasis en placa y cálculo de respuesta terapéutica (PASI 75, PASI 90, PASI 100).",
    shortDescription: "Puntaje 0-72; estándar de gravedad de psoriasis en placa y cálculo de respuesta terapéutica (PASI 75, PASI 90, PASI 100)",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["score-pasi-psoriasis", "general", "medicina", "calculadora"],
    route: "/calculadoras/score-pasi-psoriasis",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-pasi-psoriasis",
    status: "needs-review",
    seoTitle: "Score PASI (Psoriasis Area and Severity Index) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score PASI (Psoriasis Area and Severity Index). Puntaje 0-72; estándar de gravedad de psoriasis en placa y cálculo de respuesta terapéutica (PASI 75, PASI 90, PASI 100)",
    references: [
      {
        title: "Fredriksson T, Pettersson U. Dermatologica 1978;157(4):238-244.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-983",
    catalogNumber: 983,
    slug: "regla-nueves-wallace-quemados",
    name: "Regla de los Nueves de Wallace para Superficie Corporal Quemada en Adultos",
    shortName: "Regla de los Nueves de Wallace para Superficie Corporal Quemada en Adultos",
    synonyms: ["Regla de los Nueves de Wallace para Superficie Corporal Quemada en Adultos", "regla-nueves-wallace-quemados"],
    description: "Regla de los Nueves de Wallace para Superficie Corporal Quemada en Adultos. Entradas: Cabeza y cuello (9%), Cada brazo (9% x 2), Tórax anterior (9%), Abdomen anterior (9%), Espalda superior (9%), Espalda inferior (9%), Cada pierna (18% x 2), Genitales/periné (1%). Salida e interpretación: Porcentaje total de SCQ de 2do y 3er grado para cálculo inmediato de reanimación hídrica.",
    shortDescription: "Porcentaje total de SCQ de 2do y 3er grado para cálculo inmediato de reanimación hídrica",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["regla-nueves-wallace-quemados", "general", "medicina", "calculadora"],
    route: "/calculadoras/regla-nueves-wallace-quemados",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/regla-nueves-wallace-quemados",
    status: "needs-review",
    seoTitle: "Regla de los Nueves de Wallace para Superficie Corporal Quemada en Adultos - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Regla de los Nueves de Wallace para Superficie Corporal Quemada en Adultos. Porcentaje total de SCQ de 2do y 3er grado para cálculo inmediato de reanimación hídrica",
    references: [
      {
        title: "Wallace AB. Lancet 1951;1(6653):513-519.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-984",
    catalogNumber: 984,
    slug: "grafico-lund-browder-quemados",
    name: "Gráfico de Lund y Browder para Quemaduras Pediátricas y del Adulto",
    shortName: "Gráfico de Lund y Browder para Quemaduras Pediátricas y del Adulto",
    synonyms: ["Gráfico de Lund y Browder para Quemaduras Pediátricas y del Adulto", "grafico-lund-browder-quemados"],
    description: "Gráfico de Lund y Browder para Quemaduras Pediátricas y del Adulto. Entradas: Ajuste proporcional de la superficie quemada de cabeza y extremidades inferiores según edad (desde recién nacido hasta adulto). Salida e interpretación: Estimación exacta de SCQ sin sobrestimar cabeza en adultos ni subestimarla en lactantes.",
    shortDescription: "Estimación exacta de SCQ sin sobrestimar cabeza en adultos ni subestimarla en lactantes",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["grafico-lund-browder-quemados", "general", "medicina", "calculadora"],
    route: "/calculadoras/grafico-lund-browder-quemados",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/grafico-lund-browder-quemados",
    status: "needs-review",
    seoTitle: "Gráfico de Lund y Browder para Quemaduras Pediátricas y del Adulto - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Gráfico de Lund y Browder para Quemaduras Pediátricas y del Adulto. Estimación exacta de SCQ sin sobrestimar cabeza en adultos ni subestimarla en lactantes",
    references: [
      {
        title: "Lund CC, Browder NC. Surg Gynecol Obstet 1944;79:352-358.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-985",
    catalogNumber: 985,
    slug: "regla-palma-mano-quemaduras",
    name: "Regla de la Palma de la Mano para Quemaduras Dispersas",
    shortName: "Regla de la Palma de la Mano para Quemaduras Dispersas",
    synonyms: ["Regla de la Palma de la Mano para Quemaduras Dispersas", "regla-palma-mano-quemaduras"],
    description: "Regla de la Palma de la Mano para Quemaduras Dispersas. Entradas: La palma de la mano del paciente (incluyendo dedos extendidos) representa aproximadamente el 1% (o 0.8% sin dedos) de su propia superficie corporal total. Salida e interpretación: Cuantificación rápida de quemaduras parcheadas o irregulares.",
    shortDescription: "Cuantificación rápida de quemaduras parcheadas o irregulares",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["regla-palma-mano-quemaduras", "general", "medicina", "calculadora"],
    route: "/calculadoras/regla-palma-mano-quemaduras",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/regla-palma-mano-quemaduras",
    status: "needs-review",
    seoTitle: "Regla de la Palma de la Mano para Quemaduras Dispersas - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Regla de la Palma de la Mano para Quemaduras Dispersas. Cuantificación rápida de quemaduras parcheadas o irregulares",
    references: [
      {
        title: "Perry RJ, et al. Burns 2001;27(7):720-724.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-986",
    catalogNumber: 986,
    slug: "score-scorten-net-sjs",
    name: "Score SCORTEN para Necrólisis Epidérmica Tóxica y Síndrome de Stevens-Johnson",
    shortName: "Score SCORTEN para Necrólisis Epidérmica Tóxica y Síndrome de Stevens-Johnson",
    synonyms: ["Score SCORTEN para Necrólisis Epidérmica Tóxica y Síndrome de Stevens-Johnson", "score-scorten-net-sjs"],
    description: "Score SCORTEN para Necrólisis Epidérmica Tóxica y Síndrome de Stevens-Johnson. Entradas: Edad >= 40 años, Frecuencia cardíaca >= 120 lpm, Cáncer/neoplasia hematológica, Superficie corporal desprendida > 10%, Urea sérica > 28 mg/dL (BUN > 10 mmol/L), Glucemia > 252 mg/dL, Bicarbonato sérico < 20 mEq/L. Salida e interpretación: Puntuación 0-7 y tasa porcentual de mortalidad a 28 días (3.2% en 0-1 punto hasta 90% en >= 5 puntos).",
    shortDescription: "Puntuación 0-7 y tasa porcentual de mortalidad a 28 días (3.2% en 0-1 punto hasta 90% en >= 5 puntos)",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["score-scorten-net-sjs", "general", "medicina", "calculadora"],
    route: "/calculadoras/score-scorten-net-sjs",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-scorten-net-sjs",
    status: "needs-review",
    seoTitle: "Score SCORTEN para Necrólisis Epidérmica Tóxica y Síndrome de Stevens-Johnson - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score SCORTEN para Necrólisis Epidérmica Tóxica y Síndrome de Stevens-Johnson. Puntuación 0-7 y tasa porcentual de mortalidad a 28 días (3.2% en 0-1 punto hasta 90% en >= 5 puntos)",
    references: [
      {
        title: "Bastuji-Garin S, et al. Dermatology 2000;200(3):201-206.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-987",
    catalogNumber: 987,
    slug: "dlqi-calidad-vida-dermatologia",
    name: "DLQI (Dermatology Life Quality Index - Calidad de Vida en Dermatología)",
    shortName: "DLQI (Dermatology Life Quality Index - Calidad de Vida en Dermatología)",
    synonyms: ["DLQI (Dermatology Life Quality Index - Calidad de Vida en Dermatología)", "dlqi-calidad-vida-dermatologia"],
    description: "DLQI (Dermatology Life Quality Index - Calidad de Vida en Dermatología). Entradas: 10 preguntas autoadministradas sobre síntomas, vergüenza, compras/hogar, ropa, ocio, deporte, trabajo/estudios, relaciones, sexualidad y tratamiento. Salida e interpretación: Puntuación 0-30 (impacto: 0-1 nulo, 2-5 pequeño, 6-10 moderado, 11-20 muy grande, 21-30 extremadamente grande).",
    shortDescription: "Puntuación 0-30 (impacto: 0-1 nulo, 2-5 pequeño, 6-10 moderado, 11-20 muy grande, 21-30 extremadamente grande)",
    category: "general",
    specialties: ["general"],
    type: "assessment",
    keywords: ["dlqi-calidad-vida-dermatologia", "general", "medicina", "calculadora"],
    route: "/calculadoras/dlqi-calidad-vida-dermatologia",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/dlqi-calidad-vida-dermatologia",
    status: "needs-review",
    seoTitle: "DLQI (Dermatology Life Quality Index - Calidad de Vida en Dermatología) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para DLQI (Dermatology Life Quality Index - Calidad de Vida en Dermatología). Puntuación 0-30 (impacto: 0-1 nulo, 2-5 pequeño, 6-10 moderado, 11-20 muy grande, 21-30 extremadamente grande)",
    references: [
      {
        title: "Finlay AY, Khan GK. Clin Exp Dermatol 1994;19(3):210-216.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-988",
    catalogNumber: 988,
    slug: "scorad-dermatitis-atopica",
    name: "Score SCORAD (Scoring Atopic Dermatitis para Dermatitis Atópica)",
    shortName: "Score SCORAD (Scoring Atopic Dermatitis para Dermatitis Atópica)",
    synonyms: ["Score SCORAD (Scoring Atopic Dermatitis para Dermatitis Atópica)", "scorad-dermatitis-atopica"],
    description: "Score SCORAD (Scoring Atopic Dermatitis para Dermatitis Atópica). Entradas: A: Extensión de eccema por regla de los 9 (0-100), B: Intensidad de 6 signos (eritema, edema, costras, excoriación, liquenificación, sequedad: 0-18), C: Síntomas subjetivos (prurito y pérdida de sueño en EVA: 0-20). Salida e interpretación: SCORAD = A/5 + 7B/2 + C (rango 0-103); < 25 leve, 25-50 moderada, > 50 severa.",
    shortDescription: "SCORAD = A/5 + 7B/2 + C (rango 0-103); < 25 leve, 25-50 moderada, > 50 severa",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["scorad-dermatitis-atopica", "general", "medicina", "calculadora"],
    route: "/calculadoras/scorad-dermatitis-atopica",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/scorad-dermatitis-atopica",
    status: "needs-review",
    seoTitle: "Score SCORAD (Scoring Atopic Dermatitis para Dermatitis Atópica) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score SCORAD (Scoring Atopic Dermatitis para Dermatitis Atópica). SCORAD = A/5 + 7B/2 + C (rango 0-103); < 25 leve, 25-50 moderada, > 50 severa",
    references: [
      {
        title: "European Task Force on Atopic Dermatitis. Dermatology 1993;186(1):23-31.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-989",
    catalogNumber: 989,
    slug: "easi-score-eczema-atopico",
    name: "EASI (Eczema Area and Severity Index)",
    shortName: "EASI (Eczema Area and Severity Index)",
    synonyms: ["EASI (Eczema Area and Severity Index)", "easi-score-eczema-atopico"],
    description: "EASI (Eczema Area and Severity Index). Entradas: Intensidad de eritema, infiltración, excoriación y liquenificación (0-3) ponderada por superficie corporal en 4 regiones anatómicas. Salida e interpretación: Puntaje 0-72; estándar utilizado para aprobación y monitorización de anticuerpos monoclonales (dupilumab, tralokinumab) en dermatitis atópica.",
    shortDescription: "Puntaje 0-72; estándar utilizado para aprobación y monitorización de anticuerpos monoclonales (dupilumab, tralokinumab) en dermatitis atópica",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["easi-score-eczema-atopico", "general", "medicina", "calculadora"],
    route: "/calculadoras/easi-score-eczema-atopico",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/easi-score-eczema-atopico",
    status: "needs-review",
    seoTitle: "EASI (Eczema Area and Severity Index) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para EASI (Eczema Area and Severity Index). Puntaje 0-72; estándar utilizado para aprobación y monitorización de anticuerpos monoclonales (dupilumab, tralokinumab) en dermatitis atópica",
    references: [
      {
        title: "Hanifin JM, et al. Exp Dermatol 2001;10(1):11-18.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-990",
    catalogNumber: 990,
    slug: "regla-abcde-melanoma-cutaneo",
    name: "Regla ABCDE de Tamizaje de Melanoma Maligno Cutáneo",
    shortName: "Regla ABCDE de Tamizaje de Melanoma Maligno Cutáneo",
    synonyms: ["Regla ABCDE de Tamizaje de Melanoma Maligno Cutáneo", "regla-abcde-melanoma-cutaneo"],
    description: "Regla ABCDE de Tamizaje de Melanoma Maligno Cutáneo. Entradas: Asimetría lesional, Bordes irregulares o festoneados, Color abigarrado o heterogéneo (múltiples tonos), Diámetro > 6 mm, Evolución o cambios dinámicos recientes de tamaño/forma. Salida e interpretación: Criterio de sospecha para dermatoscopía y biopsia escisional diagnóstica.",
    shortDescription: "Criterio de sospecha para dermatoscopía y biopsia escisional diagnóstica",
    category: "general",
    specialties: ["general"],
    type: "assessment",
    keywords: ["regla-abcde-melanoma-cutaneo", "general", "medicina", "calculadora"],
    route: "/calculadoras/regla-abcde-melanoma-cutaneo",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/regla-abcde-melanoma-cutaneo",
    status: "needs-review",
    seoTitle: "Regla ABCDE de Tamizaje de Melanoma Maligno Cutáneo - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Regla ABCDE de Tamizaje de Melanoma Maligno Cutáneo. Criterio de sospecha para dermatoscopía y biopsia escisional diagnóstica",
    references: [
      {
        title: "Friedman RJ, et al. CA Cancer J Clin 1985;35(3):130-151.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-991",
    catalogNumber: 991,
    slug: "breslow-clark-melanoma-estadiaje",
    name: "Breslow y categoría T del melanoma (AJCC 8)",
    shortName: "Breslow y categoría T del melanoma (AJCC 8)",
    synonyms: ["Índice de Breslow y Niveles de Clark para Melanoma Cutáneo", "breslow-clark-melanoma-estadiaje"],
    description: "Calcula la categoría T histopatológica según espesor de Breslow y ulceración. No calcula el estadio TNM completo ni niveles de Clark.",
    shortDescription: "Calcula la categoría T histopatológica según espesor de Breslow y ulceración. No calcula el estadio TNM completo ni niveles de Clark.",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["breslow-clark-melanoma-estadiaje", "general", "medicina", "calculadora"],
    route: "/calculadoras/breslow-clark-melanoma-estadiaje",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/breslow-clark-melanoma-estadiaje",
    status: "needs-review",
    seoTitle: "Breslow y categoría T del melanoma (AJCC 8) — All Medical Tools",
    seoDescription: "Calcula la categoría T histopatológica según espesor de Breslow y ulceración. No calcula el estadio TNM completo ni niveles de Clark.",
    references: [
      {
        title: "Breslow A. Ann Surg 1970;172(5):902-908; Clark WH Jr, et al. Cancer Res 1969.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-992",
    catalogNumber: 992,
    slug: "clasificacion-hurley-hidradenitis-supurativa",
    name: "Clasificación de Hurley para Hidradenitis Supurativa",
    shortName: "Clasificación de Hurley para Hidradenitis Supurativa",
    synonyms: ["Clasificación de Hurley para Hidradenitis Supurativa", "clasificacion-hurley-hidradenitis-supurativa"],
    description: "Clasificación de Hurley para Hidradenitis Supurativa. Entradas: Estadio I (abscesos únicos o múltiples aislados sin fístulas ni cicatrices), Estadio II (abscesos recurrentes con fístulas y cicatrización pero separados), Estadio III (afectación difusa con múltiples fístulas interconectadas y placas induradas en toda el área). Salida e interpretación: Guía de escalada desde antibióticos tópicos a biológicos (adalimumab) y exéresis quirúrgica en bloque.",
    shortDescription: "Guía de escalada desde antibióticos tópicos a biológicos (adalimumab) y exéresis quirúrgica en bloque",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["clasificacion-hurley-hidradenitis-supurativa", "general", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-hurley-hidradenitis-supurativa",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-hurley-hidradenitis-supurativa",
    status: "needs-review",
    seoTitle: "Clasificación de Hurley para Hidradenitis Supurativa - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Hurley para Hidradenitis Supurativa. Guía de escalada desde antibióticos tópicos a biológicos (adalimumab) y exéresis quirúrgica en bloque",
    references: [
      {
        title: "Hurley HJ. Dermatology. 1989.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-993",
    catalogNumber: 993,
    slug: "score-sartorius-hidradenitis-supurativa",
    name: "Score Sartorius Original (2003) para Hidradenitis Supurativa",
    shortName: "Score Sartorius Original (2003) para Hidradenitis Supurativa",
    synonyms: ["Score Sartorius Original (2003) para Hidradenitis Supurativa", "score-sartorius-hidradenitis-supurativa"],
    description: "Score Sartorius Original (2003) para Hidradenitis Supurativa. Entradas: Conteo de fístulas, nódulos inflamatorios, abscesos, cicatrices y distancia entre lesiones en axilas, ingles, glúteos y mamas. Salida e interpretación: Puntuación descriptiva del Sartorius ORIGINAL 2003 con recuentos y distancias por región; no compara directamente con las revisiones 2007/2009.",
    shortDescription: "Puntuación descriptiva del Sartorius ORIGINAL 2003 con recuentos y distancias por región; no compara directamente con las revisiones 2007/2009",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["score-sartorius-hidradenitis-supurativa", "general", "medicina", "calculadora"],
    route: "/calculadoras/score-sartorius-hidradenitis-supurativa",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-sartorius-hidradenitis-supurativa",
    status: "needs-review",
    seoTitle: "Score Sartorius Original (2003) para Hidradenitis Supurativa - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score Sartorius Original (2003) para Hidradenitis Supurativa. Puntuación descriptiva del Sartorius ORIGINAL 2003 con recuentos y distancias por región; no compara directamente con las revisiones 2007/2009",
    references: [
      {
        title: "Sartorius K, et al. Br J Dermatol 2003;149(1):211-213.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-994",
    catalogNumber: 994,
    slug: "fototipos-fitzpatrick-piel",
    name: "Fototipos Cutáneos de Fitzpatrick (Escala I a VI)",
    shortName: "Fototipos Cutáneos de Fitzpatrick (Escala I a VI)",
    synonyms: ["Fototipos Cutáneos de Fitzpatrick (Escala I a VI)", "fototipos-fitzpatrick-piel"],
    description: "Fototipos Cutáneos de Fitzpatrick (Escala I a VI). Entradas: Respuesta al eritema solar y capacidad de bronceado: Tipo I (siempre se quema, nunca se broncea) a Tipo VI (piel negra profundamente pigmentada). Salida e interpretación: Determinación del factor de protección solar (FPS) requerido y parámetros de fototerapia/láser.",
    shortDescription: "Determinación del factor de protección solar (FPS) requerido y parámetros de fototerapia/láser",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["fototipos-fitzpatrick-piel", "general", "medicina", "calculadora"],
    route: "/calculadoras/fototipos-fitzpatrick-piel",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/fototipos-fitzpatrick-piel",
    status: "needs-review",
    seoTitle: "Fototipos Cutáneos de Fitzpatrick (Escala I a VI) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Fototipos Cutáneos de Fitzpatrick (Escala I a VI). Determinación del factor de protección solar (FPS) requerido y parámetros de fototerapia/láser",
    references: [
      {
        title: "Fitzpatrick TB. Arch Dermatol 1988;124(6):869-871.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-995",
    catalogNumber: 995,
    slug: "score-push-cicatrizacion-ulceras",
    name: "Score PUSH (Pressure Ulcer Scale for Healing de Cicatrización de Úlceras)",
    shortName: "Score PUSH (Pressure Ulcer Scale for Healing de Cicatrización de Úlceras)",
    synonyms: ["Score PUSH (Pressure Ulcer Scale for Healing de Cicatrización de Úlceras)", "score-push-cicatrizacion-ulceras"],
    description: "Score PUSH (Pressure Ulcer Scale for Healing de Cicatrización de Úlceras). Entradas: Longitud x anchura del área de la úlcera (cm²), cantidad de exudado (ninguno, escaso, moderado, abundante) y tipo de tejido en el lecho (necrótico, esfacelado, granulación, epitelización). Salida e interpretación: Puntuación 0-17 que monitoriza objetivamente la curación tisular a lo largo de las semanas.",
    shortDescription: "Puntuación 0-17 que monitoriza objetivamente la curación tisular a lo largo de las semanas",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["score-push-cicatrizacion-ulceras", "general", "medicina", "calculadora"],
    route: "/calculadoras/score-push-cicatrizacion-ulceras",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-push-cicatrizacion-ulceras",
    status: "needs-review",
    seoTitle: "Score PUSH (Pressure Ulcer Scale for Healing de Cicatrización de Úlceras) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score PUSH (Pressure Ulcer Scale for Healing de Cicatrización de Úlceras). Puntuación 0-17 que monitoriza objetivamente la curación tisular a lo largo de las semanas",
    references: [
      {
        title: "Thomas DR, et al. Adv Wound Care 1997;10(5):96-101.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-996",
    catalogNumber: 996,
    slug: "clasificacion-wagner-pie-diabetico",
    name: "Clasificación de Wagner para Úlcera de Pie Diabético",
    shortName: "Clasificación de Wagner para Úlcera de Pie Diabético",
    synonyms: ["Clasificación de Wagner para Úlcera de Pie Diabético", "clasificacion-wagner-pie-diabetico"],
    description: "Clasificación de Wagner para Úlcera de Pie Diabético. Entradas: Grado 0 (pie de riesgo sin lesión), Grado 1 (úlcera superficial), Grado 2 (úlcera profunda a tendón/cápsula), Grado 3 (osteomielitis o absceso profundo), Grado 4 (gangrena localizada en antepié/talón), Grado 5 (gangrena extensa de todo el pie). Salida e interpretación: Algoritmo quirúrgico y requerimiento de desbridamiento vs amputación.",
    shortDescription: "Algoritmo quirúrgico y requerimiento de desbridamiento vs amputación",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["clasificacion-wagner-pie-diabetico", "general", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-wagner-pie-diabetico",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-wagner-pie-diabetico",
    status: "needs-review",
    seoTitle: "Clasificación de Wagner para Úlcera de Pie Diabético - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Wagner para Úlcera de Pie Diabético. Algoritmo quirúrgico y requerimiento de desbridamiento vs amputación",
    references: [
      {
        title: "Wagner FW Jr. Foot Ankle 1981;2(2):64-122.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-997",
    catalogNumber: 997,
    slug: "clasificacion-texas-pie-diabetico",
    name: "Clasificación de Texas para Úlcera de Pie Diabético (Grado y Estadio)",
    shortName: "Clasificación de Texas para Úlcera de Pie Diabético (Grado y Estadio)",
    synonyms: ["Clasificación de Texas para Úlcera de Pie Diabético (Grado y Estadio)", "clasificacion-texas-pie-diabetico"],
    description: "Clasificación de Texas para Úlcera de Pie Diabético (Grado y Estadio). Entradas: Matriz bidimensional de Grados anatómicos (0 preulceroso, 1 superficial, 2 tendón/cápsula, 3 hueso/articulación) combinados con Estadios fisiopatológicos (A limpia, B infectada, C isquémica, D infectada e isquémica). Salida e interpretación: Mayor precisión pronóstica de riesgo de amputación mayor frente a Wagner.",
    shortDescription: "Mayor precisión pronóstica de riesgo de amputación mayor frente a Wagner",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["clasificacion-texas-pie-diabetico", "general", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-texas-pie-diabetico",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-texas-pie-diabetico",
    status: "needs-review",
    seoTitle: "Clasificación de Texas para Úlcera de Pie Diabético (Grado y Estadio) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Texas para Úlcera de Pie Diabético (Grado y Estadio). Mayor precisión pronóstica de riesgo de amputación mayor frente a Wagner",
    references: [
      {
        title: "Armstrong DG, et al. Diabetes Care 1998;21(5):855-859.",
              }
    ],
    relatedToolSlugs: []
  }
];
