// The midnight fridge run, staged as a tiny courtroom drama:
// the light interrogates, the leftovers testify, the cake defects.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class FridgeConfession {
  private scenes: string[] = [];

  stage(scene: string): this {
    this.scenes.push(scene);
    return this;
  }

  perform(): string {
    return this.scenes.join("; ") + ".";
  }
}

const confession = new FridgeConfession()
  .stage("Opening the fridge at midnight is just checking whether the leftovers have forgiven me yet")
  .stage("the light says no")
  // The verdict lands in three beats; the last one always wins.
  .stage("the cake, already halfway out, whispers take me with you");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), confession.perform() + "\n", "utf8");
