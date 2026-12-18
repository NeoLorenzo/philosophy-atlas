# Philosophy Atlas

[Explore the atlas](https://neolorenzo.github.io/philosophy-atlas/)

What follows from knowing that I am conscious? This is a working account of Lorenzo’s philosophy, from the grounds of scientific knowledge to questions of fulfillment, reciprocity and public institutions.

The diagram traces all 71 registered claims and questions through 79 explained connections. Solid arrows indicate support under the conditions described in the reader, dashed arrows mark unresolved steps and dotted arrows introduce challenges. Select an arrow to read its reasoning and a related proof, or a statement to inspect all its connections. Use Start to return to the central argument, fit to see every claim, or the miniature map to move between arguments. Search with / for all essays, claims and proofs. Press Escape to return to the chart. A checked proof establishes a particular inference under stated assumptions. The central obligation to maximize experience remains an open argument.

## Reading the evidence

- Conviction belongs to the author. Estimated ratings are interpretations. Unrated views have no assigned strength.
- Reconstructions are tentative readings. A hypothetical counterexample tests an argument without claiming the example occurs in real life.
- Each English proof includes a link to the corresponding Lean declaration. The checker verifies the formal statement. Readers can judge whether it captures the intended meaning.

## Running and maintaining the site

Open `docs/index.html` in a browser. GitHub Pages serves the same static files from `main /docs`. There is no build step, analytics or remote font service. The graph is in `docs/map.js`. The hand-authored chapter data lives in `docs/chapters.js`. The English proofs and claim register are in `docs/arguments.js`.

Run `bash check.sh` with Node.js, Git and the Lean version in `lean-toolchain`. Check the English and formal arguments together after any revision. The script checks chapter references, proof links, and all tracked Lean declarations. It cannot verify the accuracy of the English translations.
