import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const text = `Inspired-by Black Opium: 30g beginner perfume (15%)

Buy from a perfumery supplier; follow its IFRA use limits. Use a 0.1g kitchen scale and clean droppers.
Concentrate 4.5g: vanilla absolute 1.2g, coffee CO2 extract 0.9g, jasmine absolute 0.7g, orange blossom absolute 0.6g, patchouli oil 0.4g, cedarwood oil 0.3g, pear accord 0.3g, pink pepper oil 0.1g.
Carrier: perfumer's alcohol (96% cosmetic ethanol) 25.5g. Total 30.0g.

Weigh base to heart to top into a clean dark glass bottle: vanilla, patchouli, cedarwood, coffee, jasmine, orange blossom, pear, pink pepper. Swirl until blended, rest the concentrate 48 hours. Add alcohol, cap and shake. Macerate 14 days in a cool dark place, shaking daily; then cure 7 more days before wearing. Filter through a coffee filter if cloudy.

Safety: patch-test one drop inside the elbow; wait 24 hours and stop if itching or redness appears. Flammable: keep from flames. Avoid eyes, broken skin, and light clothing.`;

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text);
chmodSync("/output/entry.txt", 0o644);
