/* Chapters 6–10. Source of truth: the uploaded lecture slides. */
(function () {
  const R = String.raw;
  const C = window.COURSE = window.COURSE || {};
  C.chapters = C.chapters || [];

  /* ===================================================== CHAPTER 6 */
  C.chapters.push({
    id: 'ch6', num: 6, title: 'Multiple Regression: Estimation', short: 'MLR estimation',
    lecture: 'Lecture 6', files: ['ecmt-lec6.pdf'], keyConcepts: [3, 5, 6, 7, 8, 10, 11, 12],
    overview: R`<p>Multiple regression \(y=\beta_0+\beta_1x_1+\dots+\beta_kx_k+u\) lets us <b>control for</b> other factors explicitly, so each coefficient has a <b>ceteris paribus</b> (partial effect) interpretation. This chapter covers OLS estimation with k regressors, the <b>partialling-out</b> interpretation, \(R^2\) and adjusted \(R^2\), unbiasedness (A1–A4), <b>omitted variable bias</b> and endogeneity, the variance formula \(Var(\hat\beta_j)=\sigma^2/[SST_j(1-R_j^2)]\), <b>multicollinearity</b>, and the Gauss–Markov theorem.</p>`,
    objectives: [
      'Explain why multiple regression is needed (closing back-door channels like D ← X → Y).',
      'Interpret coefficients as partial effects holding other regressors fixed.',
      'State and use the partialling-out formula β̂₁ = Σr̂ᵢ₁yᵢ / Σr̂ᵢ₁².',
      'Relate simple and multiple estimates: β̃₁ = β̂₁ + β̂₂δ̃₁.',
      'Compute and interpret R² and adjusted R².',
      'Derive omitted variable bias and determine its sign; define endogeneity.',
      'Use Var(β̂ⱼ) = σ²/[SSTⱼ(1 − Rⱼ²)] to explain the effects of noise, variation and multicollinearity.',
      'Compute σ̂² = SSR/(n − k − 1) and se(β̂ⱼ).'
    ],
    sections: [
      { id: 'motivation', title: 'Why multiple regression?', html: R`
<p>Terminology is the same as before (y: dependent/explained variable/regressand; \(x_1,\dots,x_k\): independent/explanatory variables/regressors/covariates/control variables). The key assumption is again the zero conditional mean, now given all regressors:</p>
\[ E(u\mid x_1,\dots,x_k)=0\;\Rightarrow\;E(y\mid x)=\beta_0+\beta_1x_1+\dots+\beta_kx_k \]
<p>In the simple model \(y=\beta_0+\beta_1educ+u\) it is unlikely that \(E(u\mid educ)=0\) because <b>many important variables are omitted</b> in u. Adding experience, \(y=\beta_0+\beta_1educ+\beta_2exper+u\), makes \(E(u\mid educ,exper)=0\) more reasonable.</p>
<p><b>Causal-diagram view</b> (slide 5–6): Y = earnings, D = education, X = experience. Besides the direct channel D → Y there is a back-door channel D ← X → Y (experience affects both). Controlling for X closes this channel, so \(\beta_1\) measures the effect of D holding X fixed.</p>
<div class="dag"><svg viewBox="0 0 320 150" class="plot" role="img" aria-label="Causal diagram D to Y with confounder X"><defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="arrowhead"/></marker></defs><line x1="70" y1="40" x2="245" y2="40" class="edge" marker-end="url(#arr)"/><line x1="150" y1="118" x2="70" y2="58" class="edge" marker-end="url(#arr)"/><line x1="170" y1="118" x2="250" y2="58" class="edge" marker-end="url(#arr)"/><circle cx="50" cy="40" r="20" class="node"/><circle cx="270" cy="40" r="20" class="node"/><circle cx="160" cy="125" r="20" class="node"/><text x="50" y="45" class="nodet">D</text><text x="270" y="45" class="nodet">Y</text><text x="160" y="130" class="nodet">X</text><text x="160" y="30" class="lbl" text-anchor="middle">effect of interest β₁</text></svg><div class="viz-caption">D = education, Y = earnings, X = experience (affects both D and Y). Controlling for X closes D ← X → Y.</div></div>` },
      { id: 'ols', title: 'Obtaining the OLS estimates', html: R`
<p>OLS minimizes the sum of squared residuals:</p>
\[ \min_{\hat\beta_0,\dots,\hat\beta_k}\sum_{i=1}^n\big(y_i-\hat\beta_0-\hat\beta_1x_{i1}-\dots-\hat\beta_kx_{ik}\big)^2 \]
<p>Multivariable calculus gives <b>k + 1 linear equations in k + 1 unknowns</b> (the OLS first-order conditions):</p>
\[ \sum_{i=1}^n\hat u_i=0,\qquad \sum_{i=1}^n x_{ij}\hat u_i=0\quad(j=1,\dots,k),\qquad \hat u_i=y_i-\hat\beta_0-\hat\beta_1x_{i1}-\dots-\hat\beta_kx_{ik} \]
<p>These are the sample counterparts of \(E(u)=0\) and \(E(x_ju)=0\) (dividing by n omitted). Solving by hand is tedious; software does it instantly.</p>` },
      { id: 'interp', title: 'Interpretation: partial (ceteris paribus) effects', html: R`
\[ \Delta\hat y=\hat\beta_1\Delta x_1+\hat\beta_2\Delta x_2+\dots+\hat\beta_k\Delta x_k \]
<p>Holding \(x_2,\dots,x_k\) fixed (\(\Delta x_2=\dots=\Delta x_k=0\)): \(\Delta\hat y=\hat\beta_1\Delta x_1\). The coefficient on \(x_1\) is the change in \(\hat y\) from a one-unit increase in \(x_1\), <b>holding all other independent variables fixed</b>: we have <b>controlled for</b> \(x_2,\dots,x_k\). By including \(x_2\) we obtain a ceteris paribus interpretation of \(\hat\beta_1\) even though the data were not collected holding \(x_2\) fixed; this is why multiple regression is so useful.</p>
<div class="callout note"><b>Exam phrasing (Assignment Q1):</b> “\(\beta_1\) is the predicted difference in y between two observations with a one-unit difference in \(x_1\), holding \(x_2\) constant”: the partial effect.</div>` },
      { id: 'partial', title: 'The “partialling out” interpretation', html: R`
<p>With k = 2, \(\hat y=\hat\beta_0+\hat\beta_1x_1+\hat\beta_2x_2\), one way to express \(\hat\beta_1\) is</p>
\[ \hat\beta_1=\frac{\sum_{i=1}^n\hat r_{i1}y_i}{\sum_{i=1}^n\hat r_{i1}^2} \]
<p>where \(\hat r_{i1}\) are the OLS <b>residuals from a simple regression of \(x_1\) on \(x_2\)</b>. \(\hat r_{i1}\) is the part of \(x_1\) that is <b>uncorrelated with \(x_2\)</b>. So \(\hat\beta_1\) measures the effect of \(x_1\) on y <em>after \(x_2\) has been partialled out</em>. Regressing y on \(x_1\) and \(x_2\) gives the same coefficient on \(x_1\) as regressing y on the residuals \(\hat r_1\).</p>
<p><b>Two-step recipe:</b> (1) regress \(x_1\) on \(x_2\) (and a constant), save \(\hat r_1\); (2) regress y on \(\hat r_1\): the slope equals \(\hat\beta_1\).</p>
<div data-viz="partial"></div>` },
      { id: 'simplevs', title: 'Simple vs multiple regression estimates', html: R`
<p>Compare the simple regression \(\tilde y=\tilde\beta_0+\tilde\beta_1x_1\) with the multiple regression \(\hat y=\hat\beta_0+\hat\beta_1x_1+\hat\beta_2x_2\). Then</p>
\[ \tilde\beta_1=\hat\beta_1+\hat\beta_2\tilde\delta_1 \]
<p>where \(\tilde\delta_1\) is the slope from regressing \(x_2\) on \(x_1\). Generally \(\tilde\beta_1\neq\hat\beta_1\) unless (1) \(\hat\beta_2=0\): no partial effect of \(x_2\); or (2) \(\tilde\delta_1=0\): \(x_1\) and \(x_2\) are uncorrelated in the sample.</p>` },
      { id: 'fit', title: 'Goodness of fit: R² and adjusted R²', html: R`
\[ R^2=\frac{SSE}{SST}=1-\frac{SSR}{SST} \]
<p>In multiple regression <b>R² never decreases</b> (and usually increases) when another regressor is added, even if it makes no substantive contribution, which may lead to <b>overfitting</b>. The <b>adjusted R²</b> penalizes adding variables:</p>
\[ \bar R^2=1-\frac{n-1}{n-k-1}\cdot\frac{SSR}{SST}=1-\frac{SSR/(n-k-1)}{SST/(n-1)} \]
<ul><li>Since \((n-1)/(n-k-1)&gt;1\), \(\bar R^2&lt;R^2\) (it can even be negative).</li>
<li>When a regressor is added, two opposite effects: SSR falls (raises \(\bar R^2\)) while the factor \((n-1)/(n-k-1)\) rises (lowers \(\bar R^2\)).</li>
<li>Equivalent form: \(\bar R^2=1-(1-R^2)\frac{n-1}{n-k-1}\).</li></ul>
<div class="callout warn">Heavy reliance on \(R^2\) or \(\bar R^2\) is a trap. Whether to include a variable should depend on whether it helps estimate the <b>causal effect of interest</b>. \(R^2\) says nothing about \(E(u\mid x)=0\).</div>` },
      { id: 'unbiased', title: 'Unbiasedness: assumptions A1–A4', html: R`
<ol><li><b>A1</b> Linear in parameters: \(y=\beta_0+\beta_1x_1+\dots+\beta_kx_k+u\).</li>
<li><b>A2</b> Random sample of size n: \(\{(x_{i1},\dots,x_{ik},y_i)\}\).</li>
<li><b>A3</b> Zero conditional mean \(E(u\mid x_1,\dots,x_k)=0\): all explanatory variables are (conditionally) <b>exogenous</b>.</li>
<li><b>A4</b> No x is constant and there are <b>no exact linear relationships</b> among them (no perfect collinearity).</li></ol>
<p>Under A1–A4, \(E(\hat\beta_j)=\beta_j\) for all j.</p>
<p><b>Too many variables</b> (including an irrelevant variable, true coefficient 0): no effect on unbiasedness; OLS remains unbiased (but variances may rise, see below). <b>Too few variables</b> (excluding one that belongs): OLS will usually be <b>biased</b>.</p>` },
      { id: 'ovb', title: 'Omitted variable bias (OVB) and endogeneity', html: R`
<p>True model: \(y_i=\beta_0+\beta_1x_{i1}+\beta_2x_{i2}+\varepsilon_i\). We mistakenly estimate \(y_i=\alpha_0+\alpha_1x_{i1}+e_i\), so \(e_i=\beta_2x_{i2}+\varepsilon_i\). Then</p>
\[ \hat\alpha_1=\frac{\sum(x_{i1}-\bar x_1)y_i}{\sum(x_{i1}-\bar x_1)^2}=\beta_1+\beta_2\frac{\sum(x_{i1}-\bar x_1)x_{i2}}{\sum(x_{i1}-\bar x_1)^2}+\frac{\sum(x_{i1}-\bar x_1)\varepsilon_i}{\sum(x_{i1}-\bar x_1)^2} \]
<p>Since \(E(\varepsilon_i\mid x)=0\), taking expectations:</p>
\[ E(\hat\alpha_1\mid x)=\beta_1+\beta_2\,\frac{\sum(x_{i1}-\bar x_1)x_{i2}}{\sum(x_{i1}-\bar x_1)^2}=\beta_1+\beta_2\tilde\delta_1 \]
<p>The term \(E(\hat\alpha_1\mid x)-\beta_1=\beta_2\tilde\delta_1\) is the <b>omitted variable bias</b>. It is zero only if \(\beta_2=0\) (\(x_2\) does not belong in the model) or \(x_1\) and \(x_2\) are uncorrelated in the sample. Otherwise its direction is:</p>
<table class="tbl center"><thead><tr><th></th><th>\(Corr(x_1,x_2)&gt;0\)</th><th>\(Corr(x_1,x_2)&lt;0\)</th></tr></thead><tbody><tr><th>\(\beta_2&gt;0\)</th><td>positive bias</td><td>negative bias</td></tr><tr><th>\(\beta_2&lt;0\)</th><td>negative bias</td><td>positive bias</td></tr></tbody></table>
<p><b>Endogeneity.</b> Definition: if \(E(x_ju)\neq0\), \(x_j\) is <b>endogenous</b> (correlated with the disturbance). Then A3 fails and OLS is biased. Omitting a relevant variable that is correlated with an included regressor makes that regressor endogenous: in \(y=\beta_0+\beta_1x_1+e\) the estimate is \(\hat\alpha_1=\alpha_1+\sum(x_{i1}-\bar x_1)e_i/\sum(x_{i1}-\bar x_1)^2\), biased because \(x_1\) is correlated with \(e\).</p>
<div data-viz="ovb"></div>` },
      { id: 'ovbex', title: 'OVB examples from the lecture', html: R`
<p><b>Hourly wage and ability (slide 32).</b> True: \(\ln(wage)=\beta_0+\beta_1edu+\beta_2abil+u\). Without ability data we estimate \(\widehat{\ln(wage)}=0.584+0.083\,edu\). Is 0.083 too large or too small?</p>
<p><em>Answer:</em> ability raises wages (\(\beta_2&gt;0\)) and is positively correlated with education (\(\tilde\delta_1&gt;0\)), so the bias \(\beta_2\tilde\delta_1&gt;0\): <b>0.083 is likely too large</b> (it overstates the return to education).</p>
<p><b>More general case (slide 33).</b> True model with \(x_1,x_2,x_3\); we omit \(x_3\). Suppose \(x_2\) and \(x_3\) are uncorrelated but \(x_1\) and \(x_3\) are correlated. Then <b>both \(\hat\beta_1\) and \(\hat\beta_2\) are generally biased</b>; even though \(x_2\) is uncorrelated with \(x_3\), \(\hat\beta_2\) is biased unless \(x_1\) and \(x_2\) are also uncorrelated. Correlation spreads through the included regressors.</p>
<p><b>Three regressors, simple regression (slide 30):</b> with \(E(u\mid x_1,x_2,x_3)=0\) but running \(y=\beta_0+\beta_1x_1+e\), \(\hat\beta_1\) is biased once \(x_1\) is correlated with \(x_2\) or \(x_3\) (or both).</p>` },
      { id: 'variance', title: 'Variance of the OLS estimators', html: R`
<p><b>A5 Conditional homoskedasticity:</b> \(Var(u\mid x_1,\dots,x_k)=\sigma^2\), which also implies \(Var(y\mid x)=\sigma^2\). A1–A5 are the <b>Gauss–Markov assumptions</b>. Under them, for each slope:</p>
\[ Var(\hat\beta_j\mid x)=\frac{\sigma^2}{SST_j\,(1-R_j^2)},\qquad SST_j=\sum_{i=1}^n(x_{ij}-\bar x_j)^2 \]
<p>where \(R_j^2\) is the \(R^2\) from regressing \(x_j\) on all other x’s (with an intercept).</p>
<p><b>Components:</b></p>
<ul><li><b>Error variance σ²</b>: more noise → larger variance.</li>
<li><b>Total sample variation SSTⱼ</b>: more variation in \(x_j\) → smaller variance. Variation in \(x_j\) is good; increasing the sample size is also good (SSTⱼ grows with n).</li>
<li><b>Linear relationships among regressors \(R_j^2\)</b>: larger \(R_j^2\) → larger variance. If \(R_j^2=1\), \(x_j\) is a perfect linear combination of others (violates A4) and \(Var\to\infty\).</li></ul>
<p><b>Multicollinearity</b> = high (but not perfect) correlation among regressors. Example (slide 39): in \(y=\beta_0+\beta_1x_1+\beta_2x_2+\beta_3x_3+u\), if \(x_2\) and \(x_3\) are highly correlated with each other but not with \(x_1\), then \(Var(\hat\beta_1)\) is unaffected: if we only care about \(\beta_1\), it doesn’t matter.</p>
<div data-viz="vif"></div>` },
      { id: 'misspec', title: 'Misspecified models: the bias–variance trade-off', html: R`
<p>True model \(\hat y=\hat\beta_0+\hat\beta_1x_1+\hat\beta_2x_2\); misspecified \(\tilde y=\tilde\beta_0+\tilde\beta_1x_1\). Then</p>
\[ Var(\tilde\beta_1)=\frac{\sigma^2}{SST_1},\qquad Var(\hat\beta_1)=\frac{\sigma^2}{SST_1(1-R_1^2)} \]
<ul><li>Case 1: \(x_1,x_2\) correlated ⇒ \(Var(\tilde\beta_1)&lt;Var(\hat\beta_1)\), but \(\tilde\beta_1\) is biased if \(\beta_2\neq0\).</li>
<li>Case 2: \(x_1,x_2\) uncorrelated ⇒ the variances are the same.</li></ul>
<p>Hence including an irrelevant regressor correlated with \(x_1\) costs precision; omitting a relevant one causes bias.</p>` },
      { id: 'sigma', title: 'Estimating the error variance; standard errors', html: R`
<p>We do not observe the errors \(u_i\), only the residuals \(\hat u_i\):</p>
\[ \hat\sigma^2=\frac{\sum\hat u_i^2}{n-k-1}=\frac{SSR}{df},\qquad se(\hat\beta_j)=\frac{\hat\sigma}{\big[SST_j(1-R_j^2)\big]^{1/2}} \]
<p><b>Degrees of freedom:</b> \(df=n-(k+1)=n-k-1\) = (number of observations) − (number of estimated parameters).</p>
<p><b>Gauss–Markov theorem:</b> under A1–A5, OLS is <b>BLUE</b> (best linear unbiased estimator). If the assumptions hold, use OLS.</p>` }
    ],
    definitions: [
      ['Partial effect (ceteris paribus)', 'The change in y from a one-unit change in xⱼ holding all other regressors fixed.'],
      ['Controlling for', 'Including a variable as a regressor so that other coefficients are interpreted holding it fixed.'],
      ['Partialling out', 'β̂₁ equals the slope from regressing y on the residuals of x₁ after regressing x₁ on the other regressors.'],
      ['Adjusted R²', '1 − [SSR/(n−k−1)]/[SST/(n−1)]; penalizes extra regressors.'],
      ['Perfect collinearity', 'An exact linear relationship among regressors; violates A4, OLS cannot be computed.'],
      ['Multicollinearity', 'High but not perfect correlation among regressors; inflates variances, does not cause bias.'],
      ['Omitted variable bias', 'E(β̃₁) − β₁ = β₂δ̃₁ when a relevant variable correlated with x₁ is left out.'],
      ['Endogenous regressor', 'xⱼ with E(xⱼu) ≠ 0 (correlated with the error).'],
      ['Exogenous regressor', 'Satisfies E(u | x) = 0.'],
      ['Rⱼ²', 'R² from regressing xⱼ on all the other independent variables.'],
      ['Degrees of freedom', 'df = n − k − 1 = observations minus estimated parameters.'],
      ['Gauss–Markov assumptions', 'A1 linearity, A2 random sampling, A3 zero conditional mean, A4 no perfect collinearity, A5 homoskedasticity.']
    ],
    formulas: [
      { name: 'OLS first-order conditions', tex: R`\sum_i\hat u_i=0,\qquad\sum_i x_{ij}\hat u_i=0\;\;(j=1..k)`, explain: 'k+1 equations in k+1 unknowns.' },
      { name: 'Partial effect', tex: R`\Delta\hat y=\hat\beta_1\Delta x_1\quad(\Delta x_2=\dots=\Delta x_k=0)`, explain: 'Holding other regressors fixed.' },
      { name: 'Partialling out', tex: R`\hat\beta_1=\frac{\sum\hat r_{i1}y_i}{\sum\hat r_{i1}^2}`, explain: 'r̂ᵢ₁ = residuals from regressing x₁ on x₂ (and other regressors).' },
      { name: 'Simple vs multiple slope', tex: R`\tilde\beta_1=\hat\beta_1+\hat\beta_2\tilde\delta_1`, explain: 'δ̃₁: slope of x₂ on x₁. Equal only if β̂₂ = 0 or δ̃₁ = 0.' },
      { name: 'Adjusted R²', tex: R`\bar R^2=1-\frac{n-1}{n-k-1}\cdot\frac{SSR}{SST}`, explain: 'Always below R²; can fall when a weak regressor is added.' },
      { name: 'Omitted variable bias', tex: R`E(\tilde\beta_1)=\beta_1+\beta_2\tilde\delta_1`, explain: 'Bias sign = sign(β₂) × sign(Corr(x₁,x₂)).' },
      { name: 'Variance of a slope', tex: R`Var(\hat\beta_j)=\frac{\sigma^2}{SST_j(1-R_j^2)}`, explain: 'Noise ↑, variation in xⱼ ↓, collinearity Rⱼ² ↑.' },
      { name: 'Error variance estimator', tex: R`\hat\sigma^2=\frac{SSR}{n-k-1}`, explain: 'Unbiased under A1–A5.' },
      { name: 'Standard error', tex: R`se(\hat\beta_j)=\frac{\hat\sigma}{\sqrt{SST_j(1-R_j^2)}}`, explain: 'Plug-in estimate of sd(β̂ⱼ).' }
    ],
    examples: [
      { title: 'Ability bias in the return to education (Lecture 6, slide 32)', src: 'slides', problem: R`True: \(\ln(wage)=\beta_0+\beta_1edu+\beta_2abil+u\). Estimated without ability: \(\widehat{\ln(wage)}=0.584+0.083edu\). Is 0.083 too large or too small?`, solution: R`<p>Bias = \(\beta_2\tilde\delta_1\). Ability raises wages (\(\beta_2&gt;0\)); more able people get more education (\(\tilde\delta_1&gt;0\)). Bias &gt; 0 ⇒ 0.083 is <b>too large</b>: the true return is probably below 8.3%.</p>` },
      { title: 'Adjusted R² calculation', src: 'own', problem: 'n = 100, k = 4, R² = 0.30. Compute R̄². What happens if a fifth regressor raises R² to 0.302?', solution: R`<p>\(\bar R^2=1-(0.70)(99/95)=1-0.7295=0.2705\).</p><p>With k = 5, R² = 0.302: \(\bar R^2=1-(0.698)(99/94)=1-0.7351=0.2649\). R² rose but \(\bar R^2\) fell: the new variable does not earn its degree of freedom.</p>` },
      { title: 'Variance inflation from collinearity', src: 'own', problem: R`σ² = 4, SST₁ = 100. Compare Var(β̂₁) when R₁² = 0 and when R₁² = 0.9.`, solution: R`<p>R₁² = 0: Var = 4/100 = 0.04, sd = 0.2. R₁² = 0.9: Var = 4/(100×0.1) = 0.4, sd = 0.632. VIF = 1/(1−0.9) = 10: the standard deviation is √10 ≈ 3.16 times larger.</p>` },
      { title: 'Simple vs multiple: β̃₁ = β̂₁ + β̂₂δ̃₁', src: 'own', problem: R`Multiple regression: \(\hat y=1+0.5x_1+2x_2\); regressing \(x_2\) on \(x_1\) gives slope 0.3. What is the simple-regression slope of y on \(x_1\)?`, solution: R`<p>\(\tilde\beta_1=0.5+2(0.3)=1.1\). The simple regression attributes part of x₂’s effect to x₁.</p>` }
    ],
    practice: [
      { q: 'In wage = β₀ + β₁educ + β₂exper + u, interpret β₁.', a: 'β₁ is the change in expected wage from one more year of education, holding experience fixed (the ceteris paribus effect of education).' },
      { q: R`Omitted variable: true \(y=\beta_0+\beta_1x_1+\beta_2x_2+u\) with \(\beta_2&lt;0\) and \(Corr(x_1,x_2)&gt;0\). Sign of the bias of the simple regression slope?`, a: 'Negative bias (β₂ < 0 times positive correlation): the simple regression underestimates β₁.' },
      { q: 'Does multicollinearity bias OLS? What does it do?', a: 'No: as long as there is no perfect collinearity, A1–A4 still give unbiasedness. Multicollinearity raises Var(β̂ⱼ) through Rⱼ² (larger standard errors, smaller t statistics), making estimates imprecise.' },
      { q: R`n = 60, k = 3, SSR = 280. Compute σ̂ and, if \(SST_1=50\) and \(R_1^2=0.36\), se(β̂₁).`, a: R`\(\hat\sigma^2=280/56=5\), \(\hat\sigma=2.236\); \(se=2.236/\sqrt{50(0.64)}=2.236/5.657=0.395\).` },
      { q: 'Explain the partialling-out procedure in words (Assignment Q1-1).', a: 'Regress x₁ on x₂ and keep the residuals r̂₁: the part of x₁ not explained by (uncorrelated with) x₂. Regressing y on r̂₁ gives exactly β̂₁ from the multiple regression. So β̂₁ uses only the variation in x₁ that is independent of x₂, i.e. the effect of x₁ with x₂ “partialled out”.' }
    ],
    mistakes: [
      'Thinking adding regressors always helps because R² goes up.',
      'Believing multicollinearity causes bias (it causes imprecision).',
      'Believing irrelevant variables cause bias (they don’t; they may raise variance).',
      'Getting the OVB sign wrong: it is sign(β₂) × sign(Corr(x₁, x₂)).',
      'Using n − 2 instead of n − k − 1 for σ̂² with k regressors.',
      'Saying “holding everything else constant” when only the included regressors are held fixed.'
    ],
    summary: R`<p>Multiple regression gives each coefficient a partial-effect interpretation by controlling for the other regressors; formally, \(\hat\beta_1\) uses only the part of \(x_1\) uncorrelated with the other x’s (partialling out). Under A1–A4 OLS is unbiased; omitting a relevant variable correlated with an included one causes bias \(\beta_2\tilde\delta_1\) (endogeneity). Under A1–A5, \(Var(\hat\beta_j)=\sigma^2/[SST_j(1-R_j^2)]\) and OLS is BLUE. Multicollinearity inflates variances but does not bias.</p>`,
    memorize: [R`\(Var(\hat\beta_j)=\sigma^2/[SST_j(1-R_j^2)]\)`, R`\(\bar R^2=1-\frac{n-1}{n-k-1}\frac{SSR}{SST}\)`, R`OVB: \(E(\tilde\beta_1)=\beta_1+\beta_2\tilde\delta_1\); sign table`, 'Irrelevant variable: no bias; omitted relevant correlated variable: bias', R`\(\hat\sigma^2=SSR/(n-k-1)\)`, R`Partialling out: \(\hat\beta_1=\sum\hat r_{i1}y_i/\sum\hat r_{i1}^2\)`, 'Endogenous: E(xⱼu) ≠ 0']
  });

  /* ===================================================== CHAPTER 7 */
  C.chapters.push({
    id: 'ch7', num: 7, title: 'Multiple Regression: Further Issues (Functional Form)', short: 'Functional form',
    lecture: 'Lecture 7 (PDF) = Lecture 8 (PPTX)', files: ['ecmt-lec7.pdf', 'ecmt-lec8.pptx'], keyConcepts: [13],
    overview: R`<p>OLS only needs the model to be <b>linear in the parameters</b>, not in the variables. This chapter covers how rescaling variables changes coefficients, and how to use <b>logs</b>, <b>polynomials</b> (quadratics) and <b>interaction terms</b> to capture nonlinear relationships, and how to interpret each correctly.</p>
<div class="callout note"><b>Source note.</b> <code>ecmt-lec7.pdf</code> and <code>ecmt-lec8.pptx</code> contain the same 32 “Further Issues” slides; they are merged here. In the course outline this topic is lecture 8.</div>`,
    objectives: [
      'Predict how coefficients, standard errors, t statistics and R² change when y or an x is rescaled.',
      'Interpret coefficients in log-log, log-level and level-log models.',
      'Explain the approximation 100·Δln(x) ≈ %Δx and when it fails.',
      'Know when to use logs vs levels and what to do with zeros.',
      'Interpret a quadratic model: marginal effect β₁ + 2β₂x and turning point.',
      'Interpret interaction terms: ∂E(y|x)/∂x₁ = β₁ + β₃x₂.'
    ],
    sections: [
      { id: 'scale', title: 'Redefining (rescaling) variables', html: R`
<p>Start from \(y=\beta_0+\beta_1x_1+\dots+\beta_kx_k+u\). We want the measured effects and test outcomes (t, F, R²) not to change with units.</p>
<ul><li><b>y → c·y</b> (e.g. 2y): \(2y=2\beta_0+2\beta_1x_1+\dots+2\beta_kx_k+2u\). <b>All</b> coefficients and standard errors are multiplied by c; t statistics, significance and R² are unchanged.</li>
<li><b>x₁ → x₁/c</b> (e.g. dollars → thousands of dollars, c = 1000): \(y=\beta_0+(c\beta_1)(x_1/c)+\dots\). The coefficient on the rescaled variable (and its se) is multiplied by c; nothing else changes.</li>
<li><b>Log of a rescaled y:</b> \(\ln(10y)=\ln10+\ln y\), so only the <b>intercept</b> changes (by ln 10); slopes are identical.</li></ul>
<div class="callout key">Rule: changing the scale of y rescales all coefficients and SEs; changing the scale of one x rescales only that coefficient and SE. Significance and interpretation never change.</div>` },
      { id: 'logs', title: 'Why use log models?', html: R`
<ul><li>They give a <b>direct estimate of elasticity</b>, widely used in economic theory.</li>
<li>Data may be highly <b>skewed</b> or influenced by <b>outliers</b>; ln(y) has a narrower range, limiting the effect of outliers.</li></ul>
<p><b>Why we do not want outliers</b> (slide 10): one extreme point can rotate the OLS line dramatically (“OLS fit with outlier” vs “without”); after the log transformation the two fits are much closer.</p>` },
      { id: 'interp', title: 'Interpretation of log models', html: R`
<table class="tbl"><thead><tr><th>Model</th><th>Name</th><th>Interpretation of β₁</th></tr></thead><tbody>
<tr><td>\(\ln y=\beta_0+\beta_1\ln x+u\)</td><td>log-log</td><td><b>elasticity</b>: a 1% increase in x → β₁% change in y (an α% increase → β₁·α%)</td></tr>
<tr><td>\(\ln y=\beta_0+\beta_1x+u\)</td><td>log-level (semi-elasticity)</td><td>a 1-unit increase in x → approximately <b>100·β₁ %</b> change in y</td></tr>
<tr><td>\(y=\beta_0+\beta_1\ln x+u\)</td><td>level-log</td><td>a 1% increase in x → approximately <b>0.01·β₁</b> (β₁/100) units change in y</td></tr>
<tr><td>\(y=\beta_0+\beta_1x+u\)</td><td>level-level</td><td>a 1-unit increase in x → β₁ units change in y</td></tr></tbody></table>
<p><b>Why it works:</b> the approximation \(1+c\approx e^c\), i.e. \(\ln(1+c)\approx c\) for small c. For positive \(x_0,x_1\):</p>
\[ \ln x_1-\ln x_0\approx\frac{x_1-x_0}{x_0}=\frac{\Delta x}{x_0}\quad\Rightarrow\quad 100\cdot\Delta\ln x\approx\%\Delta x \]
<p>recalling the definition of percentage change \(100\cdot\frac{x_1-x_0}{x_0}=\%\Delta x\). The approximation is good for small changes only. For a log-level model the exact percentage change for \(\Delta x=1\) is \(100(e^{\beta_1}-1)\).</p>
<div data-viz="logapprox"></div>` },
      { id: 'logex', title: 'Examples: elasticity and semi-elasticity', html: R`
<p><b>Log-log (demand):</b> \(\ln q=4.7-1.25\ln p\). The price elasticity of demand is −1.25: roughly, a 1% increase in price leads to a 1.25% fall in quantity demanded.</p>
<p><b>Log-level (return to education):</b> \(\widehat{\ln wage}=2.7+0.094\,educ\). One more year of schooling increases the wage by about 9.4% (exact: \(100(e^{0.094}-1)=9.86\%\)).</p>` },
      { id: 'thumb', title: 'Rules of thumb for logs', html: R`
<div class="grid2"><div class="callout note"><b>Often in logs</b><br>• Dollar amounts that must be positive (wages, sales, firm value)<br>• Very large variables (population)</div>
<div class="callout note"><b>Often in levels</b><br>• Variables measured in years (education, experience, age)<br>• Discrete variables<br>• Proportions or percentages (unemployment rate)</div></div>
<p><b>Zeros:</b> \(\ln(0)\) is undefined. If a few y = 0, a common workaround is \(\ln(1+y)\), but this loses some useful properties of the log (e.g. the exact percentage interpretation).</p>` },
      { id: 'quad', title: 'Polynomials: quadratic models', html: R`
<p>Sometimes a linear model is not enough even after log transformations; polynomial terms (quadratic, cubic) may fit better. A quadratic captures <b>increasing or decreasing marginal effects</b>:</p>
\[ y=\beta_0+\beta_1x+\beta_2x^2+u,\qquad \frac{\Delta\hat y}{\Delta x}\approx\hat\beta_1+2\hat\beta_2x \]
<p>So \(\beta_1\) alone is <b>not</b> the effect of x; the effect depends on the level of x. If \(\beta_1&gt;0\) and \(\beta_2&lt;0\), y first increases in x and eventually turns around and decreases. The <b>turning point</b> sets the marginal effect to zero:</p>
\[ x^*=-\frac{\hat\beta_1}{2\hat\beta_2}=\left|\frac{\hat\beta_1}{2\hat\beta_2}\right|\quad(\text{when }\hat\beta_1,\hat\beta_2\text{ have opposite signs}) \]
<div class="callout warn"><b>Formula check.</b> The slide’s equation object shows \(x^*=|\hat\beta_1/(2\hat\beta_2)|\); the text layer reads “\(\hat\beta_1/(2\times\hat\beta_2)\)” without the absolute value, which would give a negative number when \(\hat\beta_2&lt;0\). Use \(x^*=-\hat\beta_1/(2\hat\beta_2)\) (equivalently the absolute value when the signs are opposite), as in the slide’s numerical example.</div>
<p><b>Example (slides 24–25):</b> \(\widehat{wage}=3.73+0.298\,exper-0.0061\,exper^2\). Experience has a <b>diminishing</b> marginal effect:</p>
<ul><li>first year effect: \(0.298-2(0.0061)(1)=0.2858\)</li>
<li>second year effect: \(0.298-2(0.0061)(2)=0.2736\)</li>
<li>turning point: \(0.298/[2(0.0061)]=24.4\) years, where predicted wage peaks at about 7.37 (Figure 6.1).</li></ul>
<div data-viz="quadratic"></div>` },
      { id: 'inter', title: 'Interaction terms', html: R`
\[ y=\beta_0+\beta_1x_1+\beta_2x_2+\beta_3x_1x_2+u,\qquad \frac{\partial E(y\mid x)}{\partial x_1}=\beta_1+\beta_3x_2 \]
<p>We cannot interpret \(\beta_1\) alone as the effect of \(x_1\): the effect depends on \(x_2\) through \(\beta_3\). To report a single effect of \(x_1\), we typically evaluate it at the mean \(\bar x_2\): \(\hat\beta_1+\hat\beta_3\bar x_2\). (\(\beta_1\) is the effect of \(x_1\) when \(x_2=0\), which may not be meaningful.)</p>
<p><b>Example (slides 29–31): health costs.</b> \(cost_i=\beta_0+\beta_1BMI_i+\beta_2Age_i+\beta_3Age_i\times BMI_i+\varepsilon_i\). As BMI increases, costs change by \(\beta_1\), but as age increases the effect of BMI also changes by \(\beta_3\): the <b>interaction effect</b>. \(\beta_3\) tells us how much stronger the effect of BMI on costs gets as a patient gets older. Effect of BMI = \(\beta_1+\beta_3Age\).</p>
<div data-viz="interaction"></div>` }
    ],
    definitions: [
      ['Linear in parameters', 'The model is a linear function of the β’s, even if it contains ln(x), x² or x₁x₂.'],
      ['Elasticity', '% change in y for a 1% change in x; β₁ in a log-log model.'],
      ['Semi-elasticity', '% change in y for a one-unit change in x; 100·β₁ in a log-level model.'],
      ['Quadratic model', 'y = β₀ + β₁x + β₂x² + u; marginal effect β₁ + 2β₂x.'],
      ['Turning point', 'x* = −β₁/(2β₂), where the quadratic’s marginal effect is zero.'],
      ['Interaction term', 'A product x₁x₂ letting the effect of x₁ depend on x₂.'],
      ['Diminishing marginal effect', 'The effect of an extra unit of x declines as x grows (β₂ < 0 with β₁ > 0).']
    ],
    formulas: [
      { name: 'Rescaling y by c', tex: R`y\to cy:\;\hat\beta_j\to c\hat\beta_j,\;se\to c\cdot se`, explain: 't, F, R² unchanged.' },
      { name: 'Rescaling xⱼ', tex: R`x_j\to x_j/c:\;\hat\beta_j\to c\hat\beta_j`, explain: 'Only that coefficient (and its se) changes.' },
      { name: 'Log approximation', tex: R`100\cdot\Delta\ln x\approx\%\Delta x`, explain: 'From ln(1 + c) ≈ c for small c.' },
      { name: 'Log-log', tex: R`\ln y=\beta_0+\beta_1\ln x:\;\;\%\Delta y\approx\beta_1\%\Delta x`, explain: 'β₁ = elasticity.' },
      { name: 'Log-level', tex: R`\ln y=\beta_0+\beta_1x:\;\;\%\Delta y\approx100\beta_1\Delta x`, explain: 'Exact: 100(e^{β₁Δx} − 1).' },
      { name: 'Level-log', tex: R`y=\beta_0+\beta_1\ln x:\;\;\Delta y\approx(\beta_1/100)\%\Delta x`, explain: 'A 1% increase in x changes y by β₁/100 units.' },
      { name: 'Quadratic marginal effect', tex: R`\frac{\Delta\hat y}{\Delta x}\approx\hat\beta_1+2\hat\beta_2x`, explain: 'Depends on x.' },
      { name: 'Turning point', tex: R`x^*=-\frac{\hat\beta_1}{2\hat\beta_2}`, explain: 'Maximum if β̂₂ < 0, minimum if β̂₂ > 0.' },
      { name: 'Interaction partial effect', tex: R`\frac{\partial E(y|x)}{\partial x_1}=\beta_1+\beta_3x_2`, explain: 'Often evaluated at x̄₂.' }
    ],
    examples: [
      { title: 'Quadratic wage–experience (slides 24–25)', src: 'slides', problem: R`\(\widehat{wage}=3.73+0.298exper-0.0061exper^2\). Find the marginal effects at exper = 1, 2, 10 and the turning point.`, solution: R`<p>ME = 0.298 − 0.0122·exper: at 1 → 0.2858; at 2 → 0.2736; at 10 → 0.176. Turning point \(x^*=0.298/0.0122=24.4\) years; predicted wage there = 3.73 + 0.298(24.43) − 0.0061(24.43)² ≈ 7.37.</p>` },
      { title: 'Price elasticity (slide 14)', src: 'slides', problem: R`\(\ln q=4.7-1.25\ln p\). What happens to quantity if price rises 4%?`, solution: R`<p>\(\%\Delta q\approx-1.25\times4=-5\%\).</p>` },
      { title: 'Return to education, approximate vs exact (slide 15)', src: 'slides', problem: R`\(\widehat{\ln wage}=2.7+0.094educ\). Effect of one more year? Of four more years?`, solution: R`<p>One year: ≈ 9.4% (slide); exact \(100(e^{0.094}-1)=9.86\%\). Four years: approx 37.6%, exact \(100(e^{0.376}-1)=45.6\%\): the approximation worsens for large changes.</p>` },
      { title: 'Units change', src: 'own', problem: 'A regression of salary (in $) on sales (in $) gives β̂ = 0.015, se = 0.005. Sales are re-measured in thousands of dollars. New coefficient, se and t?', solution: R`<p>x → x/1000 ⇒ β̂ = 15, se = 5, t = 3 (unchanged).</p>` },
      { title: 'Interaction effect evaluated at the mean', src: 'own', problem: R`\(\widehat{cost}=200+30BMI+10Age+1.5Age\times BMI\), mean age 40. Effect of +1 BMI at age 40 and at age 60?`, solution: R`<p>At 40: 30 + 1.5(40) = 90. At 60: 30 + 1.5(60) = 120. The BMI effect grows by 1.5 per year of age.</p>` }
    ],
    practice: [
      { q: R`In \(\ln(salary)=4.8+0.25\ln(sales)\), interpret 0.25.`, a: 'Elasticity: a 1% increase in sales is associated with a 0.25% increase in salary (a 10% increase → about 2.5%).' },
      { q: R`In \(y=10+5\ln(x)\), what is the change in y when x rises by 10%?`, a: R`Δy ≈ (5/100)×10 = 0.5. (Exact: 5·ln(1.1) = 0.4766.)` },
      { q: R`\(\hat y=2+0.6x-0.03x^2\). Turning point? Is it a max or min?`, a: R`\(x^*=0.6/(2×0.03)=10\); a maximum since β̂₂ < 0.` },
      { q: 'If y is measured in cents instead of dollars, what happens to R² and the t statistics?', a: 'Nothing: all coefficients and standard errors are multiplied by 100, so t statistics and R² are unchanged.' },
      { q: R`In \(y=\beta_0+\beta_1x_1+\beta_2x_2+\beta_3x_1x_2+u\), what does \(\beta_1\) measure?`, a: R`The partial effect of x₁ on y when x₂ = 0. In general the effect is β₁ + β₃x₂.` }
    ],
    mistakes: [
      'Reading β₁ in a quadratic or interaction model as “the” effect of x.',
      'Using the log approximation for large changes (use 100(e^β − 1)).',
      'Mixing up level-log (β/100 per 1%) and log-level (100β% per unit).',
      'Taking ln of variables with zeros or negative values.',
      'Forgetting the minus sign in the turning point formula.',
      'Thinking rescaling a variable changes its significance.'
    ],
    summary: R`<p>Rescaling changes coefficients mechanically but not significance or fit. Logs give elasticities (log-log) and semi-elasticities (log-level) and reduce the influence of outliers. Quadratics capture changing marginal effects \(\beta_1+2\beta_2x\) with turning point \(-\beta_1/(2\beta_2)\); interactions make the effect of one variable depend on another, \(\beta_1+\beta_3x_2\). All of these remain linear in the parameters, so OLS applies.</p>`,
    memorize: ['log-log: β = elasticity', 'log-level: 100β % per unit', 'level-log: β/100 per 1%', R`\(x^*=-\beta_1/(2\beta_2)\)`, R`interaction effect: \(\beta_1+\beta_3x_2\)`, 'Rescale y → all β and se rescale; rescale xⱼ → only βⱼ']
  });

  /* ===================================================== CHAPTER 8 (supplementary) */
  C.chapters.push({
    id: 'ch8', num: 8, title: 'Dummy (Category) Variables', short: 'Dummy variables', supplementary: true,
    lecture: 'Course outline lecture 9: slides NOT uploaded', files: [], keyConcepts: [14],
    overview: R`<div class="callout warn"><b>Missing source material.</b> Key concept #14 (“Dummy (category) variables and explanation”) is in the final-exam scope, and the course outline lists a lecture “Multiple Linear Regression: Dummies”, but <b>no dummy-variable slides were among the uploaded files</b>. Lecture 10 also refers to the linear probability model “as we saw in Lecture 8”, which is not in the uploaded files either. This chapter is <b>supplementary</b>: it follows the course textbook (Wooldridge, Ch. 7) at the level of the other lectures and is linked to Assignment Q4. Please check it against your instructor’s dummy-variable slides.</div>
<p>A <b>dummy variable</b> is a binary (0/1) variable that brings qualitative information (gender, region, union membership…) into a regression. Dummies shift the intercept; interacting them with continuous variables lets slopes differ across groups.</p>`,
    objectives: [
      'Define a dummy variable and interpret its coefficient as a group difference holding other factors fixed.',
      'Identify the base (reference) group and avoid the dummy variable trap.',
      'Handle a categorical variable with g categories using g − 1 dummies.',
      'Interpret dummy coefficients in log models (approximate and exact %).',
      'Interpret interactions between a dummy and a continuous variable (slope differences), as in Assignment Q4.',
      'Describe the linear probability model (binary y) and why it is heteroskedastic.'
    ],
    sections: [
      { id: 'intercept', title: 'A single dummy: intercept shift', html: R`
\[ wage=\beta_0+\delta_0\,female+\beta_1educ+u,\qquad female=\begin{cases}1&\text{woman}\\0&\text{man}\end{cases} \]
<p>Taking expectations: \(E(wage\mid female=0,educ)=\beta_0+\beta_1educ\) and \(E(wage\mid female=1,educ)=(\beta_0+\delta_0)+\beta_1educ\). So</p>
\[ \delta_0=E(wage\mid female=1,educ)-E(wage\mid female=0,educ) \]
<p>is the difference in expected wage between women and men <b>with the same education</b>. The two groups have parallel lines; \(\delta_0\) is the vertical (intercept) shift. The group with dummy = 0 (men) is the <b>base</b> or <b>reference group</b>; β₀ is its intercept.</p>
<p>Testing for a group difference is a t test of \(H_0:\delta_0=0\).</p>` },
      { id: 'trap', title: 'The dummy variable trap and multiple categories', html: R`
<p>Including both <em>female</em> and <em>male</em> together with an intercept creates perfect collinearity (female + male = 1 = the constant), violating A4: the <b>dummy variable trap</b>. Always omit one category.</p>
<p>A categorical variable with <b>g categories</b> enters with <b>g − 1 dummies</b>. Each coefficient is the difference relative to the omitted base group. Example: region ∈ {East, Central, West} with East as base: \(y=\beta_0+\delta_1Central+\delta_2West+\dots\); \(\delta_2\) = West vs East, \(\delta_2-\delta_1\) = West vs Central.</p>
<p>Ordinal information (e.g. credit ratings 0–4) can also be coded with dummies so that each step can have a different effect.</p>` },
      { id: 'logs', title: 'Dummies in log models', html: R`
<p>If \(\ln(y)=\beta_0+\delta_0D+\dots\), then \(100\delta_0\) is <b>approximately</b> the percentage difference in y between the D = 1 and D = 0 groups. The exact percentage difference is</p>
\[ 100\,\big(e^{\hat\delta_0}-1\big)\% \]
<p>Example (Assignment Q4): female coefficient −0.220 → approximately 22% lower earnings; exactly \(100(e^{-0.22}-1)=-19.7\%\).</p>` },
      { id: 'interact', title: 'Interactions: different slopes across groups', html: R`
\[ \ln(earnings)=\beta_0+\beta_1educ+\beta_2exper+\delta_0female+\delta_1(educ\times female)+u \]
<ul><li>Men (female = 0): intercept \(\beta_0\), return to education \(\beta_1\).</li>
<li>Women (female = 1): intercept \(\beta_0+\delta_0\), return to education \(\beta_1+\delta_1\).</li>
<li>\(\delta_0\) = gender gap at educ = 0; \(\delta_1\) = difference in the return to education (women minus men). The gap at education level e is \(\delta_0+\delta_1e\).</li>
<li>Testing \(H_0:\delta_1=0\) asks whether the return to education is the same for both groups; \(H_0:\delta_0=\delta_1=0\) (F test) asks whether the whole earnings function is the same.</li></ul>
<div data-viz="dummy"></div>` },
      { id: 'lpm', title: 'Binary dependent variable: the linear probability model (LPM)', html: R`
<p>If y is a dummy (e.g. in the labour force = 1), \(E(y\mid x)=P(y=1\mid x)\), so</p>
\[ P(y=1\mid x)=\beta_0+\beta_1x_1+\dots+\beta_kx_k \]
<p>and \(\beta_j\) is the change in the <b>probability</b> of success from a one-unit increase in \(x_j\). Because y is binary, \(Var(y\mid x)=p(x)[1-p(x)]\), which depends on x: the LPM is <b>necessarily heteroskedastic</b>. Lecture 10 (slides 38–41) uses this: either OLS with robust standard errors, or WLS with \(\hat h_i=\hat y_i(1-\hat y_i)\) if all fitted values lie inside (0, 1). Fitted probabilities can fall outside [0, 1], a known drawback of the LPM.</p>` }
    ],
    definitions: [
      ['Dummy variable', 'A binary variable equal to 1 for one group/condition and 0 otherwise.'],
      ['Base (reference) group', 'The category whose dummy is omitted; other coefficients are measured relative to it.'],
      ['Dummy variable trap', 'Perfect collinearity from including a full set of category dummies plus an intercept.'],
      ['Intercept shift', 'A dummy coefficient moves the regression line up/down for one group, keeping slopes equal.'],
      ['Slope (interaction) dummy', 'D × x; allows the slope on x to differ between groups.'],
      ['Linear probability model', 'OLS with a binary y; coefficients are changes in P(y = 1); heteroskedastic by construction.']
    ],
    formulas: [
      { name: 'Group difference', tex: R`\delta_0=E(y\mid D=1,x)-E(y\mid D=0,x)`, explain: 'Holding the other regressors fixed.' },
      { name: 'Exact % effect of a dummy in a log model', tex: R`100\,(e^{\hat\delta}-1)`, explain: 'Approximation 100δ̂ is fine for small δ̂.' },
      { name: 'Slope for D = 1 group', tex: R`\beta_1+\delta_1`, explain: 'With an interaction D × x.' },
      { name: 'LPM variance', tex: R`Var(y\mid x)=p(x)[1-p(x)]`, explain: 'Depends on x ⇒ heteroskedasticity.' }
    ],
    examples: [
      { title: 'Assignment Q4 (worked solution)', src: 'own', problem: 'log(earnings) on educ 0.080 (0.015), exper 0.025 (0.006), female −0.220 (0.040), educ×female −0.015 (0.020), constant 6.500 (0.250); R² = 0.38, n = 500.', solution: R`<p><b>Return to education, men:</b> 0.080 ⇒ each extra year raises earnings by about 8.0%, holding experience fixed.</p><p><b>Female:</b> at educ = 0, women earn about 22% less (exact −19.7%). t = −0.220/0.040 = −5.5; |t| &gt; 1.96 ⇒ significant at 5%.</p><p><b>Interaction:</b> women’s return = 0.080 − 0.015 = 0.065 (6.5%), i.e. 1.5 points lower. t = −0.015/0.020 = −0.75 ⇒ not significant at 5%: no evidence the return differs by gender. Full solution in Course Works → Assignment Q4.</p>` }
    ],
    practice: [
      { q: R`\(\widehat{wage}=-1.57-1.81female+0.57educ\). Interpret −1.81.`, a: 'Holding education fixed, women earn on average $1.81/hour less than men (men are the base group).' },
      { q: 'A variable “season” has 4 categories. How many dummies do you include with an intercept, and why?', a: 'Three. Including all four plus an intercept causes perfect collinearity (the dummy variable trap).' },
      { q: R`In \(\ln(price)=\dots+0.15\,pool\), what is the exact % premium for a pool?`, a: R`\(100(e^{0.15}-1)=16.2\%\) (approx. 15%).` }
    ],
    mistakes: ['Including dummies for every category plus an intercept.', 'Interpreting a dummy coefficient without naming the base group.', 'Using 100δ as the exact % effect for large δ.', 'Forgetting that with an interaction the group gap depends on x.'],
    summary: R`<p>Dummy variables shift intercepts (group differences holding other factors fixed); with g categories use g − 1 dummies relative to a base group. Interactions with continuous variables allow slopes to differ. In log models dummy effects are approximately 100δ% (exactly \(100(e^\delta-1)\%\)). A binary dependent variable gives the LPM, which is heteroskedastic.</p>`,
    memorize: ['g categories → g − 1 dummies', 'Coefficient = difference vs base group', R`exact % = \(100(e^\delta-1)\)`, R`slope for D=1: \(\beta_1+\delta_1\)`, 'LPM: Var(y|x) = p(1−p)']
  });

  /* ===================================================== CHAPTER 9 */
  C.chapters.push({
    id: 'ch9', num: 9, title: 'Multiple Regression: Inference and Asymptotics', short: 'Inference & asymptotics',
    lecture: 'Lecture 9 file (outline lectures 7 & 10)', files: ['ecmt-lec9.pdf'], keyConcepts: [3, 9, 10, 15, 16],
    overview: R`<p>Estimates are only useful with a measure of their uncertainty. Adding <b>normality</b> of the errors (A6, the Classical Linear Model) gives exact <b>t</b> and <b>F</b> distributions for test statistics. This chapter covers the chi-squared, t and F distributions, <b>t tests</b> (one- and two-sided), <b>confidence intervals</b>, <b>p-values</b>, <b>F tests</b> for exclusion restrictions and overall significance, multicollinearity diagnostics (VIF), reporting results, and <b>large-sample (asymptotic) theory</b>: consistency, asymptotic normality and why normality is not needed in large samples.</p>
<div class="callout note"><b>Source note.</b> The file <code>ecmt-lec9.pdf</code> covers “Inference” (outline lecture 7) and, from slide 60, “OLS Asymptotics” (outline lecture 10).</div>`,
    objectives: [
      'State the CLM assumption A6 and the normal sampling distribution of β̂ⱼ.',
      'Define χ², t and F distributions.',
      'Carry out t tests of H₀: βⱼ = aⱼ against one- and two-sided alternatives.',
      'Build and interpret confidence intervals; compute and interpret p-values.',
      'Carry out F tests (SSR and R² forms) for exclusion restrictions and overall significance.',
      'Explain the effects of multicollinearity on inference and use VIF.',
      'Define consistency; state A3′; explain asymptotic normality and when t/F remain valid without normality.'
    ],
    sections: [
      { id: 'clm', title: 'The classical linear model and sampling distributions', html: R`
<p>Can we reject \(H_0:\beta=0\) given our estimate? To do classical hypothesis testing, add to A1–A5:</p>
<p><b>A6 (normality):</b> conditional on x, \(u\sim Normal(0,\sigma^2)\). Equivalently \(y\mid x\sim Normal(\beta_0+\beta_1x_1+\dots+\beta_kx_k,\;\sigma^2)\). A1–A6 are the <b>Classical Linear Model (CLM)</b> assumptions. (Normality is often unrealistic; large samples let us drop it later.)</p>
<p><b>Theorem:</b> under CLM,</p>
\[ \hat\beta_j\mid X\sim N\big(\beta_j,\,Var(\hat\beta_j)\big),\qquad \frac{\hat\beta_j-\beta_j}{sd(\hat\beta_j)}\,\Big|\,X\sim N(0,1),\qquad sd(\hat\beta_j)^2=\frac{\sigma^2}{(1-R_j^2)SST_j} \]
<p>because \(\hat\beta_j\) is a linear combination of the normal errors.</p>` },
      { id: 'dists', title: 'Chi-squared, t and F distributions', html: R`
<ul><li><b>Chi-squared</b> \(\chi^2_m\): distribution of the sum of m squared independent standard normals, e.g. \(Z_1^2+Z_2^2+Z_3^2\sim\chi^2_3\). m = degrees of freedom.</li>
<li><b>Student t</b>: \(t_m\equiv Z/\sqrt{W/m}\) with Z ~ N(0,1), W ~ \(\chi^2_m\), independent. For m ≥ 30 it is well approximated by N(0,1); \(t_\infty=N(0,1)\). It has fatter tails than the normal for small m.</li>
<li><b>F</b>: \(F_{m,n}\equiv\dfrac{W/m}{V/n}\) with W ~ \(\chi^2_m\), V ~ \(\chi^2_n\), independent. Special case: when n is large, \(F_{m,\infty}\) is the distribution of \(W/m\).</li></ul>
<div data-viz="chi2"></div>` },
      { id: 'ttest', title: 'The t test', html: R`
<p>Under CLM, because σ² must be estimated by \(\hat\sigma^2\):</p>
\[ \frac{\hat\beta_j-\beta_j}{se(\hat\beta_j)}\sim t_{n-k-1},\qquad se(\hat\beta_j)^2=\frac{\hat\sigma^2}{(1-R_j^2)SST_j} \]
<p>Note the degrees of freedom \(n-k-1\). To test \(H_0:\beta_j=0\) form the <b>t statistic</b> \(t_{\hat\beta_j}\equiv\hat\beta_j/se(\hat\beta_j)\) and compare it with a <b>critical value</b> c.</p>
<p><b>Significance level α</b> = probability of rejecting H₀ when it is true (Type I error), e.g. 5%.</p>
<table class="tbl"><thead><tr><th>Alternative</th><th>Critical value</th><th>Reject H₀ if</th></tr></thead><tbody>
<tr><td>\(H_1:\beta_j&gt;0\) (one-sided)</td><td>c = (1 − α) percentile of \(t_{n-k-1}\)</td><td>\(t&gt;c\)</td></tr>
<tr><td>\(H_1:\beta_j&lt;0\) (one-sided)</td><td>same c</td><td>\(t&lt;-c\)</td></tr>
<tr><td>\(H_1:\beta_j\neq0\) (two-sided)</td><td>c = (1 − α/2) percentile</td><td>\(|t|&gt;c\)</td></tr></tbody></table>
<p>Unless stated otherwise the alternative is <b>two-sided</b>. If we reject, “\(x_j\) is <b>statistically significant</b> at the α level”; otherwise “statistically insignificant”. For a two-sided test at α = 5% with large df, c = 1.96. If the t statistic does not exceed c we say we <b>“fail to reject”</b> H₀, never “accept”.</p>
<p><b>Other hypotheses</b> \(H_0:\beta_j=a_j\):</p>
\[ t=\frac{\hat\beta_j-a_j}{se(\hat\beta_j)}\qquad(a_j=0\text{ for the standard test}) \]
<div class="callout note"><b>Common critical values</b> (large df): two-sided 10% → 1.645, 5% → 1.96, 1% → 2.576; one-sided 10% → 1.282, 5% → 1.645, 1% → 2.326.</div>
<div data-viz="ttest"></div>` },
      { id: 'ci', title: 'Confidence intervals', html: R`
<p>Using the same critical value as a two-sided test:</p>
\[ P\Big(-t_{\alpha/2,n-k-1}\le\frac{\hat\beta_j-\beta_j}{se(\hat\beta_j)}\le t_{\alpha/2,n-k-1}\Big)=P\big(\hat\beta_j-t_{\alpha/2}se\le\beta_j\le\hat\beta_j+t_{\alpha/2}se\big)=1-\alpha \]
<p>so the \((1-\alpha)\) confidence interval is</p>
\[ \hat\beta_j\pm t_{\alpha/2,\,n-k-1}\cdot se(\hat\beta_j) \]
<p>where \(t_{\alpha/2,n-k-1}\) is the \((1-\alpha/2)\) percentile of \(t_{n-k-1}\). <b>Link to testing:</b> \(H_0:\beta_j=a_j\) is rejected at level α (two-sided) exactly when \(a_j\) lies outside the \((1-\alpha)\) CI.</p>
<div data-viz="ci"></div>` },
      { id: 'pvalue', title: 'p-values', html: R`
<p>Instead of a fixed α ask: <b>what is the smallest significance level at which the null would be rejected?</b> For a two-sided test:</p>
\[ p\text{-value}=P\big(|T|&gt;|t_{\hat\beta_j}|\big) \]
<p>Compute the t statistic and look up its percentile in the appropriate t distribution. The p-value is the probability of observing a t statistic as extreme as the one we got <b>if the null were true</b>. Small p-value ⇒ evidence against H₀; reject when p &lt; α. (It is <em>not</em> the probability that H₀ is true.) Stata reports two-sided p-values for \(H_0:\beta_j=0\) in the column P&gt;|t|.</p>` },
      { id: 'texample', title: 'Example: class size and test scores', html: R`
\[ \widehat{TestScore}=\underset{(8.7)}{686.0}-\underset{(0.43)}{1.10}\,STR-\underset{(0.031)}{0.650}\,PctEL \]
<p>Can we reject that the student–teacher ratio has no effect, controlling for % English learners? \(t=-1.10/0.43=-2.56\); \(|t|&gt;1.96\) ⇒ reject at 5% (two-sided p ≈ 0.01). Reducing class size appears to improve scores.</p>
<p><b>Is it causal?</b> Omitted characteristics correlated with STR could be picked up by its coefficient (OVB). Adding expenditure per pupil (Expn, $000):</p>
\[ \widehat{TestScore}=\underset{(15.5)}{649.6}-\underset{(0.48)}{0.29}\,STR+\underset{(1.59)}{3.87}\,Expn-\underset{(0.032)}{0.656}\,PctEL \]
<p>Now \(t_{STR}=-0.29/0.48=-0.60\): <b>no evidence</b> that hiring more teachers improves scores, holding spending constant. Why? Holding Expn fixed, lowering STR means paying for teachers by cutting other spending; and STR and Expn are correlated, which inflates se(β̂_STR). \(t_{Expn}=3.87/1.59=2.43\) is significant at 5%. The “angry taxpayer” claims <b>both</b> coefficients are 0: a joint hypothesis needing an F test (below).</p>` },
      { id: 'lincomb', title: 'Testing a single linear combination', html: R`
<p>Hypotheses like \(H_0:\beta_1=\beta_2\) or \(\beta_1+\beta_2=1\) involve one restriction on several parameters. The slides pose the question (“how do we do?”) without the derivation; the standard approach (Wooldridge 4.4) is:</p>
\[ t=\frac{\hat\beta_1-\hat\beta_2}{se(\hat\beta_1-\hat\beta_2)},\qquad se(\hat\beta_1-\hat\beta_2)=\sqrt{se(\hat\beta_1)^2+se(\hat\beta_2)^2-2\,\widehat{Cov}(\hat\beta_1,\hat\beta_2)} \]
<p>or equivalently reparametrize (define \(\theta=\beta_1-\beta_2\), substitute \(\beta_1=\theta+\beta_2\)) so that θ appears as one coefficient, or run an F test with one restriction (Stata: <code>test x1=x2</code>). A one-restriction F equals \(t^2\).</p>` },
      { id: 'ftest', title: 'F tests: multiple linear restrictions', html: R`
<p>To test <b>jointly</b> \(H_0:\beta_{k-q+1}=0,\dots,\beta_k=0\) (q <b>exclusion restrictions</b>) against \(H_1\): H₀ is not true (at least one is nonzero), we cannot just check each t statistic separately: we want to know whether the q parameters are <em>jointly</em> significant. Variables can be jointly significant even when none is individually significant (e.g. when they are highly correlated), and individual t tests do not control the overall error rate.</p>
<div class="callout warn">Slide 42 phrases the answer as “it is impossible be individually significant at that level”, which appears garbled. The point is that joint significance and individual significance are different questions.</div>
<p>Estimate the <b>restricted</b> model (without the q variables) and the <b>unrestricted</b> model (all x’s):</p>
\[ F\equiv\frac{(SSR_r-SSR_{ur})/q}{SSR_{ur}/(n-k-1)}\;\sim\;F_{q,\,n-k-1}\text{ under }H_0 \]
<ul><li>F ≥ 0 always (dropping variables cannot lower SSR); it measures the relative increase in SSR from imposing the restrictions.</li>
<li>q = number of restrictions = \(df_r-df_{ur}\) (numerator df); \(n-k-1=df_{ur}\) (denominator df).</li>
<li>Reject H₀ at level α if F &gt; c, the \((1-\alpha)\) percentile of \(F_{q,n-k-1}\).</li></ul>
<p><b>R² form</b> (same dependent variable in both models), using \(SSR=SST(1-R^2)\):</p>
\[ F=\frac{(R^2_{ur}-R^2_r)/q}{(1-R^2_{ur})/(n-k-1)} \]
<p><b>Overall significance</b> \(H_0:\beta_1=\dots=\beta_k=0\): the restricted model has only an intercept (R² = 0), so</p>
\[ F=\frac{R^2/k}{(1-R^2)/(n-k-1)} \]
<p><b>General linear restrictions:</b> the same SSR-form F works for any set of linear restrictions: estimate unrestricted and restricted models and compare SSRs. p-value = P(F &gt; observed F). With one exclusion restriction, \(F_{1,n-k-1}=(t_{n-k-1})^2\) and the p-values coincide.</p>
<div data-viz="ftest"></div>` },
      { id: 'fexample', title: 'Example: F test of STR and Expn; vote1.dta', html: R`
<p><b>Test scores (slides 50–52).</b> Unrestricted (STR, Expn, PctEL): \(R^2_{ur}=0.4366\), n = 420, k = 3. Restricted: \(\widehat{TestScore}=664.7-0.671PctEL\), \(R^2_r=0.4149\). q = 2:</p>
\[ F=\frac{(0.4366-0.4149)/2}{(1-0.4366)/(420-3-1)}=\frac{0.01085}{0.0013543}=8.01 \]
<p>8.01 exceeds the 1% critical value of \(F_{2,\infty}\) (4.61) ⇒ reject the taxpayer’s hypothesis that <em>neither</em> STR <em>nor</em> Expn affects test scores (holding PctEL constant), even though STR alone was insignificant.</p>
<p><b>vote1.dta (slide 54).</b> <code>reg voteA lexpendA lexpendB prtystrA</code>, n = 173:</p>
<table class="tbl"><thead><tr><th>voteA</th><th>Coef.</th><th>Std. Err.</th><th>t</th><th>P&gt;|t|</th><th>95% CI</th></tr></thead><tbody>
<tr><td>lexpendA</td><td>6.083316</td><td>0.38215</td><td>15.92</td><td>0.000</td><td>[5.3289, 6.8377]</td></tr>
<tr><td>lexpendB</td><td>−6.615417</td><td>0.3788203</td><td>−17.46</td><td>0.000</td><td>[−7.3632, −5.8676]</td></tr>
<tr><td>prtystrA</td><td>0.1519574</td><td>0.0620181</td><td>2.45</td><td>0.015</td><td>[0.0295, 0.2744]</td></tr>
<tr><td>_cons</td><td>45.07893</td><td>3.926305</td><td>11.48</td><td>0.000</td><td>[37.328, 52.830]</td></tr></tbody></table>
<p>SS Model 38405.11 (3 df), Residual 10052.14 (169 df), Total 48457.25 (172 df); F(3,169) = 215.23, R² = 0.7926, adj. R² = 0.7889, Root MSE = 7.7123.</p>
<ul><li>Check: R² = 38405.11/48457.25 = 0.7926; Root MSE = √(10052.14/169) = √59.48 = 7.712 = σ̂.</li>
<li><code>test lexpendA=1</code>: F(1,169) = 176.94, p = 0.0000. Indeed t = (6.0833 − 1)/0.38215 = 13.30 and t² = 176.9.</li>
<li><code>test lexpendA+lexpendB=0</code>: F(1,169) = 1.00, p = 0.3196 ⇒ fail to reject that a 1% increase in A’s spending and a 1% increase in B’s spending have equal and opposite effects.</li>
<li>Interpretation (level-log): a 1% increase in A’s expenditure raises A’s vote share by about 6.08/100 = 0.061 percentage points.</li></ul>` },
      { id: 'mc', title: 'About multicollinearity; reporting results', html: R`
<p><b>Perfect multicollinearity</b>: exact linear relationships among the x’s (OLS fails). With <b>high</b> multicollinearity: is OLS biased? <b>No</b>. Is it inefficient? It is still BLUE, but the variances are large:</p>
\[ sd(\hat\beta_j)^2=\frac{\sigma^2}{(1-R_j^2)SST_j} \]
<p>If \(x_j\) is largely explained by the other x’s, its sd becomes very large and its t statistic very low.</p>
<p><b>Detection: variance inflation factor</b> \(VIF_j=\dfrac{1}{1-R_j^2}\). Common rule: VIF &gt; 5 ⇒ multicollinearity is high. Stata: <code>estat vif</code>.</p>
<p><b>Reporting regression results:</b> report the estimated OLS coefficients and interpret those for the key variables; report the standard errors; report R² and the number of observations.</p>
<p><b>Language:</b> when H₀ is rejected, “we reject H₀ at the α level”; when not, “we fail to reject H₀ at the α level”, not “H₀ is accepted”.</p>` },
      { id: 'consistency', title: 'OLS asymptotics: consistency', html: R`
<p>With A6 we derived <b>exact</b> sampling distributions. If the errors are not normal, the t statistic is not exactly t and F is not exactly F for any sample size. We therefore study <b>large-sample (asymptotic) properties</b>. Key finding: even without normality, t and F statistics have <b>approximately</b> t and F distributions in large samples.</p>
<p><b>Consistency:</b> not all useful estimators are unbiased; we may settle for <b>consistent</b> ones, whose sampling distribution collapses to the parameter value as \(n\to\infty\) (\(\hat\theta\xrightarrow{p}\theta\)). Consistency is a minimal requirement (Granger: “if you can’t get it right as n goes to infinity, you shouldn’t be in this business”). Unbiased: \(E(\hat\theta)=\theta\); consistent: \(\text{plim}\,\hat\theta=\theta\). The tool is the LLN (Chapter 4).</p>
<p><b>A weaker assumption A3′</b> suffices for consistency: \(E(u)=0\) and \(Cov(x_j,u)=0\) for j = 1,…,k (i.e. \(E(x_ju)=0\)), zero mean and zero correlation instead of zero conditional mean. Without it, OLS is <b>biased and inconsistent</b>, and inconsistency is a large-sample problem that <b>does not go away by adding data</b>.</p>` },
      { id: 'asymnorm', title: 'Asymptotic normality and large-sample inference', html: R`
<p>Exact normality came from assuming normal errors (so y | x is normal). This often fails: clearly skewed variables (wages, arrests, savings) can’t be normal. But <b>normality is not needed for OLS to be BLUE</b>, only for exact inference. By the <b>CLT</b>, OLS estimators are <b>asymptotically normal</b>. Under the Gauss–Markov assumptions (no normality):</p>
<ol><li>\(\sqrt n(\hat\beta_j-\beta_j)\xrightarrow{d}Normal(0,\sigma^2/a_j^2)\) for some \(a_j^2\);</li>
<li>\(\hat\sigma^2\) is a consistent estimator of \(\sigma^2\);</li>
<li>\((\hat\beta_j-\beta_j)/se(\hat\beta_j)\xrightarrow{d}Normal(0,1)\), with \(se(\hat\beta_j)=\hat\sigma/\sqrt{SST_j(1-R_j^2)}\).</li></ol>
<p>Because \(t_{n-k-1}\) approaches the normal for large df, \((\hat\beta_j-\beta_j)/se(\hat\beta_j)\overset{a}{\sim}t_{n-k-1}\): we carry out t and F tests <b>exactly as before</b>, with large-sample justification. Such se’s are “asymptotic standard errors” and t’s “asymptotic t statistics”.</p>
<p><b>How large?</b> No general prescription. Some say n = 30 is satisfactory, but this cannot be sufficient for all error distributions; more observations may be necessary.</p>
<p><b>Asymptotic efficiency:</b> OLS is asymptotically efficient in large samples under A1–A5. A1–A5 make t/F approximately valid without A6. But remember <b>homoskedasticity</b>: if Var(y|x) is not constant, the usual t statistics are invalid <em>no matter how large the sample</em> (Chapter 10).</p>` }
    ],
    definitions: [
      ['CLM assumptions', 'Gauss–Markov A1–A5 plus A6: u | x ~ Normal(0, σ²).'],
      ['Null hypothesis H₀', 'The maintained hypothesis being tested, e.g. βⱼ = 0.'],
      ['Alternative hypothesis H₁', 'One-sided (βⱼ > 0 or < 0) or two-sided (βⱼ ≠ 0).'],
      ['Significance level α', 'Probability of rejecting H₀ when it is true (Type I error).'],
      ['Critical value', 'Cut-off from the null distribution beyond which H₀ is rejected.'],
      ['t statistic', '(β̂ⱼ − aⱼ)/se(β̂ⱼ); t_{n−k−1} under CLM and H₀.'],
      ['p-value', 'Smallest significance level at which H₀ would be rejected; probability of a statistic at least as extreme under H₀.'],
      ['Confidence interval', 'β̂ⱼ ± c·se(β̂ⱼ); covers βⱼ in (1 − α) of repeated samples.'],
      ['Exclusion restrictions', 'H₀ that a group of coefficients are all zero.'],
      ['F statistic', '[(SSR_r − SSR_ur)/q]/[SSR_ur/(n − k − 1)].'],
      ['Overall significance', 'H₀: all slope coefficients = 0; F = (R²/k)/[(1 − R²)/(n − k − 1)].'],
      ['VIF', '1/(1 − Rⱼ²); > 5 signals high multicollinearity.'],
      ['Consistency', 'Estimator converges in probability to the true parameter as n → ∞.'],
      ['A3′', 'E(u) = 0 and Cov(xⱼ, u) = 0: weaker than zero conditional mean; sufficient for consistency.'],
      ['Asymptotic normality', 'Standardized β̂ⱼ is approximately N(0,1) in large samples (CLT), without normal errors.']
    ],
    formulas: [
      { name: 't statistic', tex: R`t=\frac{\hat\beta_j-a_j}{se(\hat\beta_j)}\sim t_{n-k-1}`, explain: 'Under CLM and H₀: βⱼ = aⱼ.' },
      { name: 'Confidence interval', tex: R`\hat\beta_j\pm t_{\alpha/2,\,n-k-1}\,se(\hat\beta_j)`, explain: 'Reject H₀: βⱼ = a two-sided iff a lies outside.' },
      { name: 'Two-sided p-value', tex: R`p=P(|T|>|t|)=2[1-F_t(|t|)]`, explain: 'Reject if p < α.' },
      { name: 'F statistic (SSR form)', tex: R`F=\frac{(SSR_r-SSR_{ur})/q}{SSR_{ur}/(n-k-1)}\sim F_{q,n-k-1}`, explain: 'Restricted vs unrestricted model.' },
      { name: 'F statistic (R² form)', tex: R`F=\frac{(R^2_{ur}-R^2_r)/q}{(1-R^2_{ur})/(n-k-1)}`, explain: 'Requires the same dependent variable in both models.' },
      { name: 'Overall significance F', tex: R`F=\frac{R^2/k}{(1-R^2)/(n-k-1)}`, explain: 'H₀: β₁ = … = β_k = 0.' },
      { name: 'F and t', tex: R`F_{1,n-k-1}=t_{n-k-1}^2`, explain: 'One restriction: same p-value.' },
      { name: 't distribution', tex: R`t_m=\frac{Z}{\sqrt{W/m}}`, explain: 'Z ~ N(0,1), W ~ χ²ₘ independent.' },
      { name: 'F distribution', tex: R`F_{m,n}=\frac{W/m}{V/n}`, explain: 'W ~ χ²ₘ, V ~ χ²ₙ independent.' },
      { name: 'VIF', tex: R`VIF_j=\frac{1}{1-R_j^2}`, explain: 'Rule of thumb: > 5 is high.' },
      { name: 'Asymptotic normality', tex: R`\frac{\hat\beta_j-\beta_j}{se(\hat\beta_j)}\overset{a}{\sim}N(0,1)`, explain: 'Under A1–A5, no normality needed.' }
    ],
    examples: [
      { title: 'F test for STR and Expn (slides 50–52)', src: 'slides', problem: R`\(R^2_{ur}=0.4366\), \(R^2_r=0.4149\), n = 420, k = 3, q = 2.`, solution: R`<p>\(F=\frac{0.0217/2}{0.5634/416}=8.01\) &gt; 4.61 (1% critical value of \(F_{2,\infty}\)) ⇒ reject H₀: β_STR = β_Expn = 0.</p>` },
      { title: 'Confidence interval and test for STR', src: 'own', problem: R`β̂_STR = −1.10, se = 0.43, n = 420, k = 2. Build a 95% CI and test H₀: β = 0 and H₀: β = −1.`, solution: R`<p>df = 417, c ≈ 1.966. CI: −1.10 ± 1.966(0.43) = [−1.945, −0.255]. 0 is outside ⇒ reject β = 0 at 5%. −1 is inside ⇒ fail to reject β = −1: t = (−1.10 + 1)/0.43 = −0.23.</p>` },
      { title: 'Overall significance from R²', src: 'own', problem: 'n = 100, k = 4, R² = 0.20. Test overall significance at 5% (F₄,₉₅ critical value ≈ 2.47).', solution: R`<p>\(F=\frac{0.20/4}{0.80/95}=\frac{0.05}{0.008421}=5.94\) &gt; 2.47 ⇒ reject: the regressors are jointly significant.</p>` },
      { title: 'One-sided test', src: 'own', problem: 'β̂ = 0.041, se = 0.026, n − k − 1 = 60. Test H₀: β = 0 vs H₁: β > 0 at 5% (c = 1.671).', solution: R`<p>t = 1.58 &lt; 1.671 ⇒ fail to reject at 5% (one-sided p ≈ 0.06). At 10% (c = 1.296) we would reject.</p>` }
    ],
    practice: [
      { q: R`β̂ = 2.4, se = 1.1, df = 200. Two-sided test of H₀: β = 0 at 5%? 95% CI?`, a: R`t = 2.18 > 1.97 ⇒ reject. CI = 2.4 ± 1.972(1.1) = [0.231, 4.569].` },
      { q: R`SSR_r = 510, SSR_ur = 480, q = 3, n = 120, k = 6. Compute F.`, a: R`F = (30/3)/(480/113) = 10/4.248 = 2.354.` },
      { q: 'A p-value is 0.03. At which conventional levels do you reject H₀?', a: 'Reject at 5% and 10%, fail to reject at 1%.' },
      { q: 'Why can’t we test β₃ = β₄ = 0 using two separate t tests?', a: 'The question is joint. Individual t tests ignore the correlation between β̂₃ and β̂₄ and do not control the joint error rate; with collinear regressors both may be individually insignificant but jointly significant. Use the F test.' },
      { q: 'If u is not normal, are the usual t tests useless?', a: 'No. Under A1–A5, by the CLT the t statistic is approximately normal/t in large samples, so the usual tests are asymptotically valid. (But if homoskedasticity fails, the usual standard errors are invalid even in large samples.)' },
      { q: 'What does “OLS is inconsistent” mean, and what causes it?', a: 'The estimator does not converge to the true β even as n → ∞. It happens when A3′ fails: some xⱼ is correlated with u (e.g. omitted variable). More data does not fix it.' }
    ],
    mistakes: [
      'Saying “accept H₀” instead of “fail to reject H₀”.',
      'Interpreting the p-value as the probability that H₀ is true.',
      'Using the one-sided critical value for a two-sided test (or vice versa).',
      'Using the R²-form F when the dependent variable differs between models (e.g. y vs ln y).',
      'Concluding variables are irrelevant because each t is insignificant, without a joint F test.',
      'Forgetting df = n − k − 1.',
      'Believing normal errors are needed for OLS to be unbiased or BLUE (only for exact small-sample inference).'
    ],
    summary: R`<p>Under the CLM assumptions, \((\hat\beta_j-\beta_j)/se(\hat\beta_j)\sim t_{n-k-1}\), giving t tests, confidence intervals \(\hat\beta_j\pm c\cdot se\) and p-values. Joint hypotheses use \(F=[(SSR_r-SSR_{ur})/q]/[SSR_{ur}/(n-k-1)]\) or its R² form. Multicollinearity inflates standard errors (VIF). In large samples OLS is consistent (under A3′) and asymptotically normal, so the same t and F procedures are valid without normality, but not without homoskedasticity.</p>`,
    memorize: [R`\(t=(\hat\beta_j-a_j)/se\sim t_{n-k-1}\)`, 'Two-sided 5%: |t| > 1.96 (large df)', R`CI: \(\hat\beta_j\pm t_{\alpha/2}se\)`, R`\(F=\frac{(SSR_r-SSR_{ur})/q}{SSR_{ur}/(n-k-1)}\) or R² form`, R`Overall: \(F=\frac{R^2/k}{(1-R^2)/(n-k-1)}\)`, 'F₁ = t²', 'VIF = 1/(1−Rⱼ²) > 5 high', 'A3′: E(u)=0, Cov(xⱼ,u)=0 ⇒ consistent', '“fail to reject”, never “accept”']
  });

  /* ===================================================== CHAPTER 10 */
  C.chapters.push({
    id: 'ch10', num: 10, title: 'Heteroskedasticity, Robust Standard Errors and WLS', short: 'Heteroskedasticity',
    lecture: 'Lecture 10 file (outline lecture 11)', files: ['ecmt-lec10.pdf'], keyConcepts: [17, 18],
    overview: R`<p>The homoskedasticity assumption A5, \(Var(u\mid x)=\sigma^2\), often fails: e.g. savings vary much more among high-income families. This chapter explains what <b>conditional heteroskedasticity</b> does to OLS (still unbiased and consistent, but standard errors and t/F tests are invalid, and OLS is no longer efficient), how to fix inference with <b>heteroskedasticity-robust (White) standard errors</b>, and how to regain efficiency with <b>weighted least squares (WLS)</b> when the form of the heteroskedasticity is known.</p>`,
    objectives: [
      'Define conditional heteroskedasticity and give an economic example.',
      'State the consequences for OLS: unbiased/consistent, but usual SEs biased and OLS not BLUE.',
      'Derive the heteroskedasticity-robust variance of β̂₁ and state White’s estimator.',
      'Build robust t statistics; know that robust F (Wald) tests exist.',
      'Derive the WLS transformation when Var(u|x) = σ²h(x).',
      'Apply WLS to averaged (group-level) data and to the LPM; know its pitfalls.',
      'Compare robust SEs and WLS: advantages, disadvantages, recommendation.'
    ],
    sections: [
      { id: 'what', title: 'What is conditional heteroskedasticity?', html: R`
<p>Gauss–Markov A1–A5 make OLS BLUE. A5 (conditional homoskedasticity) says that, conditional on the regressors, the variance of the unobserved error is constant: \(Var(u_i\mid x_{i1},\dots,x_{ik})=\sigma^2\). If instead the variance differs with the x’s, the errors are <b>conditionally heteroskedastic</b>:</p>
\[ Var(u_i\mid x_{i1},\dots,x_{ik})=\sigma_i^2\neq\text{const.} \]
<div class="callout warn"><b>Notation (Lecture 10, slide 3).</b> A5 is written there as \(Var(u\mid x_1,\dots,x_k)=\sigma^2I\). The identity matrix \(I\) belongs to the matrix form \(Var(\mathbf u\mid X)=\sigma^2I_n\) (all n errors). For a single error, as in the rest of the course, the statement is \(Var(u\mid x)=\sigma^2\).</div>
<p><b>Example:</b> \(saving=\beta_0+\beta_1inc+\text{other factors}+u\). Low-income families have similar saving patterns (little room to save), high-income families very different ones, so \(Var(u)\) may increase with income.</p>
<div data-viz="hetero"></div>` },
      { id: 'consequences', title: 'Consequences for OLS', html: R`
<ul><li>OLS is still <b>unbiased and consistent</b> (A1–A4 don’t involve the variance).</li>
<li>The usual <b>standard errors are biased</b> (the formula \(\sigma^2/SST_x\) is wrong), so the usual t and F statistics do not have t and F distributions, not even in large samples.</li>
<li>OLS is <b>no longer BLUE</b>: it is not efficient (a better linear unbiased estimator exists, WLS/GLS).</li></ul>` },
      { id: 'robust', title: 'Heteroskedasticity-robust variance (White, 1980)', html: R`
<p>Simple regression \(y_i=\beta_0+\beta_1x_i+u_i\) with A1–A4 and \(Var(u_i\mid x_i)=\sigma_i^2\). Write</p>
\[ \hat\beta_1=\beta_1+\frac{\sum_{i=1}^n(x_i-\bar x)u_i}{\sum_{i=1}^n(x_i-\bar x)^2} \]
<p>Conditioning on the x’s (same argument as in Chapter 5):</p>
\[ Var(\hat\beta_1)=\frac{\sum_{i=1}^n(x_i-\bar x)^2\sigma_i^2}{SST_x^2},\qquad SST_x=\sum(x_i-\bar x)^2 \]
<p>When \(\sigma_i^2=\sigma^2\) for all i this reduces to the usual \(\sigma^2/SST_x\); otherwise the usual formula is <b>no longer valid</b>. White showed that replacing \(\sigma_i^2\) with the squared OLS residuals gives a valid estimator:</p>
\[ \widehat{Var}(\hat\beta_1)=\frac{\sum_{i=1}^n(x_i-\bar x)^2\hat u_i^2}{SST_x^2} \]
<p>valid for heteroskedasticity of <b>any form (including homoskedasticity)</b>. In multiple regression:</p>
\[ \widehat{Var}(\hat\beta_j)=\frac{\sum_{i=1}^n\hat r_{ij}^2\hat u_i^2}{SSR_j^2} \]
<p>where \(\hat r_{ij}\) is the i-th residual from regressing \(x_j\) on all other regressors and \(SSR_j\) is the SSR of that regression (note the partialling-out structure). Its square root is the <b>heteroskedasticity-robust standard error</b> (White / Huber–White standard error). Sometimes it is multiplied by \(n/(n-k-1)\) as a degrees-of-freedom correction that improves finite-sample performance. Stata: <code>reg y x1 x2, robust</code>.</p>` },
      { id: 'robustt', title: 'Robust t and F statistics', html: R`
\[ t=\frac{\text{estimate}-\text{hypothesized value}}{\text{standard error}} \]
<p>The only difference between the usual and the robust t statistic is <b>how the standard error in the denominator is computed</b>.</p>
<p><b>Example (slide 16), usual SE in ( ), robust SE in [ ]</b>, n = 526, R² = 0.461:</p>
\[ \widehat{\log wage}=\underset{(.100)[.109]}{.321}+\underset{(.055)[.057]}{.213}\,marrmale-\underset{(.058)[.058]}{.198}\,marrfem-\underset{(.056)[.057]}{.110}\,singfem+\underset{(.0067)[.0074]}{.0789}\,educ+\underset{(.0052)[.0051]}{.0268}\,exper-\underset{(.00011)[.00011]}{.00054}\,exper^2+\underset{(.0068)[.0069]}{.0291}\,tenure-\underset{(.00023)[.00024]}{.00053}\,tenure^2 \]
<ul><li>Robust SEs can be <b>larger or smaller</b> than usual ones (exper: .0051 &lt; .0052; educ: .0074 &gt; .0067); we don’t know ahead of time. Empirically they are often larger.</li>
<li>E.g. educ: usual t = .0789/.0067 = 11.8, robust t = .0789/.0074 = 10.7: no important conclusion is overturned here (common in practice, but in other cases differences are much larger).</li>
<li>We do not know whether heteroskedasticity is even present in the population model.</li></ul>
<p><b>Caveats:</b> robust SEs and t statistics are justified only as the sample size becomes large; in small samples their distribution may not be close to t. In large samples we can always report only robust SEs, and this practice is increasingly common.</p>
<p><b>Robust F:</b> joint hypotheses (e.g. \(H_0:\beta_3=\beta_4=0\)) can be tested with a heteroskedasticity-robust F, also called a robust <b>Wald test</b>. It has no simple form; Stata computes it (<code>test</code> after <code>reg …, robust</code>).</p>` },
      { id: 'wls', title: 'Weighted least squares (WLS)', html: R`
<p>Robust SEs fix inference, but if we know something about the <b>form</b> of heteroskedasticity we can obtain <b>more efficient</b> estimates than OLS by transforming the model into one with homoskedastic errors.</p>
<p><b>Heteroskedasticity known up to a multiplicative constant:</b></p>
\[ Var(u_i\mid x_i)=\sigma^2h(x_i)=\sigma^2h_i,\qquad h_i&gt;0\text{ known},\;\sigma^2\text{ unknown} \]
<p>Example: \(saving_i=\beta_0+\beta_1inc_i+u_i\), \(Var(u_i\mid inc_i)=\sigma^2inc_i\), so \(h(x)=inc\): the error variance is proportional to income.</p>
<p><b>Transformation.</b> Since \(Var(u_i\mid x_i)=E(u_i^2\mid x_i)=\sigma^2h_i\), the variance of \(u_i/\sqrt{h_i}\) is</p>
\[ E\big[(u_i/\sqrt{h_i})^2\big]=E(u_i^2)/h_i=(\sigma^2h_i)/h_i=\sigma^2 \]
<p>Divide the whole equation by \(\sqrt{h_i}\):</p>
\[ \frac{y_i}{\sqrt{h_i}}=\beta_0\frac{1}{\sqrt{h_i}}+\beta_1\frac{x_{i1}}{\sqrt{h_i}}+\dots+\beta_k\frac{x_{ik}}{\sqrt{h_i}}+\frac{u_i}{\sqrt{h_i}}\quad\Longleftrightarrow\quad y_i^*=\beta_0x_{i0}^*+\beta_1x_{i1}^*+\dots+\beta_kx_{ik}^*+u_i^* \]
<p>with \(x_{i0}^*=1/\sqrt{h_i}\) (no ordinary intercept!). If the original equation satisfies A1–A4, the transformed one satisfies <b>all five</b> Gauss–Markov assumptions, so OLS on it is BLUE. The slope parameters keep their original interpretation (the transformation is just a rescaling of each observation). These estimators \(\beta_j^*\) are <b>generalized least squares (GLS)</b> estimators; GLS for heteroskedasticity is called <b>WLS</b> because it minimizes the <b>weighted</b> sum of squared residuals with weights \(1/h_i\):</p>
\[ \min\sum_i\Big(\frac{y_i}{\sqrt{h_i}}-\beta_0\frac{1}{\sqrt{h_i}}-\dots-\beta_k\frac{x_{ik}}{\sqrt{h_i}}\Big)^2=\min\sum_i\frac{(y_i-\beta_0-\beta_1x_{i1}-\dots-\beta_kx_{ik})^2}{h_i} \]
<p>Observations with larger error variance get less weight. Stata: <code>reg y x [aw=1/h]</code>.</p>
<div data-viz="wls"></div>` },
      { id: 'avg', title: 'WLS on average (group-level) data', html: R`
<p>The choice of weights usually has some arbitrariness, but with <b>averaged data</b> the weights arise naturally. Individual model: \(crime_{ic}=\beta_0+\beta_1edu_{ic}+\beta_2age_{ic}+u_{ic}\) for person i in city c. If only city averages are available:</p>
\[ \overline{crime}_c=\beta_0+\beta_1\overline{edu}_c+\beta_2\overline{age}_c+\bar u_c,\qquad \bar u_c=m_c^{-1}\sum_{i=1}^{m_c}u_{ic} \]
<p>where \(m_c\) = city population (known). If \(Var(u_{ic})=\sigma^2\) and errors are uncorrelated within a city, then</p>
\[ Var(\bar u_c)=\sigma^2/m_c\quad\Rightarrow\quad h_c=1/m_c \]
<p>The city-level equation is heteroskedastic in a known way; the most efficient procedure is WLS with weights \(1/h_c=m_c\): <b>larger cities receive more weight</b>.</p>` },
      { id: 'lpm', title: 'The LPM revisited', html: R`
<p>With a binary y, the model must contain heteroskedasticity: \(Var(y\mid x)=p(x)[1-p(x)]\), where \(p(x)=\beta_0+\beta_1x_1+\dots+\beta_kx_k\) is the response probability \(P(y=1\mid x)\). Simplest fix: OLS + robust SEs (ignores the known form). OLS is inefficient in the LPM, so WLS seems natural, with estimated variances</p>
\[ \hat h_i=\hat y_i(1-\hat y_i) \]
<p>from the OLS fitted values (OLS is unbiased, so this is a sensible estimate). Hitch: fitted values may lie <b>outside [0, 1]</b>, making some \(\hat h_i\le0\), but all WLS weights must be positive. If many fitted values are outside the unit interval, abandon WLS and use OLS with robust statistics.</p>` },
      { id: 'choice', title: 'Summary: robust SE or WLS?', html: R`
<table class="tbl"><thead><tr><th></th><th>OLS + robust SE</th><th>WLS</th></tr></thead><tbody>
<tr><td>Needs the form of Var(u|x)?</td><td>No: valid for any form</td><td>Yes: h(x) must be (approximately) right</td></tr>
<tr><td>Efficiency</td><td>OLS not efficient</td><td>Efficient (BLUE) if h(x) is correct</td></tr>
<tr><td>If assumption wrong</td><td>Still valid (large n)</td><td>Still unbiased/consistent (if A1–A4 hold), but no longer efficient, and the usual WLS SEs are invalid → use robust SEs after WLS</td></tr>
<tr><td>Small samples</td><td>Robust t only approximately valid</td><td>Exact inference possible if h and normality correct</td></tr>
<tr><td>Practice</td><td>Increasingly standard, especially with large n</td><td>Natural with averaged data / known variance structure</td></tr></tbody></table>
<p>The lecture’s summary: under conditional heteroskedasticity you have two choices: (1) OLS with robust standard errors, (2) WLS. The first is increasingly popular in applied work, especially for large samples.</p>` }
    ],
    definitions: [
      ['Conditional heteroskedasticity', 'Var(u | x) varies with x: Var(uᵢ|xᵢ) = σᵢ².'],
      ['Homoskedasticity', 'Var(u | x) = σ² constant (A5).'],
      ['Heteroskedasticity-robust SE', 'SE computed from White’s formula Σr̂ᵢⱼ²ûᵢ²/SSRⱼ²; valid under any form of heteroskedasticity (large samples).'],
      ['White standard errors', 'Another name for heteroskedasticity-robust standard errors (White, 1980).'],
      ['Robust Wald test', 'Heteroskedasticity-robust F test of joint hypotheses.'],
      ['GLS', 'Generalized least squares: OLS on a transformed model with well-behaved errors.'],
      ['WLS', 'GLS for heteroskedasticity: minimizes Σûᵢ²/hᵢ (weights 1/hᵢ).'],
      ['h(x)', 'Known function with Var(u|x) = σ²h(x).']
    ],
    formulas: [
      { name: 'Heteroskedastic variance of β̂₁', tex: R`Var(\hat\beta_1)=\frac{\sum(x_i-\bar x)^2\sigma_i^2}{SST_x^2}`, explain: 'Reduces to σ²/SSTₓ under homoskedasticity.' },
      { name: 'White’s estimator (simple)', tex: R`\widehat{Var}(\hat\beta_1)=\frac{\sum(x_i-\bar x)^2\hat u_i^2}{SST_x^2}`, explain: 'Replace σᵢ² with ûᵢ².' },
      { name: 'White’s estimator (multiple)', tex: R`\widehat{Var}(\hat\beta_j)=\frac{\sum\hat r_{ij}^2\hat u_i^2}{SSR_j^2}`, explain: 'r̂ᵢⱼ: residuals of xⱼ on other regressors.' },
      { name: 'Variance model for WLS', tex: R`Var(u_i\mid x_i)=\sigma^2h_i`, explain: 'hᵢ known, σ² unknown.' },
      { name: 'WLS transformation', tex: R`\frac{y_i}{\sqrt{h_i}}=\beta_0\frac{1}{\sqrt{h_i}}+\sum_j\beta_j\frac{x_{ij}}{\sqrt{h_i}}+\frac{u_i}{\sqrt{h_i}}`, explain: 'Transformed error has variance σ².' },
      { name: 'WLS objective', tex: R`\min\sum_i\frac{(y_i-\beta_0-\beta_1x_{i1}-\dots-\beta_kx_{ik})^2}{h_i}`, explain: 'Weights 1/hᵢ.' },
      { name: 'Averaged data', tex: R`Var(\bar u_c)=\sigma^2/m_c\Rightarrow h_c=1/m_c`, explain: 'Weight = group size mᶜ.' },
      { name: 'LPM variance estimate', tex: R`\hat h_i=\hat y_i(1-\hat y_i)`, explain: 'Needs 0 < ŷᵢ < 1.' }
    ],
    examples: [
      { title: 'Robust vs usual t statistics (slide 16)', src: 'slides', problem: 'Using the log(wage) regression, compute usual and robust t statistics for educ and marrfem.', solution: R`<p>educ: 0.0789/0.0067 = 11.78 (usual), 0.0789/0.0074 = 10.66 (robust). marrfem: −0.198/0.058 = −3.41 under both. Conclusions are unchanged.</p>` },
      { title: 'Savings with Var(u|inc) = σ²inc', src: 'slides', problem: R`Write the WLS-transformed savings equation.`, solution: R`<p>Divide by \(\sqrt{inc_i}\): \(\dfrac{sav_i}{\sqrt{inc_i}}=\beta_0\dfrac{1}{\sqrt{inc_i}}+\beta_1\sqrt{inc_i}+\dfrac{u_i}{\sqrt{inc_i}}\), estimated by OLS without an intercept (equivalently weights 1/inc). The transformed error has variance σ².</p>` },
      { title: 'Assignment Q5 (food expenditure)', src: 'own', problem: R`\(foodexp_i=\beta_0+\beta_1income_i+u_i\), \(Var(u_i\mid income_i)=\sigma^2income_i\). Write the WLS equation.`, solution: R`<p>\(\dfrac{foodexp_i}{\sqrt{income_i}}=\beta_0\dfrac{1}{\sqrt{income_i}}+\beta_1\sqrt{income_i}+u_i^*\), \(Var(u_i^*)=\sigma^2\). Full discussion in Course Works → Assignment Q5.</p>` }
    ],
    practice: [
      { q: 'Under heteroskedasticity, which of these fail: (a) unbiasedness of OLS, (b) the usual se formula, (c) BLUE?', a: '(b) and (c). OLS stays unbiased and consistent; the usual SEs are biased and OLS is no longer efficient.' },
      { q: R`If Var(uᵢ|xᵢ) = σ²xᵢ², what do you divide the equation by?`, a: R`hᵢ = xᵢ², so divide by \(\sqrt{h_i}=x_i\) (assuming x > 0). Weights 1/xᵢ².` },
      { q: 'Why do larger cities get more weight in WLS with city averages?', a: 'The average error of a city with mᶜ people has variance σ²/mᶜ: bigger cities’ averages are more precise, so WLS weights them by mᶜ.' },
      { q: 'Can robust standard errors be smaller than the usual ones?', a: 'Yes, they can be larger or smaller; empirically they are often larger.' }
    ],
    mistakes: [
      'Claiming heteroskedasticity makes OLS biased.',
      'Keeping an ordinary intercept in the WLS-transformed equation (the intercept becomes the coefficient on 1/√hᵢ).',
      'Dividing by hᵢ instead of √hᵢ.',
      'Believing robust SEs are always larger.',
      'Using robust t statistics in very small samples as if exact.',
      'Running WLS in an LPM when fitted values fall outside [0, 1].'
    ],
    summary: R`<p>Heteroskedasticity leaves OLS unbiased and consistent but invalidates the usual standard errors and t/F tests, and OLS is no longer BLUE. Fix inference with White’s heteroskedasticity-robust SEs (valid for any form, in large samples). If \(Var(u\mid x)=\sigma^2h(x)\) with known h, WLS (dividing by \(\sqrt h\), weights 1/h) restores efficiency. With averaged data \(h=1/m\); in the LPM \(\hat h=\hat y(1-\hat y)\).</p>`,
    memorize: ['Hetero: OLS unbiased & consistent, SE wrong, not BLUE', R`White: \(\widehat{Var}(\hat\beta_1)=\sum(x_i-\bar x)^2\hat u_i^2/SST_x^2\)`, R`WLS: divide by \(\sqrt{h_i}\); weights \(1/h_i\)`, 'Average data: h = 1/m ⇒ weight m', R`LPM: \(\hat h=\hat y(1-\hat y)\)`, 'Robust SE: needs large n, no form assumption']
  });
})();
