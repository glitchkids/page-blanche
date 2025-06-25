import {
  print_ast,
  remove_identifier,
  remove_node,
} from "@glitch-kids/page-blanche-utility-core";
import { writeFileSync } from "node:fs";

interface EventReceiverDeleteNodeArgs {
  node_id: string;
  file_id: any;
}

export async function event_receive_delete_node(
  { node_id, file_id }: EventReceiverDeleteNodeArgs,
  cache: Record<string, any>
) {
  console.log("page_blanche:delete_node", node_id, file_id);

  const fragment = remove_node(cache[file_id].ast.fragment, node_id);
  const ast_transformed = {
    ...cache[file_id].ast,
    fragment: remove_identifier(fragment),
  };

  const file_data = await print_ast(ast_transformed);

  writeFileSync(file_id, file_data, { encoding: "utf-8" });
}
