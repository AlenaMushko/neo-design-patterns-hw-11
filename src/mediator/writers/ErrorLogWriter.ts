import { SystemErrorRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class ErrorLogWriter {
  private lines: string[] = [];
  write(record: SystemErrorRecord) {
    const line = JSON.stringify({
      timestamp: record.timestamp,
      level: record.level,
      message: record.message,
    });
    this.lines.push(line);
  }
  async finalize() {
    await fs.writeFile("src/output/errors.jsonl", this.lines.join("\n"));
  }
}
