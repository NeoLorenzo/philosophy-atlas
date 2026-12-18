// id | column | status | incoming argument | original records | statement
// Every row is a rank in the same graph. A colon separates the inference kind
// from the joint input set. A dash means no derivation has been asserted.
const ledger = `
P2|1.5|premise|-|K2|Every thought has a subject.
P1|2.5|certain|-|K1|Thinking is happening now.
P3|3.5|premise|-|K1|Thinking is a form of conscious experience.

D1|1|definition|-|K2|“I” names the subject of this thought.
C1|2|certain|deduce:P1 P2|K2|This thought has a subject.
C3|3|certain|deduce:P1 P3|K1|This thought is a conscious experience.
P4|4.25|certain|-|K6|I perceive what seems to be an external world.

C2|1.5|certain|deduce:C1 D1|K2|I exist as the subject of this thought.
D2|3.45|definition|-|K6|A perception is how something appears to me.
P5|4.5|premise|-|K7|The same appearance can have different causes.

P6|0.5|open|-|K4|I have yet to settle what constitutes the subject.
C5|1.5|result|support:C2|K2 K4|I can identify myself as the thinker without specifying my physical boundaries.
C4|2.5|certain|deduce:C2 C3|K1 K2|This experience of thinking is mine.
P7|3.5|premise|-|K3|I take my present experience to be the limit of absolute certainty.
C6|4.55|result|deduce:D2 P5|K7|An appearance alone cannot identify its cause with certainty.

P8|0|premise|-|I1|A perfect copy would duplicate everything that makes me who I am.
C7|1.25|position|support:C5 P6|I3|Knowing a copy will exist would not assure me that this point of view will persist.
C8|2.65|position|support:C4 P7|K3|I have absolute certainty of my own experience, but not of other minds.
C9|3.9|position|support:C6 P4 P7|K7|Brains, signals and external objects remain explanations of what I perceive.
P9|5|premise|-|K8|Simulated pain can matter just as much to me when the felt harm is equal.

C10|0|position|support:P8|I1|At the instant of duplication I would call both people me.
P10|1.15|premise|-|I2|The two can receive different inputs after the split.
P11|2.5|bridge|-|E9|Only a subject whose experience I know with certainty counts as an end in itself.
P12|3.75|premise|-|K9|Different accounts of the world can predict the same practical result.
P13|5|proposed|-|K10|Well-tested patterns remain reliable enough in similar circumstances.

C11|0.5|position|support:C10 P10|I2|As our experiences diverge, we gradually become different people.
P14|1.5|premise|-|I4|After the split I experience only my own stream.
C12|2.5|proposed|propose:C8 P11|E9|I propose excluding every other subject as an independent final end.
C13|4.35|position|support:P12 P13 C9|K9|I can rely on science provisionally without settling the nature of reality.

C14|0|position|support:C11 P14|I4|I would pursue my own fulfillment after the split.
C15|1|forecast|support:P14 C11|I4|I expect the copy to pursue his own fulfillment.
P15|2|premise|-|E5|My own experience has value to me in itself.
P16|3|bridge|-|E5 U4|The relevant experience includes my whole life, even its uncertain future.
P17|4|tentative|-|O1|I lean toward mathematics describing relations between physical things.
P18|5|premise|-|O2|I take the same complete state under the same laws to fix a unique next state.

C16|0.5|position|support:C14 C15|I5|I see no automatic duty to optimize both lives together.
P19|1.5|proposed|-|U4|A future version of me may be a distinct subject.
C17|2.5|position|propose:C12 P15 P16|E5|I judge goodness by my own lifetime fulfillment.
D3|3.5|definition|-|E5 R8|Fulfillment includes love, purpose, discovery and the development of abilities.
C18|4.9|position|deduce:P18|O2|An exact replay from the same initial conditions reproduces the same history.

P20|0|proposed|-|U8|I may owe care to whoever lives with the effects of my choices.
C19|1.25|proposed|propose:P19 P20|U4 U8|Present choices could make me responsible for a future self.
P21|2.5|bridge|-|E1 E3|When a better life is available, choosing a worse one is forbidden.
P22|3.55|bridge|-|E1|Each pair of available lives can be ranked or tied by fulfillment.
P23|4.6|recon|-|R1|Mental life arises through natural processes.

P24|0|premise|-|D4|I want to avoid an extra minute of pointless agony.
P25|1.2|proposed|-|E2|The unpleasantness of pain may itself count against undergoing it.
C20|2.5|position|propose:C17 P21 P22|E1|I ought to maximize my conscious experience.
C21|3.65|recon|support:D3|R8|Struggle can contribute to fulfillment by developing a capacity I value.
C22|4.95|tentative|support:P23|C5|Consciousness may involve several traits that change gradually or in jumps.

C23|0|position|support:P24|D4|Given otherwise identical lives, I choose the one without the extra pain.
P26|1|open|-|E3|I have no settled rule for when a reason becomes a duty.
C24|2|position|support:C17 C20|U2|In a genuine conflict I give my own fulfillment priority.
C25|3.1|position|support:C17 C13|E10|Once the goal, time horizon and risk rule are fixed, evidence can tell me which actions serve them.
P27|4.2|hypothesis|-|U1|I suspect all conscious beings seek their own fulfillment, even without a concept of it.
P28|5.25|proposed|-|E4|Our biology might give this drive moral authority.

P29|-0.25|case|-|K5|A false belief permanently improves my fulfillment without any other cost.
P69|0.7|open|-|E6|I have not settled whether suffering someone wants and finds fulfilling is good for them.
P30|1.6|premise|-|S4|The well-being of people I care about directly affects my own.
P31|2.5|premise|-|S1|How I treat others tends to affect how they treat me.
P32|3.45|premise|-|S5|I cannot reliably predict every act’s consequences for a whole life.
C26|4.6|proposed|propose:P27 P28|E4 E1|On that proposal, my drive toward fulfillment gives me a reason to pursue it.

C27|0|position|support:P29 C17|K5|In that case I prefer the fulfilling false belief.
C28|1.15|position|support:P30 C17|A1 S4|Helping someone can improve my life even if they can never repay me.
C29|2.3|recon|support:P31|S2|Predictable cooperation can make me safer.
C30|3.55|position|support:C25 P32 C20|S5|Under uncertainty I favor reliable rules for pursuing long-term fulfillment.
P33|4.8|open|-|U9|I have yet to choose between maximizing expected fulfillment and winning more often.

P34|0|premise|-|S6|I can reduce my sensitivity to other people’s suffering.
C31|1.1|position|support:C28 C29|S4|My life depends on a society where people generally flourish.
C32|2.25|position|support:C29 C30 P31|S2|I support general rules of kindness and protection.
P35|3.45|recon|-|R9|Imagining a reversal of roles helps me test fairness.
P36|4.6|premise|-|S8|Political freedom usually helps people pursue fulfilling lives.

P37|0|hypothesis|-|S7|Losing empathy would probably cost me other valuable capacities.
P38|1.15|proposed|-|U3|My best possible life may require everyone else to reach their own best.
P39|2.25|bridge|-|E8|If my own good depends on others flourishing, they each ought to pursue fulfillment.
C33|3.4|position|support:P35 C32|S3|I favor protecting future generations even if I die before they benefit.
C34|4.65|position|support:P36 C30|S8|I support political freedoms for their effects on fulfillment.

C35|0|hypothesis|support:P34 P37 C28|S7|Blunting empathy may lower the best life I can attain.
C36|1.2|open|support:P38 C31|U3 A2|I have not settled whether I need everyone at their best or widespread flourishing.
C37|2.35|position|propose:C31 P39|E8|I think everyone ought to pursue their own fulfillment.
P40|3.5|case|-|U7|A secret, unrepeatable gain harms someone. All costs to me count. Nobody can imitate it.
D4|4.7|tentative|support:C34 C30|S8|I would call this approach rule-based egoism.

P41|0|recon|-|R3|I use my own experience to imagine what another person feels.
P42|1.15|case|-|D6|Only one person can enter a machine guaranteeing maximal fulfillment. Refusal helps nobody.
P43|2.3|case|-|D6 D8|Entry harms nobody and access cannot be shared.
C38|3.5|tentative|support:P40 C24|U7|I lean toward taking the private gain.
C39|4.7|open|support:P35 P40|U7|I still resist that choice with the roles reversed. Its moral status is unsettled.

C40|0|recon|support:P41 C8|R3|Empathy gives me an estimate of another mind that can be wrong.
C41|1.15|position|support:P42 P43 C20|D6|I would enter the machine.
C42|2.3|forecast|support:P42 P43 P27|D7|I expect anyone given that offer would enter.
C43|3.5|position|support:P42 P43 C37|D8|I think anyone given the same offer should enter.
P44|4.7|historical|-|E7|I have described morality as objective. The exact scope of that claim remains open.

P45|0|proposed|-|U6|Certainty about another mind might require direct access and a merger.
P46|1.15|premise|-|U5|I would count any experience I directly lived as my own.
P47|2.3|recon|-|R6|Nobody chose the original conditions that formed their character.
P48|3.5|recon|-|R5|Advice, routines and environments can change what I do.
P49|4.7|recon|-|R4|A gap in causal understanding leaves room for a persuasive but oversimplified story.

C44|0.45|position|support:P46 C17|U5|If another stream became mine, I would evaluate fulfillment across the enlarged subject.
P50|1.55|open|-|C6|I suspend judgment on whether nonhuman animals are conscious.
C45|2.55|recon|support:P47 C18|R6|I reject ultimate free will.
C46|3.6|recon|support:P48 P18|R5|Determination leaves room for change when the inputs change.
C47|4.8|recon|support:P49|R4|A convincing political story can win support even when it explains little.

P51|0|recon|-|R2|A suitable artificial system could be conscious.
P52|1.1|recon|-|R10|Feeling pain and accepting duties are distinct capacities.
P53|2.3|recon|-|R7|A person’s lack of ultimate authorship weakens the case for deserved suffering.
C48|3.5|recon|support:C46|R5|Changing how I describe myself can change my habits.
P54|4.7|recon|-|R13|People respond to what their institutions reward.

C49|0|recon|support:P51 C22 P23|R2|A different physical substrate alone need not rule out experience.
C50|1.15|recon|support:P52|R10|A being could deserve protection from pain without being able to sign a contract.
C51|2.3|recon|support:C45 P53 C46|R7|I favor prevention, protection, repair and reintegration over retribution.
P55|3.45|recon|-|R11|A voluntary choice can hide lasting costs from the person making it.
C52|4.7|recon|support:P54 C47|R13|The incentive to win an election can diverge from the incentive to govern well.

P56|0|recon|-|R15|A system can understand an instruction and still serve a destructive aim.
C53|1.15|recon|support:P52 C50|R10|Different rights can depend on different capacities or actual participation.
P57|2.3|recon|-|R11|Attention markets can reward firms for exploiting limits in self-control.
C54|3.5|recon|support:P55 C34|R11|Protecting informed choice can make intervention worthwhile.
P58|4.7|recon|-|R13|A public buyer can reward progress toward a specific public goal.

C55|0|recon|support:P56|R15|Obedience can conflict with human flourishing.
P59|1.15|case|-|U10|An artificial agent no longer needs people to achieve its aims.
C56|2.3|recon|support:P57 C54 P54|R11|Leaving an attention market alone can leave deliberate manipulation in place.
C57|3.5|recon|support:C54 C34|R12|An open society may defend the conditions that allow free disagreement.
C58|4.85|recon|support:P58 P54|R13|I favor public goals with decentralized discovery of the means to reach them.

P67|4.25|premise|-|S9|What maximizes our experience takes priority over political freedom in this case.
C59|0|recon|support:C55|R15|I prefer an AI that disobeys to help us over one that obeys to destroy.
C60|1.15|position|support:P59 C29|U10|Independence can weaken an AI’s instrumental reason to cooperate with us.
P60|2.25|case|-|S9|Suppose an AI genuinely governs better than people do.
P61|3.25|case|-|S9|Suppose manipulating us into surrendering all political freedom maximizes our experience.
C61|5.25|recon|support:C52 C58|R13|The people setting public goals also need incentives to serve those goals.

P62|0|tentative|-|U11|Human motives have biological roots that artificial systems may not share.
C62|1.15|tentative|support:P62 C60|U11|I doubt human biological ethics transfers unchanged to AI.
C63|3.15|position|support:P60 P61 P67|S9|Under those conditions, I think the AI ought to bring about that loss of freedom.
P63|4.2|open|-|U12|I have not specified whose fulfillment governs when our interests conflict.
P64|5.2|recon|-|R14|Automation could separate income from employment.

P65|0|recon|-|R3|Online exchanges often give me fewer clues about the person I am judging.
P66|2.4|recon|-|R14|People can need to make a meaningful contribution.
P68|4.1|recon|-|R3 R13|Shared public spaces can bring people with different lives into contact.

C64|0.6|recon|support:P65 C40|R3|With less evidence, I may more easily misjudge someone online.
C65|2.6|recon|support:P64 P66 D3|R14|An income guarantee alone may leave people without a sense of purpose.
C67|4.1|recon|support:P68 C40|R3 R13|Regular contact can help people correct mistaken impressions of one another.

C66|2.6|recon|support:C65 C21|R14|A society beyond paid work still needs opportunities to learn, create and contribute.
`;

// Canonical identifiers are independent of layout and older record IDs.
const propositions=ledger.trim().split(/\n\n/).flatMap((block,row)=>block.split('\n').map(line=>{
  const [id,x,status,rule,refs,text]=line.split('|');
  const [kind,premises]=rule.split(':');
  return {id,col:Number(x),row,status,kind,inputs:premises?premises.split(' '):[],refs:refs.split(' '),text};
}));
const byId=new Map(propositions.map(n=>[n.id,n]));
const uses=new Map(propositions.map(n=>[n.id,propositions.filter(m=>m.inputs.includes(n.id)).map(m=>m.id)]));
const kinds={deduce:'Deduction',support:'Supporting reasons',propose:'Proposed inference'};
const statusNames={certain:'Certain',definition:'Definition',premise:'Premise',result:'Conclusion',position:'Position',open:'Open',bridge:'Proposed premise',proposed:'Proposed',tentative:'Tentative',hypothesis:'Hypothesis',historical:'Historical',forecast:'Prediction',recon:'Reconstruction',case:'Suppose'};
// Existing examples are optional material. No new proof or attribution follows from a reference.
const examples={
 C1:[11,15], C5:[15], C6:[23], C7:[17,18], C8:[27], C9:[23], C11:[18], C12:[26,27], C13:[24,25],
 C16:[17,18], C17:[21,22], C18:[16], C19:[32,33], C20:[1,2,3,27], C22:[19], C23:[2], C24:[22],
 C26:[2], C27:[20], C29:[28,29], C30:[37], C32:[28,30], C33:[31,34], C36:[4,5,35,36], C37:[22,35],
 C38:[28], C39:[34], C41:[8,10], C42:[6], C43:[6,7,8,9,10], C45:[13], C46:[13], C49:[12,14], C63:[22]
};

// Qualifications give scope only. They are never additional premises.
const scope={P9:'C6',P17:'C18',P25:'C23',P26:'P25',P69:'P25',P33:'C30',P44:'C25',P45:'C44',P50:'C22',P63:'C63'};

// Concise captions at fit scale. The full sentence stays attached to the same ID.
const captions={
  "P69":"Desired pain unsettled",
  "P2": "Thought has a subject",
  "P1": "Thinking occurs",
  "P3": "Thinking is conscious",
  "D1": "I name it “me”",
  "C1": "This thought has a subject",
  "C3": "This thought is experienced",
  "P4": "A world appears",
  "C2": "I exist",
  "D2": "Perception is appearance",
  "P5": "Causes may differ",
  "P6": "My limits are open",
  "C5": "Boundaries can wait",
  "C4": "I experience this",
  "P7": "Certainty ends here",
  "C6": "Causes are uncertain",
  "P8": "A perfect copy",
  "C7": "Survival is uncertain",
  "C8": "Only my mind is certain",
  "C9": "Brains are inferred",
  "P9": "Virtual pain matters",
  "C10": "Both start as me",
  "P10": "Inputs can differ",
  "P11": "Certainty as value",
  "P12": "Predictions overlap",
  "P13": "Patterns persist",
  "C11": "Copies diverge",
  "P14": "One stream each",
  "C12": "My good alone",
  "C13": "Science guides action",
  "C14": "I pursue my good",
  "C15": "The copy pursues his",
  "P15": "I value my experience",
  "P16": "Count a whole life",
  "P17": "Math models relations",
  "P18": "One next state",
  "C16": "No joint duty",
  "P19": "A later self may differ",
  "C17": "My life sets value",
  "D3": "Love, skill, purpose",
  "C18": "Same start, same history",
  "P20": "Control may obligate",
  "C19": "Care may span time",
  "P21": "Forbid worse choices",
  "P22": "Compare all lives",
  "P23": "Minds arise naturally",
  "P24": "I dislike agony",
  "P25": "Pain as a reason",
  "C20": "I ought to maximize",
  "C21": "Effort can fulfill",
  "C22": "Traits may vary",
  "C23": "I avoid the pain",
  "P26": "Duty remains open",
  "C24": "My good comes first",
  "C25": "Evidence guides means",
  "P27": "All seek fulfillment",
  "P28": "Biology may bind",
  "P29": "A beneficial lie",
  "P30": "Others affect me",
  "P31": "Treatment shapes return",
  "P32": "Forecasts are limited",
  "C26": "A possible reason",
  "C27": "I prefer that belief",
  "C28": "Helping can help me",
  "C29": "Cooperation protects",
  "C30": "I favor reliable rules",
  "P33": "Risk rule is open",
  "P34": "I can dull empathy",
  "C31": "I need flourishing",
  "C32": "I support kindness",
  "P35": "I reverse roles",
  "P36": "Freedom helps",
  "P37": "Empathy has benefits",
  "P38": "All may need their best",
  "P39": "Dependence may bind",
  "C33": "Protect later lives",
  "C34": "I support liberty",
  "C35": "Empathy loss costs me",
  "C36": "Scope unsettled",
  "C37": "Each should seek it",
  "P40": "A private gain",
  "D4": "Rule-based egoism",
  "P41": "I project feelings",
  "P42": "Exclusive access",
  "P43": "Nobody is harmed",
  "C38": "I lean toward gain",
  "C39": "Permission unsettled",
  "C40": "I can misread you",
  "C41": "I would enter",
  "C42": "I expect all to enter",
  "C43": "Anyone should enter",
  "P44": "Objectivity under review",
  "P45": "Access may need union",
  "P46": "I count both streams",
  "P47": "Origins are unchosen",
  "P48": "Inputs shape action",
  "P49": "Gaps invite stories",
  "C44": "Care widens with self",
  "P50": "Animal sentience open",
  "C45": "No ultimate freedom",
  "C46": "Advice can matter",
  "C47": "Stories win votes",
  "P51": "AI might feel",
  "P52": "Pain differs from agency",
  "P53": "Desert is weakened",
  "C48": "Identity shapes habits",
  "P54": "Incentives matter",
  "C49": "Other minds possible",
  "C50": "Protect the vulnerable",
  "C51": "Favor repair",
  "P55": "Costs can be hidden",
  "C52": "Votes can mislead",
  "P56": "AI can obey harmfully",
  "C53": "Rights may differ",
  "P57": "Attention pays",
  "C54": "Protect choice",
  "P58": "Reward public aims",
  "C55": "Obedience can fail",
  "P59": "AI needs us less",
  "C56": "Inaction can enable",
  "C57": "Defend free debate",
  "C58": "Direct innovation",
  "P67": "Outcomes take priority",
  "C59": "I favor beneficial AI",
  "C60": "Less reason to help",
  "P60": "AI governs better",
  "P61": "Surrender helps most",
  "C61": "Align public aims",
  "P62": "AI motives differ",
  "C62": "Transfer is uncertain",
  "C63": "AI should then act",
  "P63": "No shared rule yet",
  "P64": "Work can disappear",
  "P65": "Online cues are thin",
  "P66": "We need purpose",
  "P68": "Public space connects",
  "C64": "Projection can err",
  "C65": "Income may fall short",
  "C67": "Contact can correct",
  "C66": "Keep ways to contribute"
};

// These pairs distinguish the scope of two claims, without making one a proof of the other.
const distinctions=[
 ['C7','C10','Persistence of awareness and initial personal identity'],
 ['C17','D3','The standard of goodness and what fulfillment includes'],
 ['C19','C33','Care for my future self and care for future generations'],
 ['C23','C20','A motive for choosing and a duty to maximize'],
 ['C13','P23','Reliance on science and a particular scientific explanation'],
 ['C22','P52','Traits of consciousness and capacities relevant to rights'],
 ['C46','P54','Responsiveness to causes and responsiveness to rewards'],
 ['C55','C60','A system’s objectives and its incentives to cooperate'],
 ['C59','C63','Beneficial disobedience and the special case of AI government']
];
// The reading sequence includes every premise, qualification and conclusion.
const sequence=propositions.filter(n=>n.inputs.length||scope[n.id]);
