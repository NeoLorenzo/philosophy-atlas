namespace Machine

-- Each case has a different possible sole recipient. True means enter.
-- The other person's score is an aggregate only for a two-person example.
structure Case where
  self : Bool → Nat
  other : Bool → Nat

def Fixed (c : Case) : Prop := c.other true = c.other false
def Gain (c : Case) : Prop := c.self false < c.self true

-- Restrict attention to the stipulated exclusive, nontransferable machine.
-- Model "should" as the sole permitted option in a binary choice.
def Required (allowed : Bool → Prop) : Prop := allowed true ∧ ¬ allowed false

theorem entry_from_no_waste (c : Case) (allowed : Bool → Prop)
    (someChoice : ∃ a, allowed a)
    (noWaste : ∀ a b, allowed a → c.other a = c.other b → c.self b ≤ c.self a)
    (fixed : Fixed c) (gain : Gain c) : Required allowed := by
  have reject : ¬ allowed false := fun h =>
    Nat.not_le_of_lt gain (noWaste false true h fixed.symm)
  obtain ⟨a, ok⟩ := someChoice
  cases a with
  | false => exact False.elim (reject ok)
  | true => exact ⟨ok, reject⟩

def Best (score : Bool → Nat) (a : Bool) : Prop := ∀ b, score b ≤ score a
def Personal (c : Case) := Best c.self
def Total (c : Case) := Best (fun a => c.self a + c.other a)

-- Same prescription for any possible recipient. No claim about actual uptake.
def Universal (rule : Case → Bool → Prop) : Prop :=
  ∀ c, Fixed c → Gain c → Required (rule c)

theorem rival_rules_fit : Universal Personal ∧ Universal Total := by
  constructor
  · intro c _ h
    unfold Gain at h
    constructor
    · intro b
      cases b
      · exact Nat.le_of_lt h
      · exact Nat.le_refl _
    · intro best
      exact Nat.not_le_of_lt h (best true)
  · intro c fixed h
    unfold Fixed at fixed
    unfold Gain at h
    have lt := Nat.add_lt_add_right h (c.other false)
    rw [← fixed] at lt -- replace both equal addends
    constructor
    · intro b
      change c.self b + c.other b ≤ c.self true + c.other true
      cases b
      · rw [← fixed]
        exact Nat.le_of_lt lt
      · exact Nat.le_refl _
    · intro best
      have le : c.self true + c.other true ≤ c.self false + c.other false := best true
      rw [← fixed] at le
      exact Nat.not_le_of_lt lt le

-- Entry gives (10,0). Sharing instead gives (9,9).
def shareable : Case := ⟨fun a => if a then 10 else 9, fun a => if a then 0 else 9⟩

theorem sharing_split :
    ¬ Fixed shareable ∧ Required (Personal shareable) ∧
    (Total shareable false ∧ ¬ Total shareable true) := by
  refine ⟨by simp [Fixed, shareable], ⟨?_, ?_⟩, ?_, ?_⟩
  · intro b
    cases b <;> decide
  · intro h
    exact (by decide : ¬ (10 ≤ 9)) (h true)
  · intro b
    cases b <;> decide
  · intro h
    exact (by decide : ¬ (18 ≤ 10)) (h false)

-- If both options maximize fulfillment, a maximizer may decline.
def tied : Case := ⟨fun _ => 10, fun _ => 0⟩

theorem tied_maximum :
    Fixed tied ∧ Personal tied true ∧ Personal tied false ∧ ¬ Required (Personal tied) := by
  have both : ∀ a, Personal tied a := fun _ _ => Nat.le_refl 10
  exact ⟨rfl, both true, both false, fun h => h.2 (both false)⟩

-- Lorenzo's prescription for this exact offer, independently of any ranking.
-- Each index represents the same offer with a different sole recipient.
theorem same_offer {Person : Type} (allowed : Person → Bool → Prop)
    (me : Person) (mine : Required (allowed me))
    (sameRule : ∀ p a, allowed p a ↔ allowed me a) :
    ∀ p, Required (allowed p) := by
  intro p
  exact ⟨(sameRule p true).mpr mine.1, fun h => mine.2 ((sameRule p false).mp h)⟩

end Machine
