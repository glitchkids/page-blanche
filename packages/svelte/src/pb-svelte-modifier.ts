import { walk } from 'zimmerframe';

export class PageBlancheSvelteModifier {
  addNode(node: any, parentId: string, childNode: any, position = -1) {
    return walk(
      node,
      {},
      {
        Fragment(node, { next }) {
          if (node.identifier !== parentId) return next();

          node.nodes.splice(position, 0, childNode);
          return {
            ...node,
          };
        },
      },
    );
  }
  modifyNode() {}
  removeNode(node: any, identifier: string) {
    return walk(
      node,
      {},
      {
        _(node, { next }) {
          if (node.type === 'Fragment') {
            const index = node.nodes.findIndex(
              (node) => node.identifier === identifier,
            );
            if (index !== -1) {
            }
          }

          next();
        },
        Fragment(fragment_node, { next }) {
          const node_to_remove = fragment_node.nodes.find(
            (node) => node.identifier === identifier,
          );
          if (!node_to_remove) return next();

          return {
            ...fragment_node,
            nodes: fragment_node.nodes.filter(
              (node) => node !== node_to_remove,
            ),
          };
        },
      },
    );
  }
}
