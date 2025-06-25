# Page Blanche

Page Blanche is a **Visual App Builder** for the SvelteKit ecosystem, aiming to be the "Webflow" for Svelte developers. It enables rapid prototyping and UI development by manipulating Svelte files' Abstract Syntax Tree (AST) through an intuitive interface.

> **Disclaimer**:
>
> - 🚧 This project is under active development.
> - **It only a proof of concept.**
> - **It is unstable.**
> - This README outlines the vision and may change at any time.
> - **Not ready for production or development use.** For experimentation, explore the test applications in the `packages/vite/tests` folder.
> - Use at your own risk!

## Demo

https://github.com/user-attachments/assets/1d65475d-396a-4d37-b098-d0d23e04f72f


## Motivation

Page Blanche is designed to:

- Make the Svelte ecosystem more attractive to developers and designers.
- Accelerate prototyping and UI development.
- Replace Figma workflows for creative frontend developers.
- Provide seamless access to ready-made component libraries.
- Enable easy customization of design systems and tokens.

## Constraints

- Built exclusively for **Svelte 5**.
- Simple installation via a **Vite plugin** and a single **Svelte component**.
- Supports modifications through both code (IDE) and a visual UI.
- Extensible via a plugin interface (e.g., Tailwind, Bits-UI, Shadcn-Svelte, Threlte).

## How It Works

### Quick Overview

Page Blanche manipulates the **Abstract Syntax Tree (AST)** of Svelte files to enable dynamic UI modifications. 😁

### In-Depth Process

1. **Add Identifiers**:

   - Traverse the Svelte file's AST and assign unique identifiers to each node.
   - Wrap root fragments and specific nodes in `<div>` elements with reference attributes.

2. **Perform Mutations**:

   - Support actions like adding, modifying, or deleting nodes in the AST.

3. **Remove Identifiers**:

   - Clean the AST by removing all temporary identifiers.

4. **Print AST**:
   - Generate the modified Svelte file with updated content.

## Roadmap (Tentative / May be change)

1. **Handle Basic HTML Structure**

   - Insert and delete HTML elements.
   - Modify attributes and content.

2. **Handle Svelte-Specific Nodes**

   - Support Svelte 5-specific features (e.g., `render`, `snippet`, etc...).

3. **Plugin Interface & Styling**

   - Enable CSS modifications.
   - Integrate Tailwind for styling.

4. **Build App UI**

   - Develop an intuitive and beautiful UI for managing actions.

5. **Future Goals**
   - Import and manage component libraries.
   - Support design token imports and modifications.
   - Explore nodal programming for script modifications via UI. ?

## Installation (Experimental)

> ⚠️ Page Blanche is not ready for production use. The following is for testing purposes only.
>
> - Use pnpm

1. Clone the repository:

   ```bash
   git clone https://github.com/glitchkids/page-blanche.git
   cd page-blanche
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Run the test application:

   ```bash
   cd packages/vite/tests
   pnpm install
   pnpm dev
   ```

4. Go to URL : `http://localhost:5173/__page-blanche`

## Contributing

Contributions are welcome! Since the project is in early development, please:

- Check the [Issues](https://github.com/glitchkids/page-blanche/issues) for tasks or report bugs.
- Fork the repository and submit pull requests with clear descriptions.
- Follow the coding style and conventions in the codebase.

## License

This project is licensed under the [MIT License](LICENSE).
