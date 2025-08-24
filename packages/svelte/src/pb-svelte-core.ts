import { PBSvelteASTSerializer } from "./pb-svelte-ast-serializer.js";
import { SvelteASTBuilder } from "./svelte-ast-builder.js";
import { SvelteASTTransformer } from "./svelte-ast-transformer.js";

export function PBSvelteCore() {
  const serializer = new PBSvelteASTSerializer();
  const builder = new SvelteASTBuilder();
  const transformer = new SvelteASTTransformer();

  const caches = {};

  return {
    cache: {
      getCache: () => caches,
      cleanCache: () => {
        for (const key in caches) {
          delete caches[key];
        }
      },
    },
    serializer: {
      print: (...args: Parameters<typeof serializer.print>) =>
        serializer.print(...args),
      serial: (source: string, fileName = "") =>
        serializer.serializer(source, builder, fileName),
      deserial: (...args: Parameters<typeof serializer.deserializer>) =>
        serializer.deserializer(...args),
    },
    builder: {
      build: (...args: Parameters<typeof builder.build>) =>
        builder.build(...args),
    },
    transformer: {
      addNode: (...args: Parameters<typeof transformer.addNode>) =>
        transformer.addNode(),
      removeNode: (...args: Parameters<typeof transformer.removeNode>) =>
        transformer.removeNode(),
      html: {
        modifyText: () => {},
        modifyAttributes: () => {},
        addChildren: () => {},
      },
    },
  };
}
