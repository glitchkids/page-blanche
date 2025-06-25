import { walk } from "zimmerframe";
import { node_generator } from "../utils";

export function add_identifier(root_node: any, file_id: string) {
  return walk(
    root_node,
    { identifier: "" },
    {
      _(_, { next }) {
        next({ identifier: crypto.randomUUID() });
      },
      RegularElement(node, { state, visit, next }) {
        if (node.identifier) return next();

        return visit({
          identifier: state?.identifier,
          ...node,
          fragment: {
            identifier: state?.identifier,
            ...node.fragment,
          },
          attributes: [
            ...node.attributes,
            node_generator.Attribute("data-page-blanche-identifier", [
              node_generator.Text(state?.identifier),
            ]),
            node_generator.Attribute("data-page-blanche-file-id", [
              node_generator.Text(file_id),
            ]),
          ],
        });
      },
      Fragment(node, { path, next, visit }) {
        if (path.length !== 0) return next();
        if (node.identifier) return next();

        const wrapper = node_generator.RegularElement("div", node.nodes);
        wrapper.attributes = [
          node_generator.Attribute("data-page-blanche-identifier", [
            node_generator.Text(wrapper.identifier),
          ]),
          node_generator.Attribute("data-page-blanche-wrapper", [
            node_generator.Text("true"),
          ]),
          node_generator.Attribute("data-page-blanche-file-id", [
            node_generator.Text(file_id),
          ]),
        ];

        return visit({
          type: "Fragment",
          nodes: [
            {
              ...wrapper,
              fragment: {
                identifier: wrapper.identifier,
                ...wrapper.fragment,
              },
            },
          ],
        });
      },
    }
  );
}
