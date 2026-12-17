import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `After supper, garlic fades and warm timber stays: my original inspired-by Mahogany Teakwood kitchen candle, from public notes only.
Batch 216.0g: 200.0g soy-coconut wax (92.6%) + 16.0g fragrance (8.0% of wax): rich mahogany 6.4g (40%), black teakwood 4.8g (30%), dark oak 3.2g (20%), frosted lavender 1.6g (10%, restraint so woods lead).
Vessel 78mm diameter, 82mm fill height; CD-16 cotton wick 0.6g, tab centred, held straight.
1 Warm vessel to 40C. 2 Melt wax to 82C, off heat. 3 At 68C stir fragrance 2min, scrape sides. 4 At 61C pour slowly, tap out bubbles. 5 Cool undisturbed 24h at 21C, lid, cure 12 days.
Burn-test log: melt pool 38mm at 1h, 64mm at 2h, full 78mm at 4h; flame 18mm, cold throw 1.2m, hot throw 3m, no soot.
Fix: sinkhole, heat-gun top 65C 20s; wet spots, warm vessel; tunneling, burn to full pool; weak throw, cure 3 more days; soot, trim wick to 5mm.
Safety: trim wick to 5mm, burn max 4h, keep 10cm from curtains, never unattended, stop at 10mm wax left.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
