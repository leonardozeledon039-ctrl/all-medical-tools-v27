import { MedicalTool } from "../types/index.ts";

export const BATCH30_TOOLS: MedicalTool[] = [
  {
    id: "tool-amt-1098",
    catalogNumber: 1098,
    slug: "efecto-albumina-exceso-base",
    name: "Acidosis Metabólica por Hipoalbuminemia (Efecto Albúmina sobre Exceso de Base)",
    shortName: "Acidosis Metabólica por Hipoalbuminemia (Efecto Albúmina sobre Exceso de Base)",
    synonyms: ["Acidosis Metabólica por Hipoalbuminemia (Efecto Albúmina sobre Exceso de Base)", "efecto-albumina-exceso-base"],
    description: "Acidosis Metabólica por Hipoalbuminemia (Efecto Albúmina sobre Exceso de Base). Entradas: Albúmina sérica (g/dL). Salida e interpretación: Efecto de la albúmina sobre el exceso de base = 0.25 x (4.2 - Albúmina); corrección de alcalosis metabólica oculta por hipoalbuminemia en UCI.",
    shortDescription: "Efecto de la albúmina sobre el exceso de base = 0.25 x (4.2 - Albúmina); corrección de alcalosis metabólica oculta por hipoalbuminemia en UCI",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["efecto-albumina-exceso-base", "general", "medicina", "calculadora"],
    route: "/calculadoras/efecto-albumina-exceso-base",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/efecto-albumina-exceso-base",
    status: "needs-review",
    seoTitle: "Acidosis Metabólica por Hipoalbuminemia (Efecto Albúmina sobre Exceso de Base) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Acidosis Metabólica por Hipoalbuminemia (Efecto Albúmina sobre Exceso de Base). Efecto de la albúmina sobre el exceso de base = 0.25 x (4.2 - Albúmina); corrección de alcalosis metabólica oculta por hipoalbuminemia en UCI",
    references: [
      {
        title: "Story DA, et al. Intensive Care Med 2002;28(8):1063-1067.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1099",
    catalogNumber: 1099,
    slug: "score-wells-tvp-dimero-d-ajustado",
    name: "Score de Wells para Trombosis Venosa Profunda con Dímero D Estratificado",
    shortName: "Score de Wells para Trombosis Venosa Profunda con Dímero D Estratificado",
    synonyms: ["Score de Wells para Trombosis Venosa Profunda con Dímero D Estratificado", "score-wells-tvp-dimero-d-ajustado"],
    description: "Score de Wells para Trombosis Venosa Profunda con Dímero D Estratificado. Entradas: Ítems de Wells para TVP + nivel de Dímero D ajustado por edad (Edad x 10 ng/mL en > 50 años). Salida e interpretación: Estrategia de exclusión de TVP en urgencias sin requerimiento de ecografía Doppler en bajo riesgo.",
    shortDescription: "Estrategia de exclusión de TVP en urgencias sin requerimiento de ecografía Doppler en bajo riesgo",
    category: "hematology",
    specialties: ["hematology","coagulation"],
    type: "assessment",
    keywords: ["score-wells-tvp-dimero-d-ajustado", "hematology", "medicina", "calculadora"],
    route: "/calculadoras/score-wells-tvp-dimero-d-ajustado",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-wells-tvp-dimero-d-ajustado",
    status: "needs-review",
    seoTitle: "Score de Wells para Trombosis Venosa Profunda con Dímero D Estratificado - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score de Wells para Trombosis Venosa Profunda con Dímero D Estratificado. Estrategia de exclusión de TVP en urgencias sin requerimiento de ecografía Doppler en bajo riesgo",
    references: [
      {
        title: "Righini M, et al. JAMA 2014;311(11):1117-1124.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1100",
    catalogNumber: 1100,
    slug: "score-herdoo2-anticoagulacion-mujeres",
    name: "Score HERDOO2 para Decisión de Suspender Anticoagulación tras ETV en Mujeres",
    shortName: "Score HERDOO2 para Decisión de Suspender Anticoagulación tras ETV en Mujeres",
    synonyms: ["Score HERDOO2 para Decisión de Suspender Anticoagulación tras ETV en Mujeres", "score-herdoo2-anticoagulacion-mujeres"],
    description: "Score HERDOO2 para Decisión de Suspender Anticoagulación tras ETV en Mujeres. Entradas: Hiperpigmentación/edema/eritema en piernas (HER), Dímero D >= 250 mcg/L en tratamiento, Obesidad (IMC >= 30), Older (Edad >= 65 años). Salida e interpretación: Puntaje 0-1 en mujeres con primer evento de ETV no provocado identifica bajo riesgo de recurrencia (< 3% anual) para suspender anticoagulación segura.",
    shortDescription: "Puntaje 0-1 en mujeres con primer evento de ETV no provocado identifica bajo riesgo de recurrencia (< 3% anual) para suspender anticoagulación segura",
    category: "hematology",
    specialties: ["hematology","coagulation"],
    type: "calculator",
    keywords: ["score-herdoo2-anticoagulacion-mujeres", "hematology", "medicina", "calculadora"],
    route: "/calculadoras/score-herdoo2-anticoagulacion-mujeres",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-herdoo2-anticoagulacion-mujeres",
    status: "needs-review",
    seoTitle: "Score HERDOO2 para Decisión de Suspender Anticoagulación tras ETV en Mujeres - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score HERDOO2 para Decisión de Suspender Anticoagulación tras ETV en Mujeres. Puntaje 0-1 en mujeres con primer evento de ETV no provocado identifica bajo riesgo de recurrencia (< 3% anual) para suspender anticoagulación segura",
    references: [
      {
        title: "Rodger MA, et al. BMJ 2017;356:j1065.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1101",
    catalogNumber: 1101,
    slug: "score-viena-recurrencia-etv",
    name: "Score de Viena para Riesgo de Recurrencia de Tromboembolismo Venoso",
    shortName: "Score de Viena para Riesgo de Recurrencia de Tromboembolismo Venoso",
    synonyms: ["Score de Viena para Riesgo de Recurrencia de Tromboembolismo Venoso", "score-viena-recurrencia-etv"],
    description: "Score de Viena para Riesgo de Recurrencia de Tromboembolismo Venoso. Entradas: Sexo masculino, localización del evento índice (embolia pulmonar vs trombosis venosa profunda proximal) y nivel de Dímero D medido 3 semanas tras suspender anticoagulantes. Salida e interpretación: Nomograma de predicción porcentual de recidiva a 12 y 60 meses.",
    shortDescription: "Nomograma de predicción porcentual de recidiva a 12 y 60 meses",
    category: "hematology",
    specialties: ["hematology","coagulation"],
    type: "calculator",
    keywords: ["score-viena-recurrencia-etv", "hematology", "medicina", "calculadora"],
    route: "/calculadoras/score-viena-recurrencia-etv",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-viena-recurrencia-etv",
    status: "needs-review",
    seoTitle: "Score de Viena para Riesgo de Recurrencia de Tromboembolismo Venoso - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score de Viena para Riesgo de Recurrencia de Tromboembolismo Venoso. Nomograma de predicción porcentual de recidiva a 12 y 60 meses",
    references: [
      {
        title: "Eichinger S, et al. Circulation 2010;121(14):1630-1636.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1102",
    catalogNumber: 1102,
    slug: "dash-score-recurrencia-trombosis",
    name: "DASH Score para Recurrencia de Tromboembolismo Venoso",
    shortName: "DASH Score para Recurrencia de Tromboembolismo Venoso",
    synonyms: ["DASH Score para Recurrencia de Tromboembolismo Venoso", "dash-score-recurrencia-trombosis"],
    description: "DASH Score para Recurrencia de Tromboembolismo Venoso. Entradas: Dímero D elevado post-anticoagulación (2 pts), Edad < 50 años (1 pt), Sexo masculino (1 pt), Terapia hormonal sustitutiva en el momento del evento (-2 pts). Salida e interpretación: Puntuación <= 1 predice riesgo anual de recurrencia < 3% justificando suspensión del tratamiento.",
    shortDescription: "Puntuación <= 1 predice riesgo anual de recurrencia < 3% justificando suspensión del tratamiento",
    category: "hematology",
    specialties: ["hematology","coagulation"],
    type: "calculator",
    keywords: ["dash-score-recurrencia-trombosis", "hematology", "medicina", "calculadora"],
    route: "/calculadoras/dash-score-recurrencia-trombosis",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/dash-score-recurrencia-trombosis",
    status: "needs-review",
    seoTitle: "DASH Score para Recurrencia de Tromboembolismo Venoso - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para DASH Score para Recurrencia de Tromboembolismo Venoso. Puntuación <= 1 predice riesgo anual de recurrencia < 3% justificando suspensión del tratamiento",
    references: [
      {
        title: "Tosetto A, et al. J Thromb Haemost 2012;10(6):1019-1025.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1103",
    catalogNumber: 1103,
    slug: "metodo-rosendaal-ttr-anticoagulacion",
    name: "Cálculo de Tasa de Tiempo en Rango Terapéutico de INR (Rosendaal Method TTR %)",
    shortName: "Cálculo de Tasa de Tiempo en Rango Terapéutico de INR (Rosendaal Method TTR %)",
    synonyms: ["Cálculo de Tasa de Tiempo en Rango Terapéutico de INR (Rosendaal Method TTR %)", "metodo-rosendaal-ttr-anticoagulacion"],
    description: "Cálculo de Tasa de Tiempo en Rango Terapéutico de INR (Rosendaal Method TTR %). Entradas: Fechas y valores sucesivos de INR durante el tratamiento con antagonistas de vitamina K (rango objetivo 2.0-3.0). Salida e interpretación: Porcentaje de días con INR en rango terapéutico por interpolación lineal; TTR >= 70% define buen control y bajo riesgo de sangrado o ictus.",
    shortDescription: "Porcentaje de días con INR en rango terapéutico por interpolación lineal; TTR >= 70% define buen control y bajo riesgo de sangrado o ictus",
    category: "hematology",
    specialties: ["hematology","coagulation"],
    type: "calculator",
    keywords: ["metodo-rosendaal-ttr-anticoagulacion", "hematology", "medicina", "calculadora"],
    route: "/calculadoras/metodo-rosendaal-ttr-anticoagulacion",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/metodo-rosendaal-ttr-anticoagulacion",
    status: "needs-review",
    seoTitle: "Cálculo de Tasa de Tiempo en Rango Terapéutico de INR (Rosendaal Method TTR %) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Cálculo de Tasa de Tiempo en Rango Terapéutico de INR (Rosendaal Method TTR %). Porcentaje de días con INR en rango terapéutico por interpolación lineal; TTR >= 70% define buen control y bajo riesgo de sangrado o ictus",
    references: [
      {
        title: "Rosendaal FR, et al. Thromb Haemost 1993;69(3):236-239.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1104",
    catalogNumber: 1104,
    slug: "reversion-warfarina-4f-pcc",
    name: "Algoritmo de Reversión Urgente de Warfarina con Complejo Protrombínico (4F-PCC) y Vitamina K",
    shortName: "Algoritmo de Reversión Urgente de Warfarina con Complejo Protrombínico (4F-PCC) y Vitamina K",
    synonyms: ["Algoritmo de Reversión Urgente de Warfarina con Complejo Protrombínico (4F-PCC) y Vitamina K", "reversion-warfarina-4f-pcc"],
    description: "Algoritmo de Reversión Urgente de Warfarina con Complejo Protrombínico (4F-PCC) y Vitamina K. Entradas: INR actual (2-4, 4-6, > 6), peso corporal del paciente (kg con tope de 100 kg) y presencia de hemorragia activa que amenaza la vida (ej. hemorragia intracraneal). Salida e interpretación: Dosis de Concentrado de Complejo Protrombínico de 4 Factores (25, 35 o 50 UI/kg de Factor IX) + Vitamina K1 10 mg IV lenta.",
    shortDescription: "Dosis de Concentrado de Complejo Protrombínico de 4 Factores (25, 35 o 50 UI/kg de Factor IX) + Vitamina K1 10 mg IV lenta",
    category: "hematology",
    specialties: ["hematology","coagulation"],
    type: "calculator",
    keywords: ["reversion-warfarina-4f-pcc", "hematology", "medicina", "calculadora"],
    route: "/calculadoras/reversion-warfarina-4f-pcc",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/reversion-warfarina-4f-pcc",
    status: "needs-review",
    seoTitle: "Algoritmo de Reversión Urgente de Warfarina con Complejo Protrombínico (4F-PCC) y Vitamina K - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Algoritmo de Reversión Urgente de Warfarina con Complejo Protrombínico (4F-PCC) y Vitamina K. Dosis de Concentrado de Complejo Protrombínico de 4 Factores (25, 35 o 50 UI/kg de Factor IX) + Vitamina K1 10 mg IV lenta",
    references: [
      {
        title: "Sarode R, et al. Circulation 2013;128(11):1234-1243.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1105",
    catalogNumber: 1105,
    slug: "reversion-dabigatran-idarucizumab",
    name: "Pauta de Reversión de Dabigatrán con Idarucizumab (Praxbind)",
    shortName: "Pauta de Reversión de Dabigatrán con Idarucizumab (Praxbind)",
    synonyms: ["Pauta de Reversión de Dabigatrán con Idarucizumab (Praxbind)", "reversion-dabigatran-idarucizumab"],
    description: "Pauta de Reversión de Dabigatrán con Idarucizumab (Praxbind). Entradas: Uso de dabigatrán en las últimas 24-48 horas con sangrado no controlado con riesgo vital o cirugía de emergencia inmediata. Salida e interpretación: Dosis fija intravenosa de 5 g de Idarucizumab (dos viales separados de 2.5 g en infusión rápida continua).",
    shortDescription: "Dosis fija intravenosa de 5 g de Idarucizumab (dos viales separados de 2.5 g en infusión rápida continua)",
    category: "hematology",
    specialties: ["hematology","coagulation"],
    type: "assessment",
    keywords: ["reversion-dabigatran-idarucizumab", "hematology", "medicina", "calculadora"],
    route: "/calculadoras/reversion-dabigatran-idarucizumab",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/reversion-dabigatran-idarucizumab",
    status: "needs-review",
    seoTitle: "Pauta de Reversión de Dabigatrán con Idarucizumab (Praxbind) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Pauta de Reversión de Dabigatrán con Idarucizumab (Praxbind). Dosis fija intravenosa de 5 g de Idarucizumab (dos viales separados de 2.5 g en infusión rápida continua)",
    references: [
      {
        title: "Pollack CV Jr, et al. N Engl J Med 2017;377:431-441.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1106",
    catalogNumber: 1106,
    slug: "reversion-andexanet-alfa-apixaban-rivaroxaban",
    name: "Pauta de Reversión de Apixaban y Rivaroxaban con Andexanet Alfa (Ondexxya)",
    shortName: "Pauta de Reversión de Apixaban y Rivaroxaban con Andexanet Alfa (Ondexxya)",
    synonyms: ["Pauta de Reversión de Apixaban y Rivaroxaban con Andexanet Alfa (Ondexxya)", "reversion-andexanet-alfa-apixaban-rivaroxaban"],
    description: "Pauta de Reversión de Apixaban y Rivaroxaban con Andexanet Alfa (Ondexxya). Entradas: Fármaco (apixaban vs rivaroxaban), última dosis tomada (< 8h vs >= 8h o desconocida) y magnitud de la dosis. Salida e interpretación: Régimen de dosis baja (bolo 400 mg a 30 mg/min + infusión 4 mg/min por 2h) vs dosis alta (bolo 800 mg a 30 mg/min + infusión 8 mg/min por 2h).",
    shortDescription: "Régimen de dosis baja (bolo 400 mg a 30 mg/min + infusión 4 mg/min por 2h) vs dosis alta (bolo 800 mg a 30 mg/min + infusión 8 mg/min por 2h)",
    category: "hematology",
    specialties: ["hematology","coagulation"],
    type: "calculator",
    keywords: ["reversion-andexanet-alfa-apixaban-rivaroxaban", "hematology", "medicina", "calculadora"],
    route: "/calculadoras/reversion-andexanet-alfa-apixaban-rivaroxaban",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/reversion-andexanet-alfa-apixaban-rivaroxaban",
    status: "needs-review",
    seoTitle: "Pauta de Reversión de Apixaban y Rivaroxaban con Andexanet Alfa (Ondexxya) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Pauta de Reversión de Apixaban y Rivaroxaban con Andexanet Alfa (Ondexxya). Régimen de dosis baja (bolo 400 mg a 30 mg/min + infusión 4 mg/min por 2h) vs dosis alta (bolo 800 mg a 30 mg/min + infusión 8 mg/min por 2h)",
    references: [
      {
        title: "Connolly SJ, et al. N Engl J Med 2019;380:1326-1336.",
              }
    ],
    relatedToolSlugs: []
  }
];
