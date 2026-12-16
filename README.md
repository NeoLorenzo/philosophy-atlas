# Philosophy Atlas

[Explore the map](https://neolorenzo.github.io/philosophy-atlas/) · [Chapters](https://neolorenzo.github.io/philosophy-atlas/#chapters) · [Claims](https://neolorenzo.github.io/philosophy-atlas/#claims) · [Proofs](https://neolorenzo.github.io/philosophy-atlas/#proofs)

What follows from knowing that I am conscious? This is a working account of Lorenzo’s philosophy, from the grounds of scientific knowledge to questions of fulfillment, reciprocity and public institutions.

Select a node for the short version. Open its chapter for the argument, the open question and the relevant claims. The lines show thematic connections. A checked proof establishes a particular inference under stated assumptions. The central obligation to maximize experience remains an open argument.

## Reading the evidence

- Conviction belongs to the author. Estimated ratings are interpretations. Unrated views have no assigned strength.
- Reconstructions are tentative readings. A hypothetical counterexample tests an argument without claiming the example occurs in real life.
- Each English proof includes a link to the corresponding Lean declaration. The checker verifies the formal statement. Readers can judge whether it captures the intended meaning.

## Running and maintaining the site

Open `docs/index.html` in a browser. GitHub Pages serves the same static files from `main /docs`. There is no build step, analytics or remote font service. The hand-authored chapter data lives in `docs/chapters.js`. The English proofs and claim register are in `docs/arguments.js`.

Run `bash check.sh` with Node.js, Git and the Lean version in `lean-toolchain`. Check the English and formal arguments together after any revision. The script checks chapter references, proof links, and all tracked Lean declarations. It cannot verify the accuracy of the English translations.
