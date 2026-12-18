#!/usr/bin/env python3
"""Python runner and input validator for seo-ecommerce-product-page-copy."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "324",
  "slug": "seo-ecommerce-product-page-copy",
  "title": "High-Converting Ecommerce Product Descriptions and Spec Tables",
  "description": "Writes SEO-friendly, conversion-ready ecommerce product page copy combining benefit-led headlines, scannable spec tables, sensory details, and objection-busting FAQs.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Product Specs & Materials",
      "detail": "Exact dimensions, materials, weight, compatibility, what is in the box, and care/warranty terms."
    },
    {
      "field": "Target Buyer & Use Case",
      "detail": "Who buys this SKU, how they use it, and top 3 pre-purchase anxieties (fit, durability, setup)."
    },
    {
      "field": "Target Keywords",
      "detail": "Primary transactional keyword + high-intent modifiers (material, size, use case)."
    },
    {
      "field": "Customer Review Insights",
      "detail": "Common praise phrases and recurring questions mined from existing customer reviews or returns."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Craft SEO Title, H1, and Above-the-Fold Hook",
      "actions": [
        "Write an H1 pairing product name + core descriptor, and a 1-2 sentence lead highlighting the primary transformation or sensory feel.",
        "Draft a 55-60 char SEO title tag and meta description highlighting free shipping, warranty, or key differentiator."
      ]
    },
    {
      "stepTitle": "Convert Specs into Benefit-First Bullets",
      "actions": [
        "Write 4-5 scannable bullets using the `[Bold Benefit]: [Supporting Spec/Mechanism]` pattern.",
        "Incorporate exact customer language from 5-star reviews where natural."
      ]
    },
    {
      "stepTitle": "Build the Clean Specification & Comparison Table",
      "actions": [
        "Organize technical dimensions, materials, compatibility, and 'What's in the Box' into a structured HTML table.",
        "Add a concise 'Compare Models' row or 'Best For' tag if the catalog has tiered SKUs."
      ]
    },
    {
      "stepTitle": "Address Fit, Care, and Risk-Reversal FAQs",
      "actions": [
        "Write 3-5 PDP-specific FAQs covering sizing/fit, compatibility, care, shipping speed, and return/warranty terms.",
        "Include `Product` + `Offer` JSON-LD alignment notes (price, SKU, availability, review count)."
      ]
    },
    {
      "stepTitle": "Run Uniqueness and Accuracy Check",
      "actions": [
        "Confirm 100% original prose vs. manufacturer feeds and verify every dimension, material, and claim against product QA.",
        "Check mobile readability so key bullets and Add-to-Cart sit cleanly."
      ]
    }
  ],
  "rules": [
    "Bullet Formula: '[Tangible Outcome] - [Exact Spec or Material Proof]' (keep each bullet <= 18 words).",
    "Zero Duplicate Rule: 100% of narrative PDP copy must be unique from supplier feeds and sibling color/size variants.",
    "Objection Rule: Explicitly answer sizing/compatibility and return policy before the review section."
  ],
  "pitfalls": [
    "Publishing 40-word manufacturer-supplied descriptions across hundreds of SKUs.",
    "Listing raw specs without explaining why the buyer should care.",
    "Hiding shipping costs, dimensions, or compatibility requirements until checkout."
  ],
  "checklist": [
    "Complete PDP copy deck (SEO title/meta, H1, lead hook, 4-5 benefit bullets, narrative section, spec table, 3-5 FAQs).",
    "Schema parity checklist (`Product`, `Offer`, `AggregateRating` matching visible PDP fields).",
    "Image alt-text and gallery caption recommendations.",
    "Spec-accuracy and duplicate-content check."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
