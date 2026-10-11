import json
import os

with open('/tmp/existing_tools.json', 'r', encoding='utf-8') as f:
    existing_tools = json.load(f)

print(f"Loaded {len(existing_tools)} existing tools.")
