namespace Inquiry

-- Certainty relative to the possibilities left open, not a probability.
def Settled {W : Type} (p : W → Prop) := ∀ w, p w

-- Two possible explanations of the same painful perception.
inductive Source where
  | bodily
  | simulated

def hurts (_ : Source) : Prop := True
def bodilyCause (s : Source) := s = Source.bodily

theorem perception_without_source :
    Settled hurts ∧ ¬ Settled bodilyCause ∧ ¬ Settled (fun s => ¬ bodilyCause s) := by
  refine ⟨fun _ => trivial, ?_, fun h => h .bodily rfl⟩
  intro h
  have contra : Source.simulated = Source.bodily := h .simulated
  cases contra

-- Matching all observations up to a cutoff does not force the next outcome.
theorem finite_record (n : Nat) :
    ∃ a b : Nat → Bool, (∀ t, t < n → a t = b t) ∧ a n ≠ b n := by
  refine ⟨fun _ => false, fun t => decide (n ≤ t), ?_, ?_⟩
  · intro t h
    simp [Nat.not_le_of_lt h]
  · simp

-- A decision may survive uncertainty about which model explains the record.
-- The extra assumption is local predictive reliability on this comparison.
theorem stable_comparison {Model Action : Type}
    (live : Model → Prop) (predict : Model → Action → Action → Prop)
    (actual : Action → Action → Prop) (x y : Action)
    (agree : ∀ m, live m → predict m x y)
    (reliable : ∃ m, live m ∧ (predict m x y → actual x y)) :
    actual x y := by
  obtain ⟨m, hm, sound⟩ := reliable
  exact sound (agree m hm)

-- Treating absolute certainty as necessary for relevance is costly.
theorem certainty_filter {W : Type} (future : W → Prop)
    (counts : (W → Prop) → Prop)
    (onlyCertain : ∀ p, counts p → Settled p)
    (mayEnd : ∃ w, ¬ future w) : ¬ counts future := by
  obtain ⟨w, hw⟩ := mayEnd
  exact fun h => hw (onlyCertain future h w)

-- Identical first-person evidence and identical fulfillment ranking, two codes.
def presentSelf (_ : Bool) : Prop := True
def otherMind (w : Bool) : Prop := w = true
def best (a : Bool) : Prop := a = true
def mustMaximize (allowed : Bool → Prop) := ∀ a, allowed a → best a

theorem evidence_leaves_duty_open :
    Settled presentSelf ∧ ¬ Settled otherMind ∧ ¬ Settled (fun w => ¬ otherMind w) ∧
    ∃ strict permissive : Bool → Prop,
      strict true ∧ permissive true ∧ mustMaximize strict ∧ ¬ mustMaximize permissive := by
  refine ⟨fun _ => trivial, ?_, fun h => h true rfl,
    best, fun _ => True, rfl, trivial, fun _ h => h, ?_⟩
  · intro h
    have contra : false = true := h false
    cases contra
  · intro h
    have contra : false = true := h false trivial
    cases contra

-- Payoffs here represent Lorenzo's complete experience only.
-- Two strategies, with an independent parameter for the partner's behavior.
def payoff (cooperate partner : Bool) : Nat :=
  (if cooperate then 0 else 1) + (if partner then 3 else 0)

theorem reciprocity_and_exception :
    payoff true true > payoff false false ∧
    (∀ partner, payoff false partner > payoff true partner) := by
  constructor
  · decide
  · intro partner
    cases partner <;> decide

-- How much of the benefit actually depends on Lorenzo's own cooperation?
theorem reciprocity_threshold (base cost returnIfKind returnIfNot : Nat) :
    base + returnIfKind > base + cost + returnIfNot ↔
    returnIfKind > cost + returnIfNot := by
  omega

-- A genuine conflict only if the same choice is both required and ruled out.
theorem exception_conflict (allowed : Bool → Prop)
    (available : ∃ a, allowed a)
    (followRule : ∀ a, allowed a → a = true)
    (maximize : ∀ a, allowed a → ∀ b, payoff a true ≥ payoff b true) : False := by
  obtain ⟨a, ha⟩ := available
  have h := maximize a ha false
  rw [followRule a ha] at h
  exact (by decide : ¬ (payoff true true ≥ payoff false true)) h

-- Later beneficiaries can gain while earlier personal rankings vary.
theorem future_benefit_alone :
    ∀ futureScore : Bool → Nat, futureScore true > futureScore false →
      ∃ mine : Bool → Nat, futureScore true > futureScore false ∧ mine true < mine false := by
  intro futureScore gain
  exact ⟨fun act => if act then 0 else 1, gain, by decide⟩

end Inquiry
