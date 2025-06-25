import { join } from "node:path";
import { get_file_and_parse } from "../../utils";
import { add_identifier, remove_identifier, walk } from "../../../src";
import { expect, it } from "vitest";

it("should identify root fragment", () => {
  const file_name = "test-file.svelte";
  const ast = get_file_and_parse(join(__dirname, "../../utils/" + file_name));

  const fragment_with_identifier = add_identifier(ast.fragment, file_name);
  const fragment_without_identifier = remove_identifier(
    fragment_with_identifier
  );

  let has_wrapper = true;
  const ast_transformed = walk(
    fragment_without_identifier,
    {},
    {
      Fragment(node, { path, next }) {
        if (path.length !== 0) next();

        const wrapper_node = node.nodes.find((node) => {
          if (node.type !== "RegularElement") return false;

          const node_identifier = node.attributes.find(
            ({ name }) => name === "data-page-blanche-file-id"
          );
          const node_file_id = node.attributes.find(
            ({ name }) => name === "data-page-blanche-identifier"
          );
          const node_wrapper = node.attributes.find(
            ({ name }) => name === "data-page-blanche-wrapper"
          );

          return node_identifier && node_file_id && node_wrapper;
        });

        has_wrapper = wrapper_node;

        next();
      },
    }
  );

  expect(has_wrapper).toBeFalsy();
});
