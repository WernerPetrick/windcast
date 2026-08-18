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

- Red: write the smallest failing test for a public function
- Green: write the smallest code to pass
- Refactor: improve names, structure, and duplication
- Scope: test every public function; cover happy and sad paths

## Naming

- **File names**: kebab-case for all source files (e.g., `feature-card.jsx`, `use-font-scale.js`);
- Event handlers: prefix with `handle` (e.g., `handleSubmit`)
- Callback props: prefix with `on` (e.g., `onSubmit`)
- Boolean props: prefix with `is`, `has`, `should` (e.g., `isLoading`)
