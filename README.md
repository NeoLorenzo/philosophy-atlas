# Philosophy Atlas

[Open the atlas](https://neolorenzo.github.io/philosophy-atlas/) · [Read the canonical method](METHOD.md)

Start with the claim that thinking is happening. Follow its two branches to the existence of a thinker and the occurrence of conscious experience. The same statements feed later arguments about knowledge, the self and value.

## Reading the chart

Search **findings** for the 45 reconstructed arguments or **finding 13** for the path from an opportunity to a shared benefit. Each result groups statements on this same map. The map has 16 titled topics, and each is a small tree that reads from top to bottom. Every connection is drawn as a line: green within a topic, blue between topics. Only the arrows indicate inferential support. Related records retain the original wording of the earlier register. Added reasoning is a reconstruction unless marked otherwise.

- P identifies a premise, D a definition and C a conclusion. A conclusion keeps its ID when reused as a premise. The original source register uses separate IDs. Search “record” followed by the old ID for the original wording.
- The ∧ junction gathers the inputs to a step. The arrow below it is solid for a deduction, dotted for supporting reasons and dashed for a proposed inference. A dot marks where the line from one statement divides. Purple dotted lines join statements that qualify or contrast with each other. They are never inferences. A proposal can concern the reasoning behind an endorsed conclusion.
- Point at a statement to bring out every line that touches it. Select a junction to bring the whole step into view. Select a statement to see earlier inputs, subsequent uses, qualifications and optional examples. Setting it aside pauses that route through the diagram. It does not refute the position.
- Read or the arrow keys follow the argument in dependency order. In reading mode, press the counter to return to the same statement on the map. Phones open in reading mode. Fit all shows the whole map with abbreviated captions. Drag to pan, scroll to move down, pinch or use Ctrl and the wheel to zoom. Search with /.
- The diagram represents 324 statements in 178 reading steps, including qualifications. It covers the 71 public records and draws on the 15 essays. P127 to P152 and C141 to C164 come from answers to thought experiments given on 22 December 2026, so their related records are the closest earlier entries rather than sources. Independent starting points can coexist. It does not claim that every position follows deductively from the first thought.

## Maintaining the reconstruction

The canonical representation is the natural-language graph in [docs/system.js](docs/system.js). Each entry has a stable ID, status, reasoning type with joint inputs, source references and text. Position on the map does not indicate priority. After any change run `node layout.cjs`, which lays out each topic, routes every line around the cards and writes [docs/layout.js](docs/layout.js). The graph requires no proof program to define an argument. Add a caption for navigation and preserve the original source identifiers. Test the reference graph with `node check.cjs`. It fails if any connection is not drawn, runs behind a card or overlaps another line. Give each new statement a topic in the `sections` list. Open docs/index.html directly or use GitHub Pages.

The previous 30 formal arguments and 84 paired results remain available as supplements. The earlier models use docs/map.js, docs/arguments.js and the Lean files. They establish conditional results inside those models. They do not certify every diagram arrow, premise or interpretation. Run `bash check.sh` to replay the existing regression checks with the pinned Lean version. No new formalization is needed during reconstruction.
