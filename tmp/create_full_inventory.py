import json
import os

with open('/tmp/existing_tools.json', 'r', encoding='utf-8') as f:
    existing_tools = json.load(f)

# Existing tools map
existing_by_slug = {t['slug']: t for t in existing_tools}

# We will define the complete curriculum of 800 tools
# Each specialty has its allocated number of tools.
print(f"Loaded {len(existing_tools)} existing tools.")
