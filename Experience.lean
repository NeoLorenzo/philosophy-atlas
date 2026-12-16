/- A model of shared interests.
   Each option is feasible. A ranking compares entire outcomes for one person.
   Best means at least as good as every alternative, allowing ties.
   These results concern rankings. Their moral interpretation is a separate premise. -/
namespace Experience

def Best {A : Type} (ge : A → A → Prop) (x : A) : Prop :=
  ∀ y, ge x y

-- A common best option and agreement at the top are different claims.
-- Given a common best, agreement holds exactly when no personal tie
-- with that option sacrifices the other person's best outcome.
theorem agreement_iff {A : Type} (mine his : A → A → Prop)
    (trans : ∀ x y z, mine x y → mine y z → mine x z)
    (hisTrans : ∀ x y z, his x y → his y z → his x z)
    (c : A) (mc : Best mine c) (hc : Best his c) :
    (∀ x, Best mine x → Best his x) ↔
    (∀ x, mine x c → his x c) := by
  constructor
  · intro agree x xc
    exact agree x (fun y => trans x c y xc (mc y)) c
  · intro ties x best y
    exact hisTrans x c y (ties x (best c)) (hc y)

-- true means comfort, false means silence. I am indifferent.
-- He strictly prefers comfort. Both rankings are total preorders.
def indifferent (_ _ : Bool) : Prop := True
def prefersComfort (x y : Bool) : Prop := y = true → x = true

theorem shared_best_is_insufficient :
    (Best indifferent true ∧ Best prefersComfort true) ∧
    ¬ (∀ x, Best indifferent x → Best prefersComfort x) := by
  constructor
  · exact ⟨fun _ => True.intro, fun _ _ => rfl⟩
  · intro agree
    have impossible : false = true := agree false (fun _ => True.intro) true rfl
    cases impossible

end Experience
