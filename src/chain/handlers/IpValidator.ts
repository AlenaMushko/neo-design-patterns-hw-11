import { AbstractHandler } from "../AbstractHandler";

const ipv4Regex =
  /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;

export class IpValidator extends AbstractHandler {
  protected process(record: any): any {
    if (!record.ip) {
      throw new Error("Missing required field 'ip'");
    }

    if (!ipv4Regex.test(record.ip)) {
      throw new Error("Invalid IP address format");
    }

    return record;
  }
}
