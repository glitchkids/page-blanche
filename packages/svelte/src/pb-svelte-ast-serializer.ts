import { walk } from "zimmerframe";
import { parse, type AST } from "svelte/compiler";
import { SvelteASTBuilder } from "./svelte-ast-builder";
import { print } from "svelte-ast-print";
import prettier from "prettier";

export class PBSvelteASTSerializer {
  serializer(
    source: string,
    ASTBuilder: SvelteASTBuilder,
    fileName: string = ""
  ) {
    const ast = parse(source, { modern: true });
    const fileIdNode = ASTBuilder.build(
      "Attribute",
      "data-page-blanche-file-id",
      [ASTBuilder.build("Text", fileName)]
    );

    const fragment = walk(
      ast.fragment,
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
              ASTBuilder.build("Attribute", "data-page-blanche-identifier", [
                ASTBuilder.build("Text", state?.identifier),
              ]),
              fileIdNode,
            ],
          });
        },
        Fragment(node, { path, next, visit }) {
          if (path.length !== 0) return next();
          if (node?.identifier) return next();

          const wrapper = ASTBuilder.build(
            "RegularElement",
            "div",
            node.nodes,
            [
              ASTBuilder.build("Attribute", "data-page-blanche-wrapper", [
                ASTBuilder.build("Text", "true"),
              ]),
              fileIdNode,
            ]
          );

          wrapper.attributes.push(
            ASTBuilder.build("Attribute", "data-page-blanche-identifier", [
              ASTBuilder.build("Text", wrapper.identifier),
            ])
          );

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

    return {
      ...ast,
      fragment,
    };
  }

  async deserializer(ast: AST.Root) {
    const fragment = walk(
      ast.fragment,
      {},
      {
        Fragment(node, { visit, path, next }) {
          if (path.length !== 0) return next();

          const wrapper_node = node.nodes[0];

          return visit({
            ...node,
            nodes: wrapper_node.fragment.nodes,
          });
        },
        RegularElement(node, { visit, next }) {
          if (
            !node.attributes.find((attr) =>
              attr.name.includes("data-page-blanche")
            )
          )
            return next();

          return visit({
            ...node,
            attributes: node.attributes.filter(
              (attr) => !attr.name.includes("data-page-blanche")
            ),
          });
        },
      }
    );

    return await this.print({
      ...ast,
      fragment,
    });
  }

  async print(ast: AST.Root) {
    const source = print(ast);
    return await prettier.format(source, {
      plugins: ["prettier-plugin-svelte"],
      parser: "svelte",
    });
  }
}
