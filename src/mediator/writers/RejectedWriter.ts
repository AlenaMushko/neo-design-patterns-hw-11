import { DataRecord } from "../../models/DataRecord";
import * as fs from "fs/promises";

export class RejectedWriter {
  private lines: string[] = [];
  write(record: DataRecord, error: string) {
    const line = JSON.stringify({
      timestamp: record.timestamp,
      type: record.type,
      data: record,
      error: error,
    });
    this.lines.push(line);
  }
  async finalize() {
    await fs.writeFile("src/output/rejected.jsonl", this.lines.join("\n"));
  }
}
