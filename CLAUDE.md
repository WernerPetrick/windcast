# Project

Windcast is a frontend wind tunnel simulator. Users upload an image of an object, the main subject is extracted from the image and it's placed into a 2D wind tunnel simulation.

There are two modes to the project:

In **default** mode AI simply explains the windflow.
In **game** mode the user guesses the windflow by drawing the flow, the AI interprets the input and confirms/denies the input.

## Stack

- Framework: React + Vite
- Language: Javascript
- Styling: Tailwind
- Simulation: WebGL/WebGPU shader-based fluid solver
- Background removal: To Be Determined
- AI: To Be Determined
- Deployment: Netlify
- Testing: Vitest + Playwright

## Code Principles

- Single responsibility: one file or function, one job
- Readability over cleverness; names reveal intent
- Small units: target 15 lines, hard max 25, files 200 max.
- Eliminate duplication: extract, don't repeat.
- Composition over inheritance: prefer hooks and functions over class hierarchies.

## TDD Rules

**Mandatory**: TDD is not optional — always follow this approach when implementing, changing, or planning any work, even if not explicitly requested in the prompt.

- Red: write the smallest failing test for a public function
- Green: write the smallest code to pass
- Refactor: improve names, structure, and duplication
- Scope: test every public function; cover happy and sad paths

## Accessibility

Follow WCAG best practices for every component and element, without exception.

- All interactive elements must be fully keyboard-operable — this applies especially to custom widgets (color pickers, custom sliders, drag interfaces), which do not get keyboard support for free the way native HTML elements do.
- Use semantic HTML and correct ARIA roles/labels; never rely on visual styling alone to convey state (e.g. selection, disabled, error).
- Native HTML elements (`<input>`, `<button>`, `<select>`, etc.) are preferred over custom-built equivalents unless a custom widget is explicitly required.

## Verification

- Never accept AI-generated UI code on the basis of reading it alone — always run the dev server and visually confirm the rendered output before accepting.
- Run the full test suite and confirm all tests pass before considering a task complete.

## Naming

- **File names**: kebab-case for all source files (e.g., `feature-card.jsx`, `use-font-scale.js`);
- Event handlers: prefix with `handle` (e.g., `handleSubmit`)
- Callback props: prefix with `on` (e.g., `onSubmit`)
- Boolean props: prefix with `is`, `has`, `should` (e.g., `isLoading`)
