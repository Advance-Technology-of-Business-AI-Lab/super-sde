# SuperEngineer / SuperOne · Concept proposal 0.2

## Naming decision

SuperEngineer names the engineering concept. SuperOne names its visual exploration. The existing super-sde repository and Pages address remain stable. These are working names. This project makes no claim to trademark clearance or exclusive authorship of these general terms.

## Definition

A SuperEngineer uses technical depth and AI collaboration to frame consequential problems, shape coherent systems and take responsibility for their delivery and evolution.

SuperEngineer 以技术深度和 AI 协作能力定义值得解决的问题，构建连贯的系统，并对系统的交付与演进承担责任。

## Four dimensions

| Coordinate | Dimension | First scope | Second scope |
| --- | --- | --- | --- |
| S | Systems understanding | Component | Cross-system |
| A | AI collaboration | Direct assistance | Orchestrated work |
| O | Lifecycle ownership | Implementation | Operate and evolve |
| P | Problem framing | Given scope | Defined outcomes |

The axis choices and position labels are proposals, with no psychometric or predictive validation. They organize discussion. They are not job levels, a certification, or numerical performance measures. The reference list provides background and does not endorse this model.

## Geometry

Vertices are every point in {−1,+1}⁴. Two vertices share an edge exactly when one coordinate differs. There are 16 vertices and 32 unique edges, with four neighbors per vertex. The left-to-right display code follows S, A, O, P. A zero denotes the first scope and one denotes the second scope. The implementation's internal integer stores S in its least significant bit. Display codes are therefore generated from coordinates rather than integer formatting.

The renderer rotates in four-dimensional planes, projects into three dimensions, then uses a second perspective projection into the SVG plane. Dragging changes two viewing angles. The range control changes rotation in the S–P plane. Camera rotations do not change the underlying capability coordinates. Axis buttons change a single coordinate and therefore move to an adjacent vertex. The 1111 vertex is labeled SuperEngineer as the proposed synthesis of the four expanded scopes. Real work can occupy intermediate positions. The interface samples the poles only.

## Presentation plan implemented

- One continuous concept page with English and Chinese text.
- Dark research-poster typography with mint technical geometry and responsive layout.
- Interactive tesseract, keyboard-accessible vertex selectors, scope controls and a full position index.
- Working definition, three commitments, assumptions, limitations and related primary sources.
- A GitHub issue link for discussion. No independent account or comment backend.
- Pause and reset controls, reduced-motion default, and animation suspension when the browser tab is hidden.

## References

1. Wolfram MathWorld. Tesseract. https://mathworld.wolfram.com/Tesseract.html
2. Amershi et al. Guidelines for Human-AI Interaction. CHI 2019. https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/
3. Marc Alvidrez. Embracing Risk. Google SRE. https://sre.google/sre-book/embracing-risk/
