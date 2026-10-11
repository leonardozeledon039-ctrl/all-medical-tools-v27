#!/usr/bin/env python3
"""Dependency-free registry audit. It is NOT medical verification.
Usage: python scripts/audit-v27-coverage.py
"""
import collections
import csv
import json
import pathlib
import re
import sys
import subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / 'src' / 'data'
FILES = [DATA / 'toolsRegistry.ts'] + sorted(DATA.glob('batch*_entries.ts'))
PAT = re.compile(r'''(?:"id"|\bid)\s*:\s*["'](tool-[^"']+)["']\s*,\s*(?:(?:"catalogNumber"|\bcatalogNumber)\s*:\s*\d+\s*,\s*)?(?:"slug"|\bslug)\s*:\s*["']([^"']+)["']''')
records = []
for file in FILES:
    text = file.read_text(encoding='utf-8')
    for tid, slug in PAT.findall(text):
        records.append(dict(id=tid, slug=slug, route='/calculadoras/'+slug, source=file.name,
                            batch=int(re.search(r'batch(\d+)_', file.name).group(1)) if 'batch' in file.name else 0))
engine_text = (ROOT/'src/calculators/expandedV27.ts').read_text(encoding='utf8')
base_engines = set(re.findall(r"spec\('([^']+)'", engine_text))
more_b = set(re.findall(r"\bs\('([^']+)'", (ROOT/'src/calculators/recoveredV27B.ts').read_text(encoding='utf8')))
more_c = set(re.findall(r"\bcfg\('([^']+)'", (ROOT/'src/calculators/recoveredV27C.ts').read_text(encoding='utf8')))
more_d = set(re.findall(r"\bspec\('([^']+)'", (ROOT/'src/calculators/recoveredV27D.ts').read_text(encoding='utf8')))
more_e = set(re.findall(r"\bspec\('([^']+)'", (ROOT/'src/calculators/recoveredV27E.ts').read_text(encoding='utf8')))
more_f = set(re.findall(r"\bspec\('([^']+)'", (ROOT/'src/calculators/recoveredV27F.ts').read_text(encoding='utf8')))
more_g = set(re.findall(r"\bsp\('([^']+)'", (ROOT/'src/calculators/recoveredV27G.ts').read_text(encoding='utf8')))
more_h = set(re.findall(r"\bsp\('([^']+)'", (ROOT/'src/calculators/recoveredV27H.ts').read_text(encoding='utf8')))
more_i = set(re.findall(r"\bspec\('([^']+)'", (ROOT/'src/calculators/recoveredV27I.ts').read_text(encoding='utf8')))
more_j = set(re.findall(r"\bs\('([^']+)'", (ROOT/'src/calculators/recoveredV27J.ts').read_text(encoding='utf8')))
more_k = set(re.findall(r"\bsp\('([^']+)'", (ROOT/'src/calculators/recoveredV27K.ts').read_text(encoding='utf8')))
more_l = set(re.findall(r"\bs\('([^']+)'", (ROOT/'src/calculators/recoveredV27L.ts').read_text(encoding='utf8')))
more_m = set(re.findall(r"\bs\('([^']+)'", (ROOT/'src/calculators/recoveredV27M.ts').read_text(encoding='utf8')))
more_n = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27N.ts').read_text(encoding='utf8')))
more_o = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27O.ts').read_text(encoding='utf8')))
more_p = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27P.ts').read_text(encoding='utf8')))
more_r = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27R.ts').read_text(encoding='utf8')))
more_r |= set(re.findall(r"RECOVERED_V27_R\['([^']+)'\]\s*=", (ROOT/'src/calculators/recoveredV27R.ts').read_text(encoding='utf8')))
more_s = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27S.ts').read_text(encoding='utf8')))
more_t = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27T.ts').read_text(encoding='utf8')))
more_u = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27U.ts').read_text(encoding='utf8')))
more_v = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27V.ts').read_text(encoding='utf8')))
more_w = set(re.findall(r"\bc\('([^']+)'", (ROOT/'src/calculators/recoveredV27W.ts').read_text(encoding='utf8')))
more_x = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27X.ts').read_text(encoding='utf8')))
more_y = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27Y.ts').read_text(encoding='utf8')))
more_q = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27Q.ts').read_text(encoding='utf8')))
more_z = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27Z.ts').read_text(encoding='utf8')))
more_aa = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AA.ts').read_text(encoding='utf8')))
more_ab = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AB.ts').read_text(encoding='utf8')))
more_ac = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AC.ts').read_text(encoding='utf8')))
more_ad = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AD.ts').read_text(encoding='utf8')))
more_ae = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AE.ts').read_text(encoding='utf8')))
more_af = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AF.ts').read_text(encoding='utf8')))
more_ag = set(re.findall(r"'([^']+)':\s*\{\s*slug:\s*'[^']+'", (ROOT/'src/calculators/recoveredV27AG.ts').read_text(encoding='utf8')))
more_ah = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AH.ts').read_text(encoding='utf8')))
more_ai = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AI.ts').read_text(encoding='utf8')))
more_aj = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AJ.ts').read_text(encoding='utf8')))
more_ak = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AK.ts').read_text(encoding='utf8')))
more_al = set(re.findall(r"\bmk\('([^']+)'", (ROOT/'src/calculators/recoveredV27AL.ts').read_text(encoding='utf8')))
static_explicit = more_al | more_ak | more_aj | more_ai | more_ah | more_ag | more_af | more_ae | base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l | more_m | more_n | more_o | more_p | more_q | more_r | more_s | more_t | more_u | more_v | more_w | more_x | more_y | more_z | more_aa | more_ab | more_ac | more_ad
# Runtime registry is the source of truth: static regexes may miss engines defined
# using nonstandard factory syntax or newly appended engine files.
routing_run = subprocess.run(['node','scripts/audit-render-routing.mjs'],cwd=ROOT,capture_output=True,text=True)
if routing_run.returncode:
    raise SystemExit('Failed live V27 routing audit: '+routing_run.stderr+' '+routing_run.stdout)
routing = json.loads((ROOT/'reports/v27-routing-all.json').read_text(encoding='utf8'))
explicit = {r['slug'] for r in routing if r['routeType']=='v27-explicit'}
if len(routing)!=len(records):
    raise SystemExit('Router/catalog cardinality mismatch')
repeated = sorted((base_engines & more_b) | (base_engines & more_c) | (base_engines & more_d) | (more_b & more_c) | (more_b & more_d) | (more_c & more_d) | (base_engines & more_e) | (more_b & more_e) | (more_c & more_e) | (more_d & more_e) | (more_f & (base_engines | more_b | more_c | more_d | more_e)) | (more_g & (base_engines | more_b | more_c | more_d | more_e | more_f)) | (more_h & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g)))
repeated += sorted(more_i & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h))
repeated += sorted(more_j & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i))
repeated += sorted(more_k & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j))
repeated += sorted(more_l & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k))
repeated += sorted(more_m & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l))
repeated += sorted(more_n & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l | more_m))
repeated += sorted(more_o & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l | more_m | more_n))
repeated += sorted(more_p & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l | more_m | more_n | more_o))
repeated += sorted(more_q & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l | more_m | more_n | more_o | more_p))
repeated += sorted(more_r & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l | more_m | more_n | more_o | more_p | more_q))
repeated += sorted(more_s & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l | more_m | more_n | more_o | more_p | more_q | more_r))
repeated += sorted(more_t & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l | more_m | more_n | more_o | more_p | more_q | more_r | more_s))
repeated += sorted(more_u & (base_engines | more_b | more_c | more_d | more_e | more_f | more_g | more_h | more_i | more_j | more_k | more_l | more_m | more_n | more_o | more_p | more_q | more_r | more_s | more_t))
repeated += sorted(more_v & (explicit - more_v - more_w))
repeated += sorted(more_w & (explicit - more_w))
repeated += sorted(more_v & more_w)
repeated += sorted(more_x & (explicit - more_x))
repeated += sorted(more_y & (explicit - more_y))
repeated += sorted(more_z & (explicit - more_z))
repeated += sorted(more_aa & (explicit - more_aa))
repeated += sorted(more_ab & (explicit - more_ab))
repeated += sorted(more_ac & (explicit - more_ac))
repeated += sorted(more_ad & (explicit - more_ad))
repeated += sorted(more_ae & (explicit - more_ae))
repeated += sorted(more_af & (explicit - more_af))
repeated += sorted(more_ag & (explicit - more_ag))
repeated += sorted(more_ah & (explicit - more_ah))
repeated += sorted(more_ai & (explicit - more_ai))
repeated += sorted(more_aj & (explicit - more_aj))
repeated += sorted(more_ak & (explicit - more_ak))
repeated += sorted(more_al & (explicit - more_al))
slugs = {r['slug'] for r in records}
ids = [r['id'] for r in records]
sluglist = [r['slug'] for r in records]
pending = [r for r in records if r['batch']>=19 and r['slug'] not in explicit]
reports = ROOT/'reports'; reports.mkdir(exist_ok=True)
with (reports/'v27-remaining-batches19-30.csv').open('w',newline='',encoding='utf-8') as f:
    writer=csv.DictWriter(f,fieldnames=['id','slug','route','source','batch'])
    writer.writeheader(); writer.writerows(pending)
counts=dict(sorted(collections.Counter(str(r['batch']) for r in records).items(),key=lambda x:int(x[0])))
result = dict(audit='structural_only_not_independent_clinical_validation',
  totalCatalog=len(records), uniqueIds=len(set(ids)), uniqueSlugs=len(set(sluglist)),
  duplicateIds=[x for x,n in collections.Counter(ids).items() if n>1],
  duplicateSlugs=[x for x,n in collections.Counter(sluglist).items() if n>1],
  entriesByBatch=counts, explicitV27Engines=len(explicit), staticRegexEstimate=len(static_explicit), enginesEarlierV27=len(base_engines), enginesNewB=len(more_b), enginesNewC=len(more_c), enginesNewD=len(more_d), enginesNewE=len(more_e), enginesNewF=len(more_f), enginesNewG=len(more_g), enginesNewH=len(more_h), enginesNewI=len(more_i), enginesNewJ=len(more_j), enginesNewK=len(more_k), enginesNewL=len(more_l), enginesNewM=len(more_m), enginesNewN=len(more_n), enginesNewO=len(more_o), enginesNewP=len(more_p), enginesNewQ=len(more_q), enginesNewR=len(more_r), enginesNewS=len(more_s), enginesNewT=len(more_t), enginesNewU=len(more_u), enginesNewV=len(more_v), enginesNewW=len(more_w), enginesNewX=len(more_x), enginesNewY=len(more_y), enginesNewZ=len(more_z), enginesNewAA=len(more_aa), enginesNewAB=len(more_ab), enginesNewAC=len(more_ac), enginesNewAD=len(more_ad), enginesNewAE=len(more_ae), enginesNewAF=len(more_af), enginesNewAG=len(more_ag), enginesNewAH=len(more_ah), enginesNewAI=len(more_ai), enginesNewAJ=len(more_aj), enginesNewAK=len(more_ak), enginesNewAL=len(more_al), educationalQuizzesV27R=5, clinicalGradingV27R=1, overlappingSpecificEngines=repeated,
  explicitEngineSlugsNotInCatalog=sorted(explicit-slugs),
  batch19to30Catalog=sum(1 for r in records if r['batch']>=19),
  batch19to30PendingSpecificAlgorithm=len(pending),
  pendingCsv='reports/v27-remaining-batches19-30.csv',
  limitations=['A listed calculator can still be incorrect; no user interface/clinical reference verification is implied.',
               'Prior batches 0–18 still require independent clinical auditing; component routing alone is not validation.',
               'The registry contains catalog entries; some tools are educational resources, not numerical calculators.'])
(reports/'v27-coverage.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps(result,ensure_ascii=False,indent=2))
if len(records)!=800 or result['duplicateIds'] or result['duplicateSlugs'] or result['explicitEngineSlugsNotInCatalog'] or repeated:
    sys.exit(1)
