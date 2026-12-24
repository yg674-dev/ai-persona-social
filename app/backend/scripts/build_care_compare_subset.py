#!/usr/bin/env python3
"""
Build a compact Care Compare subset for the Care Navigator.

Source: CMS Provider Data Catalog, "Doctors and Clinicians — National Downloadable File"
(dataset mj5m-pzi6), downloaded from the official distribution URL. The file is streamed
from stdin and filtered on the fly, so the full ~1 GB CSV is never written to disk.

Usage:
  curl -s "<downloadURL>" | python3 scripts/build_care_compare_subset.py > data/care-compare-subset.json

Kept per NPI (one clinician can have many enrolment/location rows; they are merged):
  spec, sec_specs, cred, med_school, grad_year, telehealth, medicare_assignment, groups
Only clinicians whose primary or secondary specialty is in SPECIALTIES are kept.
"""
import csv
import json
import sys
from datetime import date

SPECIALTIES = {"UROLOGY", "DERMATOLOGY", "FAMILY PRACTICE"}

csv.field_size_limit(10**7)
reader = csv.DictReader(sys.stdin)
out = {}
rows = kept_rows = 0

for r in reader:
    rows += 1
    specs = {r["pri_spec"].strip()} | {s.strip() for s in r["sec_spec_all"].split("|") if s.strip()}
    if not specs & SPECIALTIES:
        continue
    kept_rows += 1
    npi = r["NPI"].strip()
    e = out.get(npi)
    if e is None:
        e = out[npi] = {
            "spec": r["pri_spec"].strip(),
            "sec_specs": sorted(s for s in specs if s != r["pri_spec"].strip()),
            "cred": r["Cred"].strip() or None,
            "med_school": r["Med_sch"].strip() or None,
            "grad_year": int(r["Grd_yr"]) if r["Grd_yr"].strip().isdigit() else None,
            "telehealth": False,
            "medicare_assignment": False,
            "groups": [],
        }
    if r["Telehlth"].strip().upper() == "Y":
        e["telehealth"] = True
    if r["ind_assgn"].strip().upper() == "Y":
        e["medicare_assignment"] = True
    g = r["Facility Name"].strip()
    if g and g not in e["groups"] and len(e["groups"]) < 4:
        e["groups"].append(g)

json.dump({
    "source": "CMS Doctors and Clinicians National Downloadable File (mj5m-pzi6), data.cms.gov",
    "built": date.today().isoformat(),
    "specialties": sorted(SPECIALTIES),
    "rows_scanned": rows,
    "rows_kept": kept_rows,
    "clinicians": out,
}, sys.stdout, separators=(",", ":"))
print(f"scanned {rows} rows, kept {kept_rows} rows, {len(out)} clinicians", file=sys.stderr)
