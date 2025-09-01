import type { AST } from 'svelte/compiler';
import { PageBlancheSvelteSerializer } from './pb-svelte-serializer';
import { PageBlancheSvelteGenerator } from './pb-svelte-generator';
import { PageBlancheSvelteModifier } from './pb-svelte-modifier';

export function PBSvelteCore() {
  const serializer = new PageBlancheSvelteSerializer();
  const generator = new PageBlancheSvelteGenerator();
  const modifier = new PageBlancheSvelteModifier();

  const self = {
    serializer: {
      print: (...args: Parameters<typeof serializer.print>) =>
        serializer.print(...args),
      serial: (source: string, fileName = '') =>
        serializer.serializer(source, generator, fileName),
      deserial: (...args: Parameters<typeof serializer.deserializer>) =>
        serializer.deserializer(...args),
    },
    generator: {
      createElement(tag: string, attributes = [], childContent = []) {
        const node = generator.gen(
          'RegularElement',
          tag,
          attributes,
          childContent,
        );
        return node;
      },
    },
    modifier: {
      addNode: (...args: Parameters<typeof modifier.addNode>) =>
        modifier.addNode(...args),
      removeNode: (...args: Parameters<typeof modifier.removeNode>) =>
        modifier.removeNode(...args),
      setInnerText: (rootNode: any, nodeId: string, innerText: string) => {},
      setAttribut(rootNode: any, nodeId: string, attributKey: string) {},
      updateAttribut(rootNode: any, nodeId: string, data: [string, any]) {},
      removeAttribut(rootNode: any, nodeId: string, attributKey: string) {},
    },
  };
  return self;
}

export type IFramework = ReturnType<typeof PBSvelteCore>;
