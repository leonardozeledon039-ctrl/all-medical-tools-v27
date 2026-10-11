export interface Flashcard {
  id: string;
  category: string;
  question: string;
  answer: string;
  clinicalPearl: string;
}

export const MEDICAL_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    category: 'Cardiología',
    question: '¿Cuáles son los componentes del score CHA₂DS₂-VASc y qué puntaje asigna cada uno?',
    answer: 'C (IC/Disfunción VI: 1), H (Hipertensión: 1), A₂ (Edad ≥75: 2), D (Diabetes: 1), S₂ (ACV/AIT/Tromboembolismo previo: 2), V (Enfermedad vascular: 1), A (Edad 65-74: 1), Sc (Sexo femenino: 1).',
    clinicalPearl: 'En varones se recomienda ACO con ≥ 2 puntos (considerar con 1). En mujeres se recomienda con ≥ 3 (considerar con 2).'
  },
  {
    id: 'fc-2',
    category: 'Nefrología',
    question: '¿Cómo se calcula el Anion Gap y cuál es la fórmula de corrección por albúmina de Figge-Fencl?',
    answer: 'Anion Gap = Na⁺ - (Cl⁻ + HCO₃⁻). AG Corregido = AG medido + 2.5 × (4.0 - Albúmina en g/dL).',
    clinicalPearl: 'Por cada 1 g/dL que cae la albúmina sérica por debajo de 4.0, el Anion Gap medido desciende 2.5 mEq/L.'
  },
  {
    id: 'fc-3',
    category: 'Gases Arteriales',
    question: '¿Cuál es la fórmula de Winter y para qué se utiliza?',
    answer: 'PaCO₂ esperada = 1.5 × [HCO₃⁻] + 8 ± 2. Se utiliza para evaluar la compensación respiratoria en la Acidosis Metabólica.',
    clinicalPearl: 'Si PaCO₂ real > esperada → Acidosis respiratoria agregada. Si PaCO₂ real < esperada → Alcalosis respiratoria agregada.'
  },
  {
    id: 'fc-4',
    category: 'Urgencias & Sepsis',
    question: '¿Cuáles son los 3 criterios del score rápido qSOFA?',
    answer: '1. Alteración del estado mental (Glasgow < 15).\n2. Frecuencia respiratoria ≥ 22 rpm.\n3. Presión arterial sistólica ≤ 100 mmHg.',
    clinicalPearl: 'Un score ≥ 2 identifica pacientes con alto riesgo de mortalidad intrahospitalaria o estancia prolongada en UCI.'
  },
  {
    id: 'fc-5',
    category: 'Cirugía & Gastro',
    question: '¿Qué es la Tríada de Charcot y la Péntada de Reynolds en Colangitis Aguda?',
    answer: 'Tríada de Charcot: Fiebre + Ictericia + Dolor en CSD.\nPéntada de Reynolds: Tríada de Charcot + Shock (Hipotensión) + Confusión mental.',
    clinicalPearl: 'La Péntada de Reynolds indica colangitis supurativa obstructiva grave y requiere descompresión biliar urgente.'
  },
  {
    id: 'fc-6',
    category: 'Neurología',
    question: '¿Cuáles son los 3 componentes de la Escala de Coma de Glasgow (GCS) y sus puntuaciones máximas?',
    answer: 'Apertura ocular (E): 4 puntos.\nRespuesta verbal (V): 5 puntos.\nRespuesta motora (M): 6 puntos.\nTotal: 3 a 15 puntos.',
    clinicalPearl: 'Un puntaje GCS ≤ 8 define trauma craneoencefálico severo/coma y generalmente es indicación de intubación endotraqueal.'
  }
];

export interface ExamQuestion {
  id: string;
  specialty: string;
  vignette: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
  keyTakeaway: string;
}

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'q-1',
    specialty: 'Cardiología / Urgencias',
    vignette: 'Varón de 68 años con antecedente de HTA y diabetes tipo 2 consulta al servicio de urgencias por dolor torácico opresivo retroesternal de 45 minutos de evolución irradiado a mandíbula y diaforesis. ECG muestra elevación del segmento ST de 3 mm en derivaciones V1 a V4. PA: 145/88 mmHg, FC: 84 lpm, SpO2: 96% al aire ambiente. ¿Cuál es la conducta terapéutica inicial de mayor prioridad?',
    options: [
      { id: 'a', text: 'Administrar oxígeno suplementario por cánula nasal a 4 L/min inmediatamente' },
      { id: 'b', text: 'Activar sala de hemodinámica para angioplastia coronaria primaria (tiempo puerta-balón < 90 min) y doble antiagregación con ASA + inhibidor P2Y12' },
      { id: 'c', text: 'Solicitar troponinas ultrassensibles y esperar el resultado cuantitativo antes de reperfundir' },
      { id: 'd', text: 'Realizar ecocardiograma transtorácico de urgencia y prueba de esfuerzo posterior' }
    ],
    correctOptionId: 'b',
    explanation: 'El paciente presenta un SCACEST (infarto con elevación del ST anteroseptal). La reperfusión inmediata mediante angioplastia coronaria primaria (< 90 minutos) es la prioridad de clase I. No se debe retrasar la reperfusión esperando biomarcadores. El oxígeno solo está indicado si SpO2 < 90%.',
    keyTakeaway: 'En SCACEST confirmado en ECG, el tiempo es miocardio: reperfusión inmediata sin esperar troponinas.'
  },
  {
    id: 'q-2',
    specialty: 'Nefrología / Medio Interno',
    vignette: 'Mujer de 72 años ingresa obnubilada. Exámenes de laboratorio revelan: Glucosa 850 mg/dL, Sodio sérico 126 mEq/L, Potasio 4.8 mEq/L, Cloro 90 mEq/L, Bicarbonato 10 mEq/L, Cetonas en orina ++++. ¿Cuál es el sodio sérico corregido según la fórmula de Katz?',
    options: [
      { id: 'a', text: '126.0 mEq/L' },
      { id: 'b', text: '132.0 mEq/L' },
      { id: 'c', text: '138.0 mEq/L' },
      { id: 'd', text: '144.0 mEq/L' }
    ],
    correctOptionId: 'c',
    explanation: 'Fórmula de Katz: Na Corregido = Na medido + 0.016 × (Glucosa - 100). En este caso: 126 + 0.016 × (850 - 100) = 126 + 0.016 × 750 = 126 + 12 = 138 mEq/L. El sodio real del paciente se encuentra en rango normal; la hiponatremia era un efecto osmótico pseudohiponatrémico transitorio.',
    keyTakeaway: 'En hiperglucemia marcada siempre debe calcularse el sodio corregido para guiar el tipo de fluidoterapia.'
  }
];

export interface ClinicalCase {
  id: string;
  title: string;
  specialty: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  patient: {
    age: number;
    sex: string;
    occupation: string;
    chiefComplaint: string;
    hpi: string;
    pastHistory: string[];
    vitals: { bp: string; hr: number; rr: number; temp: string; spo2: string };
  };
  labs: Record<string, string>;
  questions: {
    prompt: string;
    hint: string;
    solution: string;
  }[];
}

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case-1',
    title: 'Disnea súbita y taquicardia en paciente postquirúrgica',
    specialty: 'Neumología / Cuidados Críticos',
    difficulty: 'Intermedio',
    patient: {
      age: 54,
      sex: 'Femenino',
      occupation: 'Docente',
      chiefComplaint: 'Falta de aire de inicio brusco y dolor pleurítico derecho',
      hpi: 'Paciente en su 8vo día de postoperatorio de artroplastia total de rodilla derecha. Comienza hace 2 horas con disnea intensa, dolor en hemitórax derecho que empeora con la inspiración y sensación de desvanecimiento.',
      pastHistory: ['HTA en tratamiento con Enalapril', 'Artroplastia total de rodilla derecha hace 8 días', 'Sobrepeso (IMC 29 kg/m²)'],
      vitals: { bp: '105/65 mmHg', hr: 118, rr: 28, temp: '37.1 °C', spo2: '89% al aire ambiente' }
    },
    labs: {
      'Gases arteriales (FiO2 0.21)': 'pH 7.48, PaCO2 29 mmHg, PaO2 56 mmHg, HCO3- 22 mEq/L',
      'Dímero D': '2,450 ng/mL (Normal < 500)',
      'Troponina I': '0.08 ng/mL (Levemente elevada)',
      'ECG': 'Taquicardia sinusal a 118 lpm, patrón S1Q3T3 presente, inversión de onda T en V1-V3'
    },
    questions: [
      {
        prompt: '1. Calcule el score de Wells para Tromboembolismo Pulmonar (TEP) en esta paciente.',
        hint: 'Considere signos clínicos de TVP, frecuencia cardíaca, cirugía reciente y que el TEP es el diagnóstico más probable.',
        solution: 'Score de Wells = 7.5 puntos (Cirugía/inmovilización: 1.5 + FC > 100: 1.5 + TEP más probable: 3.0 + Sospecha TVP miembro operado: 1.5). Corresponde a Alta Probabilidad Clínica (> 6 pts).'
      },
      {
        prompt: '2. ¿Cuál es la interpretación de la gasometría arterial?',
        hint: 'Revise el pH, PaCO2 y PaO2.',
        solution: 'Alcalosis respiratoria aguda no compensada (pH 7.48, PaCO2 29) con Hipoxemia moderada a severa (PaO2 56 mmHg, PaO2/FiO2 = 266), secundaria a hiperventilación por estímulo de mecanorreceptores y quimiorreceptores pulmonares.'
      },
      {
        prompt: '3. ¿Cuál es el estudio confirmatorio de elección y el manejo inicial?',
        hint: 'La paciente está hemodinámicamente estable pero en riesgo.',
        solution: 'Angio-TC de arterias pulmonares (protocolo TEP). Iniciar anticoagulación parenteral inmediata con HBPM (ej. Enoxaparina 1 mg/kg SC c/12h) mientras se realiza el estudio si no hay contraindicaciones de sangrado activo.'
      }
    ]
  }
];
