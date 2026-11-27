import { test } from "node:test";
import assert from "node:assert/strict";
import { rm } from "node:fs/promises";
import { createApp } from "../server.js";

test("API: save, list, and remove saved jobs", async () => {
    const app = createApp();
    await new Promise((resolve) => app.listen(0, resolve));
    const port = app.address().port;
    const baseUrl = `http://localhost:${port}`;

    try {
        // 1. Unknown job id returns 404
        const notFound = await fetch(`${baseUrl}/api/saved`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ jobId: "bad-id" }),
        });
        assert.equal(notFound.status, 404);

        // 2. Save valid job
        const saveRes = await fetch(`${baseUrl}/api/saved`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ jobId: "j1" }),
        });
        assert.equal(saveRes.status, 201);

        // 3. Save duplicate job (should not create duplicate)
        await fetch(`${baseUrl}/api/saved`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ jobId: "j1" }),
        });

        // 4. GET /api/saved returns the saved job
        const listRes = await fetch(`${baseUrl}/api/saved`);
        const saved = await listRes.json();
        assert.ok(saved.some((j) => j.id === "j1"));
        const countJ1 = saved.filter((j) => j.id === "j1").length;
        assert.equal(countJ1, 1);

        // 5. DELETE /api/saved/:jobId removes it
        const delRes = await fetch(`${baseUrl}/api/saved/j1`, { method: "DELETE" });
        assert.equal(delRes.status, 200);

        const afterDel = await (await fetch(`${baseUrl}/api/saved`)).json();
        assert.equal(afterDel.some((j) => j.id === "j1"), false);
    } finally {
        await new Promise((resolve) => app.close(resolve));
        await rm(new URL("../saved-jobs.json", import.meta.url), { force: true });
    }
});
