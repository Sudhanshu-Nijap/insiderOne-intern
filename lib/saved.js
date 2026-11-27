// Reading and writing saved job ids.
import { readFile, writeFile } from "node:fs/promises";

const DEFAULT_PATH = new URL("../saved-jobs.json", import.meta.url);

export async function loadSaved(path = DEFAULT_PATH) {
    try {
        const raw = await readFile(path, "utf8");
        return JSON.parse(raw);
    } catch (err) {
        if (err.code === "ENOENT") return [];
        throw err;
    }
}

export async function saveJob(id, path = DEFAULT_PATH) {
    const ids = await loadSaved(path);
    if (!ids.includes(id)) {
        ids.push(id);
        await writeFile(path, JSON.stringify(ids, null, 2));
    }
    return ids;
}

export async function removeSaved(id, path = DEFAULT_PATH) {
    const ids = await loadSaved(path);
    const updated = ids.filter((savedId) => savedId !== id);
    await writeFile(path, JSON.stringify(updated, null, 2));
    return updated;
}
