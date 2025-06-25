export const node_generator = {
  Fragment(nodes: any[]) {
    return {
      identifier: crypto.randomUUID(),
      type: "Fragment",
      nodes,
    };
  },
  RegularElement(name: string, fragment_nodes = []) {
    return {
      identifier: crypto.randomUUID(),
      type: "RegularElement",
      name,
      fragment: {
        type: "Fragment",
        nodes: fragment_nodes,
      },
      attributes: [] as any[],
    };
  },
  Attribute(name: string, value: any[] | boolean) {
    return {
      identifier: crypto.randomUUID(),
      type: "Attribute",
      name,
      value,
    };
  },
  Text(data: string) {
    return {
      identifier: crypto.randomUUID(),
      type: "Text",
      data,
      raw: data,
    };
  },
  BindDirective() {
    return {
      identifier: crypto.randomUUID(),
      type: "Binding",
    };
  },
  Identifier() {
    return {
      identifier: crypto.randomUUID(),
      type: "Binding",
    };
  },
};
