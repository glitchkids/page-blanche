import { SvelteASTBuilder } from "../../src/svelte-ast-builder";

const astBuilder = new SvelteASTBuilder();

console.log(astBuilder.build("Text", "Text"));
console.log(astBuilder.build("Michel"));
