// The one reply that ends any group-chat argument: a mock-official ruling
// that lets everyone save face, then adjourns court for snacks.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Official ruling: everyone is right, nobody is sorry, and snacks are now mandatory. Court adjourned until dessert.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
