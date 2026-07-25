# ShelfSync

**ShelfSync** is a lightweight, zero-dependency JavaScript utility designed to parse, validate, categorize, and export unstructured library catalog card strings into organized data formats.

---

## Features

- **String Parsing:** Automatically strips whitespace and breaks down formatted raw strings (`Title | Author | Year | Location`).
- **Data Sanitization:** Gracefully handles missing values and edge cases with fallback defaults.
- **Author Search:** Simple case-insensitive search capability.
- **Decade Grouping:** Automatically categorizes catalog items by publication decade.
- **Data Export:** Supports exporting parsed catalog entries into **JSON** or **CSV** formats.

---

## Project Structure

```text
shelfsync/
├── package.json
├── index.js
├── src/
│   └── catalogParser.js
├── data/
│   └── rawCatalog.js
└── README.md
