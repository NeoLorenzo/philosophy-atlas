namespace Universalization

-- The two indices denote present and future stages, in either order.
-- A rule is unchanged by swapping the two roles.
def SymmetricRule (r : Bool → Bool → Prop) : Prop :=
  ∀ i j, r i j ↔ r (!i) (!j)

theorem self_only_is_symmetric :
    SymmetricRule (fun i j => i = j) ∧ (∀ i : Bool, i = i) ∧ (false : Bool) ≠ true := by
  refine ⟨?_, fun _ => rfl, by decide⟩
  intro i j
  cases i <;> cases j <;> simp

-- Each stage can endorse protection of its own interests. A further
-- transfer premise connects that interest to another stage's obligation.
theorem transfer_to_future {Stage : Type} (present later : Stage)
    (hasClaim : Stage → Prop) (owes : Stage → Stage → Prop)
    (myClaim : hasClaim present)
    (parity : hasClaim present → hasClaim later)
    (responsibility : ∀ s, hasClaim s → owes present s) :
    owes present later :=
  responsibility later (parity myClaim)

-- A one-off action in the actual world can still be assessed under a role swap.
theorem one_off_reversal (allowed possible : Bool → Prop)
    (once : possible true ∧ ¬ possible false)
    (reverseVeto : ¬ allowed false)
    (invariant : allowed true ↔ allowed false) :
    possible true ∧ ¬ allowed true :=
  ⟨once.1, fun h => reverseVeto (invariant.mp h)⟩

-- Maxima here are exact, over the same feasible alternatives.
def Top {A : Type} (ranking : A → A → Prop) (x : A) := ∀ y, ranking x y

theorem dependence_test {A : Type} (mine theirs : A → A → Prop)
    (x y : A) (myBest : Top mine x) (theirLoss : ¬ theirs x y) :
    ¬ (∀ a, Top mine a → Top theirs a) :=
  fun dependence => theirLoss (dependence x myBest y)

-- A gain over one choice need not be the best achievable outcome.
inductive Option3 where | baseline | exception | shared

def myRank : Option3 → Nat
  | .baseline => 1
  | .exception => 2
  | .shared => 3

def theirRank : Option3 → Nat
  | .baseline => 2
  | .exception => 1
  | .shared => 3

theorem gain_with_shared_peak :
    myRank .exception > myRank .baseline ∧ theirRank .exception < theirRank .baseline ∧
    Top (fun a b => myRank a ≥ myRank b) .shared ∧
    (∀ a, Top (fun x y => myRank x ≥ myRank y) a →
      Top (fun x y => theirRank x ≥ theirRank y) a) := by
  refine ⟨by decide, by decide, ?_, ?_⟩
  · intro b
    cases b <;> decide
  · intro a h b
    have peak := h .shared
    cases a <;> cases b <;> simp_all [myRank, theirRank]

-- A rule can win more often and lose on total score.
theorem frequency_and_size :
    let rule := [3,3,3]
    let exception := [2,2,9]
    (3 : Nat) > 2 ∧ (3 : Nat) < 9 ∧ rule.sum < exception.sum := by
  decide

end Universalization
