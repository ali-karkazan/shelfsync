import { rawCatalogCards } from "./data/rawCatalog.js";
import {
    parseCatalog,
    renderEntry,
    exportToCSV,
    findByAuthor,
    groupByDecade,
} from "./src/catalogParser.js";

// 1. Parse raw entries into structured catalog objects
const catalog = parseCatalog(rawCatalogCards);

// 2. Render a single formatted entry
console.log("--- Sample Rendered Card ---");
console.log(renderEntry(catalog[0]));

// 3. Search catalog by author
console.log("\n--- Search Results (Stephen King) ---");
const kingBooks = findByAuthor(catalog, "King");
console.log(`Found ${kingBooks.length} books by Stephen King.`);

// 4. Group catalog entries by decade
console.log("\n--- Catalog Grouped By Decade ---");
const byDecade = groupByDecade(catalog);
console.log("Decades present:", Object.keys(byDecade).join(", "));

// 5. Export to CSV output
console.log("\n--- Exporting Catalog to CSV ---");
console.log(exportToCSV(catalog));