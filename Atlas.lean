namespace Atlas

section
variable {P A : Type} (me : P) (certain counts : P → Prop) (good life : A → A → Prop) (allowed : A → Prop)

theorem obligation_sole
    (access : ∀ p, certain p ↔ p = me)
    (authority : ∀ p, counts p ↔ certain p) :
    ∀ p, counts p ↔ p = me := fun p => (authority p).trans (access p)

theorem obligation_rank
    (sole : ∀ p, counts p ↔ p = me)
    (horizon : (∀ p, counts p ↔ p = me) → ∀ x y, good x y ↔ life x y) :
    ∀ x y, good x y ↔ life x y := horizon sole

theorem obligation_duty
    (rank : ∀ x y, good x y ↔ life x y)
    (compare : ∀ x y, good x y ∨ good y x)
    (veto : ∀ x, allowed x → ∀ y, ¬ (good y x ∧ ¬ good x y)) :
    ∀ x, allowed x → ∀ y, life x y := by
    intro x hx y
    apply (rank x y).mp
    by_cases h : good x y
    · exact h
    · exact False.elim (veto x hx y ⟨(compare x y).resolve_left h, h⟩)

end

section
variable {P : Type} (thinking : Prop) (thinks : P → Prop)

theorem subject_existsNow
    (now : thinking)
    (bearer : thinking → ∃ p, thinks p) :
    ∃ p, thinks p := bearer now

end

section
variable {W : Type} (pain body : W → Prop)

theorem appearance_undecided
    (physical : ∃ w, pain w ∧ body w)
    (virtual : ∃ w, pain w ∧ ¬ body w) :
    ¬ (∀ w, pain w → body w) ∧ ¬ (∀ w, pain w → ¬ body w) := by
    obtain ⟨u, hu, bu⟩ := physical
    obtain ⟨v, hv, bv⟩ := virtual
    exact ⟨fun h => bv (h v hv), fun h => h u hu bu⟩

end

section
variable {M : Type} (predicts : M → Prop) (better : Prop)

theorem prediction_choice
    (agreement : ∀ m, predicts m)
    (reliable : ∃ m, predicts m → better) :
    better := by
    obtain ⟨m, hm⟩ := reliable
    exact hm (agreement m)

end

section
variable (act : Bool → Bool)

theorem freedom_effect
    (yes : act true = true)
    (no : act false = false) :
    act true ≠ act false := by simp [yes, no]

end

section
variable (author desert repair : Prop)

theorem justice_reject
    (origin : ¬ author)
    (deserves : desert → author) :
    ¬ desert := fun d => origin (deserves d)

theorem justice_policy
    (reject : ¬ desert)
    (aim : ¬ desert → repair) :
    repair := aim reject

end

section
variable {B : Type} (b : B) (risk contract protect : B → Prop)

theorem standing_standing
    (exposure : risk b)
    (agency : ¬ contract b)
    (precaution : ∀ x, risk x → protect x) :
    ∃ x, protect x ∧ ¬ contract x := ⟨b, precaution b exposure, agency⟩

end

section
variable {T P : Type} (a b : T → P) (start later : T)

theorem copy_histories
    (matchStart : a start = b start)
    (diverge : a later ≠ b later) :
    a start = b start ∧ a ≠ b := ⟨matchStart, fun h => diverge (congrFun h later)⟩

end

section
variable {P : Type} (now future : P) (claim owes : P → Prop)

theorem future_later
    (present : claim now)
    (parity : claim now → claim future) :
    claim future := parity present

theorem future_duty
    (later : claim future)
    (control : ∀ p, claim p → owes p) :
    owes future := control future later

end

section
variable (certain direct shared included : Prop)

theorem merger_directly
    (certainty : certain)
    (access : certain → direct) :
    direct := access certainty

theorem merger_merge
    (directly : direct)
    (identity : direct → shared) :
    shared := identity directly

theorem merger_scope
    (merge : shared)
    (value : shared → included) :
    included := value merge

end

section
variable (averse reason : Prop)

theorem desire_avoidance
    (avoid : averse)
    (force : averse → reason) :
    reason := force avoid

end

section
variable (good life : Bool → Bool → Prop)

theorem truth_winner
    (measure : ∀ x y, good x y ↔ life x y)
    (gain : life false true ∧ ¬ life true false) :
    good false true ∧ ¬ good true false := ⟨(measure false true).mpr gain.1, fun h => gain.2 ((measure true false).mp h)⟩

end

section
variable (allowed : Bool → Prop) (recipient other : Bool → Nat)

theorem machine_refusal
    (benefit : recipient false < recipient true)
    (fixed : other true = other false)
    (waste : ∀ x y, allowed x → other x = other y → recipient y ≤ recipient x) :
    ¬ allowed false := fun h => Nat.not_le_of_lt benefit (waste false true h fixed.symm)

theorem machine_entry
    (refusal : ¬ allowed false)
    (feasible : ∃ x, allowed x) :
    allowed true ∧ ¬ allowed false := by
    obtain ⟨x, h⟩ := feasible
    cases x
    · exact False.elim (refusal h)
    · exact ⟨h, refusal⟩

end

section
variable {A : Type} (mine alice bob : A → Prop)

theorem dependence_common
    (best : ∃ x, mine x)
    (align : ∀ x, mine x → alice x ∧ bob x) :
    ∃ x, alice x ∧ bob x := by
    obtain ⟨x, h⟩ := best
    exact ⟨x, align x h⟩

end

section
variable (base cost response residual : Nat) (favor : Prop)

theorem cooperation_ranking
    (returnGain : cost + residual < response) :
    base + (cost + residual) < base + response := Nat.add_lt_add_left returnGain base

theorem cooperation_choose
    (ranking : base + (cost + residual) < base + response)
    (priority : base + (cost + residual) < base + response → favor) :
    favor := priority ranking

end

section
variable (loss saved : Nat) (keep canBlunt : Prop)

theorem empathy_retain
    (capacity : canBlunt)
    (cost : saved < loss)
    (rule : canBlunt → saved < loss → keep) :
    keep := rule capacity cost

end

section
variable (helps duty : Prop)

theorem transfer_invalid
    (help : helps)
    (permission : ¬ duty) :
    ¬ (helps → duty) := fun h => permission (h help)

end

section
variable (reliable favor : Prop)

theorem rules_liberty
    (forecast : reliable)
    (policy : reliable → favor) :
    favor := policy forecast

end

section
variable (human locked revisable : Nat)

theorem override_reject
    (improve : human < locked)
    (retain : locked < revisable) :
    ¬ (∀ x, (x = human ∨ x = locked ∨ x = revisable) → x ≤ locked) ∧ human < revisable := ⟨fun h => Nat.not_le_of_lt retain (h revisable (Or.inr (Or.inr rfl))), Nat.lt_trans improve retain⟩

end

section
variable (human agent : Bool → Nat)

theorem delegate_conflict
    (humanGain : human true > human false)
    (agentGain : agent false > agent true) :
    ¬ ∃ x, (∀ y, human y ≤ human x) ∧ (∀ y, agent y ≤ agent x) := by
    rintro ⟨x,h,a⟩
    cases x
    · exact Nat.not_le_of_lt humanGain (h true)
    · exact Nat.not_le_of_lt agentGain (a false)

end

section
variable (steady gamble : Fin 3 → Nat)

theorem risk_average
    (often : steady 0 > gamble 0 ∧ steady 1 > gamble 1)
    (swing : gamble 2 > steady 2 + (steady 0 - gamble 0) + (steady 1 - gamble 1)) :
    (steady 0 > gamble 0 ∧ steady 1 > gamble 1) ∧ steady 0 + steady 1 + steady 2 < gamble 0 + gamble 1 + gamble 2 := ⟨often, by omega⟩

end

section
variable (joint refusal exceptionGain : Nat)

theorem exception_ordering
    (publicRank : refusal < joint)
    (tempt : joint < exceptionGain) :
    exceptionGain > joint ∧ exceptionGain > refusal := ⟨tempt, Nat.lt_trans publicRank tempt⟩

end

section
variable (publicPay privatePay bonus : Nat)

theorem incentive_switchRank
    (behind : publicPay < privatePay)
    (offer : privatePay - publicPay < bonus) :
    privatePay < publicPay + bonus := by omega

end

section
variable (secure contribute fulfilled : Prop)

theorem purpose_shortfall
    (income : secure)
    (missing : ¬ contribute)
    (need : fulfilled → contribute) :
    secure ∧ ¬ fulfilled := ⟨income, fun h => missing (need h)⟩

end

section
variable {P : Type} (me : P) (seeks owes : P → Prop)

theorem biology_mine
    (drive : ∀ x, seeks x) :
    seeks me := drive me

theorem biology_owed
    (mine : seeks me)
    (norm : ∀ x, seeks x → owes x) :
    owes me := norm me mine

end

section
variable (mine other : Bool → Nat) (allowed : Bool → Prop)

theorem permission_neutral
    (tie : mine true = mine false) :
    ∀ x y, mine y ≤ mine x := by
    intro x y
    cases x <;> cases y <;> simp [tie]

theorem permission_exclude
    (neutral : ∀ x y, mine y ≤ mine x)
    (gain : other false < other true)
    (respect : ∀ x y, allowed x → (∀ z, mine z ≤ mine y) → other y ≤ other x) :
    ¬ allowed false ∧ ∀ z, mine z ≤ mine false := ⟨fun h => Nat.not_le_of_lt gain (respect false true h (neutral true)), neutral false⟩

end

section
variable {W : Type} (occurs : W → Prop) (counts : Prop)

theorem tomorrow_exclude
    (uncertain : ∃ w, ¬ occurs w)
    (filterRule : counts → ∀ w, occurs w) :
    ¬ counts := by
    obtain ⟨w, absent⟩ := uncertain
    exact fun h => absent (filterRule h w)

end

section
variable {E : Type} (e : E) (swap : E → E) (pick : E → Bool)

theorem symmetry_consistent
    (same : swap e = e) :
    pick (swap e) = pick e := congrArg pick same

theorem symmetry_failure
    (consistent : pick (swap e) = pick e) :
    ¬ (∀ x, pick (swap x) = !(pick x)) := by
    intro tracks
    have h := (tracks e).symm.trans consistent
    cases hx : pick e <;> simp [hx] at h

end

section
variable (mine yours social : Bool → Bool → Prop)

theorem authority_conflict
    (mineFirst : mine true false)
    (otherFirst : ¬ yours true false) :
    ¬ ((∀ x y, social x y ↔ mine x y) ∧ (∀ x y, social x y ↔ yours x y)) := fun h => otherFirst ((h.2 true false).mp ((h.1 true false).mpr mineFirst))

end

section
variable (intervene openFuture duty favorable : Prop)

theorem selfrule_necessary
    (threat : ¬ intervene → ¬ openFuture) :
    openFuture → intervene := by
    intro stays
    exact Classical.byContradiction (fun h => threat h stays)

theorem selfrule_defend
    (necessary : openFuture → intervene)
    (means : (openFuture → intervene) → favorable → duty)
    (net : favorable) :
    duty := means necessary net

end

theorem without_access :
    let me := true
    let certain : Bool → Prop := fun _ => True
    let counts : Bool → Prop := fun _ => True
    let good : Bool → Bool → Prop := fun _ _ => True
    let life : Bool → Bool → Prop := fun x y => x = true ∨ y = false
    let allowed : Bool → Prop := fun x => x = false
    ¬ (∀ p, certain p ↔ p = me) ∧
    (∀ p, counts p ↔ certain p) ∧
    ((∀ p, counts p ↔ p = me) → ∀ x y, good x y ↔ life x y) ∧
    (∀ x y, good x y ∨ good y x) ∧
    (∀ x, allowed x → ∀ y, ¬ (good y x ∧ ¬ good x y)) ∧
    ¬ (∀ x, allowed x → ∀ y, life x y) := by
  dsimp
  decide

theorem without_authority :
    let me := true
    let certain : Bool → Prop := fun p => p = true
    let counts : Bool → Prop := fun _ => True
    let good : Bool → Bool → Prop := fun _ _ => True
    let life : Bool → Bool → Prop := fun x y => x = true ∨ y = false
    let allowed : Bool → Prop := fun x => x = false
    (∀ p, certain p ↔ p = me) ∧
    ¬ (∀ p, counts p ↔ certain p) ∧
    ((∀ p, counts p ↔ p = me) → ∀ x y, good x y ↔ life x y) ∧
    (∀ x y, good x y ∨ good y x) ∧
    (∀ x, allowed x → ∀ y, ¬ (good y x ∧ ¬ good x y)) ∧
    ¬ (∀ x, allowed x → ∀ y, life x y) := by
  dsimp
  decide

theorem without_horizon :
    let me := true
    let certain : Bool → Prop := fun p => p = true
    let counts : Bool → Prop := fun p => p = true
    let good : Bool → Bool → Prop := fun _ _ => True
    let life : Bool → Bool → Prop := fun x y => x = true ∨ y = false
    let allowed : Bool → Prop := fun x => x = false
    (∀ p, certain p ↔ p = me) ∧
    (∀ p, counts p ↔ certain p) ∧
    ¬ ((∀ p, counts p ↔ p = me) → ∀ x y, good x y ↔ life x y) ∧
    (∀ x y, good x y ∨ good y x) ∧
    (∀ x, allowed x → ∀ y, ¬ (good y x ∧ ¬ good x y)) ∧
    ¬ (∀ x, allowed x → ∀ y, life x y) := by
  dsimp
  decide

theorem without_compare :
    let me := true
    let certain : Bool → Prop := fun p => p = true
    let counts : Bool → Prop := fun p => p = true
    let good : Bool → Bool → Prop := fun x y => x = y
    let life : Bool → Bool → Prop := fun x y => x = y
    let allowed : Bool → Prop := fun x => x = false
    (∀ p, certain p ↔ p = me) ∧
    (∀ p, counts p ↔ certain p) ∧
    ((∀ p, counts p ↔ p = me) → ∀ x y, good x y ↔ life x y) ∧
    ¬ (∀ x y, good x y ∨ good y x) ∧
    (∀ x, allowed x → ∀ y, ¬ (good y x ∧ ¬ good x y)) ∧
    ¬ (∀ x, allowed x → ∀ y, life x y) := by
  dsimp
  decide

theorem without_veto :
    let me := true
    let certain : Bool → Prop := fun p => p = true
    let counts : Bool → Prop := fun p => p = true
    let good : Bool → Bool → Prop := fun x y => x = true ∨ y = false
    let life : Bool → Bool → Prop := fun x y => x = true ∨ y = false
    let allowed : Bool → Prop := fun x => x = false
    (∀ p, certain p ↔ p = me) ∧
    (∀ p, counts p ↔ certain p) ∧
    ((∀ p, counts p ↔ p = me) → ∀ x y, good x y ↔ life x y) ∧
    (∀ x y, good x y ∨ good y x) ∧
    ¬ (∀ x, allowed x → ∀ y, ¬ (good y x ∧ ¬ good x y)) ∧
    ¬ (∀ x, allowed x → ∀ y, life x y) := by
  dsimp
  decide

end Atlas
