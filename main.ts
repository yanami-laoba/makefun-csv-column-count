import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
lines.pop();
const counts = lines.map((line) => {
  let fields = 1;
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') i++;
      else quoted = !quoted;
    } else if (ch === "," && !quoted) fields++;
  }
  return String(fields);
});
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), counts.join("\n") + "\n");
