import { mkdirSync, writeFileSync } from "node:fs";
const excuseOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const lobbyGuestLine = "I got here 40 minutes early, waited in the lobby like a guest, and by the time I remembered I work here it was 5:07.";
mkdirSync(excuseOutDir, { recursive: true });
writeFileSync(`${excuseOutDir}/entry.txt`, lobbyGuestLine);
