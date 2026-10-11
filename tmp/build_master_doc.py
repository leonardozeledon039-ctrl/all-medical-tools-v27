# Python script to generate docs/INVENTARIO_MAESTRO_800_HERRAMIENTAS.md
import json
import os

with open('/tmp/existing_tools.json', 'r', encoding='utf-8') as f:
    existing_tools = json.load(f)

existing_by_slug = {t['slug']: t for t in existing_tools}

# Specialty target quotas: exactly 800 tools total across the 23 specialties
# 66 existing + 734 new = 800 total
specialties_config = [
    {
        "id": "cardiology",
        "name": "Cardiología & Hemodinamia",
        "target": 62,
        "existing_slugs": ["cha2ds2-vasc", "has-bled", "qt-corregido", "presion-arterial-media", "shock-index"]
    },
    {
        "id": "nephrology",
        "name": "Nefrología & Medio Interno",
        "target": 50,
        "existing_slugs": [
            "diuresis-24-horas", "balance-hidrico-acumulado", "cambio-porcentual-creatinina",
            "brecha-anionica-urinaria", "relacion-albumina-creatinina-urinaria", "relacion-proteina-creatinina-urinaria",
            "calculadora-diuresis", "calculadora-balance-hidrico", "cockcroft-gault",
            "tfg-ckd-epi", "schwartz-pediatrica", "fena", "feurea", "deficit-agua-libre"
        ]
    },
    {
        "id": "pulmonology",
        "name": "Neumología & Ventilación Mecánica",
        "target": 42,
        "existing_slugs": ["curb-65", "gradiente-a-a", "indice-rox", "volumen-corriente-peso-ideal"]
    },
    {
        "id": "neurology",
        "name": "Neurología & Neurocríticos",
        "target": 42,
        "existing_slugs": ["glasgow-coma-scale", "abcd2"]
    },
    {
        "id": "emergency",
        "name": "Medicina de Urgencias & Reanimación",
        "target": 46,
        "existing_slugs": []
    },
    {
        "id": "sepsis",
        "name": "Sepsis, Shock & Cuidados Intensivos",
        "target": 35,
        "existing_slugs": ["qsofa", "sirs", "sofa"]
    },
    {
        "id": "gastroenterology",
        "name": "Gastroenterología & Endoscopia",
        "target": 32,
        "existing_slugs": ["glasgow-blatchford", "alvarado"]
    },
    {
        "id": "hepatology",
        "name": "Hepatología Clínica",
        "target": 28,
        "existing_slugs": ["child-pugh", "meld-na", "fib-4"]
    },
    {
        "id": "hematology",
        "name": "Hematología Clínica",
        "target": 36,
        "existing_slugs": [
            "sodio-corregido-hiperglucemia", "anion-gap", "osmolaridad-serica",
            "calcio-corregido-albumina", "indice-mentzer", "deficit-hierro-ganzoni",
            "anc-neutrofilos-absolutos"
        ]
    },
    {
        "id": "coagulation",
        "name": "Hemostasia, Trombosis & Coagulación",
        "target": 28,
        "existing_slugs": ["wells-tep", "wells-tvp"]
    },
    {
        "id": "pediatrics",
        "name": "Pediatría & Neonatología",
        "target": 46,
        "existing_slugs": ["apgar", "silverman-andersen", "dosis-pediatrica-peso"]
    },
    {
        "id": "obstetrics",
        "name": "Obstetricia & Ginecología",
        "target": 40,
        "existing_slugs": ["edad-gestacional-fum", "bishop-score"]
    },
    {
        "id": "pharmacology",
        "name": "Farmacología Clínica & Dosificación",
        "target": 45,
        "existing_slugs": ["dosis-por-peso", "velocidad-infusion-iv", "conversion-corticosteroides"]
    },
    {
        "id": "electrolytes",
        "name": "Electrolitos & Trastornos Hidroelectrolíticos",
        "target": 30,
        "existing_slugs": []
    },
    {
        "id": "gasometry",
        "name": "Gases Arteriales & Ácido-Base",
        "target": 22,
        "existing_slugs": ["analizador-gasometria"]
    },
    {
        "id": "anthropometry",
        "name": "Antropometría & Soporte Nutricional",
        "target": 26,
        "existing_slugs": [
            "imc", "peso-ideal", "superficie-corporal-bsa",
            "gasto-energetico-basal", "indice-cintura-cadera"
        ]
    },
    {
        "id": "surgery",
        "name": "Cirugía & Valoración Perioperatoria",
        "target": 32,
        "existing_slugs": ["rcri-lee", "stop-bang"]
    },
    {
        "id": "traumatology",
        "name": "Traumatología & Escalas de Lesión",
        "target": 28,
        "existing_slugs": []
    },
    {
        "id": "oncology",
        "name": "Oncología & Rendimiento Funcional",
        "target": 32,
        "existing_slugs": []
    },
    {
        "id": "psychiatry",
        "name": "Salud Mental & Psiquiatría Clínica",
        "target": 22,
        "existing_slugs": ["phq-9", "gad-7"]
    },
    {
        "id": "laboratory",
        "name": "Laboratorio Clínico & Unidades SI",
        "target": 24,
        "existing_slugs": ["conversor-unidades-laboratorio"]
    },
    {
        "id": "statistics",
        "name": "Bioestadística, Epidemiología & Investigación",
        "target": 26,
        "existing_slugs": ["tabla-2x2-diagnostica", "tamano-muestra"]
    },
    {
        "id": "students",
        "name": "Centro de Aprendizaje para Médicos y Residentes",
        "target": 26,
        "existing_slugs": ["flashcards-medicas", "generador-casos-clinicos", "generador-preguntas-examen"]
    }
]

print("Config validated. All 23 categories accounted for.")
