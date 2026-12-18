#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="324"
SKILL_SLUG="seo-ecommerce-product-page-copy"
REPO_URL="https://github.com/vbc-official/seo-ecommerce-product-page-copy.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Product Specs & Materials" "Exact dimensions, materials, weight, compatibility, what is in the box, and care/warranty terms."
  printf '  - %s: %s\n' "Target Buyer & Use Case" "Who buys this SKU, how they use it, and top 3 pre-purchase anxieties (fit, durability, setup)."
  printf '  - %s: %s\n' "Target Keywords" "Primary transactional keyword + high-intent modifiers (material, size, use case)."
  printf '  - %s: %s\n' "Customer Review Insights" "Common praise phrases and recurring questions mined from existing customer reviews or returns."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Complete PDP copy deck (SEO title/meta, H1, lead hook, 4-5 benefit bullets, narrative section, spec table, 3-5 FAQs)."
  printf '%s\n' "2. [ ] Schema parity checklist (`Product`, `Offer`, `AggregateRating` matching visible PDP fields)."
  printf '%s\n' "3. [ ] Image alt-text and gallery caption recommendations."
  printf '%s\n' "4. [ ] Spec-accuracy and duplicate-content check."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Craft SEO Title, H1, and Above-the-Fold Hook"
  printf '   - %s\n' "Write an H1 pairing product name + core descriptor, and a 1-2 sentence lead highlighting the primary transformation or sensory feel."
  printf '   - %s\n' "Draft a 55-60 char SEO title tag and meta description highlighting free shipping, warranty, or key differentiator."
  printf '%s\n' "2. Convert Specs into Benefit-First Bullets"
  printf '   - %s\n' "Write 4-5 scannable bullets using the `[Bold Benefit]: [Supporting Spec/Mechanism]` pattern."
  printf '   - %s\n' "Incorporate exact customer language from 5-star reviews where natural."
  printf '%s\n' "3. Build the Clean Specification & Comparison Table"
  printf '   - %s\n' "Organize technical dimensions, materials, compatibility, and 'What's in the Box' into a structured HTML table."
  printf '   - %s\n' "Add a concise 'Compare Models' row or 'Best For' tag if the catalog has tiered SKUs."
  printf '%s\n' "4. Address Fit, Care, and Risk-Reversal FAQs"
  printf '   - %s\n' "Write 3-5 PDP-specific FAQs covering sizing/fit, compatibility, care, shipping speed, and return/warranty terms."
  printf '   - %s\n' "Include `Product` + `Offer` JSON-LD alignment notes (price, SKU, availability, review count)."
  printf '%s\n' "5. Run Uniqueness and Accuracy Check"
  printf '   - %s\n' "Confirm 100% original prose vs. manufacturer feeds and verify every dimension, material, and claim against product QA."
  printf '   - %s\n' "Check mobile readability so key bullets and Add-to-Cart sit cleanly."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Bullet Formula: '[Tangible Outcome] - [Exact Spec or Material Proof]' (keep each bullet <= 18 words)."
  printf '  * %s\n' "Zero Duplicate Rule: 100% of narrative PDP copy must be unique from supplier feeds and sibling color/size variants."
  printf '  * %s\n' "Objection Rule: Explicitly answer sizing/compatibility and return policy before the review section."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
