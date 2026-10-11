import { MedicalTool } from "../types/index.ts";

export const BATCH21_TOOLS: MedicalTool[] = [
  {
    id: "tool-amt-873",
    catalogNumber: 873,
    slug: "score-mgps-inflamacion-cancer",
    name: "Score Pronóstico de Glasgow Modificado (mGPS para Inflamación Sistémica en Cáncer)",
    shortName: "Score Pronóstico de Glasgow Modificado (mGPS para Inflamación Sistémica en Cáncer)",
    synonyms: ["Score Pronóstico de Glasgow Modificado (mGPS para Inflamación Sistémica en Cáncer)", "score-mgps-inflamacion-cancer"],
    description: "Score Pronóstico de Glasgow Modificado (mGPS para Inflamación Sistémica en Cáncer). Entradas: Proteína C reactiva (> 10 mg/L) y Albúmina sérica (< 3.5 g/dL). Salida e interpretación: Puntuación 0 (ambos normales), 1 (PCR elevada sola) o 2 (PCR elevada y albúmina baja); valor 2 predice menor supervivencia independiente del estadio.",
    shortDescription: "Puntuación 0 (ambos normales), 1 (PCR elevada sola) o 2 (PCR elevada y albúmina baja); valor 2 predice menor supervivencia independiente del estadio",
    category: "oncology",
    specialties: ["oncology","general"],
    type: "assessment",
    keywords: ["score-mgps-inflamacion-cancer", "oncology", "medicina", "calculadora"],
    route: "/calculadoras/score-mgps-inflamacion-cancer",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-mgps-inflamacion-cancer",
    status: "needs-review",
    seoTitle: "Score Pronóstico de Glasgow Modificado (mGPS para Inflamación Sistémica en Cáncer) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score Pronóstico de Glasgow Modificado (mGPS para Inflamación Sistémica en Cáncer). Puntuación 0 (ambos normales), 1 (PCR elevada sola) o 2 (PCR elevada y albúmina baja); valor 2 predice menor supervivencia independiente del estadio",
    references: [
      {
        title: "McMillan DC. Cancer Treat Rev 2013;39(5):534-540.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-874",
    catalogNumber: 874,
    slug: "brief-pain-inventory-bpi",
    name: "Escala de Valoración de Dolor BPI (Brief Pain Inventory Corto)",
    shortName: "Escala de Valoración de Dolor BPI (Brief Pain Inventory Corto)",
    synonyms: ["Escala de Valoración de Dolor BPI (Brief Pain Inventory Corto)", "brief-pain-inventory-bpi"],
    description: "Escala de Valoración de Dolor BPI (Brief Pain Inventory Corto). Entradas: Intensidad del dolor (peor, menor, media, actual de 0 a 10) e interferencia con 7 actividades de la vida diaria. Salida e interpretación: Puntuaciones compuestas de Severidad e Interferencia funcional en dolor oncológico crónico.",
    shortDescription: "Puntuaciones compuestas de Severidad e Interferencia funcional en dolor oncológico crónico",
    category: "oncology",
    specialties: ["oncology","general"],
    type: "assessment",
    keywords: ["brief-pain-inventory-bpi", "oncology", "medicina", "calculadora"],
    route: "/calculadoras/brief-pain-inventory-bpi",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/brief-pain-inventory-bpi",
    status: "needs-review",
    seoTitle: "Escala de Valoración de Dolor BPI (Brief Pain Inventory Corto) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Escala de Valoración de Dolor BPI (Brief Pain Inventory Corto). Puntuaciones compuestas de Severidad e Interferencia funcional en dolor oncológico crónico",
    references: [
      {
        title: "Cleeland CS, Ryan KM. Ann Acad Med Singap 1994;23(2):129-138.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-875",
    catalogNumber: 875,
    slug: "escala-abbey-dolor-demencia",
    name: "Escala Abbey de Dolor para Demencia Avanzada y Cuidados Paliativos",
    shortName: "Escala Abbey de Dolor para Demencia Avanzada y Cuidados Paliativos",
    synonyms: ["Escala Abbey de Dolor para Demencia Avanzada y Cuidados Paliativos", "escala-abbey-dolor-demencia"],
    description: "Escala Abbey de Dolor para Demencia Avanzada y Cuidados Paliativos. Entradas: 6 observaciones: vocalización (gemidos), expresión facial, lenguaje corporal, cambios de comportamiento, cambios fisiológicos (temperatura, PA, sudor) y cambios físicos cutáneos. Salida e interpretación: Puntuación 0-18 (0-2 sin dolor, 3-7 leve, 8-13 moderado, 14+ severo) en pacientes no comunicativos.",
    shortDescription: "Puntuación 0-18 (0-2 sin dolor, 3-7 leve, 8-13 moderado, 14+ severo) en pacientes no comunicativos",
    category: "oncology",
    specialties: ["oncology","general"],
    type: "assessment",
    keywords: ["escala-abbey-dolor-demencia", "oncology", "medicina", "calculadora"],
    route: "/calculadoras/escala-abbey-dolor-demencia",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-abbey-dolor-demencia",
    status: "needs-review",
    seoTitle: "Escala Abbey de Dolor para Demencia Avanzada y Cuidados Paliativos - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Escala Abbey de Dolor para Demencia Avanzada y Cuidados Paliativos. Puntuación 0-18 (0-2 sin dolor, 3-7 leve, 8-13 moderado, 14+ severo) en pacientes no comunicativos",
    references: [
      {
        title: "Abbey J, et al. Int J Palliat Nurs 2004;10(1):6-13.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-876",
    catalogNumber: 876,
    slug: "escala-painad-dolor-demencia",
    name: "Escala PAINAD (Pain Assessment in Advanced Dementia)",
    shortName: "Escala PAINAD (Pain Assessment in Advanced Dementia)",
    synonyms: ["Escala PAINAD (Pain Assessment in Advanced Dementia)", "escala-painad-dolor-demencia"],
    description: "Escala PAINAD (Pain Assessment in Advanced Dementia). Entradas: Respiración, vocalización negativa, expresión facial, lenguaje corporal y consolabilidad puntuados de 0 a 2. Salida e interpretación: Puntuación total 0-10 para valoración de analgesia en pacientes con deterioro cognitivo terminal.",
    shortDescription: "Puntuación total 0-10 para valoración de analgesia en pacientes con deterioro cognitivo terminal",
    category: "oncology",
    specialties: ["oncology","general"],
    type: "assessment",
    keywords: ["escala-painad-dolor-demencia", "oncology", "medicina", "calculadora"],
    route: "/calculadoras/escala-painad-dolor-demencia",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-painad-dolor-demencia",
    status: "needs-review",
    seoTitle: "Escala PAINAD (Pain Assessment in Advanced Dementia) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Escala PAINAD (Pain Assessment in Advanced Dementia). Puntuación total 0-10 para valoración de analgesia en pacientes con deterioro cognitivo terminal",
    references: [
      {
        title: "Warden V, et al. J Am Med Dir Assoc 2003;4(1):9-15.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-877",
    catalogNumber: 877,
    slug: "escala-mucositis-oral-oms",
    name: "Score de Severidad de Mucositis Oral de la OMS",
    shortName: "Score de Severidad de Mucositis Oral de la OMS",
    synonyms: ["Score de Severidad de Mucositis Oral de la OMS", "escala-mucositis-oral-oms"],
    description: "Score de Severidad de Mucositis Oral de la OMS. Entradas: Grado 0 (sin síntomas), Grado 1 (dolor/eritema, come alimentos sólidos), Grado 2 (úlceras, tolera dieta líquida), Grado 3 (úlceras extensas, tolera solo líquidos), Grado 4 (alimentación oral imposible). Salida e interpretación: Monitorización de toxicidad mucosal por quimioterapia/radioterapia de cabeza y cuello.",
    shortDescription: "Monitorización de toxicidad mucosal por quimioterapia/radioterapia de cabeza y cuello",
    category: "oncology",
    specialties: ["oncology","general"],
    type: "reference",
    keywords: ["escala-mucositis-oral-oms", "oncology", "medicina", "calculadora"],
    route: "/calculadoras/escala-mucositis-oral-oms",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-mucositis-oral-oms",
    status: "needs-review",
    seoTitle: "Score de Severidad de Mucositis Oral de la OMS - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score de Severidad de Mucositis Oral de la OMS. Monitorización de toxicidad mucosal por quimioterapia/radioterapia de cabeza y cuello",
    references: [
      {
        title: "World Health Organization. Handbook for Reporting Results of Cancer Treatment. 1979.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-878",
    catalogNumber: 878,
    slug: "criterios-ctcae-neuropatia-quimioterapia",
    name: "Criterios CTCAE v5.0 para Gradación de Neuropatía Periférica Inducida por Quimioterapia (CIPN)",
    shortName: "Criterios CTCAE v5.0 para Gradación de Neuropatía Periférica Inducida por Quimioterapia (CIPN)",
    synonyms: ["Criterios CTCAE v5.0 para Gradación de Neuropatía Periférica Inducida por Quimioterapia (CIPN)", "criterios-ctcae-neuropatia-quimioterapia"],
    description: "Criterios CTCAE v5.0 para Gradación de Neuropatía Periférica Inducida por Quimioterapia (CIPN). Entradas: Grado 1 (parestesias asintomáticas sin pérdida de función), Grado 2 (parestesias que interfieren con AVD instrumentales), Grado 3 (interfiere con AVD básicas de autocuidado), Grado 4 (discapacidad discapacitante). Salida e interpretación: Guía estandarizada para ajuste de dosis o suspensión temporal de platinos, taxanos o bortezomib.",
    shortDescription: "Guía estandarizada para ajuste de dosis o suspensión temporal de platinos, taxanos o bortezomib",
    category: "oncology",
    specialties: ["oncology","general"],
    type: "reference",
    keywords: ["criterios-ctcae-neuropatia-quimioterapia", "oncology", "medicina", "calculadora"],
    route: "/calculadoras/criterios-ctcae-neuropatia-quimioterapia",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/criterios-ctcae-neuropatia-quimioterapia",
    status: "needs-review",
    seoTitle: "Criterios CTCAE v5.0 para Gradación de Neuropatía Periférica Inducida por Quimioterapia (CIPN) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Criterios CTCAE v5.0 para Gradación de Neuropatía Periférica Inducida por Quimioterapia (CIPN). Guía estandarizada para ajuste de dosis o suspensión temporal de platinos, taxanos o bortezomib",
    references: [
      {
        title: "National Cancer Institute. Common Terminology Criteria for Adverse Events (CTCAE) v5.0. 2017.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-879",
    catalogNumber: 879,
    slug: "score-gpa-metastasis-cerebrales",
    name: "Score de Pronóstico en Metástasis Cerebrales (GPA - Graded Prognostic Assessment)",
    shortName: "Score de Pronóstico en Metástasis Cerebrales (GPA - Graded Prognostic Assessment)",
    synonyms: ["Score de Pronóstico en Metástasis Cerebrales (GPA - Graded Prognostic Assessment)", "score-gpa-metastasis-cerebrales"],
    description: "Score de Pronóstico en Metástasis Cerebrales (GPA - Graded Prognostic Assessment). Entradas: Edad, Karnofsky Performance Status, número de metástasis cerebrales cerebrales (1 vs 2-3 vs >= 4) y presencia de metástasis extracraneales. Salida e interpretación: Puntuación 0.0 a 4.0 con supervivencia media esperada en meses para decidir entre radiocirugía estereotáxica (SRS) vs holocraneal.",
    shortDescription: "Puntuación 0.0 a 4.0 con supervivencia media esperada en meses para decidir entre radiocirugía estereotáxica (SRS) vs holocraneal",
    category: "oncology",
    specialties: ["oncology","general"],
    type: "calculator",
    keywords: ["score-gpa-metastasis-cerebrales", "oncology", "medicina", "calculadora"],
    route: "/calculadoras/score-gpa-metastasis-cerebrales",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-gpa-metastasis-cerebrales",
    status: "needs-review",
    seoTitle: "Score de Pronóstico en Metástasis Cerebrales (GPA - Graded Prognostic Assessment) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score de Pronóstico en Metástasis Cerebrales (GPA - Graded Prognostic Assessment). Puntuación 0.0 a 4.0 con supervivencia media esperada en meses para decidir entre radiocirugía estereotáxica (SRS) vs holocraneal",
    references: [
      {
        title: "Sperduto PW, et al. Int J Radiat Oncol Biol Phys 2012;82(5):2111-2117.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-880",
    catalogNumber: 880,
    slug: "score-ds-gpa-especifico-tumor",
    name: "Score DS-GPA Específico por Diagnóstico para Metástasis Cerebrales",
    shortName: "Score DS-GPA Específico por Diagnóstico para Metástasis Cerebrales",
    synonyms: ["Score DS-GPA Específico por Diagnóstico para Metástasis Cerebrales", "score-ds-gpa-especifico-tumor"],
    description: "Score DS-GPA Específico por Diagnóstico para Metástasis Cerebrales. Entradas: Subtipo histológico y molecular del tumor primario (mama HER2/ER, pulmón EGFR/ALK, melanoma BRAF, renal) combinado con KPS y número de lesiones. Salida e interpretación: Supervivencia estimada personalizada en la era de terapias dirigidas.",
    shortDescription: "Supervivencia estimada personalizada en la era de terapias dirigidas",
    category: "oncology",
    specialties: ["oncology","general"],
    type: "calculator",
    keywords: ["score-ds-gpa-especifico-tumor", "oncology", "medicina", "calculadora"],
    route: "/calculadoras/score-ds-gpa-especifico-tumor",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-ds-gpa-especifico-tumor",
    status: "needs-review",
    seoTitle: "Score DS-GPA Específico por Diagnóstico para Metástasis Cerebrales - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score DS-GPA Específico por Diagnóstico para Metástasis Cerebrales. Supervivencia estimada personalizada en la era de terapias dirigidas",
    references: [
      {
        title: "Sperduto PW, et al. J Clin Oncol 2020;38(35):4167-4178.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-881",
    catalogNumber: 881,
    slug: "score-compresion-medular-maligna",
    name: "Score de Riesgo de Compresión Medular Maligna",
    shortName: "Score de Riesgo de Compresión Medular Maligna",
    synonyms: ["Score de Riesgo de Compresión Medular Maligna", "score-compresion-medular-maligna"],
    description: "Score de Riesgo de Compresión Medular Maligna. Entradas: Dolor raquídeo progresivo, radiculopatía, debilidad motora simétrica/asimétrica, nivel sensitivo y disfunción vesical/esfinteriana. Salida e interpretación: Indicación de resonancia magnética urgente de columna completa en menos de 24 horas y dexametasona a dosis altas (16 mg/día).",
    shortDescription: "Indicación de resonancia magnética urgente de columna completa en menos de 24 horas y dexametasona a dosis altas (16 mg/día)",
    category: "oncology",
    specialties: ["oncology","general"],
    type: "assessment",
    keywords: ["score-compresion-medular-maligna", "oncology", "medicina", "calculadora"],
    route: "/calculadoras/score-compresion-medular-maligna",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-compresion-medular-maligna",
    status: "needs-review",
    seoTitle: "Score de Riesgo de Compresión Medular Maligna - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score de Riesgo de Compresión Medular Maligna. Indicación de resonancia magnética urgente de columna completa en menos de 24 horas y dexametasona a dosis altas (16 mg/día)",
    references: [
      {
        title: "National Institute for Health and Care Excellence (NICE). Spinal metastases and metastatic spinal cord compression. NG234. 2023.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-882",
    catalogNumber: 882,
    slug: "das28-vsg-artritis-reumatoide",
    name: "DAS28-VSG (Disease Activity Score en 28 Articulaciones con VSG)",
    shortName: "DAS28-VSG (Disease Activity Score en 28 Articulaciones con VSG)",
    synonyms: ["DAS28-VSG (Disease Activity Score en 28 Articulaciones con VSG)", "das28-vsg-artritis-reumatoide"],
    description: "DAS28-VSG (Disease Activity Score en 28 Articulaciones con VSG). Entradas: Número de articulaciones dolorosas (0-28), número de articulaciones tumefactas (0-28), VSG (mm/h) y valoración global de salud del paciente (0-100 mm). Salida e interpretación: Puntaje continuo: Remisión (< 2.6), Baja actividad (2.6-3.2), Moderada (3.2-5.1), Alta actividad (> 5.1).",
    shortDescription: "Puntaje continuo: Remisión (< 2.6), Baja actividad (2.6-3.2), Moderada (3.2-5.1), Alta actividad (> 5.1)",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["das28-vsg-artritis-reumatoide", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/das28-vsg-artritis-reumatoide",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/das28-vsg-artritis-reumatoide",
    status: "needs-review",
    seoTitle: "DAS28-VSG (Disease Activity Score en 28 Articulaciones con VSG) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para DAS28-VSG (Disease Activity Score en 28 Articulaciones con VSG). Puntaje continuo: Remisión (< 2.6), Baja actividad (2.6-3.2), Moderada (3.2-5.1), Alta actividad (> 5.1)",
    references: [
      {
        title: "Prevoo ML, et al. Arthritis Rheum 1995;38(1):44-48.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-883",
    catalogNumber: 883,
    slug: "das28-pcr-artritis-reumatoide",
    name: "DAS28-PCR (Disease Activity Score en 28 Articulaciones con PCR)",
    shortName: "DAS28-PCR (Disease Activity Score en 28 Articulaciones con PCR)",
    synonyms: ["DAS28-PCR (Disease Activity Score en 28 Articulaciones con PCR)", "das28-pcr-artritis-reumatoide"],
    description: "DAS28-PCR (Disease Activity Score en 28 Articulaciones con PCR). Entradas: Articulaciones dolorosas (0-28), articulaciones tumefactas (0-28), PCR sérica (mg/L) y valoración global (0-100 mm). Salida e interpretación: Puntaje DAS28-PCR con menor influencia de la edad y la anemia que la VSG.",
    shortDescription: "Puntaje DAS28-PCR con menor influencia de la edad y la anemia que la VSG",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["das28-pcr-artritis-reumatoide", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/das28-pcr-artritis-reumatoide",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/das28-pcr-artritis-reumatoide",
    status: "needs-review",
    seoTitle: "DAS28-PCR (Disease Activity Score en 28 Articulaciones con PCR) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para DAS28-PCR (Disease Activity Score en 28 Articulaciones con PCR). Puntaje DAS28-PCR con menor influencia de la edad y la anemia que la VSG",
    references: [
      {
        title: "Wells G, et al. Ann Rheum Dis 2009;68(6):954-960.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-884",
    catalogNumber: 884,
    slug: "cdai-artritis-reumatoide",
    name: "CDAI (Clinical Disease Activity Index para Artritis Reumatoide)",
    shortName: "CDAI (Clinical Disease Activity Index para Artritis Reumatoide)",
    synonyms: ["CDAI (Clinical Disease Activity Index para Artritis Reumatoide)", "cdai-artritis-reumatoide"],
    description: "CDAI (Clinical Disease Activity Index para Artritis Reumatoide). Entradas: Articulaciones dolorosas (0-28) + Articulaciones tumefactas (0-28) + Valoración global del paciente (0-10) + Valoración global del médico (0-10). Salida e interpretación: Suma simple 0-76 realizable en consulta sin necesidad de análisis de laboratorio inmediatos.",
    shortDescription: "Suma simple 0-76 realizable en consulta sin necesidad de análisis de laboratorio inmediatos",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["cdai-artritis-reumatoide", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/cdai-artritis-reumatoide",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/cdai-artritis-reumatoide",
    status: "needs-review",
    seoTitle: "CDAI (Clinical Disease Activity Index para Artritis Reumatoide) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para CDAI (Clinical Disease Activity Index para Artritis Reumatoide). Suma simple 0-76 realizable en consulta sin necesidad de análisis de laboratorio inmediatos",
    references: [
      {
        title: "Aletaha D, et al. Arthritis Res Ther 2005;7(4):R796-R806.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-885",
    catalogNumber: 885,
    slug: "sdai-artritis-reumatoide",
    name: "SDAI (Simplified Disease Activity Index para Artritis Reumatoide)",
    shortName: "SDAI (Simplified Disease Activity Index para Artritis Reumatoide)",
    synonyms: ["SDAI (Simplified Disease Activity Index para Artritis Reumatoide)", "sdai-artritis-reumatoide"],
    description: "SDAI (Simplified Disease Activity Index para Artritis Reumatoide). Entradas: CDAI + PCR sérica (mg/dL). Salida e interpretación: Puntuación continua: Remisión (<= 3.3), Baja (3.3-11), Moderada (11-26), Alta (> 26).",
    shortDescription: "Puntuación continua: Remisión (<= 3.3), Baja (3.3-11), Moderada (11-26), Alta (> 26)",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["sdai-artritis-reumatoide", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/sdai-artritis-reumatoide",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/sdai-artritis-reumatoide",
    status: "needs-review",
    seoTitle: "SDAI (Simplified Disease Activity Index para Artritis Reumatoide) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para SDAI (Simplified Disease Activity Index para Artritis Reumatoide). Puntuación continua: Remisión (<= 3.3), Baja (3.3-11), Moderada (11-26), Alta (> 26)",
    references: [
      {
        title: "Smolen JS, et al. Rheumatology (Oxford) 2003;42(2):244-257.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-886",
    catalogNumber: 886,
    slug: "criterios-acr-eular-artritis-reumatoide",
    name: "Criterios de Clasificación ACR/EULAR 2010 para Artritis Reumatoide",
    shortName: "Criterios de Clasificación ACR/EULAR 2010 para Artritis Reumatoide",
    synonyms: ["Criterios de Clasificación ACR/EULAR 2010 para Artritis Reumatoide", "criterios-acr-eular-artritis-reumatoide"],
    description: "Criterios de Clasificación ACR/EULAR 2010 para Artritis Reumatoide. Entradas: Compromiso articular (0-5 puntos), serología FR o anti-CCP (0-3), reactantes de fase aguda VSG/PCR (0-1) y duración de síntomas >= 6 semanas (0-1). Salida e interpretación: Puntuación >= 6 de 10 clasifica con certeza Artritis Reumatoide definida para inicio temprano de FAME.",
    shortDescription: "Puntuación >= 6 de 10 clasifica con certeza Artritis Reumatoide definida para inicio temprano de FAME",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "assessment",
    keywords: ["criterios-acr-eular-artritis-reumatoide", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/criterios-acr-eular-artritis-reumatoide",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/criterios-acr-eular-artritis-reumatoide",
    status: "needs-review",
    seoTitle: "Criterios de Clasificación ACR/EULAR 2010 para Artritis Reumatoide - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Criterios de Clasificación ACR/EULAR 2010 para Artritis Reumatoide. Puntuación >= 6 de 10 clasifica con certeza Artritis Reumatoide definida para inicio temprano de FAME",
    references: [
      {
        title: "Aletaha D, et al. Arthritis Rheum 2010;62(9):2569-2581.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-887",
    catalogNumber: 887,
    slug: "sledai-2k-actividad-lupus",
    name: "SLEDAI-2K (Systemic Lupus Erythematosus Disease Activity Index 2000)",
    shortName: "SLEDAI-2K (Systemic Lupus Erythematosus Disease Activity Index 2000)",
    synonyms: ["SLEDAI-2K (Systemic Lupus Erythematosus Disease Activity Index 2000)", "sledai-2k-actividad-lupus"],
    description: "SLEDAI-2K (Systemic Lupus Erythematosus Disease Activity Index 2000). Entradas: 24 descriptores clínicos y serológicos de actividad lúpica en los últimos 10 días con ponderaciones específicas de 1 a 8 puntos. Salida e interpretación: Puntuación descriptiva de actividad de 0 a 105 según descriptores atribuidos a lupus en los últimos 10 días; no indica ajuste inmunosupresor automático.",
    shortDescription: "Puntuación descriptiva de actividad de 0 a 105 según descriptores atribuidos a lupus en los últimos 10 días; no indica ajuste inmunosupresor automático",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["sledai-2k-actividad-lupus", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/sledai-2k-actividad-lupus",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/sledai-2k-actividad-lupus",
    status: "needs-review",
    seoTitle: "SLEDAI-2K (Systemic Lupus Erythematosus Disease Activity Index 2000) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para SLEDAI-2K (Systemic Lupus Erythematosus Disease Activity Index 2000). Puntuación descriptiva de actividad de 0 a 105 según descriptores atribuidos a lupus en los últimos 10 días; no indica ajuste inmunosupresor automático",
    references: [
      {
        title: "Gladman DD, et al. J Rheumatol 2002;29(2):288-291.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-888",
    catalogNumber: 888,
    slug: "criterios-slicc-2012-lupus",
    name: "Criterios de Clasificación SLICC 2012 para Lupus Eritematoso Sistémico",
    shortName: "Criterios de Clasificación SLICC 2012 para Lupus Eritematoso Sistémico",
    synonyms: ["Criterios de Clasificación SLICC 2012 para Lupus Eritematoso Sistémico", "criterios-slicc-2012-lupus"],
    description: "Criterios de Clasificación SLICC 2012 para Lupus Eritematoso Sistémico. Entradas: 11 criterios clínicos y 6 criterios inmunológicos; requiere >= 4 criterios (con al menos 1 clínico y 1 inmunológico) o nefritis lúpica comprobada por biopsia con ANA o anti-ADNds positivos. Salida e interpretación: Clasificación con mayor sensibilidad diagnóstica que los criterios ACR 1997.",
    shortDescription: "Clasificación con mayor sensibilidad diagnóstica que los criterios ACR 1997",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "assessment",
    keywords: ["criterios-slicc-2012-lupus", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/criterios-slicc-2012-lupus",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/criterios-slicc-2012-lupus",
    status: "needs-review",
    seoTitle: "Criterios de Clasificación SLICC 2012 para Lupus Eritematoso Sistémico - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Criterios de Clasificación SLICC 2012 para Lupus Eritematoso Sistémico. Clasificación con mayor sensibilidad diagnóstica que los criterios ACR 1997",
    references: [
      {
        title: "Petri M, et al. Arthritis Rheum 2012;64(8):2677-2686.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-889",
    catalogNumber: 889,
    slug: "criterios-eular-acr-2019-lupus",
    name: "Criterios EULAR/ACR 2019 de Clasificación de Lupus Eritematoso Sistémico",
    shortName: "Criterios EULAR/ACR 2019 de Clasificación de Lupus Eritematoso Sistémico",
    synonyms: ["Criterios EULAR/ACR 2019 de Clasificación de Lupus Eritematoso Sistémico", "criterios-eular-acr-2019-lupus"],
    description: "Criterios EULAR/ACR 2019 de Clasificación de Lupus Eritematoso Sistémico. Entradas: Criterio de entrada obligatorio: ANA >= 1:80 + puntuación ponderada en 7 dominios clínicos y 3 inmunológicos. Salida e interpretación: Puntuación total >= 10 clasifica como LES con 96.1% de sensibilidad y 93.4% de especificidad.",
    shortDescription: "Puntuación total >= 10 clasifica como LES con 96.1% de sensibilidad y 93.4% de especificidad",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["criterios-eular-acr-2019-lupus", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/criterios-eular-acr-2019-lupus",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/criterios-eular-acr-2019-lupus",
    status: "needs-review",
    seoTitle: "Criterios EULAR/ACR 2019 de Clasificación de Lupus Eritematoso Sistémico - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Criterios EULAR/ACR 2019 de Clasificación de Lupus Eritematoso Sistémico. Puntuación total >= 10 clasifica como LES con 96.1% de sensibilidad y 93.4% de especificidad",
    references: [
      {
        title: "Aringer M, et al. Ann Rheum Dis 2019;78(9):1151-1159.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-890",
    catalogNumber: 890,
    slug: "basdai-espondilitis-anquilosante",
    name: "BASDAI (Bath Ankylosing Spondylitis Disease Activity Index)",
    shortName: "BASDAI (Bath Ankylosing Spondylitis Disease Activity Index)",
    synonyms: ["BASDAI (Bath Ankylosing Spondylitis Disease Activity Index)", "basdai-espondilitis-anquilosante"],
    description: "BASDAI (Bath Ankylosing Spondylitis Disease Activity Index). Entradas: 6 preguntas autoadministradas en escala analógica visual (0-10) sobre fatiga, dolor axial, dolor periférico, dolor entesítico y rigidez matutina. Salida e interpretación: Puntaje 0-10; valor >= 4 define enfermedad activa candidata a terapia biológica anti-TNF o anti-IL17.",
    shortDescription: "Puntaje 0-10; valor >= 4 define enfermedad activa candidata a terapia biológica anti-TNF o anti-IL17",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["basdai-espondilitis-anquilosante", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/basdai-espondilitis-anquilosante",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/basdai-espondilitis-anquilosante",
    status: "needs-review",
    seoTitle: "BASDAI (Bath Ankylosing Spondylitis Disease Activity Index) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para BASDAI (Bath Ankylosing Spondylitis Disease Activity Index). Puntaje 0-10; valor >= 4 define enfermedad activa candidata a terapia biológica anti-TNF o anti-IL17",
    references: [
      {
        title: "Garrett S, et al. J Rheumatol 1994;21(12):2286-2291.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-891",
    catalogNumber: 891,
    slug: "basfi-funcional-espondilitis",
    name: "BASFI (Bath Ankylosing Spondylitis Functional Index)",
    shortName: "BASFI (Bath Ankylosing Spondylitis Functional Index)",
    synonyms: ["BASFI (Bath Ankylosing Spondylitis Functional Index)", "basfi-funcional-espondilitis"],
    description: "BASFI (Bath Ankylosing Spondylitis Functional Index). Entradas: 10 preguntas visuales (0-10) sobre capacidad para realizar actividades de la vida diaria. Salida e interpretación: Puntaje medio 0-10 de limitación funcional biomecánica en espondiloartritis axial.",
    shortDescription: "Puntaje medio 0-10 de limitación funcional biomecánica en espondiloartritis axial",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["basfi-funcional-espondilitis", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/basfi-funcional-espondilitis",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/basfi-funcional-espondilitis",
    status: "needs-review",
    seoTitle: "BASFI (Bath Ankylosing Spondylitis Functional Index) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para BASFI (Bath Ankylosing Spondylitis Functional Index). Puntaje medio 0-10 de limitación funcional biomecánica en espondiloartritis axial",
    references: [
      {
        title: "Calin A, et al. J Rheumatol 1994;21(12):2281-2285.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-892",
    catalogNumber: 892,
    slug: "asdas-pcr-espondiloartritis",
    name: "ASDAS-PCR (Ankylosing Spondylitis Disease Activity Score con PCR)",
    shortName: "ASDAS-PCR (Ankylosing Spondylitis Disease Activity Score con PCR)",
    synonyms: ["ASDAS-PCR (Ankylosing Spondylitis Disease Activity Score con PCR)", "asdas-pcr-espondiloartritis"],
    description: "ASDAS-PCR (Ankylosing Spondylitis Disease Activity Score con PCR). Entradas: Dolor de espalda total, rigidez matutina, valoración global del paciente, dolor/tumefacción articular periférica y PCR sérica (mg/L). Salida e interpretación: Puntaje continuo: Enfermedad inactiva (< 1.3), Actividad moderada (1.3-2.1), Alta actividad (2.1-3.5), Muy alta actividad (> 3.5).",
    shortDescription: "Puntaje continuo: Enfermedad inactiva (< 1.3), Actividad moderada (1.3-2.1), Alta actividad (2.1-3.5), Muy alta actividad (> 3.5)",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["asdas-pcr-espondiloartritis", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/asdas-pcr-espondiloartritis",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/asdas-pcr-espondiloartritis",
    status: "needs-review",
    seoTitle: "ASDAS-PCR (Ankylosing Spondylitis Disease Activity Score con PCR) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para ASDAS-PCR (Ankylosing Spondylitis Disease Activity Score con PCR). Puntaje continuo: Enfermedad inactiva (< 1.3), Actividad moderada (1.3-2.1), Alta actividad (2.1-3.5), Muy alta actividad (> 3.5)",
    references: [
      {
        title: "Machado P, et al. Ann Rheum Dis 2011;70(1):47-53.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-893",
    catalogNumber: 893,
    slug: "criterios-caspar-artritis-psoriasica",
    name: "Criterios CASPAR para Artritis Psoriásica (Clasificación)",
    shortName: "Criterios CASPAR para Artritis Psoriásica (Clasificación)",
    synonyms: ["Criterios CASPAR para Artritis Psoriásica (Clasificación)", "criterios-caspar-artritis-psoriasica"],
    description: "Criterios CASPAR para Artritis Psoriásica (Clasificación). Entradas: Enfermedad inflamatoria articular + >= 3 puntos entre: Psoriasis cutánea (actual 2 pts, previa/familiar 1 pt), distrofia ungueal típica (1), negatividad de factor reumatoide (1), dactilitis actual o pasada (1), neoformación ósea yuxtaarticular en radiografía (1). Salida e interpretación: Especificidad diagnóstica del 98.7% para artritis psoriásica.",
    shortDescription: "Especificidad diagnóstica del 98.7% para artritis psoriásica",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "assessment",
    keywords: ["criterios-caspar-artritis-psoriasica", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/criterios-caspar-artritis-psoriasica",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/criterios-caspar-artritis-psoriasica",
    status: "needs-review",
    seoTitle: "Criterios CASPAR para Artritis Psoriásica (Clasificación) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Criterios CASPAR para Artritis Psoriásica (Clasificación). Especificidad diagnóstica del 98.7% para artritis psoriásica",
    references: [
      {
        title: "Taylor W, et al. Arthritis Rheum 2006;54(8):2665-2673.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-894",
    catalogNumber: 894,
    slug: "bvas-v3-vasculitis-sistemica",
    name: "Score BVAS v3 (Birmingham Vasculitis Activity Score para Vasculitis Sistémicas)",
    shortName: "Score BVAS v3 (Birmingham Vasculitis Activity Score para Vasculitis Sistémicas)",
    synonyms: ["Score BVAS v3 (Birmingham Vasculitis Activity Score para Vasculitis Sistémicas)", "bvas-v3-vasculitis-sistemica"],
    description: "Score BVAS v3 (Birmingham Vasculitis Activity Score para Vasculitis Sistémicas). Entradas: Evaluación de afectación activa atribuible a vasculitis en 9 sistemas orgánicos (general, cutáneo, mucosas/ojos, ORL, tórax, cardiovascular, abdominal, renal, SNC/SNP). Salida e interpretación: Puntuación 0-63 de actividad aguda y daño crónico acumulado.",
    shortDescription: "Puntuación 0-63 de actividad aguda y daño crónico acumulado",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["bvas-v3-vasculitis-sistemica", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/bvas-v3-vasculitis-sistemica",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/bvas-v3-vasculitis-sistemica",
    status: "needs-review",
    seoTitle: "Score BVAS v3 (Birmingham Vasculitis Activity Score para Vasculitis Sistémicas) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score BVAS v3 (Birmingham Vasculitis Activity Score para Vasculitis Sistémicas). Puntuación 0-63 de actividad aguda y daño crónico acumulado",
    references: [
      {
        title: "Mukhtyar C, et al. Ann Rheum Dis 2009;68(12):1827-1832.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-895",
    catalogNumber: 895,
    slug: "five-factor-score-ffs-vasculitis",
    name: "Five-Factor Score (FFS 1996 y FFS 2011 para Pronóstico en Vasculitis Necrosantes)",
    shortName: "Five-Factor Score (FFS 1996 y FFS 2011 para Pronóstico en Vasculitis Necrosantes)",
    synonyms: ["Five-Factor Score (FFS 1996 y FFS 2011 para Pronóstico en Vasculitis Necrosantes)", "five-factor-score-ffs-vasculitis"],
    description: "Five-Factor Score (FFS 1996 y FFS 2011 para Pronóstico en Vasculitis Necrosantes). Entradas: Edad > 65 años, insuficiencia renal (creatinina > 1.7 mg/dL), afectación gastrointestinal severa, cardiomiopatía y ausencia de síntomas ORL. Salida e interpretación: Puntaje 0-5 y predicción de mortalidad a 5 años en Poliarteritis Nudosa, GPA y MPA.",
    shortDescription: "Puntaje 0-5 y predicción de mortalidad a 5 años en Poliarteritis Nudosa, GPA y MPA",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["five-factor-score-ffs-vasculitis", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/five-factor-score-ffs-vasculitis",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/five-factor-score-ffs-vasculitis",
    status: "needs-review",
    seoTitle: "Five-Factor Score (FFS 1996 y FFS 2011 para Pronóstico en Vasculitis Necrosantes) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Five-Factor Score (FFS 1996 y FFS 2011 para Pronóstico en Vasculitis Necrosantes). Puntaje 0-5 y predicción de mortalidad a 5 años en Poliarteritis Nudosa, GPA y MPA",
    references: [
      {
        title: "Guillevin L, et al. Medicine (Baltimore) 1996;75(1):17-28; Guillevin L, et al. 2011.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-896",
    catalogNumber: 896,
    slug: "criterios-icbd-enfermedad-behcet",
    name: "Criterios Internacionales para Enfermedad de Behçet (ICBD)",
    shortName: "Criterios Internacionales para Enfermedad de Behçet (ICBD)",
    synonyms: ["Criterios Internacionales para Enfermedad de Behçet (ICBD)", "criterios-icbd-enfermedad-behcet"],
    description: "Criterios Internacionales para Enfermedad de Behçet (ICBD). Entradas: Aftas orales (2 pts), úlceras genitales (2 pts), lesiones oculares (2 pts), lesiones cutáneas (1 pt), manifestaciones neurológicas (1 pt), manifestaciones vasculares (1 pt), prueba de patergia positiva (1 pt). Salida e interpretación: Puntuación >= 4 confirma el diagnóstico de Enfermedad de Behçet.",
    shortDescription: "Puntuación >= 4 confirma el diagnóstico de Enfermedad de Behçet",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "assessment",
    keywords: ["criterios-icbd-enfermedad-behcet", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/criterios-icbd-enfermedad-behcet",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/criterios-icbd-enfermedad-behcet",
    status: "needs-review",
    seoTitle: "Criterios Internacionales para Enfermedad de Behçet (ICBD) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Criterios Internacionales para Enfermedad de Behçet (ICBD). Puntuación >= 4 confirma el diagnóstico de Enfermedad de Behçet",
    references: [
      {
        title: "International Team for the Revision of the International Criteria for Behçet's Disease (ITR-ICBD). J Eur Acad Dermatol Venereol 2014;28(3):338-347.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-897",
    catalogNumber: 897,
    slug: "criterios-acr-eular-gota-2015",
    name: "Criterios ACR/EULAR 2015 para Clasificación de Gota",
    shortName: "Criterios ACR/EULAR 2015 para Clasificación de Gota",
    synonyms: ["Criterios ACR/EULAR 2015 para Clasificación de Gota", "criterios-acr-eular-gota-2015"],
    description: "Criterios ACR/EULAR 2015 para Clasificación de Gota. Entradas: Patrón clínico de afectación articular (primera metatarsofalángica 2 pts), características del episodio (eritema, dolor exquisito, dificultad para cargar peso), curso temporal, tofos palpables (4 pts), urato sérico (mg/dL) y ecografía/TAC de doble energía o cristales de urato. Salida e interpretación: Puntuación >= 8 clasifica Artritis Gotosa con alta sensibilidad y especificidad.",
    shortDescription: "Puntuación >= 8 clasifica Artritis Gotosa con alta sensibilidad y especificidad",
    category: "rheumatology",
    specialties: ["rheumatology","general"],
    type: "calculator",
    keywords: ["criterios-acr-eular-gota-2015", "rheumatology", "medicina", "calculadora"],
    route: "/calculadoras/criterios-acr-eular-gota-2015",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/criterios-acr-eular-gota-2015",
    status: "needs-review",
    seoTitle: "Criterios ACR/EULAR 2015 para Clasificación de Gota - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Criterios ACR/EULAR 2015 para Clasificación de Gota. Puntuación >= 8 clasifica Artritis Gotosa con alta sensibilidad y especificidad",
    references: [
      {
        title: "Neogi T, et al. Ann Rheum Dis 2015;74(10):1789-1798.",
              }
    ],
    relatedToolSlugs: []
  }
];
