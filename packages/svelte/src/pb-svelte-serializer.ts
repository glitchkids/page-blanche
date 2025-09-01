import { walk } from 'zimmerframe';
import { parse, type AST } from 'svelte/compiler';
import { PageBlancheSvelteGenerator } from './pb-svelte-generator';
import { print } from 'svelte-ast-print';
import prettier from 'prettier';

export class PageBlancheSvelteSerializer {
  serializer(
    source: string,
    ASTBuilder: PageBlancheSvelteGenerator,
    fileName: string = '',
  ) {
    const ast = parse(source, { modern: true });
    const fileIdNode = ASTBuilder.gen(
      'Attribute',
      'data-page-blanche-file-id',
      [ASTBuilder.gen('Text', fileName)],
    );

    const fragment = walk(
      ast.fragment,
      { identifier: '' },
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
              ASTBuilder.gen('Attribute', 'data-page-blanche-identifier', [
                ASTBuilder.gen('Text', state?.identifier),
              ]),
              fileIdNode,
            ],
          });
        },
        Fragment(node, { path, next, visit }) {
          if (path.length !== 0) return next();
          if (node?.identifier) return next();

          const wrapper = ASTBuilder.gen('RegularElement', 'div', node.nodes, [
            ASTBuilder.gen('Attribute', 'data-page-blanche-wrapper', [
              ASTBuilder.gen('Text', 'true'),
            ]),
            fileIdNode,
          ]);

          wrapper.attributes.push(
            ASTBuilder.gen('Attribute', 'data-page-blanche-identifier', [
              ASTBuilder.gen('Text', wrapper.identifier),
            ]),
          );

          return visit({
            type: 'Fragment',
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
      },
    );

    return {
      ...ast,
      fragment,
    };
  }

  deserializer(ast: AST.Root) {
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
              attr.name.includes('data-page-blanche'),
            )
          )
            return next();

          return visit({
            ...node,
            attributes: node.attributes.filter(
              (attr) => !attr.name.includes('data-page-blanche'),
            ),
          });
        },
      },
    );

    return this.print({
      ...ast,
      fragment,
    });
  }

  print(ast: AST.Root) {
    const source = print(ast);
    return prettier.format(source, {
      plugins: ['prettier-plugin-svelte'],
      parser: 'svelte',
    });
  }
}
