import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
