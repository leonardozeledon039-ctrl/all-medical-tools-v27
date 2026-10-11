import json
import os

with open('/tmp/existing_tools.json', 'r', encoding='utf-8') as f:
    existing_tools = json.load(f)

# Map existing tools
existing_by_slug = {t['slug']: t for t in existing_tools}

# We will generate all 23 specialties with precise tool counts totaling 800.
# Let's verify existing tool catalog numbers
print(f"Loaded {len(existing_tools)} existing tools.")
