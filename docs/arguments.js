const proofs = [
  [
    "When is avoiding worse enough?",
    "Imagine you can compare every pair of available lives, including ties. Take any life you’re allowed to choose. If it fails to be at least as good for you as every alternative, some other life must be strictly better. Conversely, if it ranks at the top, no alternative can strictly beat it.\n\nSo under that assumption these rules have identical force.\n\n- Every permissible choice is among the best for my experience.\n- A choice is forbidden whenever an alternative is strictly better for my experience.\n\nThis says nothing about whether either rule is right. Both leave open whether any choice is permitted. Neither requires that every best option be permitted. No numerical scores are needed.",
    "Foundations.lean#L15",
    "exclusion_iff_top"
  ],
  [
    "A ranking leaves permission open",
    "1. Make a tiny world with only two choices, a painless life and the same life with one extra minute of pointless pain. The permissions below are hypothetical.\n2. Rank each life at least as high as itself. Rank the painless life above the painful one. Every pair can now be compared.\n3. Allow both lives. This breaks no rule in the setup because we have imposed no condition connecting permission to rank.\n4. The painful life is allowed, yet it fails the test for being at the top when compared with the painless life. We have an example in which complete ranking holds and the proposed restriction on permission fails. So the ranking alone cannot establish that restriction.",
    "Foundations.lean#L33",
    "ranking_alone"
  ],
  [
    "Two incomparable lives",
    "1. Allow two lives. Each ranks at least as high as itself. Neither ranks at least as high as the other. This is different from a tie, where both comparisons succeed.\n2. For one life to be strictly better, it would have to rank at least as high as the other. Neither does. A life cannot strictly beat itself either, since the comparison with itself succeeds in both directions.\n3. So no permitted life is strictly beaten. The rule against choosing a strictly worse life is satisfied.\n4. Yet the first life fails the test for being at the top when compared with the second. The rule requiring all permitted lives to be at the top fails. This shows why the first proof needs its comparability assumption.",
    "Foundations.lean#L47",
    "incomparable"
  ],
  [
    "A shared best can conceal a conflict",
    "Imagine that comforting someone and remaining silent are equally good for you in every respect. They prefer comfort. Comfort is best for both of you, yet silence is also best for you. Sharing a best choice therefore does not guarantee that each of your best choices serves them equally well.",
    "Experience.lean#L30",
    "shared_best_is_insufficient"
  ],
  [
    "When all my best options work for you",
    "Assume you share a best option. Call it the reference choice. Both rankings are transitive. That means if you rank the first option at least as high as the second, and the second at least as high as the third, you rank the first at least as high as the third.\n\nClaim. All your best choices are best for them exactly when anything you rank at least as high as the reference also ranks at least that high for them.\n\n1. Suppose all your best choices are best for them. Take anything you rank at least as high as the reference. The reference already ranks at least as high as every alternative for you. By transitivity, so does your choice. It is therefore best for you, hence best for them by assumption. In particular they rank it at least as high as the reference.\n2. Now assume instead that any choice you rank at least as high as the reference passes that comparison for them too. Pick any of your best options. You rank it at least as high as the reference, so they do too. They already rank the reference at least as high as every alternative. By their transitivity, your choice is best for them.\n\nBoth directions hold. Neither direction settles the duty to help.",
    "Experience.lean#L13",
    "agreement_iff"
  ],
  [
    "Changing who receives the offer",
    "Assume the prescription applies to Lorenzo and that swapping the recipient alone leaves permission for each option unchanged. Take any replacement. Entry remains allowed because Lorenzo may enter. If the replacement could decline, Lorenzo could decline by the same rule, contradicting the starting prescription. Thus the prescription holds for every replacement. The inference needs a moral judgment about Lorenzo’s case. His prediction about behavior supplies no such premise.",
    "Machine.lean#L89",
    "same_offer"
  ],
  [
    "The case against needless sacrifice",
    "Consider a proposed justification. Assume at least one choice is allowed. Assume also that when two choices leave everyone else equally well off, a permissible choice cannot give you strictly less fulfillment. For this test use two people and two options, and assume entry is strictly better for you.\n\nIf declining were permitted, the proposed rule would make declining at least as fulfilling for you as entering, since the other person fares identically. That contradicts strict improvement. So declining is ruled out. At least one choice must be allowed, leaving entry. The rule is a candidate moral premise. It already requires maximization among options with identical effects on others.",
    "Machine.lean#L16",
    "entry_from_no_waste"
  ],
  [
    "Two moral rules agree",
    "Try two rules for any sole recipient in the two-person model. One allows choices with the highest personal fulfillment. The other allows choices with the highest sum of both people’s fulfillment. For the second rule only, assume comparable, additive scores. In each case entry improves the recipient’s score strictly and leaves the other score fixed.\n\n1. Entry beats declining on the personal score and matches itself. It is the only personal maximum.\n2. Adding the same other person’s score to both sides preserves the strict advantage. Entry also matches itself on the sum. It is the only total maximum.\n\nThus both rules give the same answer for every such offer. The verdict alone cannot tell us which rule explains it.",
    "Machine.lean#L35",
    "rival_rules_fit"
  ],
  [
    "When sharing changes the answer",
    "Change the offer. Entering alone gives you 10 and the other person 0. Sharing gives each 9. The other person’s result changes from 0 to 9, so the fixed condition fails. Your 10 beats 9. The combined 18 beats 10. Each winner also matches itself. Thus only entering alone satisfies the personal rule, and only sharing satisfies the sum rule. Together with the preceding proof this establishes that the rules can agree on the original strict case and disagree elsewhere. These scores illustrate a possibility. Lorenzo has endorsed neither arithmetic nor either general rule.",
    "Machine.lean#L66",
    "sharing_split"
  ],
  [
    "When entry and refusal tie",
    "Give yourself 10 either way and the other person 0 either way. Their outcome is fixed. Each choice matches every alternative for you, so both maximize your experience. Declining is allowed under the personal rule. Therefore that rule alone cannot require entry whenever entry guarantees a maximum. An extra premise such as strict gain or a rule for breaking ties would do additional work.",
    "Machine.lean#L82",
    "tied_maximum"
  ],
  [
    "Doubt implies thought",
    "Suppose at least one actual event is a doubt, and every doubt is a thought. Select that event. By the second premise it is a thought. So some thought occurs. The argument establishes neither an enduring thinker nor the value of thought.",
    "Mind.lean#L4",
    "doubt_witnesses_thought"
  ],
  [
    "The limits of reading other minds",
    "Suppose two possible situations give an observer exactly the same cues, yet consciousness is present in the first and absent in the second. Imagine a test using only those cues that always gives the correct verdict. It must say yes in the first situation. Identical input gives the same answer in the second, where yes is wrong. No such perfect test exists under those premises. This leaves open whether the two situations are physically possible and how reliable an imperfect test can be.",
    "Mind.lean#L11",
    "evidence_limit"
  ],
  [
    "Advice in a deterministic world",
    "Imagine someone who acts exactly when advised to act. Identical advice always gives identical behavior. Giving the advice produces action and withholding it produces inaction. This one example shows that a deterministic response can depend on advice. It compares different inputs and makes no claim that identical complete histories can diverge.",
    "Mind.lean#L21",
    "determined_and_responsive"
  ],
  [
    "Replacing the first neuron",
    "Imagine a capacity present whenever fewer than two components have been replaced. At zero replacements it is present. At one it remains present. At two it disappears. So survival of the first replacement cannot by itself guarantee survival of the second. This toy threshold illustrates a gap in an argument for machine consciousness. It predicts nothing about real neurons.",
    "Mind.lean#L27",
    "first_step_insufficient"
  ],
  [
    "A thinker with uncertain boundaries",
    "Consider the possibilities still open given my current experience. Assume thinking occurs in each and every such occurrence has a subject. In any possibility we pick, applying the second premise to the first gives us a thinker. Now suppose one possible account includes a certain component within me and another excludes it. The second account prevents me from concluding that the component is definitely included. The first prevents me from concluding that it is definitely excluded. I can therefore be sure there is a subject while being unsure about its boundary. The argument assumes the need for a bearer and leaves its identity across possibilities open.",
    "Perspective.lean#L4",
    "subject_without_boundary"
  ],
  [
    "Replaying the universe",
    "Use discrete steps to model two runs of a closed universe. Assume they begin identically and the same deterministic rule gives each next complete state. They match at the start. Whenever they match at one step, applying the same rule to the same input makes them match at the next. Repeating this argument gives equality at every finite step. This makes the content of the replay hypothesis precise without proving that actual physics meets the premises.",
    "Perspective.lean#L13",
    "replay"
  ],
  [
    "Two different histories",
    "Suppose two lives differ in their personal profile at some time. If their complete histories were identical, looking up that time in the two histories would give identical profiles. This contradicts the difference. Thus they have distinct complete histories. That is compatible with matching at the instant of duplication. Whether personal identity requires a single history is a further question.",
    "Perspective.lean#L23",
    "distinct_histories"
  ],
  [
    "When copies diverge",
    "Let two copies begin with the same memory counter, zero. Each uses the same deterministic rule. Add one when a signal arrives, otherwise leave the counter alone. One receives no signals and stays at zero. The other receives a signal at every step and its counter equals the number of steps. At every positive step the two counters differ. This is a concrete model of divergence under identical rules with different inputs. It leaves open whether a matching internal profile suffices for being the same person. Including location among the required properties would change the duplication premise.",
    "Perspective.lean#L29",
    "branching_example"
  ],
  [
    "Gradual change with jumps",
    "As one illustration of gradual changes with jumps, assign one point per small change and ten points per threshold crossed. One small change alone adds one point. One small change accompanied by a threshold crossing adds eleven. This realizes a sloped staircase. It establishes neither which traits matter nor whether any single scale can rank all minds.",
    "Perspective.lean#L41",
    "sloping_steps"
  ],
  [
    "Truth can matter even if a useful lie wins",
    "Suppose the false belief gives 10 units of fulfillment and the true one 8. Give truth one extra unit of value for its own sake. The false belief still wins, 10 against 9. With fulfillment tied at 8 the true belief wins, 9 against 8. So a preference for the false belief in a particular comparison with a sufficient gain can coexist with valuing truth for itself. If the preference covers every arbitrarily small gain, this example alone does not settle that stronger claim.",
    "Perspective.lean#L48",
    "truth_tradeoff"
  ],
  [
    "Your gain leaves my verdict open",
    "Assume the other person gets 2 from the desired experience and 1 from avoiding it. The experience is their best option. In one scenario I also get 2 versus 1, so it is best for me too. In a second I get 1 versus 2, making it worse for me. Their ranking stayed fixed. Even granting that their desire maximizes their fulfillment leaves my ranking underdetermined. Applying my own fulfillment standard therefore needs information about me.",
    "Perspective.lean#L55",
    "other_gain_underdetermines_my_verdict"
  ],
  [
    "When two rankings disagree",
    "Suppose I strictly prefer one outcome for my fulfillment and you strictly prefer the other for yours. Assume a single moral ordering must reproduce each of our personal rankings exactly. Matching mine makes the first outcome morally better. Matching yours then requires that you also rank the first higher, contrary to the premise. Those requirements cannot all hold together. Lorenzo uses a fixed Lorenzo-centered ranking. It avoids this particular contradiction.",
    "Perspective.lean#L69",
    "conflicting_rankings"
  ],
  [
    "Pain without certainty of its cause",
    "Consider two possible explanations of an equally painful experience. In one the cause is bodily and in the other it is simulated. Pain occurs in both. The simulated case prevents certainty that the cause is bodily. The bodily case prevents certainty that it is not. So the pain can be settled across these possibilities while its origin remains unsettled. Its equal importance is Lorenzo’s separate judgment.",
    "Inquiry.lean#L14",
    "perception_without_source"
  ],
  [
    "Why the past cannot guarantee tomorrow",
    "Choose any finite number of observations. Imagine one sequence where a signal is always absent and another where it first appears immediately after those observations and stays on. Both show exactly the same absences throughout the record. They disagree on the next observation. Thus even a long record of perfect agreement can fail to determine the next result.",
    "Inquiry.lean#L22",
    "finite_record"
  ],
  [
    "Agreement under uncertainty",
    "Suppose every model still under consideration predicts the same comparison between two options. Suppose also that at least one of those models is reliable on that comparison, meaning that if it predicts the comparison, the comparison holds. Take that model. It makes the prediction because all of them do. By its reliability the comparison holds. We need not identify the model. The reliability premise does real work and cannot be inferred merely from agreement.",
    "Inquiry.lean#L31",
    "stable_comparison"
  ],
  [
    "The cost of demanding certainty",
    "Test a proposed rule that a prospect can count only if it occurs in every possibility left open. Suppose one possibility lacks the future experience in question. If that prospect counted, the rule would imply it occurs even in that possibility. This contradicts its absence. The blanket rule would therefore exclude that prospect. Lorenzo has not adopted this rule.",
    "Inquiry.lean#L41",
    "certainty_filter"
  ],
  [
    "Certainty alone cannot establish a duty",
    "Use the same evidence in two moral codes. I experience something in both possible worlds. Another mind exists in one world and is absent in the other. My own experience is therefore certain in the model and the other mind remains unsettled. Hold fixed two available options, one strictly best for me. The first code allows only that option. The second allows both. Each permits my best option. Only the first requires every permitted option to be best. The evidence and ranking therefore leave the duty undecided when there is no further principle connecting them to permission.",
    "Inquiry.lean#L54",
    "evidence_leaves_duty_open"
  ],
  [
    "Cooperation and a private exception",
    "Imagine I get three points of lifetime fulfillment if my partner cooperates and save one point if I withhold my own contribution. Count every effect on me in these numbers. Mutual cooperation gives me three and mutual refusal gives me one. Yet against a cooperating partner I get four by withholding instead of three. Against a refusing partner I get one by withholding instead of zero. I favor mutual cooperation over mutual refusal while preferring a private exception in either fixed environment.",
    "Inquiry.lean#L72",
    "reciprocity_and_exception"
  ],
  [
    "When kindness pays",
    "Assume additive nonnegative scores. Cooperation gives me a common baseline plus the return I get when kind. Refusal gives me the baseline, the cost I save and the return I get even when I refuse. Subtract the same baseline from both sides. Cooperation wins exactly when its return exceeds the saved cost plus the return available anyway. Adding the baseline back preserves that inequality. A positive return by itself may be too small.",
    "Inquiry.lean#L81",
    "reciprocity_threshold"
  ],
  [
    "A conflict between two duties",
    "Keep the cooperating partner fixed in the example above. Assume some choice is permissible, every permissible choice must cooperate, and every permissible choice must maximize my individual outcome here. Pick a permissible choice. It must cooperate, giving me three. The alternative gives four, contradicting maximization. The contradiction requires all three conditions and this payoff structure. It does not establish that Lorenzo endorses an exceptionless duty to cooperate.",
    "Inquiry.lean#L87",
    "exception_conflict"
  ],
  [
    "Who benefits in the future?",
    "Take any future generation’s ranking in which acting benefits them more than declining. Keep that ranking unchanged. Give Lorenzo zero for acting and one for declining. In this example their gain and his loss coexist. Their gain alone therefore cannot guarantee his gain. Whether the example captures a real climate choice depends on all the effects on him, including concern, social trust and reciprocity.",
    "Inquiry.lean#L97",
    "future_benefit_alone"
  ],
  [
    "Symmetry across time",
    "Imagine just two stages, today and tomorrow. Each owes care only to itself. Swapping their names preserves every judgment. A stage paired with itself still matches, and different stages remain different. Both stages look after themselves, yet today owes tomorrow nothing under this rule. Equal application alone therefore cannot supply a duty across time.",
    "Universalization.lean#L8",
    "self_only_is_symmetric"
  ],
  [
    "A duty to a later self",
    "Suppose my current interests have a claim to protection. Suppose the same status extends to a later stage, and the present decision maker owes care to every stage with that status. The later stage has a claim by the second premise. By the third, I owe it care now. The third premise adds responsibility across stages. The argument has no rule for weighting uncertain futures and establishes no duty to maximize.",
    "Universalization.lean#L16",
    "transfer_to_future"
  ],
  [
    "Role reversal without retaliation",
    "Suppose only Lorenzo can actually take the opportunity. Consider a separate judgment about whether Alice would be permitted to take it if the roles were reversed. If the reversed action is forbidden and changing names preserves the verdict, permission for Lorenzo would imply permission for Alice, a contradiction. Lorenzo can therefore have the opportunity yet lack permission. The premise about Alice is stronger than merely disliking what she would do. This proof assumes that hypothetical judgments are meaningful even in a unique case.",
    "Universalization.lean#L25",
    "one_off_reversal"
  ],
  [
    "Can our best outcomes come apart?",
    "Suppose my best life requires Alice to have her best life. Suppose a choice is among Lorenzo’s best feasible options. Suppose also that it fails to be at least as good for Alice as some alternative. If every maximum for Lorenzo were a maximum for Alice, it would have to be at least as good for her as that alternative. This contradicts the premise. Thus this scenario and the strong reading cannot both hold. The reasoning needs no infinite scores.",
    "Universalization.lean#L35",
    "dependence_test"
  ],
  [
    "A private gain below the shared peak",
    "Give Lorenzo and Alice scores of 1 and 2 at baseline, 2 and 1 under the exception, and 3 and 3 under cooperation. The exception benefits Lorenzo and hurts Alice relative to baseline. Cooperation beats both alternatives for Lorenzo, making it his only maximum. It also beats both alternatives for Alice. Thus every Lorenzo maximum here is an Alice maximum despite a possible private gain at her expense. Improving on one option is weaker than attaining a maximum.",
    "Universalization.lean#L53",
    "gain_with_shared_peak"
  ],
  [
    "Winning often or winning big?",
    "Consider three equally likely circumstances. Following the rule gives 3 in each. Departing gives 2, 2 and 9 respectively. The rule wins twice and loses once. Its sum is 9 against 13, so its average is lower. If these scores have meaningful differences, winning more often and having a higher expected score can disagree. This illustration assigns no score to a real life.",
    "Universalization.lean#L66",
    "frequency_and_size"
  ]
];
const claims = [
  [
    "O1",
    "Low",
    "Tentative",
    "Mathematics describes relations between physical things. Whether numbers exist independently is still open."
  ],
  [
    "O2",
    "~High",
    "Endorsed",
    "Replaying the exact initial state under the same laws reproduces the same history, including my present position."
  ],
  [
    "K1",
    "Certain",
    "First person",
    "I am experiencing and thinking now."
  ],
  [
    "K2",
    "Certain",
    "First person",
    "Something is having this experience. That subject is what I mean by “me.”"
  ],
  [
    "K3",
    "Unrated",
    "Endorsed",
    "My own conscious experience, including its occurrence for me, is the limit of absolute certainty."
  ],
  [
    "K4",
    "Open",
    "Boundary",
    "Which things together constitute the experiencing subject?"
  ],
  [
    "K5",
    "~High",
    "Preference",
    "I prefer the permanently more fulfilling false belief if it carries no costs."
  ],
  [
    "C5",
    "~Low",
    "Tentative",
    "Consciousness seems to involve multiple traits with gradual changes and larger jumps. Whether there is also a binary threshold is open."
  ],
  [
    "C6",
    "Open",
    "Current",
    "Whether nonhuman animals have consciousness remains unsettled."
  ],
  [
    "I1",
    "Unrated",
    "Endorsed",
    "Perfect duplication of everything constituting me makes both initially the same person even if both survive."
  ],
  [
    "I2",
    "Unrated",
    "Endorsed",
    "Different experiences gradually distinguish the two continuations."
  ],
  [
    "E5",
    "Unrated",
    "Endorsed",
    "Goodness tracks Lorenzo’s own long-run experience, including how others’ lives affect him. The reference stays fixed."
  ],
  [
    "E6",
    "Open",
    "No verdict",
    "Is another person’s desired, fulfilling suffering morally good for them?"
  ],
  [
    "E7",
    "Unrated",
    "Historical",
    "Moral objectivism, previously endorsed. Its precise meaning is open."
  ],
  [
    "D4",
    "Unrated",
    "Confirmed answer",
    "Lorenzo avoids an extra minute of pointless pain because he does not want that pain. No verdict yet on whether desire and duty coincide."
  ],
  [
    "D6",
    "Unrated",
    "Personal decision",
    "Lorenzo would take an exclusive experience machine that guarantees fulfillment when entry harms nobody and refusal helps nobody."
  ],
  [
    "D7",
    "Unrated",
    "Prediction",
    "He expects anyone offered the same harmless experience machine would enter. Untested."
  ],
  [
    "D8",
    "Unrated",
    "Moral judgment",
    "Anyone offered the harmless experience machine on those terms should enter. The identity of the sole recipient makes no difference."
  ],
  [
    "K6",
    "Certain",
    "First person",
    "I experience perceptions that present a seemingly external world."
  ],
  [
    "K7",
    "Unrated",
    "Endorsed limit",
    "A brain, incoming signals and the external objects represented in perception fall outside absolute certainty."
  ],
  [
    "K8",
    "Unrated",
    "Endorsed",
    "Simulated pain can matter just as much to me when the felt harm is unchanged."
  ],
  [
    "K9",
    "Unrated",
    "Working approach",
    "I can rely on scientific findings without absolute certainty. Their practical value motivates this reliance."
  ],
  [
    "K10",
    "Open",
    "Proposed assumption",
    "Regularities successfully tested so far will carry over sufficiently to the decision at hand."
  ],
  [
    "E8",
    "Unrated",
    "Endorsed as a consequence",
    "Everyone should pursue their own fulfillment. Lorenzo supports this because his own fulfillment depends on others."
  ],
  [
    "E9",
    "Unrated",
    "Proposed justification",
    "Only my experience is certain, so I take it as the sole final standard. The inference is under review."
  ],
  [
    "E10",
    "Unrated",
    "Endorsed",
    "Once the standard is fixed, which actions best serve it over time is a scientific question."
  ],
  [
    "S1",
    "Unrated",
    "Empirical expectation",
    "How I treat people tends to influence how they treat me."
  ],
  [
    "S2",
    "Unrated",
    "Endorsed rationale",
    "Reciprocity and the benefits of predictable cooperation support general rules of kindness and protection."
  ],
  [
    "S3",
    "Unrated",
    "Application",
    "I support avoiding harm to future generations even if I die before the benefits arrive. Reversing roles matters to that judgment."
  ],
  [
    "S4",
    "Unrated",
    "Endorsed rationale",
    "Other people’s well-being can affect my own directly. Broad flourishing is a social aim under this standard."
  ],
  [
    "S5",
    "Unrated",
    "Practical preference",
    "Use reliable general rules when the effect of individual acts on long-run fulfillment is hard to forecast. The authority of rules under perfect foresight remains open."
  ],
  [
    "U1",
    "Unrated",
    "Descriptive hypothesis",
    "Every conscious being is fundamentally directed toward its own fulfillment, even if it denies this or lacks concepts for it. This says nothing about which animals are conscious or whether agents succeed."
  ],
  [
    "U2",
    "Unrated",
    "Endorsed priority",
    "My own fulfillment takes priority in a genuine conflict. Others’ happiness is something I want and a means to my own."
  ],
  [
    "U3",
    "Unrated",
    "Strong wording under test",
    "I cannot attain my maximum without others attaining theirs. Whether “others” means every individual or a generally flourishing society remains open."
  ],
  [
    "U4",
    "Open",
    "Proposed extension",
    "Treat future Lorenzo as a distinct possible agent whose interests may matter now through universalization."
  ],
  [
    "U5",
    "Unrated",
    "Conditional account",
    "If I directly experienced another’s stream as my own, I would evaluate fulfillment across the enlarged subject. How to combine streams is unsettled."
  ],
  [
    "U6",
    "Open",
    "Proposed epistemic link",
    "Would certainty about another’s experience require first-person access and thus a merger? This is separate from knowing about them through evidence."
  ],
  [
    "U7",
    "~Low",
    "Tentative choice",
    "I lean toward taking a unique gain at someone else’s expense if all effects on me are included and imitation, discovery and precedent are impossible. I initially resisted on grounds of role reversal. Moral permission and duty remain open."
  ],
  [
    "U8",
    "Open",
    "Missing premise",
    "Does an interest of a possible future stage give the current stage responsibility for protecting it?"
  ],
  [
    "U9",
    "Open",
    "Forecasting",
    "Does a reliable rule maximize the chance of a good outcome, expected fulfillment, or some other measure?"
  ],
  [
    "E1",
    "Unrated",
    "Endorsed, derivation open",
    "I ought to maximize my conscious experience."
  ],
  [
    "E2",
    "Open",
    "Candidate",
    "Suffering itself gives me a reason to avoid it."
  ],
  [
    "E3",
    "N/A",
    "Open",
    "When does a reason become a duty?"
  ],
  [
    "E4",
    "Unrated",
    "Candidate",
    "Biology grounds moral authority."
  ],
  [
    "A1",
    "Unrated",
    "Historical lead",
    "Helping others can improve my own experience."
  ],
  [
    "A2",
    "N/A",
    "Test claim",
    "Every best choice for me is best for another person."
  ],
  [
    "R1",
    "Unrated",
    "Reconstruction",
    "Mental life arises through natural processes."
  ],
  [
    "R2",
    "Unrated",
    "Reconstruction",
    "A suitable artificial system could be conscious."
  ],
  [
    "R3",
    "Unrated",
    "Reconstruction",
    "Empathy uses projection from one’s own experience."
  ],
  [
    "R4",
    "Unrated",
    "Reconstruction",
    "Gaps in causal understanding invite oversimplified stories."
  ],
  [
    "R5",
    "Unrated",
    "Reconstruction",
    "Self-description can influence habits."
  ],
  [
    "R6",
    "Unrated",
    "Reconstruction",
    "People lack ultimate free will."
  ],
  [
    "R7",
    "Unrated",
    "Reconstruction",
    "Justice should emphasize prevention and reintegration over retribution."
  ],
  [
    "R8",
    "Unrated",
    "Reconstruction",
    "Struggle can contribute to fulfillment."
  ],
  [
    "R9",
    "Unrated",
    "Reconstruction",
    "Fairness can be tested by imagining a reversal of positions."
  ],
  [
    "R10",
    "Unrated",
    "Reconstruction",
    "Capacities and actual participation can bear on different rights."
  ],
  [
    "R11",
    "Unrated",
    "Reconstruction",
    "Intervention can protect meaningful liberty."
  ],
  [
    "R12",
    "Unrated",
    "Reconstruction",
    "Open societies may defend themselves against movements seeking their destruction."
  ],
  [
    "R13",
    "Unrated",
    "Reconstruction",
    "Public incentives can direct decentralized innovation toward common goals."
  ],
  [
    "R14",
    "Unrated",
    "Reconstruction",
    "Income alone may leave the need for meaningful contribution unmet."
  ],
  [
    "R15",
    "Unrated",
    "Reconstruction",
    "AI obedience and beneficial outcomes can diverge."
  ],
  ["I3", "Unrated", "Limit", "Knowing that duplication will occur cannot guarantee that my present first-person experience will persist."],
  ["I4", "Unrated", "Post-split choice", "After a split I would pursue the experience I live through. I expect the copy to pursue his own."],
  ["I5", "Unrated", "Judgment", "I see no automatic requirement to optimize both lives together."],
  ["S6", "Unrated", "Endorsed", "I can actively reduce my sensitivity to others’ suffering."],
  ["S7", "Unrated", "Hypothesis", "I suspect losing empathy would cost me other valuable capacities and reduce the fulfillment I could attain."],
  ["U10", "Unrated", "Conditional", "If an AI becomes less dependent on others, that independence can weaken its instrumental reason to cooperate."],
  ["U11", "Unrated", "Doubt", "I doubt that an ethics grounded in human biology transfers unchanged to AI, given how differently it works."],
  ["S8", "Unrated", "Endorsed", "I broadly support political freedoms as reliable means to fulfillment. I’d call this a form of rule-based egoism."],
  ["S9", "Unrated", "Hypothetical judgment", "If an AI really governed better and giving up all political freedoms through manipulation maximized our experience, I think it ought to bring that about. This hypothetical makes no claim about current AI or actual governments."],
  ["U12", "Open", "Open question", "Whose fulfillment does “our” track if people disagree? The question leaves open how to compare their interests."]
];
