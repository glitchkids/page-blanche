import { PBSvelteASTSerializer, SvelteASTBuilder } from "../../src";
import { readFileSync } from "node:fs";

const source = readFileSync(import.meta.dirname + "\\index.svelte", {
  encoding: "utf-8",
});

const serializer = new PBSvelteASTSerializer();
const builder = new SvelteASTBuilder();

const serial = serializer.serializer(source, builder);
console.log(await serializer.print(serial));
const deserial = await serializer.deserializer(serial);
console.log(deserial);
