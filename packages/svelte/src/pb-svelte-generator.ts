import type { AST } from 'svelte/compiler';

const nodeGenerator = {
  Fragment: (nodes: any[]) => {
    return {
      identifier: crypto.randomUUID(),
      type: 'Fragment',
      nodes,
    };
  },
  RegularElement: (
    name: string,
    attributes: AST.Attribute[] = [],
    fragment_nodes: (
      | AST.Text
      | AST.Tag
      | AST.ElementLike
      | AST.Block
      | AST.Comment
    )[] = [],
  ) => {
    return {
      identifier: crypto.randomUUID(),
      type: 'RegularElement',
      name,
      fragment: {
        type: 'Fragment',
        nodes: fragment_nodes,
      },
      attributes,
    };
  },
  Attribute: (name: string, value: AST.Attribute['value']) => {
    return {
      identifier: crypto.randomUUID() as string,
      type: 'Attribute',
      name,
      value,
      start: 0,
      end: 0,
    } as AST.Attribute;
  },
  Text: (data: string): AST.Text => {
    return {
      identifier: crypto.randomUUID() as string,
      type: 'Text',
      data,
      raw: data,
      start: 0,
      end: 0,
    } as AST.Text;
  },
  BindDirective: () => {
    return {
      identifier: crypto.randomUUID(),
      type: 'Binding',
    };
  },
  Identifier: () => {
    return {
      identifier: crypto.randomUUID(),
      type: 'Binding',
    };
  },
};

class NodeNotFound extends Error {
  constructor() {
    super('Node to generate not found');
  }
}

export class PageBlancheSvelteGenerator {
  gen<T extends keyof typeof nodeGenerator>(
    node: T,
    ...args: Parameters<(typeof nodeGenerator)[T]>
  ) {
    if (!(node in nodeGenerator)) throw new NodeNotFound();
    // @ts-ignore
    return nodeGenerator[node](...args);
  }
}
