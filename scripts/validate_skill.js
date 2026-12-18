#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
