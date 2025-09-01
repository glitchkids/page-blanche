import { type IFramework, PBSvelteCore } from '@page-blanche/svelte';

export type IPageBlancheCoreDeps = {
  framework: {
    serializer: {
      serial: (source: string, fileName: string) => any;
      deserial: (astRoot: any) => string;
    };
    generator: {
      createElement: (
        tag: string,
        attributes: [string, any][],
        childContent: any[],
      ) => any;
    };
    modifier: {
      addNode: (
        rootNode: any,
        parentId: string,
        childNode: any,
        position?: number,
      ) => any;
      removeNode: (node: any, nodeId: string) => any;
      setInnerText: (rootNode: any, nodeId: string, innerText: string) => any;
      setAttribut: (rootNode: any, nodeId: string, attributKey: string) => any;
      updateAttribut: (
        rootNode: any,
        nodeId: string,
        data: [string, any],
      ) => any;
      removeAttribut: (
        rootNode: any,
        nodeId: string,
        attributKey: string,
      ) => any;
    };
  };
};

export function createCore({ framework }: IPageBlancheCoreDeps) {
  const cache: { [key: string]: { code: string; ast: any } } = {};
  const self = {
    serializer: {
      serial: (
        ...args: Parameters<
          IPageBlancheCoreDeps['framework']['serializer']['serial']
        >
      ) => framework.serializer.serial(...args),
      deserial: (
        ...args: Parameters<
          IPageBlancheCoreDeps['framework']['serializer']['deserial']
        >
      ) => framework.serializer.deserial(...args),
    },
    generator: {
      createElement: (
        ...args: Parameters<
          IPageBlancheCoreDeps['framework']['generator']['createElement']
        >
      ) => framework.generator.createElement(...args),
    },
    modifier: {
      addChildren: (
        ...args: Parameters<
          IPageBlancheCoreDeps['framework']['modifier']['addNode']
        >
      ) => framework.modifier.addNode(...args),
      removeChildren: (
        ...args: Parameters<
          IPageBlancheCoreDeps['framework']['modifier']['removeNode']
        >
      ) => framework.modifier.removeNode(...args),
      setInnerText: () => {},
      setAttribut: (
        ...args: Parameters<
          IPageBlancheCoreDeps['framework']['modifier']['setAttribut']
        >
      ) => framework.modifier.setAttribut(...args),
      updateAttribut: (
        ...args: Parameters<
          IPageBlancheCoreDeps['framework']['modifier']['updateAttribut']
        >
      ) => framework.modifier.updateAttribut(...args),
      removeAttribut: (
        ...args: Parameters<
          IPageBlancheCoreDeps['framework']['modifier']['removeAttribut']
        >
      ) => framework.modifier.removeAttribut(...args),
    },
  };
  return self;
}
