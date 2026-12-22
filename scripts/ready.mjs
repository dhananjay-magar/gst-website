// Lists what is still a placeholder. Run before publishing: npm run ready
import { existsSync } from "node:fs";
import { missingDetails } from "../src/config/site.ts";

const photos = ["portrait", "office"].filter((name) =>
  existsSync(new URL(`../src/assets/photos/${name}.svg`, import.meta.url)),
);

if (photos.length) console.log(`Placeholder pictures still in use: ${photos.join(", ")}`);

if (missingDetails.length) {
  console.error(`Not ready to publish. Fill these in src/config/site.ts: ${missingDetails.join(", ")}`);
  process.exit(1);
}
console.log("All details are filled in. Ready to publish.");
