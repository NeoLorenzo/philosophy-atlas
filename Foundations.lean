/- F1. Options are feasible complete outcomes for a single choice.
   The ranking and permission predicate are independent inputs.
   All bridge principles below are hypotheses local to the example. -/
namespace Foundations

variable {A : Type}

def AtTop (ge : A → A → Prop) (x : A) : Prop := ∀ y, ge x y

def Strict (ge : A → A → Prop) (y x : A) : Prop :=
  ge y x ∧ ¬ ge x y

-- If all pairs are comparable, ruling out strictly worse choices is
-- equivalent to requiring each permissible choice to rank at the top.
theorem exclusion_iff_top (ge : A → A → Prop) (allowed : A → Prop)
    (complete : ∀ x y, ge x y ∨ ge y x) :
    (∀ x, allowed x → ∀ y, ¬ Strict ge y x) ↔
    (∀ x, allowed x → AtTop ge x) := by
  constructor
  · intro exclude x ok y
    classical
    by_cases h : ge x y
    · exact h
    · exact False.elim (exclude x ok y ⟨(complete x y).resolve_left h, h⟩)
  · intro top x ok y better
    exact better.2 (top x ok y)

-- A complete ranking can coexist with permission to choose the worse option.
-- true is better. Both are allowed. Completeness alone gives no prohibition.
def ranking (x y : Bool) : Prop := y = true → x = true
def permitted (_ : Bool) : Prop := True

theorem ranking_alone :
    (∀ x y, ranking x y ∨ ranking y x) ∧
    Strict ranking true false ∧
    permitted false ∧ ¬ AtTop ranking false := by
  constructor
  · intro x y
    cases x <;> cases y <;> simp [ranking]
  · refine ⟨⟨fun _ => rfl, ?_⟩, True.intro, ?_⟩
    · intro h
      cases h rfl
    · intro h
      cases h true rfl

-- With genuinely incomparable options neither is worse, neither is at the top.
theorem incomparable :
    (∀ x : Bool, permitted x → ∀ y, ¬ Strict Eq y x) ∧
    ¬ (∀ x : Bool, permitted x → AtTop Eq x) := by
  constructor
  · intro x _ y h
    exact h.2 h.1.symm
  · intro h
    cases h false True.intro true

end Foundations
