import { walk } from "zimmerframe";

export function remove_identifier(node: any) {
  return walk(
    node,
    {},
    {
      Fragment(fragment_node, { visit, path, next }) {
        if (path.length !== 0) return next();

        const wrapper_node = fragment_node.nodes[0];

        return visit({
          ...fragment_node,
          nodes: wrapper_node.fragment.nodes,
        });
      },
      RegularElement(regular_element_node, { visit, next }) {
        if (
          !regular_element_node.attributes.find((attr) =>
            attr.name.includes("data-page-blanche")
          )
        )
          return next();

        return visit({
          ...regular_element_node,
          attributes: regular_element_node.attributes.filter(
            (attr) => !attr.name.includes("data-page-blanche")
          ),
        });
      },
    }
  );
}
