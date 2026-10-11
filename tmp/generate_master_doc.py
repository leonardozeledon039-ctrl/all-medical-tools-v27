# Master Inventory Generator for All Medical Tools Ultimate V25 (800 Tools)
import json
import os

with open('/tmp/existing_tools.json', 'r', encoding='utf-8') as f:
    existing_tools = json.load(f)

existing_by_slug = {t['slug']: t for t in existing_tools}

# Specialty target quotas: exactly 800 tools total across the 23 specialties
# 66 existing + 734 new = 800 total
specialties_def = [
    {
        "id": "cardiology",
        "name": "Cardiología & Hemodinamia",
        "existing_slugs": ["cha2ds2-vasc", "has-bled", "qt-corregido", "presion-arterial-media", "shock-index"],
        "target": 62
    },
    {
        "id": "nephrology",
        "name": "Nefrología & Medio Interno",
        "existing_slugs": [
            "diuresis-24-horas", "balance-hidrico-acumulado", "cambio-porcentual-creatinina",
            "brecha-anionica-urinaria", "relacion-albumina-creatinina-urinaria", "relacion-proteina-creatinina-urinaria",
            "calculadora-diuresis", "calculadora-balance-hidrico", "cockcroft-gault",
            "tfg-ckd-epi", "schwartz-pediatrica", "fena", "feurea", "deficit-agua-libre"
        ],
        "target": 50
    },
    {
        "id": "pulmonology",
        "name": "Neumología & Ventilación Mecánica",
        "existing_slugs": ["curb-65", "gradiente-a-a", "indice-rox", "volumen-corriente-peso-ideal"],
        "target": 42
    },
    {
        "id": "neurology",
        "name": "Neurología & Neurocríticos",
        "existing_slugs": ["glasgow-coma-scale", "abcd2"],
        "target": 42
    },
    {
        "id": "emergency",
        "name": "Medicina de Urgencias & Reanimación",
        "existing_slugs": [],
        "target": 46
    },
    {
        "id": "sepsis",
        "name": "Sepsis, Shock & Cuidados Intensivos",
        "existing_slugs": ["qsofa", "sirs", "sofa"],
        "target": 35
    },
    {
        "id": "gastroenterology",
        "name": "Gastroenterología & Endoscopia",
        "existing_slugs": ["glasgow-blatchford", "alvarado"],
        "target": 32
    },
    {
        "id": "hepatology",
        "name": "Hepatología Clínica",
        "existing_slugs": ["child-pugh", "meld-na", "fib-4"],
        "target": 28
    },
    {
        "id": "hematology",
        "name": "Hematología Clínica",
        "existing_slugs": [
            "sodio-corregido-hiperglucemia", "anion-gap", "osmolaridad-serica",
            "calcio-corregido-albumina", "indice-mentzer", "deficit-hierro-ganzoni",
            "anc-neutrofilos-absolutos"
        ],
        "target": 36
    },
    {
        "id": "coagulation",
        "name": "Hemostasia, Trombosis & Coagulación",
        "existing_slugs": ["wells-tep", "wells-tvp"],
        "target": 28
    },
    {
        "id": "pediatrics",
        "name": "Pediatría & Neonatología",
        "existing_slugs": ["apgar", "silverman-andersen", "dosis-pediatrica-peso"],
        "target": 46
    },
    {
        "id": "obstetrics",
        "name": "Obstetricia & Ginecología",
        "existing_slugs": ["edad-gestacional-fum", "bishop-score"],
        "target": 40
    },
    {
        "id": "pharmacology",
        "name": "Farmacología Clínica & Dosificación",
        "existing_slugs": ["dosis-por-peso", "velocidad-infusion-iv", "conversion-corticosteroides"],
        "target": 45
    },
    {
        "id": "electrolytes",
        "name": "Electrolitos & Trastornos Hidroelectrolíticos",
        "existing_slugs": [],
        "target": 30
    },
    {
        "id": "gasometry",
        "name": "Gases Arteriales & Ácido-Base",
        "existing_slugs": ["analizador-gasometria"],
        "target": 22
    },
    {
        "id": "anthropometry",
        "name": "Antropometría & Soporte Nutricional",
        "existing_slugs": [
            "imc", "peso-ideal", "superficie-corporal-bsa",
            "gasto-energetico-basal", "indice-cintura-cadera"
        ],
        "target": 26
    },
    {
        "id": "surgery",
        "name": "Cirugía & Valoración Perioperatoria",
        "existing_slugs": ["rcri-lee", "stop-bang"],
        "target": 32
    },
    {
        "id": "traumatology",
        "name": "Traumatología & Escalas de Lesión",
        "existing_slugs": [],
        "target": 28
    },
    {
        "id": "oncology",
        "name": "Oncología & Rendimiento Funcional",
        "existing_slugs": [],
        "target": 32
    },
    {
        "id": "psychiatry",
        "name": "Salud Mental & Psiquiatría Clínica",
        "existing_slugs": ["phq-9", "gad-7"],
        "target": 22
    },
    {
        "id": "laboratory",
        "name": "Laboratorio Clínico & Unidades SI",
        "existing_slugs": ["conversor-unidades-laboratorio"],
        "target": 24
    },
    {
        "id": "statistics",
        "name": "Bioestadística, Epidemiología & Investigación",
        "existing_slugs": ["tabla-2x2-diagnostica", "tamano-muestra"],
        "target": 26
    },
    {
        "id": "students",
        "name": "Centro de Aprendizaje para Médicos y Residentes",
        "existing_slugs": ["flashcards-medicas", "generador-casos-clinicos", "generador-preguntas-examen"],
        "target": 26
    }
]

print("Specialty definitions verified.")
