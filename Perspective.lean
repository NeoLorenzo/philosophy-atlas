namespace Perspective

-- Certainty here ranges over possibilities left open by present experience.
theorem subject_without_boundary {World Subject : Type}
    (thinking : World → Prop) (hasThought : World → Subject → Prop)
    (present : ∀ w, thinking w)
    (bearer : ∀ w, thinking w → ∃ s, hasThought w s)
    (partOfMe : World → Prop) (x y : World) (inside : partOfMe x) (outside : ¬ partOfMe y) :
    (∀ w, ∃ s, hasThought w s) ∧ ¬ (∀ w, partOfMe w) ∧ ¬ (∀ w, ¬ partOfMe w) :=
  ⟨fun w => bearer w (present w), fun h => outside (h y), fun h => h x inside⟩

-- A closed system. Both histories obey the same deterministic update.
theorem replay {State : Type} (step : State → State) (a b : Nat → State)
    (initial : a 0 = b 0)
    (lawA : ∀ t, a (t+1) = step (a t)) (lawB : ∀ t, b (t+1) = step (b t)) :
    ∀ t, a t = b t := by
  intro t
  induction t with
  | zero => exact initial
  | succ t ih => rw [lawA, lawB, ih]

-- Identity of whole histories would forbid even one later difference.
theorem distinct_histories {Profile : Type} (a b : Nat → Profile)
    (later : ∃ t, a t ≠ b t) : a ≠ b := by
  obtain ⟨t, h⟩ := later
  exact fun eq => h (congrFun eq t)

-- Two copies share an internal state. Their next input differs within one world.
theorem branching_example :
    ∃ (update : Nat → Bool → Nat) (a b : Nat → Nat),
      a 0 = b 0 ∧ (∀ t, a (t+1) = update (a t) false) ∧
      (∀ t, b (t+1) = update (b t) true) ∧ (∀ t, a (t+1) ≠ b (t+1)) := by
  refine ⟨fun n bit => if bit then n+1 else n, fun _ => 0, id, rfl,
    fun _ => rfl, fun _ => rfl, ?_⟩
  intro t
  exact Nat.zero_ne_add_one t

-- A sloping staircase in a hypothetical trait space.
def grade (base jumps : Nat) := base + 10 * jumps

theorem sloping_steps (base jumps : Nat) :
    grade (base+1) jumps = grade base jumps + 1 ∧
    grade (base+1) (jumps+1) = grade base jumps + 11 := by
  unfold grade
  omega

-- A strict preference for the better false belief leaves room for a truth bonus.
theorem truth_tradeoff :
    ∃ bonus : Nat, bonus > 0 ∧ 10 > 8 + bonus ∧ 8 + bonus > 8 :=
  ⟨1, by decide, by decide, by decide⟩

-- The moral evaluator and the beneficiary can be different people.
def Top (score : Bool → Nat) (a : Bool) : Prop := ∀ b, score b ≤ score a

theorem other_gain_underdetermines_my_verdict :
    ∃ other mineA mineB : Bool → Nat,
      other true > other false ∧ Top other true ∧
      Top mineA true ∧ ¬ Top mineB true := by
  refine ⟨fun a => if a then 2 else 1, fun a => if a then 2 else 1,
    fun a => if a then 1 else 2, by decide, ?_, ?_, ?_⟩
  · intro b
    cases b <;> decide
  · intro b
    cases b <;> decide
  · intro h
    exact (by decide : ¬ (2 ≤ 1)) (h false)

-- If each evaluates their own choices, a shared rule can yield opposing verdicts.
theorem conflicting_rankings {Action : Type} (mine theirs : Action → Nat)
    (x y : Action) (myPref : mine x > mine y) (theirPref : theirs y > theirs x) :
    ¬ ∃ good : Action → Action → Prop,
      (∀ a b, good a b ↔ mine a > mine b) ∧ (∀ a b, good a b ↔ theirs a > theirs b) := by
  rintro ⟨good, hm, ht⟩
  exact Nat.lt_asymm theirPref ((ht x y).mp ((hm x y).mpr myPref))

end Perspective
