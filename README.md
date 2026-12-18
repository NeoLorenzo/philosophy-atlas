# Philosophy Atlas

[Open the atlas](https://neolorenzo.github.io/philosophy-atlas/)

Thirty arguments occupy one canvas. Select **View all** to see their conclusions and miniature derivations. Use the wheel or pinch to zoom. Drag to pan. Select a statement or the ∧ junction to inspect a step. Search with / for a record, argument, essay or proof.

Read each diagram from premises to conclusion. Joined lines indicate inputs used together. Amber marks assumptions that need independent justification. Hypothetical cases and reconstructions are labelled separately. Green identifies the result of a conditional inference. Conclusions may be tests of a position, including positions Lorenzo rejects. The original 71 records and 15 essays are accessible in the reader.

**Remove from this derivation** disables an input and the downstream steps in this argument. It does not assert the opposite or rule out other proofs. The five starting premises of the central argument each have a separate checked counterexample. Each model retains the other four premises and violates the conclusion. These examples test the proposed formalization, including the distinction between an incomparable pair and a tie.

## Scope of verification

The atlas contains 42 inference steps, five finite counterexamples and 37 earlier paired proofs. Lean checks the mathematical conclusions under their exact hypotheses. The author’s commitments, empirical predictions and translation from prose remain separate issues. In particular, the ban on a strictly worse permissible choice already implies maximization under a complete ordering. The thesis that one ought to maximize experience has no independent derivation here.

## Maintenance

Open docs/index.html directly. No build step, analytics or remote assets are required. The source records and original paired proofs are in docs/arguments.js. The essays are in docs/chapters.js. Each tree in docs/map.js specifies its propositions, premise sets, proof terms and English explanation. The same data produces both the interactive diagram and Atlas.lean. Run the following in the repository after changing the formal arguments.

```sh
node -e "const fs=require('fs');eval(fs.readFileSync('docs/arguments.js','utf8')+fs.readFileSync('docs/map.js','utf8')+';fs.writeFileSync(\'Atlas.lean\', formal.source)')"
bash check.sh
```

Use the version in lean-toolchain. Stage any new Lean files before checking. The tests compare the Lean source against the diagram, verify ordering and references, check theorem links and compile tracked proofs with warnings treated as errors.
