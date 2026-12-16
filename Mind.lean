namespace Mind

-- Minimal Cartesian argument. No persistent subject or value assumed.
theorem doubt_witnesses_thought {Event : Type} (doubt thought : Event → Prop)
    (included : ∀ e, doubt e → thought e) (actual : ∃ e, doubt e) :
    ∃ e, thought e := by
  obtain ⟨e, h⟩ := actual
  exact ⟨e, included e h⟩

-- A report based solely on identical cues cannot classify both worlds correctly.
theorem evidence_limit {World Cue : Type} (observe : World → Cue)
    (conscious : World → Prop) (x y : World)
    (same : observe x = observe y) (yes : conscious x) (no : ¬ conscious y) :
    ¬ ∃ classify : Cue → Prop, ∀ w, classify (observe w) ↔ conscious w := by
  rintro ⟨classify, correct⟩
  have report := (correct x).mpr yes
  rw [same] at report
  exact no ((correct y).mp report)

-- A fully determined response can depend on advice.
theorem determined_and_responsive :
    ∃ response : Bool → Bool,
      (∀ a b, a = b → response a = response b) ∧ response true ≠ response false := by
  exact ⟨id, fun _ _ h => h, by decide⟩

-- A threshold example for the neuron replacement discussion.
theorem first_step_insufficient :
    ∃ awake : Nat → Prop, awake 0 ∧ awake 1 ∧ ¬ awake 2 := by
  exact ⟨fun n => n < 2, by decide, by decide, by decide⟩

end Mind
