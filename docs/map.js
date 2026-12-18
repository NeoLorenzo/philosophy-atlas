// Each row names an atomic input or intermediate result. A rule lists all its inputs.
// The Lean text is checked against the graph by check.cjs.
const argumentsMap = [];
function argument(id,summary,refs,context,rows,steps,limit,related=[]) {
  const nodes=rows.trim().split('\n').map(line=>{
    const [key,kind,label,formula,reason]=line.split('|');
    return {key,kind,label,formula,reason};
  });
  const rules=steps.map(([out,inputs,term,english])=>({out,inputs:inputs.split(' '),term,english}));
  argumentsMap.push({id,summary,refs:refs.split(' '),context,nodes,rules,limit,related});
}

argument('obligation','I ought to maximize my experience','K3 E9 E5 E3 E1 E7 E10',
'{P A : Type} (me : P) (certain counts : P → Prop) (good life : A → A → Prop) (allowed : A → Prop)',
`access|given|Only my present experience is certain.|∀ p, certain p ↔ p = me|K3, restricted to whose present experience I know directly. This says nothing yet about value.
authority|gap|A person counts exactly when their experience is certain to me.|∀ p, counts p ↔ certain p|This would exclude every other person as an independent beneficiary. Uncertainty alone does not give their interests zero weight.
sole|step|Only my welfare counts in itself.|∀ p, counts p ↔ p = me|E9 concerns the beneficiary. It still leaves the time horizon open.
horizon|gap|If only I count, my lifetime fulfillment sets the ranking.|(∀ p, counts p ↔ p = me) → ∀ x y, good x y ↔ life x y|The move to a lifetime requires an account of continuity. An ethic focused on the present could agree about the beneficiary and disagree here.
rank|step|I rank outcomes by my lifetime fulfillment.|∀ x y, good x y ↔ life x y|E5 is endorsed independently. The proposed argument for it is conditional.
compare|gap|Every pair of outcomes is comparable.|∀ x y, good x y ∨ good y x|A tie allows both comparisons. Incomparability allows neither. Distinct goods may resist ordering.
veto|gap|Choosing a strictly worse option is forbidden.|∀ x, allowed x → ∀ y, ¬ (good y x ∧ ¬ good x y)|This is the decisive moral commitment. With a complete ranking, it already has the force of maximization.
duty|end|I ought to maximize my experience.|∀ x, allowed x → ∀ y, life x y|E1 is endorsed. This reads it as a restriction on permissible choices. Existence of a best feasible choice is separate.`,
[['sole','access authority','fun p => (authority p).trans (access p)','For each person, substitute the condition for certainty into the proposed test for counting. Only my own welfare survives.'],
['rank','sole horizon','horizon sole','Apply the whole-life standard to the sole beneficiary. Two outcomes are now ordered by their effects on my lifetime.'],
['duty','rank compare veto',`by
    intro x hx y
    apply (rank x y).mp
    by_cases h : good x y
    · exact h
    · exact False.elim (veto x hx y ⟨(compare x y).resolve_left h, h⟩)`,'Take an allowed choice. If it fails to match an alternative, comparability makes the alternative strictly better. The veto then forbids the choice. Thus every allowed choice is at least as fulfilling as every alternative.']],
'Allow both a painless life and the same life with one extra minute of pointless agony. The ranking can be complete and the beneficiary fixed. Maximization still fails. Removing the veto permits exactly this case. With comparability, the veto and the target are equivalent, so this route does not independently justify the duty.',[1,2,3,27]);

argument('subject','Thought establishes a subject','K1 K2 K4',
'{P : Type} (thinking : Prop) (thinks : P → Prop)',
`now|given|I am thinking now.|thinking|The occurrence of thought survives the attempt to doubt it.
bearer|gap|Every thought has a subject.|thinking → ∃ p, thinks p|This adds a bearer to the occurrence of thinking. Calling the bearer “me” is a naming convention.
existsNow|end|There is a thinker now.|∃ p, thinks p|The existential claim does not specify the thinker’s boundaries.`,
[['existsNow','now bearer','bearer now','Apply the bearer principle to this occurrence of thinking. At least one subject exists.']],
'The same conclusion holds whether a body is essential to this subject or dispensable. Existence gives neither a unique boundary nor persistence through time.',[11,15]);

argument('appearance','Pain leaves its cause unsettled','K6 K7 K8',
'{W : Type} (pain body : W → Prop)',
`physical|case|Bodily injury could produce this pain.|∃ w, pain w ∧ body w|A possible explanation of the same felt pain.
virtual|case|A simulation could reproduce it without injury.|∃ w, pain w ∧ ¬ body w|The felt quality stays fixed. Only the proposed cause changes.
undecided|end|Pain alone cannot settle whether I am injured.|¬ (∀ w, pain w → body w) ∧ ¬ (∀ w, pain w → ¬ body w)|Certainty would require agreement across every admissible explanation.`,
[['undecided','physical virtual',`by
    obtain ⟨u, hu, bu⟩ := physical
    obtain ⟨v, hv, bv⟩ := virtual
    exact ⟨fun h => bv (h v hv), fun h => h u hu bu⟩`,'The simulation defeats certainty of injury. The bodily case defeats certainty of its absence.']],
'Equal felt harm can matter equally to me, as K8 says. That further judgment concerns value. The argument here establishes only a limit on inference.',[23]);

argument('prediction','Evidence can guide action under uncertainty','K9 K10 R4 O1',
'{M : Type} (predicts : M → Prop) (better : Prop)',
`agreement|case|Each surviving model favors the same action.|∀ m, predicts m|Fix one comparison and one decision. Model agreement concerns that comparison only.
reliable|gap|At least one model is reliable here.|∃ m, predicts m → better|A local reliability assumption. Past success alone does not prove it, even for an elegant mathematical model.
choice|end|The favored action performs better here.|better|The winning action can be known without identifying the right causal story.`,
[['choice','agreement reliable',`by
    obtain ⟨m, hm⟩ := reliable
    exact hm (agreement m)`,'Take the reliable model. It makes the shared prediction. Reliability on that comparison gives the result.']],
'Two models can match the entire record and fail together tomorrow. This conditional argument does not prove induction or settle what mathematical objects are.',[24,25]);

argument('freedom','Advice can matter in a determined world','O2 R5 R6 R7',
'(act : Bool → Bool)',
`yes|case|With advice, the person acts.|act true = true|One fixed response function determines the action for each input.
no|case|Without advice, the person abstains.|act false = false|The intervention changes an input. An identical history would have identical inputs.
effect|end|Advice changes the action.|act true ≠ act false|A determined response can depend on reasons and reminders.`,
[['effect','yes no','by simp [yes, no]','The two inputs to the same function give opposite actions. This supplies a deterministic example of responsiveness.']],
'Determinism alone settles neither ultimate authorship nor the justification of punishment. A separate premise connects authorship to desert.',[13,16]);

argument('justice','Repair can take priority over retribution','R6 R7',
'(author desert repair : Prop)',
`origin|recon|Nobody ultimately authored their character.|¬ author|The claim concerns ultimate self-creation, not the ability to respond to reasons.
deserves|gap|Retribution requires ultimate authorship.|desert → author|This proposed limit on desert is a moral premise.
reject|step|Suffering for its own sake lacks a warrant.|¬ desert|Desert here means a warrant to impose suffering solely as payback.
aim|gap|Without desert, justice should prioritize prevention and repair.|¬ desert → repair|Other aims might compete. Rejecting payback does not choose among the remaining aims.
policy|end|Justice should prioritize prevention and repair.|repair|A reconstruction of the policy argument.`,
[['reject','origin deserves','fun d => origin (deserves d)','Deserved payback would require ultimate authorship, contradicting the starting position.'],
['policy','reject aim','aim reject','Apply the proposed priority among the remaining aims.']],
'A prevention-only policy might punish an innocent person for deterrence. A separate account of permissible means is needed.',[13]);

argument('standing','Uncertain consciousness can warrant protection','C5 C6 R1 R2 R10',
'{B : Type} (b : B) (risk contract protect : B → Prop)',
`exposure|case|This being may suffer.|risk b|Assume credible risk in the particular case. A graded capacity or different substrate alone cannot establish that risk.
agency|case|It cannot enter an agreement.|¬ contract b|Moral agency and vulnerability can come apart.
precaution|gap|Credible risk of suffering warrants protection.|∀ x, risk x → protect x|This precautionary rule would apply to artificial and biological beings on the same terms.
standing|end|Protection can extend beyond contracting agents.|∃ x, protect x ∧ ¬ contract x|The case separates a protection from the ability to undertake duties.`,
[['standing','exposure agency precaution','⟨b, precaution b exposure, agency⟩','Apply the protection rule to this individual. That same individual lacks contractual capacity and so witnesses the distinction.']],
'The threshold for credible risk remains unspecified. No verdict about animal or machine consciousness follows from the case.',[12,14,19]);

argument('copy','Copies can diverge despite a shared start','I1 I2 I3 I4 I5',
'{T P : Type} (a b : T → P) (start later : T)',
`matchStart|given|The copies start with identical personal profiles.|a start = b start|A weak reading of initial sameness that leaves numerical identity unresolved.
diverge|case|Later experience changes their profiles differently.|a later ≠ b later|Consider a split in which at least one later property differs.
histories|end|An initial match can coexist with distinct histories.|a start = b start ∧ a ≠ b|The history is the entire function from times to profiles.`,
[['histories','matchStart diverge','⟨matchStart, fun h => diverge (congrFun h later)⟩','Identical histories would give identical later profiles. This conflicts with divergence, even though the starting profiles match.']],
'Both successors could truthfully report experiencing only their own stream. Neither report identifies a unique survivor beforehand or imposes a joint duty.',[17,18]);

argument('future','Present choices can create duties to future selves','U4 U8 S3 R9',
'{P : Type} (now future : P) (claim owes : P → Prop)',
`present|case|My present interests deserve protection.|claim now|Start with a protected interest today.
parity|gap|A later self has the same standing.|claim now → claim future|Equal standing across time requires an argument about which continuations count.
later|step|My future self has a protected interest.|claim future|Having standing and assigning responsibility are separate.
control|gap|I owe protection to every affected holder of that standing.|∀ p, claim p → owes p|The domain is restricted to people affected by my decision. This can include strangers.
duty|end|I owe protection to my future self.|owes future|This establishes a duty of care without specifying how much to sacrifice.`,
[['later','present parity','parity present','Transfer standing to the later subject.'],['duty','later control','control future later','The later subject is one of those affected by my choice. Apply the responsibility rule to that subject.']],
'A rule telling every stage to protect itself treats stages symmetrically and gives no duty across time. The responsibility premise does the additional work.',[31,32,33]);

argument('merger','Shared access would widen the beneficiary','U5 U6',
'(certain direct shared included : Prop)',
`certainty|case|I am certain of another stream of experience.|certain|A hypothetical stronger than observing another person’s behavior.
access|gap|Such certainty requires first-person access.|certain → direct|Evidence could be reliable without giving access. The necessity claim remains open.
directly|step|I have first-person access to that stream.|direct|Access is distinguished from ownership.
identity|gap|Direct access makes that stream part of me.|direct → shared|Experiencing a duplicate sensation could leave two subjects.
merge|step|That stream belongs to my subject.|shared|This is conditional on the ownership premise.
value|given|I include every stream I experience as mine.|shared → included|Lorenzo’s conditional commitment in U5.
scope|end|That stream enters my evaluation.|included|No particular rule for aggregating streams is implied.`,
[['directly','certainty access','access certainty','Apply the assumed necessity of first-person access.'],['merge','directly identity','identity directly','Only the ownership premise turns access into membership.'],['scope','merge value','value merge','Apply the stated inclusion rule to the enlarged subject.']],
'A perfect reproduction of someone’s pain could give me new pain while leaving their original experience separate.',[15]);

argument('desire','Avoiding pain can give me a reason to act','D4 E2 E4 E6 U1',
'(averse reason : Prop)',
`avoid|given|I want to avoid this pointless pain.|averse|D4 supplies an aversion in one case.
force|gap|This aversion gives me a reason to avoid the pain.|averse → reason|A biological explanation of the aversion leaves its practical authority open.
avoidance|end|I have a reason to avoid this pain.|reason|A reason can be outweighed.`,
[['avoidance','avoid force','force avoid','Apply the proposed authority of aversion to this particular minute.']],
'This route cannot establish that suffering itself provides a reason even when desired. Nor can one reason establish an overriding duty.',[2,21]);

argument('truth','A fulfilling falsehood can outrank truth','K5 E5 R8 R14',
'(good life : Bool → Bool → Prop)',
`measure|given|I judge these lives by fulfillment alone.|∀ x y, good x y ↔ life x y|True names the accurate belief. False names the permanently comforting one.
gain|case|The false belief yields a strictly better life.|life false true ∧ ¬ life true false|All effects on trust, achievement and future decisions are already included.
winner|end|I rank the false belief higher.|good false true ∧ ¬ good true false|This is a preference over lives, not evidence that the belief is true.`,
[['winner','measure gain','⟨(measure false true).mpr gain.1, fun h => gain.2 ((measure true false).mp h)⟩','Transfer both the favorable comparison and the failure of its converse to the standard of goodness.']],
'The converse fails. A small independent value for truth could be outweighed in this comparison. A tie in fulfillment would discriminate between the two views.',[20]);

argument('machine','A harmless gain can make entry obligatory','D6 D7 D8 E5',
'(allowed : Bool → Prop) (recipient other : Bool → Nat)',
`benefit|case|Entry strictly benefits the recipient.|recipient false < recipient true|True means enter. A guaranteed maximum alone could tie refusal.
fixed|case|Everyone else is unaffected.|other true = other false|The simplified case has one other person.
waste|gap|With others unaffected, permission excludes a personal loss.|∀ x y, allowed x → other x = other y → recipient y ≤ recipient x|The beneficiary changes with the recipient. This rule goes beyond ranking by Lorenzo’s welfare alone.
refusal|step|Refusal is forbidden.|¬ allowed false|A permitted refusal would rule out the strict gain.
feasible|case|At least one option is allowed.|∃ x, allowed x|Without this assumption both choices could be forbidden.
entry|end|The recipient must enter.|allowed true ∧ ¬ allowed false|A strict reading of “should” in D8.`,
[['refusal','benefit fixed waste','fun h => Nat.not_le_of_lt benefit (waste false true h fixed.symm)','Permitting refusal would require its recipient payoff to match entry. The strict improvement contradicts this.'],
['entry','refusal feasible',`by
    obtain ⟨x, h⟩ := feasible
    cases x
    · exact False.elim (refusal h)
    · exact ⟨h, refusal⟩`,'Choose an allowed option. Refusal has been excluded, leaving entry.']],
'When another person receives the offer and Lorenzo is unaffected, his fixed ranking ties the options. Predicting that everyone enters cannot supply the extra moral rule.',[6,7,8,10]);

argument('dependence','Universal alignment requires compatible maxima','U3 A2 E8 S4',
'{A : Type} (mine alice bob : A → Prop)',
`best|case|I have a best feasible outcome.|∃ x, mine x|Each predicate means that an outcome is among that person’s best, on the same feasible set.
align|gap|Every best outcome for me is best for both others.|∀ x, mine x → alice x ∧ bob x|A strong reading of U3 under test. Widespread flourishing is weaker.
common|end|The other two must share a best outcome.|∃ x, alice x ∧ bob x|The two can disagree about other choices.`,
[['common','best align',`by
    obtain ⟨x, h⟩ := best
    exact ⟨x, align x h⟩`,'Take one of my best feasible outcomes. By alignment it belongs to both other sets of best outcomes.']],
'If two people have disjoint sets of best outcomes, this version of dependence fails whenever I have a maximum. Their interests can conflict without competing with mine.',[4,5,35,36]);

argument('cooperation','Reciprocity can justify cooperation','S1 S2 A1 U7 U2',
'(base cost response residual : Nat) (favor : Prop)',
`returnGain|gap|The extra return from cooperation exceeds its cost.|cost + residual < response|A kind response alone is insufficient. Residual means the return I would get even if I refused.
ranking|step|Cooperation improves my lifetime payoff.|base + (cost + residual) < base + response|Assume additive scores and a common baseline. Refusal saves the cost.
priority|given|In this choice I prefer the higher personal payoff.|base + (cost + residual) < base + response → favor|A local application of personal priority. The two acts exhaust this comparison.
choose|end|I favor cooperation in this case.|favor|The result concerns this act under these returns.`,
[['ranking','returnGain','Nat.add_lt_add_left returnGain base','Add the same baseline to each side. The return still exceeds the saved cost plus the residual return.'],['choose','ranking priority','priority ranking','Apply the stated priority to the strict comparison.']],
'A society of cooperators can beat universal refusal even when one undiscoverable exception pays more. Comparing social rules cannot settle that single act.',[28,29,30]);

argument('empathy','Keeping empathy can serve self-interest','S6 S7 R3 S4',
'(loss saved : Nat) (keep canBlunt : Prop)',
`capacity|case|I could blunt my sensitivity to distress.|canBlunt|The alternative must be feasible for this comparison.
cost|gap|Lost capacities outweigh the distress I would avoid.|saved < loss|S7 is a tentative forecast. Include relationships and opportunities foregone, using a common scale.
rule|given|I prefer keeping empathy if blunting it costs more than it saves.|canBlunt → saved < loss → keep|Apply my lifetime standard to these two options, with all consequences counted.
retain|end|I prefer to keep my empathy.|keep|This preference depends on a contingent trade-off.`,
[['retain','capacity cost rule','rule capacity cost','Compare retention with feasible blunting. Under the assumed net loss, retention wins by the stated standard.']],
'Learning to regulate distress while preserving concern could change the trade-off. The argument does not rule out selective regulation.');

argument('transfer','My gain alone need not oblige you','E8 E1 U1 U2 E5',
'(helps duty : Prop)',
`help|case|Your fulfillment benefits me.|helps|Grant the instrumental benefit in this case.
permission|case|You may still decline to pursue it.|¬ duty|A possible code in which you are free to choose. This tests the inference without attributing that code to Lorenzo.
invalid|end|My benefit alone fails to require your pursuit.|¬ (helps → duty)|This model refutes an unconditional implication from my gain to your obligation.`,
[['invalid','help permission','fun h => permission (h help)','If the implication held in this case, my benefit would establish your duty, contradicting the permission to decline.']],
'The test case is a countermodel, not a denial of E8. To exclude it one could posit a duty for every agent to pursue their own good. That premise needs independent grounds.',[22,27]);

argument('rules','Freedom can serve an egoistic standard','S5 S8 R11 R12',
'(reliable favor : Prop)',
`forecast|gap|Protecting liberty reliably serves my long-term interests.|reliable|The empirical expectation in S8 must hold for the relevant institutions, including their costs.
policy|given|Under uncertainty I favor rules that reliably serve those interests.|reliable → favor|S5 applied to this comparison. A policy can be useful without being exceptionless.
liberty|end|I favor protecting political freedom.|favor|The defense is instrumental.`,
[['liberty','forecast policy','policy forecast','Classify protection as one of the dependable rules and apply the chosen decision procedure.']],
'This leaves open how to compare reliability, expected value and downside risk. A policy that wins more often can have a lower average.',[37]);

argument('override','Better government can coexist with a veto','S9 U12 S8 R15',
'(human locked revisable : Nat)',
`improve|case|Irrevocable AI rule beats human rule.|human < locked|Assume a specified common standard. U12 leaves that standard open in conflicts.
retain|case|Keeping a veto does even better.|locked < revisable|A counterexample condition. The public can correct an error without losing other benefits.
reject|end|Irrevocable AI rule fails to maximize welfare.|¬ (∀ x, (x = human ∨ x = locked ∨ x = revisable) → x ≤ locked) ∧ human < revisable|This is a test of the weaker premise “governs better,” not a rejection of S9.`,
[['reject','improve retain','⟨fun h => Nat.not_le_of_lt retain (h revisable (Or.inr (Or.inr rfl))), Nat.lt_trans improve retain⟩','The veto option beats irrevocable rule and, by transitivity, human rule. Its availability rules out a maximum for the irrevocable plan.']],
'S9 explicitly grants the much stronger condition that relinquishing freedom maximizes our experience. The counterexample isolates why a comparison with human rule alone cannot establish that condition.');

argument('delegate','An agent’s best action can defeat my goal','U10 U11 R15 R13',
'(human agent : Bool → Nat)',
`humanGain|case|The first action serves me better.|human true > human false|Consider two actions. The scores need only be meaningful within each ranking.
agentGain|case|The second better serves the agent’s objective.|agent false > agent true|An independent system may face this incentive without having human desires.
conflict|end|Neither action maximizes both objectives.|¬ ∃ x, (∀ y, human y ≤ human x) ∧ (∀ y, agent y ≤ agent x)|This case covers delegated targets even if the agent has no experience.`,
[['conflict','humanGain agentGain',`by
    rintro ⟨x,h,a⟩
    cases x
    · exact Nat.not_le_of_lt humanGain (h true)
    · exact Nat.not_le_of_lt agentGain (a false)`,'If the first action maximized both, the agent could not do better with the second. If the second maximized both, I could not do better with the first. Both possibilities fail.']],
'The argument assumes conflicting rankings. It predicts neither the goals of future AI nor that increased intelligence inevitably causes conflict.',[22]);

argument('risk','Winning more often can lower the average','U9 S5 E10',
'(steady gamble : Fin 3 → Nat)',
`often|case|The steady rule wins the first two trials.|steady 0 > gamble 0 ∧ steady 1 > gamble 1|Use equally weighted trials and scores on a common scale.
swing|case|The gamble’s last gain exceeds both earlier losses combined.|gamble 2 > steady 2 + (steady 0 - gamble 0) + (steady 1 - gamble 1)|One large payoff can compensate for two defeats.
average|end|The steady rule wins twice but earns less overall.|(steady 0 > gamble 0 ∧ steady 1 > gamble 1) ∧ steady 0 + steady 1 + steady 2 < gamble 0 + gamble 1 + gamble 2|A lower total means a lower mean over the same three trials.`,
[['average','often swing','⟨often, by omega⟩','The first two differences are positive. Subtract their sum from the final advantage. A positive remainder means the gamble has the higher total.']],
'For example, compare 3, 3, 3 with 2, 2, 9. Both rules can be evaluated perfectly and still switch places when the criterion changes.',[37]);

argument('exception','A private exception can survive a general rule','U7 S2 R9',
'(joint refusal exceptionGain : Nat)',
`publicRank|case|Mutual cooperation beats mutual refusal for me.|refusal < joint|This compares two universal patterns of conduct.
tempt|case|A private exception pays me more than mutual cooperation.|joint < exceptionGain|Hold the partner’s behavior fixed and include discovery, conscience and precedent in the scores.
ordering|end|My best of these three outcomes is the exception.|exceptionGain > joint ∧ exceptionGain > refusal|This compares personal outcomes. Permission remains a separate question.`,
[['ordering','publicRank tempt','⟨tempt, Nat.lt_trans publicRank tempt⟩','The exception beats cooperation directly and refusal by transitivity.']],
'The ranking gives no exemption from a duty of fairness unless personal gain overrides that duty. Reversing roles could supply a separate limit.',[28,30,34]);

argument('incentive','An incentive can change the winning strategy','R13 R4',
'(publicPay privatePay bonus : Nat)',
`behind|case|The public project initially pays less.|publicPay < privatePay|Compare the net private rewards for two projects.
offer|case|A prize exceeds the shortfall.|privatePay - publicPay < bonus|Assume the prize rewards genuine success and leaves all other costs unchanged.
switchRank|end|The public project now pays more.|privatePay < publicPay + bonus|The ranking reverses for a reward-seeking producer.`,
[['switchRank','behind offer','by omega','The initial shortfall is positive. Adding more than that shortfall to the lower return puts it above its rival.']],
'The comparison does not establish that the government chose the right target. A proxy may reward gaming instead of the intended achievement.');

argument('purpose','A guaranteed income can leave a need unmet','R8 R14 R5',
'(secure contribute fulfilled : Prop)',
`income|case|My material needs are covered.|secure|A case of economic security after automation.
missing|case|I have lost meaningful contribution.|¬ contribute|Income and the experience of contributing are distinct.
need|gap|My fulfillment requires meaningful contribution.|fulfilled → contribute|The piano example motivates this for some people. It cannot establish a universal need.
shortfall|end|I can be secure and still unfulfilled.|secure ∧ ¬ fulfilled|In this case security coexists with an unmet need.`,
[['shortfall','income missing need','⟨income, fun h => missing (need h)⟩','If I were fulfilled I would contribute. That conflicts with the stipulated absence of contribution, while my material needs remain covered.']],
'Creative practice or civic work could supply contribution without paid employment. The argument does not imply a duty to keep jobs.');

argument('biology','Biological striving would bind me given a moral rule','E4 U1 E1',
'{P : Type} (me : P) (seeks owes : P → Prop)',
`drive|gap|Every conscious being seeks its own fulfillment.|∀ x, seeks x|U1 is an empirical hypothesis. The domain contains conscious beings.
mine|step|I seek my own fulfillment.|seeks me|Apply the general claim to me.
norm|gap|This drive obliges its bearer to maximize fulfillment.|∀ x, seeks x → owes x|The rule introduces both authority and the demand to maximize. Biology alone has supplied neither.
owed|end|I am obliged to maximize my fulfillment.|owes me|An alternative reconstruction of E1.`,
[['mine','drive','drive me','Instantiate the hypothesis with the present subject.'],['owed','mine norm','norm me mine','Apply the proposed moral rule to that individual drive.']],
'A creature could always seek improvement yet regard an adequate outcome as permissible. The proposed moral rule excludes that possibility by assumption.',[2]);



argument('permission','Another’s gain can break a personal tie','E5 D8 U2',
'(mine other : Bool → Nat) (allowed : Bool → Prop)',
`tie|case|My lifetime payoff is identical either way.|mine true = mine false|Another person receives the machine. My knowledge, feelings and indirect interests stay fixed.
neutral|step|Both choices maximize my payoff.|∀ x y, mine y ≤ mine x|The two choices exhaust the offer.
gain|case|Entry strictly benefits the other person.|other false < other true|Entry is true and refusal is false. No sacrifice is involved.
respect|gap|Among my best options I must prefer what helps the other person.|∀ x y, allowed x → (∀ z, mine z ≤ mine y) → other y ≤ other x|This tie-break gives another person independent force in permission without changing my ranking of personal outcomes.
exclude|end|Refusal is forbidden even though it maximizes my payoff.|¬ allowed false ∧ ∀ z, mine z ≤ mine false|A personal maximum need not be sufficient for moral permission.`,
[['neutral','tie',`by
    intro x y
    cases x <;> cases y <;> simp [tie]`,'Either choice ties itself and the alternative, so both qualify as best.'],
['exclude','neutral gain respect','⟨fun h => Nat.not_le_of_lt gain (respect false true h (neutral true)), neutral false⟩','If refusal were allowed, the tie-break would require its benefit to the other person to match entry. It does not. Refusal remains a personal maximum.']],
'The added rule explains the verdict without assuming shared units of welfare. It does not establish that the rule is binding or that entry itself is permissible.',[4,7,10]);

argument('tomorrow','A certainty requirement can exclude my own future','K3 E9 U4 U8',
'{W : Type} (occurs : W → Prop) (counts : Prop)',
`uncertain|case|There is a possibility in which I never have tomorrow’s experience.|∃ w, ¬ occurs w|Allow a future in which this particular experience does not occur.
filterRule|case|An experience counts only if it occurs in every possibility.|counts → ∀ w, occurs w|This tests a strict rule about events. Lorenzo has not adopted it. It differs from restricting who counts.
exclude|end|Tomorrow’s experience fails that test.|¬ counts|The strict test would exclude precisely the future a lifetime ethic aims to consider.`,
[['exclude','uncertain filterRule',`by
    obtain ⟨w, absent⟩ := uncertain
    exact fun h => absent (filterRule h w)`,'If the future event counted it would have to occur even in the possibility where it is absent.']],
'Certainty about who exists now differs from certainty about which experiences that person will have. The former can be retained without the latter.',[26]);

argument('symmetry','Matching evidence cannot pick one successor','I3 I4 I5 K4',
'{E : Type} (e : E) (swap : E → E) (pick : E → Bool)',
`same|case|Swapping the copies leaves all available evidence unchanged.|swap e = e|A perfectly symmetric split. An identifiable original body would violate this assumption.
consistent|step|An evidence-only test returns the same name after the swap.|pick (swap e) = pick e|The test is a deterministic function of the evidence.
failure|end|This test cannot track a unique successor under relabeling.|¬ (∀ x, pick (swap x) = !(pick x))|A test that tracks the person must exchange the returned name when the two names exchange.`,
[['consistent','same','congrArg pick same','Apply the same test to identical evidence.'],
['failure','consistent',`by
    intro tracks
    have h := (tracks e).symm.trans consistent
    cases hx : pick e <;> simp [hx] at h`,'Tracking would require the opposite name. Neither of the two names equals its opposite.']],
'This limits what a test can identify from symmetric evidence. It leaves survival and how each successor should act open.',[17,18]);

argument('authority','One ranking cannot copy two conflicting preferences','U12 S9 E5 U2',
'(mine yours social : Bool → Bool → Prop)',
`mineFirst|case|I rank self-government higher.|mine true false|True stands for self-government and false for delegation.
otherFirst|case|You reject that ranking.|¬ yours true false|This example assumes disagreement over the same pair of outcomes.
conflict|end|One ranking cannot reproduce both of ours exactly.|¬ ((∀ x y, social x y ↔ mine x y) ∧ (∀ x y, social x y ↔ yours x y))|A single social ordering cannot simply copy both personal rankings.`,
[['conflict','mineFirst otherFirst','fun h => otherFirst ((h.2 true false).mp ((h.1 true false).mpr mineFirst))','Copying my comparison puts self-government at least as high in the social ranking. Copying yours then requires you to accept that comparison, contrary to the premise.']],
'This rules out exact reproduction. It leaves majority choice, a fixed beneficiary, aggregation and other possible conflict rules open. No rule is selected by the word “our.”',[22]);

argument('selfrule','Defending open debate can require intervention','R11 R12 S8',
'(intervene openFuture duty favorable : Prop)',
`threat|case|Without intervention, future open debate is lost.|¬ intervene → ¬ openFuture|The threat and the absence of less intrusive alternatives are stipulated. Real movements require evidence.
necessary|step|Preserving open debate requires intervention.|openFuture → intervene|A necessary measure need not be sufficient.
means|gap|I must take this necessary measure when its full effects favor liberty.|(openFuture → intervene) → favorable → duty|A proposed rule for this decision, conditional on costs and possible abuses being included.
net|gap|This intervention protects more liberty than it destroys.|favorable|This forecast must include the risk that a future government abuses the power.
defend|end|I should intervene in this case.|duty|The conditional case gives no general endorsement of censorship.`,
[['necessary','threat',`by
    intro stays
    exact Classical.byContradiction (fun h => threat h stays)`,'If debate were preserved without intervention, that would contradict the threat assumption.'],
['defend','necessary means net','means necessary net','Apply the proposed rule to the necessary measure and the stipulated full assessment.']],
'An alleged threat does not establish that a specific restriction is necessary or effective. Both the empirical forecast and the authority of the rule require defense.');
// Finite independence tests for the five leaves of the main reconstruction.
// In every example only L is allowed. H strictly beats L or is incomparable.
const omissions=[
 ['access','Both people’s experiences are certain. Both count.','True','True','True','x = true ∨ y = false'],
 ['authority','Only my experience is certain. Both people count independently.','p = true','True','True','x = true ∨ y = false'],
 ['horizon','Only I count. Both options feel the same now, but H gives me a better life.','p = true','p = true','True','x = true ∨ y = false'],
 ['compare','Only I count. The two lives are incomparable on both scales.','p = true','p = true','x = y','x = y'],
 ['veto','Only I count. H is strictly better on both scales. The rules still permit L.','p = true','p = true','x = true ∨ y = false','x = true ∨ y = false']
];
function counterexample([omit,story,certain,counts,good,life]){
  const a=argumentsMap[0],root=a.nodes.at(-1),rest=a.nodes.filter(n=>!['step','end'].includes(n.kind));
  const terms=rest.map(n=>(n.key===omit?'¬ ':'')+'('+n.formula+')');
  const name='without_'+omit;
  const code=`theorem ${name} :
    let me := true
    let certain : Bool → Prop := fun ${certain==='True'?'_':'p'} => ${certain}
    let counts : Bool → Prop := fun ${counts==='True'?'_':'p'} => ${counts}
    let good : Bool → Bool → Prop := fun ${good==='True'?'_ _':'x y'} => ${good}
    let life : Bool → Bool → Prop := fun x y => ${life}
    let allowed : Bool → Prop := fun x => x = false
    ${terms.join(' ∧\n    ')} ∧
    ¬ (${root.formula}) := by
  dsimp
  decide`;
  const detail=good==='True'?'The moral ranking ties L and H. H gives me greater lifetime fulfillment. Since the choices tie morally, allowing L violates no ban on a strictly worse choice.':
    omit==='compare'?'Neither life beats the other. L is undominated, yet it fails to be at least as good as H.':'The alternatives are comparable. The only failed input is the ban on choosing worse.';
  const reason=omit==='access'||omit==='authority'?' The principle for a sole beneficiary never applies because both count.':'';
  return {code,name,body:'Consider two people and two options, L and H. Only L is allowed. '+story+' '+detail+reason+' L fails to match H on lifetime fulfillment. Every other starting premise holds, yet the maximizing duty fails. This establishes independence in this model, not the actual truth or falsity of the removed premise.'};
}

// Exact proof text, dependencies and English readings share a single source.
function formalize(){
  let source='namespace Atlas\n\n';
  const pairs=[];
  for(const a of argumentsMap){
    source+='section\nvariable '+a.context+'\n\n';
    const find=k=>a.nodes.find(n=>n.key===k);
    for(const r of a.rules){
      const name=a.id+'_'+r.out;
      const out=find(r.out),prem=r.inputs.map(find);
      const line=source.split('\n').length;
      const decl='theorem '+name+'\n'+prem.map(n=>'    ('+n.key+' : '+n.formula+')').join('\n')+' :\n    '+out.formula+' := '+r.term;
      source+=decl+'\n\n';
      r.name=name;
      r.decl='variable '+a.context+'\n'+decl;
      r.number=proofs.length+pairs.length+1;
      pairs.push([out.label,'Assume the following for this step.\n'+prem.map(n=>n.label).join('\n')+'\n\n'+r.english+'\n\n'+a.limit,'Atlas.lean#L'+line,name]);
    }
    source+='end\n\n';
  }
  for(const entry of omissions){
    const n=argumentsMap[0].nodes.find(n=>n.key===entry[0]);
    const ex=counterexample(entry);
    n.test={...ex,number:proofs.length+pairs.length+1};
    pairs.push(['Without the premise “'+n.label+'”',ex.body,'Atlas.lean#L'+source.split('\n').length,ex.name]);
    source+=ex.code+'\n\n';
  }
  return {source:source+'end Atlas\n',pairs};
}
const formal= formalize();
proofs.push(...formal.pairs);
