import { parse } from "../../src";
import { readFileSync } from "node:fs";

export function get_file_and_parse(file_location: string) {
  const file_content = readFileSync(file_location, {
    encoding: "utf-8",
  });

  return parse(file_content, {
    modern: true,
  });
}
