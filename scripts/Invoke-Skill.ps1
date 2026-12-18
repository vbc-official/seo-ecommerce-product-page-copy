<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-ecommerce-product-page-copy.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-ecommerce-product-page-copy'
)

$ErrorActionPreference = 'Stop'
$SkillId = '324'
$SkillSlug = 'seo-ecommerce-product-page-copy'
$RepoUrl = 'https://github.com/vbc-official/seo-ecommerce-product-page-copy.git'

$RequiredInputs = @(
    @{ Field = 'Product Specs & Materials'; Detail = 'Exact dimensions, materials, weight, compatibility, what is in the box, and care/warranty terms.' },
    @{ Field = 'Target Buyer & Use Case'; Detail = 'Who buys this SKU, how they use it, and top 3 pre-purchase anxieties (fit, durability, setup).' },
    @{ Field = 'Target Keywords'; Detail = 'Primary transactional keyword + high-intent modifiers (material, size, use case).' },
    @{ Field = 'Customer Review Insights'; Detail = 'Common praise phrases and recurring questions mined from existing customer reviews or returns.' }
)
$Checklist = @(
    'Complete PDP copy deck (SEO title/meta, H1, lead hook, 4-5 benefit bullets, narrative section, spec table, 3-5 FAQs).',
    'Schema parity checklist (`Product`, `Offer`, `AggregateRating` matching visible PDP fields).',
    'Image alt-text and gallery caption recommendations.',
    'Spec-accuracy and duplicate-content check.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'High-Converting Ecommerce Product Descriptions and Spec Tables'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
