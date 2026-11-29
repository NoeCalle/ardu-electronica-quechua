// Exporta los datos de la placa (src/app/aprende/lib/board.ts) a JSON para los scripts de Blender.
// Uso: node tools/blender/export-board.mjs salida.json
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("../../src/app/aprende/lib/board.ts", import.meta.url));
const { BOARD, parts, decorations, screwHoles, traces } = await import(source);
writeFileSync(process.argv[2], JSON.stringify({ BOARD, parts, decorations, screwHoles, traces }));
