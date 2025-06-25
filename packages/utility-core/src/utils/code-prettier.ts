import { print } from "svelte-ast-print";
import prettier from "prettier";

export async function print_ast(ast: any) {
  const code = print(ast);
  return prettier.format(code, {
    plugins: ["prettier-plugin-svelte"],
    parser: "svelte",
  });
}
