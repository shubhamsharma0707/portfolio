# Shubham Sharma portfolio redesign

## Direction

Create a cinematic, responsive planetary portfolio with a clear path to the work. Use a real WebGL scene with a ringed planet, atmospheric lighting, drifting crystals and stars. Scrolling moves between distinct planetary scenes as the outgoing planet dissolves into faceted fragments.

The new direction supersedes the earlier black and yellow visual restrictions and the message strip as the homepage experience. Keep the plain version and the earlier message experience accessible.

## Page structure

1. **Home** — Shubham Sharma, developer introduction, links to projects and about, and a scroll cue.
2. **About** — Background, education at Newton School of Technology and Rishihood University, and the supplied hackathon achievements.
3. **Projects** — An interactive explorer for RISHI, VAYA, DocSentry, Office Hours, Delulu, Dineo Campus and Direct Dine. Include supplied links and team attribution.
4. **Work** — Full-stack development, multi-agent AI systems and the work at Direct Dine.
5. **Activities** — Hackathons, team collaboration and the supplied first-place result.
6. **Contact** — Email, GitHub and LinkedIn with direct actions.

## Visual system

- Deep navy space, lavender and cyan lighting, a richly banded ringed planet, and faceted crystals.
- Large editorial typography, readable supporting copy, restrained translucent surfaces and thin borders.
- A compact navigation bar and section indicators keep the content easy to reach.
- Each section gets a distinct planetary palette. Scroll controls the transition and crystal breakup.

## Implementation

1. Build the scene in Three.js with procedural textures, geometry and a particle transition. Keep the canvas decorative and use native scrolling.
2. Build responsive React sections and a project explorer using the existing project copy and links.
3. Add reduced motion, a static fallback when WebGL is unavailable, keyboard controls and accessible navigation.
4. Preserve `/plain` and move the existing message experience to `/experience`.
5. Build and verify desktop and mobile screenshots, navigation, transitions, fallbacks, and the production output.

## Content boundaries

Use the supplied facts. Do not invent a degree, employers, awards, project metrics, screenshots or role descriptions. Missing links and owner confirmations remain in `DECISIONS.md`.

## References

- [Bruno Simon](https://bruno-simon.com/) — spatial exploration as a portfolio navigation model.
- [Xianyao Wei](https://xianyaowei.com/) — an immersive 3D portfolio with project context.
- [Eric Bintner](https://ericbintner.com/) — a creative portfolio with a distinct visual identity and readable project details.

These references inform the interaction and presentation. The planetary art and layout will be original.
