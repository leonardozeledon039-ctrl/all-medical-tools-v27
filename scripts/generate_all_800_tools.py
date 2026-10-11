#!/usr/bin/env python3
"""
Generador Maestro del Inventario de 800 Herramientas Médicas y Documentos de Arquitectura
All Medical Tools Ultimate V25
"""

import json
import re
import os

def load_existing_tools():
    filepath = 'src/data/toolsRegistry.ts'
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    functional_ids = {
        'tool-amt-043', 'tool-amt-050', 'tool-amt-063', 'tool-amt-064', 'tool-amt-065',
        'tool-amt-045', 'tool-bmi', 'tool-bsa', 'tool-ideal-weight', 'tool-cha2ds2-vasc',
        'tool-has-bled', 'tool-qt-corrected', 'tool-map', 'tool-curb65', 'tool-gcs',
        'tool-qsofa', 'tool-child-pugh', 'tool-meld-na', 'tool-wells-pe', 'tool-phq9',
        'tool-gestational-age-lmp', 'tool-steroid-conversion', 'tool-gasometry-analyzer',
        'tool-lab-converters-hub', 'tool-matrix-2x2-diagnostics', 'tool-sample-size',
        'tool-student-flashcards', 'tool-clinical-cases', 'tool-exam-questions',
        'tool-balance-hidrico', 'tool-cockcroft-gault', 'tool-ckd-epi', 'tool-fena',
        'tool-diuresis-horaria'
    }

    tools = []
    chunks = content.split("id: 'tool-")
    for chunk in chunks[1:]:
        chunk = "id: 'tool-" + chunk
        m_id = re.search(r"id:\s*'([^']+)'", chunk)
        m_cat = re.search(r"catalogNumber:\s*(\d+)", chunk)
        m_name = re.search(r"name:\s*'([^']+)'", chunk)
        m_slug = re.search(r"slug:\s*'([^']+)'", chunk)
        m_cat_name = re.search(r"category:\s*'([^']+)'", chunk)
        m_desc = re.search(r"description:\s*'([^']+)'", chunk)
        m_formula = re.search(r"formula:\s*'([^']+)'", chunk)

        if m_id and m_cat and m_name and m_slug and m_cat_name:
            tid = m_id.group(1)
            cat = int(m_cat.group(1))
            name = m_name.group(1)
            slug = m_slug.group(1)
            category = m_cat_name.group(1)
            desc = m_desc.group(1) if m_desc else ""
            formula = m_formula.group(1) if m_formula else ""

            is_func = tid in functional_ids
            status = 'existente_funcional' if is_func else 'existente_incompleta'

            t_type = 'calculadora'
            if any(w in slug for w in ['score', 'escala', 'criterios', 'glasgow', 'curb', 'sofa', 'wells', 'apgar', 'bishop', 'phq', 'gad']):
                t_type = 'escala'
            elif any(w in slug for w in ['conversor', 'conversion', 'equivalencia']):
                t_type = 'conversor'
            elif any(w in slug for w in ['analizador', 'matriz', 'flashcards', 'casos', 'preguntas']):
                t_type = 'herramienta_clinica'

            tools.append({
                'catalogNumber': cat,
                'id': tid,
                'name': name,
                'specialty': category,
                'slug': slug,
                'type': t_type,
                'inputs': 'Parámetros clínicos registrados en catálogo V25',
                'output': 'Cálculo estandarizado con interpretación médica',
                'reference': 'Guías de Práctica Clínica Internacionales (AHA, ESC, KDIGO, GINA, GOLD)',
                'complexity': 'media' if is_func else 'baja',
                'status': status,
                'existing': True
            })

    return tools

print("Testing tools loader ready")
