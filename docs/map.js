// Positions encode argument structure only. Stable IDs refer to the public claim register.
const propositions = [
 ['K6','Certain','I perceive what seems to be an outside world.'],
 ['K7','Limit','I can doubt what causes my perceptions.'],
 ['K3','Boundary','Only my own experience is absolutely certain.'],
 ['K1','Certain','I am experiencing something right now.'],
 ['K2','Definition','I call the subject of this experience “me.”'],

 ['K10','Assumption','Tested patterns will hold for this decision.'],
 ['K9','Practice','I can rely on science despite uncertainty.'],
 ['E9','Open inference','Does certainty make my experience the only standard?'],
 ['D4','Observation','I avoid pointless pain because I dislike it.'],
 ['K4','Open question','What exactly makes up this “me”?'],

 ['S5','Rule of thumb','When prediction is hard, I use reliable rules.'],
 ['E10','Conditional','Given a goal, evidence can tell me what works.'],
 ['E5','Value judgment','I judge goodness by my long-term fulfillment.'],
 ['E2','Candidate','Does pain itself give me a reason to avoid it?'],
 ['U8','Missing premise','Why am I responsible for a possible future self?'],

 ['S1','Expectation','How I treat others often shapes their response.'],
 ['S2','Practical rule','Cooperation gives me reason to be kind.'],
 ['E1','Duty · derivation open','I ought to maximize my conscious experience.'],
 ['E3','Missing premise','When does a reason become a duty?'],
 ['S3','Judgment','I support protecting people born after I die.'],

 ['U7','Test case','What if hurting someone secretly benefits me?'],
 ['U3','Hypothesis','Must everyone thrive for me to do my best?'],
 ['S4','Premise','Others’ well-being can directly affect mine.'],
 ['E8','Judgment','Everyone should pursue their own fulfillment.'],
 ['R9','Reconstruction','I can test fairness by reversing our roles.']
];

// Each arrow has a rationale in both endpoint readers. No edge asserts a Lean theorem.
const links = [
 ['K1','K2','support','Even doubting is an experience. “Me” names whoever is having it.',11],
 ['K1','K3','gap','Doubting is itself an experience. That gives me a certainty. To say it is my only certainty, I still need to rule out every other independent source of certainty. Even the boundaries of the subject remain open.',15],
 ['K3','K7','support','The object I see and the brain that might produce the image both lie outside the experience itself.',23],
 ['K6','K7','support','If a simulation and an external object produce the same sensation, the sensation alone cannot tell me which caused it. I can feel pain without settling its source.',23],
 ['K2','K4','gap','Naming the subject leaves its boundaries unsettled. Would an exact copy also be me?',15],
 ['K7','K9','gap','Doubt leaves room for practical reliance, but past tests alone cannot guarantee success. K10 assumes the tested regularities continue far enough for this decision.',24],
 ['K10','K9','support','If tested patterns persist long enough, past success can guide the next decision. The past alone cannot guarantee this.',24],
 ['K3','E9','gap','Knowing what I experience settles what I can be sure of. I need a further principle that only what I can know with certainty can matter for its own sake. Otherwise another mind could matter even while I doubt its existence.',27],
 ['E9','E5','gap','Even granting that only my experience matters, I still need a reason to evaluate my whole life by fulfillment.',21],
 ['D4','E2','gap','Disliking pain explains my choice. Whether pain gives me a reason independently of desire is still open.',23],
 ['E2','E3','gap','A reason can compete with other reasons. What would make following it compulsory?',2],
 ['E3','E1','gap','Even a duty to avoid pointless suffering would leave a further step. Why must I choose the best life over a slightly less fulfilling one?',1],
 ['E5','E1','gap','I can rank two lives and still allow either one. To derive a duty I need a rule excluding every strictly worse choice when a better one is available. Proof 27 holds the evidence and ranking fixed while changing permission.',27],
 ['E5','E10','support','Once my long-term experience supplies the target, I can investigate which actions advance it. The same predictions could recommend different actions under another target.',22],
 ['K9','E10','support','Given a fixed goal, compare the consequences predicted by the models I trust. If they agree on the best act I can choose it even while I am unsure which model is true.',25],
 ['E10','S5','support','When individual outcomes are hard to predict, I can compare how competing rules usually perform.',37],
 ['S5','S2','support','If cooperation reliably improves my life, kindness can serve as a standing rule under uncertainty.',29],
 ['S1','S2','support','If kindness brings back more than I save by refusing plus what I would receive anyway, cooperation serves my aim. A positive response alone may be too small.',29],
 ['E1','S2','support','If I must maximize fulfillment and cooperation is the best available policy, I have a reason to cooperate.',29],
 ['U7','S2','test','I can prefer mutual cooperation to mutual refusal yet gain by withholding my contribution when you cooperate. Reciprocity alone cannot rule out every secret exception.',28],
 ['S4','U3','gap','Depending on other people’s welfare in some way falls short of needing every individual to reach their maximum.',35],
 ['S4','E8','gap','My stake in others’ flourishing explains why I might want it. Why would that give each person a duty to pursue it?',21],
 ['E1','E8','gap','A duty for me does not by itself bind you. I need a principle applying the same standard to each person from their own point of view. Even then, a duty to cooperate can conflict with my own maximization.',30],
 ['U7','U3','test','A gain at someone else’s expense challenges perfect alignment only if it can take me to my maximum while they fall short of theirs.',36],
 ['K4','U8','gap','If tomorrow’s subject could be distinct from me, what would connect their interests to my duties now?',31],
 ['R9','S3','support','If I would object to an earlier generation imposing harm on me, reversing positions gives me a reason to spare future people.',32],
 ['S3','U8','test','If I care about generations I will never meet, can uncertainty about a future self alone excuse ignoring that self?',33]
];
