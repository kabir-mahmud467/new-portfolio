/**
 * Supporting catalogue data: the 208-tool browser toolbox and the long-form
 * technical writing archive. Kept separate from page copy so routes can filter
 * and render them without bloating the main content module.
 */

export type Tool = { name: string; href: string; icon?: string };
export type ToolCategory = { name: string; icon: string; tools: Tool[] };

/** Where the standalone client-side tools live. */
export const TOOLS_ORIGIN = "https://tools.kabirmahmud.xyz";

export const toolCategories: ToolCategory[] = [
  {
    "name": "Text Tools",
    "icon": "fa-pen",
    "tools": [
      {
        "name": "Word Counter",
        "href": "/tools/word-counter.html",
        "icon": "fas fa-calculator"
      },
      {
        "name": "Case Converter",
        "href": "/tools/case-converter.html",
        "icon": "fas fa-text-height"
      },
      {
        "name": "Character Counter",
        "href": "/tools/character-counter.html",
        "icon": "fas fa-chart-simple"
      },
      {
        "name": "Lorem Ipsum Generator",
        "href": "/tools/text-generator.html",
        "icon": "fas fa-paragraph"
      },
      {
        "name": "Text Diff Checker",
        "href": "/tools/text-diff-checker.html",
        "icon": "fas fa-not-equal"
      },
      {
        "name": "Text Repeater",
        "href": "/tools/text-repeater.html",
        "icon": "fas fa-repeat"
      },
      {
        "name": "Line Counter",
        "href": "/tools/line-counter.html",
        "icon": "fas fa-list-ol"
      },
      {
        "name": "Slug Generator",
        "href": "/tools/slug-generator.html",
        "icon": "fas fa-tag"
      },
      {
        "name": "Reverse Text",
        "href": "/tools/reverse-text.html",
        "icon": "fas fa-arrows-alt-h"
      },
      {
        "name": "Random Word Generator",
        "href": "/tools/random-word-generator.html",
        "icon": "fas fa-random"
      },
      {
        "name": "Text Sorter",
        "href": "/tools/text-sorter.html",
        "icon": "fas fa-sort"
      },
      {
        "name": "Text Deduplicator",
        "href": "/tools/text-deduplicate.html",
        "icon": "fas fa-copy"
      },
      {
        "name": "Find and Replace",
        "href": "/tools/find-replace.html",
        "icon": "fas fa-search-plus"
      },
      {
        "name": "Text to ASCII",
        "href": "/tools/text-to-ascii.html",
        "icon": "fas fa-font"
      },
      {
        "name": "Palindrome Checker",
        "href": "/tools/palindrome-checker.html",
        "icon": "fas fa-arrows-alt-h"
      },
      {
        "name": "NATO Phonetic",
        "href": "/tools/nato-phonetic.html",
        "icon": "fas fa-microphone"
      },
      {
        "name": "Braille Converter",
        "href": "/tools/braille-converter.html",
        "icon": "fas fa-blind"
      },
      {
        "name": "Zalgo Text",
        "href": "/tools/zalgo-text.html",
        "icon": "fas fa-dizzy"
      },
      {
        "name": "Small Caps",
        "href": "/tools/small-caps.html",
        "icon": "fas fa-text-height"
      },
      {
        "name": "Pig Latin",
        "href": "/tools/pig-latin.html",
        "icon": "fas fa-language"
      },
      {
        "name": "Leet Speak",
        "href": "/tools/leet-speak.html",
        "icon": "fas fa-bolt"
      },
      {
        "name": "ASCII Art Text",
        "href": "/tools/ascii-art-text.html",
        "icon": "fas fa-font"
      }
    ]
  },
  {
    "name": "Programming & Developer Tools",
    "icon": "fa-code",
    "tools": [
      {
        "name": "JSON Formatter",
        "href": "/tools/json-formatter.html",
        "icon": "fas fa-code"
      },
      {
        "name": "HTML Preview",
        "href": "/tools/html-preview.html",
        "icon": "fab fa-html5"
      },
      {
        "name": "Markdown Editor",
        "href": "/tools/markdown-editor.html",
        "icon": "fab fa-markdown"
      },
      {
        "name": "Regex Tester",
        "href": "/tools/regex-tester.html",
        "icon": "fas fa-code"
      },
      {
        "name": "SQL Formatter",
        "href": "/tools/sql-formatter.html",
        "icon": "fas fa-database"
      },
      {
        "name": "YAML to JSON",
        "href": "/tools/yaml-to-json.html",
        "icon": "fas fa-exchange-alt"
      },
      {
        "name": "Base64 Encoder",
        "href": "/tools/base64-encoder.html",
        "icon": "fas fa-lock"
      },
      {
        "name": "UUID Generator",
        "href": "/tools/uuid-generator.html",
        "icon": "fas fa-fingerprint"
      },
      {
        "name": "Binary Converter",
        "href": "/tools/binary-converter.html",
        "icon": "fas fa-arrows-rotate"
      },
      {
        "name": "HTML Encoder",
        "href": "/tools/html-encoder.html",
        "icon": "fas fa-angle-left"
      },
      {
        "name": "URL Encoder",
        "href": "/tools/url-encoder.html",
        "icon": "fas fa-link"
      },
      {
        "name": "JSON to XML",
        "href": "/tools/json-to-xml.html",
        "icon": "fas fa-exchange-alt"
      },
      {
        "name": "XML to JSON",
        "href": "/tools/xml-to-json.html",
        "icon": "fas fa-exchange-alt"
      },
      {
        "name": "CSS Inliner",
        "href": "/tools/css-inline.html",
        "icon": "fas fa-paint-brush"
      },
      {
        "name": "Markdown to Text",
        "href": "/tools/markdown-to-text.html",
        "icon": "fas fa-file-alt"
      },
      {
        "name": "HTML Table Generator",
        "href": "/tools/html-table-generator.html",
        "icon": "fas fa-table"
      },
      {
        "name": "INI to JSON",
        "href": "/tools/ini-to-json.html",
        "icon": "fas fa-exchange-alt"
      },
      {
        "name": "JSON to INI",
        "href": "/tools/json-to-ini.html",
        "icon": "fas fa-exchange-alt"
      },
      {
        "name": "JSON Sorter",
        "href": "/tools/json-sorter.html",
        "icon": "fas fa-sort"
      },
      {
        "name": "HTML Stripper",
        "href": "/tools/html-stripper.html",
        "icon": "fas fa-tag"
      },
      {
        "name": "XML Minifier",
        "href": "/tools/xml-minifier.html",
        "icon": "fas fa-compress"
      },
      {
        "name": "CSS Validator",
        "href": "/tools/css-validator.html",
        "icon": "fas fa-check-double"
      },
      {
        "name": "JS Validator",
        "href": "/tools/js-validator.html",
        "icon": "fas fa-check-circle"
      },
      {
        "name": "Link Preview Generator",
        "href": "/tools/link-preview-generator.html",
        "icon": "fas fa-link"
      },
      {
        "name": "Base64 Decoder",
        "href": "/tools/base64-decoder.html",
        "icon": "fas fa-lock"
      },
      {
        "name": "Code Beautifier",
        "href": "/tools/code-beautifier.html",
        "icon": "fas fa-wand-magic-sparkles"
      },
      {
        "name": "Code Diff Checker",
        "href": "/tools/code-diff-checker.html",
        "icon": "fas fa-code-compare"
      },
      {
        "name": "CSS Minifier",
        "href": "/tools/css-minifier.html",
        "icon": "fas fa-compress"
      },
      {
        "name": "CSS to SCSS",
        "href": "/tools/css-to-scss.html",
        "icon": "fas fa-arrow-right-arrow-left"
      },
      {
        "name": "HTML Minifier",
        "href": "/tools/html-minifier.html",
        "icon": "fas fa-compress"
      },
      {
        "name": "JS Minifier",
        "href": "/tools/js-minifier.html",
        "icon": "fas fa-compress"
      },
      {
        "name": "JS Obfuscator",
        "href": "/tools/js-obfuscator.html",
        "icon": "fas fa-eye-slash"
      },
      {
        "name": "JSON Validator",
        "href": "/tools/json-validator.html",
        "icon": "fas fa-check-circle"
      },
      {
        "name": "Timestamp Converter",
        "href": "/tools/timestamp-converter.html",
        "icon": "fas fa-clock"
      },
      {
        "name": "URL Parser",
        "href": "/tools/url-parser.html",
        "icon": "fas fa-link"
      },
      {
        "name": "XML Formatter",
        "href": "/tools/xml-formatter.html",
        "icon": "fas fa-code"
      }
    ]
  },
  {
    "name": "Design Tools",
    "icon": "fa-palette",
    "tools": [
      {
        "name": "Color Picker",
        "href": "/tools/color-picker.html",
        "icon": "fas fa-palette"
      },
      {
        "name": "CSS Gradient Generator",
        "href": "/tools/css-gradient-generator.html",
        "icon": "fas fa-fill-drip"
      },
      {
        "name": "CSS Box Shadow Generator",
        "href": "/tools/css-box-shadow-generator.html",
        "icon": "fas fa-cube"
      },
      {
        "name": "Color Contrast Checker",
        "href": "/tools/color-contrast-checker.html",
        "icon": "fas fa-eye"
      },
      {
        "name": "Aspect Ratio Calculator",
        "href": "/tools/aspect-ratio-calculator.html",
        "icon": "fas fa-expand"
      },
      {
        "name": "Image to Base64",
        "href": "/tools/image-to-base64.html",
        "icon": "fas fa-image"
      },
      {
        "name": "Color Palette Generator",
        "href": "/tools/color-palette.html",
        "icon": "fas fa-swatchbook"
      },
      {
        "name": "Color Scheme Generator",
        "href": "/tools/color-scheme-generator.html",
        "icon": "fas fa-palette"
      },
      {
        "name": "Color Converter",
        "href": "/tools/color-converter.html",
        "icon": "fas fa-palette"
      },
      {
        "name": "Gradient Preview",
        "href": "/tools/gradient-preview.html",
        "icon": "fas fa-palette"
      },
      {
        "name": "Font Preview",
        "href": "/tools/font-preview.html",
        "icon": "fas fa-text-height"
      },
      {
        "name": "Palette from Image",
        "href": "/tools/color-palette-from-image.html",
        "icon": "fas fa-image"
      },
      {
        "name": "Hex to RGB Converter",
        "href": "/tools/color-hex-to-rgb.html",
        "icon": "fas fa-palette"
      }
    ]
  },
  {
    "name": "Security Tools",
    "icon": "fa-shield",
    "tools": [
      {
        "name": "Password Generator",
        "href": "/tools/password-generator.html",
        "icon": "fas fa-key"
      },
      {
        "name": "Hash Generator",
        "href": "/tools/hash-generator.html",
        "icon": "fas fa-hashtag"
      },
      {
        "name": "Password Strength Checker",
        "href": "/tools/password-strength-checker.html",
        "icon": "fas fa-shield"
      },
      {
        "name": "API Key Generator",
        "href": "/tools/api-key-generator.html",
        "icon": "fas fa-lock"
      },
      {
        "name": "SSL Certificate Checker",
        "href": "/tools/ssl-checker.html",
        "icon": "fas fa-lock"
      },
      {
        "name": "Password Analyzer",
        "href": "/tools/password-analyzer.html",
        "icon": "fas fa-shield-alt"
      },
      {
        "name": "Meta Tag Analyzer",
        "href": "/tools/meta-tag-analyzer.html",
        "icon": "fas fa-tags"
      }
    ]
  },
  {
    "name": "Math & Converters",
    "icon": "fa-calculator",
    "tools": [
      {
        "name": "Age Calculator",
        "href": "/tools/age-calculator.html",
        "icon": "fas fa-cake-candles"
      },
      {
        "name": "BMI Calculator",
        "href": "/tools/bmi-calculator.html",
        "icon": "fas fa-weight"
      },
      {
        "name": "Percentage Calculator",
        "href": "/tools/percentage-calculator.html",
        "icon": "fas fa-percent"
      },
      {
        "name": "Tip Calculator",
        "href": "/tools/tip-calculator.html",
        "icon": "fas fa-receipt"
      },
      {
        "name": "Random Number Generator",
        "href": "/tools/random-number-generator.html",
        "icon": "fas fa-dice"
      },
      {
        "name": "Unit Converter",
        "href": "/tools/unit-converter.html",
        "icon": "fas fa-weight-scale"
      },
      {
        "name": "File Size Converter",
        "href": "/tools/file-size-converter.html",
        "icon": "fas fa-hard-drive"
      },
      {
        "name": "Number to Words",
        "href": "/tools/number-to-words.html",
        "icon": "fas fa-language"
      },
      {
        "name": "Roman Numeral Converter",
        "href": "/tools/roman-numeral-converter.html",
        "icon": "fas fa-monument"
      },
      {
        "name": "Mortgage Calculator",
        "href": "/tools/mortgage-calculator.html",
        "icon": "fas fa-home"
      },
      {
        "name": "Loan Calculator",
        "href": "/tools/loan-calculator.html",
        "icon": "fas fa-coins"
      },
      {
        "name": "Compound Interest Calculator",
        "href": "/tools/compound-interest-calculator.html",
        "icon": "fas fa-chart-line"
      },
      {
        "name": "Discount Calculator",
        "href": "/tools/discount-calculator.html",
        "icon": "fas fa-tags"
      },
      {
        "name": "Fuel Cost Calculator",
        "href": "/tools/fuel-cost-calculator.html",
        "icon": "fas fa-gas-pump"
      },
      {
        "name": "GPA Calculator",
        "href": "/tools/gpa-calculator.html",
        "icon": "fas fa-graduation-cap"
      },
      {
        "name": "VAT Calculator",
        "href": "/tools/vat-calculator.html",
        "icon": "fas fa-receipt"
      },
      {
        "name": "Salary Converter",
        "href": "/tools/salary-converter.html",
        "icon": "fas fa-money-bill-wave"
      },
      {
        "name": "Pace Calculator",
        "href": "/tools/pace-calculator.html",
        "icon": "fas fa-person-running"
      },
      {
        "name": "Calorie Calculator",
        "href": "/tools/calorie-calculator.html",
        "icon": "fas fa-fire"
      },
      {
        "name": "Currency Converter",
        "href": "/tools/currency-converter.html",
        "icon": "fas fa-dollar-sign"
      },
      {
        "name": "Tip Splitter",
        "href": "/tools/tip-splitter.html",
        "icon": "fas fa-people-arrows"
      },
      {
        "name": "Time Duration Calculator",
        "href": "/tools/time-duration-calculator.html",
        "icon": "fas fa-hourglass"
      },
      {
        "name": "Number System Converter",
        "href": "/tools/number-system-converter.html",
        "icon": "fas fa-arrows-rotate"
      }
    ]
  },
  {
    "name": "PDF Tools",
    "icon": "fa-file-pdf",
    "tools": [
      {
        "name": "PDF Merger",
        "href": "/tools/pdf-merger.html",
        "icon": "fas fa-file-pdf"
      },
      {
        "name": "PDF Splitter",
        "href": "/tools/pdf-splitter.html",
        "icon": "fas fa-scissors"
      },
      {
        "name": "PDF to Text",
        "href": "/tools/pdf-to-text.html",
        "icon": "fas fa-file-lines"
      },
      {
        "name": "PDF Metadata",
        "href": "/tools/pdf-metadata.html",
        "icon": "fas fa-info-circle"
      },
      {
        "name": "PDF Compressor",
        "href": "/tools/pdf-compressor.html",
        "icon": "fas fa-compress"
      },
      {
        "name": "PDF to Word",
        "href": "/tools/pdf-to-word.html",
        "icon": "fas fa-file-word"
      },
      {
        "name": "PDF to JPG",
        "href": "/tools/pdf-to-jpg.html",
        "icon": "fas fa-file-image"
      },
      {
        "name": "PDF to PNG",
        "href": "/tools/pdf-to-png.html",
        "icon": "fas fa-file-image"
      },
      {
        "name": "PDF Editor",
        "href": "/tools/pdf-editor.html",
        "icon": "fas fa-edit"
      },
      {
        "name": "PDF Rotator",
        "href": "/tools/pdf-rotator.html",
        "icon": "fas fa-rotate-right"
      },
      {
        "name": "PDF Unlocker",
        "href": "/tools/pdf-unlocker.html",
        "icon": "fas fa-unlock"
      },
      {
        "name": "PDF Protector",
        "href": "/tools/pdf-protector.html",
        "icon": "fas fa-lock"
      },
      {
        "name": "PDF Signature",
        "href": "/tools/pdf-signature.html",
        "icon": "fas fa-pen"
      }
    ]
  },
  {
    "name": "Image Tools",
    "icon": "fa-image",
    "tools": [
      {
        "name": "Image Resizer",
        "href": "/tools/image-resizer.html",
        "icon": "fas fa-expand-arrows-alt"
      },
      {
        "name": "Image Converter",
        "href": "/tools/image-converter.html",
        "icon": "fas fa-exchange-alt"
      },
      {
        "name": "Image Filters",
        "href": "/tools/image-filter.html",
        "icon": "fas fa-wand-magic-sparkles"
      },
      {
        "name": "Image Compressor",
        "href": "/tools/image-compressor.html",
        "icon": "fas fa-compress"
      },
      {
        "name": "Image Cropper",
        "href": "/tools/image-cropper.html",
        "icon": "fas fa-crop"
      },
      {
        "name": "Image to PNG",
        "href": "/tools/image-to-png.html",
        "icon": "fas fa-file-image"
      },
      {
        "name": "Image to JPG",
        "href": "/tools/image-to-jpg.html",
        "icon": "fas fa-file-image"
      },
      {
        "name": "Image to WebP",
        "href": "/tools/image-to-webp.html",
        "icon": "fas fa-file-image"
      },
      {
        "name": "Image to SVG",
        "href": "/tools/image-to-svg.html",
        "icon": "fas fa-file-image"
      },
      {
        "name": "Image to PDF",
        "href": "/tools/image-to-pdf.html",
        "icon": "fas fa-file-pdf"
      },
      {
        "name": "Image Blur",
        "href": "/tools/image-blur.html",
        "icon": "fas fa-eye-slash"
      },
      {
        "name": "Image Watermark",
        "href": "/tools/image-watermark.html",
        "icon": "fas fa-copyright"
      }
    ]
  },
  {
    "name": "SEO Tools",
    "icon": "fa-chart-line",
    "tools": [
      {
        "name": "Keyword Density Checker",
        "href": "/tools/keyword-density-checker.html",
        "icon": "fas fa-key"
      },
      {
        "name": "SEO Meta Generator",
        "href": "/tools/seo-meta-generator.html",
        "icon": "fas fa-tags"
      },
      {
        "name": "Robots.txt Generator",
        "href": "/tools/robots-txt-generator.html",
        "icon": "fas fa-robot"
      },
      {
        "name": "Sitemap Generator",
        "href": "/tools/sitemap-generator.html",
        "icon": "fas fa-sitemap"
      },
      {
        "name": "Schema Markup Generator",
        "href": "/tools/schema-markup-generator.html",
        "icon": "fas fa-code"
      },
      {
        "name": "SEO Audit Tool",
        "href": "/tools/seo-audit-tool.html",
        "icon": "fas fa-clipboard-check"
      }
    ]
  },
  {
    "name": "Network Tools",
    "icon": "fa-network-wired",
    "tools": [
      {
        "name": "Browser Info",
        "href": "/tools/browser-info.html",
        "icon": "fas fa-globe"
      },
      {
        "name": "Email Extractor",
        "href": "/tools/email-extractor.html",
        "icon": "fas fa-envelope"
      },
      {
        "name": "Phone Extractor",
        "href": "/tools/phone-extractor.html",
        "icon": "fas fa-phone"
      },
      {
        "name": "URL Extractor",
        "href": "/tools/url-extractor.html",
        "icon": "fas fa-link"
      },
      {
        "name": "HTTP Status Codes",
        "href": "/tools/http-status-codes.html",
        "icon": "fas fa-code"
      },
      {
        "name": "Port Lookup",
        "href": "/tools/port-lookup.html",
        "icon": "fas fa-plug"
      },
      {
        "name": "MIME Type Lookup",
        "href": "/tools/mime-type-lookup.html",
        "icon": "fas fa-file-code"
      },
      {
        "name": "IP Subnet Calculator",
        "href": "/tools/ip-subnet-calculator.html",
        "icon": "fas fa-network-wired"
      },
      {
        "name": "MAC Address Generator",
        "href": "/tools/mac-address-generator.html",
        "icon": "fas fa-network-wired"
      },
      {
        "name": "DNS Lookup",
        "href": "/tools/dns-lookup.html",
        "icon": "fas fa-network-wired"
      },
      {
        "name": "HTTP Headers Checker",
        "href": "/tools/http-headers.html",
        "icon": "fas fa-server"
      },
      {
        "name": "IP Calculator",
        "href": "/tools/ip-calculator.html",
        "icon": "fas fa-network-wired"
      }
    ]
  },
  {
    "name": "CSV & Data Tools",
    "icon": "fa-table",
    "tools": [
      {
        "name": "CSV Viewer",
        "href": "/tools/csv-viewer.html",
        "icon": "fas fa-table"
      },
      {
        "name": "CSV to JSON",
        "href": "/tools/csv-to-json.html",
        "icon": "fas fa-file-csv"
      },
      {
        "name": "JSON to CSV",
        "href": "/tools/json-to-csv.html",
        "icon": "fas fa-file-code"
      },
      {
        "name": "Excel to CSV",
        "href": "/tools/excel-to-csv.html",
        "icon": "fas fa-file-excel"
      },
      {
        "name": "TSV to JSON",
        "href": "/tools/tsv-to-json.html",
        "icon": "fas fa-file-csv"
      },
      {
        "name": "JSON to TSV",
        "href": "/tools/json-to-tsv.html",
        "icon": "fas fa-file-code"
      }
    ]
  },
  {
    "name": "Document Tools",
    "icon": "fa-file",
    "tools": [
      {
        "name": "DOCX to Text",
        "href": "/tools/docx-to-text.html",
        "icon": "fas fa-file-word"
      },
      {
        "name": "Text to PDF",
        "href": "/tools/text-to-pdf.html",
        "icon": "fas fa-file-export"
      },
      {
        "name": "Word to PDF",
        "href": "/tools/word-to-pdf.html",
        "icon": "fas fa-file-word"
      },
      {
        "name": "Word to Text",
        "href": "/tools/word-to-text.html",
        "icon": "fas fa-file-lines"
      },
      {
        "name": "Word to HTML",
        "href": "/tools/word-to-html.html",
        "icon": "fas fa-file-code"
      },
      {
        "name": "Text to Word",
        "href": "/tools/text-to-word.html",
        "icon": "fas fa-file-word"
      },
      {
        "name": "HTML to Text",
        "href": "/tools/html-to-text.html",
        "icon": "fas fa-file-lines"
      },
      {
        "name": "Markdown to HTML",
        "href": "/tools/markdown-to-html.html",
        "icon": "fab fa-markdown"
      },
      {
        "name": "CSV to Excel",
        "href": "/tools/csv-to-excel.html",
        "icon": "fas fa-file-excel"
      },
      {
        "name": "Document Comparator",
        "href": "/tools/document-comparator.html",
        "icon": "fas fa-not-equal"
      }
    ]
  },
  {
    "name": "Other Utilities",
    "icon": "fa-ellipsis",
    "tools": [
      {
        "name": "QR Code Generator",
        "href": "/tools/qr-code-generator.html",
        "icon": "fas fa-qrcode"
      },
      {
        "name": "Time Zone Converter",
        "href": "/tools/time-zone-converter.html",
        "icon": "fas fa-globe"
      },
      {
        "name": "List Randomizer",
        "href": "/tools/list-randomizer.html",
        "icon": "fas fa-shuffle"
      },
      {
        "name": "Emoji Picker",
        "href": "/tools/emoji-picker.html",
        "icon": "far fa-smile"
      },
      {
        "name": "Morse Code Converter",
        "href": "/tools/morse-code-converter.html",
        "icon": "fas fa-circle"
      },
      {
        "name": "Barcode Generator",
        "href": "/tools/barcode-generator.html",
        "icon": "fas fa-barcode"
      },
      {
        "name": "Adsense Approval Checker",
        "href": "/tools/adsense-checker.html",
        "icon": "fas fa-dollar-sign"
      },
      {
        "name": "Website Status Checker",
        "href": "/tools/website-status-checker.html",
        "icon": "fas fa-globe"
      },
      {
        "name": "Open Graph Preview",
        "href": "/tools/og-preview.html",
        "icon": "fas fa-share-nodes"
      },
      {
        "name": "Color Name Finder",
        "href": "/tools/color-name-finder.html",
        "icon": "fas fa-palette"
      },
      {
        "name": "Emoji to Text",
        "href": "/tools/emoji-to-text.html",
        "icon": "far fa-smile"
      },
      {
        "name": "Text to Speech",
        "href": "/tools/text-to-speech.html",
        "icon": "fas fa-volume-high"
      },
      {
        "name": "Coin Flip",
        "href": "/tools/coin-flip.html",
        "icon": "fas fa-coins"
      },
      {
        "name": "Dice Roller",
        "href": "/tools/dice-roller.html",
        "icon": "fas fa-dice-d20"
      },
      {
        "name": "Random PIN Generator",
        "href": "/tools/random-pin-generator.html",
        "icon": "fas fa-key"
      },
      {
        "name": "Lottery Generator",
        "href": "/tools/lottery-number-generator.html",
        "icon": "fas fa-ticket"
      },
      {
        "name": "Username Generator",
        "href": "/tools/username-generator.html",
        "icon": "fas fa-user"
      },
      {
        "name": "Team Generator",
        "href": "/tools/team-generator.html",
        "icon": "fas fa-users"
      },
      {
        "name": "Decision Maker",
        "href": "/tools/decision-maker.html",
        "icon": "fas fa-gavel"
      },
      {
        "name": "Slogan Generator",
        "href": "/tools/slogan-generator.html",
        "icon": "fas fa-quote-right"
      },
      {
        "name": "Domain Name Generator",
        "href": "/tools/domain-name-generator.html",
        "icon": "fas fa-globe"
      },
      {
        "name": "Business Name Generator",
        "href": "/tools/business-name-generator.html",
        "icon": "fas fa-building"
      },
      {
        "name": "Hashtag Generator",
        "href": "/tools/hashtag-generator.html",
        "icon": "fas fa-hashtag"
      },
      {
        "name": "Quote Generator",
        "href": "/tools/quote-generator.html",
        "icon": "fas fa-quote-left"
      },
      {
        "name": "Fact Generator",
        "href": "/tools/fact-generator.html",
        "icon": "fas fa-lightbulb"
      },
      {
        "name": "Dad Joke Generator",
        "href": "/tools/dad-joke-generator.html",
        "icon": "fas fa-laugh"
      },
      {
        "name": "Compliment Generator",
        "href": "/tools/compliment-generator.html",
        "icon": "fas fa-heart"
      },
      {
        "name": "Fortune Teller",
        "href": "/tools/fortune-teller.html",
        "icon": "fas fa-crystal-ball"
      },
      {
        "name": "Countdown Timer",
        "href": "/tools/countdown-timer.html",
        "icon": "fas fa-hourglass-half"
      },
      {
        "name": "Stopwatch",
        "href": "/tools/stopwatch.html",
        "icon": "fas fa-stopwatch"
      },
      {
        "name": "Trivia Quiz",
        "href": "/tools/trivia-quiz.html",
        "icon": "fas fa-question-circle"
      },
      {
        "name": "Binary Clock",
        "href": "/tools/binary-clock.html",
        "icon": "fas fa-clock"
      },
      {
        "name": "Screen Res Checker",
        "href": "/tools/screen-res-checker.html",
        "icon": "fas fa-desktop"
      },
      {
        "name": "Period Tracker",
        "href": "/tools/period-tracker.html",
        "icon": "fas fa-heart"
      },
      {
        "name": "Pomodoro Timer",
        "href": "/tools/pomodoro-timer.html",
        "icon": "fas fa-clock"
      },
      {
        "name": "Expense Tracker",
        "href": "/tools/expense-tracker.html",
        "icon": "fas fa-wallet"
      },
      {
        "name": "Typing Speed Test",
        "href": "/tools/typing-speed-test.html",
        "icon": "fas fa-keyboard"
      },
      {
        "name": "Bookshelf Organizer",
        "href": "/tools/bookshelf-organizer.html",
        "icon": "fas fa-book-open"
      },
      {
        "name": "Habit Tracker",
        "href": "/tools/habit-tracker.html",
        "icon": "fas fa-fire"
      },
      {
        "name": "Calorie Tracker",
        "href": "/tools/calorie-tracker.html",
        "icon": "fas fa-fire-flame-curved"
      },
      {
        "name": "Sleep Calculator",
        "href": "/tools/sleep-calculator.html",
        "icon": "fas fa-bed"
      },
      {
        "name": "Daily Journal",
        "href": "/tools/daily-journal.html",
        "icon": "fas fa-book"
      },
      {
        "name": "Water Intake Tracker",
        "href": "/tools/water-intake-tracker.html",
        "icon": "fas fa-droplet"
      },
      {
        "name": "Mood Tracker",
        "href": "/tools/mood-tracker.html",
        "icon": "fas fa-face-smile"
      },
      {
        "name": "Goal Tracker",
        "href": "/tools/goal-tracker.html",
        "icon": "fas fa-bullseye"
      },
      {
        "name": "Expense Splitter",
        "href": "/tools/expense-splitter.html",
        "icon": "fas fa-users"
      },
      {
        "name": "Weekly Planner",
        "href": "/tools/weekly-planner.html",
        "icon": "fas fa-calendar-week"
      },
      {
        "name": "Body Measurement Tracker",
        "href": "/tools/body-measurement-tracker.html",
        "icon": "fas fa-ruler-horizontal"
      }
    ]
  }
];

export const totalTools = toolCategories.reduce((sum, category) => sum + category.tools.length, 0);

export type WritingTopic = {
  category: string;
  tags: string[];
  titles: string[];
};

export const writingTopics: WritingTopic[] = [
  {
    "category": "Architecture",
    "tags": [
      "mvc",
      "nodejs",
      "modularity",
      "design"
    ],
    "titles": [
      "Designing Modular MVC Systems That Survive Growth",
      "Layered Architecture: The Invisible Backbone of Maintainable Apps",
      "How to Structure a Node.js Project That Scales Past 10K Lines",
      "Monolith vs Modular Monolith: Choosing the Right Architecture",
      "Clean Boundaries Beat Clever Abstractions Every Time"
    ]
  },
  {
    "category": "Backend",
    "tags": [
      "nodejs",
      "express",
      "api",
      "rest"
    ],
    "titles": [
      "Building Resilient REST APIs with Express and Node.js",
      "Error Handling Patterns Every Express Developer Should Know",
      "REST API Design: From Endpoints to Production Hardening",
      "Rate Limiting, Retries, and Idempotency in Real APIs",
      "Why Your API Needs a First-Class Validation Layer"
    ]
  },
  {
    "category": "MongoDB",
    "tags": [
      "mongodb",
      "database",
      "schema-design",
      "mongoose"
    ],
    "titles": [
      "MongoDB Schema Design for Real-World Applications",
      "Embedded vs Referenced Data: A Practical MongoDB Guide",
      "Designing MongoDB Collections That Stay Fast at Scale",
      "Indexing Strategies Every MongoDB Developer Must Know",
      "From Relational Thinking to Document Modeling: A Migration Guide"
    ]
  },
  {
    "category": "Security",
    "tags": [
      "security",
      "nodejs",
      "auth",
      "csrf",
      "best-practices"
    ],
    "titles": [
      "Securing Full-Stack Applications in 2026: A Practical Guide",
      "Authentication Done Right: Sessions, Cookies, and MFA",
      "The OWASP Top 10 for Server-Rendered Apps, Explained",
      "CSRF, XSS, and Injection: Defending the Modern Web App",
      "Hardening Production: Headers, Limits, and Auditing"
    ]
  },
  {
    "category": "SEO",
    "tags": [
      "seo",
      "marketing",
      "content",
      "technical"
    ],
    "titles": [
      "The Complete Guide to Technical SEO for Content Platforms",
      "On-Page SEO: Titles, Metadata, and Content Structure",
      "How I Grew a Blog's Organic Traffic 10x in Six Months",
      "Structured Data, Sitemaps, and Schema: SEO Fundamentals",
      "Core Web Vitals and the SEO Case for Server Rendering"
    ]
  },
  {
    "category": "Frontend",
    "tags": [
      "frontend",
      "ejs",
      "tailwind",
      "ui",
      "ux"
    ],
    "titles": [
      "Modern Frontend Techniques for Server-Rendered Apps",
      "Progressive Enhancement: Why It Still Wins in 2026",
      "Designing Glassmorphism Interfaces That Users Love",
      "Tailwind CSS in Production: A Component System That Scales",
      "Responsive Design Beyond Breakpoints: A Practical Approach"
    ]
  },
  {
    "category": "DevOps",
    "tags": [
      "devops",
      "deployment",
      "nginx",
      "docker",
      "ci-cd"
    ],
    "titles": [
      "Deploying Node.js Applications the Right Way",
      "CI/CD Pipelines That Actually Ship: A Practical Guide",
      "Docker for Full-Stack Developers: From Confusion to Confidence",
      "Nginx, PM2, and the Art of the Zero-Downtime Deploy",
      "Monitoring and Logging: Knowing Your App Is Alive"
    ]
  },
  {
    "category": "Performance",
    "tags": [
      "performance",
      "optimization",
      "caching",
      "monitoring"
    ],
    "titles": [
      "Performance Optimization for Content-Heavy Websites",
      "The Complete Caching Guide: From Browser to Database",
      "Why Your Site Is Slow: A Systematic Debugging Playbook",
      "Database Query Optimization Every Developer Should Master",
      "Cutting LCP from 4s to 1s: A Real Optimization Story"
    ]
  },
  {
    "category": "Career",
    "tags": [
      "career",
      "learning",
      "full-stack",
      "growth"
    ],
    "titles": [
      "Growing from Junior to Senior Full-Stack Developer",
      "The Learning Roadmap: From Tutorials to Production Code",
      "Building a Portfolio That Gets You Hired",
      "How to Ship Projects People Actually Use",
      "The Developer Skills That Matter Beyond Code"
    ]
  },
  {
    "category": "Tools",
    "tags": [
      "tools",
      "productivity",
      "development",
      "workflow"
    ],
    "titles": [
      "The Modern Developer Toolkit in 2026",
      "My Development Workflow: From Idea to Deployment in a Day",
      "The Tool Stack Behind This Portfolio: A Guided Tour",
      "Automation for Developers: Boring Tasks, Solved Forever",
      "Choosing Tools That Respect Your Time"
    ]
  },
  {
    "category": "Linux",
    "tags": [
      "linux",
      "commands",
      "terminal",
      "cli",
      "sysadmin"
    ],
    "titles": [
      "Essential Linux Commands Every Developer Should Master in 2026",
      "The 40 Linux Commands You Actually Use, Explained Clearly",
      "Linux Command Line Basics: From Zero to Confident Terminal User",
      "Mastering Core Linux Commands for Daily System Administration",
      "Linux Commands Cheat Sheet: The Commands I Use Every Day"
    ]
  },
  {
    "category": "Linux",
    "tags": [
      "linux",
      "permissions",
      "chmod",
      "security",
      "filesystem"
    ],
    "titles": [
      "Linux File Permissions Explained: chmod, chown, and the Octal System",
      "Understanding Linux File Permissions and Ownership Like a Pro",
      "chmod, chown, and umask: The Complete Permissions Guide",
      "Linux Permissions for Beginners: No More Permission Denied",
      "Securing Files with Linux Permissions, ACLs, and Sticky Bits"
    ]
  },
  {
    "category": "Linux",
    "tags": [
      "linux",
      "processes",
      "monitoring",
      "ps",
      "performance"
    ],
    "titles": [
      "Linux Process Management: ps, top, htop, and Signals Explained",
      "Mastering Linux System Monitoring: CPU, Memory, and Disk Tools",
      "Killing Processes on Linux: Signals, PIDs, and Graceful Shutdowns",
      "Linux Performance Tuning: Reading top, vmstat, and iostat Right",
      "How Background Processes Work on Linux: &, nohup, and jobs"
    ]
  },
  {
    "category": "Linux",
    "tags": [
      "linux",
      "packages",
      "apt",
      "dpkg",
      "software"
    ],
    "titles": [
      "Linux Package Management: APT, YUM, and DNF Explained",
      "Installing and Managing Software on Linux the Right Way",
      "apt-get vs apt vs dpkg: Which Command Should You Actually Use?",
      "Updating and Upgrading Linux Servers Safely with Package Managers",
      "Debian Package Management Deep Dive: From apt to Building .deb"
    ]
  },
  {
    "category": "Linux",
    "tags": [
      "linux",
      "filesystem",
      "disk",
      "find",
      "storage"
    ],
    "titles": [
      "Linux Filesystem Hierarchy Explained: From / to /home",
      "Mastering the Linux Filesystem: ls, find, and Navigation Secrets",
      "Disk Space Management on Linux: df, du, LVM, and Partitions",
      "Symlinks, Hard Links, and Inodes: The Linux Filesystem Unlocked",
      "Mounting Drives and Managing Storage on Linux"
    ]
  },
  {
    "category": "Termux",
    "tags": [
      "termux",
      "android",
      "terminal",
      "linux",
      "mobile"
    ],
    "titles": [
      "Termux Setup Guide: Turning Your Android Phone into a Linux Box",
      "Getting Started with Termux: Install, Storage, and First Packages",
      "Termux 101: The Complete Beginner's Installation Guide",
      "Setting Up Termux with proot-distro for a Full Linux Environment",
      "Termux vs UserLAnd: Which Android Terminal App Should You Use?"
    ]
  },
  {
    "category": "Termux",
    "tags": [
      "termux",
      "packages",
      "pkg",
      "apt",
      "android"
    ],
    "titles": [
      "Installing Tools in Termux: pkg, apt, and Packages Explained",
      "Termux Package Installation: The Tools You Need in 5 Minutes",
      "pkg vs apt in Termux: Managing Packages on Android Terminal",
      "Essential Termux Packages: A Curated Installation List",
      "Updating Termux Packages Safely and Fixing Common Errors"
    ]
  },
  {
    "category": "Termux",
    "tags": [
      "termux",
      "ssh",
      "remote",
      "linux",
      "server"
    ],
    "titles": [
      "Termux SSH Setup: Managing Servers Right From Your Phone",
      "Setting Up SSH Keys on Your Phone: Securing Termux Connections",
      "Run Termux as an SSH Server: Remote Access to Your Phone",
      "Termux SFTP, rsync, and Remote File Management Essentials",
      "Securing Your Termux SSH Server with Keys and Fail2Ban"
    ]
  },
  {
    "category": "Termux",
    "tags": [
      "termux",
      "development",
      "python",
      "nodejs",
      "git"
    ],
    "titles": [
      "Turning Termux into a Development Environment: Python, Node, Git",
      "Programming on Your Phone with Termux: Python and Node.js Setup",
      "Running a Web Server from Termux: Flask, Node, and Static Sites",
      "Git in Termux: Version Control from Your Android Device",
      "Termux Development Environment: Editors, Build Tools, and APIs"
    ]
  },
  {
    "category": "Termux",
    "tags": [
      "termux",
      "automation",
      "scripts",
      "cron",
      "termux-api"
    ],
    "titles": [
      "Termux Scripts and Automation: Cron, Termux:API, and Shortcuts",
      "Customizing Termux: Theme, Keys, and a Productive Prompt",
      "Termux:API Explained: Using Android Sensors from the Terminal",
      "Tasker + Termux Integration for True Phone Automation",
      "Termux Backup and Restore: Never Lose Your Setup Again"
    ]
  },
  {
    "category": "Servers",
    "tags": [
      "servers",
      "vps",
      "linux",
      "deployment",
      "sysadmin"
    ],
    "titles": [
      "Setting Up Your First Linux VPS: A Complete Walkthrough",
      "From Zero to Secure Server: VPS Setup for Beginners",
      "Linux Server Setup Guide: DNS, SSH, Users, and Firewalls",
      "How to Create a Production Server with Ubuntu in One Hour",
      "VPS vs Dedicated vs Cloud: Choosing and Setting Up Your First Server"
    ]
  },
  {
    "category": "Servers",
    "tags": [
      "servers",
      "nginx",
      "reverse-proxy",
      "webserver",
      "ssl"
    ],
    "titles": [
      "Nginx Setup and Reverse Proxy Configuration from Scratch",
      "Configuring Nginx as a Reverse Proxy for Node.js and Python Apps",
      "Nginx Virtual Hosts, SSL, and Redirection, Explained",
      "Securing and Optimizing Nginx for Production Traffic",
      "Nginx Load Balancing and Caching: Scaling Your Web Server"
    ]
  },
  {
    "category": "Servers",
    "tags": [
      "servers",
      "nodejs",
      "pm2",
      "deployment",
      "systemd"
    ],
    "titles": [
      "Deploying Node.js Applications on Linux with PM2 and Nginx",
      "Production Node.js Deployment: systemd, PM2, and Environment Setup",
      "From Localhost to Production: The Complete Node.js Deployment Guide",
      "Continuous Deployment for Node.js Apps with GitHub and a VPS",
      "Serving Node.js in Production: Ports, Proxies, and Process Managers"
    ]
  },
  {
    "category": "Servers",
    "tags": [
      "servers",
      "database",
      "mongodb",
      "postgresql",
      "backups"
    ],
    "titles": [
      "Installing and Securing MongoDB on a Linux Server",
      "PostgreSQL Setup on Linux: Install, Users, and Remote Access",
      "Setting Up MySQL/MariaDB on Your Server the Right Way",
      "Database Server Hardening: Backups, Replication, and Monitoring",
      "MongoDB vs PostgreSQL: Choosing and Deploying Your Database Server"
    ]
  },
  {
    "category": "Servers",
    "tags": [
      "servers",
      "security",
      "firewall",
      "hardening",
      "ufw"
    ],
    "titles": [
      "Linux Server Hardening: The Security Checklist That Matters",
      "Securing Your VPS: SSH Keys, Firewalls, and Fail2Ban Setup",
      "Firewall Configuration on Linux: UFW, iptables, and nftables",
      "Intrusion Detection and Monitoring for Small Linux Servers",
      "Locking Down Your Server: Least Privilege for Real-World Deploys"
    ]
  },
  {
    "category": "Servers",
    "tags": [
      "servers",
      "monitoring",
      "cron",
      "uptime",
      "alerting"
    ],
    "titles": [
      "Setting Up Server Monitoring and Alerts for Small Deployments",
      "Server Monitoring from Scratch: Metrics, Logs, and Health Checks",
      "Monitoring Linux Servers with Uptime, Metrics, and Alerts",
      "The Practical Server Monitoring Stack: Cron, Curl, and Telegram",
      "From Silent to Alerted: A Small Server's Monitoring Journey"
    ]
  },
  {
    "category": "Shell & Automation",
    "tags": [
      "bash",
      "shell",
      "scripting",
      "automation",
      "linux"
    ],
    "titles": [
      "Bash Scripting for Beginners: Write Your First Script Today",
      "Bash Scripting Essentials: Variables, Loops, and Conditions",
      "Building Robust Bash Scripts with Error Handling and Functions",
      "Advanced Bash: Arrays, Arithmetic, and Text Processing",
      "Bash vs Zsh Scripting: Choosing and Writing Portable Scripts"
    ]
  },
  {
    "category": "Shell & Automation",
    "tags": [
      "terminal",
      "tmux",
      "productivity",
      "multiplexer",
      "linux"
    ],
    "titles": [
      "tmux Beginner's Guide: Panes, Windows, and Sessions",
      "Mastering tmux: Persistent Sessions for Remote Work",
      "tmux vs screen: The Terminal Multiplexer Face-Off",
      "Boost Your Terminal Productivity with tmux and Aliases",
      "Pair Programming and tmux: The Multi-User Terminal Setup"
    ]
  },
  {
    "category": "Shell & Automation",
    "tags": [
      "cron",
      "scheduling",
      "automation",
      "backups",
      "linux"
    ],
    "titles": [
      "Cron Jobs Explained: Scheduling Tasks on Linux Like a Pro",
      "Mastering Cron: Syntax, Common Jobs, and Crontab Examples",
      "systemd Timers vs Cron: The Modern Scheduling Face-Off",
      "Automating Backups with Cron Jobs and rsync",
      "Cron Job Logging, Debugging, and Notification Best Practices"
    ]
  },
  {
    "category": "Shell & Automation",
    "tags": [
      "systemd",
      "services",
      "systemctl",
      "linux",
      "ops"
    ],
    "titles": [
      "Systemd Services: Creating Your First Unit File",
      "systemctl Explained: Managing Services, Logs, and Boot",
      "Systemd Timers, Targets, and Sockets: Beyond Services",
      "Writing Production systemd Units for Node.js and Python",
      "Debugging systemd: Journal Logs and Common Pitfalls"
    ]
  },
  {
    "category": "Shell & Automation",
    "tags": [
      "networking",
      "curl",
      "troubleshooting",
      "dns",
      "linux"
    ],
    "titles": [
      "Linux Networking Commands: ss, curl, ping, and dig Explained",
      "Network Troubleshooting on Linux: The Complete Diagnostic Toolkit",
      "curl for Daily Work: Requests, Headers, and Debugging Tips",
      "Checking Open Ports and Sockets with ss and netstat",
      "DNS Troubleshooting on Linux: dig, resolvectl, and Common Fixes"
    ]
  }
];

export const totalArticles = writingTopics.reduce((sum, topic) => sum + topic.titles.length, 0);

export const writingCategories: { name: string; topics: WritingTopic[]; count: number }[] = (() => {
  const groups = new Map<string, WritingTopic[]>();
  for (const topic of writingTopics) {
    const list = groups.get(topic.category) ?? [];
    list.push(topic);
    groups.set(topic.category, list);
  }
  return [...groups.entries()].map(([name, topics]) => ({
    name,
    topics,
    count: topics.reduce((sum, topic) => sum + topic.titles.length, 0),
  }));
})();
