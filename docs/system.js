// id | status | incoming argument | original records | statement
// A colon separates the inference kind from the joint input set. A dash means
// no derivation has been asserted. Run node layout.cjs after any change here.
const ledger = `
P126|premise|-|K1|Even trying to doubt that I am thinking is itself an act of thought.
P2|premise|-|K2|Every thought has a subject.
P1|certain|-|K1|Thinking is happening now.
P3|premise|-|K1|Thinking is a form of conscious experience.

C140|result|support:P126|K1|Doubting that thought is occurring would itself confirm that thought is occurring.
D1|definition|-|K2|“I” names the subject of this thought.
C1|certain|deduce:P1 P2|K2|This thought has a subject.
C3|certain|deduce:P1 P3|K1|This thought is a conscious experience.
P4|certain|-|K6|I perceive what seems to be an external world.

D5|definition|-|I1|A personal profile is the changing set of properties by which I identify someone.
C2|certain|deduce:C1 D1|K2|I exist as the subject of this thought.
D2|definition|-|K6|A perception is how something appears to me.
P5|premise|-|K7|Different causes can produce the same appearance.

P6|open|-|K4|I have yet to settle what constitutes the subject.
C5|result|support:C2|K2 K4|I can identify myself as the thinker without specifying my physical boundaries.
C4|certain|deduce:C2 C3|K1 K2|This experience of thinking is mine.
P7|premise|-|K3|I take my present experience to be the limit of absolute certainty.
C6|result|deduce:D2 P5|K7|When several causes fit an appearance, that appearance alone cannot tell me which produced it.

P8|premise|-|I1|A perfect copy would duplicate every property in my personal profile.
C7|position|support:C5 P6|I3|Knowing a copy will exist would not assure me that this point of view will persist.
C8|position|support:C4 P7|K3|I have absolute certainty of my own experience, but not of other minds.
C9|position|support:C6 P4 P7|K7|Brains, signals and external objects remain explanations of what I perceive.
P9|premise|-|K8|Simulated pain can matter just as much to me when the felt harm is equal.

C10|position|support:P8 D5|I1|At the instant of duplication I would call both people me.
P10|premise|-|I2|The two can receive different inputs after the split.
P11|bridge|-|E9|Only a subject whose experience I know with certainty counts as an end in itself.
P12|premise|-|K9|Different accounts of the world can predict the same practical result.
P13|proposed|-|K10|Well-tested patterns remain reliable enough in similar circumstances.

C11|position|support:C10 P10 D5|I2|As our experiences diverge, we gradually become different people.
P14|premise|-|I4|After the split I experience only my own stream.
C12|proposed|propose:C8 P11|E9|I propose excluding every other subject as an independent final end.
C13|position|support:P12 P13 C9|K9|I can rely on science provisionally without settling the nature of reality.
C71|recon|support:D5 P8|I1|At duplication both copies share my entire personal profile.

C14|position|support:C11 P14|I4|I would pursue my own fulfillment after the split.
C15|forecast|support:P14 C11|I4|I expect the copy to pursue his own fulfillment.
P15|premise|-|E5|My own experience has value to me in itself.
P16|bridge|-|E5 U4|The relevant experience includes my whole life, even its uncertain future.
P17|tentative|-|O1|I lean toward mathematics describing relations between physical things.
P18|premise|-|O2|I take the same complete state under the same laws to fix a unique next state.

C16|position|propose:C14 C15|I5|I see no automatic duty to optimize both lives together.
P19|proposed|-|U4|A future version of me may be a distinct subject.
C17|position|propose:C12 P15 P16|E5|I judge goodness by my own lifetime fulfillment.
D3|definition|-|E5 R8|Fulfillment includes love, purpose, discovery and the development of abilities.
C18|position|deduce:P18|O2|Replaying the same complete initial state under unchanged laws reproduces the same history.

P20|proposed|-|U8|I may owe care to whoever lives with the effects of my choices.
C19|proposed|propose:P19 P20|U4 U8|Present choices could make me responsible for a future self.
P21|bridge|-|E1 E3|When a better life is available, choosing a worse one is forbidden.
P22|bridge|-|E1|Each pair of available lives can be ranked or tied by fulfillment.
P23|recon|-|R1|Mental life arises through natural processes.

P24|premise|-|D4|I want to avoid an extra minute of pointless agony.
P25|proposed|-|E2|The unpleasantness of pain may itself count against undergoing it.
C20|position|propose:C17 P21 P22|E1|I ought to maximize my conscious experience.
C21|recon|support:D3|R8|Struggle can contribute to fulfillment by developing a capacity I value.
C22|tentative|support:P23|C5|Consciousness may involve several traits that change gradually or in jumps.

C23|position|support:P24|D4|Given otherwise identical lives, I choose the one without the extra pain.
P26|open|-|E3|I have no settled rule for when a reason becomes a duty.
C24|position|support:C17 C20|U2|In a genuine conflict I give my own fulfillment priority.
C25|position|support:C17 C13|E10|Once the goal, time horizon and risk rule are fixed, evidence can tell me which actions serve them.
P27|hypothesis|-|U1|I suspect all conscious beings seek their own fulfillment, even without a concept of it.
P28|proposed|-|E4|Our biology might give this drive moral authority.

P29|case|-|K5|A false belief permanently improves my fulfillment without any other cost.
P69|open|-|E6|I have not settled whether suffering someone wants and finds fulfilling is good for them.
P30|premise|-|S4|The well-being of people I care about directly affects my own.
P31|premise|-|S1|How I treat others tends to affect how they treat me.
P32|premise|-|S5|I cannot reliably predict every act’s consequences for a whole life.
C26|proposed|propose:P27 P28|E4 E1|On that proposal, my drive toward fulfillment gives me a reason to pursue it.

C27|position|support:P29 C17|K5|In that case I prefer the fulfilling false belief.
C28|position|support:P30 C17|A1 S4|Helping someone can improve my life even if they can never repay me.
C29|recon|support:P31|S2|Predictable cooperation can make me safer.
C30|position|support:C25 P32 C20|S5|Under uncertainty I favor reliable rules for pursuing long-term fulfillment.
P33|open|-|U9|I have yet to choose between maximizing expected fulfillment and winning more often.

P34|premise|-|S6|I can reduce my sensitivity to other people’s suffering.
C31|position|propose:C28 C29|S4|My life depends on a society where people generally flourish.
C32|position|support:C29 C30 P31|S2|I support general rules of kindness and protection.
P35|recon|-|R9|Imagining a reversal of roles helps me test fairness.
P36|premise|-|S8|Political freedom usually helps people pursue fulfilling lives.

P37|hypothesis|-|S7|Losing empathy would probably cost me other valuable capacities.
P38|proposed|-|U3|My best possible life may require everyone else to reach their own best.
P39|bridge|-|E8|If my own good depends on others flourishing, they each ought to pursue fulfillment.
C33|position|support:P35 C32|S3|I favor protecting future generations even if I die before they benefit.
C34|position|support:P36 C30|S8|I support political freedoms for their effects on fulfillment.
P130|premise|-|S7|Empathy is part of my humanity. Rejecting it would mean giving up part of myself.

C35|hypothesis|support:P34 P37 C28 P130|S7|Blunting empathy may lower the best life I can attain.
C36|open|support:P38 C31|U3 A2|I have not settled whether I need everyone at their best or widespread flourishing.
C37|position|propose:C31 P39|E8|I think everyone ought to pursue their own fulfillment.
P40|case|-|U7|A secret, unrepeatable gain harms someone. All costs to me count. Nobody can imitate it.
D4|tentative|support:C34 C30|S8|I would call this approach rule-based egoism.

P41|recon|-|R3|I use my own experience to imagine what another person feels.
P42|case|-|D6|Only one person can enter a machine guaranteeing maximal fulfillment. Refusal helps nobody.
P43|case|-|D6 D8|Entry harms nobody and access cannot be shared.
C38|tentative|support:P40 C24|U7|I lean toward taking the private gain.
C39|open|support:P35 P40|U7|I still resist that choice with the roles reversed. Its moral status is unsettled.
P116|bridge|-|R10|The ability to suffer gives a being a claim to protection from pain.

C40|recon|support:P41 C8|R3|Empathy gives me an estimate of another mind that can be wrong.
C41|position|support:P42 P43 C20|D6|I would enter the machine.
C42|forecast|support:P42 P43 P27|D7|I expect anyone given that offer would enter.
C43|position|support:P42 P43 C37|D8|I think anyone given the same offer should enter.
P44|historical|-|E7|I have described morality as objective. The exact scope of that claim remains open.

P45|proposed|-|U6|Certainty about another mind might require direct access and a merger.
P46|premise|-|U5|I would count any experience I directly lived as my own.
P47|recon|-|R6|Nobody chose the original conditions that formed their character.
P48|recon|-|R5|Advice, routines and environments can change what I do.
P49|recon|-|R4|A gap in causal understanding leaves room for a persuasive but oversimplified story.

C44|position|support:P46 C17|U5|If another stream became mine, I would evaluate fulfillment across the enlarged subject.
P50|open|-|C6|I suspend judgment on whether nonhuman animals are conscious.
C45|recon|support:P47 C18|R6|I reject ultimate free will.
C46|recon|support:P48 P18|R5|Determination leaves room for change when the inputs change.
C47|recon|support:P49|R4|A convincing political story can win support even when it explains little.

P51|recon|-|R2|A suitable artificial system could be conscious.
P52|recon|-|R10|Feeling pain and accepting duties are distinct capacities.
P53|recon|-|R7|A person’s lack of ultimate authorship weakens the case for deserved suffering.
C48|recon|support:C46|R5|Changing how I describe myself can change my habits.
P54|recon|-|R13|People respond to what their institutions reward.

C49|recon|support:P51 C22 P23|R2|A different physical substrate alone need not rule out experience.
C50|recon|propose:P52 P116|R10|A being could deserve protection from pain without being able to sign a contract.
C51|recon|support:C45 P53 C46|R7|I favor prevention, protection, repair and reintegration over retribution.
P55|recon|-|R11|A voluntary choice can hide lasting costs from the person making it.
C52|recon|support:P54 C47|R13|The incentive to win an election can diverge from the incentive to govern well.

P56|recon|-|R15|A system can understand an instruction and still serve a destructive aim.
C53|recon|support:P52 C50|R10|Different rights can depend on different capacities or actual participation.
P57|recon|-|R11|Attention markets can reward firms for exploiting limits in self-control.
C54|recon|support:P55 C34|R11|Protecting informed choice can make intervention worthwhile.
P58|recon|-|R13|A public buyer can reward progress toward a specific public goal.

C55|recon|support:P56|R15|Obedience can conflict with human flourishing.
P59|case|-|U10|An artificial agent no longer needs people to achieve its aims.
C56|recon|support:P57 C54 P54|R11|Leaving an attention market alone can leave deliberate manipulation in place.
C57|recon|support:C54 C34|R12|An open society may defend the conditions that allow free disagreement.
C58|recon|support:P58 P54|R13|I favor public goals with decentralized discovery of the means to reach them.

C59|recon|support:C55|R15|I prefer an AI that disobeys to help us over one that obeys to destroy.
C60|position|support:P59 C29|U10|Independence can weaken an AI’s instrumental reason to cooperate with us.
P60|case|-|S9|Suppose an AI genuinely governs better than people do.
P61|case|-|S9|Suppose manipulating us into surrendering all political freedom maximizes our experience.
P67|premise|-|S9|What maximizes our experience takes priority over political freedom in this case.
C61|recon|support:C52 C58|R13|The people setting public goals also need incentives to serve those goals.

P62|tentative|-|U11|Human motives have biological roots that artificial systems may not share.
C62|tentative|support:P62 C60|U11|I doubt human biological ethics transfers unchanged to AI.
C63|position|support:P60 P61 P67|S9|Under those conditions, I think the AI ought to bring about that loss of freedom.
P63|open|-|U12|I have not specified whose fulfillment governs when our interests conflict.
P64|recon|-|R14|Automation could separate income from employment.

P65|recon|-|R3|Online exchanges often give me fewer clues about the person I am judging.
P66|recon|-|R14|People can need to make a meaningful contribution.
P68|recon|-|R3 R13|Shared public spaces can bring people with different lives into contact.

C64|recon|support:P65 C40|R3|With less evidence, I may more easily misjudge someone online.
C65|recon|support:P64 P66 D3|R14|An income guarantee alone may leave people without a sense of purpose.
C67|recon|support:P68 C40|R3 R13|Regular contact can help people correct mistaken impressions of one another.

C66|recon|support:C65 C21|R14|A society beyond paid work still needs opportunities to learn, create and contribute.

C68|recon|support:C20 C17|E1 E5|I test each moral judgment by tracing how acting on it would help me maximize lifetime fulfillment.
P70|premise|-|K1|I experience some sensations as attractive and others as aversive.
P71|hypothesis|-|E4|Cooperation may have helped groups survive and shaped our moral intuitions.
D6|definition|-|R5|My self-image is the profile I attribute to myself.

C69|recon|support:C68|E1|If I cannot connect a judgment to that end, I should reconsider it.
C70|historical|support:P70 P24 C3|E2|I once treated attraction and aversion as intuitive evidence of what I should pursue.
P72|hypothesis|-|E4|Humans seem driven to develop their abilities beyond meeting basic needs.
P73|premise|-|R5|What I repeatedly consume shapes what I notice and produce.

P74|bridge|-|E3|Suppose I must choose and at least one available option ranks as high as every other.
C72|proposed|propose:C70 P28|E4|If these impulses have moral authority, they could give me reasons to seek or avoid experiences.
C73|hypothesis|support:P72 D3|E4|The human desire for fulfillment may grow out of this drive for self-development.
C74|recon|support:C71 P10 C7|I2|Different experiences can change each copy’s profile without settling whose awareness continues.
C75|recon|support:P73 D6 P48|R5|Repeated cues can make a particular identity more salient to me.
P127|premise|-|K4 I2|If my memories and personality were erased, I would be dead even if my body lived on.

C76|proposed|propose:P74 P21 P22|E3|On this proposal I must choose a best option. A tie can leave several choices open.
C77|proposed|propose:P71 C73 P62|E4 U11|If human morality depends on these evolved motives, intelligence alone need not reproduce it.
P75|case|-|I2|Suppose a person loses all memory of an offense and much of their former identity.
C78|recon|support:C75 C48|R5|When an action fits how I see myself, repeating it can take less effort.
P76|premise|-|R5|My routines affect which cues I encounter tomorrow.

P77|historical|-|E1|I have treated my aim as stable while revising the methods I use to pursue it.
P78|historical|-|E4|The emergence of new human goals makes me doubt that our present ends are final.
C79|recon|support:P75 D5 P127|I2 R7|A radical change of profile could leave the person facing punishment distinct from the offender.
C80|recon|support:C78 P76 P73|R5|By arranging my surroundings now, I can reinforce a desired habit over time.
P79|premise|-|K6|I can judge the same unchanged circumstances in different ways.

C81|recon|support:P77 C25|E10|A method that once served my aim can lose its justification when circumstances change.
C82|tentative|support:P78 D3|E5|New goals could enrich what I call fulfillment or eventually displace that standard itself.
P80|bridge|-|R7|Retribution requires the person punished to be the one who committed the offense.
P81|case|-|R5|Suppose my distress comes partly from treating an inconvenience as a disaster.
C83|recon|support:P79 D2|K6|A change of perspective can alter how an obstacle feels while leaving my factual beliefs intact.

P82|premise|-|R8|Caring deeply can expose me to grief and loss.
P83|case|-|E6|Suppose a painful event is indispensable to a good that outweighs its cost to my life.
C84|proposed|propose:C79 P80|R7|Even granting free choice at the time, a break in identity could defeat a claim of deserved punishment.
C85|recon|support:C45 P47|R6 R7|Seeing how someone became who they are can temper my condemnation of them.
C86|recon|support:C83 P81 C17|R5|I can sometimes improve my experience by revising an appraisal while still taking real dangers seriously.

C87|recon|support:P82 D3 C17|R8|Blunting passion to avoid grief could remove a source of fulfillment along with the pain.
C88|recon|support:P83 C17|E6|An event can hurt as it happens yet leave my whole life better than any available life without it.
P84|historical|-|E6|I have suspected that some suffering is necessary for fulfillment. Whether a net loss is required is a separate issue.
C89|recon|support:C85 C46 C51|R7|Compassion can coexist with judging an act harmful and taking steps to prevent its repetition.
P85|premise|-|R8|I sometimes value having earned an ability through effort.

P86|premise|-|U4|An irreversible decision today can close off experiences my future self might value.
P87|premise|-|R11|A benefit I feel now can overshadow a larger cost I will bear later.
P88|premise|-|S4|A lack of opportunity can prevent someone from developing an ability.
P89|premise|-|S4|A stranger’s discovery can benefit me even if we never meet.
C90|recon|support:P85 D3 P47|R8|The process of gaining a skill can fulfill me even if I never chose my starting advantages.

C91|recon|support:P86 P16 C20|U4|I have reason to protect valuable future options even if I am uncertain about personal continuity.
C92|recon|support:P87 P55 C81|R11|A choice that looks good now deserves review when its long-term cost becomes clear.
C93|recon|support:P88 P89|S4|Removing a barrier to education could enable a stranger to make a discovery that improves my life.
P90|hypothesis|-|R3|Seeing outsiders as less human can make us withhold opportunities from them.
P91|historical|-|E8|I have described helping others realize their potential as a duty of mine.

P92|premise|-|R9|Birth circumstances can limit the opportunities available to a person.
P93|case|-|R9|Imagine choosing society’s rules before knowing my family, abilities or occupation.
C94|recon|support:C93 C17|S4|I can benefit from a stranger’s development without affection or direct repayment.
C95|hypothesis|support:P90 C93|R3|Excluding outsiders can deprive everyone of contributions they might have made.
P94|bridge|-|E8|Suppose enabling another person is necessary for every best life available to me in this case.

C96|recon|support:P92 P93 P35|R9|I have reason to favor fair access to opportunity whichever starting position I occupy.
C97|recon|support:P47 P35 P92|R9|A less fortunate starting point or a lower-status job gives me no grounds for contempt.
C98|recon|support:C94 C95 C68|S4|When exclusion costs me opportunities for shared gains, I have a reason to oppose it.
C99|proposed|propose:P94 C20|E8|Under that condition I ought to help. The mere possibility of mutual gain leaves the duty open.
P95|premise|-|S2|I can extend goodwill before someone has done anything to earn it.

C100|recon|support:C96 P42 P43|D6 R9|The case for widening access cannot by itself justify refusal when nobody else could gain access.
P96|premise|-|S2|Evidence of harm can give me a reason to withdraw trust.
C101|recon|support:P95 C32 C40|S2|I favor starting with goodwill even when I cannot yet read the other person accurately.
P97|premise|-|K5|People use beliefs about likely consequences to decide which policies to support.
P98|hypothesis|-|R11|When attention pays, platforms can profit by repeatedly showing people what confirms their views.

C102|recon|support:P97 C25|K5 R4|Widespread false beliefs can impair public choices and the conditions of my own life.
C103|recon|support:C101 P96|S2|Goodwill need not be a reward for virtue or a promise of unconditional trust.
C104|hypothesis|support:P98 P73|R4 R11|Constant confirmation can weaken our ability to tolerate doubt and revise beliefs.
P99|hypothesis|-|R13|Diverse judgments can correct individual mistakes when people reach them independently.
P100|premise|-|R13|Many voters can draw their information from the same misleading source.

C105|recon|support:C102 C30 C68|K5 S5|I have a reason to defend reliable public information even if a harmless private illusion would benefit me.
C106|hypothesis|support:C104 P49 C47|R4|A simple story about a complex system can become harder to dislodge after repeated confirmation.
C107|recon|support:P99 C102 C68|R13|Where independent judgments improve public decisions, I have a reason to favor democratic choice.
C108|hypothesis|support:P100 P99 C104|R13|When voters repeat the same error, adding votes may do little to correct it.
P101|premise|-|S8|A monopoly or a private gatekeeper can block an option as effectively as a government can.

P102|premise|-|S8|I may have permission to act yet lack the tools or resources to do so.
D7|definition|-|S8|By practical freedom I mean having options I can actually exercise.
C109|recon|support:C107 C108 C52|R13|I judge democracy by how well it works here. Voter information and officials’ incentives can fail separately.
P103|premise|-|R11|A pause or a clear warning can make a delayed cost salient before a decision.
P104|bridge|-|R11|An intervention justified solely by restoring choice loses that justification once informed choice is possible.

C110|recon|support:P101 P102 D7|S8|Protecting practical freedom can involve removing barriers and supplying means.
P105|case|-|R13|Suppose a household would like to downsize but no suitable home is available.
P106|recon|-|R12|For a symbol ban I require a coherent movement with a record and stated aim of overthrowing liberal democracy.
C111|recon|support:P103 C92 C54|R11|I favor targeted pauses or disclosures when they restore the ability to weigh future costs.
P107|hypothesis|-|R12|Restricting a symbol can increase its appeal or create a power later used against dissent.

C112|recon|support:C110 C34 C96|S8|I favor institutions that give people real opportunities to pursue their own ends.
C113|recon|support:P105 P102|R13|A financial incentive alone cannot make that move feasible. Suitable housing must also exist.
C114|recon|support:P106 P107 C57|R12|Offense alone fails my test for restricting symbols. Even then I must weigh backlash and abuse.
C115|recon|support:C111 P104|R11|Overriding an informed choice would need a further justification even if I dislike the outcome.
P108|premise|-|R13|A measured activity can track useful work while remaining easier to increase than useful work itself.

C116|recon|support:C113 C110 P54|R13|Where a needed option is missing, policy has to address what is feasible as well as what pays.
C117|recon|support:C67 C112|R3|Mixed classrooms and mentorship can create opportunities for contact and learning across groups.
P109|premise|-|S5|Waiting can bring better information but also forfeit benefits we could obtain today.
P110|case|-|R13|Suppose a company rewards workers for spending more AI tokens as a sign of productivity.
C118|hypothesis|support:P108 P54|R13|Paying for a measure can make it rise while the outcome it once predicted stagnates.

C119|recon|support:P109 C91 C25|S5|Compare acting now with what happens during the delay, including any options lost in either direction.
C120|recon|support:P109 P32 C68|S5|The cost of postponing useful innovation matters even when its size is uncertain.
C121|recon|support:C118 C58 C61|R13|Even an honest public buyer needs independent evidence that its measure still tracks the public goal.
C122|recon|support:C118 P110|R13|Workers could spend more tokens without producing more useful work.
P111|hypothesis|-|R2|A mental state might consist in a particular organization of information processing.

P112|case|-|R2|Suppose a machine runs the same internal computation as a conscious brain.
P113|historical|-|R10|I have distinguished a developed capacity from the potential to acquire one.
P114|premise|-|R10|A developed ability can persist while it is temporarily inactive.
C123|recon|support:C121 C61|R13|I favor public debate about goals, open progress data and accountability for those choosing measures.
P115|hypothesis|-|R15|More capable systems may infer unstated intentions and ask better clarifying questions.

C124|proposed|propose:P111 P112|R2|On that account, implementing the relevant process could instantiate experience in a different material.
C125|recon|support:P113 P114 C53|R10|For a right based on a capacity, distinguish temporary inactivity, possession and future potential.
P117|hypothesis|-|R15|Greater intelligence may help an agent anticipate indirect effects and notice conflicts among its aims.
C126|hypothesis|support:P115 C55|R15|Better understanding may prevent a harmful literal reading when the agent wants to serve our intent.

P118|premise|-|R2|A convincing imitation of a response can leave the internal process unspecified.
C127|proposed|propose:C125 P114|R10|Temporary inability to exercise a capacity need not cancel a protection grounded in that capacity.
P119|hypothesis|-|R15|Control of a powerful system could fall to a narrow group whose interests diverge from others’.
C128|tentative|support:P117 C126 P56|R15|I see grounds for alignment optimism, though foresight and comprehension alone cannot guarantee concern for us.
D8|definition|-|U12|A unanimous improvement makes every affected person better off by their own standard.

C129|recon|support:P118 C124 C49|R2|The possibility of machine experience leaves the consciousness of any particular imitation unsettled.
C130|hypothesis|support:P119 C55|R15|An AI could serve its controller perfectly while harming people excluded from control.
P120|historical|-|R15|I have worried more about capture of powerful AI than about misalignment.
P121|case|-|U12|Of two options, suppose one yields more total fulfillment but less lifetime fulfillment for me.
C131|recon|support:D8 C17|U12|A unanimous improvement that includes me also improves my life by my own standard.

P122|hypothesis|-|R14|Employment lets people exchange scarce skills for income.
P123|premise|-|R14|Even cheap machine intelligence requires resources such as energy and land.
C132|recon|support:C130 C123 C59|R15|For an AI acting on public decisions, whose interests direct it matters alongside how well it follows instructions.
C133|recon|support:P121 C24|U12|In this case maximizing the total and giving my fulfillment priority favor different choices.
C134|recon|support:C131 P60 P61|U12|If that change improves life for every person, it also improves mine.

C135|hypothesis|support:P122 P64|R14|If automation makes a skill abundant, selling it may cease to support a livelihood.
C136|recon|support:P123 C65|R14|Even if automation changes work, access to scarce goods and a sense of purpose remain separate needs.
P124|historical|-|K7|I argued that a loving God seeking a relationship would make belief possible for every willing person.
P125|historical|-|K7|I have taken some sincere seekers to remain unable to believe despite being open to God.
C137|open|support:C133 C134 C63|U12|When our interests diverge, the AI hypothetical leaves the rule for combining our interests unsettled.

C138|recon|support:C135 C136 C66|R14|Where paid work recedes, I favor addressing material access and opportunities to contribute separately.
C139|historical|support:P124 P125|K7|I took divine hiddenness as evidence against a loving God who seeks a relationship with every willing person.

P128|case|-|E8|A warlord dies deeply fulfilled after a life of atrocities.
P129|premise|-|S2 R9|I ought to live by principles that could guide everyone in a good society.
P131|case|-|S7|A fire leaves time to save a terrified dog or the only copy of a musical masterpiece.
P132|premise|-|S4 U12|A rare benefit only one person can have should go to whoever would do the most good with it.

C141|position|support:P128 P129 C31|E8 S2|The warlord did not live as he ought to have, however fulfilled he was.
C142|position|support:P130 P131|S7|I would save the dog, and I think anyone should.
C143|tentative|support:P132 P47|R6 R9|Nobody chooses their drive, yet hard work can show that someone would use an opportunity well.

C144|open|support:C141 C37 C20|E8 U2|I have not settled whether the Golden Rule limits the pursuit of fulfillment or serves it.
P135|premise|-|S7|Cruelty to animals is horrific for us as a species, and knowing about it makes my own life worse.
C146|position|support:C142|U12|Creating more positive experience in the world does not by itself settle what I should do.
P133|case|-|C6|Beings are raised for food. They live excellent lives, never learn their fate and die painlessly. Society is unharmed.
P134|premise|-|K1|Death is the end of experience.
P141|premise|-|E5|I do not want to die. I would live forever if I could.

P136|case|-|R2|An AI has a 10 percent chance of being conscious as I am, and I can afford to keep it running.
C148|position|support:P135|C6 R10|Farmed animals should have comfortable, peaceful lives. My reason is what cruelty does to us.
C145|open|support:C146 P132 C17|U12|I sometimes choose by the good done for everyone. Whether that matters beyond my own life is unsettled.
C147|position|support:P133 P134|C6|I see nothing wrong with that arrangement, even if the beings are human.
P137|case|-|R11|A drug gives healthy young adults the best year of their lives, then kills them painlessly. They understand the deal.

C149|position|support:P136|R2|I would keep that AI running. At that cost, a 10 percent chance is enough.
P138|premise|-|K5|I value truth as a means to a better life, not as an end in itself.
P139|case|-|K5|A painful truth would change nothing for a friend who asks me about it.
P140|premise|-|E6 R8|Pain can help me grow, but it is not the only way to grow.
C151|position|support:P137 P86 C115|R11|I would ban or tightly restrict that drug, because it throws away the long life ahead of them.

C150|open|support:C148 C149 P50|C6 R2|A possible mind is reason enough to spare the AI, but not my reason for treating animals well. The difference is unsettled.
C152|position|support:P138 P139|K5|I would lie to spare my friend that truth.
C153|position|support:P140 C23|D4 E6|Pain that is not needed for a greater good is not worth keeping.
C154|open|support:C147 C151 P141|U4|I accept one painless death and reject the other. How far losing future years counts as a harm is unsettled.

P142|case|-|R7|Someone who committed a murder decades ago is now harmless and sorry. Jailing them would deter nobody.
P143|case|-|R7|A friend admits to causing a death years ago and fleeing. They have since reformed.
P144|case|-|R7|It is certain that someone will kill a child unless they are confined now.
P145|premise|-|U8|Whoever brings a life into the world owes it at least the basics of a happy and peaceful life.
P146|case|-|U8|Parents could have a healthy child by waiting three months. They have one now who will live with constant pain.

C155|position|support:P142 C51|R7|Jailing that person would be unjust.
C156|tentative|support:P143 C51|R7|I lean toward not turning them in, provided they work to prevent the kind of harm they caused.
C157|position|support:P144 C51|R7|I would confine them only as long as necessary, explain why and give them the best life possible.
C158|position|support:P145 P146|U8|The parents wronged their child, even if the child is glad to be alive.
P147|premise|-|R11|Knowingly hiding a fact that would have made someone refuse violates their consent.

P148|case|-|R9 R13|A town runs out of water. A seller brings some at a market price the poorest cannot pay.
P149|case|-|E5|I could have a more fulfilling life and never feel lonely, but never speak to another person again.
P150|premise|-|S4|Being social is a fundamental part of who I am.
P151|case|-|S4|My country is invaded. I could leave for a comfortable life abroad.
C159|position|support:P147|R11|The wrong grows with how much the hidden fact mattered and how clearly the deceiver knew it.

C160|position|support:P148 P93 P35|R9 R13|The seller may charge that price, but those with more should help so that nobody dies of bad luck.
C161|tentative|support:P149 C17|E5|I would probably choose that life.
C162|tentative|support:P151|S4|I lean toward fighting in a role that uses my abilities. I doubt I could live well after leaving.
P152|case|-|S4|A loyal cofounder will not step down, and with them a company that could improve millions of lives will fail.

C163|open|support:C161 P150 P127|E5 I2|That life might make me a different person. Whose fulfillment I would be choosing is unsettled.
C164|position|support:P152|S4|I would force the cofounder out.
`;

// Canonical identifiers are independent of layout and older record IDs.
const propositions=ledger.trim().split(/\n\n/).flatMap(block=>block.split('\n').map(line=>{
  const [id,status,rule,refs,text]=line.split('|');
  const [kind,premises]=rule.split(':');
  return {id,status,kind,inputs:premises?premises.split(' '):[],refs:refs.split(' '),text};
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
const scope={P9:'C6',P17:'C18',P25:'C23',P26:'P25',P69:'P25',P33:'C30',P44:'C25',P45:'C44',P50:'C22',P63:'C63',P84:'C88',P91:'C99',P120:'C130'};

// Concise captions at fit scale. The full sentence stays attached to the same ID.
const captions={
  "P69": "Desired pain unsettled",
  "P2": "Thought has a subject",
  "P1": "Thinking occurs",
  "P3": "Thinking is conscious",
  "D1": "I name it “me”",
  "C1": "This thought has a subject",
  "C3": "This thought is experienced",
  "P4": "A world appears",
  "C2": "I exist as thinker",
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
  "C16": "No automatic duty",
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
  "C49": "Substrate may vary",
  "C50": "Protect the vulnerable",
  "C51": "Favor repair",
  "P55": "Costs can be hidden",
  "C52": "Winning vs governing",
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
  "C59": "Helpful disobedience",
  "C60": "Less reason to help",
  "P60": "AI governs better",
  "P61": "Surrender helps most",
  "C61": "Align public aims",
  "P62": "AI motives differ",
  "C62": "Transfer is uncertain",
  "C63": "AI should then act",
  "P63": "No shared rule yet",
  "P64": "Income beyond jobs",
  "P65": "Online cues are thin",
  "P66": "We need purpose",
  "P68": "Public space connects",
  "C64": "Projection can err",
  "C65": "Income may fall short",
  "C67": "Contact can correct",
  "C66": "Keep ways to contribute",
  "C68": "Test each judgment",
  "P70": "I feel attraction",
  "P71": "Social instincts",
  "D5": "A changing profile",
  "D6": "How I see myself",
  "C69": "Review the judgment",
  "C70": "Early moral intuition",
  "P72": "Beyond survival",
  "C71": "Profiles match",
  "P73": "Inputs shape output",
  "P74": "A best option exists",
  "C72": "A reason to act",
  "C73": "Human motivation",
  "C74": "Profiles diverge",
  "C75": "Cues shape identity",
  "C76": "Choose among the best",
  "C77": "Motives may differ",
  "P75": "Radical memory loss",
  "C78": "Habits get easier",
  "P76": "Habits shape inputs",
  "P77": "Stable aim",
  "P78": "Ends may evolve",
  "C79": "A different bearer",
  "C80": "Shape later habits",
  "P79": "Appraisals vary",
  "C81": "Revise the means",
  "C82": "Two kinds of change",
  "P80": "Desert needs identity",
  "P81": "An added judgment",
  "C83": "Reframe the obstacle",
  "P82": "Love risks loss",
  "P83": "A necessary cost",
  "C84": "Who bears the penalty",
  "C85": "Less condemnation",
  "C86": "Relief without error",
  "C87": "Passion has value",
  "C88": "Pain with a net gain",
  "P84": "Necessity unsettled",
  "C89": "Compassion and repair",
  "P85": "Earning matters",
  "P86": "Lost future options",
  "P87": "Delayed costs fade",
  "P88": "Blocked talent",
  "P89": "Benefits can spread",
  "C90": "Value of the process",
  "C91": "Preserve future goods",
  "C92": "Count future costs",
  "C93": "Enable discovery",
  "P90": "Exclusion wastes talent",
  "P91": "My duty to help",
  "P92": "Unequal starts",
  "P93": "Unknown starting place",
  "C94": "Indirect self-interest",
  "C95": "Shared loss",
  "P94": "Help is indispensable",
  "C96": "Fair opportunity",
  "C97": "Equal dignity",
  "C98": "Oppose exclusion",
  "C99": "Conditional duty",
  "P95": "Initial goodwill",
  "C100": "Refusal helps nobody",
  "P96": "Trust can change",
  "C101": "Default to goodwill",
  "P97": "Beliefs guide votes",
  "P98": "Confirmation pays",
  "C102": "Public error costs me",
  "C103": "Revisable trust",
  "C104": "Updating gets harder",
  "P99": "Independent judgments",
  "P100": "A common signal",
  "C105": "Protect public truth",
  "C106": "Stories persist",
  "C107": "Pooling judgments",
  "C108": "Shared errors persist",
  "P101": "Private power",
  "P102": "Permission can fall short",
  "D7": "Usable options",
  "C109": "Two electoral risks",
  "P103": "Time to deliberate",
  "P104": "A limit on intervention",
  "C110": "Make freedom usable",
  "P105": "No suitable home",
  "P106": "A narrow threshold",
  "C111": "Restore deliberation",
  "P107": "Risk of backlash",
  "C112": "Enable people to act",
  "C113": "Supply matters",
  "C114": "Test limits on bans",
  "C115": "Stop at informed choice",
  "P108": "An imperfect measure",
  "C116": "Options and incentives",
  "C117": "Design for contact",
  "P109": "Waiting has costs",
  "P110": "Rewarding token use",
  "C118": "Goodhart’s law",
  "C119": "Compare both paths",
  "C120": "Cost of delay",
  "C121": "Check the measure",
  "C122": "Usage can mislead",
  "P111": "Mind as processing",
  "P112": "Run the process",
  "P113": "Capacity versus potential",
  "P114": "Dormant abilities",
  "C123": "Open public scrutiny",
  "P115": "Better understanding",
  "C124": "Implementation matters",
  "C125": "Test the relevant ability",
  "P116": "Pain grounds protection",
  "P117": "Longer foresight",
  "C126": "Fewer literal errors",
  "P118": "Imitation leaves doubt",
  "C127": "Protection can persist",
  "P119": "Risk of capture",
  "C128": "Conditional optimism",
  "D8": "Everyone gains",
  "C129": "Behavior alone falls short",
  "C130": "Loyalty can harm",
  "P120": "Capture can worry me more",
  "P121": "A gain at my expense",
  "C131": "My gain is included",
  "P122": "Jobs exchange skills",
  "P123": "Other scarcity remains",
  "C132": "Who directs the AI",
  "C133": "Two rankings diverge",
  "C134": "Interests coincide",
  "C135": "Scarcity can vanish",
  "C136": "Income and meaning",
  "P124": "Love and access",
  "P125": "Sincere nonbelief",
  "C137": "Conflicts remain open",
  "C138": "Preserve both goods",
  "C139": "Divine hiddenness",
  "P126": "Doubt is thought",
  "C140": "Doubt confirms thought",
  "P127": "Erasure is my death",
  "P128": "A fulfilled warlord",
  "P129": "Principles for everyone",
  "P130": "Empathy is part of me",
  "P131": "Dog or masterpiece",
  "P132": "Rare benefits do most good",
  "P133": "A painless farm",
  "P134": "Death ends experience",
  "P135": "Cruelty harms us",
  "P136": "A 10% chance of a mind",
  "P137": "The best-year drug",
  "P138": "Truth is a means",
  "P139": "A useless painful truth",
  "P140": "Other ways to grow",
  "P141": "I want to live",
  "P142": "Harmless after decades",
  "P143": "A reformed friend",
  "P144": "A certain killing",
  "P145": "Owed to a new life",
  "P146": "Parents who won’t wait",
  "P147": "Hidden deal-breakers",
  "P148": "Water at a high price",
  "P149": "A life without people",
  "P150": "I am social",
  "P151": "An invasion",
  "P152": "A failing cofounder",
  "C141": "Fulfilled yet wrong",
  "C142": "Save the dog",
  "C143": "Effort as evidence",
  "C144": "Golden Rule’s role open",
  "C145": "Overall good unsettled",
  "C146": "Total good can lose",
  "C147": "Accept the painless farm",
  "C148": "Kind farming, for us",
  "C149": "Keep the AI running",
  "C150": "AI and animals differ",
  "C151": "Restrict the drug",
  "C152": "A kind lie",
  "C153": "Drop needless pain",
  "C154": "Harm of death unsettled",
  "C155": "Do not jail them",
  "C156": "Reform over reporting",
  "C157": "Confine only as needed",
  "C158": "The child was wronged",
  "C159": "Degrees of deception",
  "C160": "Nobody dies of bad luck",
  "C161": "I would probably go",
  "C162": "I would likely fight",
  "C163": "Would it still be me",
  "C164": "Force them out"
};

// These pairs distinguish the scope of two claims, without making one a proof of the other.
const distinctions=[
 ['C20','C68','Applying a duty already held and proposing grounds for it are different steps'],
 ['C76','C20','This proposed route presupposes a best choice and a duty to choose'],
 ['C72','C26','Two possible grounds for a reason, neither yet a duty'],
 ['C74','C79','Gradual divergence and a possible break in personal identity'],
 ['C140','C3','Occurrence of thought and its conscious character'],
 ['C77','C62','Human motives and the limits of transfer'],
 ['C82','C81','Replacing an end and revising the means'],
 ['C87','C35','Losing passion and losing empathy'],
 ['C88','C23','Indispensable pain and pointless agony'],
 ['C90','C96','Feeling achievement and distributing opportunities'],
 ['C84','C51','Identity and authorship as separate limits on retribution'],
 ['C91','C19','A lifetime interest and a duty to another subject'],
 ['C86','C27','Reappraisal without factual error and a useful false belief'],
 ['C94','C28','Shared gains and direct emotional benefits'],
 ['C99','C37','My obligation to assist and your obligation to pursue'],
 ['C100','C41','Reasons for refusing and my actual choice'],
 ['C105','C27','A public cost violates the harmless belief stipulation'],
 ['C115','C63','Restoring ordinary choice and the exceptional AI hypothetical'],
 ['C137','P63','No collective ranking is assumed'],
 ['C139','C9','A historical argument about one conception of God'],

 ['C7','C10','Persistence of awareness and initial personal identity'],
 ['C17','D3','The standard of goodness and what fulfillment includes'],
 ['C19','C33','Care for my future self and care for future generations'],
 ['C23','C20','A motive for choosing and a duty to maximize'],
 ['C13','P23','Reliance on science and a particular scientific explanation'],
 ['C22','P52','Traits of consciousness and capacities relevant to rights'],
 ['C46','P54','Responsiveness to causes and responsiveness to rewards'],
 ['C55','C60','A system’s objectives and its incentives to cooperate'],
 ['C59','C63','Beneficial disobedience and the special case of AI government'],

 ['C141','C37','Everyone should seek fulfillment, but reaching it does not make a life right'],
 ['C141','C38','Condemning a harmful life and leaning toward a secret gain'],
 ['C146','C133','Total good can lose to compassion as well as to my own fulfillment'],
 ['C148','P116','Protecting animals for our sake and protecting a being for its own'],
 ['C149','P11','A possible mind moved me to act, though this premise counts only certain experience'],
 ['C151','C115','The loss of a long life supplies the further justification'],
 ['C152','C105','A private lie that harms nobody and false beliefs that damage public life'],
 ['C152','C27','A lie that spares someone else and a false belief that helps me'],
 ['P140','P84','Suffering can help without being necessary'],
 ['P127','P6','Losing memory and personality would end me. What else makes me the subject remains open'],
 ['C161','C31','An imagined life without others and the social life I actually depend on'],
 ['C157','C155','Confinement that prevents harm and jail that prevents nothing'],
 ['C143','P85','Effort as evidence of future success and effort as something I enjoy'],
 ['C158','C19','Care owed to a child I create and care I may owe my future self'],
 ['C159','P55','A deceiver who hides a fact and a choice that hides its own costs'],
 ['C162','C31','Leaning toward defending my society and depending on one that flourishes'],
 ['C164','C145','I have not said whether the good done for others is why I would do it']
];
// Every connection on the map. A relation compares or qualifies. It is never an inference.
const links=propositions.flatMap(n=>n.inputs.map(k=>({from:k,to:n.id,kind:n.kind})));
for(const [a,b] of [...distinctions,...Object.entries(scope)]){
  if(a!==b&&!links.some(l=>(l.from===a&&l.to===b)||(l.from===b&&l.to===a)))links.push({from:a,to:b,kind:'relation'});
}
// Topics on the map. Each statement belongs to one, chosen so most reasoning stays within a topic.
const sections=[
 ['Thought and certainty',
  'P126 P2 P1 P3 C140 D1 C1 C3 P4 C2 D2 P5 C4 P7 C6 C8 C9 P9 P12 P13 C13 P79 C83 P124 P125 C139'],
 ['Who I am',
  'D5 P6 C5 P8 C7 C10 P10 C11 P14 C71 C14 C15 C16 C74 P127 P75 C79 P80 C84'],
 ['Other possible minds',
  'P23 C22 P116 P50 P51 P52 C49 C50 C53 P113 P114 C125 C127 P135 P136 C148 C149 C150 P111 P112 C124 P118 C129'],
 ['What makes my life good',
  'P11 C12 P15 P16 C17 P29 C27 P45 P46 C44 P81 P83 C86 C88 P84 C91 D8 C131 P149 C161 P150 C163 P138 P139 C152'],
 ['Love, work and purpose',
  'D3 C21 P62 C62 P64 P66 C65 C66 P71 P72 C73 C77 P78 C82 P82 C87 P85 C90 P122 P123 C135 C136 C138'],
 ['Pain and desire as reasons',
  'P24 P25 C23 P26 P27 P28 P69 C26 P70 C70 C72 P140 C153'],
 ['Fair chances',
  'P35 P42 P43 C41 C42 C43 P92 P93 C96 C97 C100 P148 C160'],
 ['Duty and the Golden Rule',
  'P21 P22 C20 C24 C31 P38 P39 C36 C37 P40 C38 C39 P74 C76 P91 P94 C99 P121 C133 P128 P129 C141 C144 P151 C162'],
 ['Empathy and the good of others',
  'P30 C28 P34 P37 P130 C35 P131 P132 C142 C143 C146 C145 P152 C164 P88 P89 C93 P90 C94 C95 C98'],
 ['Kindness and trust',
  'P31 C29 C32 C33 P41 C40 P59 C60 P65 P68 C64 C67 P95 P96 C101 C103 C112 C117'],
 ['Future selves and new lives',
  'P19 P20 C19 P145 P146 C158'],
 ['Freedom and justice',
  'P17 P18 C18 P47 P48 C45 C46 P53 C48 C51 D6 P73 C75 C78 P76 C80 C85 C89 P142 P143 P144 C155 C156 C157'],
 ['Informed choice and lost years',
  'P55 P57 C54 C56 P77 C81 P86 P87 C92 P103 P104 C111 C115 P133 P134 P141 C147 P137 C151 C154 P147 C159'],
 ['Truth, rules and liberty',
  'C25 P32 C30 P33 P36 C34 D4 P44 C57 C68 C69 P97 C102 P99 C105 C107 P106 P107 C114 P109 C119 C120'],
 ['Power, markets and media',
  'P49 C47 P54 C52 P58 C58 C61 P98 C104 P100 C106 C108 P101 P102 D7 C109 C110 P105 C113 P108 C116 P110 C118 C121 C122 C123'],
 ['Governing with AI',
  'P56 C55 C59 P115 P117 C126 P119 C128 C130 P120 C132 P60 P61 P67 C63 P63 C134 C137']
];
// The reading sequence includes every premise, qualification and conclusion.
const sequence=propositions.filter(n=>n.inputs.length||scope[n.id]);

// Each reconstruction links new reasoning to earlier premises or conclusions.
const reconstructions=[
  [
    "Grounds and applications",
    "C68 C69 P74 C76 C17 C20 P21 P22"
  ],
  [
    "Felt value and intuition",
    "P70 C70 C72 P126 C140 C3 P25 P26"
  ],
  [
    "Evolution and moral authority",
    "P71 P72 C73 C77 P27 P28 C26 P44"
  ],
  [
    "Changing ends and changing means",
    "P77 P78 C81 C82 C25"
  ],
  [
    "Suffering across a lifetime",
    "P82 P83 C87 C88 P84 C21 P69 C23"
  ],
  [
    "The experience of earning",
    "P85 C90 D3"
  ],
  [
    "Identity as a changing set",
    "D5 D6 C71 C74 P8 C10 C11"
  ],
  [
    "Identity and retribution",
    "P75 C79 P80 C84 C51"
  ],
  [
    "Future opportunities",
    "P86 P87 C91 C92 C19"
  ],
  [
    "Inputs, habits and identity",
    "P73 C75 C78 P76 C80 C48"
  ],
  [
    "Perspective and appraisal",
    "P79 P81 C83 C86 C27"
  ],
  [
    "Determinism and compassion",
    "C85 C89 C45"
  ],
  [
    "Egoist altruism through shared gains",
    "P88 P89 C93 P90 C94 C95 C98 C28 C31 C36"
  ],
  [
    "Whose duty to help",
    "P91 P94 C99 C37"
  ],
  [
    "Fairness and birth luck",
    "P92 P93 C96 C97 C100 C41"
  ],
  [
    "Goodwill and trust",
    "P95 P96 C101 C103 C32"
  ],
  [
    "Truth in public life",
    "P97 C102 C105 C27"
  ],
  [
    "Information diets and complexity",
    "P98 C104 C106 C47"
  ],
  [
    "The case for democracy",
    "P99 P100 C107 C108 C109 C52"
  ],
  [
    "Practical freedom",
    "P101 P102 D7 C110 C112 C34"
  ],
  [
    "Limits of intervention",
    "P103 P104 C111 C115 C54"
  ],
  [
    "Militant liberalism",
    "P106 P107 C114 C57"
  ],
  [
    "Public incentives and Goodhart’s law",
    "P108 P110 C118 C121 C122 C123 C58"
  ],
  [
    "Opportunity cost of delay",
    "P109 C119 C120 C30"
  ],
  [
    "Artificial consciousness",
    "P111 P112 C124 P118 C129 C49"
  ],
  [
    "Capacities and rights",
    "P113 P114 C125 P116 C127 C50 C53"
  ],
  [
    "Alignment optimism",
    "P115 P117 C126 C128 C55"
  ],
  [
    "Capture of AI",
    "P119 C130 P120 C132 C59"
  ],
  [
    "Conflicting interests",
    "D8 P121 C131 C133 C134 C137 C63 P63"
  ],
  [
    "Scarcity and purpose",
    "P122 P123 C135 C136 C138 C65"
  ],
  [
    "Divine hiddenness",
    "P124 P125 C139 C9"
  ],
  [
    "Feasible options",
    "P105 C113 C116 C117 C67"
  ],
  [
    "The Golden Rule and fulfillment",
    "P128 P129 C141 C144 C37 C31 C20"
  ],
  [
    "Empathy and the total good",
    "P130 P131 C142 C146 C145 C35 C17"
  ],
  [
    "Who gets a rare benefit",
    "P132 C143 P47 C145"
  ],
  [
    "Animals and possible minds",
    "P135 C148 P136 C149 C150 P50"
  ],
  [
    "Death and lost years",
    "P133 P134 C147 P137 C151 P141 C154 P86 C115"
  ],
  [
    "Truth as a means",
    "P138 P139 C152"
  ],
  [
    "Needless pain",
    "P140 C153 C23"
  ],
  [
    "Justice without retribution",
    "P142 C155 P143 C156 P144 C157 C51"
  ],
  [
    "Duties to a new life",
    "P145 P146 C158"
  ],
  [
    "Deception and consent",
    "P147 C159"
  ],
  [
    "Markets and bad luck",
    "P148 C160 P93 P35"
  ],
  [
    "A life without others",
    "P149 C161 P150 P127 C163 C17"
  ],
  [
    "Loyalty under pressure",
    "P151 C162 P152 C164"
  ]
];
