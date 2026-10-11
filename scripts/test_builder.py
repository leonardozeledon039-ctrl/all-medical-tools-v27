#!/usr/bin/env python3
"""
Generador del catálogo maestro de 800 herramientas médicas y arquitectura técnica V25.
"""
import json
import os
import re

def build_inventory():
    from catalog_data import get_specialty_definitions
    # Let's inspect base definitions
    defs = get_specialty_definitions()
    print(f"Loaded {len(defs)} specialty definitions.")

if __name__ == "__main__":
    build_inventory()
