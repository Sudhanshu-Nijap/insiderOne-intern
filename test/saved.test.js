import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { loadSaved, saveJob, removeSaved } from "../lib/saved.js";

async function makeTempFile() {
    const dir = await mkdtemp(join(tmpdir(), "saved-test-"));
    const url = pathToFileURL(join(dir, "saved.json"));
    const cleanup = () => rm(dir, { recursive: true, force: true });
    return { url, cleanup };
}

test("loadSaved returns empty array when file is missing", async () => {
    const { url, cleanup } = await makeTempFile();
    assert.deepEqual(await loadSaved(url), []);
    await cleanup();
});

test("saveJob adds an id and prevents duplicates", async () => {
    const { url, cleanup } = await makeTempFile();
    await saveJob("j1", url);
    await saveJob("j2", url);
    await saveJob("j1", url); // duplicate save
    assert.deepEqual(await loadSaved(url), ["j1", "j2"]);
    await cleanup();
});

test("removeSaved removes a job id", async () => {
    const { url, cleanup } = await makeTempFile();
    await saveJob("j1", url);
    await saveJob("j2", url);
    await removeSaved("j1", url);
    assert.deepEqual(await loadSaved(url), ["j2"]);
    await cleanup();
});
