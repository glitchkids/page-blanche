import { walk } from "zimmerframe";

export function add_node(
  node: any,
  parent_id: string,
  child: any,
  position = -1
) {
  return walk(
    node,
    {},
    {
      Fragment(node, { next }) {
        if (node.identifier !== parent_id) return next();

        node.nodes.splice(position, 0, child);
        return {
          ...node,
        };
      },
    }
  );
}
