# High-Converting Ecommerce Product Descriptions and Spec Tables (Viết mô tả sản phẩm thương mại điện tử và bảng thông số chốt đơn cao)

> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-ecommerce-product-page-copy` | **License:** MIT

- **EN:** Writes SEO-friendly, conversion-ready ecommerce product page copy combining benefit-led headlines, scannable spec tables, sensory details, and objection-busting FAQs.
- **VI:** **Viết mô tả sản phẩm thương mại điện tử và bảng thông số chốt đơn cao** - Soạn thảo nội dung trang sản phẩm chuẩn SEO và sẵn sàng chuyển đổi, kết hợp tiêu đề nêu bật lợi ích, bảng thông số dễ quét, mô tả cảm quan và FAQ giải tỏa băn khoăn.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **High-Converting Ecommerce Product Descriptions and Spec Tables** (**Viết mô tả sản phẩm thương mại điện tử và bảng thông số chốt đơn cao**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Writing or upgrading Product Detail Page (PDP) copy for D2C brands, Shopify stores, or B2B catalogs.
- Replacing thin manufacturer-supplied spec sheets that cause duplicate-content SEO issues and poor conversion.
- Improving organic visibility and add-to-cart rate for high-margin flagship SKUs.
- Standardizing PDP structure across a multi-SKU catalog.

**Sample Prompts (EN / VI):**
- *"Use `seo-ecommerce-product-page-copy` to execute High-Converting Ecommerce Product Descriptions and Spec Tables for my current project."*
- *"Áp dụng skill `seo-ecommerce-product-page-copy` (Viết mô tả sản phẩm thương mại điện tử và bảng thông số chốt đơn cao) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for High-Converting Ecommerce Product Descriptions and Spec Tables."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Never copy-paste supplier descriptions; rewrite every flagship PDP into original benefit-first copy to avoid duplicate content and differentiate the brand.
- Shoppers scan before they read: pair a 2-sentence sensory/outcome lead with 4-5 scannable benefit bullets and a clean spec table.
- Translate technical specs into real-world buyer outcomes ('10,000mAh battery' -> 'Up to 36 hours of continuous field use').
- Answer sizing, compatibility, shipping, and warranty questions directly on the PDP so buyers do not abandon cart to search.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Product Specs & Materials** | Exact dimensions, materials, weight, compatibility, what is in the box, and care/warranty terms. |
| **Target Buyer & Use Case** | Who buys this SKU, how they use it, and top 3 pre-purchase anxieties (fit, durability, setup). |
| **Target Keywords** | Primary transactional keyword + high-intent modifiers (material, size, use case). |
| **Customer Review Insights** | Common praise phrases and recurring questions mined from existing customer reviews or returns. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Product Specs & Materials": "<Exact dimensions, materials, weight, compatibili>",
  "Target Buyer & Use Case": "<Who buys this SKU, how they use it, and top 3 pr>",
  "Target Keywords": "<Primary transactional keyword + high-intent modi>",
  "Customer Review Insights": "<Common praise phrases and recurring questions mi>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Craft SEO Title, H1, and Above-the-Fold Hook
  - Write an H1 pairing product name + core descriptor, and a 1-2 sentence lead highlighting the primary transformation or sensory feel.
  - Draft a 55-60 char SEO title tag and meta description highlighting free shipping, warranty, or key differentiator.

### Step 2: Convert Specs into Benefit-First Bullets
  - Write 4-5 scannable bullets using the `[Bold Benefit]: [Supporting Spec/Mechanism]` pattern.
  - Incorporate exact customer language from 5-star reviews where natural.

### Step 3: Build the Clean Specification & Comparison Table
  - Organize technical dimensions, materials, compatibility, and 'What's in the Box' into a structured HTML table.
  - Add a concise 'Compare Models' row or 'Best For' tag if the catalog has tiered SKUs.

### Step 4: Address Fit, Care, and Risk-Reversal FAQs
  - Write 3-5 PDP-specific FAQs covering sizing/fit, compatibility, care, shipping speed, and return/warranty terms.
  - Include `Product` + `Offer` JSON-LD alignment notes (price, SKU, availability, review count).

### Step 5: Run Uniqueness and Accuracy Check
  - Confirm 100% original prose vs. manufacturer feeds and verify every dimension, material, and claim against product QA.
  - Check mobile readability so key bullets and Add-to-Cart sit cleanly.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Bullet Formula: '[Tangible Outcome] - [Exact Spec or Material Proof]' (keep each bullet <= 18 words).
- Zero Duplicate Rule: 100% of narrative PDP copy must be unique from supplier feeds and sibling color/size variants.
- Objection Rule: Explicitly answer sizing/compatibility and return policy before the review section.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Publishing 40-word manufacturer-supplied descriptions across hundreds of SKUs.
- [!] Listing raw specs without explaining why the buyer should care.
- [!] Hiding shipping costs, dimensions, or compatibility requirements until checkout.

### Verification Checklist
- [ ] Complete PDP copy deck (SEO title/meta, H1, lead hook, 4-5 benefit bullets, narrative section, spec table, 3-5 FAQs).
- [ ] Schema parity checklist (`Product`, `Offer`, `AggregateRating` matching visible PDP fields).
- [ ] Image alt-text and gallery caption recommendations.
- [ ] Spec-accuracy and duplicate-content check.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/seo-ecommerce-product-page-copy.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\seo-ecommerce-product-page-copy` (Windows) or `~/.gemini/config/plugins/seo-ecommerce-product-page-copy` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/seo-ecommerce-product-page-copy/` into `.agents/skills/seo-ecommerce-product-page-copy` or `.claude/skills/seo-ecommerce-product-page-copy`.

### Repository Layout / Cấu trúc tệp
```text
seo-ecommerce-product-page-copy/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/seo-ecommerce-product-page-copy/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
