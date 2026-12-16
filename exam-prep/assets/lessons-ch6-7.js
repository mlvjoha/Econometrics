/* Deep teaching layer, chapters 6–7. Numbers are my own illustrations unless marked as from the slides. */
(function () {
  const R = String.raw;
  const C = window.COURSE = window.COURSE || {};
  const L = C.lessons = C.lessons || {};
  const G = C.formulaGuide = C.formulaGuide || {};

  /* ================================================================ CHAPTER 6 */
  L.ch6 = {
    prereq: R`<p>You need all of Chapter 5 (OLS, residuals, R², A1–A5, standard errors) and correlation (Chapter 3). The new idea is to have <b>several</b> regressors at once, \(x_1,\dots,x_k\). Read \(x_{ij}\) as “observation i of variable j”, and k as the number of slope coefficients (not counting the intercept).</p>`,
    topics: [
      {
        id: 'mlr', title: 'Why multiple regression, and how OLS estimates it', secs: ['motivation', 'ols'],
        formulas: ['OLS first-order conditions'],
        intro: R`<h4>What is it?</h4>
<p>Multiple regression explains y with several variables at once: \(y=\beta_0+\beta_1x_1+\beta_2x_2+\dots+\beta_kx_k+u\).</p>
<h4>Why do we need it?</h4>
<p>Chapter 5’s big problem: in \(wage=\beta_0+\beta_1educ+u\), u contains experience, ability and more, and some of these are related to education, so \(E(u\mid educ)=0\) is implausible. The fix is to <b>move important factors out of u and into the model</b>. With \(wage=\beta_0+\beta_1educ+\beta_2exper+u\) we only need \(E(u\mid educ,exper)=0\), which is more believable, and \(\beta_1\) now compares people with the <em>same</em> experience.</p>
<h4>How does OLS work here?</h4>
<ol><li>Same idea as before: choose \(\hat\beta_0,\dots,\hat\beta_k\) to minimise the sum of squared residuals.</li><li>This gives k + 1 equations (the first-order conditions): residuals sum to zero and are uncorrelated with every regressor.</li><li>Software solves them; you need to <em>interpret</em> and <em>check</em>, not solve by hand.</li></ol>
<div class="analogy"><b>Analogy.</b> In the causal diagram of the lecture, experience (X) affects both education (D) and earnings (Y). That opens a “back door” D ← X → Y through which a misleading association flows. Putting X in the regression closes the back door, so only the direct path D → Y is measured.</div>`,
        terms: [['Multiple regression', 'A regression with two or more explanatory variables.'], ['k', 'Number of slope coefficients (regressors).'], ['Control variable', 'A regressor included so that other coefficients compare like with like.'], ['First-order conditions', 'Σûᵢ = 0 and Σxᵢⱼûᵢ = 0 for every j: the equations OLS solves.'], ['Back-door path', 'A non-causal route (via a common cause) that creates association between D and Y.']],
        examples: [
          { lvl: 1, title: 'Prediction from a multiple regression',
            q: R`\(\widehat{wage}=-2.9+0.60\,educ+0.05\,exper\) ($/hour). Predict the wage of someone with 12 years of education and 10 years of experience.`,
            ask: 'A fitted value with two regressors.',
            given: ['Estimated coefficients; educ = 12, exper = 10.'],
            find: R`\(\widehat{wage}\).`,
            method: 'Plug the values into the fitted equation.',
            why: 'The fitted value is β̂₀ + Σ β̂ⱼxⱼ.',
            spot: '“Predict y for a person with …”.',
            steps: [R`\(0.60\times12=7.2\).`, R`\(0.05\times10=0.5\).`, R`\(-2.9+7.2+0.5=4.8\).`],
            answer: '$4.80 per hour.',
            logic: R`<p>Each coefficient contributes its own piece. Predictions are averages for people with these characteristics, not exact wages.</p>` },
          { lvl: 2, title: 'Which residuals can come from OLS?',
            q: R`Four observations with \(x_1=1,2,3,4\) and \(x_2=3,1,2,0\). Which residual vector could come from an OLS regression of y on \(x_1,x_2\) with intercept: (A) 1, −1, −1, 1; (B) 1, −1, 1, −1?`,
            ask: 'Check the first-order conditions.',
            given: ['Regressors and two candidate residual vectors.'],
            find: 'Which satisfies all three conditions.',
            method: R`Check \(\sum\hat u=0\), \(\sum x_1\hat u=0\), \(\sum x_2\hat u=0\).`,
            why: 'Every OLS residual vector satisfies them by construction.',
            spot: '“Could these be OLS residuals?”',
            steps: [
              R`(A) Σû = 0 ✓; Σx₁û = 1 − 2 − 3 + 4 = 0 ✓; Σx₂û = 3 − 1 − 2 + 0 = 0 ✓.`,
              R`(B) Σû = 0 ✓; Σx₁û = 1 − 2 + 3 − 4 = −2 ✗.`
            ],
            answer: 'Only (A).',
            logic: R`<p>The first-order conditions are sample versions of \(E(u)=0\) and \(E(x_ju)=0\). Residuals that are correlated with a regressor cannot be OLS residuals.</p>` },
          { lvl: 3, title: 'Why add a control? (exam style)',
            q: R`A researcher estimates \(\widehat{wage}=\tilde\beta_0+\tilde\beta_1educ\). (a) Why is \(E(u\mid educ)=0\) doubtful? (b) How does adding experience help, using the causal-diagram idea? (c) Does adding experience guarantee a causal estimate?`,
            ask: 'The logic of controlling for variables.',
            given: ['Simple wage regression; experience available.'],
            find: 'Three short arguments.',
            method: 'Identify omitted factors, their link with educ, and the back-door path.',
            why: 'This is the motivation of the whole chapter.',
            spot: '“Why use multiple regression?”, “what does controlling for X do?”.',
            steps: [
              R`(a) u contains experience, ability, family background… People with more schooling start work later (less experience) and may have higher ability, so the average of u differs by education.`,
              R`(b) Experience affects both education and wages (D ← X → Y). Including it holds experience fixed, closing that path; β₁ then compares workers with equal experience.`,
              R`(c) No. Other omitted factors correlated with education (ability) remain in u. We only need \(E(u\mid educ,exper)=0\), which is weaker but not guaranteed.`
            ],
            answer: 'Controls remove specific omitted factors from u; causality still needs E(u | all x) = 0.',
            logic: R`<p>Each control you add makes the zero conditional mean assumption more plausible, but you must argue that no important correlated factor remains. Topic 6.4 makes the remaining bias precise.</p>` }
        ],
        mistakes: [['Thinking more controls always give a causal effect.', 'Controls feel like a fix-all.', 'Only omitted factors that you actually include are removed from u.'], ['Saying OLS minimises the sum of residuals.', 'Sloppy wording.', 'It minimises the sum of squared residuals.']],
        confuse: [['Simple regression', 'Multiple regression', 'One regressor vs several; coefficients have different meanings (total vs partial association).']],
        tips: ['Key concept #4 and #7: explain why adding regressors makes E(u | x) = 0 more plausible.', 'Count equations: k + 1 first-order conditions for k + 1 unknowns.'],
        practice: [
          { lvl: 1, type: 'num', q: R`\(\hat y=2+0.5x_1-1.5x_2\). Predict y for x₁ = 10, x₂ = 2.`, answer: 4, hint: '2 + 5 − 3.', sol: '4.' },
          { lvl: 1, type: 'num', q: 'A regression has an intercept and 5 regressors. How many first-order conditions?', answer: 6, hint: 'k + 1.', sol: '6.' },
          { lvl: 1, type: 'tf', q: 'OLS residuals are uncorrelated with every included regressor.', answer: true, why: 'First-order conditions Σxⱼû = 0 (with Σû = 0).', sol: 'True.' },
          { lvl: 2, type: 'mcq', q: R`Why is \(E(u\mid educ,exper)=0\) more plausible than \(E(u\mid educ)=0\)?`, options: ['Because R² rises', 'Because experience, which is related to education, is moved out of u', 'Because n rises', 'Because errors become normal'], answer: 1, why: ['R² is not the reason.', 'Correct.', 'n does not change.', 'Unrelated.'], sol: 'The omitted factor is now controlled for.' },
          { lvl: 2, type: 'tf', q: R`Residuals (2, −1, −1) with \(x_1=1,2,3\) could be OLS residuals from a regression with intercept and x₁.`, answer: false, why: 'Σx₁û = 2 − 2 − 3 = −3 ≠ 0.', sol: 'False.' },
          { lvl: 2, type: 'num', q: R`\(\hat y=10+2x_1+3x_2\). Change in ŷ if x₁ rises by 1 and x₂ by 2?`, answer: 8, hint: '2 + 6.', sol: '8.' },
          { lvl: 3, type: 'mcq', q: 'In the causal diagram D ← X → Y with D → Y, what does a regression of Y on D alone estimate?', options: ['The effect of D only', 'The effect of D mixed with the back-door association via X', 'The effect of X', 'Nothing'], answer: 1, why: ['Not if X affects both.', 'Correct.', 'No.', 'It estimates something, just not the causal effect.'], sol: 'Controlling for X is needed to block the back-door path.' },
          { lvl: 3, type: 'tf', q: 'Adding experience to a wage–education regression guarantees an unbiased return to education.', answer: false, why: 'Ability may still be omitted and correlated with education.', sol: 'False.' },
          { lvl: 3, type: 'num', q: R`Residuals (1, 0, −2, 1) and \(x_1=2,4,3,c\). For which c is Σx₁û = 0?`, answer: 4, hint: '2 + 0 − 6 + c = 0.', sol: 'c = 4.' }
        ],
        take: ['Multiple regression moves omitted factors out of u, making E(u | x₁…xₖ) = 0 more plausible.', 'OLS minimises SSR; k + 1 first-order conditions: Σû = 0, Σxⱼû = 0.', 'Controls close back-door paths only for the variables actually included.']
      },
      {
        id: 'interp', title: 'Partial effects, partialling out, simple vs multiple slopes', secs: ['interp', 'partial', 'simplevs'],
        formulas: ['Partial effect', 'Partialling out', 'Simple vs multiple slope'],
        intro: R`<h4>What is it?</h4>
<p>In multiple regression, \(\hat\beta_1\) is a <b>partial effect</b>: the predicted change in y when \(x_1\) rises by one unit <b>while the other regressors stay fixed</b>.</p>
<h4>How can OLS “hold x₂ fixed” when the data were not collected that way?</h4>
<p>The <b>partialling-out</b> result explains it:</p>
<ol><li>Regress \(x_1\) on \(x_2\) and keep the residuals \(\hat r_1\): the part of \(x_1\) that \(x_2\) cannot explain.</li><li>Regress y on \(\hat r_1\). The slope is exactly \(\hat\beta_1\).</li></ol>
<p>So \(\hat\beta_1\) uses only the variation in \(x_1\) that is <b>unrelated to \(x_2\)</b>. That is what “holding \(x_2\) fixed” means statistically.</p>
<h4>Simple vs multiple</h4>
<p>The simple-regression slope \(\tilde\beta_1\) mixes the direct effect of \(x_1\) with the effect of \(x_2\) that travels along with \(x_1\): \(\tilde\beta_1=\hat\beta_1+\hat\beta_2\tilde\delta_1\), where \(\tilde\delta_1\) is the slope of \(x_2\) on \(x_1\). They agree only if \(\hat\beta_2=0\) or \(x_1,x_2\) are uncorrelated in the sample.</p>
<div class="analogy"><b>Analogy.</b> To judge whether bigger houses sell for more <em>holding location fixed</em>, you compare houses within the same neighbourhood. Partialling out does this automatically by removing from size whatever is predictable from location.</div>`,
        terms: [['Partial effect', 'Effect of one regressor holding the others fixed.'], ['Ceteris paribus', 'Other things (included regressors) equal.'], ['r̂ᵢ₁', 'Residuals from regressing x₁ on the other regressors.'], ['δ̃₁', 'Slope from regressing x₂ on x₁.'], ['Controlling for', 'Including a variable so that others are interpreted holding it fixed.']],
        examples: [
          { lvl: 1, title: 'Interpreting partial effects',
            q: R`\(\widehat{colGPA}=1.29+0.453\,hsGPA+0.0094\,ACT\) (college GPA on high-school GPA and test score; illustrative numbers). (a) Interpret 0.453. (b) Predicted difference for two students with the same hsGPA whose ACT differs by 10.`,
            ask: 'Partial-effect interpretation.',
            given: ['Two-regressor fitted equation.'],
            find: 'An interpretation and a difference.',
            method: R`\(\Delta\hat y=\hat\beta_j\Delta x_j\) with other x fixed.`,
            why: 'Each coefficient is a ceteris paribus effect.',
            spot: '“Interpret β̂₁ holding … fixed”.',
            steps: [R`(a) Holding ACT fixed, one more point of hsGPA predicts 0.453 higher colGPA.`, R`(b) \(0.0094\times10=0.094\) GPA points.`],
            answer: '(a) +0.453 per hsGPA point, ACT fixed. (b) 0.094.',
            logic: R`<p>Always name what is held fixed. The phrase from Assignment Q1: “predicted difference in y between two observations with a one-unit difference in x₁, holding x₂ constant”.</p>` },
          { lvl: 2, title: 'Partialling out by hand',
            q: R`Data: \(x_1=1,2,4,5\); \(x_2=1,1,2,2\); \(y=2,4,5,8\). Compute \(\hat\beta_1\) of the multiple regression by partialling out \(x_2\).`,
            ask: 'β̂₁ via the two-step method.',
            given: ['Four observations.'],
            find: R`\(\hat\beta_1\).`,
            method: R`Regress x₁ on x₂, keep \(\hat r_1\); then \(\hat\beta_1=\sum\hat r_1y/\sum\hat r_1^2\).`,
            why: 'Partialling out is exactly how OLS isolates x₁’s own variation.',
            spot: '“Explain/compute partialling out” (Assignment Q1-1).',
            steps: [
              R`x₁ on x₂: \(\bar x_2=1.5\), \(\bar x_1=3\). Deviations of x₂: −0.5, −0.5, 0.5, 0.5; of x₁: −2, −1, 1, 2. Slope = (1 + 0.5 + 0.5 + 1)/1 = 3; intercept = 3 − 3(1.5) = −1.5.`,
              R`Fitted x₁: 1.5, 1.5, 4.5, 4.5 ⇒ \(\hat r_1\) = −0.5, 0.5, −0.5, 0.5.`,
              R`\(\sum\hat r_1y=-1+2-2.5+4=2.5\); \(\sum\hat r_1^2=1\).`,
              R`\(\hat\beta_1=2.5\). (The full regression is \(\hat y=3.25+2.5x_1-4x_2\).)`
            ],
            answer: R`\(\hat\beta_1=2.5\).`,
            logic: R`<p>Here x₂ splits the data into two groups; \(\hat r_1\) is x₁ measured relative to its own group’s mean. So β̂₁ compares observations <em>within</em> each x₂ group, which is precisely “holding x₂ fixed”.</p>` },
          { lvl: 3, title: 'Simple vs multiple slope (exam style)',
            q: R`Same data. (a) Compute the simple-regression slope \(\tilde\beta_1\) of y on x₁. (b) Compute \(\tilde\delta_1\) (x₂ on x₁) and verify \(\tilde\beta_1=\hat\beta_1+\hat\beta_2\tilde\delta_1\) with \(\hat\beta_2=-4\). (c) Explain why the simple slope is smaller.`,
            ask: 'Link the two regressions.',
            given: [R`\(\hat\beta_1=2.5\), \(\hat\beta_2=-4\).`],
            find: R`\(\tilde\beta_1\), \(\tilde\delta_1\), an explanation.`,
            method: 'Simple OLS formula twice, then the identity.',
            why: 'The identity decomposes the simple slope.',
            spot: '“Compare the simple and multiple regression estimates”.',
            steps: [
              R`(a) \(\bar y=4.75\); deviations of y: −2.75, −0.75, 0.25, 3.25; products with x₁ deviations (−2, −1, 1, 2): 5.5 + 0.75 + 0.25 + 6.5 = 13; \(SST_1=10\) ⇒ \(\tilde\beta_1=1.3\).`,
              R`(b) \(\tilde\delta_1=\sum(x_1-\bar x_1)(x_2-\bar x_2)/SST_1=(1+0.5+0.5+1)/10=0.3\).`,
              R`\(2.5+(-4)(0.3)=2.5-1.2=1.3\) ✓.`,
              R`(c) Higher x₁ goes with higher x₂ (δ̃₁ &gt; 0), and x₂ lowers y (β̂₂ &lt; 0). The simple regression credits x₁ with part of x₂’s negative effect.`
            ],
            answer: R`\(\tilde\beta_1=1.3\), \(\tilde\delta_1=0.3\); 1.3 = 2.5 − 1.2.`,
            logic: R`<p>This identity is the sample version of omitted variable bias (Topic 6.4): the sign of \(\hat\beta_2\tilde\delta_1\) tells you whether leaving out x₂ pushes the slope up or down.</p>` }
        ],
        mistakes: [['Saying “holding everything else constant”.', 'Over-generalising.', 'Only the included regressors are held fixed.'], ['Partialling out the wrong way round (x₂ on x₁).', 'Order confusion.', 'Regress x₁ (the variable of interest) on the others.'], ['Expecting simple and multiple slopes to agree.', 'Same variable, same data.', 'They agree only if β̂₂ = 0 or δ̃₁ = 0.']],
        confuse: [['β̃₁ (simple)', 'β̂₁ (multiple)', 'Total association vs partial effect holding x₂ fixed.'], ['δ̃₁ (x₂ on x₁)', 'Slope of x₁ on x₂', 'The identity uses x₂ regressed on x₁.']],
        tips: ['Assignment Q1 asks exactly about partialling out and the partial-effect interpretation.', 'Identity check: β̃₁ = β̂₁ + β̂₂δ̃₁ catches arithmetic errors.'],
        practice: [
          { lvl: 1, type: 'num', q: R`\(\hat y=5+0.8x_1+2x_2\). Δŷ when x₁ rises by 5, x₂ fixed?`, answer: 4, hint: '0.8 × 5.', sol: '4.' },
          { lvl: 1, type: 'tf', q: 'In multiple regression, β̂₁ holds fixed all factors that affect y, observed or not.', answer: false, why: 'Only the included regressors are held fixed.', sol: 'False.' },
          { lvl: 1, type: 'mcq', q: 'In partialling out, r̂ᵢ₁ are the residuals from regressing…', options: ['y on x₁', 'x₁ on x₂', 'x₂ on x₁', 'y on x₂'], answer: 1, why: ['No.', 'Correct.', 'That gives δ̃₁, used in the simple-vs-multiple identity.', 'No.'], sol: 'x₁ on the other regressors.' },
          { lvl: 2, type: 'num', q: R`\(\hat\beta_1=0.5\), \(\hat\beta_2=2\), \(\tilde\delta_1=0.3\). Find \(\tilde\beta_1\).`, answer: 1.1, hint: '0.5 + 2(0.3).', sol: '1.1.' },
          { lvl: 2, type: 'num', q: R`\(\sum\hat r_{i1}y_i=6\), \(\sum\hat r_{i1}^2=4\). β̂₁?`, answer: 1.5, hint: 'Ratio.', sol: '1.5.' },
          { lvl: 2, type: 'mcq', q: 'The simple and multiple slopes on x₁ are equal when…', options: ['R² is high', 'x₁ and x₂ are uncorrelated in the sample', 'n is large', 'x₂ has a big effect'], answer: 1, why: ['Irrelevant.', 'Correct (δ̃₁ = 0); or β̂₂ = 0.', 'Not sufficient.', 'That makes them differ more if correlated.'], sol: 'β̂₂δ̃₁ = 0.' },
          { lvl: 3, type: 'num', q: R`\(\tilde\beta_1=1.8\), \(\hat\beta_2=-0.5\), \(\tilde\delta_1=0.6\). Find \(\hat\beta_1\).`, answer: 2.1, hint: R`\(\hat\beta_1=\tilde\beta_1-\hat\beta_2\tilde\delta_1\).`, sol: '1.8 + 0.3 = 2.1.' },
          { lvl: 3, type: 'num', q: 'Partialling-out data: x₁ = 2, 4, 3, 5 and x₂ = 0, 0, 1, 1; y = 1, 5, 2, 6. Compute β̂₁ (within-group slope).', answer: 2, hint: 'Residuals of x₁ on x₂: −1, 1, −1, 1.', sol: 'Σr̂y = −1 + 5 − 2 + 6 = 8; Σr̂² = 4 ⇒ 2.' },
          { lvl: 3, type: 'tf', q: 'Partialling out shows that β̂₁ uses only the variation in x₁ that is uncorrelated with the other regressors.', answer: true, why: 'r̂₁ is uncorrelated with x₂ by construction.', sol: 'True.' }
        ],
        take: ['β̂ⱼ = partial effect: change in ŷ per unit of xⱼ, other included regressors fixed.', R`Partialling out: \(\hat\beta_1=\sum\hat r_{i1}y_i/\sum\hat r_{i1}^2\).`, R`\(\tilde\beta_1=\hat\beta_1+\hat\beta_2\tilde\delta_1\): equal only if β̂₂ = 0 or δ̃₁ = 0.`]
      },
      {
        id: 'fit', title: 'Goodness of fit: R² and adjusted R²', secs: ['fit'],
        formulas: ['Adjusted R²'],
        intro: R`<h4>What is the problem with R²?</h4>
<p>Adding any regressor, even a useless one (say, the last digit of each person’s phone number), can only lower SSR, so <b>R² never falls</b> when variables are added. Judged by R², bigger models always look better: <b>overfitting</b>.</p>
<h4>The fix: adjusted R²</h4>
<p>\(\bar R^2=1-\dfrac{SSR/(n-k-1)}{SST/(n-1)}\) uses <b>variances</b> (sums divided by degrees of freedom) instead of raw sums. Adding a regressor lowers SSR (raises R̄²) but also uses up a degree of freedom (lowers R̄²). The new variable must “earn its keep”.</p>
<h4>A warning from the lecture</h4>
<p>Do not choose variables by R² or R̄². Whether to include a variable depends on whether it helps estimate the <b>causal effect of interest</b> (e.g. removing omitted variable bias).</p>
<div class="analogy"><b>Analogy.</b> R² is like judging a student by the total number of answers written: more is always “better”. Adjusted R² deducts a point for every extra answer, so only useful answers raise the score.</div>`,
        terms: [['Overfitting', 'Adding variables that fit noise in this sample rather than real relationships.'], ['Adjusted R² (R̄²)', 'R² corrected for degrees of freedom; can fall when a weak regressor is added; can be negative.'], ['Degrees of freedom', 'n − k − 1.']],
        examples: [
          { lvl: 1, title: 'Compute adjusted R²',
            q: R`n = 50, k = 2, R² = 0.40. Find \(\bar R^2\).`,
            ask: 'Adjusted R².',
            given: ['n, k, R².'],
            find: R`\(\bar R^2\).`,
            method: R`\(\bar R^2=1-(1-R^2)\frac{n-1}{n-k-1}\).`,
            why: 'Equivalent form using R².',
            spot: 'n, k and R² given.',
            steps: [R`\((n-1)/(n-k-1)=49/47=1.0426\).`, R`\((1-0.40)\times1.0426=0.6255\).`, R`\(\bar R^2=1-0.6255=0.3745\).`],
            answer: '0.374.',
            logic: R`<p>Always slightly below R²; the gap is small when n is large relative to k.</p>` },
          { lvl: 2, title: 'Choose between two models',
            q: R`n = 40. Model A: k = 3, R² = 0.420. Model B: k = 6, R² = 0.435. Compare adjusted R².`,
            ask: 'Which model fits better after the penalty.',
            given: ['Two models with different k.'],
            find: 'R̄² for both.',
            method: 'Adjusted R² formula.',
            why: 'Raw R² always favours the bigger model.',
            spot: '“Which model is preferred by adjusted R²?”',
            steps: [R`A: \(1-0.58\times39/36=1-0.6283=0.372\).`, R`B: \(1-0.565\times39/33=1-0.6677=0.332\).`, R`A has the higher R̄².`],
            answer: 'Model A (0.372 vs 0.332).',
            logic: R`<p>Three extra regressors raised R² by only 0.015, not enough to compensate for 3 lost degrees of freedom.</p>` },
          { lvl: 3, title: 'Negative adjusted R² and its meaning (exam style)',
            q: R`n = 20, k = 5, R² = 0.15. (a) Compute R̄². (b) What does a negative value mean? (c) A colleague drops a variable that controls for an important confounder because R̄² rises slightly. Comment.`,
            ask: 'Edge case and correct use.',
            given: ['n, k, R².'],
            find: 'R̄² and two comments.',
            method: 'Formula; lecture warning.',
            why: 'Tests understanding, not just arithmetic.',
            spot: '“Can adjusted R² be negative?”, “should we choose variables by R²?”',
            steps: [
              R`(a) \(1-0.85\times19/14=1-1.1536=-0.154\).`,
              R`(b) After the df correction, the model explains less than nothing: the regressors are no better than fitting a constant.`,
              R`(c) Wrong criterion: dropping a confounder may introduce omitted variable bias in the coefficient of interest. Include variables based on the causal question, not on R̄².`
            ],
            answer: R`(a) −0.154. (b) Very weak fit given the number of regressors. (c) Keep the confounder.`,
            logic: R`<p>R² and R̄² measure fit; bias depends on E(u | x). The two can point in different directions.</p>` }
        ],
        mistakes: [['Believing R² can fall when a variable is added.', 'Thinking bad variables hurt the fit.', 'R² never decreases; R̄² can.'], ['Choosing variables to maximise R̄².', 'It looks objective.', 'Base inclusion on the causal question.']],
        confuse: [['R²', 'R̄²', 'No penalty vs df penalty; R̄² < R² and can be negative.']],
        tips: ['Use the form R̄² = 1 − (1 − R²)(n − 1)/(n − k − 1).', 'k excludes the intercept.'],
        practice: [
          { lvl: 1, type: 'num', q: 'n = 101, k = 4, R² = 0.30. R̄²? (4 decimals)', answer: 0.2708, tol: 0.001, hint: '1 − 0.7 × 100/96.', sol: '1 − 0.7292 = 0.2708.' },
          { lvl: 1, type: 'tf', q: 'Adding a regressor can never lower R².', answer: true, why: 'SSR cannot increase.', sol: 'True.' },
          { lvl: 1, type: 'tf', q: 'Adjusted R² is always larger than R².', answer: false, why: 'It is smaller (for k ≥ 1).', sol: 'False.' },
          { lvl: 2, type: 'num', q: 'n = 30, k = 4, SSR = 60, SST = 100. R̄²?', answer: 0.304, tol: 0.002, hint: '1 − (60/25)/(100/29).', sol: '1 − 2.4/3.448 = 0.304.' },
          { lvl: 2, type: 'mcq', q: 'A regressor is added; R² rises from 0.500 to 0.501 (n = 50, k from 3 to 4). R̄²…', options: ['rises', 'falls', 'unchanged', 'becomes negative'], answer: 1, why: ['The tiny gain does not cover the lost df.', 'Correct: 0.467 → 0.457.', 'No.', 'No.'], sol: 'R̄² = 1 − 0.5(49/46) = 0.467 vs 1 − 0.499(49/45) = 0.457.' },
          { lvl: 2, type: 'num', q: 'R̄² = 0.5, n = 21, k = 5. Find R².', answer: 0.625, tol: 0.002, hint: '1 − R² = 0.5 × 15/20.', sol: '1 − 0.375 = 0.625.' },
          { lvl: 3, type: 'num', q: 'n = 12, k = 4, R² = 0.25. R̄²? (3 decimals)', answer: -0.179, tol: 0.003, hint: '1 − 0.75 × 11/7.', sol: '1 − 1.179 = −0.179.' },
          { lvl: 3, type: 'mcq', q: 'Best reason to include a control variable:', options: ['It raises R²', 'It raises R̄²', 'It is a confounder: it affects y and is correlated with the regressor of interest', 'It has many observations'], answer: 2, why: ['Not a reason.', 'Not the main reason.', 'Correct: it reduces omitted variable bias.', 'Irrelevant.'], sol: 'Causal reasoning, not fit.' },
          { lvl: 3, type: 'tf', q: 'If R² = 1, then R̄² = 1 too.', answer: true, why: '1 − 0 × factor = 1.', sol: 'True.' }
        ],
        take: ['R² never falls when regressors are added ⇒ overfitting risk.', R`\(\bar R^2=1-(1-R^2)\frac{n-1}{n-k-1}\): penalises extra regressors, can be negative.`, 'Choose variables by the causal question, not by R² or R̄².']
      },
      {
        id: 'ovb', title: 'Unbiasedness and omitted variable bias', secs: ['unbiased', 'ovb', 'ovbex'],
        formulas: ['Omitted variable bias'],
        intro: R`<h4>What is it?</h4>
<p>Under A1–A4 (with A4 now meaning <b>no perfect collinearity</b>), OLS is unbiased. If we <b>leave out</b> a variable that (1) affects y and (2) is correlated with an included regressor, the coefficient on that regressor is biased. This is <b>omitted variable bias (OVB)</b>.</p>
<h4>Why does it happen?</h4>
<p>The omitted variable moves into the error. Because it is correlated with \(x_1\), the error becomes correlated with \(x_1\): \(x_1\) is <b>endogenous</b>, and A3 fails. OLS then credits \(x_1\) with part of the omitted variable’s effect.</p>
<h4>How big and in which direction?</h4>
<p>\(E(\tilde\beta_1)=\beta_1+\beta_2\tilde\delta_1\). Bias = (effect of omitted variable on y) × (how it moves with \(x_1\)). Its sign:</p>
<table class="tbl center"><thead><tr><th></th><th>Corr(x₁, x₂) &gt; 0</th><th>Corr(x₁, x₂) &lt; 0</th></tr></thead><tbody><tr><th>β₂ &gt; 0</th><td>+ (overstated)</td><td>− (understated)</td></tr><tr><th>β₂ &lt; 0</th><td>−</td><td>+</td></tr></tbody></table>
<p><b>Too many vs too few variables:</b> including an irrelevant variable (β = 0) causes <em>no bias</em> (it may cost precision); omitting a relevant correlated variable causes <em>bias</em>.</p>
<div class="analogy"><b>Analogy.</b> You credit a new fertiliser for a great harvest, but that year also had perfect rain. If rain (omitted) helps crops (β₂ &gt; 0) and happened together with the fertiliser (positive correlation), you overstate the fertiliser’s effect.</div>`,
        terms: [['Omitted variable bias', 'E(β̃₁) − β₁ = β₂δ̃₁.'], ['Endogenous regressor', 'Correlated with the error: E(xⱼu) ≠ 0.'], ['Exogenous regressor', 'E(u | x) = 0 holds.'], ['Perfect collinearity', 'An exact linear relation among regressors (violates A4).'], ['Irrelevant variable', 'A regressor whose true coefficient is 0.']],
        examples: [
          { lvl: 1, title: 'Sign of the bias',
            q: R`True: \(y=\beta_0+\beta_1x_1+\beta_2x_2+u\) with β₂ &lt; 0 and Corr(x₁, x₂) &gt; 0. We omit x₂. Sign of the bias of \(\tilde\beta_1\)?`,
            ask: 'Direction of OVB.',
            given: ['Signs of β₂ and of the correlation.'],
            find: 'Bias sign.',
            method: 'Bias = β₂δ̃₁; δ̃₁ has the sign of the correlation.',
            why: 'Sign rule.',
            spot: '“Is the estimate too large or too small?”',
            steps: [R`β₂ &lt; 0, δ̃₁ &gt; 0 ⇒ product &lt; 0.`],
            answer: 'Negative bias: \(\tilde\beta_1\) underestimates β₁ on average.',
            logic: R`<p>Two signs, multiply them. Same signs ⇒ upward bias; opposite ⇒ downward.</p>` },
          { lvl: 2, title: 'Size of the bias',
            q: R`True: \(y=1+2x_1+3x_2+u\). In the population, regressing x₂ on x₁ gives slope 0.5. What does the short regression of y on x₁ estimate on average?`,
            ask: 'Expected value of the misspecified slope.',
            given: ['β₁ = 2, β₂ = 3, δ̃₁ = 0.5.'],
            find: R`\(E(\tilde\beta_1)\).`,
            method: 'OVB formula.',
            why: 'x₂ is omitted, relevant and correlated with x₁.',
            spot: 'Numbers for β₂ and δ̃₁.',
            steps: [R`Bias = 3 × 0.5 = 1.5.`, R`\(E(\tilde\beta_1)=2+1.5=3.5\).`],
            answer: '3.5 (75% too large).',
            logic: R`<p>Every unit of x₁ comes with 0.5 extra units of x₂ on average, each worth 3 in y; the short regression assigns that 1.5 to x₁.</p>` },
          { lvl: 3, title: 'Ability bias and spreading bias (exam style)',
            q: R`(a) Lecture slide 32: without ability data, \(\widehat{\ln wage}=0.584+0.083\,edu\). Is 0.083 too large or too small? (b) Suppose (hypothetically) ability raises ln(wage) by 0.05 per unit and δ̃₁ = 0.4. Estimate the true return. (c) Slide 33: true model with x₁, x₂, x₃; x₃ omitted; x₃ correlated with x₁ only. Which estimates are biased?`,
            ask: 'Apply OVB to the lecture example and to a three-variable case.',
            given: ['Estimated return 0.083.', 'Hypothetical β₂ = 0.05, δ̃₁ = 0.4.'],
            find: 'Direction, a corrected value, and which coefficients are biased.',
            method: 'OVB formula and its logic with several regressors.',
            why: 'These are the lecture’s OVB examples.',
            spot: '“Too large or too small?”, “which coefficients are biased?”',
            steps: [
              R`(a) Ability raises wages (β₂ &gt; 0) and is positively related to education (δ̃₁ &gt; 0) ⇒ positive bias ⇒ 0.083 is too large.`,
              R`(b) Bias ≈ 0.05 × 0.4 = 0.02 ⇒ true return ≈ 0.083 − 0.02 = 0.063 (6.3% per year).`,
              R`(c) β̂₁ is biased (x₁ correlated with the omitted x₃). β̂₂ is generally biased too, unless x₁ and x₂ are uncorrelated: the bias in β̂₁ “spreads” to β̂₂ through their correlation.`
            ],
            answer: '(a) Too large. (b) ≈ 0.063. (c) Both β̂₁ and β̂₂ generally biased.',
            logic: R`<p>With several regressors, correlation among included regressors transmits bias. An uncorrelated omitted variable is harmless only if it is uncorrelated with <em>all</em> included regressors (or the transmission is cut).</p>` }
        ],
        mistakes: [['Thinking an irrelevant variable causes bias.', 'Extra variables feel harmful.', 'No bias; possibly larger variance.'], ['Thinking any omitted variable causes bias.', 'Overgeneralising.', 'Only if it affects y and is correlated with an included x.'], ['Getting the sign wrong.', 'Using only one of the two signs.', 'Bias sign = sign(β₂) × sign(Corr).'], ['Confusing multicollinearity with bias.', 'Both relate to correlated regressors.', 'Multicollinearity inflates variance; OVB biases.']],
        confuse: [['Omitting a relevant variable', 'Including an irrelevant variable', 'Bias vs (possibly) higher variance.'], ['Endogenous', 'Exogenous', 'Correlated with u vs E(u | x) = 0.'], ['OVB', 'Multicollinearity', 'Bias vs imprecision.']],
        tips: ['Key concepts #10–11: OVB formula, sign table, endogeneity definition.', 'Exam answer pattern: name omitted variable → sign of its effect on y → sign of its correlation with x → multiply.'],
        practice: [
          { lvl: 1, type: 'mcq', q: 'β₂ > 0 and Corr(x₁, x₂) < 0. Omitting x₂ gives bias…', options: ['positive', 'negative', 'zero', 'undetermined'], answer: 1, why: ['Signs differ.', 'Correct.', 'Both factors non-zero.', 'The table determines it.'], sol: '+ × − = −.' },
          { lvl: 1, type: 'tf', q: 'Including an irrelevant variable makes OLS biased.', answer: false, why: 'Its true coefficient is 0, so A1–A4 still hold.', sol: 'False.' },
          { lvl: 1, type: 'num', q: 'β₁ = 1, β₂ = −2, δ̃₁ = 0.25. E(β̃₁)?', answer: 0.5, hint: '1 + (−2)(0.25).', sol: '0.5.' },
          { lvl: 2, type: 'num', q: 'Short regression gives 0.9 on average; β₂ = 0.6, δ̃₁ = 0.5. True β₁?', answer: 0.6, hint: 'β₁ = E(β̃₁) − β₂δ̃₁.', sol: '0.9 − 0.3 = 0.6.' },
          { lvl: 2, type: 'mcq', q: 'Which omitted variable causes NO bias in the coefficient on x₁?', options: ['Affects y, correlated with x₁', 'Affects y, uncorrelated with x₁', 'Does not affect y but correlated with x₁', 'Both B and C'], answer: 3, why: ['Biased.', 'No bias (δ̃₁ = 0).', 'No bias (β₂ = 0).', 'Correct.'], sol: 'Bias needs β₂ ≠ 0 and δ̃₁ ≠ 0.' },
          { lvl: 2, type: 'tf', q: 'If x₁ is correlated with the error term, x₁ is endogenous and OLS is biased.', answer: true, why: 'Definition of endogeneity; A3 fails.', sol: 'True.' },
          { lvl: 3, type: 'mcq', q: 'Crime rate regressed on police per capita, omitting city poverty (raises crime; cities with more poverty hire more police). The police coefficient is…', options: ['biased upward (less negative / more positive)', 'biased downward', 'unbiased', 'zero'], answer: 0, why: ['Correct: β₂ > 0, Corr > 0 ⇒ positive bias.', 'Signs give positive bias.', 'Poverty is omitted.', 'No.'], sol: 'Positive bias can even make police look crime-increasing.' },
          { lvl: 3, type: 'num', q: R`True \(y=2x_1+4x_2+u\). Sample: δ̃₁ = −0.25. Expected short-regression slope?`, answer: 1, hint: '2 + 4(−0.25).', sol: '1.' },
          { lvl: 3, type: 'tf', q: 'If an omitted variable is correlated with x₁ but not with x₂, the coefficient on x₂ is always unbiased.', answer: false, why: 'If x₁ and x₂ are correlated, the bias spreads to β̂₂ (slide 33).', sol: 'False.' }
        ],
        take: ['A1–A4 (A4: no perfect collinearity) ⇒ OLS unbiased.', R`OVB: \(E(\tilde\beta_1)=\beta_1+\beta_2\tilde\delta_1\); needs β₂ ≠ 0 and correlation.`, 'Sign table: same signs ⇒ upward; opposite ⇒ downward.', 'Irrelevant variables: no bias. Omitted relevant correlated variables: bias (endogeneity).']
      },
      {
        id: 'variance', title: 'Variance of OLS, multicollinearity and the bias–variance trade-off', secs: ['variance', 'misspec'],
        formulas: ['Variance of a slope'],
        intro: R`<h4>What is it?</h4>
<p>Under A1–A5, \(Var(\hat\beta_j)=\dfrac{\sigma^2}{SST_j(1-R_j^2)}\). Three ingredients decide precision:</p>
<ul><li><b>σ²</b>: more noise in y ⇒ less precision.</li><li><b>SSTⱼ</b>: more variation in xⱼ (and bigger n) ⇒ more precision.</li><li><b>Rⱼ²</b>: the R² from regressing xⱼ on the other regressors. If xⱼ is well predicted by the others, little of its variation is “its own”, so its effect is hard to pin down. This is <b>multicollinearity</b>.</li></ul>
<h4>Why it matters</h4>
<p>Multicollinearity does <b>not</b> bias OLS. It inflates variances and standard errors, so t statistics shrink. Perfect collinearity (Rⱼ² = 1) makes OLS impossible (A4 fails).</p>
<h4>Bias–variance trade-off</h4>
<p>Dropping x₂ gives \(Var(\tilde\beta_1)=\sigma^2/SST_1\), smaller than with x₂ if they are correlated, but \(\tilde\beta_1\) is biased if β₂ ≠ 0. Including an irrelevant correlated variable costs precision; omitting a relevant one costs bias.</p>
<div class="analogy"><b>Analogy.</b> Two singers always sing together. You hear the duet clearly, but you cannot tell how loud each one is alone. High correlation between regressors makes separate effects hard to identify.</div>`,
        terms: [['Rⱼ²', 'R² of xⱼ regressed on all other regressors.'], ['Multicollinearity', 'High (not perfect) correlation among regressors; inflates variances.'], ['VIF', '1/(1 − Rⱼ²): factor by which collinearity inflates Var(β̂ⱼ).'], ['A5 homoskedasticity', 'Var(u | x) = σ².']],
        examples: [
          { lvl: 1, title: 'Variance inflation factor',
            q: R`\(R_j^2=0.75\). By how much does collinearity inflate the variance and the standard error of β̂ⱼ?`,
            ask: 'Inflation factors.',
            given: ['Rⱼ² = 0.75.'],
            find: 'VIF and the se factor.',
            method: 'VIF = 1/(1 − Rⱼ²); se factor = √VIF.',
            why: 'Var ∝ 1/(1 − Rⱼ²).',
            spot: '“How much does multicollinearity increase the variance?”',
            steps: [R`VIF = 1/0.25 = 4.`, R`se factor = √4 = 2.`],
            answer: 'Variance × 4, se × 2.',
            logic: R`<p>Rⱼ² = 0.9 gives VIF 10; 0.99 gives 100. Effects explode as Rⱼ² → 1.</p>` },
          { lvl: 2, title: 'Compute Var(β̂ⱼ)',
            q: R`σ² = 9, \(SST_j=200\), \(R_j^2=0.55\). Find \(Var(\hat\beta_j)\) and \(sd(\hat\beta_j)\).`,
            ask: 'Variance of a slope in multiple regression.',
            given: ['σ², SSTⱼ, Rⱼ².'],
            find: 'Var and sd.',
            method: 'Formula.',
            why: 'A1–A5.',
            spot: 'All three ingredients given.',
            steps: [R`\(SST_j(1-R_j^2)=200\times0.45=90\).`, R`\(Var=9/90=0.1\); \(sd=0.316\).`],
            answer: 'Var = 0.1, sd ≈ 0.316.',
            logic: R`<p>Without collinearity (Rⱼ² = 0) it would be 9/200 = 0.045: collinearity more than doubles the variance.</p>` },
          { lvl: 3, title: 'Include x₂ or not? (exam style)',
            q: R`σ² = 4, SST₁ = 50, \(R_1^2=0.6\) (x₁ on x₂). (a) Var of β̂₁ with x₂ included and Var of β̃₁ without x₂. (b) Which to prefer if β₂ = 0? If β₂ ≠ 0? (c) Slide 39: x₂, x₃ highly correlated with each other, not with x₁. Effect on Var(β̂₁)?`,
            ask: 'Trade-off between bias and variance.',
            given: ['σ², SST₁, R₁².'],
            find: 'Two variances, a choice, and the slide-39 answer.',
            method: R`\(Var(\hat\beta_1)=\sigma^2/[SST_1(1-R_1^2)]\), \(Var(\tilde\beta_1)=\sigma^2/SST_1\).`,
            why: 'Lecture’s misspecification analysis.',
            spot: '“Should we include x₂?”, “effect of collinearity among other regressors”.',
            steps: [
              R`(a) With x₂: \(4/(50\times0.4)=0.2\). Without: \(4/50=0.08\).`,
              R`(b) β₂ = 0: the short model is unbiased and more precise ⇒ prefer it. β₂ ≠ 0: the short model is biased (β₂δ̃₁ ≠ 0 since x₁, x₂ correlated) ⇒ include x₂ to avoid bias; the lecture prioritises unbiasedness.`,
              R`(c) Unaffected: R₁² does not depend on how x₂ and x₃ relate to each other. If we only care about β₁, their collinearity does not matter.`
            ],
            answer: '(a) 0.2 vs 0.08. (b) β₂ = 0: drop x₂; β₂ ≠ 0: keep it. (c) Var(β̂₁) unchanged.',
            logic: R`<p>Precision is good, but not at the price of a systematically wrong answer. And multicollinearity matters only for the coefficients of the collinear variables.</p>` }
        ],
        mistakes: [['Saying multicollinearity causes bias.', 'It “messes up” estimates.', 'It inflates variance; OLS stays unbiased.'], ['Dropping a relevant variable to cure multicollinearity.', 'Lower variance looks attractive.', 'This can introduce OVB.'], ['Using the R² of the main regression as Rⱼ².', 'Name confusion.', 'Rⱼ² comes from regressing xⱼ on the other x’s.']],
        confuse: [['R² (y on all x)', 'Rⱼ² (xⱼ on other x)', 'Fit of the model vs collinearity of xⱼ.'], ['Multicollinearity', 'Perfect collinearity', 'High correlation (allowed) vs exact relation (violates A4).']],
        tips: ['Key concept #14 (multicollinearity): no bias, larger variance, VIF > 10 often flags concern (some use 5).', 'Var formula: name all three channels in explanations.'],
        practice: [
          { lvl: 1, type: 'num', q: 'Rⱼ² = 0.9. VIF?', answer: 10, hint: '1/(1 − 0.9).', sol: '10.' },
          { lvl: 1, type: 'tf', q: 'Multicollinearity makes OLS biased.', answer: false, why: 'Only variances increase.', sol: 'False.' },
          { lvl: 1, type: 'num', q: 'σ² = 2, SSTⱼ = 40, Rⱼ² = 0.5. Var(β̂ⱼ)?', answer: 0.1, hint: '2/(40 × 0.5).', sol: '0.1.' },
          { lvl: 2, type: 'num', q: 'Rⱼ² rises from 0 to 0.96. Factor by which se(β̂ⱼ) rises?', answer: 5, hint: '√(1/0.04).', sol: '√25 = 5.' },
          { lvl: 2, type: 'mcq', q: 'Which does NOT reduce Var(β̂ⱼ)?', options: ['Larger n', 'More spread in xⱼ', 'Higher Rⱼ²', 'Smaller σ²'], answer: 2, why: ['Raises SSTⱼ.', 'Raises SSTⱼ.', 'Correct: it raises the variance.', 'Lowers variance.'], sol: 'Higher Rⱼ² inflates variance.' },
          { lvl: 2, type: 'tf', q: 'If x₂ and x₃ are highly correlated with each other but uncorrelated with x₁, Var(β̂₁) is unaffected.', answer: true, why: 'R₁² is unchanged (slide 39).', sol: 'True.' },
          { lvl: 3, type: 'num', q: 'σ² = 4, SST₁ = 25. Var(β̃₁) without x₂ minus Var(β̂₁) with x₂ when R₁² = 0.5? (Give Var(β̂₁) − Var(β̃₁).)', answer: 0.16, hint: '4/12.5 − 4/25.', sol: '0.32 − 0.16 = 0.16.' },
          { lvl: 3, type: 'mcq', q: 'x₂ is irrelevant (β₂ = 0) but correlated with x₁. Including it…', options: ['biases β̂₁', 'raises Var(β̂₁) without reducing bias', 'reduces Var(β̂₁)', 'has no effect at all'], answer: 1, why: ['No bias.', 'Correct.', 'It raises it.', 'Variance rises.'], sol: 'Cost: precision; benefit: none.' },
          { lvl: 3, type: 'tf', q: 'With perfect collinearity, OLS estimates cannot be computed.', answer: true, why: 'A4 fails; Rⱼ² = 1 ⇒ division by zero.', sol: 'True.' }
        ],
        take: [R`\(Var(\hat\beta_j)=\sigma^2/[SST_j(1-R_j^2)]\): noise, variation, collinearity.`, 'Multicollinearity inflates variances, never biases; perfect collinearity breaks OLS.', 'Bias–variance: omit relevant ⇒ bias; include irrelevant correlated ⇒ higher variance.']
      },
      {
        id: 'sigma', title: 'Estimating σ² and standard errors in multiple regression', secs: ['sigma'],
        formulas: ['Error variance estimator', 'Standard error'],
        intro: R`<h4>What is it?</h4>
<p>As in Chapter 5, σ² is unknown and must be estimated from residuals. With k slopes plus an intercept, k + 1 parameters are estimated, so the residuals have \(df=n-k-1\) degrees of freedom.</p>
<h4>How does it work?</h4>
<ol><li>\(\hat\sigma^2=SSR/(n-k-1)\): unbiased under A1–A5.</li><li>\(\hat\sigma\) (Root MSE in Stata) is the typical size of a residual.</li><li>\(se(\hat\beta_j)=\hat\sigma/\sqrt{SST_j(1-R_j^2)}\): plug σ̂ into the sd formula.</li><li>Gauss–Markov: under A1–A5, OLS is BLUE.</li></ol>
<div class="analogy"><b>Analogy.</b> Each estimated coefficient “uses up” one observation’s worth of freedom to bend the fitted plane towards the data; residuals look smaller than true errors, and dividing by n − k − 1 corrects this.</div>`,
        terms: [['df', 'n − k − 1: observations minus estimated parameters.'], ['σ̂ (Root MSE)', 'Estimated standard deviation of the error.'], ['se(β̂ⱼ)', 'Estimated SD of β̂ⱼ.'], ['BLUE', 'Best linear unbiased estimator (Gauss–Markov, A1–A5).']],
        examples: [
          { lvl: 1, title: 'Degrees of freedom and σ̂',
            q: R`n = 100, k = 4, SSR = 380. Find df, σ̂² and σ̂.`,
            ask: 'Error variance estimate.',
            given: ['n, k, SSR.'],
            find: 'df, σ̂², σ̂.',
            method: 'σ̂² = SSR/(n − k − 1).',
            why: 'k + 1 parameters estimated.',
            spot: 'SSR with n and k.',
            steps: [R`df = 100 − 4 − 1 = 95.`, R`σ̂² = 380/95 = 4.`, R`σ̂ = 2.`],
            answer: 'df = 95, σ̂² = 4, σ̂ = 2.',
            logic: R`<p>Using n − 2 here would be wrong: that is only for simple regression.</p>` },
          { lvl: 2, title: 'Standard error of one coefficient',
            q: R`σ̂ = 2, \(SST_j=400\), \(R_j^2=0.75\). Find \(se(\hat\beta_j)\).`,
            ask: 'A standard error.',
            given: ['σ̂, SSTⱼ, Rⱼ².'],
            find: 'se.',
            method: 'Formula.',
            why: 'Plug-in estimate of sd.',
            spot: 'Three ingredients given.',
            steps: [R`\(SST_j(1-R_j^2)=400\times0.25=100\).`, R`\(\sqrt{100}=10\).`, R`se = 2/10 = 0.2.`],
            answer: '0.2.',
            logic: R`<p>Without collinearity: 2/20 = 0.1. Collinearity doubled the se.</p>` },
          { lvl: 3, title: 'Reading regression output (exam style)',
            q: R`Output: n = 88, k = 3, residual SS = 8920. A coefficient β̂ = 0.50 has \(SST_j=2500\), \(R_j^2=0.20\). (a) Root MSE. (b) se(β̂). (c) t = β̂/se. (d) What would the error be if you used n − 2?`,
            ask: 'Full calculation from output.',
            given: ['n, k, SSR, β̂, SSTⱼ, Rⱼ².'],
            find: 'σ̂, se, t, and the effect of the wrong df.',
            method: 'Formulas of this topic.',
            why: 'Mirrors Stata output.',
            spot: '“Root MSE”, “Residual SS”, “df”.',
            steps: [
              R`(a) df = 84; σ̂² = 8920/84 = 106.19; σ̂ = 10.30.`,
              R`(b) \(SST_j(1-R_j^2)=2500\times0.8=2000\); √2000 = 44.72; se = 10.30/44.72 = 0.230.`,
              R`(c) t = 0.50/0.230 = 2.17.`,
              R`(d) n − 2 = 86: σ̂² = 103.72, σ̂ = 10.18: slightly too small, so se and t would be slightly off. With small n or many regressors, the error grows.`
            ],
            answer: '(a) 10.30. (b) 0.230. (c) 2.17. (d) σ̂ understated.',
            logic: R`<p>The t value previews Chapter 9: 2.17 exceeds about 1.99 (5% critical value with 84 df), so the coefficient would be significant at 5%.</p>` }
        ],
        mistakes: [['Using n − 2 with several regressors.', 'Chapter 5 habit.', 'df = n − k − 1.'], ['Counting the intercept in k.', 'k is ambiguous.', 'k = number of slopes; df subtracts k + 1.']],
        confuse: [['σ̂', 'se(β̂ⱼ)', 'Spread of residuals vs precision of one coefficient.']],
        tips: ['Stata: “Root MSE” = σ̂; “Residual SS” = SSR; df residual = n − k − 1.'],
        practice: [
          { lvl: 1, type: 'num', q: 'n = 50, k = 4. df?', answer: 45, hint: 'n − k − 1.', sol: '45.' },
          { lvl: 1, type: 'num', q: 'SSR = 180, n = 40, k = 3. σ̂²?', answer: 5, hint: '180/36.', sol: '5.' },
          { lvl: 1, type: 'tf', q: 'Under A1–A5, σ̂² = SSR/(n − k − 1) is unbiased for σ².', answer: true, why: 'Theorem in the lecture.', sol: 'True.' },
          { lvl: 2, type: 'num', q: 'σ̂ = 3, SSTⱼ = 900, Rⱼ² = 0. se?', answer: 0.1, hint: '3/30.', sol: '0.1.' },
          { lvl: 2, type: 'num', q: 'σ̂ = 3, SSTⱼ = 900, Rⱼ² = 0.64. se?', answer: 0.1667, tol: 0.002, hint: '3/√(900 × 0.36).', sol: '3/18 = 0.1667.' },
          { lvl: 2, type: 'mcq', q: 'Root MSE in Stata output equals…', options: ['SSR', 'σ̂', 'R²', 'se of the intercept'], answer: 1, why: ['No.', 'Correct.', 'No.', 'No.'], sol: '√(SSR/df).' },
          { lvl: 3, type: 'num', q: 'n = 60, k = 3, SSR = 280, SST₁ = 50, R₁² = 0.36. se(β̂₁)? (3 decimals)', answer: 0.395, tol: 0.003, hint: 'σ̂² = 5.', sol: '2.236/√32 = 0.395.' },
          { lvl: 3, type: 'num', q: 'β̂ = 1.2, se = 0.4. t?', answer: 3, hint: 'Ratio.', sol: '3.' },
          { lvl: 3, type: 'tf', q: 'Adding regressors always lowers σ̂.', answer: false, why: 'SSR falls but df falls too; σ̂² can rise.', sol: 'False.' }
        ],
        take: [R`\(\hat\sigma^2=SSR/(n-k-1)\).`, R`\(se(\hat\beta_j)=\hat\sigma/\sqrt{SST_j(1-R_j^2)}\).`, 'Under A1–A5 OLS is BLUE.']
      }
    ]
  };

  /* ================================================================ CHAPTER 7 */
  L.ch7 = {
    prereq: R`<p>You need multiple regression interpretation (Chapter 6) and the rules \(E(a+bX)\), \(Var(cX)=c^2Var(X)\) (Chapter 3). For logs you need: \(\ln(ab)=\ln a+\ln b\), \(\ln(a/b)=\ln a-\ln b\), \(e^{\ln x}=x\), and the fact that \(\ln(1+c)\approx c\) when c is small (e.g. ln 1.05 = 0.0488 ≈ 0.05).</p>
<p><b>Key idea of the chapter:</b> OLS only needs the model to be linear in the <em>parameters</em> β. The variables can be transformed (logs, squares, products), which lets straight-line tools capture curved relationships.</p>`,
    topics: [
      {
        id: 'scale', title: 'Rescaling variables (changing units)', secs: ['scale'],
        formulas: ['Rescaling y by c', 'Rescaling xⱼ'],
        intro: R`<h4>What is it?</h4>
<p>Measuring a variable in different units (dollars vs thousands of dollars, metres vs kilometres) changes the coefficient numbers but not what they mean.</p>
<h4>How does it work?</h4>
<ul><li><b>Multiply y by c:</b> every coefficient and every standard error is multiplied by c. t statistics, p-values and R² do not change.</li><li><b>Divide one xⱼ by c</b> (e.g. dollars → thousands, c = 1000): only that coefficient and its se are multiplied by c.</li><li><b>Log of a rescaled variable:</b> ln(c·y) = ln c + ln y: only the intercept changes.</li></ul>
<div class="analogy"><b>Analogy.</b> Saying “the price rises 2 yuan per kg” or “2,000 yuan per tonne” describes the same slope. Statistical evidence for it cannot depend on the unit.</div>`,
        terms: [['Rescaling', 'Multiplying or dividing a variable by a constant (change of units).'], ['Invariant', 'Unchanged by rescaling: t, p-values, R², significance.']],
        examples: [
          { lvl: 1, title: 'Rescaling y',
            q: R`Salary in $: \(\hat\beta_1=2500\), se = 500. Re-express salary in thousands of $.`,
            ask: 'New coefficient and se.',
            given: ['Coefficient and se in dollars.'],
            find: 'Values in thousands.',
            method: 'y/1000 ⇒ coefficients and ses ÷ 1000.',
            why: 'Rescaling y scales every coefficient and se.',
            spot: '“If y is measured in … instead”.',
            steps: [R`2500/1000 = 2.5; 500/1000 = 0.5.`, R`t = 5 in both cases.`],
            answer: 'β̂₁ = 2.5 (thousand $), se = 0.5; t unchanged.',
            logic: R`<p>Units change the numbers, never the conclusions.</p>` },
          { lvl: 2, title: 'Rescaling one regressor',
            q: R`R&D intensity (%) on sales in millions of $: slope 0.00030, se 0.00012. Sales are re-measured in billions of $.`,
            ask: 'New slope and se.',
            given: ['Slope and se per million.'],
            find: 'Per billion.',
            method: 'x/1000 ⇒ its coefficient and se × 1000.',
            why: 'One more billion = 1000 more millions.',
            spot: '“x is now measured in …”.',
            steps: [R`0.00030 × 1000 = 0.30; 0.00012 × 1000 = 0.12.`, R`t = 2.5 unchanged; other coefficients unchanged.`],
            answer: 'Slope 0.30 per billion, se 0.12.',
            logic: R`<p>Choose units that give readable coefficients. 0.30 is easier to read than 0.00030.</p>` },
          { lvl: 3, title: 'Several changes at once (exam style)',
            q: R`\(\widehat{wage}=-0.90+0.54\,educ+0.000012\,inc\), wage in $/hour, inc (family income) in $. (a) Wage in cents and inc in thousands of $: new coefficients? (b) If the model were \(\ln(wage)\), what changes when wage is measured in cents?`,
            ask: 'Combine rescaling rules.',
            given: ['Coefficients; two unit changes.'],
            find: 'New coefficients; log case.',
            method: 'Apply both rules in turn; ln(100w) = ln 100 + ln w.',
            why: 'Exams combine rules.',
            spot: '“If y is in … and x in …”.',
            steps: [
              R`(a) y × 100 ⇒ all coefficients × 100: −90, 54, 0.0012.`,
              R`inc/1000 ⇒ its coefficient × 1000: 0.0012 × 1000 = 1.2.`,
              R`Result: \(\widehat{wage_{cents}}=-90+54\,educ+1.2\,inc_{000}\).`,
              R`(b) \(\ln(100\,wage)=\ln100+\ln wage\): intercept rises by ln 100 = 4.605; slopes unchanged.`
            ],
            answer: '(a) −90, 54, 1.2. (b) Only the intercept (+4.605).',
            logic: R`<p>In log models, slopes are percentage effects, which are unit-free: that is why only the intercept moves.</p>` }
        ],
        mistakes: [['Changing all coefficients when only one x is rescaled.', 'Mixing the y and x rules.', 'x-rescaling affects only that coefficient.'], ['Thinking significance changes with units.', 'Numbers look different.', 't, p and R² are invariant.']],
        confuse: [['y × c', 'xⱼ ÷ c', 'All coefficients × c vs only β̂ⱼ × c.']],
        tips: ['Write the rescaled model explicitly: y = β₀ + (cβ₁)(x₁/c) + …', 'Log y rescaled ⇒ only the intercept changes.'],
        practice: [
          { lvl: 1, type: 'num', q: 'y measured in cents instead of $. β̂₁ was 0.4. New β̂₁?', answer: 40, hint: '× 100.', sol: '40.' },
          { lvl: 1, type: 'tf', q: 'Rescaling a regressor changes its t statistic.', answer: false, why: 'Coefficient and se scale together.', sol: 'False.' },
          { lvl: 1, type: 'num', q: 'x in metres instead of km (x × 1000). β̂ was 5 per km. New β̂?', answer: 0.005, hint: 'Per metre is 1000 times smaller.', sol: '0.005.' },
          { lvl: 2, type: 'num', q: 'y ÷ 1000 and x ÷ 1000. β̂ was 3. New β̂?', answer: 3, hint: '÷1000 then ×1000.', sol: '3.' },
          { lvl: 2, type: 'mcq', q: 'ln(y) with y in $ → y in thousand $. Which changes?', options: ['All slopes', 'Only the intercept', 'R²', 'Nothing at all'], answer: 1, why: ['No.', 'Correct: ln(y/1000) = ln y − ln 1000.', 'No.', 'The intercept changes.'], sol: 'Intercept falls by ln 1000 = 6.908.' },
          { lvl: 2, type: 'num', q: 'Same change: by how much does the intercept fall? (3 decimals)', answer: 6.908, tol: 0.002, hint: 'ln 1000.', sol: '6.908.' },
          { lvl: 3, type: 'num', q: 'se(β̂₁) = 0.02 with y in $. y in cents: new se?', answer: 2, hint: '× 100.', sol: '2.' },
          { lvl: 3, type: 'tf', q: 'Measuring y in different units changes R².', answer: false, why: 'All sums of squares scale by c².', sol: 'False.' },
          { lvl: 3, type: 'num', q: R`\(\hat y=10+0.002x\) (x in $). If x is in thousands of $, the coefficient is?`, answer: 2, hint: '× 1000.', sol: '2.' }
        ],
        take: ['y × c ⇒ all coefficients and SEs × c.', 'xⱼ ÷ c ⇒ β̂ⱼ and its se × c.', 't, p, R² never change; ln(cy) shifts only the intercept.']
      },
      {
        id: 'logs', title: 'Log models: elasticities and semi-elasticities', secs: ['logs', 'interp', 'logex', 'thumb'],
        formulas: ['Log approximation', 'Log-log', 'Log-level', 'Level-log'],
        intro: R`<h4>What is it?</h4>
<p>Taking natural logs of y and/or x turns <b>percentage</b> changes into <b>differences</b>: \(100\cdot\Delta\ln x\approx\%\Delta x\) for small changes. So log models talk about percentages.</p>
<h4>Why use logs?</h4>
<ul><li>Economic theory talks in <b>elasticities</b> (% response to a % change).</li><li>Skewed, positive variables (wages, sales, prices) become more symmetric, and <b>outliers</b> have less influence.</li></ul>
<h4>The four models</h4>
<table class="tbl"><thead><tr><th>Model</th><th>Read β₁ as</th></tr></thead><tbody><tr><td>level-level y on x</td><td>+1 unit x ⇒ +β₁ units y</td></tr><tr><td>log-level ln y on x</td><td>+1 unit x ⇒ ≈ 100β₁ % change in y</td></tr><tr><td>level-log y on ln x</td><td>+1% x ⇒ ≈ β₁/100 units change in y</td></tr><tr><td>log-log ln y on ln x</td><td>+1% x ⇒ β₁ % change in y (elasticity)</td></tr></tbody></table>
<p><b>Memory trick:</b> “log” on a side means “percent” on that side. Then adjust by 100 when units meet percents.</p>
<p><b>Exactness:</b> for larger changes use the exact formula: log-level with Δx = 1 gives \(100(e^{\beta_1}-1)\)%.</p>
<p><b>Rules of thumb:</b> logs for positive money amounts and large variables; levels for years (age, education), proportions and rates. ln(0) is undefined; ln(1 + y) is a workaround that loses the exact % interpretation.</p>`,
        terms: [['Natural log ln', 'Inverse of eˣ; ln(1 + c) ≈ c for small c.'], ['Elasticity', '% change in y per 1% change in x.'], ['Semi-elasticity', '% change in y per one-unit change in x (log-level).'], ['Log approximation', '100·Δln x ≈ %Δx, accurate for small changes.']],
        examples: [
          { lvl: 1, title: 'Elasticity in a log-log model',
            q: R`\(\widehat{\ln food}=1.2+0.6\ln income\). Income rises 10%. Change in food spending?`,
            ask: 'Effect of a % change in x on y.',
            given: ['Log-log model, β₁ = 0.6.'],
            find: '% change in food.',
            method: '%Δy ≈ β₁ × %Δx.',
            why: 'β₁ is an elasticity.',
            spot: 'ln on both sides.',
            steps: [R`0.6 × 10 = 6%.`],
            answer: 'Food spending rises by about 6%.',
            logic: R`<p>An income elasticity below 1 means food is a necessity: its share of the budget falls as income rises.</p>` },
          { lvl: 2, title: 'Log-level: approximate vs exact (slides)',
            q: R`\(\widehat{\ln wage}=2.7+0.094\,educ\) (Lecture 7). (a) Effect of 1 more year. (b) Effect of 4 more years (approximate and exact).`,
            ask: 'Semi-elasticity, small and large changes.',
            given: ['β₁ = 0.094.'],
            find: '% effects.',
            method: R`Approx 100β₁Δx; exact \(100(e^{\beta_1\Delta x}-1)\).`,
            why: 'The approximation worsens for big changes.',
            spot: 'ln y, x in units; “exact percentage”.',
            steps: [
              R`(a) Approx 9.4%; exact \(100(e^{0.094}-1)=9.86\%\).`,
              R`(b) Approx 0.094 × 4 = 37.6%.`,
              R`Exact: \(e^{0.376}=1.4564\) ⇒ 45.6%.`
            ],
            answer: '(a) ≈ 9.4% (exact 9.9%). (b) ≈ 37.6% vs exact 45.6%.',
            logic: R`<p>For changes in ln y beyond about 0.1, report the exact formula. The approximation always understates increases.</p>` },
          { lvl: 3, title: 'Pick the right interpretation (exam style)',
            q: R`Interpret β₁ in each: (a) \(\widehat{price}=50+20\ln(size)\) (price in thousand $, size in m²); (b) \(\widehat{\ln price}=3+0.002\,size\); (c) \(\widehat{\ln price}=1+0.8\ln(size)\). For (a) give the effect of a 5% larger house, approximate and exact. (d) Why not use \(\ln(sales)\) if some firms have sales = 0?`,
            ask: 'Match models to interpretations.',
            given: ['Three models.'],
            find: 'Four short answers.',
            method: 'The four-model table; exact level-log = β₁ ln(1 + %/100).',
            why: 'Most common exam question in this chapter.',
            spot: 'Look where the ln is.',
            steps: [
              R`(a) Level-log: +1% size ⇒ +20/100 = 0.2 thousand $. For +5%: approx 0.2 × 5 = 1.0 thousand $; exact 20 ln 1.05 = 0.976 thousand $.`,
              R`(b) Log-level: +1 m² ⇒ ≈ 100 × 0.002 = 0.2% higher price.`,
              R`(c) Log-log: +1% size ⇒ +0.8% price (elasticity 0.8).`,
              R`(d) ln(0) is undefined. ln(1 + sales) works but loses the exact percentage interpretation, especially near zero.`
            ],
            answer: '(a) +0.2 thousand $ per 1% (≈ 1.0, exact 0.976 for 5%). (b) +0.2% per m². (c) elasticity 0.8. (d) ln(0) undefined.',
            logic: R`<p>Locate the logs first, then apply the table. Units side: “units”; log side: “percent”.</p>` }
        ],
        mistakes: [['Reading 0.094 in a log-level model as 0.094%.', 'Forgetting ×100.', 'It is about 9.4%.'], ['Reading the level-log coefficient as a per-unit effect.', 'Ignoring the log on x.', 'Per 1% change in x, y changes by β₁/100 units.'], ['Using the approximation for big changes.', 'Convenience.', 'Use exact formulas when Δln is large.']],
        confuse: [['Elasticity (log-log)', 'Semi-elasticity (log-level)', '%/% vs %/unit.'], ['%Δ', 'Percentage-point change', 'Relative change vs difference between two percentages.']],
        tips: ['Key concept #13: interpret log models. Practise all four forms.', 'Exact log-level effect: 100(e^{β₁Δx} − 1).', 'Variables in years and rates are usually kept in levels.'],
        practice: [
          { lvl: 1, type: 'num', q: 'Log-log, β₁ = −1.25 (demand). Price +4%. % change in quantity?', answer: -5, hint: 'β₁ × 4.', sol: '−5%.' },
          { lvl: 1, type: 'num', q: 'Log-level, β₁ = 0.05. % change in y for Δx = 1 (approx)?', answer: 5, hint: '100 × β₁.', wrong: [[0.05, 'Multiply by 100 for percent.']], sol: '5%.' },
          { lvl: 1, type: 'num', q: 'Level-log, β₁ = 30. x +1%. Change in y?', answer: 0.3, hint: 'β₁/100.', sol: '0.3 units.' },
          { lvl: 2, type: 'num', q: 'Log-level β₁ = 0.20. Exact % change for Δx = 1? (2 decimals)', answer: 22.14, tol: 0.02, hint: '100(e^{0.2} − 1).', sol: '22.14%.' },
          { lvl: 2, type: 'num', q: '100·ln(1.2) = ? (2 decimals)', answer: 18.23, tol: 0.02, hint: 'Compare with 20%.', sol: '18.23 (approximation understates 20%).' },
          { lvl: 2, type: 'mcq', q: 'Which variable is usually kept in levels?', options: ['Firm sales', 'Wage', 'Years of education', 'Population of a city'], answer: 2, why: ['Usually logged.', 'Usually logged.', 'Correct.', 'Usually logged.'], sol: 'Variables in years stay in levels.' },
          { lvl: 3, type: 'num', q: R`\(\widehat{\ln wage}=1.5+0.08\,exper\). Exact % effect of 5 more years? (1 decimal)`, answer: 49.2, tol: 0.15, hint: R`\(100(e^{0.4}-1)\).`, wrong: [[40, 'That is the approximation 0.08 × 5 × 100.']], sol: 'e^{0.4} = 1.4918 ⇒ 49.2%.' },
          { lvl: 3, type: 'num', q: 'Level-log: y = 50 + 20 ln(x). x rises 10%. Exact Δy? (3 decimals)', answer: 1.906, tol: 0.003, hint: '20 ln 1.1.', sol: '20 × 0.09531 = 1.906.' },
          { lvl: 3, type: 'mcq', q: R`\(\ln(CEOsalary)=4.8+0.26\ln(sales)\). Sales +10% ⇒ salary…`, options: ['+0.26%', '+2.6%', '+26%', '+0.026 units'], answer: 1, why: ['That is per 1%.', 'Correct.', 'Off by 10.', 'Wrong units.'], sol: '0.26 × 10 = 2.6%.' }
        ],
        take: ['log-log: elasticity; log-level: ≈100β₁ % per unit; level-log: β₁/100 units per 1%.', R`\(100\Delta\ln x\approx\%\Delta x\) for small changes; exact: \(100(e^{\beta\Delta x}-1)\).`, 'Logs reduce skewness/outliers; ln(0) undefined.']
      },
      {
        id: 'quad', title: 'Quadratic models: changing marginal effects', secs: ['quad'],
        formulas: ['Quadratic marginal effect', 'Turning point'],
        intro: R`<h4>What is it?</h4>
<p>A quadratic model \(y=\beta_0+\beta_1x+\beta_2x^2+u\) lets the effect of x <b>change with x</b>. Wages rise quickly in the first years of experience, then flatten and may fall.</p>
<h4>How to interpret it</h4>
<ol><li>The <b>marginal effect</b> (slope) at a given x is \(\hat\beta_1+2\hat\beta_2x\). It is not β₁ alone.</li><li>If β₁ &gt; 0 and β₂ &lt; 0: an inverted U (rises, then falls); β₁ &lt; 0 and β₂ &gt; 0: a U shape.</li><li>The <b>turning point</b> is where the slope is zero: \(x^*=-\hat\beta_1/(2\hat\beta_2)\).</li><li>Check whether x* lies inside the data. If few observations are beyond it, the “decline” may not be meaningful.</li></ol>
<div class="analogy"><b>Analogy.</b> Throwing a ball: its height rises quickly, slows, peaks, then falls. The quadratic captures that arc; the turning point is the top.</div>`,
        terms: [['Quadratic', 'Includes x and x².'], ['Marginal effect', 'Change in ŷ per small change in x at a given x: β̂₁ + 2β̂₂x.'], ['Diminishing effect', 'The marginal effect falls as x rises (β₂ < 0).'], ['Turning point x*', 'Where the marginal effect is zero.']],
        examples: [
          { lvl: 1, title: 'Marginal effect at different x',
            q: R`\(\hat y=10+4x-0.2x^2\). Marginal effect at x = 5 and x = 10; turning point.`,
            ask: 'Slope at given points and the peak.',
            given: ['β̂₁ = 4, β̂₂ = −0.2.'],
            find: 'Two marginal effects; x*.',
            method: 'β̂₁ + 2β̂₂x; x* = −β̂₁/(2β̂₂).',
            why: 'The slope changes with x.',
            spot: 'x and x² in the model.',
            steps: [R`x = 5: 4 + 2(−0.2)(5) = 4 − 2 = 2.`, R`x = 10: 4 − 4 = 0.`, R`x* = −4/(2 × −0.2) = 10.`],
            answer: 'ME 2 at x = 5, 0 at x = 10; peak at x = 10.',
            logic: R`<p>The effect shrinks by 2|β̂₂| = 0.4 per unit of x.</p>` },
          { lvl: 2, title: 'Experience profile (slides 24–25)',
            q: R`\(\widehat{wage}=3.73+0.298\,exper-0.0061\,exper^2\). (a) Approximate effect of the first and second year. (b) Exact change from 10 to 11 years vs the marginal effect at 10. (c) Turning point and peak wage.`,
            ask: 'Full quadratic interpretation.',
            given: ['Slide coefficients.'],
            find: 'Effects, exact change, x*, peak.',
            method: 'Marginal effect; exact = difference of predictions.',
            why: 'Lecture example.',
            spot: 'Inverted-U wage–experience profile.',
            steps: [
              R`(a) 0.298 − 2(0.0061)(1) = 0.2858; 0.298 − 2(0.0061)(2) = 0.2736 (slide values).`,
              R`(b) Exact: 0.298(1) − 0.0061(11² − 10²) = 0.298 − 0.0061 × 21 = 0.1699. Marginal effect at 10: 0.298 − 0.122 = 0.176.`,
              R`(c) x* = 0.298/(2 × 0.0061) = 24.4 years.`,
              R`Peak: 3.73 + 0.298(24.43) − 0.0061(24.43²) = 3.73 + 7.28 − 3.64 ≈ 7.37 $/hour.`
            ],
            answer: '(a) 0.286, 0.274. (b) 0.170 exact vs 0.176. (c) 24.4 years, ≈ $7.37.',
            logic: R`<p>The marginal effect at 10 approximates the 10→11 change; the exact one uses the midpoint 10.5: 0.298 − 2(0.0061)(10.5) = 0.170.</p>` },
          { lvl: 3, title: 'U-shape and plausibility (exam style)',
            q: R`\(\widehat{cost}=50-3x+0.05x^2\) (cost per unit, x = output in thousands; observed x from 5 to 60). (a) Shape? (b) Turning point and cost there. (c) Marginal effect at x = 50; interpret. (d) Is the turning point meaningful?`,
            ask: 'U-shaped quadratic.',
            given: ['β̂₁ = −3, β̂₂ = 0.05; data range 5–60.'],
            find: 'Shape, x*, cost(x*), ME, a judgement.',
            method: 'Same formulas; check the data range.',
            why: 'A minimum instead of a maximum.',
            spot: 'β̂₁ < 0, β̂₂ > 0.',
            steps: [
              R`(a) β̂₂ &gt; 0 ⇒ U-shape (falls then rises).`,
              R`(b) x* = 3/(2 × 0.05) = 30. Cost = 50 − 90 + 45 = 5.`,
              R`(c) −3 + 2(0.05)(50) = 2: beyond the minimum, 1,000 more units raise unit cost by 2.`,
              R`(d) Yes: 30 is inside the observed range 5–60 with data on both sides. That supports a real minimum (efficient scale).`
            ],
            answer: '(a) U. (b) x* = 30, cost 5. (c) +2. (d) Yes, inside the data.',
            logic: R`<p>Always report the turning point with a range check. A turning point outside the data (or with few observations beyond it) should not be interpreted.</p>` }
        ],
        mistakes: [['Interpreting β̂₁ alone as the effect of x.', 'Habit from linear models.', 'Effect = β̂₁ + 2β̂₂x.'], ['Forgetting the minus sign in x*.', 'Slide shows an absolute value.', 'x* = −β̂₁/(2β̂₂).'], ['Forgetting the factor 2.', 'Derivative slip.', 'd(x²)/dx = 2x.']],
        confuse: [['Marginal effect at x', 'Exact change from x to x + 1', 'Derivative vs difference; close when β̂₂ is small.'], ['Inverted U (β₂ < 0)', 'U shape (β₂ > 0)', 'Maximum vs minimum.']],
        tips: ['Slide warning: x* = |β̂₁/(2β̂₂)| when signs are opposite, i.e. −β̂₁/(2β̂₂).', 'Report effects at meaningful x values (mean, 1, 10…).'],
        practice: [
          { lvl: 1, type: 'num', q: R`\(\hat y=2+6x-0.5x^2\). Marginal effect at x = 2?`, answer: 4, hint: '6 + 2(−0.5)(2).', sol: '4.' },
          { lvl: 1, type: 'num', q: 'Same model: turning point?', answer: 6, hint: '−6/(2 × −0.5).', sol: '6.' },
          { lvl: 1, type: 'tf', q: 'In a quadratic model, β̂₁ is the effect of x at every level of x.', answer: false, why: 'Only at x = 0.', sol: 'False.' },
          { lvl: 2, type: 'num', q: R`\(\hat y=1+0.8x-0.02x^2\). Exact change in ŷ from x = 10 to 11? (2 decimals)`, answer: 0.38, tol: 0.005, hint: '0.8 − 0.02(121 − 100).', sol: '0.8 − 0.42 = 0.38.' },
          { lvl: 2, type: 'num', q: R`\(\hat y=100-4x+0.1x^2\). Minimum at x = ?`, answer: 20, hint: '4/(0.2).', sol: '20.' },
          { lvl: 2, type: 'mcq', q: 'β̂₁ > 0, β̂₂ < 0 means…', options: ['increasing marginal effect', 'diminishing marginal effect (inverted U)', 'U shape', 'linear'], answer: 1, why: ['No.', 'Correct.', 'That needs β̂₂ > 0.', 'No.'], sol: 'Inverted U.' },
          { lvl: 3, type: 'num', q: 'Wage example (0.298, −0.0061): marginal effect at 30 years? (3 decimals)', answer: -0.068, tol: 0.002, hint: '0.298 − 0.0122 × 30.', sol: '−0.068.' },
          { lvl: 3, type: 'num', q: R`\(\hat y=3+0.5x-0.01x^2\). Predicted y at the turning point? (2 decimals)`, answer: 9.25, tol: 0.01, hint: 'x* = 25.', sol: '3 + 12.5 − 6.25 = 9.25.' },
          { lvl: 3, type: 'tf', q: 'If the turning point lies far outside the range of observed x, the predicted decline should not be taken seriously.', answer: true, why: 'It is an extrapolation.', sol: 'True.' }
        ],
        take: ['Marginal effect = β̂₁ + 2β̂₂x: depends on x.', 'x* = −β̂₁/(2β̂₂); maximum if β̂₂ < 0, minimum if β̂₂ > 0.', 'Check that x* is inside the data.']
      },
      {
        id: 'inter', title: 'Interaction terms', secs: ['inter'],
        formulas: ['Interaction partial effect'],
        intro: R`<h4>What is it?</h4>
<p>An <b>interaction term</b> \(x_1x_2\) lets the effect of \(x_1\) depend on the value of \(x_2\): \(y=\beta_0+\beta_1x_1+\beta_2x_2+\beta_3x_1x_2+u\).</p>
<h4>How to interpret it</h4>
<ol><li>Effect of x₁: \(\partial E(y\mid x)/\partial x_1=\beta_1+\beta_3x_2\).</li><li>β₁ alone = effect of x₁ when x₂ = 0 (possibly meaningless, e.g. age 0).</li><li>β₃ = how much the effect of x₁ changes per unit of x₂.</li><li>To report one number, evaluate at a typical value, e.g. the mean \(\bar x_2\).</li><li>By symmetry, the effect of x₂ is β₂ + β₃x₁.</li></ol>
<div class="analogy"><b>Analogy.</b> Fertiliser helps more when there is more rain. The effect of fertiliser depends on rainfall: that dependence is the interaction.</div>`,
        terms: [['Interaction term', 'Product of two regressors, x₁x₂.'], ['Interaction effect β₃', 'Change in the effect of x₁ per unit of x₂.'], ['Effect at the mean', 'β̂₁ + β̂₃x̄₂.']],
        examples: [
          { lvl: 1, title: 'Effect depends on another variable',
            q: R`\(\widehat{wage}=5+0.5\,educ+0.2\,exper+0.03\,educ\times exper\). Effect of one more year of education at exper = 10 and 20?`,
            ask: 'Effect of educ at two experience levels.',
            given: ['β̂₁ = 0.5, β̂₃ = 0.03.'],
            find: 'Two effects.',
            method: 'β̂₁ + β̂₃·exper.',
            why: 'Interaction present.',
            spot: 'A product term in the model.',
            steps: [R`exper = 10: 0.5 + 0.3 = 0.8.`, R`exper = 20: 0.5 + 0.6 = 1.1.`],
            answer: '0.8 and 1.1 $/hour.',
            logic: R`<p>Education pays more for experienced workers in this model: β̂₃ &gt; 0.</p>` },
          { lvl: 2, title: 'Evaluate at the mean',
            q: R`Same model; mean experience 12. (a) Effect of education at the mean. (b) What does β̂₁ = 0.5 alone mean? (c) Effect of one more year of experience for educ = 16?`,
            ask: 'Typical effect, meaning of β̂₁, symmetric effect.',
            given: ['Mean exper = 12.'],
            find: 'Three answers.',
            method: 'Partial derivatives.',
            why: 'Standard reporting.',
            spot: '“Average partial effect”, “interpret β₁”.',
            steps: [R`(a) 0.5 + 0.03(12) = 0.86.`, R`(b) Effect of education for someone with 0 years of experience.`, R`(c) β̂₂ + β̂₃·educ = 0.2 + 0.03(16) = 0.68.`],
            answer: '(a) 0.86. (b) Effect at exper = 0. (c) 0.68.',
            logic: R`<p>Report effects at meaningful values. Centering x₂ at its mean before interacting makes β₁ directly the effect at the mean.</p>` },
          { lvl: 3, title: 'Sign change (exam style, based on the slides’ health-cost model)',
            q: R`\(\widehat{cost}=100-20\,BMI+5\,Age+1.0\,Age\times BMI\) (illustrative numbers). (a) Effect of BMI for ages 15, 20, 50. (b) Interpret β̂₃. (c) Why is −20 not “the effect of BMI”?`,
            ask: 'Interaction with a sign change.',
            given: ['β̂₁ = −20, β̂₃ = 1.0.'],
            find: 'Effects and interpretation.',
            method: 'β̂₁ + β̂₃·Age.',
            why: 'Slides’ BMI × Age example.',
            spot: 'BMI × Age interaction.',
            steps: [R`(a) Age 15: −20 + 15 = −5. Age 20: 0. Age 50: +30.`, R`(b) Each extra year of age raises the effect of one BMI point on costs by 1.0.`, R`(c) −20 is the effect at Age = 0, outside the data; the effect is positive for all adults over 20.`],
            answer: '(a) −5, 0, +30. (b) BMI matters more with age. (c) It applies only at Age = 0.',
            logic: R`<p>With interactions, the sign of β̂₁ can be misleading. Always compute the effect at relevant values.</p>` }
        ],
        mistakes: [['Reading β̂₁ as the overall effect.', 'Linear-model habit.', 'Effect = β̂₁ + β̂₃x₂.'], ['Forgetting the interaction when computing predictions.', 'Missed term.', 'Include β̂₃x₁x₂.']],
        confuse: [['β₁ (main effect)', 'β₃ (interaction)', 'Effect at x₂ = 0 vs how the effect changes with x₂.']],
        tips: ['Report the effect at the mean of the other variable.', 'Interactions with dummies (Chapter 8) give different slopes for groups.'],
        practice: [
          { lvl: 1, type: 'num', q: R`β̂₁ = 2, β̂₃ = 0.5. Effect of x₁ at x₂ = 4?`, answer: 4, hint: '2 + 0.5 × 4.', sol: '4.' },
          { lvl: 1, type: 'tf', q: 'With an interaction, β₁ is the effect of x₁ when x₂ = 0.', answer: true, why: 'Set x₂ = 0 in β₁ + β₃x₂.', sol: 'True.' },
          { lvl: 1, type: 'num', q: 'β̂₂ = 1, β̂₃ = −0.1. Effect of x₂ at x₁ = 5?', answer: 0.5, hint: 'β̂₂ + β̂₃x₁.', sol: '0.5.' },
          { lvl: 2, type: 'num', q: 'β̂₁ = −3, β̂₃ = 0.2. At what x₂ is the effect of x₁ zero?', answer: 15, hint: '−3 + 0.2x₂ = 0.', sol: '15.' },
          { lvl: 2, type: 'num', q: R`\(\hat y=1+2x_1+3x_2+0.5x_1x_2\). Predict y at x₁ = 2, x₂ = 4.`, answer: 21, hint: '1 + 4 + 12 + 4.', sol: '21.' },
          { lvl: 2, type: 'mcq', q: 'β̂₃ > 0 means…', options: ['x₁ has a positive effect always', 'the effect of x₁ rises with x₂', 'x₁ and x₂ are correlated', 'the model is biased'], answer: 1, why: ['Depends on β̂₁ too.', 'Correct.', 'Interaction ≠ correlation.', 'No.'], sol: 'β₃ = change in the slope of x₁ per unit of x₂.' },
          { lvl: 3, type: 'num', q: 'Effect of x₁ is β̂₁ + β̂₃x₂ with β̂₁ = 0.4, β̂₃ = 0.05, x̄₂ = 8. Effect at the mean?', answer: 0.8, hint: '0.4 + 0.4.', sol: '0.8.' },
          { lvl: 3, type: 'tf', q: 'An interaction term means x₁ and x₂ are correlated.', answer: false, why: 'It means the effect of one depends on the other.', sol: 'False.' },
          { lvl: 3, type: 'num', q: R`Health-cost slide model with β̂₁ = 30, β̂₃ = 1.5. BMI effect at Age 40?`, answer: 90, hint: '30 + 60.', sol: '90.' }
        ],
        take: ['Effect of x₁ = β₁ + β₃x₂; β₃ shows how it changes with x₂.', 'β₁ alone = effect at x₂ = 0; report effects at meaningful values (e.g. the mean).']
      }
    ]
  };

  /* ================================================================ FORMULA GUIDES ch6–7 */
  G.ch6 = {
    'OLS first-order conditions': { sym: [[R`\hat u_i`, 'residual of observation i'], ['x_{ij}', 'value of regressor j for observation i']], logic: R`<p>Setting the derivatives of SSR with respect to each β̂ to zero gives one equation per parameter.</p>`, use: 'To characterise OLS and check candidate residuals.', dont: 'Not a test of the model’s validity: residuals always satisfy them.', mistakes: ['Thinking they prove E(u | x) = 0 holds in the population.'], spot: '“Could these be OLS residuals?”' },
    'Partial effect': { sym: [[R`\Delta\hat y`, 'change in the prediction'], [R`\hat\beta_1`, 'coefficient on x₁'], [R`\Delta x_1`, 'change in x₁ (others fixed)']], logic: R`<p>Differences of the fitted equation with all other x held fixed.</p>`, use: 'Interpreting coefficients.', dont: 'When other regressors are functions of x₁ (x₁², interactions).', mistakes: ['Saying “everything else” instead of “other included regressors”.'], spot: '“Interpret β̂₁”.' },
    'Partialling out': { sym: [[R`\hat r_{i1}`, 'residual from regressing x₁ on the other regressors'], ['y_i', 'outcome']], logic: R`<p>Only the part of x₁ unexplained by the other regressors is used: that is what holding them fixed means.</p>`, use: 'Explaining what multiple regression does (Assignment Q1).', dont: 'Not a different estimator: it reproduces β̂₁ exactly.', mistakes: ['Regressing x₂ on x₁ instead.'], spot: '“Partialling out”, “Frisch–Waugh”.' },
    'Simple vs multiple slope': { sym: [[R`\tilde\beta_1`, 'slope of y on x₁ alone'], [R`\hat\beta_1,\hat\beta_2`, 'multiple-regression slopes'], [R`\tilde\delta_1`, 'slope of x₂ on x₁']], logic: R`<p>The simple slope adds x₂’s effect times how much x₂ moves with x₁.</p>`, use: 'Comparing short and long regressions in a sample.', dont: 'Not an expectation statement (that is the OVB formula).', mistakes: ['Wrong direction for δ̃₁.'], spot: 'Both regressions reported.', compare: 'OVB formula is its population/expected version.' },
    'Adjusted R²': { sym: [['n', 'observations'], ['k', 'number of slope regressors']], logic: R`<p>Replaces sums by df-adjusted variances, penalising extra regressors.</p>`, use: 'Comparing fit across models with different k (same y).', dont: 'For choosing causal controls.', mistakes: ['Counting the intercept in k.'], spot: 'n, k, R² given.' },
    'Omitted variable bias': { sym: [[R`\beta_2`, 'effect of the omitted variable on y'], [R`\tilde\delta_1`, 'slope of the omitted variable on the included one']], logic: R`<p>The omitted variable sits in the error; its effect is attributed to x₁ in proportion to how they move together.</p>`, use: 'Signing and sizing bias.', dont: 'When the omitted variable is uncorrelated with x₁ or irrelevant (bias 0).', mistakes: ['Wrong sign combination.'], spot: '“Too large or too small?”' },
    'Variance of a slope': { sym: [[R`\sigma^2`, 'error variance'], ['SST_j', 'total variation in xⱼ'], ['R_j^2', 'R² of xⱼ on other regressors']], logic: R`<p>Only the unique variation of xⱼ, SSTⱼ(1 − Rⱼ²), identifies βⱼ.</p>`, use: 'Explaining precision and multicollinearity.', dont: 'Under heteroskedasticity.', mistakes: ['Using the regression’s own R².'], spot: '“Why is se large?”' },
    'Error variance estimator': { sym: [['n-k-1', 'residual degrees of freedom']], logic: R`<p>Corrects for k + 1 fitted parameters.</p>`, use: 'Multiple regression.', dont: 'Simple regression (k = 1 gives n − 2, consistent).', mistakes: ['n − 2 with many regressors.'], spot: 'SSR, n, k.' },
    'Standard error': { sym: [[R`\hat\sigma`, 'Root MSE']], logic: R`<p>Plug-in estimate of sd(β̂ⱼ).</p>`, use: 't tests, CIs.', dont: 'Heteroskedasticity (use robust).', mistakes: ['Forgetting (1 − Rⱼ²).'], spot: '“Compute se(β̂ⱼ)”.' }
  };
  G.ch7 = {
    'Rescaling y by c': { sym: [['c', 'scale factor']], logic: R`<p>Multiply the whole equation by c.</p>`, use: 'Unit changes of y.', dont: 'For ln y (only the intercept changes).', mistakes: ['Thinking t changes.'], spot: '“y measured in …”.' },
    'Rescaling xⱼ': { sym: [['x_j/c', 'rescaled regressor']], logic: R`<p>β·x = (cβ)(x/c).</p>`, use: 'Unit changes of one regressor.', dont: 'It does not affect other coefficients.', mistakes: ['Dividing instead of multiplying the coefficient.'], spot: '“x in thousands”.' },
    'Log approximation': { sym: [[R`\Delta\ln x`, 'change in ln x']], logic: R`<p>ln(1 + c) ≈ c for small c.</p>`, use: 'Small percentage changes.', dont: 'Large changes (> 10–20%).', mistakes: ['Using it for 50% changes.'], spot: 'Percentages and logs.' },
    'Log-log': { sym: [[R`\beta_1`, 'elasticity']], logic: R`<p>Δln y ≈ β₁Δln x ⇒ %Δy ≈ β₁%Δx.</p>`, use: 'Elasticities (demand, income).', dont: 'x or y with zeros/negatives.', mistakes: ['Multiplying by 100.'], spot: 'ln on both sides.' },
    'Log-level': { sym: [[R`100\beta_1`, 'approximate % change in y per unit of x']], logic: R`<p>Δln y = β₁Δx.</p>`, use: 'Returns to education, growth rates.', dont: 'Large β₁Δx (use exact).', mistakes: ['Reading β₁ as %.'], spot: 'ln y, x in units.', compare: 'Exact: 100(e^{β₁Δx} − 1).' },
    'Level-log': { sym: [[R`\beta_1/100`, 'units change in y per 1% change in x']], logic: R`<p>Δy = β₁Δln x ≈ β₁(%Δx/100).</p>`, use: 'Diminishing effects of x in levels of y.', dont: 'Confusing with log-level.', mistakes: ['Forgetting /100.'], spot: 'y in units, ln x.' },
    'Quadratic marginal effect': { sym: [[R`\hat\beta_2`, 'coefficient on x²'], ['x', 'level at which the effect is evaluated']], logic: R`<p>Derivative of β₁x + β₂x².</p>`, use: 'Effects that change with x.', dont: 'Large jumps in x (use exact differences).', mistakes: ['Forgetting the 2.'], spot: 'x and x² in the model.' },
    'Turning point': { sym: [['x^*', 'value where the slope is zero']], logic: R`<p>Solve β̂₁ + 2β̂₂x = 0.</p>`, use: 'Peak or trough of a quadratic.', dont: 'When x* is outside the data.', mistakes: ['Dropping the minus sign.'], spot: '“At what x is y maximised?”' },
    'Interaction partial effect': { sym: [[R`\beta_3`, 'interaction coefficient'], ['x_2', 'value of the moderating variable']], logic: R`<p>Derivative of β₁x₁ + β₃x₁x₂ with respect to x₁.</p>`, use: 'Effects that depend on another variable.', dont: 'Reading β₁ alone as the effect.', mistakes: ['Ignoring β₃x₂.'], spot: 'Product terms.' }
  };
})();
