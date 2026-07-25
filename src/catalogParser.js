/**
 * Parses a single raw card string separated by '|' into a structured object.
 *
 * @param {string} rawString - The raw string entry (Title | Author | Year | Location)
 * @returns {Object} Structured book object with title, author, year, and location.
 */
export function parseCard(rawString) {
    // Split string into component parts and trim leading/trailing whitespace
    const parts = rawString.split("|");
    const trimmedParts = parts.map((part) => part.trim());

    const [title, author, year, location] = trimmedParts;

    return {
        title: title || "Unknown",
        author: author || "Unknown",
        year: year ? parseInt(year, 10) : "Unknown",
        location: location || "Unknown",
    };
}

/**
 * Parses an array of raw catalog card strings.
 *
 * @param {string[]} rawCards - Array of pipe-delimited raw catalog strings.
 * @returns {Object[]} Array of parsed book objects.
 */
export function parseCatalog(rawCards) {
    return rawCards.map(parseCard);
}

/**
 * Filters the catalog by matching author name (case-insensitive search).
 *
 * @param {Object[]} catalog - The parsed catalog array.
 * @param {string} author - The author query term.
 * @returns {Object[]} Array of matching book objects.
 */
export function findByAuthor(catalog, author) {
    const searchTerm = author.toLowerCase();
    return catalog.filter((book) =>
        book.author.toLowerCase().includes(searchTerm)
    );
}

/**
 * Groups books in the catalog by decade based on publication year.
 *
 * @param {Object[]} catalog - The parsed catalog array.
 * @returns {Object} Object grouped by decade keys (e.g., "1980s", "Unknown").
 */
export function groupByDecade(catalog) {
    const grouped = {};

    for (const book of catalog) {
        if (book.year === "Unknown") {
            if (!grouped["Unknown"]) {
                grouped["Unknown"] = [];
            }
            grouped["Unknown"].push(book);
            continue;
        }

        // Calculate decade key (e.g., 1984 -> 1980s)
        const decade = Math.floor(book.year / 10) * 10;
        const decadeKey = `${decade}s`;

        if (!grouped[decadeKey]) {
            grouped[decadeKey] = [];
        }
        grouped[decadeKey].push(book);
    }

    return grouped;
}

/**
 * Formats a book object into a human-readable display string.
 *
 * @param {Object} entry - A parsed book object.
 * @returns {string} Formatted card string.
 */
export function renderEntry(entry) {
    const title = entry.title || "Unknown";
    const author = entry.author || "Unknown";
    const year = entry.year || "Unknown";
    const location = entry.location || "Unknown";

    return `${"-".repeat(25)}
Title: ${title}
Author: ${author}
Year: ${year}
Location: ${location}
${"-".repeat(25)}`;
}

/**
 * Validates if an entry has complete, known data across all fields.
 *
 * @param {Object} entry - Book object to validate.
 * @returns {boolean} True if all fields are valid and non-"Unknown".
 */
export function validateEntry(entry) {
    const requiredFields = ["title", "author", "year", "location"];

    for (const field of requiredFields) {
        if (
            !(field in entry) ||
            !entry[field] ||
            entry[field] === "Unknown"
        ) {
            return false;
        }
    }

    return true;
}

/**
 * Exports the catalog to a formatted JSON string.
 *
 * @param {Object[]} catalog - The parsed catalog array.
 * @returns {string} Pretty-printed JSON string.
 */
export function exportToJSON(catalog) {
    return JSON.stringify(catalog, null, 2);
}

/**
 * Exports the catalog into a CSV format string.
 *
 * @param {Object[]} catalog - The parsed catalog array.
 * @returns {string} CSV formatted text.
 */
export function exportToCSV(catalog) {
    const header = "Title,Author,Year,Location";
    const rows = catalog.map(
        (entry) => `"${entry.title}","${entry.author}",${entry.year},"${entry.location}"`
    );

    return [header, ...rows].join("\n");
}