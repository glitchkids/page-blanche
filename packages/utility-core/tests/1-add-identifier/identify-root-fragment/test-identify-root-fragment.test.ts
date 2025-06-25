import { join } from "node:path";
import { get_file_and_parse } from "../../utils";
import { add_identifier, walk, print_ast } from "../../../src";
import { expect, it } from "vitest";

it("should identify root fragment", () => {
  const file_name = "test-file.svelte";
  const ast = get_file_and_parse(join(__dirname, "../../utils/" + file_name));

  const fragment_with_identifier = add_identifier(ast.fragment, file_name);

  let has_identifier = false;
  walk(
    fragment_with_identifier,
    {},
    {
      RegularElement(node, { path, next }) {
        if (path.length === 1) {
          const node_identifier = node.attributes.find(
            ({ name }) => name === "data-page-blanche-file-id"
          );
          const node_file_id = node.attributes.find(
            ({ name }) => name === "data-page-blanche-identifier"
          );
          const node_wrapper = node.attributes.find(
            ({ name }) => name === "data-page-blanche-wrapper"
          );

          has_identifier = node_identifier && node_file_id && node_wrapper;
        }

        return next();
      },
    }
  );

  expect(has_identifier).toBeTruthy();
});
