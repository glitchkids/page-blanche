import {
  add_node,
  node_generator,
  print_ast,
  remove_identifier,
} from "@glitch-kids/page-blanche-utility-core";
import { writeFileSync } from "node:fs";

interface EventAddNodeArgs {
  parent_id: string;
  file_id: string;
}

export async function event_receive_add_node(
  { file_id, parent_id }: EventAddNodeArgs,
  cache: Record<string, any>
) {
  console.log("event_receive_add_node", parent_id, file_id);

  const fragment = add_node(
    cache[file_id].ast.fragment,
    parent_id,
    node_generator.RegularElement("p", [node_generator.Text("test")])
  );
  const ast_transformed = {
    ...cache[file_id].ast,
    fragment: remove_identifier(fragment),
  };
  const file_data = await print_ast(ast_transformed);
  writeFileSync(file_id, file_data, { encoding: "utf-8" });
}
