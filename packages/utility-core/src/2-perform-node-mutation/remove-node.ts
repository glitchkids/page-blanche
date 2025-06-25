import { walk } from "zimmerframe";

export function remove_node(node: any, identifier: string) {
  return walk(
    node,
    {},
    {
      _(node, { next }) {
        if (node.type === "Fragment") {
          const index = node.nodes.findIndex(
            (node) => node.identifier === identifier
          );
          if (index !== -1) {
          }
        }

        next();
      },
      Fragment(fragment_node, { next }) {
        const node_to_remove = fragment_node.nodes.find(
          (node) => node.identifier === identifier
        );
        if (!node_to_remove) return next();

        return {
          ...fragment_node,
          nodes: fragment_node.nodes.filter((node) => node !== node_to_remove),
        };
      },
    }
  );
}
