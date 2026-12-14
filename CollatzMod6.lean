/-!
# Collatz Sanısının Mod 6 Eşmerkezli Halka Parçalanışı ve Durum Geçiş Otomatı
**Proje Sahibi ve Yazar:** Yunus Emre PEKTAŞ  
(Pure Lean 4 Core Formalization — No external dependencies / Mathlib required)

Bu dosya, `collatz_matematiksel_kanit.tex` dokümanındaki tüm tanım, lemma,
önerme ve teoremleri saf Lean 4 çekirdeği (`Init`) ile, hiç `sorry`
kullanmadan biçimsel (formal) olarak kanıtlar:

1. Collatz fonksiyonu, yineleme (`iter`) ve öncül kavramları (Tanım 1.1–1.2)
2. Tek öncül varlık kriteri (`m % 6 = 4`) ve `3k` dallarının kısırlığı (Lemma 1.3, Sonuç 1.4)
3. Mod 6 halka-ışın koordinat sistemi `x = 6n + r` (Tanım 2.1)
4. Çift sınıfların (`G2, G4, G6`) katman daraltma yasaları (Teorem 3.1, Önerme 3.2)
5. Tek sınıfların (`G1, G3, G5`) `G4` sınıfına evrensel bijeksiyonu (Teorem 4.1)
6. `G3 ∪ G6` geçiciliği, `{G1, G2, G4, G5}` kapalı çekirdeği, `G4` baskın düğümü
   ve temel döngü tekliği (Teorem 5.1, Önerme 5.2)
7. `G4` ilk-dönüş operatörü `phi(k)` ve Collatz Sanısı ile tam eşdeğerlik (Bölüm 6)
8. Somut doğrulanmış örnekler (`by decide`)
-/

namespace CollatzMod6

/-! ## 1. Temel Tanımlar ve Yineleme (Tanım 1.1 & Tanım 1.2) -/

/-- Standart Collatz dönüşümü `C : Nat → Nat`. -/
def collatz (x : Nat) : Nat :=
  if x % 2 = 0 then x / 2 else 3 * x + 1

/-- Bir `f : Nat → Nat` fonksiyonunun `t` adımlı yinelemesi. -/
def iter (f : Nat → Nat) : Nat → Nat → Nat
  | 0, x => x
  | t + 1, x => iter f t (f x)

theorem iter_zero (f : Nat → Nat) (x : Nat) : iter f 0 x = x := rfl

theorem iter_succ (f : Nat → Nat) (t x : Nat) :
    iter f (t + 1) x = iter f t (f x) := rfl

theorem iter_add (f : Nat → Nat) (a b x : Nat) :
    iter f (a + b) x = iter f b (iter f a x) := by
  induction a generalizing x with
  | zero =>
    rw [Nat.zero_add]
    rfl
  | succ a ih =>
    rw [Nat.succ_add, iter_succ, ih (f x), iter_succ]

/-- Tek pozitif tam sayı yüklemi. -/
def IsOdd (x : Nat) : Prop :=
  x % 2 = 1

/-- `m` sayısının geçerli bir tek öncüle sahip olma yüklemi. -/
def HasOddPredecessor (m : Nat) : Prop :=
  ∃ t : Nat, IsOdd t ∧ collatz t = m

/-- Her `m` için `2 * m` daima geçerli bir çift öncüldür (`collatz (2 * m) = m`). -/
theorem even_predecessor (m : Nat) : collatz (2 * m) = m := by
  have h : (2 * m) % 2 = 0 := by omega
  simp [collatz, h]

/-! ## 2. Tek Öncül Varlık Kriteri ve `3k` Dallarının Kısırlığı (Lemma 1.3 & Sonuç 1.4) -/

/-- Lemma 1.3: `m` sayısının tek öncüle sahip olması için gerek ve yeter koşul `m % 6 = 4`'tür. -/
theorem odd_predecessor_iff_mod6 (m : Nat) : HasOddPredecessor m ↔ m % 6 = 4 := by
  constructor
  · intro h
    let ⟨t, htOdd, hcol⟩ := h
    have hnot : t % 2 ≠ 0 := by
      unfold IsOdd at htOdd
      omega
    simp [collatz, hnot] at hcol
    unfold IsOdd at htOdd
    omega
  · intro hm
    refine ⟨(m - 1) / 3, ?_, ?_⟩
    · unfold IsOdd
      omega
    · have hnot : ((m - 1) / 3) % 2 ≠ 0 := by omega
      simp [collatz, hnot]
      omega

/-- `m = 6k + 1` sınıfında `(m - 1)` 3'e bölünür ancak bölümü çifttir. -/
theorem mod6_eq1_quotient_even (k : Nat) :
    ((6 * k + 1) - 1) % 3 = 0 ∧ (((6 * k + 1) - 1) / 3) % 2 = 0 := by
  omega

/-- `m = 6k + 1` sınıfının geçerli tek öncülü yoktur. -/
theorem mod6_eq1_no_odd_predecessor (k : Nat) : ¬ HasOddPredecessor (6 * k + 1) := by
  intro h
  have hm : (6 * k + 1) % 6 = 4 := (odd_predecessor_iff_mod6 (6 * k + 1)).mp h
  omega

/-- `G4` (`6k + 4`) ile tüm tek sayılar `2k + 1` arasındaki bijeksiyon ilişkisi. -/
theorem g4_odd_bijection (k : Nat) :
    collatz (2 * k + 1) = 6 * k + 4 ∧ ((6 * k + 4) - 1) / 3 = 2 * k + 1 := by
  constructor
  · simp [collatz]
    omega
  · omega

/-- Sonuç 1.4: `3`'ün katlarından `×2` ile türetilen `2^j * (3 * s)` zincirleri yeni tek dal üretemez. -/
theorem multiples_of_three_sterile (s j : Nat) : ¬ HasOddPredecessor (2 ^ j * (3 * s)) := by
  intro h
  have hm : (2 ^ j * (3 * s)) % 6 = 4 := (odd_predecessor_iff_mod6 (2 ^ j * (3 * s))).mp h
  have hs : (3 * s) % 3 = 0 := by omega
  have hmod3 : (2 ^ j * (3 * s)) % 3 = 0 := by
    rw [Nat.mul_mod, hs]
    simp
  omega

/-! ## 3. Mod 6 Eşmerkezli Halka-Işın Koordinat Sistemi (Tanım 2.1) -/

/-- Pozitif tam sayıların mod 6'ya göre 6 ayrık kalan sınıfı. -/
inductive ResidueClass where
  | G1 | G2 | G3 | G4 | G5 | G6
  deriving DecidableEq, Repr

/-- `(r, n)` koordinatının temsil ettiği pozitif tam sayı: `6n + r`. -/
def valOf : ResidueClass → Nat → Nat
  | .G1, n => 6 * n + 1
  | .G2, n => 6 * n + 2
  | .G3, n => 6 * n + 3
  | .G4, n => 6 * n + 4
  | .G5, n => 6 * n + 5
  | .G6, n => 6 * n + 6

theorem valOf_pos (r : ResidueClass) (n : Nat) : valOf r n ≥ 1 := by
  cases r <;> simp [valOf] <;> omega

/-- Bir `x ≥ 1` sayısının halka (katman) indeksi `n = (x - 1) / 6`. -/
def ringOf (x : Nat) : Nat :=
  (x - 1) / 6

/-- Bir `x ≥ 1` sayısının ışın (grup) sınıfı `G1..G6`. -/
def classOf (x : Nat) : ResidueClass :=
  match (x - 1) % 6 with
  | 0 => .G1
  | 1 => .G2
  | 2 => .G3
  | 3 => .G4
  | 4 => .G5
  | _ => .G6

/-- Tanım 2.1 (Varlık): Her `x ≥ 1` sayısı `valOf (classOf x) (ringOf x) = x` olarak yazılır. -/
theorem ring_ray_decomposition (x : Nat) (hx : x ≥ 1) :
    valOf (classOf x) (ringOf x) = x := by
  unfold classOf ringOf
  have hcases : (x - 1) % 6 = 0 ∨ (x - 1) % 6 = 1 ∨ (x - 1) % 6 = 2 ∨
                (x - 1) % 6 = 3 ∨ (x - 1) % 6 = 4 ∨ (x - 1) % 6 = 5 := by omega
  cases hcases with
  | inl h0 => rw [h0]; simp [valOf]; omega
  | inr h15 =>
    cases h15 with
    | inl h1 => rw [h1]; simp [valOf]; omega
    | inr h25 =>
      cases h25 with
      | inl h2 => rw [h2]; simp [valOf]; omega
      | inr h35 =>
        cases h35 with
        | inl h3 => rw [h3]; simp [valOf]; omega
        | inr h45 =>
          cases h45 with
          | inl h4 => rw [h4]; simp [valOf]; omega
          | inr h5 => rw [h5]; simp [valOf]; omega

/-- Tanım 2.1 (Teklik): `(r, n)` koordinat gösterimi tek türlüdür. -/
theorem ring_ray_unique (r1 r2 : ResidueClass) (n1 n2 : Nat)
    (h : valOf r1 n1 = valOf r2 n2) : r1 = r2 ∧ n1 = n2 := by
  cases r1 <;> cases r2 <;> simp [valOf] at h <;>
    first | omega | (constructor <;> first | rfl | omega)

/-- `classOf (valOf r n) = r` ve `ringOf (valOf r n) = n` tersleme özdeşlikleri. -/
theorem classOf_valOf (r : ResidueClass) (n : Nat) : classOf (valOf r n) = r := by
  cases r <;> simp only [classOf, valOf]
  · have h : (6 * n + 1 - 1) % 6 = 0 := by omega
    rw [h]; rfl
  · have h : (6 * n + 2 - 1) % 6 = 1 := by omega
    rw [h]; rfl
  · have h : (6 * n + 3 - 1) % 6 = 2 := by omega
    rw [h]; rfl
  · have h : (6 * n + 4 - 1) % 6 = 3 := by omega
    rw [h]; rfl
  · have h : (6 * n + 5 - 1) % 6 = 4 := by omega
    rw [h]; rfl
  · have h : (6 * n + 6 - 1) % 6 = 5 := by omega
    rw [h]; rfl

theorem ringOf_valOf (r : ResidueClass) (n : Nat) : ringOf (valOf r n) = n := by
  cases r <;> simp [ringOf, valOf] <;> omega

/-! ## 4. Çift Sınıfların İndirgeme Yasaları (Teorem 3.1 & Önerme 3.2) -/

theorem collatz_G2_even (k : Nat) : collatz (valOf .G2 (2 * k)) = valOf .G1 k := by
  have h : (6 * (2 * k) + 2) % 2 = 0 := by omega
  simp [collatz, valOf, h]
  omega

theorem collatz_G2_odd (k : Nat) : collatz (valOf .G2 (2 * k + 1)) = valOf .G4 k := by
  have h : (6 * (2 * k + 1) + 2) % 2 = 0 := by omega
  simp [collatz, valOf, h]
  omega

theorem collatz_G4_even (k : Nat) : collatz (valOf .G4 (2 * k)) = valOf .G2 k := by
  have h : (6 * (2 * k) + 4) % 2 = 0 := by omega
  simp [collatz, valOf, h]
  omega

theorem collatz_G4_odd (k : Nat) : collatz (valOf .G4 (2 * k + 1)) = valOf .G5 k := by
  have h : (6 * (2 * k + 1) + 4) % 2 = 0 := by omega
  simp [collatz, valOf, h]
  omega

theorem collatz_G6_even (k : Nat) : collatz (valOf .G6 (2 * k)) = valOf .G3 k := by
  have h : (6 * (2 * k) + 6) % 2 = 0 := by omega
  simp [collatz, valOf, h]
  omega

theorem collatz_G6_odd (k : Nat) : collatz (valOf .G6 (2 * k + 1)) = valOf .G6 k := by
  have h : (6 * (2 * k + 1) + 6) % 2 = 0 := by omega
  simp [collatz, valOf, h]
  omega

/-- Her çift adımda (`n ≥ 1`) halka indeksi kesin olarak küçülür (`⌊n/2⌋ < n`). -/
theorem even_ring_strict_contraction (r : ResidueClass) (n : Nat)
    (hr : r = .G2 ∨ r = .G4 ∨ r = .G6) (hn : n ≥ 1) :
    ringOf (collatz (valOf r n)) < n := by
  cases hr with
  | inl h2 =>
    subst h2
    have he : (6 * n + 2) % 2 = 0 := by omega
    simp [ringOf, collatz, valOf, he]
    omega
  | inr h46 =>
    cases h46 with
    | inl h4 =>
      subst h4
      have he : (6 * n + 4) % 2 = 0 := by omega
      simp [ringOf, collatz, valOf, he]
      omega
    | inr h6 =>
      subst h6
      have he : (6 * n + 6) % 2 = 0 := by omega
      simp [ringOf, collatz, valOf, he]
      omega

/-! ## 5. Tek Sınıfların Evrensel `G4` Hunilemesi ve Bijeksiyon (Teorem 4.1) -/

theorem collatz_G1 (n : Nat) : collatz (valOf .G1 n) = valOf .G4 (3 * n) := by
  have h : (6 * n + 1) % 2 ≠ 0 := by omega
  simp [collatz, valOf, h]
  omega

theorem collatz_G3 (n : Nat) : collatz (valOf .G3 n) = valOf .G4 (3 * n + 1) := by
  have h : (6 * n + 3) % 2 ≠ 0 := by omega
  simp [collatz, valOf, h]
  omega

theorem collatz_G5 (n : Nat) : collatz (valOf .G5 n) = valOf .G4 (3 * n + 2) := by
  have h : (6 * n + 5) % 2 ≠ 0 := by omega
  simp [collatz, valOf, h]
  omega

/-- Teorem 4.1 (Örtenlik): `G4` içindeki her eleman tek bir tek sınıftan gelir. -/
theorem odd_G4_surjective (k : Nat) :
    ∃ r : ResidueClass, ∃ n : Nat,
      (r = .G1 ∨ r = .G3 ∨ r = .G5) ∧ collatz (valOf r n) = valOf .G4 k := by
  have hmod : k % 3 = 0 ∨ k % 3 = 1 ∨ k % 3 = 2 := by omega
  cases hmod with
  | inl h0 =>
    refine ⟨.G1, k / 3, Or.inl rfl, ?_⟩
    rw [collatz_G1]
    have hk : 3 * (k / 3) = k := by omega
    rw [hk]
  | inr h12 =>
    cases h12 with
    | inl h1 =>
      refine ⟨.G3, k / 3, Or.inr (Or.inl rfl), ?_⟩
      rw [collatz_G3]
      have hk : 3 * (k / 3) + 1 = k := by omega
      rw [hk]
    | inr h2 =>
      refine ⟨.G5, k / 3, Or.inr (Or.inr rfl), ?_⟩
      rw [collatz_G5]
      have hk : 3 * (k / 3) + 2 = k := by omega
      rw [hk]

/-- Teorem 4.1 (Birebirlik): İki tek eleman aynı `G4` görüntüsüne sahipse kaynak sınıf ve indeks özdeştir. -/
theorem odd_G4_injective (r1 r2 : ResidueClass) (n1 n2 : Nat)
    (h1 : r1 = .G1 ∨ r1 = .G3 ∨ r1 = .G5)
    (h2 : r2 = .G1 ∨ r2 = .G3 ∨ r2 = .G5)
    (heq : collatz (valOf r1 n1) = collatz (valOf r2 n2)) :
    r1 = r2 ∧ n1 = n2 := by
  cases h1 with
  | inl h11 =>
    subst h11; rw [collatz_G1] at heq
    cases h2 with
    | inl h21 => subst h21; rw [collatz_G1] at heq; simp [valOf] at heq; constructor <;> first | rfl | omega
    | inr h235 =>
      cases h235 with
      | inl h23 => subst h23; rw [collatz_G3] at heq; simp [valOf] at heq; omega
      | inr h25 => subst h25; rw [collatz_G5] at heq; simp [valOf] at heq; omega
  | inr h135 =>
    cases h135 with
    | inl h13 =>
      subst h13; rw [collatz_G3] at heq
      cases h2 with
      | inl h21 => subst h21; rw [collatz_G1] at heq; simp [valOf] at heq; omega
      | inr h235 =>
        cases h235 with
        | inl h23 => subst h23; rw [collatz_G3] at heq; simp [valOf] at heq; constructor <;> first | rfl | omega
        | inr h25 => subst h25; rw [collatz_G5] at heq; simp [valOf] at heq; omega
    | inr h15 =>
      subst h15; rw [collatz_G5] at heq
      cases h2 with
      | inl h21 => subst h21; rw [collatz_G1] at heq; simp [valOf] at heq; omega
      | inr h235 =>
        cases h235 with
        | inl h23 => subst h23; rw [collatz_G3] at heq; simp [valOf] at heq; omega
        | inr h25 => subst h25; rw [collatz_G5] at heq; simp [valOf] at heq; constructor <;> first | rfl | omega

/-! ## 6. Kapalı Otomat, `G6 ∪ G3` Geçiciliği ve `G4` Baskın Düğümü (Teorem 5.1 & Önerme 5.2) -/

/-- Çekirdek bölge `{G1, G2, G4, G5}` üyeliği. -/
def IsCore (x : Nat) : Prop :=
  x ≥ 1 ∧ (classOf x = .G1 ∨ classOf x = .G2 ∨ classOf x = .G4 ∨ classOf x = .G5)

/-- Çekirdek bölge tam olarak `3`'e bölünmeyen pozitif tam sayılardır. -/
theorem isCore_iff_not_dvd3 (x : Nat) (hx : x ≥ 1) : IsCore x ↔ x % 3 ≠ 0 := by
  have hdec := ring_ray_decomposition x hx
  unfold IsCore
  constructor
  · intro ⟨_, hcls⟩
    cases h : classOf x <;> rw [h] at hcls hdec
    · simp [valOf] at hdec; omega
    · simp [valOf] at hdec; omega
    · simp at hcls
    · simp [valOf] at hdec; omega
    · simp [valOf] at hdec; omega
    · simp at hcls
  · intro hndvd
    refine ⟨hx, ?_⟩
    cases h : classOf x <;> rw [h] at hdec
    · exact Or.inl rfl
    · exact Or.inr (Or.inl rfl)
    · simp [valOf] at hdec; omega
    · exact Or.inr (Or.inr (Or.inl rfl))
    · exact Or.inr (Or.inr (Or.inr rfl))
    · simp [valOf] at hdec; omega

/-- Çekirdek küme `{G1, G2, G4, G5}` Collatz dönüşümü altında kapalıdır. -/
theorem core_closed (x : Nat) (h : IsCore x) : IsCore (collatz x) := by
  have hx1 : x ≥ 1 := h.1
  have hndvd : x % 3 ≠ 0 := (isCore_iff_not_dvd3 x hx1).mp h
  have hc_pos : collatz x ≥ 1 := by
    by_cases he : x % 2 = 0
    · simp [collatz, he]; omega
    · simp [collatz, he]
  refine (isCore_iff_not_dvd3 (collatz x) hc_pos).mpr ?_
  by_cases he : x % 2 = 0
  · simp [collatz, he]; omega
  · simp [collatz, he]

theorem core_closed_iter (t x : Nat) (h : IsCore x) : IsCore (iter collatz t x) := by
  induction t generalizing x with
  | zero => exact h
  | succ t ih => exact ih (collatz x) (core_closed x h)

/-- `G6` sınıfındaki her eleman sonlu adımda mutlaka `G3`'e çıkar. -/
theorem G6_exits_to_G3 (n : Nat) :
    ∃ t m : Nat, t ≥ 1 ∧ iter collatz t (valOf .G6 n) = valOf .G3 m := by
  by_cases he : n % 2 = 0
  · have hn : n = 2 * (n / 2) := by omega
    refine ⟨1, n / 2, by omega, ?_⟩
    rw [iter_succ, iter_zero]
    conv => lhs; rw [hn]
    exact collatz_G6_even (n / 2)
  · have hn : n = 2 * (n / 2) + 1 := by omega
    have hlt : n / 2 < n := by omega
    have hstep : collatz (valOf .G6 n) = valOf .G6 (n / 2) := by
      conv => lhs; arg 1; rw [hn]
      exact collatz_G6_odd (n / 2)
    let ⟨t, m, ht, heq⟩ := G6_exits_to_G3 (n / 2)
    refine ⟨t + 1, m, by omega, ?_⟩
    rw [iter_succ, hstep]
    exact heq
termination_by n

/-- Teorem 5.1 (1a): `G6` sınıfındaki her eleman sonlu adımda `G4`'e geçer. -/
theorem G6_exits_to_G4 (n : Nat) :
    ∃ t k : Nat, t ≥ 2 ∧ iter collatz t (valOf .G6 n) = valOf .G4 k := by
  let ⟨t, m, ht, heq⟩ := G6_exits_to_G3 n
  refine ⟨t + 1, 3 * m + 1, by omega, ?_⟩
  rw [iter_add collatz t 1 (valOf .G6 n), iter_succ, iter_zero, heq, collatz_G3]

/-- `3`'ün katından başlayan her `t ≥ 1` adımlı yürüyüş ya küçülür ya da çekirdeğe geçer. -/
theorem transient_progress (t x : Nat) (hx : x ≥ 1) (h3 : x % 3 = 0) (ht : t ≥ 1) :
    iter collatz t x < x ∨ IsCore (iter collatz t x) := by
  induction t generalizing x with
  | zero => omega
  | succ t ih =>
    cases t with
    | zero =>
      rw [iter_succ, iter_zero]
      by_cases he : x % 2 = 0
      · simp [collatz, he]
        exact Or.inl (by omega)
      · simp [collatz, he]
        right
        refine (isCore_iff_not_dvd3 (3 * x + 1) (by omega)).mpr ?_
        omega
    | succ t' =>
      rw [iter_succ]
      by_cases he : x % 2 = 0
      · have hcol : collatz x = x / 2 := by simp [collatz, he]
        have hx2_pos : x / 2 ≥ 1 := by omega
        have hx2_mod3 : (x / 2) % 3 = 0 := by omega
        have hsub := ih (x / 2) hx2_pos hx2_mod3 (by omega)
        rw [hcol]
        cases hsub with
        | inl hlt => exact Or.inl (by omega)
        | inr hcore => exact Or.inr hcore
      · have hcol : collatz x = 3 * x + 1 := by simp [collatz, he]
        have hcore1 : IsCore (collatz x) := by
          rw [hcol]
          refine (isCore_iff_not_dvd3 (3 * x + 1) (by omega)).mpr ?_
          omega
        exact Or.inr (core_closed_iter (t' + 1) (collatz x) hcore1)

/-- Teorem 5.1 (1b): `G3 ∪ G6` bölgesinde hiçbir Collatz döngüsü var olamaz. -/
theorem no_cycle_in_multiples_of_three (t x : Nat) (hx : x ≥ 1) (h3 : x % 3 = 0) (ht : t ≥ 1) :
    iter collatz t x ≠ x := by
  intro heq
  have hprog := transient_progress t x hx h3 ht
  rw [heq] at hprog
  cases hprog with
  | inl hlt => omega
  | inr hcore =>
    have hndvd := (isCore_iff_not_dvd3 x hx).mp hcore
    exact hndvd h3

/-- Çekirdek `{G1, G2, G4, G5}` içindeki her sayı en fazla `2` adımda `G4`'e ulaşır. -/
theorem core_reaches_G4_in_at_most_2 (x : Nat) (hx : IsCore x) :
    ∃ t k : Nat, t ≤ 2 ∧ iter collatz t x = valOf .G4 k := by
  have hx1 : x ≥ 1 := hx.1
  have hdec := ring_ray_decomposition x hx1
  have hcls := hx.2
  cases hr : classOf x with
  | G1 =>
    refine ⟨1, 3 * ringOf x, by omega, ?_⟩
    rw [iter_succ, iter_zero]
    conv => lhs; rw [← hdec, hr]
    exact collatz_G1 (ringOf x)
  | G2 =>
    by_cases he : ringOf x % 2 = 0
    · have hrn : ringOf x = 2 * (ringOf x / 2) := by omega
      refine ⟨2, 3 * (ringOf x / 2), by omega, ?_⟩
      rw [iter_succ, iter_succ, iter_zero]
      conv => lhs; arg 1; rw [← hdec, hr, hrn, collatz_G2_even]
      exact collatz_G1 (ringOf x / 2)
    · have hrn : ringOf x = 2 * (ringOf x / 2) + 1 := by omega
      refine ⟨1, ringOf x / 2, by omega, ?_⟩
      rw [iter_succ, iter_zero]
      conv => lhs; rw [← hdec, hr, hrn]
      exact collatz_G2_odd (ringOf x / 2)
  | G3 =>
    rw [hr] at hcls; simp at hcls
  | G4 =>
    refine ⟨0, ringOf x, by omega, ?_⟩
    rw [iter_zero]
    conv => lhs; rw [← hdec, hr]
  | G5 =>
    refine ⟨1, 3 * ringOf x + 2, by omega, ?_⟩
    rw [iter_succ, iter_zero]
    conv => lhs; rw [← hdec, hr]
    exact collatz_G5 (ringOf x)
  | G6 =>
    rw [hr] at hcls; simp at hcls

/-- Teorem 5.1 (2): Her `x ≥ 1` pozitif tam sayısı sonlu adımda `G4` kavşağına ulaşır. -/
theorem every_positive_reaches_G4 (x : Nat) (hx : x ≥ 1) :
    ∃ t k : Nat, iter collatz t x = valOf .G4 k := by
  have hdec := ring_ray_decomposition x hx
  cases hr : classOf x with
  | G1 =>
    have hcore : IsCore x := ⟨hx, Or.inl hr⟩
    let ⟨t, k, _, heq⟩ := core_reaches_G4_in_at_most_2 x hcore
    exact ⟨t, k, heq⟩
  | G2 =>
    have hcore : IsCore x := ⟨hx, Or.inr (Or.inl hr)⟩
    let ⟨t, k, _, heq⟩ := core_reaches_G4_in_at_most_2 x hcore
    exact ⟨t, k, heq⟩
  | G3 =>
    refine ⟨1, 3 * ringOf x + 1, ?_⟩
    rw [iter_succ, iter_zero]
    conv => lhs; rw [← hdec, hr]
    exact collatz_G3 (ringOf x)
  | G4 =>
    refine ⟨0, ringOf x, ?_⟩
    rw [iter_zero]
    conv => lhs; rw [← hdec, hr]
  | G5 =>
    have hcore : IsCore x := ⟨hx, Or.inr (Or.inr (Or.inr hr))⟩
    let ⟨t, k, _, heq⟩ := core_reaches_G4_in_at_most_2 x hcore
    exact ⟨t, k, heq⟩
  | G6 =>
    let ⟨t, k, _, heq⟩ := G6_exits_to_G4 (ringOf x)
    refine ⟨t, k, ?_⟩
    conv => lhs; rw [← hdec, hr]
    exact heq

/-- Önerme 5.2: `G4 → G2 → G1 → G4` temel çevrimini aynı halkada kapatan tek indeks `k = 0`'dır (`4 → 2 → 1 → 4`). -/
theorem fundamental_cycle_unique (k : Nat) :
    iter collatz 3 (valOf .G4 (4 * k)) = valOf .G4 (4 * k) ↔ k = 0 := by
  have h3 : iter collatz 3 (valOf .G4 (4 * k)) = valOf .G4 (3 * k) := by
    rw [iter_succ, iter_succ, iter_succ, iter_zero]
    rw [show 4 * k = 2 * (2 * k) from by omega, collatz_G4_even]
    rw [collatz_G2_even, collatz_G1]
  rw [h3]
  simp [valOf]
  omega

/-! ## 7. `G4` İlk-Dönüş Operatörü `phi(k)` ve Collatz Sanısı Eşdeğerliği (Bölüm 6) -/

/-- `G4` (`6k + 4`) katman indeksi üzerindeki ilk-dönüş (first-return) operatörü `Φ(k)`. -/
def phi (k : Nat) : Nat :=
  if k % 4 = 0 then (3 * k) / 4
  else if k % 4 = 2 then (k - 2) / 4
  else (3 * k + 1) / 2

theorem G4_return_mod4_eq0 (j : Nat) :
    iter collatz 3 (valOf .G4 (4 * j)) = valOf .G4 (phi (4 * j)) := by
  have hphi : phi (4 * j) = 3 * j := by
    have h0 : (4 * j) % 4 = 0 := by omega
    simp [phi, h0]
    omega
  rw [hphi, iter_succ, iter_succ, iter_succ, iter_zero]
  rw [show 4 * j = 2 * (2 * j) from by omega, collatz_G4_even]
  rw [collatz_G2_even, collatz_G1]

theorem G4_return_mod4_eq2 (j : Nat) :
    iter collatz 2 (valOf .G4 (4 * j + 2)) = valOf .G4 (phi (4 * j + 2)) := by
  have hphi : phi (4 * j + 2) = j := by
    have h2 : (4 * j + 2) % 4 = 2 := by omega
    simp [phi, h2]
  rw [hphi, iter_succ, iter_succ, iter_zero]
  rw [show 4 * j + 2 = 2 * (2 * j + 1) from by omega, collatz_G4_even]
  rw [collatz_G2_odd]

theorem G4_return_odd (m : Nat) :
    iter collatz 2 (valOf .G4 (2 * m + 1)) = valOf .G4 (phi (2 * m + 1)) := by
  have hphi : phi (2 * m + 1) = 3 * m + 2 := by
    have h0 : (2 * m + 1) % 4 ≠ 0 := by omega
    have h2 : (2 * m + 1) % 4 ≠ 2 := by omega
    simp [phi, h0, h2]
    omega
  rw [hphi, iter_succ, iter_succ, iter_zero]
  rw [collatz_G4_odd, collatz_G5]

/-- Her `k` için `G4(k)` değeri `2` veya `3` Collatz adımında `G4(phi k)`'ya döner. -/
theorem G4_first_return (k : Nat) :
    ∃ t : Nat, (t = 2 ∨ t = 3) ∧ iter collatz t (valOf .G4 k) = valOf .G4 (phi k) := by
  by_cases h0 : k % 4 = 0
  · have hk : k = 4 * (k / 4) := by omega
    refine ⟨3, Or.inr rfl, ?_⟩
    conv => lhs; arg 3; arg 2; rw [hk]
    conv => rhs; arg 2; arg 1; rw [hk]
    exact G4_return_mod4_eq0 (k / 4)
  · by_cases h2 : k % 4 = 2
    · have hk : k = 4 * (k / 4) + 2 := by omega
      refine ⟨2, Or.inl rfl, ?_⟩
      conv => lhs; arg 3; arg 2; rw [hk]
      conv => rhs; arg 2; arg 1; rw [hk]
      exact G4_return_mod4_eq2 (k / 4)
    · have hk : k = 2 * (k / 2) + 1 := by omega
      refine ⟨2, Or.inl rfl, ?_⟩
      conv => lhs; arg 3; arg 2; rw [hk]
      conv => rhs; arg 2; arg 1; rw [hk]
      exact G4_return_odd (k / 2)

/-- `phi` üzerindeki `s` adımlı her yineleme, `collatz` üzerinde sonlu adımda gerçekleşir. -/
theorem phi_iter_implies_collatz_iter (s k : Nat) :
    ∃ t : Nat, iter collatz t (valOf .G4 k) = valOf .G4 (iter phi s k) := by
  induction s generalizing k with
  | zero => exact ⟨0, rfl⟩
  | succ s ih =>
    let ⟨t1, _, ht1⟩ := G4_first_return k
    let ⟨t2, ht2⟩ := ih (phi k)
    refine ⟨t1 + t2, ?_⟩
    rw [iter_add, ht1, ht2, iter_succ]

def ReachesOne (x : Nat) : Prop :=
  ∃ t : Nat, iter collatz t x = 1

def CollatzConjecture : Prop :=
  ∀ x : Nat, x ≥ 1 → ReachesOne x

def PhiReachesZero : Prop :=
  ∀ k : Nat, ∃ s : Nat, iter phi s k = 0

/-- `G4(k)` `1`'e ulaşıyorsa, `phi` yinelemesi altında `k` mutlaka `0`'a ulaşır. -/
theorem reaches_one_implies_phi_zero (t k : Nat)
    (h : iter collatz t (valOf .G4 k) = 1) : ∃ s : Nat, iter phi s k = 0 := by
  by_cases hk0 : k = 0
  · exact ⟨0, by rw [hk0, iter_zero]⟩
  · by_cases h0 : k % 4 = 0
    · have hj_ge : k / 4 ≥ 1 := by omega
      have hk : k = 4 * (k / 4) := by omega
      have hcases : t = 0 ∨ t = 1 ∨ t = 2 ∨ t ≥ 3 := by omega
      have ht_ge : t ≥ 3 := by
        cases hcases with
        | inl ht0 =>
          rw [ht0, iter_zero] at h; simp [valOf] at h
        | inr ht123 =>
          cases ht123 with
          | inl ht1 =>
            rw [ht1, iter_succ, iter_zero, hk, show 4 * (k / 4) = 2 * (2 * (k / 4)) from by omega,
                collatz_G4_even] at h
            simp [valOf] at h
          | inr ht23 =>
            cases ht23 with
            | inl ht2 =>
              rw [ht2, iter_succ, iter_succ, iter_zero, hk,
                  show 4 * (k / 4) = 2 * (2 * (k / 4)) from by omega,
                  collatz_G4_even, collatz_G2_even] at h
              simp [valOf] at h; omega
            | inr ht3 => exact ht3
      have hret : iter collatz 3 (valOf .G4 k) = valOf .G4 (phi k) := by
        have h1 := G4_return_mod4_eq0 (k / 4)
        rw [← hk] at h1
        exact h1
      have hdecomp : t = 3 + (t - 3) := by omega
      have hnext : iter collatz (t - 3) (valOf .G4 (phi k)) = 1 := by
        rw [hdecomp, iter_add, hret] at h
        exact h
      have hlt : t - 3 < t := by omega
      let ⟨s, hs⟩ := reaches_one_implies_phi_zero (t - 3) (phi k) hnext
      exact ⟨s + 1, by rw [iter_succ]; exact hs⟩
    · by_cases h2 : k % 4 = 2
      · have hk : k = 4 * (k / 4) + 2 := by omega
        have hcases : t = 0 ∨ t = 1 ∨ t ≥ 2 := by omega
        have ht_ge : t ≥ 2 := by
          cases hcases with
          | inl ht0 =>
            rw [ht0, iter_zero] at h; simp [valOf] at h
          | inr ht12 =>
            cases ht12 with
            | inl ht1 =>
              rw [ht1, iter_succ, iter_zero, hk,
                  show 4 * (k / 4) + 2 = 2 * (2 * (k / 4) + 1) from by omega,
                  collatz_G4_even] at h
              simp [valOf] at h
            | inr ht2 => exact ht2
        have hret : iter collatz 2 (valOf .G4 k) = valOf .G4 (phi k) := by
          have h1 := G4_return_mod4_eq2 (k / 4)
          rw [← hk] at h1
          exact h1
        have hdecomp : t = 2 + (t - 2) := by omega
        have hnext : iter collatz (t - 2) (valOf .G4 (phi k)) = 1 := by
          rw [hdecomp, iter_add, hret] at h
          exact h
        have hlt : t - 2 < t := by omega
        let ⟨s, hs⟩ := reaches_one_implies_phi_zero (t - 2) (phi k) hnext
        exact ⟨s + 1, by rw [iter_succ]; exact hs⟩
      · have hk : k = 2 * (k / 2) + 1 := by omega
        have hcases : t = 0 ∨ t = 1 ∨ t ≥ 2 := by omega
        have ht_ge : t ≥ 2 := by
          cases hcases with
          | inl ht0 =>
            rw [ht0, iter_zero] at h; simp [valOf] at h
          | inr ht12 =>
            cases ht12 with
            | inl ht1 =>
              rw [ht1, iter_succ, iter_zero, hk, collatz_G4_odd] at h
              simp [valOf] at h
            | inr ht2 => exact ht2
        have hret : iter collatz 2 (valOf .G4 k) = valOf .G4 (phi k) := by
          have h1 := G4_return_odd (k / 2)
          rw [← hk] at h1
          exact h1
        have hdecomp : t = 2 + (t - 2) := by omega
        have hnext : iter collatz (t - 2) (valOf .G4 (phi k)) = 1 := by
          rw [hdecomp, iter_add, hret] at h
          exact h
        have hlt : t - 2 < t := by omega
        let ⟨s, hs⟩ := reaches_one_implies_phi_zero (t - 2) (phi k) hnext
        exact ⟨s + 1, by rw [iter_succ]; exact hs⟩
termination_by t

/-- Ana İndirgeme Teoremi: Collatz Sanısı ile `PhiReachesZero` tamamen eşdeğerdir. -/
theorem collatz_iff_phi_reaches_zero : CollatzConjecture ↔ PhiReachesZero := by
  constructor
  · intro hC k
    let ⟨t, ht⟩ := hC (valOf .G4 k) (valOf_pos .G4 k)
    exact reaches_one_implies_phi_zero t k ht
  · intro hP x hx
    let ⟨t1, k, ht1⟩ := every_positive_reaches_G4 x hx
    let ⟨s, hs⟩ := hP k
    let ⟨t2, ht2⟩ := phi_iter_implies_collatz_iter s k
    rw [hs] at ht2
    have h4to1 : iter collatz 2 (valOf .G4 0) = 1 := by decide
    refine ⟨t1 + (t2 + 2), ?_⟩
    rw [iter_add, ht1, iter_add, ht2, h4to1]

/-! ## 8. Somut Doğrulanmış Örnekler (`by decide`) -/

example : iter collatz 16 7 = 1 := by decide
example : iter collatz 14 11 = 1 := by decide
example : iter phi 7 4 = 0 := by decide
example : iter collatz 3 (valOf .G6 3) = valOf .G3 0 := by decide

end CollatzMod6
