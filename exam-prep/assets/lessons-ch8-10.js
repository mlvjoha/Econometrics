/* Deep teaching layer, chapters 8–10. Numbers are my own illustrations unless marked as from the slides or the assignment. */
(function () {
  const R = String.raw;
  const C = window.COURSE = window.COURSE || {};
  const L = C.lessons = C.lessons || {};
  const G = C.formulaGuide = C.formulaGuide || {};

  /* ================================================================ CHAPTER 8 */
  L.ch8 = {
    prereq: R`<p>You need: multiple regression interpretation (Chapter 6), perfect collinearity and A4 (Chapter 6), log models and the exact formula \(100(e^{\beta}-1)\) (Chapter 7), and interactions (Chapter 7).</p>
<div class="callout warn"><b>Source note.</b> No dummy-variable slides were uploaded, so this chapter follows the course textbook (Wooldridge, Ch. 7) and Assignment Q4. All numbers below are my own illustrations unless marked “Assignment”.</div>`,
    topics: [
      {
        id: 'dummy', title: 'Dummy variables, base groups and the dummy trap', secs: ['intercept', 'trap'],
        formulas: ['Group difference'],
        intro: R`<h4>What is it?</h4>
<p>A <b>dummy variable</b> is a 0/1 switch: female = 1 for women, 0 for men; union = 1 for members. It lets qualitative information enter a regression.</p>
<h4>How does it work?</h4>
<ol><li>In \(wage=\beta_0+\delta_0female+\beta_1educ+u\), plug in the two values: men (female = 0) have intercept β₀; women (female = 1) have intercept β₀ + δ₀.</li><li>The slope on educ is the same for both: two <b>parallel lines</b>. δ₀ is the vertical gap between them.</li><li>So δ₀ = difference in expected wage between women and men <b>with the same education</b>.</li><li>The group coded 0 is the <b>base (reference) group</b>. Every dummy coefficient is a comparison with it.</li></ol>
<h4>The dummy variable trap</h4>
<p>If you include <em>both</em> female and male with an intercept, then female + male = 1 = the constant column: perfect collinearity (A4 fails), and OLS cannot be computed. Rule: a variable with <b>g categories needs g − 1 dummies</b>.</p>
<div class="analogy"><b>Analogy.</b> A base group is like sea level: heights of mountains are measured relative to it. You never need a separate “height of sea level” coefficient; the intercept plays that role.</div>`,
        terms: [['Dummy variable', 'Binary 0/1 indicator of a group or condition.'], ['Base (reference) group', 'The category with all dummies = 0; its intercept is β₀.'], ['Intercept shift', 'The dummy moves the line up or down for one group; slopes stay equal.'], ['Dummy variable trap', 'Including all g category dummies plus an intercept: perfect collinearity.'], ['g − 1 rule', 'A categorical variable with g categories enters with g − 1 dummies.']],
        examples: [
          { lvl: 1, title: 'Interpret a dummy coefficient',
            q: R`\(\widehat{wage}=7.10-2.51\,female+0.65\,educ\) ($/hour). (a) Interpret −2.51. (b) Predict wages of a man and a woman with 12 years of education.`,
            ask: 'Meaning of a dummy coefficient and two predictions.',
            given: ['Fitted equation; female = 1 for women.'],
            find: 'Interpretation, two predicted wages.',
            method: 'Plug in female = 0 and female = 1.',
            why: 'A dummy shifts the intercept.',
            spot: 'A 0/1 regressor with a group name.',
            steps: [R`(a) Holding education fixed, women earn on average $2.51/hour less than men (the base group).`, R`(b) Man: 7.10 + 0.65 × 12 = 14.90.`, R`Woman: 7.10 − 2.51 + 7.80 = 12.39 (gap 2.51 at every education level).`],
            answer: '(a) −$2.51 vs men, same educ. (b) $14.90 and $12.39.',
            logic: R`<p>Always say “relative to the base group” and “holding … fixed”. The gap is the same at every educ because the lines are parallel.</p>` },
          { lvl: 2, title: 'Three categories and changing the base',
            q: R`Region ∈ {East, Central, West}, East is the base: \(\hat y=20+3\,Central+5\,West\). (a) Predicted y in each region. (b) West vs Central. (c) Rewrite the equation with West as the base.`,
            ask: 'Multiple categories and reference groups.',
            given: ['Two dummies for three regions.'],
            find: 'Three predictions, one difference, a new equation.',
            method: 'Each coefficient = difference from the base.',
            why: 'g − 1 dummies; base absorbed in the intercept.',
            spot: 'A categorical variable with several values.',
            steps: [R`(a) East 20; Central 23; West 25.`, R`(b) 5 − 3 = 2.`, R`(c) West base: intercept 25; East dummy 20 − 25 = −5; Central dummy 23 − 25 = −2 ⇒ \(\hat y=25-5\,East-2\,Central\).`],
            answer: '(a) 20, 23, 25. (b) 2. (c) ŷ = 25 − 5 East − 2 Central.',
            logic: R`<p>Changing the base changes the numbers but not the predictions or the differences between groups.</p>` },
          { lvl: 3, title: 'Categories, ordinal data and a t test (exam style)',
            q: R`Education level has 4 categories: primary (base), secondary, bachelor, master. \(\widehat{wage}=8+2\,sec+5\,bach+8\,mast\), se(bach) = 1.5. (a) Why not include all four dummies? (b) Bachelor vs master difference. (c) Is the bachelor premium (vs primary) significant at 5%? (d) Why not one variable level = 1, 2, 3, 4?`,
            ask: 'g − 1 rule, comparisons, a test and ordinal coding.',
            given: ['Three dummy coefficients; se(bach).'],
            find: 'Four short answers.',
            method: 'Dummy logic; t = β̂/se.',
            why: 'Typical exam combination.',
            spot: 'Ordered categories (ratings, education levels).',
            steps: [
              R`(a) sec + bach + mast + prim = 1 = intercept ⇒ dummy trap (perfect collinearity).`,
              R`(b) 8 − 5 = 3 $/hour more for master.`,
              R`(c) t = 5/1.5 = 3.33 &gt; 1.96 ⇒ significant.`,
              R`(d) A single 1–4 variable forces equal steps (each level adds the same amount). Dummies let each step differ: here +2, +3, +3.`
            ],
            answer: '(a) Dummy trap. (b) 3. (c) t = 3.33, yes. (d) Dummies allow unequal steps.',
            logic: R`<p>Ordinal information can be coded with dummies so that each step can have its own effect, at the cost of more parameters.</p>` }
        ],
        mistakes: [['Including a dummy for every category plus an intercept.', 'Wanting all groups “in”.', 'Omit one: g − 1 dummies.'], ['Interpreting a dummy coefficient without naming the base.', 'Base is invisible in the equation.', 'Say “compared with …”.'], ['Reading δ₀ as the raw group difference.', 'Ignoring controls.', 'It is the difference holding other regressors fixed.']],
        confuse: [['Intercept dummy', 'Slope (interaction) dummy', 'Shifts the line vs changes its slope.'], ['Base group', 'Omitted variable', 'A coding choice vs a missing regressor causing bias.']],
        tips: ['Key concept #14: define a dummy, the base group and the trap.', 'Testing a group difference = t test of the dummy coefficient.'],
        practice: [
          { lvl: 1, type: 'num', q: R`\(\hat y=10+4D+2x\). Difference in ŷ between D = 1 and D = 0 at the same x?`, answer: 4, hint: 'Coefficient on D.', sol: '4.' },
          { lvl: 1, type: 'num', q: 'A variable has 6 categories. How many dummies with an intercept?', answer: 5, hint: 'g − 1.', sol: '5.' },
          { lvl: 1, type: 'tf', q: 'Including male and female dummies plus an intercept causes perfect collinearity.', answer: true, why: 'male + female = 1.', sol: 'True (dummy trap).' },
          { lvl: 2, type: 'num', q: 'Base East: ŷ = 50 − 6 North + 4 South. Predicted y for South minus North?', answer: 10, hint: '4 − (−6).', sol: '10.' },
          { lvl: 2, type: 'mcq', q: 'In wage = β₀ + δ₀female + β₁educ + u, β₀ is…', options: ['the intercept for women', 'the intercept for men (base group)', 'the gender gap', 'the return to education'], answer: 1, why: ['Women: β₀ + δ₀.', 'Correct.', 'That is δ₀.', 'That is β₁.'], sol: 'Base group = female = 0.' },
          { lvl: 2, type: 'num', q: 'δ̂₀ = −1.2, se = 0.4. t statistic?', answer: -3, hint: 'Ratio.', sol: '−3.' },
          { lvl: 3, type: 'num', q: 'Base = West: ŷ = 25 − 5 East − 2 Central. With East as base, what is the West coefficient?', answer: 5, hint: 'West − East = 25 − 20.', sol: '5.' },
          { lvl: 3, type: 'mcq', q: 'Credit ratings 0–4 entered as one variable CR imposes…', options: ['nothing', 'equal effect of each one-step increase', 'a dummy trap', 'heteroskedasticity'], answer: 1, why: ['It does restrict the model.', 'Correct.', 'No.', 'No.'], sol: 'Dummies for each rating relax this.' },
          { lvl: 3, type: 'tf', q: 'Changing the base group changes predicted values.', answer: false, why: 'Only the parameterisation changes.', sol: 'False.' }
        ],
        take: ['A dummy shifts the intercept: δ₀ = group difference holding other x fixed.', 'Base group = all dummies 0; coefficients are relative to it.', 'g categories ⇒ g − 1 dummies (dummy trap otherwise).']
      },
      {
        id: 'dlog', title: 'Dummies in log models: approximate and exact % differences', secs: ['logs'],
        formulas: ['Exact % effect of a dummy in a log model'],
        intro: R`<h4>What is it?</h4>
<p>In \(\ln(y)=\beta_0+\delta_0D+\dots\), the dummy coefficient is a difference in <b>logs</b>, so it measures a <b>percentage</b> gap between the two groups.</p>
<h4>How does it work?</h4>
<ol><li>Approximate: \(100\delta_0\)% (good when |δ₀| is small, say below 0.1).</li><li>Exact: \(\ln y_1-\ln y_0=\delta_0\Rightarrow y_1/y_0=e^{\delta_0}\Rightarrow\%\text{ gap}=100(e^{\delta_0}-1)\).</li><li>A dummy jumps from 0 to 1, a discrete change, so the exact formula is usually preferred when δ₀ is not small.</li></ol>
<div class="analogy"><b>Analogy.</b> “20% less” and “25% more” describe the same two prices (80 vs 100) from different starting points. The exact formula takes the base group as the starting point.</div>`,
        terms: [['Log-point difference', 'δ₀ itself: difference in ln y.'], ['Exact % difference', '100(e^{δ₀} − 1).'], ['Base group', 'The comparison point (D = 0).']],
        examples: [
          { lvl: 1, title: 'Union premium',
            q: R`\(\widehat{\ln wage}=\dots+0.25\,union\). Approximate and exact union wage premium.`,
            ask: '% gap union vs non-union.',
            given: ['δ̂ = 0.25.'],
            find: 'Two percentages.',
            method: R`100δ̂ and \(100(e^{\hat\delta}-1)\).`,
            why: 'ln y on the left, dummy on the right.',
            spot: 'Log outcome + dummy.',
            steps: [R`Approx: 25%.`, R`Exact: \(e^{0.25}=1.2840\) ⇒ 28.4%.`],
            answer: '≈ 25% (exact 28.4%).',
            logic: R`<p>For a positive δ̂ the approximation understates the gap.</p>` },
          { lvl: 2, title: 'Gender gap (Assignment Q4)',
            q: R`Assignment Q4: the female coefficient in a log-earnings regression is −0.220. Approximate and exact % difference, women vs men.`,
            ask: 'Exact gender gap.',
            given: ['δ̂ = −0.220.'],
            find: 'Two percentages.',
            method: 'Same formulas.',
            why: 'Assignment question.',
            spot: '“By how many percent …?” with a log outcome.',
            steps: [R`Approx: −22%.`, R`Exact: \(e^{-0.22}=0.8025\) ⇒ \(100(0.8025-1)=-19.7\%\).`],
            answer: 'Women earn ≈ 22% less (exactly 19.7% less), holding the other regressors fixed.',
            logic: R`<p>For a negative δ̂ the approximation overstates the size of the gap.</p>` },
          { lvl: 3, title: 'Switching the comparison (exam style)',
            q: R`Same δ̂ = −0.22. (a) By what exact % do men out-earn women? (b) Why is this not simply +19.7%? (c) If se(δ̂) = 0.036, is the gap significant at 1%?`,
            ask: 'Reverse comparison and a test.',
            given: ['δ̂ = −0.22, se = 0.036.'],
            find: 'Exact men-vs-women %, an explanation, a test.',
            method: R`Men vs women: \(100(e^{0.22}-1)\); t = δ̂/se.`,
            why: 'Percentages depend on the base.',
            spot: '“Relative to women…”.',
            steps: [R`(a) \(e^{0.22}=1.2461\) ⇒ men earn 24.6% more.`, R`(b) The base changed: 19.7% of the men’s wage equals 24.6% of the (smaller) women’s wage.`, R`(c) t = −0.22/0.036 = −6.1; |t| &gt; 2.576 ⇒ significant at 1%.`],
            answer: '(a) +24.6%. (b) Different base. (c) Yes, t ≈ −6.1.',
            logic: R`<p>Log differences are symmetric (±0.22), percentages are not. State which group is the base.</p>` }
        ],
        mistakes: [['Reading −0.22 as −0.22%.', 'Forgetting ×100.', 'It is about −22%.'], ['Using the approximation for large δ̂.', 'Convenience.', 'Use 100(e^{δ̂} − 1).']],
        confuse: [['100δ̂', '100(e^{δ̂} − 1)', 'Approximate vs exact.'], ['Women vs men', 'Men vs women', 'Different bases, different %.']],
        tips: ['Assignment Q4 asks for this exact calculation.', 'e^{x} ≈ 1 + x only for small x.'],
        practice: [
          { lvl: 1, type: 'num', q: 'δ̂ = 0.10 in a log model. Exact % difference? (2 decimals)', answer: 10.52, tol: 0.02, hint: '100(e^{0.1} − 1).', sol: '10.52%.' },
          { lvl: 1, type: 'num', q: 'δ̂ = −0.05. Approximate % difference?', answer: -5, hint: '100δ̂.', sol: '−5%.' },
          { lvl: 1, type: 'tf', q: 'For small δ̂, 100δ̂ is a good approximation of the % difference.', answer: true, why: 'ln(1 + c) ≈ c.', sol: 'True.' },
          { lvl: 2, type: 'num', q: 'δ̂ = −0.30. Exact % difference? (1 decimal)', answer: -25.9, tol: 0.1, hint: '100(e^{−0.3} − 1).', sol: 'e^{−0.3} = 0.7408 ⇒ −25.9%.' },
          { lvl: 2, type: 'num', q: 'δ̂ = 0.40. Exact % difference? (1 decimal)', answer: 49.2, tol: 0.15, hint: 'e^{0.4} = 1.4918.', sol: '49.2%.' },
          { lvl: 2, type: 'mcq', q: 'δ̂ = 0.25 (union). The approximation 25%…', options: ['overstates the exact premium', 'understates the exact premium', 'is exact', 'has the wrong sign'], answer: 1, why: ['Exact is 28.4%.', 'Correct.', 'No.', 'No.'], sol: 'e^x − 1 > x for x > 0.' },
          { lvl: 3, type: 'num', q: 'Women vs men exact gap is −15%. What is δ̂? (4 decimals)', answer: -0.1625, tol: 0.001, hint: 'ln(0.85).', sol: 'ln 0.85 = −0.1625.' },
          { lvl: 3, type: 'num', q: 'δ̂ = −0.22 (women vs men). Exact % by which men out-earn women? (1 decimal)', answer: 24.6, tol: 0.1, hint: '100(e^{0.22} − 1).', sol: '24.6%.' },
          { lvl: 3, type: 'tf', q: 'If δ̂ = −0.22, then men earn exactly 22% more than women.', answer: false, why: 'Exact: 24.6% more.', sol: 'False.' }
        ],
        take: ['ln y with a dummy: ≈ 100δ̂ % gap; exact 100(e^{δ̂} − 1).', 'Use exact when |δ̂| is not small; state the base group.']
      },
      {
        id: 'dinter', title: 'Dummy interactions: different slopes for different groups', secs: ['interact'],
        formulas: ['Slope for D = 1 group'],
        intro: R`<h4>What is it?</h4>
<p>Interacting a dummy with a continuous variable lets the <b>slope</b> differ by group: \(\ln(earn)=\beta_0+\beta_1educ+\beta_2exper+\delta_0female+\delta_1(educ\times female)+u\).</p>
<h4>How to read it</h4>
<ul><li>Men: intercept β₀, return to education β₁.</li><li>Women: intercept β₀ + δ₀, return to education β₁ + δ₁.</li><li>δ₁ = difference in the return (women − men). δ₀ = gap at educ = 0 (often meaningless).</li><li>Gap at education e: δ₀ + δ₁e.</li><li>Tests: H₀: δ₁ = 0 (same slope: t test); H₀: δ₀ = δ₁ = 0 (same whole function: F test).</li></ul>
<div class="analogy"><b>Analogy.</b> Two staircases may start at different heights (intercepts) and have steps of different sizes (slopes). The dummy shifts the start; the interaction changes the step size.</div>`,
        terms: [['Slope dummy', 'D × x: lets the slope on x differ for D = 1.'], ['δ₁', 'Difference in slopes between groups.'], ['Gap at x = e', 'δ₀ + δ₁e.']],
        examples: [
          { lvl: 1, title: 'Two slopes from one equation',
            q: R`\(\widehat{wage}=4+1.0\,educ-1.0\,female-0.2\,educ\times female\). Write the line for men and for women.`,
            ask: 'Group-specific equations.',
            given: ['Coefficients with an interaction.'],
            find: 'Two lines.',
            method: 'Set female = 0 and female = 1.',
            why: 'Interaction changes the slope.',
            spot: 'D × x term.',
            steps: [R`Men: ŵ = 4 + 1.0 educ.`, R`Women: ŵ = (4 − 1) + (1.0 − 0.2) educ = 3 + 0.8 educ.`],
            answer: 'Men 4 + 1.0 educ; women 3 + 0.8 educ.',
            logic: R`<p>Each extra year of education raises women’s predicted wage by 0.8, men’s by 1.0 in this example.</p>` },
          { lvl: 2, title: 'The gap depends on education',
            q: R`\(\widehat{\ln earn}=1.0+0.08\,educ+0.02\,exper-0.30\,female+0.01\,educ\times female\) (illustrative). (a) Return to education for each group. (b) Approximate gender gap at educ = 12 and 16. (c) At what educ would the gap vanish?`,
            ask: 'Slopes and a varying gap.',
            given: ['δ̂₀ = −0.30, δ̂₁ = 0.01.'],
            find: 'Two returns, two gaps, a break-even point.',
            method: 'β₁ + δ₁; δ₀ + δ₁e.',
            why: 'Log model: differences ≈ % gaps.',
            spot: 'Assignment Q4-type model.',
            steps: [R`(a) Men 8%, women 9% per year.`, R`(b) e = 12: −0.30 + 0.12 = −0.18 (≈ −18%). e = 16: −0.14 (≈ −14%).`, R`(c) −0.30 + 0.01e = 0 ⇒ e = 30 years, far outside the data.`],
            answer: '(a) 8% and 9%. (b) ≈ −18%, ≈ −14%. (c) 30 (not meaningful).',
            logic: R`<p>δ₀ = −0.30 is the gap at zero education, an extrapolation. Report gaps at realistic values.</p>` },
          { lvl: 3, title: 'Testing slope and intercept differences (exam style)',
            q: R`Same model, n = 526. se(δ̂₁) = 0.008. Unrestricted R² = 0.30; restricted (no female, no educ × female) R² = 0.26. (a) Test H₀: δ₁ = 0 at 5%. (b) Test H₀: δ₀ = δ₁ = 0 at 1%. (c) Explain why the results can differ.`,
            ask: 'One t test and one F test.',
            given: ['n = 526, k = 4, q = 2.'],
            find: 'Two decisions and an explanation.',
            method: R`t = δ̂₁/se; \(F=\frac{(R^2_{ur}-R^2_r)/q}{(1-R^2_{ur})/(n-k-1)}\).`,
            why: 'Same-slope vs same-function hypotheses.',
            spot: '“Is the return the same for both groups?”, “is the whole earnings function the same?”.',
            steps: [
              R`(a) t = 0.01/0.008 = 1.25 &lt; 1.96 ⇒ fail to reject equal returns.`,
              R`(b) df = 526 − 4 − 1 = 521. F = (0.04/2)/(0.70/521) = 0.02/0.001344 = 14.9 &gt; 4.61 ⇒ reject.`,
              R`(c) (a) tests only the slope; (b) tests slope and intercept together. Women may earn less at all education levels (intercept) even if the return is similar.`
            ],
            answer: '(a) Fail to reject (t = 1.25). (b) Reject (F ≈ 14.9). (c) Different hypotheses.',
            logic: R`<p>The F test answers “is there any gender difference in this earnings function?”, which is broader than the t test on δ₁.</p>` }
        ],
        mistakes: [['Reading δ₀ as the gender gap at typical education.', 'It looks like the main effect.', 'It is the gap at educ = 0.'], ['Using a t test for H₀: δ₀ = δ₁ = 0.', 'Two restrictions need an F test.', 'Use F with q = 2.']],
        confuse: [['δ₀ (intercept difference)', 'δ₁ (slope difference)', 'Shift vs tilt.']],
        tips: ['Write each group’s equation separately before interpreting.', 'One restriction ⇒ t; several ⇒ F.'],
        practice: [
          { lvl: 1, type: 'num', q: 'β̂₁ = 0.6, δ̂₁ = 0.15. Slope for the D = 1 group?', answer: 0.75, hint: 'β₁ + δ₁.', sol: '0.75.' },
          { lvl: 1, type: 'tf', q: 'With D × x included, δ₀ is the group gap at x = 0.', answer: true, why: 'Gap = δ₀ + δ₁x.', sol: 'True.' },
          { lvl: 1, type: 'num', q: 'δ̂₀ = 2, δ̂₁ = −0.5. Gap at x = 6?', answer: -1, hint: '2 − 3.', sol: '−1.' },
          { lvl: 2, type: 'num', q: 'δ̂₀ = −0.4, δ̂₁ = 0.02. Education level at which the (log) gap is zero?', answer: 20, hint: '0.4/0.02.', sol: '20.' },
          { lvl: 2, type: 'mcq', q: 'H₀: δ₀ = δ₁ = 0 is tested with…', options: ['a t test on δ₁', 'an F test with q = 2', 'R²', 'a test of β₁'], answer: 1, why: ['Only one restriction.', 'Correct.', 'Not a test.', 'Unrelated.'], sol: 'Two restrictions ⇒ F.' },
          { lvl: 2, type: 'num', q: R`\(\hat y=5+2x+3D+1.5xD\). Predict y for D = 1, x = 4.`, answer: 22, hint: '5 + 8 + 3 + 6.', sol: '22.' },
          { lvl: 3, type: 'num', q: 'R²_ur = 0.50, R²_r = 0.45, q = 2, n = 105, k = 4. F?', answer: 5, hint: '(0.05/2)/(0.5/100).', sol: '0.025/0.005 = 5.' },
          { lvl: 3, type: 'num', q: 'In a log model, women’s return to education is 0.09 and men’s 0.08. What is δ̂₁?', answer: 0.01, hint: 'Women − men.', sol: '0.01.' },
          { lvl: 3, type: 'tf', q: 'If δ₁ is insignificant, there can still be a significant gender difference in earnings.', answer: true, why: 'The intercept gap δ₀ may be significant.', sol: 'True.' }
        ],
        take: ['D × x lets slopes differ: slope for D = 1 is β₁ + δ₁.', 'Gap at x = e is δ₀ + δ₁e.', 'Same slope: t test of δ₁; same function: F test of δ₀ = δ₁ = 0.']
      },
      {
        id: 'lpm', title: 'Binary outcomes: the linear probability model', secs: ['lpm'],
        formulas: ['LPM variance'],
        intro: R`<h4>What is it?</h4>
<p>When y itself is a dummy (employed = 1, not = 0), OLS still works: \(E(y\mid x)=P(y=1\mid x)\), so the regression line predicts a <b>probability</b>. This is the <b>linear probability model (LPM)</b>.</p>
<h4>How to read it</h4>
<ul><li>β_j = change in the probability that y = 1 per one-unit increase in x_j, other factors fixed. Report it in <b>percentage points</b>.</li><li>Fitted values are predicted probabilities, but they can fall below 0 or above 1: a known weakness.</li><li>Because y is 0/1, \(Var(y\mid x)=p(x)[1-p(x)]\), which changes with x: the LPM is <b>always heteroskedastic</b>. Use robust standard errors or WLS (Chapter 10).</li></ul>
<div class="analogy"><b>Analogy.</b> A coin whose chance of heads is 50% is the most unpredictable (variance 0.25). A coin that lands heads 95% of the time is nearly predictable (variance 0.0475). In an LPM each person has their own “coin”, so the variance differs by person.</div>`,
        terms: [['Binary dependent variable', 'y ∈ {0, 1}.'], ['Response probability', 'P(y = 1 | x).'], ['Percentage point', 'A difference of 0.01 in a probability.'], ['LPM heteroskedasticity', 'Var(y | x) = p(x)[1 − p(x)].']],
        examples: [
          { lvl: 1, title: 'Interpret an LPM',
            q: R`\(\widehat{P}(employed)=0.20+0.05\,educ-0.10\,kids\). (a) Interpret 0.05. (b) Predicted probability for educ = 12, kids = 2.`,
            ask: 'Probability effects and a prediction.',
            given: ['LPM coefficients.'],
            find: 'Interpretation, a probability.',
            method: 'β = change in P(y = 1).',
            why: 'y is binary.',
            spot: 'Dependent variable is 0/1.',
            steps: [R`(a) One more year of education raises the employment probability by 0.05 = 5 percentage points, kids fixed.`, R`(b) 0.20 + 0.60 − 0.20 = 0.60.`],
            answer: '(a) +5 pp. (b) 0.60.',
            logic: R`<p>Say “percentage points”, not “percent”: 0.60 → 0.65 is +5 pp (+8.3%).</p>` },
          { lvl: 2, title: 'The variance depends on x',
            q: R`Compute Var(y | x) for predicted probabilities 0.10, 0.50 and 0.90. What does this imply for OLS standard errors?`,
            ask: 'Heteroskedasticity of the LPM.',
            given: ['Three probabilities.'],
            find: 'Three variances and a conclusion.',
            method: 'p(1 − p).',
            why: 'Bernoulli variance.',
            spot: '“Why is the LPM heteroskedastic?”',
            steps: [R`0.1 × 0.9 = 0.09; 0.5 × 0.5 = 0.25; 0.9 × 0.1 = 0.09.`, R`The variance changes with x (through p(x)), so A5 fails. Usual OLS standard errors are invalid; use robust SEs or WLS.`],
            answer: '0.09, 0.25, 0.09: heteroskedastic.',
            logic: R`<p>OLS remains unbiased in the LPM (if A1–A4 hold); only inference and efficiency are affected.</p>` },
          { lvl: 3, title: 'Probabilities outside [0, 1] (exam style)',
            q: R`Same LPM. (a) Predicted probability for educ = 18, kids = 0. (b) Why is this a problem? (c) If you planned WLS with \(\hat h=\hat y(1-\hat y)\), what happens for this person? (d) Recommendation.`,
            ask: 'LPM weakness and its consequence for WLS.',
            given: ['LPM coefficients.'],
            find: 'A prediction and three comments.',
            method: 'Plug in; check the sign of ĥ.',
            why: 'Links to Chapter 10.',
            spot: 'Extreme x values in an LPM.',
            steps: [R`(a) 0.20 + 0.90 − 0 = 1.10.`, R`(b) A probability cannot exceed 1: the linear form cannot be right everywhere.`, R`(c) ĥ = 1.10 × (−0.10) = −0.11 &lt; 0: an impossible variance, so this observation cannot get a WLS weight.`, R`(d) If many fitted values are outside (0, 1), use OLS with robust standard errors instead of WLS (Lecture 10).`],
            answer: '(a) 1.10. (b) Impossible probability. (c) Negative ĥ. (d) OLS + robust SE.',
            logic: R`<p>The LPM is simple and often fine near the middle of the data, but its linearity breaks at the extremes.</p>` }
        ],
        mistakes: [['Saying “5 percent” for a 0.05 coefficient.', 'Mixing % and pp.', 'It is 5 percentage points.'], ['Using usual SEs in an LPM.', 'Forgetting built-in heteroskedasticity.', 'Use robust SEs.']],
        confuse: [['Percentage points', 'Percent', 'Absolute vs relative change in a probability.']],
        tips: ['LPM appears in Lecture 10 slides 38–41: know Var(y|x) = p(1 − p) and ĥ = ŷ(1 − ŷ).'],
        practice: [
          { lvl: 1, type: 'num', q: 'p(x) = 0.3. Var(y | x)?', answer: 0.21, hint: 'p(1 − p).', sol: '0.21.' },
          { lvl: 1, type: 'num', q: 'β̂ = 0.038 per year of education. Change in probability for 4 more years (in percentage points)?', answer: 15.2, hint: '0.038 × 4 × 100.', sol: '15.2 pp.' },
          { lvl: 1, type: 'tf', q: 'In an LPM, fitted values are always between 0 and 1.', answer: false, why: 'They can fall outside.', sol: 'False.' },
          { lvl: 2, type: 'num', q: R`\(\hat P=0.1+0.02x\). At what x does the predicted probability reach 1?`, answer: 45, hint: '0.9/0.02.', sol: '45.' },
          { lvl: 2, type: 'mcq', q: 'Why is the LPM necessarily heteroskedastic?', options: ['Because n is small', 'Because Var(y|x) = p(x)[1 − p(x)] depends on x', 'Because of omitted variables', 'Because y is continuous'], answer: 1, why: ['No.', 'Correct.', 'No.', 'y is binary.'], sol: 'Bernoulli variance.' },
          { lvl: 2, type: 'num', q: 'At which p is Var(y|x) = p(1 − p) largest?', answer: 0.5, hint: 'Symmetric parabola.', sol: '0.5 (variance 0.25).' },
          { lvl: 3, type: 'num', q: 'ŷ = 0.8. WLS weight 1/ĥ? (2 decimals)', answer: 6.25, tol: 0.01, hint: 'ĥ = 0.16.', sol: '6.25.' },
          { lvl: 3, type: 'mcq', q: 'Several fitted values are above 1. Best approach (Lecture 10)?', options: ['WLS anyway', 'OLS with robust SEs', 'Drop those observations', 'Use usual SEs'], answer: 1, why: ['Weights would be negative.', 'Correct.', 'Selection problems.', 'Invalid under heteroskedasticity.'], sol: 'Abandon WLS if many ŷ are outside (0, 1).' },
          { lvl: 3, type: 'tf', q: 'OLS in an LPM is biased because of heteroskedasticity.', answer: false, why: 'Heteroskedasticity does not cause bias.', sol: 'False.' }
        ],
        take: ['LPM: OLS with binary y; β = change in P(y = 1) (percentage points).', 'Var(y|x) = p(1 − p) ⇒ heteroskedastic; use robust SEs or WLS.', 'Fitted probabilities can leave [0, 1].']
      }
    ]
  };

  /* ================================================================ CHAPTER 9 */
  L.ch9 = {
    prereq: R`<p>You need: normal probabilities and the CLT (Chapter 4), standard errors and \(Var(\hat\beta_j)\) (Chapter 6), R² and SSR (Chapters 5–6).</p>
<p><b>Critical values used here</b> (large df): two-sided 10% 1.645, 5% 1.96, 1% 2.576; one-sided 5% 1.645, 1% 2.326. Small df: \(t_{10}\) 2.228, \(t_{20}\) 2.086, \(t_{21}\) 2.080, \(t_{30}\) 2.042 (two-sided 5%). F: \(F_{1,\infty}\) 3.84, \(F_{2,\infty}\) 3.00 (5%) and 4.61 (1%), \(F_{3,\infty}\) 2.60 (5%) and 3.78 (1%).</p>`,
    topics: [
      {
        id: 'clm', title: 'The classical linear model and the χ², t and F distributions', secs: ['clm', 'dists'],
        formulas: ['t distribution', 'F distribution'],
        intro: R`<h4>Why a new assumption?</h4>
<p>To ask “could the true β be zero?”, we need the full <b>distribution</b> of \(\hat\beta_j\), not just its mean and variance. <b>A6 (normality)</b>: \(u\mid x\sim N(0,\sigma^2)\). A1–A6 = the <b>Classical Linear Model (CLM)</b>.</p>
<h4>What follows</h4>
<ol><li>\(\hat\beta_j\) is a linear combination of normal errors ⇒ \(\hat\beta_j\sim N(\beta_j,sd(\hat\beta_j)^2)\).</li><li>Standardised with the true sd: N(0, 1).</li><li>But σ is unknown, so we use se instead of sd. This extra randomness turns N(0, 1) into a <b>t distribution</b> with n − k − 1 df.</li></ol>
<h4>The three distributions</h4>
<ul><li><b>χ²_m</b>: sum of m squared independent standard normals (always ≥ 0).</li><li><b>t_m</b> = Z / √(W/m): bell-shaped, fatter tails than N(0, 1); ≈ N(0, 1) for m ≥ 30.</li><li><b>F_{m,n}</b> = (W/m)/(V/n): ratio of two scaled χ² variables, always ≥ 0; used for joint tests.</li></ul>
<div class="analogy"><b>Analogy.</b> Using σ̂ instead of σ is like measuring with a slightly wobbly ruler: you must allow a bit more margin (fatter tails, larger critical values), especially when you have little data.</div>`,
        terms: [['A6 normality', 'u | x ~ N(0, σ²).'], ['CLM', 'A1–A6.'], ['χ²_m', 'Sum of m squared independent N(0,1).'], ['t_m', 'Z/√(W/m) with W ~ χ²_m independent of Z.'], ['F_{m,n}', '(W/m)/(V/n), W ~ χ²_m, V ~ χ²_n independent.'], ['Degrees of freedom', 'n − k − 1 for t tests on regression coefficients.']],
        examples: [
          { lvl: 1, title: 'Name the distribution',
            q: R`Z ~ N(0,1); W ~ χ²₁₀, V ~ χ²₂₀ independent. Name the distribution of (a) \(Z^2\); (b) \(Z/\sqrt{W/10}\); (c) \((W/10)/(V/20)\).`,
            ask: 'Recognise χ², t, F constructions.',
            given: ['Independent building blocks.'],
            find: 'Three distributions.',
            method: 'Definitions.',
            why: 'Exams ask for the definitions.',
            spot: 'Ratios and sums of squares of normals.',
            steps: [R`(a) χ²₁.`, R`(b) t₁₀.`, R`(c) F₁₀,₂₀.`],
            answer: 'χ²₁, t₁₀, F₁₀,₂₀.',
            logic: R`<p>Degrees of freedom come from the χ² pieces: numerator first for F.</p>` },
          { lvl: 2, title: 'Probability about β̂ⱼ under CLM',
            q: R`Under CLM, β₁ = 0.5 and sd(β̂₁) = 0.2. Find \(P(\hat\beta_1&gt;0.9)\) and \(P(\hat\beta_1&lt;0)\).`,
            ask: 'Normal sampling distribution of β̂.',
            given: ['True β₁ and sd.'],
            find: 'Two probabilities.',
            method: 'Standardise with sd.',
            why: 'β̂₁ ~ N(β₁, sd²).',
            spot: '“Under CLM, what is the probability that the estimate…”.',
            steps: [R`z = (0.9 − 0.5)/0.2 = 2 ⇒ P = 0.0228.`, R`z = (0 − 0.5)/0.2 = −2.5 ⇒ P = 1 − 0.9938 = 0.0062.`],
            answer: '0.0228 and 0.0062.',
            logic: R`<p>Even with a true positive effect, a sample can occasionally show a negative estimate; tests quantify this risk.</p>` },
          { lvl: 3, title: 'Why t and not normal (exam style)',
            q: R`n = 25, k = 3. (a) df for t tests? (b) 5% two-sided critical value vs 1.96. (c) With n = 14 and k = 3? (d) When can we use 1.96?`,
            ask: 'Effect of df on critical values.',
            given: ['n and k.'],
            find: 'df and critical values.',
            method: 'df = n − k − 1; t table.',
            why: 'Estimating σ adds uncertainty.',
            spot: 'Small samples.',
            steps: [R`(a) 25 − 3 − 1 = 21.`, R`(b) \(t_{21}\) = 2.080 &gt; 1.96: wider acceptance region.`, R`(c) df = 10: 2.228.`, R`(d) When df is large (≥ about 120, and roughly fine from 30): \(t\to N(0,1)\).`],
            answer: '(a) 21. (b) 2.080. (c) 2.228. (d) Large df.',
            logic: R`<p>Fatter tails with few df reflect the uncertainty in σ̂. Using 1.96 in small samples rejects too often.</p>` }
        ],
        mistakes: [['Using N(0,1) critical values with small df.', 'Habit.', 'Use t_{n−k−1}.'], ['Thinking normality is needed for unbiasedness.', 'Assumptions blur.', 'A6 is only for exact inference.']],
        confuse: [['sd(β̂) (uses σ)', 'se(β̂) (uses σ̂)', 'N(0,1) vs t distribution.'], ['t_m', 'F_{1,m}', 'F_{1,m} = t_m².']],
        tips: ['Key concept #15: CLM assumptions and the t distribution.', 'df for t tests: n − k − 1.'],
        practice: [
          { lvl: 1, type: 'num', q: 'n = 50, k = 4. df?', answer: 45, hint: 'n − k − 1.', sol: '45.' },
          { lvl: 1, type: 'mcq', q: 'Z₁² + Z₂² + Z₃² (independent standard normals) follows…', options: ['N(0,3)', 'χ²₃', 't₃', 'F₃,₁'], answer: 1, why: ['No.', 'Correct.', 'No.', 'No.'], sol: 'χ²₃.' },
          { lvl: 1, type: 'tf', q: 'A6 assumes the errors are normally distributed given x.', answer: true, why: 'Definition.', sol: 'True.' },
          { lvl: 2, type: 'num', q: 'β = 1, sd(β̂) = 0.25. P(β̂ > 1.5)? (4 decimals)', answer: 0.0228, tol: 0.0005, hint: 'z = 2.', sol: '0.0228.' },
          { lvl: 2, type: 'mcq', q: 'Compared with N(0,1), the t distribution with 10 df…', options: ['has thinner tails', 'has fatter tails', 'is skewed', 'is always positive'], answer: 1, why: ['No.', 'Correct.', 'Symmetric.', 'No.'], sol: 'Fatter tails ⇒ larger critical values.' },
          { lvl: 2, type: 'tf', q: 'F statistics can be negative.', answer: false, why: 'Ratio of non-negative χ² quantities.', sol: 'False.' },
          { lvl: 3, type: 'num', q: 'Two-sided 5% critical value for df = 20?', answer: 2.086, tol: 0.002, hint: 't table.', sol: '2.086.' },
          { lvl: 3, type: 'mcq', q: 'Which is true under CLM?', options: ['(β̂ − β)/se ~ N(0,1)', '(β̂ − β)/se ~ t_{n−k−1}', '(β̂ − β)/sd ~ t_{n−k−1}', 'β̂ ~ χ²'], answer: 1, why: ['Only with sd (known σ).', 'Correct.', 'With sd it is N(0,1).', 'No.'], sol: 'Estimating σ gives t.' },
          { lvl: 3, type: 'tf', q: 'As df → ∞, t_df approaches N(0,1).', answer: true, why: 't_∞ = N(0,1).', sol: 'True.' }
        ],
        take: ['CLM = A1–A6 (normal errors) ⇒ β̂ⱼ exactly normal.', R`With se: \((\hat\beta_j-\beta_j)/se\sim t_{n-k-1}\).`, 'χ²: sum of squared normals; t: Z/√(W/m); F: ratio of scaled χ².']
      },
      {
        id: 'ttest', title: 'The t test and p-values', secs: ['ttest', 'pvalue', 'texample'],
        formulas: ['t statistic', 'Two-sided p-value'],
        intro: R`<h4>What is it?</h4>
<p>A <b>t test</b> checks whether the data are consistent with a specific value of a coefficient, usually H₀: βⱼ = 0 (“x has no effect”).</p>
<h4>Step by step</h4>
<ol><li>State H₀ and H₁ (two-sided unless told otherwise).</li><li>Compute \(t=(\hat\beta_j-a_j)/se(\hat\beta_j)\): how many standard errors the estimate is from the hypothesised value.</li><li>Pick α (e.g. 5%) and the critical value c from \(t_{n-k-1}\).</li><li>Two-sided: reject if |t| &gt; c. One-sided H₁: β &gt; 0: reject if t &gt; c (one-sided c). H₁: β &lt; 0: reject if t &lt; −c.</li><li>Conclude in words: “significant at α” or “fail to reject” (never “accept”).</li></ol>
<h4>p-value</h4>
<p>The smallest α at which H₀ would be rejected. Two-sided: \(p=P(|T|&gt;|t|)\). Reject if p &lt; α. It is the probability of a result at least this extreme <b>if H₀ were true</b>, <em>not</em> the probability that H₀ is true.</p>
<div class="analogy"><b>Analogy.</b> A court assumes innocence (H₀). Evidence must be strong (|t| large, p small) to convict. Lack of evidence gives “not guilty” (fail to reject), not “proven innocent”.</div>`,
        terms: [['H₀, H₁', 'Null and alternative hypotheses.'], ['α', 'Significance level: P(reject H₀ | H₀ true), Type I error.'], ['Critical value', 'Cut-off from the null distribution.'], ['Statistically significant', 'H₀: βⱼ = 0 rejected at level α.'], ['p-value', 'Smallest α at which H₀ is rejected.'], ['Fail to reject', 'The correct wording when |t| ≤ c.']],
        examples: [
          { lvl: 1, title: 'A basic significance test',
            q: R`β̂ = 0.65, se = 0.25, n = 500, k = 3. Test H₀: β = 0 vs two-sided at 5%.`,
            ask: 'Is the coefficient significant?',
            given: ['β̂, se, large df.'],
            find: 't and a decision.',
            method: 't = β̂/se; c = 1.96.',
            why: 'Standard test.',
            spot: '“Is x significant?”',
            steps: [R`t = 0.65/0.25 = 2.6.`, R`|2.6| &gt; 1.96 ⇒ reject H₀.`, R`p ≈ 2(1 − Φ(2.6)) = 2(0.0047) = 0.009.`],
            answer: 't = 2.6: significant at 5% (and at 1%: p ≈ 0.009).',
            logic: R`<p>The estimate is 2.6 standard errors from zero, which is unlikely if the true effect were zero.</p>` },
          { lvl: 2, title: 'Class size and test scores (slides)',
            q: R`Slides: \(\widehat{TestScore}=686.0-1.10\,STR-0.650\,PctEL\), se(STR) = 0.43. Then adding Expn: coefficient on STR −0.29, se 0.48. Test the STR coefficient in both models (5%, two-sided) and explain the change.`,
            ask: 'Two t tests and an interpretation.',
            given: ['Two regressions from the slides.'],
            find: 't statistics, decisions, a reason.',
            method: 't = β̂/se.',
            why: 'Lecture example.',
            spot: '“Does STR affect test scores?”',
            steps: [R`Model 1: t = −1.10/0.43 = −2.56; |t| &gt; 1.96 ⇒ reject (p ≈ 0.01).`, R`Model 2: t = −0.29/0.48 = −0.60 ⇒ fail to reject (p ≈ 0.55).`, R`Holding expenditure fixed, cutting STR means hiring teachers by cutting other spending; also STR and Expn are correlated, inflating se.`],
            answer: 'Significant without Expn (t = −2.56), insignificant with it (t = −0.60).',
            logic: R`<p>A coefficient’s meaning depends on what is held fixed. Model 2 asks a different question: the effect of STR for a given budget.</p>` },
          { lvl: 3, title: 'One-sided tests and H₀: β = a (exam style)',
            q: R`(a) β̂ = −0.45, se = 0.25, large df. Test H₀: β = 0 vs H₁: β &lt; 0 at 5%, and vs two-sided. (b) vote1 (slides): lexpendA coefficient 6.0833, se 0.38215. Test H₀: β = 1. (c) What does p = 0.015 for prtystrA mean?`,
            ask: 'One- vs two-sided and non-zero nulls.',
            given: ['Estimates and SEs.'],
            find: 'Decisions and an interpretation.',
            method: 't = (β̂ − a)/se; one-sided c = 1.645.',
            why: 'Common exam traps.',
            spot: '“Test whether β is negative”, “test β = 1”.',
            steps: [
              R`(a) t = −1.80. One-sided: −1.80 &lt; −1.645 ⇒ reject. Two-sided: |−1.80| &lt; 1.96 ⇒ fail to reject.`,
              R`(b) t = (6.0833 − 1)/0.38215 = 13.30 ⇒ reject β = 1 overwhelmingly (Stata’s F(1,169) = 176.9 = 13.30²).`,
              R`(c) If prtystrA had no effect, a t statistic at least as extreme as 2.45 would occur with probability 1.5%. Reject at 5%, not at 1%.`
            ],
            answer: '(a) Reject one-sided, not two-sided. (b) t = 13.3, reject. (c) Significant at 5% but not 1%.',
            logic: R`<p>One-sided tests put all of α in one tail, so they reject more easily in that direction. Use them only when the alternative is stated in advance.</p>` }
        ],
        mistakes: [['Saying “accept H₀”.', 'Everyday language.', 'Say “fail to reject”.'], ['Interpreting p as P(H₀ true).', 'Intuitive but wrong.', 'p = P(data this extreme | H₀).'], ['Using a two-sided c for a one-sided test.', 'Habit.', 'One-sided 5%: 1.645 (large df).'], ['Forgetting to subtract a in H₀: β = a.', 'Defaulting to β̂/se.', 't = (β̂ − a)/se.']],
        confuse: [['Statistical significance', 'Economic significance', 'Precisely non-zero vs large enough to matter.'], ['One-sided', 'Two-sided', 'α in one tail vs split in two.']],
        tips: ['Key concept #15–16: t test, p-value, CI. Write H₀, H₁, t, c, decision, conclusion.', 'Stata P>|t| is the two-sided p for H₀: β = 0.'],
        practice: [
          { lvl: 1, type: 'num', q: 'β̂ = 1.5, se = 0.5. t for H₀: β = 0?', answer: 3, hint: 'Ratio.', sol: '3.' },
          { lvl: 1, type: 'mcq', q: 't = 1.70, large df, two-sided 5%. Decision?', options: ['Reject H₀', 'Fail to reject H₀', 'Accept H₀', 'Cannot tell'], answer: 1, why: ['1.70 < 1.96.', 'Correct.', 'Wrong wording.', 'We can.'], sol: 'Fail to reject.' },
          { lvl: 1, type: 'tf', q: 'p = 0.03 means H₀ is rejected at 5% but not at 1%.', answer: true, why: '0.01 < 0.03 < 0.05.', sol: 'True.' },
          { lvl: 2, type: 'num', q: 'β̂ = 0.9, se = 0.2. t for H₀: β = 1?', answer: -0.5, hint: '(0.9 − 1)/0.2.', sol: '−0.5.' },
          { lvl: 2, type: 'num', q: 't = 2.0, large df. Two-sided p-value? (4 decimals)', answer: 0.0455, tol: 0.001, hint: '2(1 − 0.9772).', sol: '0.0456.' },
          { lvl: 2, type: 'mcq', q: 't = −1.80 (large df). H₁: β < 0 at 5%?', options: ['Reject', 'Fail to reject', 'Need two-sided c', 'Cannot tell'], answer: 0, why: ['Correct: −1.80 < −1.645.', 'One-sided c is 1.645.', 'No.', 'We can.'], sol: 'Reject.' },
          { lvl: 3, type: 'num', q: 'Slides: t for STR with Expn included (β̂ = −0.29, se = 0.48)? (2 decimals)', answer: -0.6, tol: 0.01, hint: 'Ratio.', sol: '−0.60.' },
          { lvl: 3, type: 'num', q: 'df = 20, β̂ = 2.3, se = 1.0. Two-sided 5% critical value 2.086. What is |t| − c? (3 decimals)', answer: 0.214, tol: 0.002, hint: '2.3 − 2.086.', sol: '0.214 > 0 ⇒ reject.' },
          { lvl: 3, type: 'tf', q: 'A p-value of 0.20 shows that H₀ is true with probability 0.20.', answer: false, why: 'p is computed assuming H₀ is true.', sol: 'False.' }
        ],
        take: ['t = (β̂ − a)/se ~ t_{n−k−1} under H₀ (CLM).', 'Two-sided: reject if |t| > c; one-sided uses one tail.', 'p-value: smallest α to reject; reject if p < α; never “accept”.']
      },
      {
        id: 'ci', title: 'Confidence intervals', secs: ['ci'],
        formulas: ['Confidence interval'],
        intro: R`<h4>What is it?</h4>
<p>A <b>confidence interval</b> gives a range of plausible values for βⱼ: \(\hat\beta_j\pm c\cdot se(\hat\beta_j)\), with c the two-sided critical value (1.96 for 95%, large df).</p>
<h4>How to read it</h4>
<ul><li>In repeated samples, 95% of intervals built this way contain the true βⱼ.</li><li><b>Link to tests:</b> H₀: βⱼ = a is rejected at 5% (two-sided) exactly when a is outside the 95% CI.</li><li>Width = 2c·se: more precision (smaller se) ⇒ narrower interval; higher confidence ⇒ wider interval.</li></ul>
<div class="analogy"><b>Analogy.</b> A fishing net cast many times catches the fish 95% of the time. Any single cast either caught it or not; the 95% describes the method.</div>`,
        terms: [['Confidence level 1 − α', 'Share of repeated-sample intervals that contain β.'], ['Margin of error', 'c·se(β̂).'], ['Duality', 'CI excludes a ⟺ H₀: β = a rejected (two-sided).']],
        examples: [
          { lvl: 1, title: 'Build a 95% CI',
            q: R`β̂ = 1.2, se = 0.4, large df. Build a 95% CI. Is the effect significant at 5%?`,
            ask: 'A CI and its link to testing.',
            given: ['β̂, se.'],
            find: 'CI, decision.',
            method: 'β̂ ± 1.96 se.',
            why: 'Large df.',
            spot: '“Construct a 95% confidence interval”.',
            steps: [R`Margin: 1.96 × 0.4 = 0.784.`, R`CI = [0.416, 1.984].`, R`0 is outside ⇒ significant at 5%.`],
            answer: '[0.416, 1.984]; significant.',
            logic: R`<p>Every value in the interval would not be rejected as H₀ at 5%.</p>` },
          { lvl: 2, title: 'Reading Stata intervals (vote1 slides)',
            q: R`lexpendA: β̂ = 6.0833, se = 0.38215, df = 169 (c ≈ 1.974). (a) Reproduce the 95% CI. (b) Test H₀: β = 6 and H₀: β = 1 using it.`,
            ask: 'Reproduce and use a reported CI.',
            given: ['Stata output values.'],
            find: 'CI and two decisions.',
            method: 'β̂ ± c se.',
            why: 'Output reading.',
            spot: '[95% Conf. Interval] columns.',
            steps: [R`Margin: 1.974 × 0.38215 = 0.7544.`, R`CI = [5.329, 6.838] ✓ (slide: [5.3289, 6.8377]).`, R`6 inside ⇒ fail to reject β = 6. 1 outside ⇒ reject β = 1.`],
            answer: '[5.33, 6.84]; β = 6 not rejected, β = 1 rejected.',
            logic: R`<p>A CI tests every possible null value at once.</p>` },
          { lvl: 3, title: 'Backing out se from a CI (exam style)',
            q: R`prtystrA: 95% CI [0.0295, 0.2744], df 169 (c ≈ 1.974). (a) Find β̂ and se. (b) Build a 90% CI (c ≈ 1.654). (c) Is β = 0 rejected at 10%? At 1% (p = 0.015)?`,
            ask: 'Reverse-engineer and resize a CI.',
            given: ['CI endpoints.'],
            find: 'β̂, se, 90% CI, decisions.',
            method: 'Midpoint = β̂; half-width/c = se.',
            why: 'Common exam trick.',
            spot: 'Only the CI is given.',
            steps: [R`(a) β̂ = (0.0295 + 0.2744)/2 = 0.1520; half-width = 0.1225; se = 0.1225/1.974 = 0.0620 ✓.`, R`(b) 0.1520 ± 1.654 × 0.0620 = 0.1520 ± 0.1025 ⇒ [0.0495, 0.2545].`, R`(c) 10%: 0 outside ⇒ reject. 1%: p = 0.015 &gt; 0.01 ⇒ fail to reject (0 is inside the 99% CI).`],
            answer: '(a) 0.152, 0.062. (b) [0.050, 0.255]. (c) Reject at 10%, not at 1%.',
            logic: R`<p>Higher confidence ⇒ wider interval ⇒ harder to exclude 0.</p>` }
        ],
        mistakes: [['“There is a 95% probability that β is in this interval.”', 'Intuitive phrasing.', 'β is fixed; the procedure covers β in 95% of samples.'], ['Using 1.645 for a 95% CI.', 'Mixing one- and two-sided.', '95% two-sided: 1.96.']],
        confuse: [['95% CI', '5% two-sided test', 'Two sides of the same calculation.'], ['Wider CI', 'Less precision', 'Larger se or higher confidence.']],
        tips: ['β̂ = midpoint; se = half-width / c.', 'CI excludes 0 ⟺ significant (two-sided, same α).'],
        practice: [
          { lvl: 1, type: 'num', q: 'β̂ = 2, se = 0.5. Lower end of the 95% CI (large df)?', answer: 1.02, tol: 0.005, hint: '2 − 0.98.', sol: '1.02.' },
          { lvl: 1, type: 'tf', q: 'If 0 is inside the 95% CI, the coefficient is not significant at 5% (two-sided).', answer: true, why: 'Duality.', sol: 'True.' },
          { lvl: 1, type: 'num', q: 'CI = [0.2, 1.0]. β̂?', answer: 0.6, hint: 'Midpoint.', sol: '0.6.' },
          { lvl: 2, type: 'num', q: 'CI = [0.2, 1.0], 95%, large df. se? (3 decimals)', answer: 0.204, tol: 0.002, hint: '0.4/1.96.', sol: '0.204.' },
          { lvl: 2, type: 'num', q: 'β̂ = −0.5, se = 0.1. Upper end of the 99% CI (c = 2.576)? (3 decimals)', answer: -0.242, tol: 0.002, hint: '−0.5 + 0.2576.', sol: '−0.242.' },
          { lvl: 2, type: 'mcq', q: 'Moving from a 95% to a 99% CI…', options: ['narrows it', 'widens it', 'shifts its centre', 'does nothing'], answer: 1, why: ['No.', 'Correct.', 'Centre stays β̂.', 'No.'], sol: 'Larger c.' },
          { lvl: 3, type: 'num', q: 'n = 24, k = 3 (df 20, c = 2.086). β̂ = 1.0, se = 0.3. Upper end of the 95% CI? (3 decimals)', answer: 1.626, tol: 0.002, hint: '1 + 2.086 × 0.3.', sol: '1.626.' },
          { lvl: 3, type: 'mcq', q: '95% CI for β is [0.8, 1.6]. Which H₀ is rejected at 5%?', options: ['β = 1', 'β = 1.5', 'β = 0.5', 'β = 0.9'], answer: 2, why: ['Inside.', 'Inside.', 'Correct: outside.', 'Inside.'], sol: '0.5 is outside.' },
          { lvl: 3, type: 'tf', q: 'Quadrupling n (other things equal) roughly halves the CI width.', answer: true, why: 'se ∝ 1/√n.', sol: 'True.' }
        ],
        take: ['CI = β̂ ± c·se; 95% large df: c = 1.96.', 'a outside CI ⟺ reject H₀: β = a (two-sided).', 'β̂ = midpoint; se = half-width / c.']
      },
      {
        id: 'lincomb', title: 'Testing one linear combination; F = t²', secs: ['lincomb'],
        formulas: ['F and t'],
        intro: R`<h4>What is it?</h4>
<p>Some hypotheses involve two coefficients in <b>one</b> restriction: H₀: β₁ = β₂ (equal effects) or β₁ + β₂ = 0 (effects cancel).</p>
<h4>How to test</h4>
<ol><li>Write θ = β₁ − β₂ (or β₁ + β₂); H₀: θ = 0.</li><li>\(t=\hat\theta/se(\hat\theta)\), with \(se(\hat\beta_1-\hat\beta_2)=\sqrt{se_1^2+se_2^2-2\widehat{Cov}(\hat\beta_1,\hat\beta_2)}\). The covariance is needed and usually not shown in output.</li><li>Equivalent shortcuts: reparametrise the model so θ is a single coefficient, or use an F test with one restriction (Stata: test x1 = x2). With one restriction, <b>F = t²</b> and the p-values are identical.</li></ol>
<div class="analogy"><b>Analogy.</b> Comparing two runners’ times: the uncertainty of the difference depends on each timing error and on whether the errors move together (same stopwatch ⇒ covariance).</div>`,
        terms: [['Linear combination', 'e.g. β₁ − β₂, β₁ + β₂.'], ['Reparametrisation', 'Rewriting the model so θ appears as one coefficient.'], ['F = t²', 'For a single restriction.']],
        examples: [
          { lvl: 1, title: 'F from t',
            q: R`A single-restriction test has t = 2.45. What F does Stata report? Same p-value?`,
            ask: 'Link F and t.',
            given: ['t = 2.45.'],
            find: 'F.',
            method: 'F = t².',
            why: 'One restriction.',
            spot: 'F(1, df) in output.',
            steps: [R`F = 2.45² = 6.00.`, R`Yes: same p-value.`],
            answer: 'F ≈ 6.0, same p.',
            logic: R`<p>Squaring removes the sign, so F always tests the two-sided alternative.</p>` },
          { lvl: 2, title: 'Testing equal coefficients',
            q: R`β̂₁ = 0.8, β̂₂ = 0.5, se₁ = 0.10, se₂ = 0.12, \(\widehat{Cov}=0.004\). Test H₀: β₁ = β₂ at 5% (large df).`,
            ask: 'A t test on a difference.',
            given: ['Estimates, SEs, covariance.'],
            find: 'se of the difference, t, decision.',
            method: 'Variance of a difference.',
            why: 'Chapter 3 rule Var(A − B).',
            spot: '“Are the two effects equal?”',
            steps: [R`Var = 0.01 + 0.0144 − 2(0.004) = 0.0164; se = 0.128.`, R`t = 0.3/0.128 = 2.34 &gt; 1.96 ⇒ reject.`],
            answer: 't ≈ 2.34: reject equality.',
            logic: R`<p>Ignoring the covariance would give se = 0.156 and t = 1.92: a different conclusion.</p>` },
          { lvl: 3, title: 'vote1: do spending effects cancel? (exam style)',
            q: R`Slides: lexpendA 6.0833, lexpendB −6.6154; Stata test lexpendA + lexpendB = 0 gives F(1,169) = 1.00, p = 0.3196. (a) θ̂ = ? (b) Implied |t| and se(θ̂). (c) Conclusion. (d) How would you reparametrise?`,
            ask: 'Interpret a one-restriction F test.',
            given: ['Coefficients and the F result.'],
            find: 'θ̂, se, conclusion, reparametrisation.',
            method: 'F = t² ⇒ |t| = √F.',
            why: 'Lecture output.',
            spot: '“test x1 + x2 = 0”.',
            steps: [R`(a) θ̂ = 6.0833 − 6.6154 = −0.532.`, R`(b) |t| = √1.00 = 1.0 ⇒ se(θ̂) ≈ 0.532.`, R`(c) p = 0.32 &gt; 0.05 ⇒ fail to reject: a 1% rise in A’s spending and a 1% rise in B’s have equal and opposite effects.`, R`(d) θ = β₁ + β₂ ⇒ β₁ = θ − β₂: voteA = β₀ + θ lexpendA + β₂(lexpendB − lexpendA) + … ; the t test on θ is direct.`],
            answer: '(a) −0.532. (b) |t| = 1, se ≈ 0.53. (c) Fail to reject. (d) Regress on lexpendA and (lexpendB − lexpendA).',
            logic: R`<p>Three equivalent routes (covariance formula, reparametrisation, F test) give the same answer.</p>` }
        ],
        mistakes: [['Testing β₁ = β₂ by checking each t separately.', 'Seems intuitive.', 'Test the difference directly.'], ['Ignoring the covariance.', 'Output does not show it.', 'Use reparametrisation or F.']],
        confuse: [['One restriction with two coefficients', 'Two restrictions (joint)', 't (or F with q = 1) vs F with q = 2.']],
        tips: ['F(1, df) = t²(df): useful to back out t from Stata’s test output.'],
        practice: [
          { lvl: 1, type: 'num', q: 't = −3. F for the same single restriction?', answer: 9, hint: 't².', sol: '9.' },
          { lvl: 1, type: 'tf', q: 'For one restriction, F and two-sided t tests give the same p-value.', answer: true, why: 'F₁,m = t²ₘ.', sol: 'True.' },
          { lvl: 1, type: 'num', q: 'F(1, 169) = 4. |t|?', answer: 2, hint: '√F.', sol: '2.' },
          { lvl: 2, type: 'num', q: 'se₁ = 0.3, se₂ = 0.4, Cov = 0. se(β̂₁ − β̂₂)?', answer: 0.5, hint: '√(0.09 + 0.16).', sol: '0.5.' },
          { lvl: 2, type: 'num', q: 'se₁ = 0.3, se₂ = 0.4, Cov = 0.06. se(β̂₁ − β̂₂)? (3 decimals)', answer: 0.361, tol: 0.002, hint: '√(0.25 − 0.12).', sol: '√0.13 = 0.361.' },
          { lvl: 2, type: 'num', q: 'se₁ = 0.3, se₂ = 0.4, Cov = 0.06. se(β̂₁ + β̂₂)? (3 decimals)', answer: 0.608, tol: 0.002, hint: '√(0.25 + 0.12).', sol: '√0.37 = 0.608.' },
          { lvl: 3, type: 'num', q: 'β̂₁ = 1.0, β̂₂ = 0.4, se(β̂₁ − β̂₂) = 0.25. t for H₀: β₁ = β₂?', answer: 2.4, hint: '0.6/0.25.', sol: '2.4.' },
          { lvl: 3, type: 'mcq', q: 'vote1: test lexpendA = 1 gave F(1,169) = 176.94. The t statistic is about…', options: ['1.00', '13.3', '176.94', '6.08'], answer: 1, why: ['No.', 'Correct: √176.94.', 'That is F.', 'That is β̂.'], sol: '13.3.' },
          { lvl: 3, type: 'tf', q: 'To test β₁ + β₂ = 1 you can regress on a transformed set of variables so that θ = β₁ + β₂ appears as one coefficient.', answer: true, why: 'Reparametrisation.', sol: 'True.' }
        ],
        take: ['One restriction on several βs: t on θ̂ with se from Var(β̂₁ ± β̂₂).', 'Or reparametrise, or F with q = 1: F = t².']
      },
      {
        id: 'ftest', title: 'F tests: joint hypotheses and overall significance', secs: ['ftest', 'fexample'],
        formulas: ['F statistic (SSR form)', 'F statistic (R² form)', 'Overall significance F'],
        intro: R`<h4>What is it?</h4>
<p>An <b>F test</b> checks several restrictions at once, e.g. H₀: β₃ = β₄ = 0 (“x₃ and x₄ jointly have no effect”).</p>
<h4>Why not just look at the t statistics?</h4>
<p>Correlated regressors can be jointly significant while none is individually significant (each se is inflated by collinearity). And several separate tests do not control the overall error rate.</p>
<h4>Step by step</h4>
<ol><li>Unrestricted model (all variables): SSR_ur, df = n − k − 1.</li><li>Restricted model (impose H₀, e.g. drop the q variables): SSR_r ≥ SSR_ur.</li><li>\(F=\frac{(SSR_r-SSR_{ur})/q}{SSR_{ur}/(n-k-1)}\): relative increase in SSR per restriction.</li><li>Compare with the critical value of \(F_{q,n-k-1}\); reject if F &gt; c.</li><li>R² form (same y): \(F=\frac{(R^2_{ur}-R^2_r)/q}{(1-R^2_{ur})/(n-k-1)}\). Overall significance (all slopes 0): \(F=\frac{R^2/k}{(1-R^2)/(n-k-1)}\).</li></ol>
<div class="analogy"><b>Analogy.</b> Removing a group of players from a team: if the score (fit) drops a lot, the group mattered collectively, even if no single player looked crucial.</div>`,
        terms: [['Exclusion restrictions', 'H₀ that q coefficients are zero.'], ['Restricted model', 'Model with H₀ imposed.'], ['q', 'Number of restrictions (numerator df).'], ['Overall significance', 'H₀: all slopes = 0.'], ['Jointly significant', 'F test rejects H₀ for the group.']],
        examples: [
          { lvl: 1, title: 'SSR form',
            q: R`n = 100, unrestricted k = 5, SSR_ur = 180; dropping 2 variables gives SSR_r = 200. F test at 5% (c ≈ 3.09).`,
            ask: 'Are the 2 variables jointly significant?',
            given: ['SSRs, n, k, q = 2.'],
            find: 'F, decision.',
            method: 'SSR form.',
            why: 'Two exclusion restrictions.',
            spot: 'Two SSRs given.',
            steps: [R`df = 100 − 5 − 1 = 94.`, R`F = (20/2)/(180/94) = 10/1.915 = 5.22.`, R`5.22 &gt; 3.09 ⇒ reject: jointly significant.`],
            answer: 'F ≈ 5.22: reject H₀.',
            logic: R`<p>Dropping the variables raised SSR by 11%, too much to be chance at 5%.</p>` },
          { lvl: 2, title: 'R² form: the angry taxpayer (slides)',
            q: R`Slides: R²_ur = 0.4366 (STR, Expn, PctEL), R²_r = 0.4149 (PctEL only), n = 420, k = 3. Test H₀: β_STR = β_Expn = 0 at 1% (c = 4.61).`,
            ask: 'Joint significance of STR and Expn.',
            given: ['Two R²s; q = 2.'],
            find: 'F, decision.',
            method: 'R² form.',
            why: 'Same y in both models.',
            spot: 'Two R²s from nested models.',
            steps: [R`df = 416.`, R`F = (0.0217/2)/(0.5634/416) = 0.01085/0.0013543 = 8.01.`, R`8.01 &gt; 4.61 ⇒ reject at 1%.`],
            answer: 'F = 8.01: STR and Expn jointly matter.',
            logic: R`<p>STR was individually insignificant in this model (t = −0.60), yet the pair is highly significant. Individual and joint tests answer different questions.</p>` },
          { lvl: 3, title: 'Overall F from Stata output (exam style)',
            q: R`vote1 (slides): SS Model 38405.11 (3 df), Residual 10052.14 (169 df). (a) R². (b) Overall F two ways. (c) Root MSE. (d) Interpret.`,
            ask: 'Reconstruct output numbers.',
            given: ['ANOVA table.'],
            find: 'R², F, σ̂.',
            method: R`R² = SSE/SST; \(F=\frac{SSE/k}{SSR/(n-k-1)}\) = R² form.`,
            why: 'Output reading.',
            spot: 'Stata header block.',
            steps: [
              R`(a) SST = 48457.25; R² = 38405.11/48457.25 = 0.7926.`,
              R`(b) (38405.11/3)/(10052.14/169) = 12801.7/59.48 = 215.2. R² form: (0.7926/3)/(0.2074/169) = 0.2642/0.001227 = 215.3 ✓.`,
              R`(c) √59.48 = 7.712.`,
              R`(d) F is huge (p = 0.000): the regressors jointly explain voteA.`
            ],
            answer: 'R² = 0.7926, F ≈ 215.2, Root MSE ≈ 7.71.',
            logic: R`<p>The overall F is the joint test that every slope is zero; its restricted model has only an intercept (R² = 0).</p>` }
        ],
        mistakes: [['Using SSR_ur − SSR_r (negative).', 'Order slip.', 'SSR_r ≥ SSR_ur.'], ['Using the R² form with different y’s.', 'Formula looks general.', 'Same dependent variable needed.'], ['Wrong df.', 'Using restricted df in denominator.', 'Denominator df = n − k − 1 of the unrestricted model.']],
        confuse: [['Joint significance', 'Individual significance', 'F test vs t tests.'], ['q', 'k', 'Number of restrictions vs number of regressors.']],
        tips: ['Key concept #17: F test (SSR and R² forms).', 'Numerator df = q, denominator df = n − k − 1 (unrestricted).'],
        practice: [
          { lvl: 1, type: 'num', q: 'SSR_r = 120, SSR_ur = 100, q = 4, n = 106, k = 5. F?', answer: 5, hint: '(20/4)/(100/100).', sol: '5.' },
          { lvl: 1, type: 'tf', q: 'F statistics are always ≥ 0.', answer: true, why: 'SSR_r ≥ SSR_ur.', sol: 'True.' },
          { lvl: 1, type: 'num', q: 'A test of β₂ = β₃ = β₄ = 0. q = ?', answer: 3, hint: 'Count restrictions.', sol: '3.' },
          { lvl: 2, type: 'num', q: 'R²_ur = 0.40, R²_r = 0.35, q = 3, n = 104, k = 3. F? (3 decimals)', answer: 2.778, tol: 0.005, hint: '(0.05/3)/(0.6/100).', sol: '2.778.' },
          { lvl: 2, type: 'num', q: 'Overall F: R² = 0.25, k = 4, n = 105. F? (3 decimals)', answer: 8.333, tol: 0.005, hint: '(0.25/4)/(0.75/100).', sol: '8.333.' },
          { lvl: 2, type: 'mcq', q: 'Two highly correlated regressors each have |t| < 1, but F for both = 12. Conclusion?', options: ['Neither matters', 'Jointly significant; collinearity hides individual effects', 'F test is wrong', 'Drop both'], answer: 1, why: ['Joint test says otherwise.', 'Correct.', 'It is valid.', 'No.'], sol: 'Joint ≠ individual.' },
          { lvl: 3, type: 'num', q: 'Slides: F for the taxpayer test? (2 decimals)', answer: 8.01, tol: 0.02, hint: '(0.4366 − 0.4149)/2 ÷ (0.5634/416).', sol: '8.01.' },
          { lvl: 3, type: 'num', q: 'n = 60, k = 4, SSR_ur = 110, q = 2, F = 5. Find SSR_r.', answer: 130, hint: 'F = [(SSR_r − 110)/2]/(110/55).', sol: '(SSR_r − 110)/2 = 10 ⇒ 130.' },
          { lvl: 3, type: 'tf', q: 'In the overall F test, the restricted model contains only an intercept.', answer: true, why: 'All slopes = 0.', sol: 'True.' }
        ],
        take: [R`\(F=\frac{(SSR_r-SSR_{ur})/q}{SSR_{ur}/(n-k-1)}\sim F_{q,n-k-1}\).`, 'R² form needs the same y; overall F = (R²/k)/[(1 − R²)/(n − k − 1)].', 'Joint significance can hold even if no single t is significant.']
      },
      {
        id: 'mc', title: 'Multicollinearity in inference and reporting results', secs: ['mc'],
        formulas: ['VIF'],
        intro: R`<h4>What is it?</h4>
<p>High (but not perfect) correlation among regressors. OLS is still unbiased and BLUE, but \(sd(\hat\beta_j)^2=\sigma^2/[(1-R_j^2)SST_j]\) becomes large, so t statistics become small and CIs wide.</p>
<h4>Detection</h4>
<p>\(VIF_j=1/(1-R_j^2)\): how many times larger Var(β̂ⱼ) is than with uncorrelated regressors. The lecture’s rule: VIF &gt; 5 ⇒ high multicollinearity (Stata: estat vif).</p>
<h4>What to do</h4>
<ul><li>Nothing, if the collinear variables are only controls and the coefficient of interest is unaffected.</li><li>More data or more variation in xⱼ.</li><li>Joint F tests for groups of collinear variables.</li><li>Do <b>not</b> drop a relevant variable just to reduce VIF: that causes omitted variable bias.</li></ul>
<p><b>Reporting:</b> coefficients (interpret the key ones), standard errors, R², n; use “reject / fail to reject”.</p>`,
        terms: [['VIF', '1/(1 − Rⱼ²).'], ['High multicollinearity', 'VIF > 5 (lecture rule).'], ['Perfect multicollinearity', 'Exact linear relation; OLS impossible.']],
        examples: [
          { lvl: 1, title: 'VIF',
            q: R`\(R_j^2=0.8\). VIF? Is it “high” by the lecture rule?`,
            ask: 'Compute and judge VIF.',
            given: ['Rⱼ² = 0.8.'],
            find: 'VIF.',
            method: '1/(1 − Rⱼ²).',
            why: 'Detection rule.',
            spot: 'estat vif output.',
            steps: [R`VIF = 1/0.2 = 5.`, R`Exactly at the threshold: borderline. Var(β̂ⱼ) is 5 times, se √5 = 2.24 times, larger.`],
            answer: 'VIF = 5 (borderline).',
            logic: R`<p>VIF translates collinearity into “how much precision did we lose?”.</p>` },
          { lvl: 2, title: 'Collinearity and the class-size coefficient (slides)',
            q: R`In the slides, se(β̂_STR) rose from 0.43 to 0.48 when Expn was added. If σ̂ were unchanged, what Rⱼ² for STR would explain this rise alone?`,
            ask: 'Back out the collinearity effect.',
            given: ['se 0.43 → 0.48.'],
            find: 'Implied R² of STR on Expn and PctEL.',
            method: R`se ratio = \(1/\sqrt{1-\Delta}\) (simplified: comparing VIFs).`,
            why: 'Links se change to collinearity.',
            spot: '“Why did the se increase?”',
            steps: [R`(0.48/0.43)² = 1.246: variance up by 24.6%.`, R`If R² was about 0 before: 1/(1 − R²) = 1.246 ⇒ R² ≈ 0.20.`, R`So moderate correlation between STR and Expn can explain the rise (σ̂ also changes in reality).`],
            answer: 'Rⱼ² ≈ 0.20 (illustrative back-of-envelope).',
            logic: R`<p>Adding a correlated regressor changes the meaning of β_STR and costs precision. Both happened here.</p>` },
          { lvl: 3, title: 'Should we drop a variable? (exam style)',
            q: R`σ̂ = 2, SSTⱼ = 400, Rⱼ² = 0.95. (a) se(β̂ⱼ) vs the no-collinearity se. (b) VIF. (c) Is OLS biased? BLUE? (d) A colleague proposes dropping the collinear control, which affects y. Comment.`,
            ask: 'Consequences and remedies.',
            given: ['σ̂, SSTⱼ, Rⱼ².'],
            find: 'se, VIF, properties, advice.',
            method: 'se formula; VIF; OVB logic.',
            why: 'Typical exam question.',
            spot: '“Is multicollinearity a problem?”',
            steps: [R`(a) 2/√(400 × 0.05) = 2/4.472 = 0.447 vs 2/20 = 0.1.`, R`(b) VIF = 20.`, R`(c) Not biased; still BLUE (under A1–A5); just imprecise.`, R`(d) Dropping a relevant correlated control causes omitted variable bias. Better: collect more data, or accept the wide CI, or test variables jointly.`],
            answer: '(a) 0.447 vs 0.1. (b) 20. (c) Unbiased, BLUE. (d) Don’t drop it.',
            logic: R`<p>Multicollinearity is a data limitation, not a violation of an assumption (unless perfect).</p>` }
        ],
        mistakes: [['Saying multicollinearity makes OLS biased or not BLUE.', 'Common belief.', 'Unbiased and BLUE; only imprecise.'], ['Dropping variables to fix VIF.', 'Looks like a cure.', 'May cause OVB.']],
        confuse: [['VIF', 'R²', 'Collinearity of xⱼ vs fit of y.']],
        tips: ['Key concept #14 (multicollinearity) + reporting rules.', 'VIF > 5: high (lecture); some books use 10.'],
        practice: [
          { lvl: 1, type: 'num', q: 'Rⱼ² = 0.9. VIF?', answer: 10, hint: '1/0.1.', sol: '10.' },
          { lvl: 1, type: 'tf', q: 'High multicollinearity makes OLS no longer BLUE.', answer: false, why: 'Still BLUE under A1–A5.', sol: 'False.' },
          { lvl: 1, type: 'mcq', q: 'Lecture rule: multicollinearity is high when…', options: ['VIF > 1', 'VIF > 5', 'R² > 0.5', 't > 2'], answer: 1, why: ['VIF ≥ 1 always.', 'Correct.', 'Different R².', 'Unrelated.'], sol: 'VIF > 5.' },
          { lvl: 2, type: 'num', q: 'VIF = 4. By what factor is se inflated?', answer: 2, hint: '√VIF.', sol: '2.' },
          { lvl: 2, type: 'num', q: 'VIF = 8. Rⱼ²?', answer: 0.875, hint: '1 − 1/8.', sol: '0.875.' },
          { lvl: 2, type: 'mcq', q: 'Which is part of reporting regression results (lecture)?', options: ['Only coefficients', 'Coefficients, standard errors, R² and n', 'Only p-values', 'Only R²'], answer: 1, why: ['Incomplete.', 'Correct.', 'Incomplete.', 'Incomplete.'], sol: 'Coefficients, SEs, R², n.' },
          { lvl: 3, type: 'num', q: 'σ̂ = 3, SSTⱼ = 900, VIF = 9. se(β̂ⱼ)?', answer: 0.3, hint: '3/√(900/9).', sol: '3/10 = 0.3.' },
          { lvl: 3, type: 'tf', q: 'If x₂ and x₃ are highly collinear but uncorrelated with x₁, the precision of β̂₁ is unaffected.', answer: true, why: 'R₁² unchanged.', sol: 'True.' },
          { lvl: 3, type: 'mcq', q: 'Best remedy for high VIF on a key regressor?', options: ['Drop the correlated control even if relevant', 'Collect more data / more variation', 'Use a one-sided test', 'Report only R²'], answer: 1, why: ['Risks OVB.', 'Correct.', 'Not a remedy.', 'No.'], sol: 'More information.' }
        ],
        take: ['VIF = 1/(1 − Rⱼ²); > 5 high (lecture).', 'Multicollinearity: unbiased, BLUE, but large SEs and small t.', 'Report coefficients, SEs, R², n; “fail to reject”, not “accept”.']
      },
      {
        id: 'asym', title: 'Large samples: consistency and asymptotic normality', secs: ['consistency', 'asymnorm'],
        formulas: ['Asymptotic normality'],
        intro: R`<h4>Why asymptotics?</h4>
<p>Normal errors (A6) are often unrealistic (wages, savings, arrests are skewed). Without A6, t and F are not exactly t and F. But in <b>large samples</b> they are approximately so, thanks to the LLN and CLT (Chapter 4).</p>
<h4>Consistency</h4>
<p>\(\hat\beta_j\xrightarrow{p}\beta_j\): the estimate collapses on the truth as n grows. It needs only <b>A3′</b>: E(u) = 0 and Cov(xⱼ, u) = 0 (weaker than E(u | x) = 0). If A3′ fails (e.g. omitted variable), OLS is <b>biased and inconsistent</b>: more data does not help.</p>
<h4>Asymptotic normality</h4>
<p>Under A1–A5 (no normality): \((\hat\beta_j-\beta_j)/se(\hat\beta_j)\xrightarrow{d}N(0,1)\). So t tests, CIs and F tests are carried out <b>exactly as before</b> in large samples. Caveat: under heteroskedasticity the usual SEs are wrong for any n (Chapter 10).</p>
<div class="analogy"><b>Analogy.</b> A biased scale stays biased however many times you weigh yourself (inconsistent). An unbiased but noisy scale gets close to the truth when you average many readings (consistent).</div>`,
        terms: [['Consistency', 'plim β̂ⱼ = βⱼ.'], ['A3′', 'E(u) = 0, Cov(xⱼ, u) = 0 for all j.'], ['Asymptotic normality', 'Standardised β̂ⱼ → N(0,1) as n → ∞.'], ['Asymptotic standard error', 'The usual se, justified by large-sample theory.']],
        examples: [
          { lvl: 1, title: 'Which assumption for which property?',
            q: R`Match each property with the assumptions: (a) unbiasedness; (b) consistency; (c) BLUE; (d) exact t distribution; (e) approximate t in large samples.`,
            ask: 'Map properties to assumptions.',
            given: ['A1–A6, A3′.'],
            find: 'Five matches.',
            method: 'Course summary.',
            why: 'Frequent exam question.',
            spot: '“Which assumptions are needed for…?”',
            steps: [R`(a) A1–A4.`, R`(b) A1, A2, A3′, A4.`, R`(c) A1–A5.`, R`(d) A1–A6.`, R`(e) A1–A5 and large n.`],
            answer: 'Unbiased A1–A4; consistent A3′; BLUE A1–A5; exact t A1–A6; asymptotic t A1–A5 + large n.',
            logic: R`<p>Each extra property needs an extra assumption; large samples let us drop normality.</p>` },
          { lvl: 2, title: 'Inconsistency does not go away',
            q: R`True: y = β₀ + β₁x₁ + β₂x₂ + u, β₁ = 0.06, β₂ = 0.05; population slope of x₂ on x₁ is 0.4. We omit x₂. What does β̃₁ converge to with n = 100 and with n = 1,000,000?`,
            ask: 'Probability limit under omitted variables.',
            given: ['β₁, β₂, δ₁.'],
            find: 'plim β̃₁.',
            method: 'plim β̃₁ = β₁ + β₂δ₁.',
            why: 'A3′ fails.',
            spot: '“Will a larger sample fix the bias?”',
            steps: [R`Bias = 0.05 × 0.4 = 0.02.`, R`plim = 0.08 regardless of n: n = 1,000,000 just estimates the wrong number very precisely.`],
            answer: '0.08 in both cases.',
            logic: R`<p>Bigger samples reduce variance, not bias from endogeneity.</p>` },
          { lvl: 3, title: 'Inference without normality (exam style)',
            q: R`Savings data are very skewed. (a) Can we use t tests with n = 2000? With n = 15? (b) se = 0.20 with n = 500; approximate se with n = 2000? (c) Is OLS still BLUE without normality? (d) What if errors are heteroskedastic?`,
            ask: 'Practical asymptotics.',
            given: ['Skewed data, different n.'],
            find: 'Four answers.',
            method: 'Asymptotic normality; se ∝ 1/√n.',
            why: 'Lecture conclusions.',
            spot: '“Errors are not normal, can we still…?”',
            steps: [R`(a) n = 2000: yes, asymptotic t is justified. n = 15 with skewed errors: risky; no general rule (30 is not always enough).`, R`(b) se × √(500/2000) = 0.20 × 0.5 = 0.10.`, R`(c) Yes: BLUE needs A1–A5, not normality.`, R`(d) The usual SEs are invalid for any n: use robust SEs (Chapter 10).`],
            answer: '(a) Yes / be careful. (b) ≈ 0.10. (c) Yes. (d) Use robust SEs.',
            logic: R`<p>Large n rescues normality, never homoskedasticity or exogeneity.</p>` }
        ],
        mistakes: [['Thinking large n fixes omitted variable bias.', 'More data feels better.', 'Inconsistency persists.'], ['Thinking normality is required for BLUE.', 'Assumption confusion.', 'BLUE needs A1–A5.'], ['Treating n = 30 as always enough.', 'Rule of thumb.', 'Depends on error distribution.']],
        confuse: [['A3 (E(u|x) = 0)', 'A3′ (zero mean, zero correlation)', 'Unbiasedness vs consistency.'], ['Unbiased', 'Consistent', 'Fixed n vs n → ∞.']],
        tips: ['Key concept #16: consistency; Granger’s quote is in the slides.', 'se shrinks like 1/√n.'],
        practice: [
          { lvl: 1, type: 'tf', q: 'OLS can be consistent even if the errors are not normal.', answer: true, why: 'Consistency needs A3′, not A6.', sol: 'True.' },
          { lvl: 1, type: 'mcq', q: 'A3′ requires…', options: ['u normal', 'E(u) = 0 and Cov(xⱼ, u) = 0', 'Var(u|x) = σ²', 'n ≥ 30'], answer: 1, why: ['No.', 'Correct.', 'That is A5.', 'No.'], sol: 'Zero mean and zero correlation.' },
          { lvl: 1, type: 'num', q: 'se = 0.4 with n = 100. Approximate se with n = 400?', answer: 0.2, hint: '÷ √4.', sol: '0.2.' },
          { lvl: 2, type: 'num', q: 'Omitted variable: β₁ = 1, β₂ = −0.5, δ₁ = 0.6. plim β̃₁?', answer: 0.7, hint: '1 − 0.3.', sol: '0.7.' },
          { lvl: 2, type: 'tf', q: 'Without normality, t tests are exactly valid in small samples.', answer: false, why: 'Only approximately, in large samples.', sol: 'False.' },
          { lvl: 2, type: 'mcq', q: 'Which property requires A6?', options: ['Unbiasedness', 'BLUE', 'Exact t and F distributions in finite samples', 'Consistency'], answer: 2, why: ['A1–A4.', 'A1–A5.', 'Correct.', 'A3′.'], sol: 'Exact inference.' },
          { lvl: 3, type: 'num', q: 'se = 0.30 with n = 900. Sample size for se = 0.10?', answer: 8100, hint: 'Factor 3 ⇒ n × 9.', sol: '8100.' },
          { lvl: 3, type: 'tf', q: 'Under heteroskedasticity, the usual OLS t statistics become valid when n is large.', answer: false, why: 'Invalid no matter how large n is.', sol: 'False.' },
          { lvl: 3, type: 'mcq', q: 'Estimator with E(θ̂) = θ + 2/n and Var → 0 is…', options: ['unbiased', 'biased but consistent', 'inconsistent', 'BLUE'], answer: 1, why: ['Biased.', 'Correct.', 'Bias and variance vanish.', 'No.'], sol: 'Consistent.' }
        ],
        take: ['Consistency: plim β̂ = β; needs A3′ (weaker than A3).', 'Omitted variables ⇒ biased and inconsistent: more data does not help.', 'Asymptotic normality: t/F valid in large n without A6 (but not under heteroskedasticity).']
      }
    ]
  };

  /* ================================================================ CHAPTER 10 */
  L.ch10 = {
    prereq: R`<p>You need: the decomposition \(\hat\beta_1=\beta_1+\sum(x_i-\bar x)u_i/SST_x\) and \(Var(\hat\beta_1)=\sigma^2/SST_x\) (Chapter 5), partialling out (Chapter 6), t and F tests (Chapter 9), and the LPM (Chapter 8).</p>
<p><b>Running dataset reused:</b> x = 1, 2, 3, 4; OLS residuals 0.1, 0.7, −1.7, 0.9 (Chapter 5).</p>`,
    topics: [
      {
        id: 'het', title: 'What heteroskedasticity is and what it does to OLS', secs: ['what', 'consequences'],
        formulas: ['Heteroskedastic variance of β̂₁'],
        intro: R`<h4>What is it?</h4>
<p>A5 says the spread of the errors is the same at every x: \(Var(u\mid x)=\sigma^2\). <b>Conditional heteroskedasticity</b> means the spread changes with x: \(Var(u_i\mid x_i)=\sigma_i^2\).</p>
<h4>Example</h4>
<p>Saving vs income: poor families all save little (small spread); rich families differ a lot (big spread). The scatter fans out as income rises.</p>
<h4>Consequences</h4>
<ul><li>OLS is still <b>unbiased and consistent</b> (A1–A4 say nothing about variances).</li><li>The usual formula σ²/SSTₓ is <b>wrong</b>; the correct variance is \(\sum(x_i-\bar x)^2\sigma_i^2/SST_x^2\). So usual SEs, t and F statistics are invalid, <b>even in large samples</b>.</li><li>OLS is <b>no longer BLUE</b> (WLS can do better).</li></ul>
<div class="analogy"><b>Analogy.</b> Measuring with instruments of different quality. The average is still right, but treating every reading as equally precise misstates how confident you should be.</div>`,
        terms: [['Homoskedasticity', 'Var(u | x) = σ² constant (A5).'], ['Conditional heteroskedasticity', 'Var(u | x) varies with x.'], ['σᵢ²', 'Error variance of observation i.']],
        examples: [
          { lvl: 1, title: 'Spotting heteroskedasticity',
            q: R`Var(u | inc) = 0.5·inc (saving model). Error variance and SD at inc = 10 and inc = 50?`,
            ask: 'How the spread changes with x.',
            given: ['Variance function.'],
            find: 'Two variances and SDs.',
            method: 'Plug in.',
            why: 'Variance depends on x.',
            spot: 'Fan-shaped scatter, “variance rises with income”.',
            steps: [R`inc = 10: Var = 5, SD = 2.24.`, R`inc = 50: Var = 25, SD = 5.`],
            answer: '5 (SD 2.24) vs 25 (SD 5): heteroskedastic.',
            logic: R`<p>Same regression line, but much noisier observations at high income.</p>` },
          { lvl: 2, title: 'True statements about OLS under heteroskedasticity',
            q: R`True or false: (a) OLS is biased. (b) Usual SEs are invalid. (c) A big sample fixes the usual SEs. (d) OLS is not BLUE. (e) R² is invalid.`,
            ask: 'Classify consequences.',
            given: ['Heteroskedastic errors; A1–A4 hold.'],
            find: 'Five verdicts.',
            method: 'Lecture list.',
            why: 'Common exam format.',
            spot: '“What are the consequences of heteroskedasticity?”',
            steps: [R`(a) False.`, R`(b) True.`, R`(c) False: invalid for any n.`, R`(d) True.`, R`(e) False: R² is a descriptive measure; it is still computed the same way.`],
            answer: 'F, T, F, T, F.',
            logic: R`<p>Heteroskedasticity is an inference and efficiency problem, not a bias problem.</p>` },
          { lvl: 3, title: 'The correct variance vs the usual one (exam style)',
            q: R`x = 1, 2, 3 and true σᵢ² = 1, 4, 9. (a) Correct Var(β̂₁). (b) What the usual formula gives with the average σ² = 14/3. (c) Interpret.`,
            ask: 'Compute the heteroskedastic variance.',
            given: ['x and σᵢ².'],
            find: 'Two variances.',
            method: R`\(\sum(x_i-\bar x)^2\sigma_i^2/SST_x^2\) vs \(\bar\sigma^2/SST_x\).`,
            why: 'Shows why usual SEs mislead.',
            spot: '“Derive Var(β̂₁) under heteroskedasticity”.',
            steps: [R`Deviations −1, 0, 1; SSTₓ = 2.`, R`(a) (1·1 + 0·4 + 1·9)/2² = 10/4 = 2.5.`, R`(b) (14/3)/2 = 2.333.`, R`(c) The usual formula understates the variance (here by 7%) because the noisiest observation sits at an extreme x, where it has the most leverage.`],
            answer: '(a) 2.5. (b) 2.333. (c) Usual SE too small.',
            logic: R`<p>Observations far from x̄ get weight (xᵢ − x̄)². If they are also the noisiest, the slope is less precise than the usual formula claims.</p>` }
        ],
        mistakes: [['Saying heteroskedasticity biases OLS.', 'Confusing assumption roles.', 'Unbiased if A1–A4 hold.'], ['Saying large n fixes usual SEs.', 'Asymptotics intuition.', 'Usual SEs are invalid for any n.']],
        confuse: [['Heteroskedasticity', 'Omitted variable bias', 'Inference/efficiency vs bias.'], ['σᵢ²', 'ûᵢ²', 'True variance vs squared residual (its rough estimate).']],
        tips: ['Key concept #18: definition, example (savings), consequences (unbiased, invalid SEs, not BLUE).'],
        practice: [
          { lvl: 1, type: 'tf', q: 'Heteroskedasticity makes OLS biased.', answer: false, why: 'Bias depends on A1–A4.', sol: 'False.' },
          { lvl: 1, type: 'tf', q: 'Under heteroskedasticity, the usual OLS standard errors are invalid.', answer: true, why: 'σ²/SSTₓ is the wrong formula.', sol: 'True.' },
          { lvl: 1, type: 'mcq', q: 'Which assumption fails?', options: ['A2', 'A3', 'A4', 'A5'], answer: 3, why: ['No.', 'No.', 'No.', 'Correct.'], sol: 'A5 homoskedasticity.' },
          { lvl: 2, type: 'num', q: 'x = 0, 2, 4; σᵢ² = 2, 2, 6. Correct Var(β̂₁)?', answer: 0.5, hint: 'SST = 8; (4·2 + 0 + 4·6)/64.', sol: '32/64 = 0.5.' },
          { lvl: 2, type: 'num', q: 'Same x, σᵢ² = 3 for all. Var(β̂₁)?', answer: 0.375, hint: 'σ²/SST.', sol: '3/8 = 0.375.' },
          { lvl: 2, type: 'mcq', q: 'Var(u | inc) = σ²·inc². The error SD is…', options: ['constant', 'proportional to inc', 'proportional to √inc', 'zero'], answer: 1, why: ['No.', 'Correct: σ·inc.', 'That would be Var ∝ inc.', 'No.'], sol: 'SD = σ·inc.' },
          { lvl: 3, type: 'num', q: 'x = 1, 2, 3; σᵢ² = 9, 4, 1. Correct Var(β̂₁)?', answer: 2.5, hint: '(9 + 1)/4.', sol: '2.5 (symmetric with the example).' },
          { lvl: 3, type: 'tf', q: 'Under heteroskedasticity OLS is still consistent.', answer: true, why: 'A3′ unaffected.', sol: 'True.' },
          { lvl: 3, type: 'mcq', q: 'Under heteroskedasticity, which estimator can be more efficient than OLS?', options: ['A simple regression', 'WLS/GLS', 'Dropping outliers', 'The intercept-only model'], answer: 1, why: ['No.', 'Correct.', 'No.', 'No.'], sol: 'OLS is no longer BLUE.' }
        ],
        take: ['Heteroskedasticity: Var(u|x) varies with x (A5 fails).', 'OLS still unbiased/consistent; usual SEs, t, F invalid (any n); not BLUE.', R`Correct variance: \(\sum(x_i-\bar x)^2\sigma_i^2/SST_x^2\).`]
      },
      {
        id: 'robust', title: 'Heteroskedasticity-robust (White) standard errors', secs: ['robust', 'robustt'],
        formulas: ['White’s estimator (simple)', 'White’s estimator (multiple)'],
        intro: R`<h4>The idea</h4>
<p>We don’t know σᵢ², but each squared residual ûᵢ² is a (noisy) clue about it. White (1980) showed that plugging ûᵢ² into the correct variance formula gives a valid estimator in large samples, <b>whatever the form</b> of heteroskedasticity (even none).</p>
<h4>Formulas</h4>
<ul><li>Simple: \(\widehat{Var}(\hat\beta_1)=\sum(x_i-\bar x)^2\hat u_i^2/SST_x^2\).</li><li>Multiple: \(\widehat{Var}(\hat\beta_j)=\sum\hat r_{ij}^2\hat u_i^2/SSR_j^2\), with r̂ᵢⱼ the residuals of xⱼ on the other regressors (partialling out again).</li><li>Sometimes multiplied by n/(n − k − 1) (degrees-of-freedom correction).</li></ul>
<h4>Using them</h4>
<p>Robust t = estimate / robust se: only the denominator changes. Joint tests use a robust F (Wald) test. Robust SEs can be larger or smaller than usual ones. They are justified only in large samples. Stata: reg y x, robust.</p>
<div class="analogy"><b>Analogy.</b> Instead of assuming every instrument has the same accuracy, you judge each one by how far its own reading was from the fitted value.</div>`,
        terms: [['Robust / White / Huber–White SE', 'SE valid under any heteroskedasticity (large n).'], ['Robust t', 'Estimate divided by robust SE.'], ['Robust Wald test', 'Heteroskedasticity-robust F test.'], ['df correction', 'Multiply by n/(n − k − 1).']],
        examples: [
          { lvl: 1, title: 'Usual vs robust t (slides)',
            q: R`Slide 16: educ coefficient 0.0789, usual se 0.0067, robust se 0.0074. Compute both t statistics. Does the conclusion change?`,
            ask: 'Compare t statistics.',
            given: ['One coefficient, two SEs.'],
            find: 'Two t values.',
            method: 't = β̂/se.',
            why: 'Only the denominator differs.',
            spot: '( ) usual and [ ] robust SEs.',
            steps: [R`Usual t = 0.0789/0.0067 = 11.8.`, R`Robust t = 0.0789/0.0074 = 10.7.`, R`Both far above 2.58 ⇒ significant either way.`],
            answer: '11.8 vs 10.7: no change in conclusion.',
            logic: R`<p>Often the difference is small; sometimes it changes conclusions. Robust is the safe default in large samples.</p>` },
          { lvl: 2, title: 'White’s formula on the running dataset',
            q: R`x = 1, 2, 3, 4 (deviations −1.5, −0.5, 0.5, 1.5; SSTₓ = 5), residuals 0.1, 0.7, −1.7, 0.9. Compute the robust se of β̂₁ and compare with the usual se 0.648 (Chapter 5).`,
            ask: 'White’s simple estimator.',
            given: ['Deviations, residuals, SSTₓ.'],
            find: 'Robust se.',
            method: R`\(\sum d_i^2\hat u_i^2/SST_x^2\).`,
            why: 'Replace σᵢ² with ûᵢ².',
            spot: '“Compute the heteroskedasticity-robust variance”.',
            steps: [
              R`dᵢ²: 2.25, 0.25, 0.25, 2.25; ûᵢ²: 0.01, 0.49, 2.89, 0.81.`,
              R`Products: 0.0225, 0.1225, 0.7225, 1.8225 ⇒ sum 2.69.`,
              R`Var = 2.69/25 = 0.1076 ⇒ robust se = 0.328.`,
              R`Usual se = 0.648: here the robust se is smaller (the big residual is at x = 3, near the centre, where it matters less).`
            ],
            answer: 'Robust se ≈ 0.33 vs usual 0.65.',
            logic: R`<p>With n = 4 neither number is reliable: robust SEs are justified only for large n. The example just shows the mechanics.</p>` },
          { lvl: 3, title: 'Multiple-regression version (exam style)',
            q: R`Chapter 6 partialling example: r̂ᵢ₁ = −0.5, 0.5, −0.5, 0.5 (SSR₁ = 1) and full-model residuals ûᵢ = 0.25, −0.25, −0.25, 0.25. (a) White variance of β̂₁. (b) With the df correction n/(n − k − 1) (n = 4, k = 2). (c) Why does the formula use r̂ᵢ₁?`,
            ask: 'White’s multiple-regression estimator.',
            given: ['r̂ᵢ₁ and ûᵢ.'],
            find: 'Variance, corrected variance, explanation.',
            method: R`\(\sum\hat r_{i1}^2\hat u_i^2/SSR_1^2\).`,
            why: 'Partialling-out structure.',
            spot: 'r̂ᵢⱼ and SSRⱼ in the formula.',
            steps: [R`(a) Each r̂² û² = 0.25 × 0.0625 = 0.015625; sum = 0.0625; /1² ⇒ 0.0625 (se 0.25).`, R`(b) × 4/1 = 0.25 ⇒ se 0.5 (huge correction because df = 1).`, R`(c) β̂₁ = Σr̂ᵢ₁yᵢ/Σr̂ᵢ₁², so β̂₁ − β₁ = Σr̂ᵢ₁uᵢ/SSR₁: the r̂ play the role of (x − x̄) in the simple formula.`],
            answer: '(a) 0.0625. (b) 0.25. (c) Partialling out.',
            logic: R`<p>The multiple formula is the simple one applied to the partialled-out regressor.</p>` }
        ],
        mistakes: [['Thinking robust SEs change coefficients.', 'Different output.', 'Only SEs (and t, p, CI) change.'], ['Assuming robust SEs are always larger.', 'Common pattern.', 'They can be smaller.'], ['Using robust SEs in tiny samples without caution.', 'They look safer.', 'Justified only as n grows.']],
        confuse: [['Usual SE', 'Robust SE', 'Valid only under A5 vs under any heteroskedasticity (large n).'], ['Usual F', 'Robust Wald F', 'Formula vs software-computed robust version.']],
        tips: ['Key concept #19: White SEs, how they are computed, why valid.', 'In large samples, reporting only robust SEs is common practice.'],
        practice: [
          { lvl: 1, type: 'num', q: 'β̂ = 0.5, robust se = 0.2. Robust t?', answer: 2.5, hint: 'Ratio.', sol: '2.5.' },
          { lvl: 1, type: 'tf', q: 'Robust standard errors are valid under homoskedasticity too.', answer: true, why: 'Valid for any form, including none.', sol: 'True.' },
          { lvl: 1, type: 'mcq', q: 'What changes when you add “, robust” in Stata?', options: ['Coefficients', 'Standard errors, t, p, CIs', 'R²', 'n'], answer: 1, why: ['No.', 'Correct.', 'No.', 'No.'], sol: 'Inference only.' },
          { lvl: 2, type: 'num', q: 'x deviations −2, 0, 2 (SST = 8); û² = 1, 4, 9. White Var(β̂₁)?', answer: 0.625, hint: '(4 + 0 + 36)/64.', sol: '0.625.' },
          { lvl: 2, type: 'num', q: 'Same data: robust se? (3 decimals)', answer: 0.791, tol: 0.002, hint: '√0.625.', sol: '0.791.' },
          { lvl: 2, type: 'mcq', q: 'Robust SE vs usual SE: which is true?', options: ['Robust always larger', 'Robust always smaller', 'Either can be larger', 'Always equal'], answer: 2, why: ['No.', 'No.', 'Correct.', 'Only coincidentally.'], sol: 'Slide 16 shows both cases.' },
          { lvl: 3, type: 'num', q: 'n = 50, k = 4. df correction factor n/(n − k − 1)? (4 decimals)', answer: 1.1111, tol: 0.0005, hint: '50/45.', sol: '1.1111.' },
          { lvl: 3, type: 'num', q: 'Slide 16, exper: β̂ = 0.0268, robust se 0.0051. Robust t? (2 decimals)', answer: 5.25, tol: 0.02, hint: 'Ratio.', sol: '5.25.' },
          { lvl: 3, type: 'tf', q: 'To test β₃ = β₄ = 0 with heteroskedasticity, use the usual F statistic from SSRs.', answer: false, why: 'Use a robust Wald (F) test.', sol: 'False.' }
        ],
        take: [R`White: \(\widehat{Var}(\hat\beta_1)=\sum(x_i-\bar x)^2\hat u_i^2/SST_x^2\); multiple: \(\sum\hat r_{ij}^2\hat u_i^2/SSR_j^2\).`, 'Valid for any heteroskedasticity, large n; only SEs/t/p/CI change.', 'Joint tests: robust Wald F.']
      },
      {
        id: 'wls', title: 'Weighted least squares (WLS)', secs: ['wls', 'avg'],
        formulas: ['Variance model for WLS', 'WLS transformation', 'WLS objective', 'Averaged data'],
        intro: R`<h4>What is it?</h4>
<p>If we know <b>how</b> the variance changes, \(Var(u_i\mid x_i)=\sigma^2h_i\) with hᵢ known, we can transform the model so the errors become homoskedastic, and OLS on it is BLUE again.</p>
<h4>How does it work?</h4>
<ol><li>Divide every term (including the intercept’s “1”) by \(\sqrt{h_i}\).</li><li>The new error \(u_i/\sqrt{h_i}\) has variance \(\sigma^2h_i/h_i=\sigma^2\): constant.</li><li>Run OLS on the transformed variables (there is no ordinary intercept; the old intercept multiplies \(1/\sqrt{h_i}\)).</li><li>Equivalently: minimise \(\sum\hat u_i^2/h_i\). Weights 1/hᵢ: noisy observations count less.</li><li>Coefficients keep their original meaning.</li></ol>
<h4>Averaged data</h4>
<p>If only group means are available (cities of size m_c), \(Var(\bar u_c)=\sigma^2/m_c\), so h_c = 1/m_c and the weight is m_c: <b>bigger groups get more weight</b>.</p>
<div class="analogy"><b>Analogy.</b> When averaging opinions, you trust a poll of 2,500 people more than a poll of 100. WLS formalises that trust.</div>`,
        terms: [['hᵢ', 'Known variance function: Var(uᵢ|xᵢ) = σ²hᵢ.'], ['GLS', 'OLS on a transformed model with well-behaved errors.'], ['WLS', 'GLS for heteroskedasticity; weights 1/hᵢ.'], ['Weight', '1/hᵢ (Stata: [aw = 1/h]).']],
        examples: [
          { lvl: 1, title: 'Weights from a variance function',
            q: R`Var(u | inc) = σ²·inc. (a) hᵢ? (b) What do you divide by? (c) Weight for a family with inc = 4 and inc = 25?`,
            ask: 'Set up WLS.',
            given: ['Variance proportional to income.'],
            find: 'h, divisor, weights.',
            method: 'h = inc; divide by √inc; weight 1/inc.',
            why: 'Known form.',
            spot: '“Variance proportional to …”.',
            steps: [R`(a) h = inc.`, R`(b) √inc.`, R`(c) 1/4 = 0.25 and 1/25 = 0.04.`],
            answer: 'h = inc; divide by √inc; weights 0.25 and 0.04.',
            logic: R`<p>The richer family’s observation is noisier, so it gets less weight.</p>` },
          { lvl: 2, title: 'Why the transformation works',
            q: R`σ² = 2, hᵢ = 9. (a) Var(uᵢ). (b) Var(uᵢ/√hᵢ). (c) Write the transformed equation for \(y_i=\beta_0+\beta_1x_i+u_i\).`,
            ask: 'Verify homoskedasticity after transforming.',
            given: ['σ², hᵢ.'],
            find: 'Two variances, an equation.',
            method: 'Var(cu) = c²Var(u).',
            why: 'Chapter 3 rule.',
            spot: '“Show that the transformed error is homoskedastic”.',
            steps: [R`(a) 2 × 9 = 18.`, R`(b) 18/9 = 2 = σ² ✓.`, R`(c) \(y_i/3=\beta_0(1/3)+\beta_1(x_i/3)+u_i/3\): regress y/√h on 1/√h and x/√h without an intercept.`],
            answer: '(a) 18. (b) 2. (c) As above.',
            logic: R`<p>Every observation’s error now has variance σ², so A5 holds in the transformed model and OLS on it is BLUE.</p>` },
          { lvl: 3, title: 'City averages (exam style)',
            q: R`Crime data are city averages. Cities have m = 100, 400, 2500 residents; individual error variance σ² = 50. (a) Var(ū_c) for each. (b) WLS weights and their ratio for the largest vs smallest city. (c) Why is OLS on averages inefficient?`,
            ask: 'WLS with averaged data.',
            given: ['Group sizes, σ².'],
            find: 'Variances, weights, explanation.',
            method: 'Var(ū) = σ²/m; weight = m.',
            why: 'Lecture example.',
            spot: '“Only group means are available”.',
            steps: [R`(a) 0.5, 0.125, 0.02.`, R`(b) Weights m: 100, 400, 2500; ratio 25 : 1.`, R`(c) Small-city averages are much noisier; OLS gives them equal weight, wasting the precision of big-city averages. Also usual SEs would be wrong.`],
            answer: '(a) 0.5, 0.125, 0.02. (b) 25 : 1. (c) Equal weights ignore precision differences.',
            logic: R`<p>Here weights arise naturally (h_c = 1/m_c), with little arbitrariness.</p>` }
        ],
        mistakes: [['Weighting by hᵢ instead of 1/hᵢ.', 'Inverting.', 'Noisier ⇒ smaller weight 1/hᵢ.'], ['Keeping the ordinary intercept in the transformed model.', 'Habit.', 'The intercept becomes the coefficient on 1/√hᵢ.'], ['Thinking WLS changes the meaning of β.', 'Transformed variables look different.', 'Same β, same interpretation.']],
        confuse: [['Divide by √hᵢ', 'Weight 1/hᵢ', 'Same procedure, two descriptions.'], ['WLS', 'Robust SE', 'New estimates (efficient if h right) vs same estimates with corrected SEs.']],
        tips: ['Key concept #20: WLS derivation, Var(u/√h) = σ².', 'Averaged data: weight = group size.'],
        practice: [
          { lvl: 1, type: 'num', q: 'Var(u|x) = σ²x². Divide by what at x = 5?', answer: 5, hint: '√h = x.', sol: '5.' },
          { lvl: 1, type: 'num', q: 'Same: WLS weight at x = 5?', answer: 0.04, hint: '1/x².', sol: '0.04.' },
          { lvl: 1, type: 'tf', q: 'In WLS, observations with larger error variance get more weight.', answer: false, why: 'Less weight: 1/hᵢ.', sol: 'False.' },
          { lvl: 2, type: 'num', q: 'σ² = 3, hᵢ = 4. Var(uᵢ/√hᵢ)?', answer: 3, hint: '12/4.', sol: '3.' },
          { lvl: 2, type: 'num', q: 'City of 900 people; σ² = 36. Var(ū_c)?', answer: 0.04, hint: '36/900.', sol: '0.04.' },
          { lvl: 2, type: 'mcq', q: 'After the WLS transformation, the regressor attached to β₀ is…', options: ['1', '1/√hᵢ', '√hᵢ', 'hᵢ'], answer: 1, why: ['Not anymore.', 'Correct.', 'No.', 'No.'], sol: 'Each term divided by √hᵢ.' },
          { lvl: 3, type: 'num', q: 'Groups of 50 and 800. Ratio of WLS weights (large/small)?', answer: 16, hint: '800/50.', sol: '16.' },
          { lvl: 3, type: 'mcq', q: 'If h(x) is wrong but A1–A4 hold, WLS is…', options: ['biased', 'unbiased/consistent but not efficient; use robust SEs', 'BLUE', 'impossible'], answer: 1, why: ['No.', 'Correct.', 'Only with correct h.', 'No.'], sol: 'Lecture summary table.' },
          { lvl: 3, type: 'tf', q: 'WLS minimises Σ(yᵢ − β₀ − β₁xᵢ)²/hᵢ.', answer: true, why: 'Weighted SSR.', sol: 'True.' }
        ],
        take: ['Var(u|x) = σ²h(x), h known ⇒ divide by √h ⇒ homoskedastic ⇒ BLUE.', 'WLS = minimise Σû²/h (weights 1/h).', 'Averaged data: h = 1/m, weight m.']
      },
      {
        id: 'choice', title: 'The LPM revisited and choosing robust SEs vs WLS', secs: ['lpm', 'choice'],
        formulas: ['LPM variance estimate'],
        intro: R`<h4>The LPM case</h4>
<p>In the LPM the form of heteroskedasticity is known: Var(y|x) = p(x)[1 − p(x)]. So WLS with \(\hat h_i=\hat y_i(1-\hat y_i)\) (from OLS fitted values) is natural. Catch: if some ŷᵢ are outside (0, 1), ĥᵢ ≤ 0 and weights are impossible. If many are outside, use OLS + robust SEs.</p>
<h4>Robust SEs or WLS?</h4>
<table class="tbl"><thead><tr><th></th><th>OLS + robust SE</th><th>WLS</th></tr></thead><tbody><tr><td>Needs form of Var(u|x)?</td><td>No</td><td>Yes</td></tr><tr><td>Efficient?</td><td>No</td><td>Yes if h is right</td></tr><tr><td>If h wrong</td><td>—</td><td>Still unbiased, not efficient; use robust SEs</td></tr><tr><td>Practice</td><td>Increasingly standard (large n)</td><td>Averaged data, known structure</td></tr></tbody></table>
<div class="analogy"><b>Analogy.</b> Robust SEs are an all-weather jacket: never perfect, always acceptable. WLS is a tailored suit: best if the measurements (h) are right, awkward if they are wrong.</div>`,
        terms: [['ĥᵢ = ŷᵢ(1 − ŷᵢ)', 'Estimated LPM variance (needs 0 < ŷᵢ < 1).'], ['Feasible WLS', 'WLS with estimated weights.']],
        examples: [
          { lvl: 1, title: 'LPM weights',
            q: R`OLS fitted probabilities 0.2, 0.5, 0.9. Compute ĥ and WLS weights.`,
            ask: 'Weights for an LPM.',
            given: ['Fitted values.'],
            find: 'ĥ and 1/ĥ.',
            method: 'ŷ(1 − ŷ).',
            why: 'Lecture 10 LPM.',
            spot: 'Binary y + WLS.',
            steps: [R`ĥ: 0.16, 0.25, 0.09.`, R`Weights: 6.25, 4, 11.1.`],
            answer: 'ĥ = 0.16, 0.25, 0.09; weights 6.25, 4, 11.1.',
            logic: R`<p>Observations with probabilities near 0 or 1 are less noisy and get more weight.</p>` },
          { lvl: 2, title: 'When WLS breaks',
            q: R`Fitted values include 1.05 and −0.03. Compute ĥ for both. What do you do?`,
            ask: 'Problem of fitted values outside (0, 1).',
            given: ['Two fitted values.'],
            find: 'ĥ and a decision.',
            method: 'ŷ(1 − ŷ).',
            why: 'Weights must be positive.',
            spot: 'LPM with extreme fitted values.',
            steps: [R`1.05 × (−0.05) = −0.0525.`, R`−0.03 × 1.03 = −0.0309.`, R`Negative “variances”: impossible. If many such cases, abandon WLS and use OLS + robust SEs.`],
            answer: 'Both negative ⇒ use OLS with robust SEs.',
            logic: R`<p>A model that predicts impossible probabilities also produces impossible variances.</p>` },
          { lvl: 3, title: 'Choosing a strategy (exam style)',
            q: R`Recommend robust SEs or WLS: (a) n = 5000 individuals, no idea about the variance form. (b) State averages with known populations. (c) LPM with 20% of fitted values outside (0, 1). (d) WLS with a guessed h(x) that may be wrong.`,
            ask: 'Match situations to methods.',
            given: ['Four situations.'],
            find: 'Four recommendations.',
            method: 'Lecture comparison table.',
            why: 'Common essay question.',
            spot: '“Which method would you use?”',
            steps: [R`(a) OLS + robust SEs.`, R`(b) WLS with weights = population.`, R`(c) OLS + robust SEs.`, R`(d) WLS estimates are still unbiased if A1–A4 hold, but report robust SEs after WLS.`],
            answer: 'Robust; WLS; robust; WLS + robust SEs.',
            logic: R`<p>Lecture conclusion: robust SEs are increasingly popular, especially with large samples.</p>` }
        ],
        mistakes: [['Using WLS in an LPM with many fitted values outside (0, 1).', 'Formula looks automatic.', 'Check fitted values first.'], ['Thinking WLS is always better.', 'Efficiency claim.', 'Only if h is (approximately) correct.']],
        confuse: [['OLS + robust SE', 'WLS', 'No assumption on form vs efficient under correct form.']],
        tips: ['Key concept #20: compare robust SE and WLS.', 'Lecture summary: two choices, robust SEs increasingly popular.'],
        practice: [
          { lvl: 1, type: 'num', q: 'ŷ = 0.4. ĥ?', answer: 0.24, hint: '0.4 × 0.6.', sol: '0.24.' },
          { lvl: 1, type: 'tf', q: 'OLS with robust SEs needs the exact form of heteroskedasticity.', answer: false, why: 'Valid for any form.', sol: 'False.' },
          { lvl: 1, type: 'tf', q: 'WLS is BLUE if h(x) is correctly specified.', answer: true, why: 'Transformed model satisfies A1–A5.', sol: 'True.' },
          { lvl: 2, type: 'num', q: 'ŷ = 0.95. WLS weight 1/ĥ? (2 decimals)', answer: 21.05, tol: 0.05, hint: 'ĥ = 0.0475.', sol: '21.05.' },
          { lvl: 2, type: 'mcq', q: 'ŷ = 1.2 for some observations. ĥ is…', options: ['positive', 'zero', 'negative', 'undefined'], answer: 2, why: ['1.2 × (−0.2) < 0.', 'No.', 'Correct.', 'It is defined but negative.'], sol: '−0.24.' },
          { lvl: 2, type: 'mcq', q: 'Large sample, unknown variance form. Recommended?', options: ['Usual SEs', 'OLS + robust SEs', 'WLS with guessed h', 'Drop observations'], answer: 1, why: ['Invalid.', 'Correct.', 'Risky.', 'No.'], sol: 'Robust SEs.' },
          { lvl: 3, type: 'num', q: 'ŷ values 0.1 and 0.5. Ratio of WLS weights (0.1 obs / 0.5 obs)? (3 decimals)', answer: 2.778, tol: 0.005, hint: '(1/0.09)/(1/0.25).', sol: '0.25/0.09 = 2.778.' },
          { lvl: 3, type: 'mcq', q: 'After WLS with a possibly wrong h(x), you should…', options: ['report usual WLS SEs', 'report robust SEs', 'switch to the LPM', 'drop the intercept'], answer: 1, why: ['Invalid if h wrong.', 'Correct.', 'No.', 'No.'], sol: 'Lecture table.' },
          { lvl: 3, type: 'tf', q: 'In the LPM, OLS is inefficient but unbiased (under A1–A4).', answer: true, why: 'Heteroskedasticity affects only efficiency and SEs.', sol: 'True.' }
        ],
        take: ['LPM: ĥ = ŷ(1 − ŷ); fails if ŷ ∉ (0, 1).', 'Robust SEs: no form needed, not efficient. WLS: efficient if h is right.', 'Default in large samples: OLS + robust SEs.']
      }
    ]
  };

  G.ch10 = {
    'Heteroskedastic variance of β̂₁': { sym: [[R`\sigma_i^2`, 'variance of uᵢ given xᵢ'], ['SST_x', 'total variation in x']], logic: R`<p>Var of Σdᵢuᵢ/SSTₓ with independent errors of different variances.</p>`, use: 'Showing why usual SEs fail.', dont: 'Computable directly (σᵢ² unknown).', mistakes: ['Using σ² outside the sum.'], spot: '“Derive Var(β̂₁) under heteroskedasticity”.', compare: 'Reduces to σ²/SSTₓ if σᵢ² = σ².' },
    'White’s estimator (simple)': { sym: [[R`\hat u_i^2`, 'squared OLS residual (proxy for σᵢ²)']], logic: R`<p>Plug ûᵢ² into the correct formula; averages out in large samples.</p>`, use: 'Robust SE in simple regression.', dont: 'Very small samples.', mistakes: ['Squaring SSTₓ only once.'], spot: '“Robust variance”.' },
    'White’s estimator (multiple)': { sym: [[R`\hat r_{ij}`, 'residual of xⱼ on other regressors'], ['SSR_j', 'Σr̂ᵢⱼ²']], logic: R`<p>Simple formula applied to the partialled-out regressor.</p>`, use: 'Robust SEs in multiple regression.', dont: 'Small n.', mistakes: ['Using xᵢⱼ − x̄ⱼ instead of r̂ᵢⱼ.'], spot: 'r̂ and SSRⱼ in the formula.' },
    'Variance model for WLS': { sym: [['h_i', 'known positive function of x'], [R`\sigma^2`, 'unknown constant']], logic: R`<p>Heteroskedasticity known up to scale.</p>`, use: 'Setting up WLS.', dont: 'Unknown form (use robust SEs).', mistakes: ['Thinking σ² must be known.'], spot: '“Variance proportional to …”.' },
    'WLS transformation': { sym: [[R`1/\sqrt{h_i}`, 'scaling factor for observation i']], logic: R`<p>Var(u/√h) = σ²: homoskedastic.</p>`, use: 'Deriving WLS.', dont: 'Forgetting to scale the intercept.', mistakes: ['Dividing by h instead of √h.'], spot: '“Transform the model”.' },
    'WLS objective': { sym: [['1/h_i', 'weight']], logic: R`<p>Same as OLS on the transformed model.</p>`, use: 'Computing WLS.', dont: 'Negative or zero h.', mistakes: ['Weight h instead of 1/h.'], spot: '[aw = 1/h].' },
    'Averaged data': { sym: [['m_c', 'group size'], [R`\bar u_c`, 'average error in group c']], logic: R`<p>Average of m independent errors has variance σ²/m.</p>`, use: 'Group-level data.', dont: 'Errors correlated within groups.', mistakes: ['Weighting by 1/m.'], spot: '“City averages”.' },
    'LPM variance estimate': { sym: [[R`\hat y_i`, 'OLS fitted probability']], logic: R`<p>Plug fitted p into p(1 − p).</p>`, use: 'WLS for the LPM.', dont: 'Fitted values outside (0, 1).', mistakes: ['Ignoring negative ĥ.'], spot: 'Binary y + WLS.' }
  };

  /* ================================================================ FORMULA GUIDES ch8–9 */
  G.ch8 = {
    'Group difference': { sym: [[R`\delta_0`, 'dummy coefficient'], ['D', '0/1 group indicator'], ['x', 'other regressors held fixed']], logic: R`<p>Subtract the two groups’ conditional means: everything except δ₀ cancels.</p>`, use: 'Interpreting a dummy in a level model.', dont: 'In log models (it is then a % gap).', mistakes: ['Forgetting “holding x fixed”.'], spot: '0/1 regressor.' },
    'Exact % effect of a dummy in a log model': { sym: [[R`\hat\delta`, 'dummy coefficient in a ln y model']], logic: R`<p>ln y₁ − ln y₀ = δ ⇒ y₁/y₀ = e^δ.</p>`, use: 'Discrete group comparisons in log models.', dont: 'Level models.', mistakes: ['Using 100δ̂ for large δ̂.'], spot: 'ln y with a dummy.', compare: 'Approx 100δ̂ (good for small |δ̂|).' },
    'Slope for D = 1 group': { sym: [[R`\beta_1`, 'slope for D = 0'], [R`\delta_1`, 'coefficient on D × x']], logic: R`<p>Differentiate β₁x + δ₁Dx with D = 1.</p>`, use: 'Group-specific slopes.', dont: 'Without the interaction term in the model.', mistakes: ['Reading δ₁ as the slope for D = 1.'], spot: 'D × x term.' },
    'LPM variance': { sym: [['p(x)', 'P(y = 1 | x)']], logic: R`<p>Bernoulli variance p(1 − p).</p>`, use: 'Showing LPM heteroskedasticity; WLS weights.', dont: 'Continuous y.', mistakes: ['Assuming it is constant.'], spot: 'Binary y.' }
  };
  G.ch9 = {
    't statistic': { sym: [[R`\hat\beta_j`, 'estimate'], ['a_j', 'hypothesised value (often 0)'], [R`se(\hat\beta_j)`, 'standard error'], ['n-k-1', 'degrees of freedom']], logic: R`<p>Distance between estimate and hypothesis in standard-error units.</p>`, use: 'Single-coefficient hypotheses.', dont: 'Joint hypotheses (use F).', mistakes: ['Forgetting to subtract aⱼ.'], spot: '“Test whether βⱼ = …”.' },
    'Confidence interval': { sym: [[R`t_{\alpha/2,n-k-1}`, 'two-sided critical value']], logic: R`<p>Invert the two-sided t test.</p>`, use: 'Range of plausible β values.', dont: 'One-sided questions.', mistakes: ['Using 1.645 for 95%.'], spot: '“95% CI”.' },
    'Two-sided p-value': { sym: [['T', 't-distributed variable under H₀'], ['t', 'observed statistic']], logic: R`<p>Probability of something at least as extreme as observed, if H₀ is true.</p>`, use: 'Reporting evidence without fixing α.', dont: 'As P(H₀ true).', mistakes: ['Halving/doubling incorrectly for one-sided tests.'], spot: 'P>|t| column.' },
    'F statistic (SSR form)': { sym: [['SSR_r', 'restricted SSR'], ['SSR_{ur}', 'unrestricted SSR'], ['q', 'restrictions']], logic: R`<p>Relative rise in SSR from imposing H₀, per restriction.</p>`, use: 'Any linear restrictions.', dont: 'With robust SEs (use robust Wald).', mistakes: ['Wrong df.'], spot: 'Two SSRs.' },
    'F statistic (R² form)': { sym: [['R^2_{ur},R^2_r', 'R² of the two models']], logic: R`<p>SSR = SST(1 − R²) substituted into the SSR form.</p>`, use: 'Exclusion restrictions, same y.', dont: 'Different dependent variables.', mistakes: ['Swapping R²s.'], spot: 'Two R²s.' },
    'Overall significance F': { sym: [['k', 'number of slopes']], logic: R`<p>R² form with R²_r = 0.</p>`, use: 'H₀: all slopes zero.', dont: 'Subset tests.', mistakes: ['Using q ≠ k.'], spot: 'F in the Stata header.' },
    'F and t': { sym: [[R`F_{1,n-k-1}`, 'F with one restriction']], logic: R`<p>Squaring a t variable gives F with one numerator df.</p>`, use: 'Moving between t and single-restriction F.', dont: 'q > 1.', mistakes: ['Taking F = t (no square).'], spot: 'F(1, df).' },
    't distribution': { sym: [['Z', 'standard normal'], ['W', 'χ²_m independent of Z']], logic: R`<p>Normal divided by an estimated scale.</p>`, use: 'Inference with estimated σ.', dont: 'Known σ (use N(0,1)).', mistakes: ['Wrong df.'], spot: 'Definitions questions.' },
    'F distribution': { sym: [['W,V', 'independent χ² variables'], ['m,n', 'numerator and denominator df']], logic: R`<p>Ratio of two variance-like quantities.</p>`, use: 'Joint tests.', dont: 'Single-sided alternatives.', mistakes: ['Order of df.'], spot: 'Definitions questions.' },
    'VIF': { sym: [['R_j^2', 'R² of xⱼ on other regressors']], logic: R`<p>Factor by which collinearity inflates Var(β̂ⱼ).</p>`, use: 'Detecting multicollinearity.', dont: 'As evidence of bias.', mistakes: ['Using the main R².'], spot: 'estat vif.' },
    'Asymptotic normality': { sym: [[R`\xrightarrow{d}`, 'converges in distribution'], ['a_j^2', 'a positive constant']], logic: R`<p>CLT applied to OLS.</p>`, use: 'Inference without normal errors, large n.', dont: 'Heteroskedasticity with usual SEs; tiny n.', mistakes: ['Thinking it fixes bias.'], spot: '“Errors are not normal…”.' }
  };
})();
