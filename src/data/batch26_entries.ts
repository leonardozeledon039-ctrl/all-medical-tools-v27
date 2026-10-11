import { MedicalTool } from "../types/index.ts";

export const BATCH26_TOOLS: MedicalTool[] = [
  {
    id: "tool-amt-998",
    catalogNumber: 998,
    slug: "correccion-presion-intraocular-paquimetria",
    name: "Corrección de Presión Intraocular por Paquimetría (Espesor Corneal Central - CCT)",
    shortName: "Corrección de Presión Intraocular por Paquimetría (Espesor Corneal Central - CCT)",
    synonyms: ["Corrección de Presión Intraocular por Paquimetría (Espesor Corneal Central - CCT)", "correccion-presion-intraocular-paquimetria"],
    description: "Corrección de Presión Intraocular por Paquimetría (Espesor Corneal Central - CCT). Entradas: Presión intraocular medida por tonometría de aplanación de Goldmann (PIO en mmHg) y Espesor corneal central (CCT en micras). Salida e interpretación: La paquimetría contextualiza la PIO, pero NO existe una fórmula universal validada para convertir PIO medida y CCT en una PIO verdadera o corregida. Requiere evaluación oftalmológica.",
    shortDescription: "PIO corregida ajustada: córneas delgadas (< 520 mcm) subestiman la PIO real (falsa sensación de seguridad en glaucoma) mientras córneas gruesas (> 580 mcm) la sobrestiman",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["correccion-presion-intraocular-paquimetria", "general", "medicina", "calculadora"],
    route: "/calculadoras/correccion-presion-intraocular-paquimetria",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/correccion-presion-intraocular-paquimetria",
    status: "needs-review",
    seoTitle: "Corrección de Presión Intraocular por Paquimetría (Espesor Corneal Central - CCT) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Corrección de Presión Intraocular por Paquimetría (Espesor Corneal Central - CCT). PIO corregida ajustada: córneas delgadas (< 520 mcm) subestiman la PIO real (falsa sensación de seguridad en glaucoma) mientras córneas gruesas (> 580 mcm) la sobrestiman",
    references: [
      {
        title: "Ehlers N, et al. Acta Ophthalmol (Copenh) 1975;53(1):34-43.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-999",
    catalogNumber: 999,
    slug: "conversor-agudeza-visual-snellen-logmar",
    name: "Conversor de Agudeza Visual: Escala Snellen, Decimal y LogMAR",
    shortName: "Conversor de Agudeza Visual: Escala Snellen, Decimal y LogMAR",
    synonyms: ["Conversor de Agudeza Visual: Escala Snellen, Decimal y LogMAR", "conversor-agudeza-visual-snellen-logmar"],
    description: "Conversor de Agudeza Visual: Escala Snellen, Decimal y LogMAR. Entradas: Fracción de Snellen en metros (6/6, 6/60) o pies (20/20, 20/200), valor decimal (1.0, 0.1) o LogMAR (-0.3 a 1.7). Salida e interpretación: Conversión cruzada exacta para estandarización de registros oftalmológicos clínicos y peritaje visual de ceguera legal.",
    shortDescription: "Conversión cruzada exacta para estandarización de registros oftalmológicos clínicos y peritaje visual de ceguera legal",
    category: "general",
    specialties: ["general"],
    type: "converter",
    keywords: ["conversor-agudeza-visual-snellen-logmar", "general", "medicina", "calculadora"],
    route: "/calculadoras/conversor-agudeza-visual-snellen-logmar",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/conversor-agudeza-visual-snellen-logmar",
    status: "needs-review",
    seoTitle: "Conversor de Agudeza Visual: Escala Snellen, Decimal y LogMAR - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Conversor de Agudeza Visual: Escala Snellen, Decimal y LogMAR. Conversión cruzada exacta para estandarización de registros oftalmológicos clínicos y peritaje visual de ceguera legal",
    references: [
      {
        title: "Holladay JT. J Refract Surg 1997;13(4):388-391.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1000",
    catalogNumber: 1000,
    slug: "escala-house-brackmann-paralisis-facial",
    name: "Escala de Gradación de Parálisis Facial de House-Brackmann",
    shortName: "Escala de Gradación de Parálisis Facial de House-Brackmann",
    synonyms: ["Escala de Gradación de Parálisis Facial de House-Brackmann", "escala-house-brackmann-paralisis-facial"],
    description: "Escala de Gradación de Parálisis Facial de House-Brackmann. Entradas: Grados I (función facial normal) a VI (parálisis total sin movimiento); Grado IV (disfunción moderadamente severa con asimetría en reposo y cierre ocular incompleto). Salida e interpretación: Clasificación estándar de recuperación funcional en parálisis de Bell y postcirugía de neurinoma del acústico.",
    shortDescription: "Clasificación estándar de recuperación funcional en parálisis de Bell y postcirugía de neurinoma del acústico",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["escala-house-brackmann-paralisis-facial", "general", "medicina", "calculadora"],
    route: "/calculadoras/escala-house-brackmann-paralisis-facial",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-house-brackmann-paralisis-facial",
    status: "needs-review",
    seoTitle: "Escala de Gradación de Parálisis Facial de House-Brackmann - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Escala de Gradación de Parálisis Facial de House-Brackmann. Clasificación estándar de recuperación funcional en parálisis de Bell y postcirugía de neurinoma del acústico",
    references: [
      {
        title: "House JW, Brackmann DE. Otolaryngol Head Neck Surg 1985;93(2):146-147.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1001",
    catalogNumber: 1001,
    slug: "snot-22-rinosinusitis-cronica",
    name: "SNOT-22 (Sino-Nasal Outcome Test para Rinosinusitis Crónica)",
    shortName: "SNOT-22 (Sino-Nasal Outcome Test para Rinosinusitis Crónica)",
    synonyms: ["SNOT-22 (Sino-Nasal Outcome Test para Rinosinusitis Crónica)", "snot-22-rinosinusitis-cronica"],
    description: "SNOT-22 (Sino-Nasal Outcome Test para Rinosinusitis Crónica). Entradas: 22 preguntas autoadministradas de 0 a 5 evaluando síntomas nasales, óticos, sueño e impacto emocional. Salida e interpretación: Puntaje descriptivo 0–110 del cuestionario SNOT-22; NO constituye por sí solo indicación de cirugía ni diagnóstico. El uso del cuestionario exige comprobar permisos y traducción validada.",
    shortDescription: "Puntaje descriptivo 0–110 del cuestionario SNOT-22; NO constituye por sí solo indicación de cirugía ni diagnóstico. El uso del cuestionario exige comprobar permisos y traducción validada",
    category: "general",
    specialties: ["general"],
    type: "assessment",
    keywords: ["snot-22-rinosinusitis-cronica", "general", "medicina", "calculadora"],
    route: "/calculadoras/snot-22-rinosinusitis-cronica",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/snot-22-rinosinusitis-cronica",
    status: "needs-review",
    seoTitle: "SNOT-22 (Sino-Nasal Outcome Test para Rinosinusitis Crónica) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para SNOT-22 (Sino-Nasal Outcome Test para Rinosinusitis Crónica). Puntaje descriptivo 0–110 del cuestionario SNOT-22; NO constituye por sí solo indicación de cirugía ni diagnóstico. El uso del cuestionario exige comprobar permisos y traducción validada",
    references: [
      {
        title: "Hopkins C, et al. Clin Otolaryngol 2009;34(5):447-454.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1002",
    catalogNumber: 1002,
    slug: "clasificacion-hipertrofia-amigdalina-brodsky",
    name: "Clasificación de Hipertrofia Amigdalina de Brodsky",
    shortName: "Clasificación de Hipertrofia Amigdalina de Brodsky",
    synonyms: ["Clasificación de Hipertrofia Amigdalina de Brodsky", "clasificacion-hipertrofia-amigdalina-brodsky"],
    description: "Clasificación de Hipertrofia Amigdalina de Brodsky. Entradas: Grado 0 (amígdalas en fosa amigdalina tras amigdalectomía), Grado 1 (< 25% de la orofaringe), Grado 2 (25-50%), Grado 3 (50-75%), Grado 4 (> 75% o amígdalas en beso). Salida e interpretación: Evaluación de obstrucción de vía aérea superior en niños con apnea del sueño e indicación de amigdalectomía.",
    shortDescription: "Evaluación de obstrucción de vía aérea superior en niños con apnea del sueño e indicación de amigdalectomía",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["clasificacion-hipertrofia-amigdalina-brodsky", "general", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-hipertrofia-amigdalina-brodsky",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-hipertrofia-amigdalina-brodsky",
    status: "needs-review",
    seoTitle: "Clasificación de Hipertrofia Amigdalina de Brodsky - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Hipertrofia Amigdalina de Brodsky. Evaluación de obstrucción de vía aérea superior en niños con apnea del sueño e indicación de amigdalectomía",
    references: [
      {
        title: "Brodsky L. Int J Pediatr Otorhinolaryngol 1989;18(1):21-34.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1003",
    catalogNumber: 1003,
    slug: "score-nose-obstruccion-nasal",
    name: "NOSE Score (Nasal Obstruction Symptom Evaluation)",
    shortName: "NOSE Score (Nasal Obstruction Symptom Evaluation)",
    synonyms: ["NOSE Score (Nasal Obstruction Symptom Evaluation)", "score-nose-obstruccion-nasal"],
    description: "NOSE Score (Nasal Obstruction Symptom Evaluation). Entradas: 5 síntomas puntuados de 0 a 4: Congestión nasal, obstrucción, dificultad para respirar por la nariz, problemas para dormir y falta de aire al hacer ejercicio. Salida e interpretación: Puntuación escalada a 0-100 para evaluar eficacia de septoplastia y rinoplastia funcional.",
    shortDescription: "Puntuación escalada a 0-100 para evaluar eficacia de septoplastia y rinoplastia funcional",
    category: "general",
    specialties: ["general"],
    type: "assessment",
    keywords: ["score-nose-obstruccion-nasal", "general", "medicina", "calculadora"],
    route: "/calculadoras/score-nose-obstruccion-nasal",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-nose-obstruccion-nasal",
    status: "needs-review",
    seoTitle: "NOSE Score (Nasal Obstruction Symptom Evaluation) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para NOSE Score (Nasal Obstruction Symptom Evaluation). Puntuación escalada a 0-100 para evaluar eficacia de septoplastia y rinoplastia funcional",
    references: [
      {
        title: "Stewart MG, et al. Otolaryngol Head Neck Surg 2004;130(2):157-163.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1004",
    catalogNumber: 1004,
    slug: "niveles-ganglionares-cervicales-robbins",
    name: "Niveles Ganglionares Cervicales de Robbins para Disección Cervical",
    shortName: "Niveles Ganglionares Cervicales de Robbins para Disección Cervical",
    synonyms: ["Niveles Ganglionares Cervicales de Robbins para Disección Cervical", "niveles-ganglionares-cervicales-robbins"],
    description: "Niveles Ganglionares Cervicales de Robbins para Disección Cervical. Entradas: Niveles I (submentoniano/submandibular Ia-Ib), II (yugular superior IIa-IIb), III (yugular medio), IV (yugular inferior), V (triángulo posterior Va-Vb), VI (compartimento anterior) y VII (mediastínico superior). Salida e interpretación: Estandarización anatómica de metástasis de carcinomas de cabeza y cuello y tipo de vaciamiento ganglionar.",
    shortDescription: "Estandarización anatómica de metástasis de carcinomas de cabeza y cuello y tipo de vaciamiento ganglionar",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["niveles-ganglionares-cervicales-robbins", "general", "medicina", "calculadora"],
    route: "/calculadoras/niveles-ganglionares-cervicales-robbins",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/niveles-ganglionares-cervicales-robbins",
    status: "needs-review",
    seoTitle: "Niveles Ganglionares Cervicales de Robbins para Disección Cervical - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Niveles Ganglionares Cervicales de Robbins para Disección Cervical. Estandarización anatómica de metástasis de carcinomas de cabeza y cuello y tipo de vaciamiento ganglionar",
    references: [
      {
        title: "Robbins KT, et al. Arch Otolaryngol Head Neck Surg 2002;128(7):751-758.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1005",
    catalogNumber: 1005,
    slug: "clasificacion-kernahan-labio-paladar-hendido",
    name: "Clasificación de Malformaciones de Hendidura Labiopalatina de Kernahan y Stark",
    shortName: "Clasificación de Malformaciones de Hendidura Labiopalatina de Kernahan y Stark",
    synonyms: ["Clasificación de Malformaciones de Hendidura Labiopalatina de Kernahan y Stark", "clasificacion-kernahan-labio-paladar-hendido"],
    description: "Clasificación de Malformaciones de Hendidura Labiopalatina de Kernahan y Stark. Entradas: Sistema en 'Y' dividiendo hendiduras de paladar primario (labio y premaxila anterior a foramen incisivo) y secundario (paladar duro y blando). Salida e interpretación: Descripción anatómica educativa mediante segmentos de Kernahan 1971; no constituye indicación ni planificación quirúrgica.",
    shortDescription: "Descripción anatómica educativa mediante segmentos de Kernahan 1971; no constituye indicación ni planificación quirúrgica",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["clasificacion-kernahan-labio-paladar-hendido", "general", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-kernahan-labio-paladar-hendido",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-kernahan-labio-paladar-hendido",
    status: "needs-review",
    seoTitle: "Clasificación de Malformaciones de Hendidura Labiopalatina de Kernahan y Stark - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Malformaciones de Hendidura Labiopalatina de Kernahan y Stark. Descripción anatómica educativa mediante segmentos de Kernahan 1971; no constituye indicación ni planificación quirúrgica",
    references: [
      {
        title: "Kernahan DA, Stark RB. Plast Reconstr Surg 1958;22(5):435-441.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1006",
    catalogNumber: 1006,
    slug: "indice-gravedad-epistaxis-coakley",
    name: "Índice de Gravedad de Epistaxis de Coakley",
    shortName: "Índice de Gravedad de Epistaxis de Coakley",
    synonyms: ["Índice de Gravedad de Epistaxis de Coakley", "indice-gravedad-epistaxis-coakley"],
    description: "Índice de Gravedad de Epistaxis de Coakley. Entradas: Número de episodios en 24h, hemoglobina, necesidad de taponamiento anterior vs posterior, hipertensión y coagulopatía. Salida e interpretación: Estratificación de riesgo para decisión entre cauterización ambulatoria vs embolización/ligadura de arteria esfenopalatina.",
    shortDescription: "Estratificación de riesgo para decisión entre cauterización ambulatoria vs embolización/ligadura de arteria esfenopalatina",
    category: "general",
    specialties: ["general"],
    type: "assessment",
    keywords: ["indice-gravedad-epistaxis-coakley", "general", "medicina", "calculadora"],
    route: "/calculadoras/indice-gravedad-epistaxis-coakley",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/indice-gravedad-epistaxis-coakley",
    status: "needs-review",
    seoTitle: "Índice de Gravedad de Epistaxis de Coakley - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Índice de Gravedad de Epistaxis de Coakley. Estratificación de riesgo para decisión entre cauterización ambulatoria vs embolización/ligadura de arteria esfenopalatina",
    references: [
      {
        title: "Coakley D, et al. J Laryngol Otol 1994;108(5):397-400.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1007",
    catalogNumber: 1007,
    slug: "clasificacion-fracturas-mandibulares",
    name: "Clasificación de Fracturas Mandibulares según Localización Anatómica",
    shortName: "Clasificación de Fracturas Mandibulares según Localización Anatómica",
    synonyms: ["Clasificación de Fracturas Mandibulares según Localización Anatómica", "clasificacion-fracturas-mandibulares"],
    description: "Clasificación de Fracturas Mandibulares según Localización Anatómica. Entradas: Sínfisis, parasínfisis, cuerpo, ángulo, rama, cóndilo (intracapsular/extracapsular/subcondílea) y apófisis coronoides. Salida e interpretación: Determinación de patrones de oclusión dentaria y abordajes quirúrgicos de fijación interna rígida con miniplacas.",
    shortDescription: "Determinación de patrones de oclusión dentaria y abordajes quirúrgicos de fijación interna rígida con miniplacas",
    category: "general",
    specialties: ["general"],
    type: "reference",
    keywords: ["clasificacion-fracturas-mandibulares", "general", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-fracturas-mandibulares",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-fracturas-mandibulares",
    status: "needs-review",
    seoTitle: "Clasificación de Fracturas Mandibulares según Localización Anatómica - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Fracturas Mandibulares según Localización Anatómica. Determinación de patrones de oclusión dentaria y abordajes quirúrgicos de fijación interna rígida con miniplacas",
    references: [
      {
        title: "Dingman RO, Natvig P. Surgery of Facial Fractures. 1964.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1008",
    catalogNumber: 1008,
    slug: "glasgow-benefit-score-audifonos",
    name: "Score Glasgow-Benefit para Beneficio de Prótesis Auditivas",
    shortName: "Score Glasgow-Benefit para Beneficio de Prótesis Auditivas",
    synonyms: ["Score Glasgow-Benefit para Beneficio de Prótesis Auditivas", "glasgow-benefit-score-audifonos"],
    description: "Score Glasgow-Benefit para Beneficio de Prótesis Auditivas. Entradas: Evaluación de ganancia auditiva subjetiva tras adaptación protésica bilateral vs unilateral. Salida e interpretación: Medida de resultado en audiología clínica para optimización de audífonos.",
    shortDescription: "Medida de resultado en audiología clínica para optimización de audífonos",
    category: "general",
    specialties: ["general"],
    type: "assessment",
    keywords: ["glasgow-benefit-score-audifonos", "general", "medicina", "calculadora"],
    route: "/calculadoras/glasgow-benefit-score-audifonos",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/glasgow-benefit-score-audifonos",
    status: "needs-review",
    seoTitle: "Score Glasgow-Benefit para Beneficio de Prótesis Auditivas - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score Glasgow-Benefit para Beneficio de Prótesis Auditivas. Medida de resultado en audiología clínica para optimización de audífonos",
    references: [
      {
        title: "Gatehouse S. Br J Audiol 1999;33(2):83-99.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1009",
    catalogNumber: 1009,
    slug: "anisometropia-magnificacion-retiniana",
    name: "Diferencia de equivalente esférico entre ojos",
    shortName: "Diferencia de equivalente esférico entre ojos",
    synonyms: ["Cálculo de Anisometropía y Tolerancia de Lentes Aéreos (Magnificación Retiniana)", "anisometropia-magnificacion-retiniana"],
    description: "Calcula equivalente esférico y diferencia interocular en dioptrías. No estima magnificación retiniana ni tolerancia a gafas.",
    shortDescription: "Calcula equivalente esférico y diferencia interocular en dioptrías. No estima magnificación retiniana ni tolerancia a gafas.",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["anisometropia-magnificacion-retiniana", "general", "medicina", "calculadora"],
    route: "/calculadoras/anisometropia-magnificacion-retiniana",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/anisometropia-magnificacion-retiniana",
    status: "needs-review",
    seoTitle: "Diferencia de equivalente esférico entre ojos — All Medical Tools",
    seoDescription: "Calcula equivalente esférico y diferencia interocular en dioptrías. No estima magnificación retiniana ni tolerancia a gafas.",
    references: [
      {
        title: "Kaye SB, et al. Br J Ophthalmol 2000;84(9):982-986.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1010",
    catalogNumber: 1010,
    slug: "formula-hoffer-q-lente-intraocular",
    name: "Ecuación de Hoffer Q para Potencia de Lente Intraocular (LIO)",
    shortName: "Ecuación de Hoffer Q para Potencia de Lente Intraocular (LIO)",
    synonyms: ["Ecuación de Hoffer Q para Potencia de Lente Intraocular (LIO)", "formula-hoffer-q-lente-intraocular"],
    description: "Ecuación de Hoffer Q para Potencia de Lente Intraocular (LIO). Entradas: Longitud axial del globo ocular (AL en mm), queratometría corneal media (K en dioptrías) y constante de la lente pACD. Salida e interpretación: Potencia dióptrica del LIO emétrope recomendada especialmente en ojos cortos (AL < 22 mm).",
    shortDescription: "Potencia dióptrica del LIO emétrope recomendada especialmente en ojos cortos (AL < 22 mm)",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["formula-hoffer-q-lente-intraocular", "general", "medicina", "calculadora"],
    route: "/calculadoras/formula-hoffer-q-lente-intraocular",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/formula-hoffer-q-lente-intraocular",
    status: "needs-review",
    seoTitle: "Ecuación de Hoffer Q para Potencia de Lente Intraocular (LIO) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Ecuación de Hoffer Q para Potencia de Lente Intraocular (LIO). Potencia dióptrica del LIO emétrope recomendada especialmente en ojos cortos (AL < 22 mm)",
    references: [
      {
        title: "Hoffer KJ. J Cataract Refract Surg 1993;19(6):700-712.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1011",
    catalogNumber: 1011,
    slug: "formula-srk-t-lente-intraocular",
    name: "Ecuación SRK/T para Cálculo de Lente Intraocular en Cirugía de Cataratas",
    shortName: "Ecuación SRK/T para Cálculo de Lente Intraocular en Cirugía de Cataratas",
    synonyms: ["Ecuación SRK/T para Cálculo de Lente Intraocular en Cirugía de Cataratas", "formula-srk-t-lente-intraocular"],
    description: "Ecuación SRK/T para Cálculo de Lente Intraocular en Cirugía de Cataratas. Entradas: Longitud axial (mm), lecturas queratométricas K1 y K2 (D) y constante A de la lente fabricante. Salida e interpretación: Potencia dióptrica del LIO con predicción de posición efectiva de la lente (ELP) optimizada para ojos normales y largos.",
    shortDescription: "Potencia dióptrica del LIO con predicción de posición efectiva de la lente (ELP) optimizada para ojos normales y largos",
    category: "general",
    specialties: ["general"],
    type: "calculator",
    keywords: ["formula-srk-t-lente-intraocular", "general", "medicina", "calculadora"],
    route: "/calculadoras/formula-srk-t-lente-intraocular",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/formula-srk-t-lente-intraocular",
    status: "needs-review",
    seoTitle: "Ecuación SRK/T para Cálculo de Lente Intraocular en Cirugía de Cataratas - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Ecuación SRK/T para Cálculo de Lente Intraocular en Cirugía de Cataratas. Potencia dióptrica del LIO con predicción de posición efectiva de la lente (ELP) optimizada para ojos normales y largos",
    references: [
      {
        title: "Retzlaff JA, et al. J Cataract Refract Surg 1990;16(3):333-340.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1012",
    catalogNumber: 1012,
    slug: "disfuncion-glandulas-meibomio-mgd",
    name: "Registro Descriptivo de Signos de Disfunción de Glándulas de Meibomio (MGD)",
    shortName: "Registro Descriptivo de Signos de Disfunción de Glándulas de Meibomio (MGD)",
    synonyms: ["Registro Descriptivo de Signos de Disfunción de Glándulas de Meibomio (MGD)", "disfuncion-glandulas-meibomio-mgd"],
    description: "Registro Descriptivo de Signos de Disfunción de Glándulas de Meibomio (MGD). Entradas: Calidad del meibum expresado (claro, turbio, granular, pasta de dientes), número de glándulas permeables y tinción corneal con fluoresceína. Salida e interpretación: Registro descriptivo de cuatro dominios clínicos (0–3); la suma 0–12 no tiene un umbral diagnóstico o terapéutico universal.",
    shortDescription: "Registro descriptivo de cuatro dominios clínicos (0–3); la suma 0–12 no tiene un umbral diagnóstico o terapéutico universal",
    category: "general",
    specialties: ["general"],
    type: "assessment",
    keywords: ["disfuncion-glandulas-meibomio-mgd", "general", "medicina", "calculadora"],
    route: "/calculadoras/disfuncion-glandulas-meibomio-mgd",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/disfuncion-glandulas-meibomio-mgd",
    status: "needs-review",
    seoTitle: "Registro Descriptivo de Signos de Disfunción de Glándulas de Meibomio (MGD) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Registro Descriptivo de Signos de Disfunción de Glándulas de Meibomio (MGD). Registro descriptivo de cuatro dominios clínicos (0–3); la suma 0–12 no tiene un umbral diagnóstico o terapéutico universal",
    references: [
      {
        title: "Nichols KK, et al. Invest Ophthalmol Vis Sci 2011;52(4):1922-1929.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1013",
    catalogNumber: 1013,
    slug: "score-toss-conjuntivitis-alergica",
    name: "Score de Severidad de Conjuntivitis Alérgica (Total Ocular Symptom Score - TOSS)",
    shortName: "Score de Severidad de Conjuntivitis Alérgica (Total Ocular Symptom Score - TOSS)",
    synonyms: ["Score de Severidad de Conjuntivitis Alérgica (Total Ocular Symptom Score - TOSS)", "score-toss-conjuntivitis-alergica"],
    description: "Score de Severidad de Conjuntivitis Alérgica (Total Ocular Symptom Score - TOSS). Entradas: 4 síntomas oculares puntuados de 0 a 3: Prurito ocular, enrojecimiento conjuntival, lagrimeo y edema palpebral. Salida e interpretación: Puntuación 0-12 utilizada en ensayos clínicos para cuantificar respuesta a antihistamínicos tópicos duales.",
    shortDescription: "Puntuación 0-12 utilizada en ensayos clínicos para cuantificar respuesta a antihistamínicos tópicos duales",
    category: "general",
    specialties: ["general"],
    type: "assessment",
    keywords: ["score-toss-conjuntivitis-alergica", "general", "medicina", "calculadora"],
    route: "/calculadoras/score-toss-conjuntivitis-alergica",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/score-toss-conjuntivitis-alergica",
    status: "needs-review",
    seoTitle: "Score de Severidad de Conjuntivitis Alérgica (Total Ocular Symptom Score - TOSS) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Score de Severidad de Conjuntivitis Alérgica (Total Ocular Symptom Score - TOSS). Puntuación 0-12 utilizada en ensayos clínicos para cuantificar respuesta a antihistamínicos tópicos duales",
    references: [
      {
        title: "Abelson MB, et al. Curr Med Res Opin 2003;19(4):310-317.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1014",
    catalogNumber: 1014,
    slug: "clasificacion-gustilo-anderson-fracturas",
    name: "Clasificación de Gustilo-Anderson para Fracturas Abiertas",
    shortName: "Clasificación de Gustilo-Anderson para Fracturas Abiertas",
    synonyms: ["Clasificación de Gustilo-Anderson para Fracturas Abiertas", "clasificacion-gustilo-anderson-fracturas"],
    description: "Clasificación de Gustilo-Anderson para Fracturas Abiertas. Entradas: Tipo I (herida limpia < 1 cm), Tipo II (herida 1-10 cm sin daño perióstico extenso), Tipo IIIa (cobertura de partes blandas adecuada tras desbridamiento), Tipo IIIb (pérdida perióstica masiva requiriendo colgajo), Tipo IIIc (lesión arterial que requiere reparación vascular). Salida e interpretación: Riesgo de infección ósea/osteomielitis y protocolo antibiótico (cefalosporina 1G vs cefalosporina + aminoglucósido).",
    shortDescription: "Riesgo de infección ósea/osteomielitis y protocolo antibiótico (cefalosporina 1G vs cefalosporina + aminoglucósido)",
    category: "emergency",
    specialties: ["emergency","traumatology"],
    type: "reference",
    keywords: ["clasificacion-gustilo-anderson-fracturas", "emergency", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-gustilo-anderson-fracturas",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-gustilo-anderson-fracturas",
    status: "needs-review",
    seoTitle: "Clasificación de Gustilo-Anderson para Fracturas Abiertas - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Gustilo-Anderson para Fracturas Abiertas. Riesgo de infección ósea/osteomielitis y protocolo antibiótico (cefalosporina 1G vs cefalosporina + aminoglucósido)",
    references: [
      {
        title: "Gustilo RB, Anderson JT. J Bone Joint Surg Am 1976;58(4):453-458; Gustilo RB, et al. 1984.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1015",
    catalogNumber: 1015,
    slug: "clasificacion-garden-fractura-cadera",
    name: "Clasificación de Garden para Fracturas del Cuello Femoral",
    shortName: "Clasificación de Garden para Fracturas del Cuello Femoral",
    synonyms: ["Clasificación de Garden para Fracturas del Cuello Femoral", "clasificacion-garden-fractura-cadera"],
    description: "Clasificación de Garden para Fracturas del Cuello Femoral. Entradas: Tipo I (incompleta impactada en valgo), Tipo II (completa no desplazada), Tipo III (completa parcialmente desplazada con trabéculas desalineadas), Tipo IV (completa totalmente desplazada). Salida e interpretación: Determinación de riesgo de necrosis avascular de la cabeza femoral y decisión de osteosíntesis con tornillos canulados vs artroplastia.",
    shortDescription: "Determinación de riesgo de necrosis avascular de la cabeza femoral y decisión de osteosíntesis con tornillos canulados vs artroplastia",
    category: "emergency",
    specialties: ["emergency","traumatology"],
    type: "reference",
    keywords: ["clasificacion-garden-fractura-cadera", "emergency", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-garden-fractura-cadera",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-garden-fractura-cadera",
    status: "needs-review",
    seoTitle: "Clasificación de Garden para Fracturas del Cuello Femoral - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Garden para Fracturas del Cuello Femoral. Determinación de riesgo de necrosis avascular de la cabeza femoral y decisión de osteosíntesis con tornillos canulados vs artroplastia",
    references: [
      {
        title: "Garden RS. J Bone Joint Surg Br 1961;43-B:647-663.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1016",
    catalogNumber: 1016,
    slug: "clasificacion-schatzker-meseta-tibial",
    name: "Clasificación de Schatzker para Fracturas de la Meseta Tibial",
    shortName: "Clasificación de Schatzker para Fracturas de la Meseta Tibial",
    synonyms: ["Clasificación de Schatzker para Fracturas de la Meseta Tibial", "clasificacion-schatzker-meseta-tibial"],
    description: "Clasificación de Schatzker para Fracturas de la Meseta Tibial. Entradas: Tipos I (separación pura meseta lateral), II (separación con hundimiento lateral), III (hundimiento central puro), IV (meseta medial), V (bicondílea), VI (disociación metafiso-diafisaria). Salida e interpretación: Planificación del abordaje quirúrgico y fijación anatómica con placas de soporte.",
    shortDescription: "Planificación del abordaje quirúrgico y fijación anatómica con placas de soporte",
    category: "emergency",
    specialties: ["emergency","traumatology"],
    type: "reference",
    keywords: ["clasificacion-schatzker-meseta-tibial", "emergency", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-schatzker-meseta-tibial",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-schatzker-meseta-tibial",
    status: "needs-review",
    seoTitle: "Clasificación de Schatzker para Fracturas de la Meseta Tibial - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Schatzker para Fracturas de la Meseta Tibial. Planificación del abordaje quirúrgico y fijación anatómica con placas de soporte",
    references: [
      {
        title: "Schatzker J, et al. Clin Orthop Relat Res 1979;(145):94-104.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1017",
    catalogNumber: 1017,
    slug: "clasificacion-neer-humero-proximal",
    name: "Clasificación de Neer para Fracturas del Húmero Proximal (Partes de Neer)",
    shortName: "Clasificación de Neer para Fracturas del Húmero Proximal (Partes de Neer)",
    synonyms: ["Clasificación de Neer para Fracturas del Húmero Proximal (Partes de Neer)", "clasificacion-neer-humero-proximal"],
    description: "Clasificación de Neer para Fracturas del Húmero Proximal (Partes de Neer). Entradas: Desplazamiento (> 1 cm o angulación > 45°) de los 4 segmentos: Cabeza articular, troquíter, troquín y diáfisis humeral. Salida e interpretación: Fracturas en 1, 2, 3 o 4 partes; indicación de reducción cerrada vs osteosíntesis vs hemiartroplastia o prótesis reversa.",
    shortDescription: "Fracturas en 1, 2, 3 o 4 partes; indicación de reducción cerrada vs osteosíntesis vs hemiartroplastia o prótesis reversa",
    category: "emergency",
    specialties: ["emergency","traumatology"],
    type: "reference",
    keywords: ["clasificacion-neer-humero-proximal", "emergency", "medicina", "calculadora"],
    route: "/calculadoras/clasificacion-neer-humero-proximal",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/clasificacion-neer-humero-proximal",
    status: "needs-review",
    seoTitle: "Clasificación de Neer para Fracturas del Húmero Proximal (Partes de Neer) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Clasificación de Neer para Fracturas del Húmero Proximal (Partes de Neer). Fracturas en 1, 2, 3 o 4 partes; indicación de reducción cerrada vs osteosíntesis vs hemiartroplastia o prótesis reversa",
    references: [
      {
        title: "Neer CS 2nd. J Bone Joint Surg Am 1970;52(6):1077-1089.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1018",
    catalogNumber: 1018,
    slug: "harris-hip-score-cadera",
    name: "Harris Hip Score (HHS para Funcionalidad de Cadera)",
    shortName: "Harris Hip Score (HHS para Funcionalidad de Cadera)",
    synonyms: ["Harris Hip Score (HHS para Funcionalidad de Cadera)", "harris-hip-score-cadera"],
    description: "Harris Hip Score (HHS para Funcionalidad de Cadera). Entradas: Dolor (0-44), Función física y marcha (0-47), Ausencia de deformidad (4) y Rango de movilidad articular (5). Salida e interpretación: Puntuación total 0-100 (< 70 pobre, 70-79 regular, 80-89 bueno, 90-100 excelente) tras artroplastia total de cadera.",
    shortDescription: "Puntuación total 0-100 (< 70 pobre, 70-79 regular, 80-89 bueno, 90-100 excelente) tras artroplastia total de cadera",
    category: "emergency",
    specialties: ["emergency","traumatology"],
    type: "calculator",
    keywords: ["harris-hip-score-cadera", "emergency", "medicina", "calculadora"],
    route: "/calculadoras/harris-hip-score-cadera",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/harris-hip-score-cadera",
    status: "needs-review",
    seoTitle: "Harris Hip Score (HHS para Funcionalidad de Cadera) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Harris Hip Score (HHS para Funcionalidad de Cadera). Puntuación total 0-100 (< 70 pobre, 70-79 regular, 80-89 bueno, 90-100 excelente) tras artroplastia total de cadera",
    references: [
      {
        title: "Harris WH. J Bone Joint Surg Am 1969;51(4):737-755.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1019",
    catalogNumber: 1019,
    slug: "oxford-knee-score-rodilla",
    name: "Oxford Knee Score (OKS para Prótesis de Rodilla)",
    shortName: "Oxford Knee Score (OKS para Prótesis de Rodilla)",
    synonyms: ["Oxford Knee Score (OKS para Prótesis de Rodilla)", "oxford-knee-score-rodilla"],
    description: "Oxford Knee Score (OKS para Prótesis de Rodilla). Entradas: 12 preguntas sobre dolor y función de rodilla puntuadas de 0 a 4. Salida e interpretación: Puntuación 0-48 (0-19 daño severo, 20-29 moderado a severo, 30-39 leve a moderado, 40-48 excelente función).",
    shortDescription: "Puntuación 0-48 (0-19 daño severo, 20-29 moderado a severo, 30-39 leve a moderado, 40-48 excelente función)",
    category: "emergency",
    specialties: ["emergency","traumatology"],
    type: "assessment",
    keywords: ["oxford-knee-score-rodilla", "emergency", "medicina", "calculadora"],
    route: "/calculadoras/oxford-knee-score-rodilla",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/oxford-knee-score-rodilla",
    status: "needs-review",
    seoTitle: "Oxford Knee Score (OKS para Prótesis de Rodilla) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Oxford Knee Score (OKS para Prótesis de Rodilla). Puntuación 0-48 (0-19 daño severo, 20-29 moderado a severo, 30-39 leve a moderado, 40-48 excelente función)",
    references: [
      {
        title: "Dawson J, et al. J Bone Joint Surg Br 1998;80(1):63-69.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1020",
    catalogNumber: 1020,
    slug: "escala-lysholm-rodilla",
    name: "Escala de Rodilla de Lysholm para Lesiones Ligamentosas y Meniscales",
    shortName: "Escala de Rodilla de Lysholm para Lesiones Ligamentosas y Meniscales",
    synonyms: ["Escala de Rodilla de Lysholm para Lesiones Ligamentosas y Meniscales", "escala-lysholm-rodilla"],
    description: "Escala de Rodilla de Lysholm para Lesiones Ligamentosas y Meniscales. Entradas: Cojera, apoyo con bastón, bloqueo meniscal, inestabilidad ligamentosa subjetiva, dolor, hinchazón, subir escaleras y ponerse en cuclillas. Salida e interpretación: Puntaje 0-100 utilizado internacionalmente para evaluar rehabilitación tras reconstrucción de LCA.",
    shortDescription: "Puntaje 0-100 utilizado internacionalmente para evaluar rehabilitación tras reconstrucción de LCA",
    category: "emergency",
    specialties: ["emergency","traumatology"],
    type: "calculator",
    keywords: ["escala-lysholm-rodilla", "emergency", "medicina", "calculadora"],
    route: "/calculadoras/escala-lysholm-rodilla",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-lysholm-rodilla",
    status: "needs-review",
    seoTitle: "Escala de Rodilla de Lysholm para Lesiones Ligamentosas y Meniscales - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Escala de Rodilla de Lysholm para Lesiones Ligamentosas y Meniscales. Puntaje 0-100 utilizado internacionalmente para evaluar rehabilitación tras reconstrucción de LCA",
    references: [
      {
        title: "Tegner Y, Lysholm J. Clin Orthop Relat Res 1985;(198):43-49.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1021",
    catalogNumber: 1021,
    slug: "escala-actividad-tegner",
    name: "Tegner Activity Scale (Nivel de Actividad Deportiva)",
    shortName: "Tegner Activity Scale (Nivel de Actividad Deportiva)",
    synonyms: ["Tegner Activity Scale (Nivel de Actividad Deportiva)", "escala-actividad-tegner"],
    description: "Tegner Activity Scale (Nivel de Actividad Deportiva). Entradas: Nivel 0 (incapacidad laboral por rodilla) a Nivel 10 (fútbol profesional, esquí competitivo nacional). Salida e interpretación: Gradación estandarizada del nivel de demanda física deportiva del paciente.",
    shortDescription: "Gradación estandarizada del nivel de demanda física deportiva del paciente",
    category: "emergency",
    specialties: ["emergency","traumatology"],
    type: "assessment",
    keywords: ["escala-actividad-tegner", "emergency", "medicina", "calculadora"],
    route: "/calculadoras/escala-actividad-tegner",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/escala-actividad-tegner",
    status: "needs-review",
    seoTitle: "Tegner Activity Scale (Nivel de Actividad Deportiva) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para Tegner Activity Scale (Nivel de Actividad Deportiva). Gradación estandarizada del nivel de demanda física deportiva del paciente",
    references: [
      {
        title: "Tegner Y, Lysholm J. Clin Orthop Relat Res 1985.",
              }
    ],
    relatedToolSlugs: []
  },
  {
    id: "tool-amt-1022",
    catalogNumber: 1022,
    slug: "ikdc-subjetivo-rodilla",
    name: "IKDC Subjective Knee Evaluation Form (International Knee Documentation Committee)",
    shortName: "IKDC Subjective Knee Evaluation Form (International Knee Documentation Committee)",
    synonyms: ["IKDC Subjective Knee Evaluation Form (International Knee Documentation Committee)", "ikdc-subjetivo-rodilla"],
    description: "IKDC Subjective Knee Evaluation Form (International Knee Documentation Committee). Entradas: Síntomas de rodilla, actividades deportivas y función diaria. Salida e interpretación: Puntuación transformada de 0 a 100 reflejando el porcentaje de función óptima de rodilla.",
    shortDescription: "Puntuación transformada de 0 a 100 reflejando el porcentaje de función óptima de rodilla",
    category: "emergency",
    specialties: ["emergency","traumatology"],
    type: "calculator",
    keywords: ["ikdc-subjetivo-rodilla", "emergency", "medicina", "calculadora"],
    route: "/calculadoras/ikdc-subjetivo-rodilla",
    canonicalUrl: "https://allmedicaltools.com/calculadoras/ikdc-subjetivo-rodilla",
    status: "needs-review",
    seoTitle: "IKDC Subjective Knee Evaluation Form (International Knee Documentation Committee) - Calculadora y Score Médico",
    seoDescription: "Calculadora clínica interactiva para IKDC Subjective Knee Evaluation Form (International Knee Documentation Committee). Puntuación transformada de 0 a 100 reflejando el porcentaje de función óptima de rodilla",
    references: [
      {
        title: "Irrgang JJ, et al. Am J Sports Med 2001;29(5):600-613.",
              }
    ],
    relatedToolSlugs: []
  }
];
