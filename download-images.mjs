import { writeFile, mkdir } from "node:fs/promises";
const base = "https://www.figma.com/api/mcp/asset/b821f839-7845-4baa-9c44-de65d3686bf6/";
const ids = "abc31a53dfa3f891 3ee441239e88014b d6d976429660eef5 9823f75fe78cc727 2e83847dcd242061 3fbd5ecaec9982c9 5b6eafae8c32b4aa b814fe36f3d9fb97 8921cee03ee21703 e326637c36336361 ad71e8c38409c39d 1ebf36aef9545c6e eb0d1ff8de733e95 5aa0cad605b8961d 16f4610c8104b8bc".split(" ");
await mkdir("public/images", { recursive: true });
for (const id of ids) {
  const r = await fetch(base + id + ".png");
  if (!r.ok) { console.log("Failed", id, r.status); continue; }
  await writeFile(`public/images/${id}.png`, Buffer.from(await r.arrayBuffer()));
  console.log("Saved", id);
}
