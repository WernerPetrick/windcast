# Windcast

An interactive wind tunnel simulator that turns any uploaded photo into an aerodynamic object you can explore.

## Overview

Fluid simulations look impressive, but to most people they're just pretty, illegible motion — swirling smoke that means nothing without an aerodynamics background. Windcast lets you upload a photo of _any_ object, extract its silhouette, and drop it into a live 2D wind tunnel you can control. An AI layer then translates the raw simulation output into plain-English explanations of what's actually happening and why.

## Problem Statement

Simulation tools are very visually engaing but conceptually they are opaque to non-experts. Someone watching smoke curl around an object has no way of knowing whether what they're seeing is "normal", interesting or just noise.

Windcast attempts to close that gap by pairing a **simplified** fluid simulation with an AI explainer that interprets the simulation's output data into plain English

## AI Explanation Layer

The explainer is the part of Windcast most likely to fail silently — a confidently wrong explanation is worse than no explanation — so its design is spelled out here rather than left as a single feature bullet.

**Input:** The AI never sees raw simulation fields (velocity/pressure/vorticity grids). Instead, the solver computes derived metrics first (e.g. drag estimate, separation points, turbulence intensity), and only those metrics are passed to the model.

**Grounding:** Factual claims (numbers, direction, location on the object) must be traceable to the derived metrics that were sent in. Phrasing and analogy — the plain-English, intuitive layer — is left free-form. The goal is a model that can say things it wasn't told in its own words, but can't say things that weren't computed.

**Evaluation:**

1. _Structural/factual correctness_ — unit tests with fixed inputs and known-bad model responses, plus snapshot/regression testing, to catch outputs that drift from the provided data.
2. _Consistency checking_ — since the derived metrics are computed before being sent to the LLM, the model's qualitative claims can be programmatically cross-checked against those same metrics after generation, rather than trusted at face value.

## Planned Features

- [ ] Image upload with client-side background/object extraction
- [ ] 2D wind tunnel simulation
- [ ] Adjustable simulation controls (wind speed, dye colour, orientation)
- [ ] AI-powered flow explanation mode, grounded in derived simulation metrics with free-form phrasing (see [AI Explanation Layer](#ai-explanation-layer))
- [ ] Structured output validation, automated consistency-checking against derived metrics, and fallback handling for all AI responses
- [ ] Accessible, keyboard-navigable controls with proper ARIA labeling
- [ ] Unit, integration, and end-to-end test coverage
- [ ] "Guess the airflow" game mode — draw your flow prediction, get scored against the real result
- [ ] Deployed production build with monitoring and a documented deployment checklist

## Tech Stack

- **Framework:** React + Vite
- **Language:** JavaScript
- **Styling:** Tailwind CSS
- **Simulation:** WebGL/WebGPU shader-based fluid solver
- **Object extraction:** Client-side background removal (Library still to be determined)
- **AI:** Model/provider still to be determined; approach (grounded claims over derived metrics, free-form phrasing) fixed — see [AI Explanation Layer](#ai-explanation-layer)
- **Testing:** Vitest + Playwright
- **Deployment:** Netlify
