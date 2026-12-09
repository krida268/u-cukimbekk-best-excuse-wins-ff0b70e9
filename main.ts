import { mkdirSync as alibiMkdir, writeFileSync as alibiWrite } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "My 5-minute fix broke 3 deploys at 4:59, so the rollback shipped my excuse at 5:00, not the code.";
alibiMkdir(out, { recursive: true });
alibiWrite(`${out}/entry.txt`, line + "\n", "utf8");
