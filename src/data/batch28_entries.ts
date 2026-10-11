import { MedicalTool } from "../types/index.ts";

export const BATCH28_TOOLS: MedicalTool[] = [
  {
    id: "tool-amt-1048",
    catalogNumber: 1048,
    slug: "metodo-simplificado-fencl-stewart",
    name: "Método Simplificado de Fencl-Stewart para Análisis Ácido-Base a Pie de Cama",
    shortName: "Método Simplificado de Fencl-Stewart para Análisis Ácido-Base a Pie de Cama",
    synonyms: ["Método Simplificado de Fencl-Stewart para Análisis Ácido-Base a Pie de Cama", "metodo-simplificado-fencl-stewart"],
    description: "Método Simplificado de Fencl-Stewart para Análisis Ácido-Base a Pie de Cama. Entradas: Sodio, Cloro, Albúmina y Exceso de Base estándar (SBE). Salida e interpretación: Cuantificación de los componentes individuales del exceso de base debidos a sodio/cloro, albúmina y aniones no medidos.",
    shortDescription: "Cuantificación de los componentes individuales del exceso de base debidos a sodio/cloro, albúmina y aniones no medidos",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["metodo-simplificado-fencl-stewart", "general", "medicina", "calculadora"],
    route: "/calculadoras/metodo-simplificado-fencl-stewart",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/metodo-simplificado-fencl-stewart",
    status: "needs-review",
    seoTitle: "Método Simplificado de Fencl-Stewart para Análisis Ácido-Base a Pie de Cama - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Método Simplificado de Fencl-Stewart para Análisis Ácido-Base a Pie de Cama. Cuantificación de los componentes individuales del exceso de base debidos a sodio/cloro, albúmina y aniones no medidos",
    references: [
      {
        title: "Story DA, et al. Br J Anaesth 2004;92(1):54-60.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1049",
    catalogNumber: 1049,
    slug: "conversion-fructosamina-hba1c",
    name: "Hemoglobina Glicosilada Estimada a partir de Fructosamina Sérica",
    shortName: "Hemoglobina Glicosilada Estimada a partir de Fructosamina Sérica",
    synonyms: ["Hemoglobina Glicosilada Estimada a partir de Fructosamina Sérica", "conversion-fructosamina-hba1c"],
    description: "Hemoglobina Glicosilada Estimada a partir de Fructosamina Sérica. Entradas: Concentración de fructosamina sérica (mcmol/L). Salida e interpretación: HbA1c estimada (%) = 0.017 x Fructosamina + 1.61; útil cuando la HbA1c no es fiable por hemoglobinopatías, anemia hemolítica o hemodiálisis.",
    shortDescription: "HbA1c estimada (%) = 0.017 x Fructosamina + 1.61; útil cuando la HbA1c no es fiable por hemoglobinopatías, anemia hemolítica o hemodiálisis",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["conversion-fructosamina-hba1c", "general", "medicina", "calculadora"],
    route: "/calculadoras/conversion-fructosamina-hba1c",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/conversion-fructosamina-hba1c",
    status: "needs-review",
    seoTitle: "Hemoglobina Glicosilada Estimada a partir de Fructosamina Sérica - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Hemoglobina Glicosilada Estimada a partir de Fructosamina Sérica. HbA1c estimada (%) = 0.017 x Fructosamina + 1.61; útil cuando la HbA1c no es fiable por hemoglobinopatías, anemia hemolítica o hemodiálisis",
    references: [
      {
        title: "Cohen RM, et al. Diabetes Care 2003;26(1):163-167.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1050",
    catalogNumber: 1050,
    slug: "cociente-albumina-creatinina-unidades",
    name: "Cociente Microalbúmina / Creatinina en Orina Aislada (Conversión de Unidades mg/g y mg/mmol)",
    shortName: "Cociente Microalbúmina / Creatinina en Orina Aislada (Conversión de Unidades mg/g y mg/mmol)",
    synonyms: ["Cociente Microalbúmina / Creatinina en Orina Aislada (Conversión de Unidades mg/g y mg/mmol)", "cociente-albumina-creatinina-unidades"],
    description: "Cociente Microalbúmina / Creatinina en Orina Aislada (Conversión de Unidades mg/g y mg/mmol). Entradas: Cociente ACR en mg/g o mg/mmol. Salida e interpretación: Factor de conversión: 1 mg/mmol = 8.84 mg/g (y 30 mg/g aprox 3.5 mg/mmol según corte KDIGO A2).",
    shortDescription: "Factor de conversión: 1 mg/mmol = 8.84 mg/g (y 30 mg/g aprox 3.5 mg/mmol según corte KDIGO A2)",
    category: "general",
    specialties: ["general"],
    type: "converter",
    keywords: ["cociente-albumina-creatinina-unidades", "general", "medicina", "calculadora"],
    route: "/calculadoras/cociente-albumina-creatinina-unidades",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/cociente-albumina-creatinina-unidades",
    status: "needs-review",
    seoTitle: "Cociente Microalbúmina / Creatinina en Orina Aislada (Conversión de Unidades mg/g y mg/mmol) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Cociente Microalbúmina / Creatinina en Orina Aislada (Conversión de Unidades mg/g y mg/mmol). Factor de conversión: 1 mg/mmol = 8.84 mg/g (y 30 mg/g aprox 3.5 mg/mmol según corte KDIGO A2)",
    references: [
      {
        title: "KDIGO CKD Guideline 2024.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1051",
    catalogNumber: 1051,
    slug: "conversion-mmhg-kpa-presion",
    name: "Conversor de Presión: Milímetros de Mercurio (mmHg) a Kilopascales (kPa)",
    shortName: "Conversor de Presión: Milímetros de Mercurio (mmHg) a Kilopascales (kPa)",
    synonyms: ["Conversor de Presión: Milímetros de Mercurio (mmHg) a Kilopascales (kPa)", "conversion-mmhg-kpa-presion"],
    description: "Conversor de Presión: Milímetros de Mercurio (mmHg) a Kilopascales (kPa). Entradas: Presión de gases sanguíneos en mmHg o kPa. Salida e interpretación: Factor exacto: 1 kPa = 7.50062 mmHg (1 mmHg = 0.133322 kPa).",
    shortDescription: "Factor exacto: 1 kPa = 7.50062 mmHg (1 mmHg = 0.133322 kPa)",
    category: "general",
    specialties: ["general"],
    type: "converter",
    keywords: ["conversion-mmhg-kpa-presion", "general", "medicina", "calculadora"],
    route: "/calculadoras/conversion-mmhg-kpa-presion",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/conversion-mmhg-kpa-presion",
    status: "needs-review",
    seoTitle: "Conversor de Presión: Milímetros de Mercurio (mmHg) a Kilopascales (kPa) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Conversor de Presión: Milímetros de Mercurio (mmHg) a Kilopascales (kPa). Factor exacto: 1 kPa = 7.50062 mmHg (1 mmHg = 0.133322 kPa)",
    references: [
      {
        title: "Burtis CA, Ashwood ER. Tietz Fundamentals of Clinical Chemistry.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1052",
    catalogNumber: 1052,
    slug: "numero-necesario-a-tratar-nnt",
    name: "Número Necesario a Tratar (NNT)",
    shortName: "Número Necesario a Tratar (NNT)",
    synonyms: ["Número Necesario a Tratar (NNT)", "numero-necesario-a-tratar-nnt"],
    description: "Número Necesario a Tratar (NNT). Entradas: Riesgo en grupo control (CER %) y Riesgo en grupo experimental (EER %). Salida e interpretación: Reducción Absoluta del Riesgo (ARR = CER - EER) y NNT = 1 / ARR con intervalo de confianza del 95%.",
    shortDescription: "Reducción Absoluta del Riesgo (ARR = CER - EER) y NNT = 1 / ARR con intervalo de confianza del 95%",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["numero-necesario-a-tratar-nnt", "general", "medicina", "calculadora"],
    route: "/calculadoras/numero-necesario-a-tratar-nnt",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/numero-necesario-a-tratar-nnt",
    status: "needs-review",
    seoTitle: "Número Necesario a Tratar (NNT) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Número Necesario a Tratar (NNT). Reducción Absoluta del Riesgo (ARR = CER - EER) y NNT = 1 / ARR con intervalo de confianza del 95%",
    references: [
      {
        title: "Laupacis A, et al. N Engl J Med 1988;318(26):1728-1733.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1053",
    catalogNumber: 1053,
    slug: "numero-necesario-para-danar-nnh",
    name: "Número Necesario para Dañar (NNH)",
    shortName: "Número Necesario para Dañar (NNH)",
    synonyms: ["Número Necesario para Dañar (NNH)", "numero-necesario-para-danar-nnh"],
    description: "Número Necesario para Dañar (NNH). Entradas: Tasa de efectos adversos en grupo expuesto/experimental (EER) y en control (CER). Salida e interpretación: Incremento Absoluto del Riesgo (ARI = EER - CER) y NNH = 1 / ARI.",
    shortDescription: "Incremento Absoluto del Riesgo (ARI = EER - CER) y NNH = 1 / ARI",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["numero-necesario-para-danar-nnh", "general", "medicina", "calculadora"],
    route: "/calculadoras/numero-necesario-para-danar-nnh",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/numero-necesario-para-danar-nnh",
    status: "needs-review",
    seoTitle: "Número Necesario para Dañar (NNH) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Número Necesario para Dañar (NNH). Incremento Absoluto del Riesgo (ARI = EER - CER) y NNH = 1 / ARI",
    references: [
      {
        title: "Altman DG. BMJ 1998;317(7168):1309-1312.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1054",
    catalogNumber: 1054,
    slug: "riesgo-relativo-y-rrr",
    name: "Riesgo Relativo (RR) y Reducción Relativa del Riesgo (RRR)",
    shortName: "Riesgo Relativo (RR) y Reducción Relativa del Riesgo (RRR)",
    synonyms: ["Riesgo Relativo (RR) y Reducción Relativa del Riesgo (RRR)", "riesgo-relativo-y-rrr"],
    description: "Riesgo Relativo (RR) y Reducción Relativa del Riesgo (RRR). Entradas: Casos e incidencias en expuestos y no expuestos en estudio de cohortes o ensayo clínico. Salida e interpretación: Riesgo Relativo (RR), RRR (%) = (1 - RR) x 100 e intervalo de confianza del 95%.",
    shortDescription: "Riesgo Relativo (RR), RRR (%) = (1 - RR) x 100 e intervalo de confianza del 95%",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["riesgo-relativo-y-rrr", "general", "medicina", "calculadora"],
    route: "/calculadoras/riesgo-relativo-y-rrr",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/riesgo-relativo-y-rrr",
    status: "needs-review",
    seoTitle: "Riesgo Relativo (RR) y Reducción Relativa del Riesgo (RRR) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Riesgo Relativo (RR) y Reducción Relativa del Riesgo (RRR). Riesgo Relativo (RR), RRR (%) = (1 - RR) x 100 e intervalo de confianza del 95%",
    references: [
      {
        title: "Sackett DL, et al. Evidence-Based Medicine: How to Practice and Teach EBM. 2nd ed.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1055",
    catalogNumber: 1055,
    slug: "odds-ratio-intervalo-confianza-woolf",
    name: "Odds Ratio (OR) con Intervalo de Confianza del 95% (Fórmula de Woolf)",
    shortName: "Odds Ratio (OR) con Intervalo de Confianza del 95% (Fórmula de Woolf)",
    synonyms: ["Odds Ratio (OR) con Intervalo de Confianza del 95% (Fórmula de Woolf)", "odds-ratio-intervalo-confianza-woolf"],
    description: "Odds Ratio (OR) con Intervalo de Confianza del 95% (Fórmula de Woolf). Entradas: Tabla de contingencia 2x2: Casos expuestos (a), Casos no expuestos (b), Controles expuestos (c), Controles no expuestos (d). Salida e interpretación: Odds Ratio = (a x d) / (b x c) y límites inferior y superior de IC 95% por aproximación logarítmica de Woolf.",
    shortDescription: "Odds Ratio = (a x d) / (b x c) y límites inferior y superior de IC 95% por aproximación logarítmica de Woolf",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["odds-ratio-intervalo-confianza-woolf", "general", "medicina", "calculadora"],
    route: "/calculadoras/odds-ratio-intervalo-confianza-woolf",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/odds-ratio-intervalo-confianza-woolf",
    status: "needs-review",
    seoTitle: "Odds Ratio (OR) con Intervalo de Confianza del 95% (Fórmula de Woolf) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Odds Ratio (OR) con Intervalo de Confianza del 95% (Fórmula de Woolf). Odds Ratio = (a x d) / (b x c) y límites inferior y superior de IC 95% por aproximación logarítmica de Woolf",
    references: [
      {
        title: "Woolf B. Ann Hum Genet 1955;19(4):251-253.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1056",
    catalogNumber: 1056,
    slug: "likelihood-ratios-diagnosticos",
    name: "Cocientes de Probabilidad Diagnóstica Positivo y Negativo (Likelihood Ratios LR+ y LR-)",
    shortName: "Cocientes de Probabilidad Diagnóstica Positivo y Negativo (Likelihood Ratios LR+ y LR-)",
    synonyms: ["Cocientes de Probabilidad Diagnóstica Positivo y Negativo (Likelihood Ratios LR+ y LR-)", "likelihood-ratios-diagnosticos"],
    description: "Cocientes de Probabilidad Diagnóstica Positivo y Negativo (Likelihood Ratios LR+ y LR-). Entradas: Sensibilidad (decimal o %) y Especificidad (decimal o %). Salida e interpretación: LR+ = Sensibilidad / (1 - Especificidad); LR- = (1 - Sensibilidad) / Especificidad; magnitud del impacto diagnóstico.",
    shortDescription: "LR+ = Sensibilidad / (1 - Especificidad); LR- = (1 - Sensibilidad) / Especificidad; magnitud del impacto diagnóstico",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["likelihood-ratios-diagnosticos", "general", "medicina", "calculadora"],
    route: "/calculadoras/likelihood-ratios-diagnosticos",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/likelihood-ratios-diagnosticos",
    status: "needs-review",
    seoTitle: "Cocientes de Probabilidad Diagnóstica Positivo y Negativo (Likelihood Ratios LR+ y LR-) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Cocientes de Probabilidad Diagnóstica Positivo y Negativo (Likelihood Ratios LR+ y LR-). LR+ = Sensibilidad / (1 - Especificidad); LR- = (1 - Sensibilidad) / Especificidad; magnitud del impacto diagnóstico",
    references: [
      {
        title: "Jaeschke R, et al. JAMA 1994;271(5):389-391.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1057",
    catalogNumber: 1057,
    slug: "nomograma-fagan-probabilidad-postest",
    name: "Nomograma de Fagan Interactivo para Probabilidad Postest",
    shortName: "Nomograma de Fagan Interactivo para Probabilidad Postest",
    synonyms: ["Nomograma de Fagan Interactivo para Probabilidad Postest", "nomograma-fagan-probabilidad-postest"],
    description: "Nomograma de Fagan Interactivo para Probabilidad Postest. Entradas: Probabilidad pretest (%), Sensibilidad y Especificidad (o LR positivo / LR negativo). Salida e interpretación: Probabilidad postest positiva (%) y probabilidad postest negativa (%) aplicando el teorema de Bayes en formato odds.",
    shortDescription: "Probabilidad postest positiva (%) y probabilidad postest negativa (%) aplicando el teorema de Bayes en formato odds",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["nomograma-fagan-probabilidad-postest", "general", "medicina", "calculadora"],
    route: "/calculadoras/nomograma-fagan-probabilidad-postest",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/nomograma-fagan-probabilidad-postest",
    status: "needs-review",
    seoTitle: "Nomograma de Fagan Interactivo para Probabilidad Postest - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Nomograma de Fagan Interactivo para Probabilidad Postest. Probabilidad postest positiva (%) y probabilidad postest negativa (%) aplicando el teorema de Bayes en formato odds",
    references: [
      {
        title: "Fagan TJ. N Engl J Med 1975;293(5):257.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1058",
    catalogNumber: 1058,
    slug: "intervalos-confianza-wilson-pruebas-diagnosticas",
    name: "Sensibilidad, Especificidad y Valores Predictivos con Intervalos de Confianza de Wilson",
    shortName: "Sensibilidad, Especificidad y Valores Predictivos con Intervalos de Confianza de Wilson",
    synonyms: ["Sensibilidad, Especificidad y Valores Predictivos con Intervalos de Confianza de Wilson", "intervalos-confianza-wilson-pruebas-diagnosticas"],
    description: "Sensibilidad, Especificidad y Valores Predictivos con Intervalos de Confianza de Wilson. Entradas: Verdaderos Positivos, Falsos Positivos, Falsos Negativos y Verdaderos Negativos. Salida e interpretación: Sensibilidad, Especificidad, VPP, VPN y Exactitud con intervalos de confianza binomiales asimétricos de Wilson recomendados.",
    shortDescription: "Sensibilidad, Especificidad, VPP, VPN y Exactitud con intervalos de confianza binomiales asimétricos de Wilson recomendados",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["intervalos-confianza-wilson-pruebas-diagnosticas", "general", "medicina", "calculadora"],
    route: "/calculadoras/intervalos-confianza-wilson-pruebas-diagnosticas",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/intervalos-confianza-wilson-pruebas-diagnosticas",
    status: "needs-review",
    seoTitle: "Sensibilidad, Especificidad y Valores Predictivos con Intervalos de Confianza de Wilson - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Sensibilidad, Especificidad y Valores Predictivos con Intervalos de Confianza de Wilson. Sensibilidad, Especificidad, VPP, VPN y Exactitud con intervalos de confianza binomiales asimétricos de Wilson recomendados",
    references: [
      {
        title: "Wilson EB. J Am Stat Assoc 1927;22(158):209-212.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1059",
    catalogNumber: 1059,
    slug: "coeficiente-kappa-cohen-concordancia",
    name: "Coeficiente Kappa de Cohen para Concordancia Interobservador",
    shortName: "Coeficiente Kappa de Cohen para Concordancia Interobservador",
    synonyms: ["Coeficiente Kappa de Cohen para Concordancia Interobservador", "coeficiente-kappa-cohen-concordancia"],
    description: "Coeficiente Kappa de Cohen para Concordancia Interobservador. Entradas: Tabla 2x2 de concordancia entre dos evaluadores clínicos independientes. Salida e interpretación: Kappa = (P_observada - P_esperada por azar) / (1 - P_esperada); graduación de Landis y Koch (pobre < 0.20 a casi perfecta > 0.80).",
    shortDescription: "Kappa = (P_observada - P_esperada por azar) / (1 - P_esperada); graduación de Landis y Koch (pobre < 0.20 a casi perfecta > 0.80)",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["coeficiente-kappa-cohen-concordancia", "general", "medicina", "calculadora"],
    route: "/calculadoras/coeficiente-kappa-cohen-concordancia",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/coeficiente-kappa-cohen-concordancia",
    status: "needs-review",
    seoTitle: "Coeficiente Kappa de Cohen para Concordancia Interobservador - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Coeficiente Kappa de Cohen para Concordancia Interobservador. Kappa = (P_observada - P_esperada por azar) / (1 - P_esperada); graduación de Landis y Koch (pobre < 0.20 a casi perfecta > 0.80)",
    references: [
      {
        title: "Cohen J. Educ Psychol Meas 1960;20(1):37-46.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1060",
    catalogNumber: 1060,
    slug: "tamano-muestra-dos-medias-independientes",
    name: "Tamaño de Muestra para Comparación de Dos Medias Independientes (Test t de Student)",
    shortName: "Tamaño de Muestra para Comparación de Dos Medias Independientes (Test t de Student)",
    synonyms: ["Tamaño de Muestra para Comparación de Dos Medias Independientes (Test t de Student)", "tamano-muestra-dos-medias-independientes"],
    description: "Tamaño de Muestra para Comparación de Dos Medias Independientes (Test t de Student). Entradas: Diferencia mínima clínicamente relevante de medias esperada (delta), desviación estándar común (SD), error alfa (0.05) y potencia estadística (1 - beta = 80% o 90%). Salida e interpretación: Número total de sujetos requeridos en cada grupo para diseño de dos colas.",
    shortDescription: "Número total de sujetos requeridos en cada grupo para diseño de dos colas",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["tamano-muestra-dos-medias-independientes", "general", "medicina", "calculadora"],
    route: "/calculadoras/tamano-muestra-dos-medias-independientes",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/tamano-muestra-dos-medias-independientes",
    status: "needs-review",
    seoTitle: "Tamaño de Muestra para Comparación de Dos Medias Independientes (Test t de Student) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Tamaño de Muestra para Comparación de Dos Medias Independientes (Test t de Student). Número total de sujetos requeridos en cada grupo para diseño de dos colas",
    references: [
      {
        title: "Rosner B. Fundamentals of Biostatistics. 8th ed.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1061",
    catalogNumber: 1061,
    slug: "tamano-muestra-dos-proporciones",
    name: "Tamaño de Muestra para Comparación de Dos Proporciones Binomiales",
    shortName: "Tamaño de Muestra para Comparación de Dos Proporciones Binomiales",
    synonyms: ["Tamaño de Muestra para Comparación de Dos Proporciones Binomiales", "tamano-muestra-dos-proporciones"],
    description: "Tamaño de Muestra para Comparación de Dos Proporciones Binomiales. Entradas: Proporción esperada en grupo control (p1), proporción esperada en intervención (p2), alfa y potencia (1 - beta). Salida e interpretación: Tamaño muestral por rama con corrección por continuidad.",
    shortDescription: "Tamaño muestral por rama con corrección por continuidad",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["tamano-muestra-dos-proporciones", "general", "medicina", "calculadora"],
    route: "/calculadoras/tamano-muestra-dos-proporciones",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/tamano-muestra-dos-proporciones",
    status: "needs-review",
    seoTitle: "Tamaño de Muestra para Comparación de Dos Proporciones Binomiales - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Tamaño de Muestra para Comparación de Dos Proporciones Binomiales. Tamaño muestral por rama con corrección por continuidad",
    references: [
      {
        title: "Fleiss JL, et al. Statistical Methods for Rates and Proportions. 3rd ed.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1062",
    catalogNumber: 1062,
    slug: "calculo-potencia-estadistica-post-hoc",
    name: "Análisis de Sensibilidad Estadística bajo Efecto Hipotético (NO potencia observada)",
    shortName: "Análisis de Sensibilidad Estadística bajo Efecto Hipotético (NO potencia observada)",
    synonyms: ["Análisis de Sensibilidad Estadística bajo Efecto Hipotético (NO potencia observada)", "calculo-potencia-estadistica-post-hoc"],
    description: "Análisis de Sensibilidad Estadística bajo Efecto Hipotético (NO potencia observada). Entradas: Tamaño muestral real incluido (N), tamaño del efecto observado y nivel de significación alfa utilizado. Salida e interpretación: Potencia teórica aproximada (%) a partir de un efecto hipotético independiente; calcular potencia observada a partir del efecto muestral es metodológicamente desaconsejado.",
    shortDescription: "Potencia teórica aproximada (%) a partir de un efecto hipotético independiente; calcular potencia observada a partir del efecto muestral es metodológicamente desaconsejado",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["calculo-potencia-estadistica-post-hoc", "general", "medicina", "calculadora"],
    route: "/calculadoras/calculo-potencia-estadistica-post-hoc",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/calculo-potencia-estadistica-post-hoc",
    status: "needs-review",
    seoTitle: "Análisis de Sensibilidad Estadística bajo Efecto Hipotético (NO potencia observada) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Análisis de Sensibilidad Estadística bajo Efecto Hipotético (NO potencia observada). Potencia teórica aproximada (%) a partir de un efecto hipotético independiente; calcular potencia observada a partir del efecto muestral es metodológicamente desaconsejado",
    references: [
      {
        title: "Cohen J. Statistical Power Analysis for the Behavioral Sciences. 2nd ed.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1063",
    catalogNumber: 1063,
    slug: "indice-youden-curva-roc",
    name: "Índice de Youden (J) para Punto de Corte Óptimo en Curvas ROC",
    shortName: "Índice de Youden (J) para Punto de Corte Óptimo en Curvas ROC",
    synonyms: ["Índice de Youden (J) para Punto de Corte Óptimo en Curvas ROC", "indice-youden-curva-roc"],
    description: "Índice de Youden (J) para Punto de Corte Óptimo en Curvas ROC. Entradas: Sensibilidad y Especificidad en cada punto de corte candidato de un biomarcador. Salida e interpretación: Índice J de Youden = Sensibilidad + Especificidad - 1 (rango 0 a 1); identificación del corte óptimo que maximiza la discriminación diagnóstica.",
    shortDescription: "Índice J de Youden = Sensibilidad + Especificidad - 1 (rango 0 a 1); identificación del corte óptimo que maximiza la discriminación diagnóstica",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["indice-youden-curva-roc", "general", "medicina", "calculadora"],
    route: "/calculadoras/indice-youden-curva-roc",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/indice-youden-curva-roc",
    status: "needs-review",
    seoTitle: "Índice de Youden (J) para Punto de Corte Óptimo en Curvas ROC - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Índice de Youden (J) para Punto de Corte Óptimo en Curvas ROC. Índice J de Youden = Sensibilidad + Especificidad - 1 (rango 0 a 1); identificación del corte óptimo que maximiza la discriminación diagnóstica",
    references: [
      {
        title: "Youden WJ. Cancer 1950;3(1):32-35.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1064",
    catalogNumber: 1064,
    slug: "valores-predictivos-segun-prevalencia",
    name: "Variación de Valores Predictivos (VPP y VPN) según Prevalencia de la Enfermedad",
    shortName: "Variación de Valores Predictivos (VPP y VPN) según Prevalencia de la Enfermedad",
    synonyms: ["Variación de Valores Predictivos (VPP y VPN) según Prevalencia de la Enfermedad", "valores-predictivos-segun-prevalencia"],
    description: "Variación de Valores Predictivos (VPP y VPN) según Prevalencia de la Enfermedad. Entradas: Sensibilidad fijada, Especificidad fijada y Prevalencia poblacional variable (de 0.1% a 50%). Salida e interpretación: Demostración matemática de la caída dramática del VPP en tamizajes poblacionales de baja prevalencia (paradoja del cribado).",
    shortDescription: "Demostración matemática de la caída dramática del VPP en tamizajes poblacionales de baja prevalencia (paradoja del cribado)",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["valores-predictivos-segun-prevalencia", "general", "medicina", "calculadora"],
    route: "/calculadoras/valores-predictivos-segun-prevalencia",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/valores-predictivos-segun-prevalencia",
    status: "needs-review",
    seoTitle: "Variación de Valores Predictivos (VPP y VPN) según Prevalencia de la Enfermedad - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Variación de Valores Predictivos (VPP y VPN) según Prevalencia de la Enfermedad. Demostración matemática de la caída dramática del VPP en tamizajes poblacionales de baja prevalencia (paradoja del cribado)",
    references: [
      {
        title: "Altman DG, Bland JM. BMJ 1994;309(6947):102.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1065",
    catalogNumber: 1065,
    slug: "area-bajo-curva-roc-c-statistic",
    name: "Área Bajo la Curva ROC (AUC-ROC / C-Statistic) por Regla Trapezoidal",
    shortName: "Área Bajo la Curva ROC (AUC-ROC / C-Statistic) por Regla Trapezoidal",
    synonyms: ["Área Bajo la Curva ROC (AUC-ROC / C-Statistic) por Regla Trapezoidal", "area-bajo-curva-roc-c-statistic"],
    description: "Área Bajo la Curva ROC (AUC-ROC / C-Statistic) por Regla Trapezoidal. Entradas: Pares de 1 - Especificidad y Sensibilidad en diversos puntos de corte continuos. Salida e interpretación: AUC calculada e interpretación de capacidad discriminativa (0.5 al azar a 1.0 discriminación perfecta).",
    shortDescription: "AUC calculada e interpretación de capacidad discriminativa (0.5 al azar a 1.0 discriminación perfecta)",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["area-bajo-curva-roc-c-statistic", "general", "medicina", "calculadora"],
    route: "/calculadoras/area-bajo-curva-roc-c-statistic",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/area-bajo-curva-roc-c-statistic",
    status: "needs-review",
    seoTitle: "Área Bajo la Curva ROC (AUC-ROC / C-Statistic) por Regla Trapezoidal - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Área Bajo la Curva ROC (AUC-ROC / C-Statistic) por Regla Trapezoidal. AUC calculada e interpretación de capacidad discriminativa (0.5 al azar a 1.0 discriminación perfecta)",
    references: [
      {
        title: "Hanley JA, McNeil BJ. Radiology 1982;143(1):29-36.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1066",
    catalogNumber: 1066,
    slug: "conversion-odds-a-probabilidad",
    name: "Conversión de Odds a Probabilidad y de Probabilidad a Odds",
    shortName: "Conversión de Odds a Probabilidad y de Probabilidad a Odds",
    synonyms: ["Conversión de Odds a Probabilidad y de Probabilidad a Odds", "conversion-odds-a-probabilidad"],
    description: "Conversión de Odds a Probabilidad y de Probabilidad a Odds. Entradas: Probabilidad p (entre 0 y 1) o valor de Odds. Salida e interpretación: Fórmulas matemáticas bidireccionales: Odds = p / (1 - p); Probabilidad = Odds / (1 + Odds).",
    shortDescription: "Fórmulas matemáticas bidireccionales: Odds = p / (1 - p); Probabilidad = Odds / (1 + Odds)",
    category: "general",
    specialties: ["general"],
    type: "converter",
    keywords: ["conversion-odds-a-probabilidad", "general", "medicina", "calculadora"],
    route: "/calculadoras/conversion-odds-a-probabilidad",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/conversion-odds-a-probabilidad",
    status: "needs-review",
    seoTitle: "Conversión de Odds a Probabilidad y de Probabilidad a Odds - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Conversión de Odds a Probabilidad y de Probabilidad a Odds. Fórmulas matemáticas bidireccionales: Odds = p / (1 - p); Probabilidad = Odds / (1 + Odds)",
    references: [
      {
        title: "Bland JM, Altman DG. BMJ 2000;320(7247):1468.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1067",
    catalogNumber: 1067,
    slug: "riesgo-atribuible-poblacional-paf",
    name: "Riesgo Atribuible Poblacional (RAP / PAF %)",
    shortName: "Riesgo Atribuible Poblacional (RAP / PAF %)",
    synonyms: ["Riesgo Atribuible Poblacional (RAP / PAF %)", "riesgo-atribuible-poblacional-paf"],
    description: "Riesgo Atribuible Poblacional (RAP / PAF %). Entradas: Prevalencia del factor de riesgo en la población (P) y Riesgo Relativo del factor (RR). Salida e interpretación: PAF (%) = [P x (RR - 1)] / [1 + P x (RR - 1)] x 100; proporción de casos de enfermedad prevenibles eliminando la exposición.",
    shortDescription: "PAF (%) = [P x (RR - 1)] / [1 + P x (RR - 1)] x 100; proporción de casos de enfermedad prevenibles eliminando la exposición",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["riesgo-atribuible-poblacional-paf", "general", "medicina", "calculadora"],
    route: "/calculadoras/riesgo-atribuible-poblacional-paf",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/riesgo-atribuible-poblacional-paf",
    status: "needs-review",
    seoTitle: "Riesgo Atribuible Poblacional (RAP / PAF %) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Riesgo Atribuible Poblacional (RAP / PAF %). PAF (%) = [P x (RR - 1)] / [1 + P x (RR - 1)] x 100; proporción de casos de enfermedad prevenibles eliminando la exposición",
    references: [
      {
        title: "Levin ML. Acta Unio Int Contra Cancrum 1953;9(3):531-541.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1068",
    catalogNumber: 1068,
    slug: "fraccion-atribuible-expuestos",
    name: "Fracción Atribuible en los Expuestos (Etiologic Fraction)",
    shortName: "Fracción Atribuible en los Expuestos (Etiologic Fraction)",
    synonyms: ["Fracción Atribuible en los Expuestos (Etiologic Fraction)", "fraccion-atribuible-expuestos"],
    description: "Fracción Atribuible en los Expuestos (Etiologic Fraction). Entradas: Riesgo Relativo (RR) o Incidencia en expuestos (Ie) e Incidencia en no expuestos (Io). Salida e interpretación: Fracción atribuible (%) = (RR - 1) / RR x 100.",
    shortDescription: "Fracción atribuible (%) = (RR - 1) / RR x 100",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["fraccion-atribuible-expuestos", "general", "medicina", "calculadora"],
    route: "/calculadoras/fraccion-atribuible-expuestos",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/fraccion-atribuible-expuestos",
    status: "needs-review",
    seoTitle: "Fracción Atribuible en los Expuestos (Etiologic Fraction) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Fracción Atribuible en los Expuestos (Etiologic Fraction). Fracción atribuible (%) = (RR - 1) / RR x 100",
    references: [
      {
        title: "Miettinen OS. Am J Epidemiol 1974;99(5):325-332.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1069",
    catalogNumber: 1069,
    slug: "hazard-ratio-medianas-supervivencia",
    name: "Hazard Ratio (HR) y Razón de Medianas de Supervivencia de Kaplan-Meier",
    shortName: "Hazard Ratio (HR) y Razón de Medianas de Supervivencia de Kaplan-Meier",
    synonyms: ["Hazard Ratio (HR) y Razón de Medianas de Supervivencia de Kaplan-Meier", "hazard-ratio-medianas-supervivencia"],
    description: "Hazard Ratio (HR) y Razón de Medianas de Supervivencia de Kaplan-Meier. Entradas: Mediana de supervivencia en meses del grupo experimental vs grupo control bajo supuesto de riesgos proporcionales exponenciales. Salida e interpretación: Hazard Ratio estimado aproximado = Mediana_control / Mediana_experimental e intervalo de confianza.",
    shortDescription: "Hazard Ratio estimado aproximado = Mediana_control / Mediana_experimental e intervalo de confianza",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["hazard-ratio-medianas-supervivencia", "general", "medicina", "calculadora"],
    route: "/calculadoras/hazard-ratio-medianas-supervivencia",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/hazard-ratio-medianas-supervivencia",
    status: "needs-review",
    seoTitle: "Hazard Ratio (HR) y Razón de Medianas de Supervivencia de Kaplan-Meier - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Hazard Ratio (HR) y Razón de Medianas de Supervivencia de Kaplan-Meier. Hazard Ratio estimado aproximado = Mediana_control / Mediana_experimental e intervalo de confianza",
    references: [
      {
        title: "Collett D. Modelling Survival Data in Medical Research. 3rd ed.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1070",
    catalogNumber: 1070,
    slug: "simulador-arritmias-monitor-acls",
    name: "Simulador Interactivo de Arritmias en Monitor Cardíaco y Conducta ACLS",
    shortName: "Simulador Interactivo de Arritmias en Monitor Cardíaco y Conducta ACLS",
    synonyms: ["Simulador Interactivo de Arritmias en Monitor Cardíaco y Conducta ACLS", "simulador-arritmias-monitor-acls"],
    description: "Simulador Interactivo de Arritmias en Monitor Cardíaco y Conducta ACLS. Entradas: Selección de trazo de monitor: FV, TV sin pulso, Asistolia, AESP, Bloqueo AV 3er grado, Fibrilación auricular rápida. Salida e interpretación: Algoritmo guiado paso a paso con fármacos, sincronización, descargas y retroalimentación en tiempo real.",
    shortDescription: "Algoritmo guiado paso a paso con fármacos, sincronización, descargas y retroalimentación en tiempo real",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["simulador-arritmias-monitor-acls", "general", "medicina", "calculadora"],
    route: "/calculadoras/simulador-arritmias-monitor-acls",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/simulador-arritmias-monitor-acls",
    status: "needs-review",
    seoTitle: "Simulador Interactivo de Arritmias en Monitor Cardíaco y Conducta ACLS - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Simulador Interactivo de Arritmias en Monitor Cardíaco y Conducta ACLS. Algoritmo guiado paso a paso con fármacos, sincronización, descargas y retroalimentación en tiempo real",
    references: [
      {
        title: "American Heart Association ACLS Provider Manual 2020.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1071",
    catalogNumber: 1071,
    slug: "simulador-politrauma-atls-abcde",
    name: "Simulador de Manejo Inicial del Politraumatismo (Protocolo ABCDE de ATLS)",
    shortName: "Simulador de Manejo Inicial del Politraumatismo (Protocolo ABCDE de ATLS)",
    synonyms: ["Simulador de Manejo Inicial del Politraumatismo (Protocolo ABCDE de ATLS)", "simulador-politrauma-atls-abcde"],
    description: "Simulador de Manejo Inicial del Politraumatismo (Protocolo ABCDE de ATLS). Entradas: Caso clínico simulado con constantes y lesiones torácicas, abdominales y ortopédicas. Salida e interpretación: Secuencia interactiva de decisiones terapéuticas primarias y secundarias con detección de errores de prioridad.",
    shortDescription: "Secuencia interactiva de decisiones terapéuticas primarias y secundarias con detección de errores de prioridad",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["simulador-politrauma-atls-abcde", "general", "medicina", "calculadora"],
    route: "/calculadoras/simulador-politrauma-atls-abcde",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/simulador-politrauma-atls-abcde",
    status: "needs-review",
    seoTitle: "Simulador de Manejo Inicial del Politraumatismo (Protocolo ABCDE de ATLS) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Simulador de Manejo Inicial del Politraumatismo (Protocolo ABCDE de ATLS). Secuencia interactiva de decisiones terapéuticas primarias y secundarias con detección de errores de prioridad",
    references: [
      {
        title: "American College of Surgeons. Advanced Trauma Life Support (ATLS) 10th ed. 2018.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1072",
    catalogNumber: 1072,
    slug: "simulador-codigo-sepsis-hospitalario",
    name: "Simulador de Casos de Sepsis y Código Sepsis Hospitalario",
    shortName: "Simulador de Casos de Sepsis y Código Sepsis Hospitalario",
    synonyms: ["Simulador de Casos de Sepsis y Código Sepsis Hospitalario", "simulador-codigo-sepsis-hospitalario"],
    description: "Simulador de Casos de Sepsis y Código Sepsis Hospitalario. Entradas: Escenarios clínicos de urgencias con sospecha de foco infeccioso y constantes vitales. Salida e interpretación: Aplicación cronometrada del paquete de medidas de 1 hora de Surviving Sepsis con balance de fluidos.",
    shortDescription: "Aplicación cronometrada del paquete de medidas de 1 hora de Surviving Sepsis con balance de fluidos",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["simulador-codigo-sepsis-hospitalario", "general", "medicina", "calculadora"],
    route: "/calculadoras/simulador-codigo-sepsis-hospitalario",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/simulador-codigo-sepsis-hospitalario",
    status: "needs-review",
    seoTitle: "Simulador de Casos de Sepsis y Código Sepsis Hospitalario - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Simulador de Casos de Sepsis y Código Sepsis Hospitalario. Aplicación cronometrada del paquete de medidas de 1 hora de Surviving Sepsis con balance de fluidos",
    references: [
      {
        title: "Surviving Sepsis Campaign 2021.",
              }
    ],
    relatedToolSlugs: []
  }
];
