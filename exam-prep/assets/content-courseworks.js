/* Course Works: original questions preserved; solutions marked by source. */
(function () {
  const R = String.raw;
  const C = window.COURSE = window.COURSE || {};

  C.courseworks = [
  /* ============================================================ CW1 */
  {
    id: 'cw1', title: 'In-class Exercise', subtitle: 'Joint distribution: employment and college graduation (South Africa)',
    file: 'Exercise1.pdf', chapters: ['ch3'],
    meta: [['Type', 'In-class exercise'], ['Topic', 'Joint, marginal and conditional distributions; independence']],
    intro: R`<p><b>Original text:</b> “The following table gives the joint probability distribution between employment status and college graduation among those either employed or looking for work (unemployed) in the working-age population of South Africa.”</p>
<table class="tbl center"><thead><tr><th></th><th>Unemployed (Y = 0)</th><th>Employed (Y = 1)</th><th>Total</th></tr></thead><tbody>
<tr><th>Non-college grads (X = 0)</th><td>0.078</td><td>0.673</td><td>0.751</td></tr>
<tr><th>College grads (X = 1)</th><td>0.042</td><td>0.207</td><td>0.249</td></tr>
<tr><th>Total</th><td>0.12</td><td>0.88</td><td>1.000</td></tr></tbody></table>
<div class="callout note">No official answers were provided. The solutions below are <b>my own</b>, using the definitions from Lecture 3 (Chapter 3).</div>`,
    tasks: [
      { id: 'a', label: 'a', question: 'Compute E(Y)', src: 'own', chapters: ['ch3'],
        solution: R`<p>Y is binary, so \(E(Y)=0\cdot P(Y=0)+1\cdot P(Y=1)=P(Y=1)\). The marginal probability of Y = 1 is the column total:</p>
\[ E(Y)=0(0.12)+1(0.88)=\mathbf{0.88} \]
<p>Interpretation: 88% of the labour force is employed (the unemployment rate is 12%).</p>`,
        practice: [{ q: 'Using the same table, compute Var(Y).', a: R`\(Var(Y)=p(1-p)=0.88(0.12)=0.1056\).` }, { q: 'Compute E(X).', a: 'E(X) = P(X = 1) = 0.249.' }] },
      { id: 'b', label: 'b', question: 'Calculate E(Y|X=1) and E(Y|X=0)', src: 'own', chapters: ['ch3'],
        solution: R`<p>Conditional distribution: \(P(Y=y\mid X=x)=P(X=x,Y=y)/P(X=x)\). For a binary Y, \(E(Y\mid X=x)=P(Y=1\mid X=x)\).</p>
\[ E(Y\mid X=1)=\frac{0.207}{0.249}=\mathbf{0.8313},\qquad E(Y\mid X=0)=\frac{0.673}{0.751}=\mathbf{0.8961} \]
<p>The employment rate is 83.1% for college graduates and 89.6% for non-graduates in this table.</p>
<p><b>Check (law of iterated expectations):</b> \(E(Y)=E(Y\mid X=0)P(X=0)+E(Y\mid X=1)P(X=1)=0.8961(0.751)+0.8313(0.249)=0.673+0.207=0.88\). ✓</p>`,
        practice: [{ q: 'Compute the unemployment rate among college graduates.', a: 'P(Y = 0 | X = 1) = 0.042/0.249 = 0.1687 (16.9%).' }, { q: 'Compute P(X = 1 | Y = 1).', a: '0.207/0.88 = 0.2352.' }] },
      { id: 'c', label: 'c', question: 'Are educational achievement and employment status independent? Explain', src: 'own', chapters: ['ch3'],
        solution: R`<p>X and Y are independent iff \(P(X=x,Y=y)=P(X=x)P(Y=y)\) for all x, y (equivalently \(P(Y=y\mid X=x)=P(Y=y)\)).</p>
<p>Check one cell: \(P(X=1)P(Y=1)=0.249\times0.88=0.2191\neq0.207=P(X=1,Y=1)\).</p>
<p>Equivalently \(E(Y\mid X=1)=0.8313\neq E(Y\mid X=0)=0.8961\neq E(Y)=0.88\). The conditional distribution of Y depends on X, so <b>they are not independent</b>.</p>
<div class="callout warn">Note: Lecture 3 writes one version of the independence condition incorrectly (see Chapter 3 flag). The correct statement is \(f_{XY}(x,y)=f_X(x)f_Y(y)\).</div>`,
        practice: [{ q: 'If X and Y were independent with the same marginals, what would P(X=0, Y=0) be?', a: '0.751 × 0.12 = 0.09012.' }, { q: 'Compute Cov(X, Y) from the table.', a: R`E(XY) = P(X=1,Y=1) = 0.207; Cov = 0.207 − 0.249(0.88) = −0.01212. Nonzero ⇒ not independent.` }] }
    ]
  },

  /* ============================================================ CW2 */
  {
    id: 'cw2', title: 'Assignment', subtitle: 'Written assignment Q1–Q8 (Econometrics, Fall 2026)',
    file: 'Assignment.pdf', chapters: ['ch5', 'ch6', 'ch8', 'ch9', 'ch10'],
    meta: [['Submit date', 'Dec 3 (10:30): passed'], ['Late penalty', '20% per hour'], ['Format', 'Printed / handwritten on A4, submitted in class'], ['Total', '100 points']],
    intro: R`<div class="callout warn"><b>Academic-integrity note.</b> The assignment states: “Prohibit using AI tools to assist in completing assignments! If it is found, it will be regarded as an invalid answer.” The due date (Dec 3) has passed. The solutions here are <b>for exam revision only</b>. They are <b>my own</b> worked solutions (no official solutions were provided), based on the lecture slides.</div>`,
    tasks: [
      { id: 'q1', label: 'Q1', points: 8, chapters: ['ch6'],
        question: R`Compared with the simple regression model, the interpretation of the OLS estimator in the multiply regression is a little tricky. Suppose that there are only two independent variables: \(y=\beta_0+\beta_1x_1+\beta_2x_2+\mu\). \(\beta_1\) (or \(\beta_2\)) is the predicted difference in y between two observations with a unit difference in \(x_1\) (or \(x_2\)), holding \(x_2\) (or \(x_1\)) constant. Formally, this statement can be also interpreted as partial effect. Please explain: 1) what is the “partialling out”? 2) what would happen if we omitted the variable \(x_2\) (entered into error term) in the regression model? [8 points]`,
        src: 'own',
        solution: R`<p><b>1) Partialling out.</b> The OLS slope on \(x_1\) can be written</p>
\[ \hat\beta_1=\frac{\sum_{i=1}^n\hat r_{i1}y_i}{\sum_{i=1}^n\hat r_{i1}^2} \]
<p>where \(\hat r_{i1}\) are the residuals from the simple regression of \(x_1\) on \(x_2\) (with an intercept). \(\hat r_{i1}\) is the part of \(x_1\) that is <b>uncorrelated with \(x_2\)</b>. So \(\hat\beta_1\) is obtained in two steps: (i) remove (“partial out”) from \(x_1\) everything that can be linearly explained by \(x_2\); (ii) regress y on what is left. Thus \(\hat\beta_1\) measures the relationship between y and \(x_1\) <em>after the effect of \(x_2\) has been netted out</em>, which is exactly why it has a ceteris paribus interpretation even though the data were not collected holding \(x_2\) fixed. (Same logic for \(\hat\beta_2\) with roles swapped.)</p>
<p><b>2) Omitting \(x_2\).</b> If we estimate \(y=\alpha_0+\alpha_1x_1+e\) with \(e=\beta_2x_2+\mu\), then</p>
\[ \tilde\beta_1=\hat\beta_1+\hat\beta_2\tilde\delta_1,\qquad E(\tilde\beta_1\mid x)=\beta_1+\beta_2\tilde\delta_1 \]
<p>where \(\tilde\delta_1\) is the slope from regressing \(x_2\) on \(x_1\). Hence:</p>
<ul><li>If \(\beta_2\neq0\) and \(x_1,x_2\) are correlated, \(x_1\) is correlated with the new error e (\(x_1\) becomes <b>endogenous</b>, A3 fails), and \(\tilde\beta_1\) is <b>biased</b> (omitted variable bias \(\beta_2\tilde\delta_1\)) and inconsistent. \(\tilde\beta_1\) then captures the effect of \(x_1\) plus part of the effect of \(x_2\).</li>
<li>Bias sign: positive if \(\beta_2\) and \(Corr(x_1,x_2)\) have the same sign, negative if opposite.</li>
<li>No bias only if \(\beta_2=0\) (x₂ irrelevant) or \(x_1,x_2\) uncorrelated (\(\tilde\delta_1=0\)).</li>
<li>Variance side: \(Var(\tilde\beta_1)=\sigma^2/SST_1\le Var(\hat\beta_1)=\sigma^2/[SST_1(1-R_1^2)]\), so the short regression is more “precise” but around the wrong value (bias–variance trade-off).</li></ul>
<p>Example from Lecture 6: omitting ability in a wage equation biases the return to education upward.</p>`,
        practice: [{ q: R`Suppose \(\hat y=2+0.4x_1+1.5x_2\) and regressing x₂ on x₁ gives slope −0.2. What is the simple-regression slope of y on x₁?`, a: R`0.4 + 1.5(−0.2) = 0.1.` }, { q: 'Explain why including x₂ can make the coefficient on x₁ less precise.', a: R`Var(β̂₁) = σ²/[SST₁(1−R₁²)]: if x₁ and x₂ are correlated, R₁² > 0 inflates the variance.` }] },

      { id: 'q2', label: 'Q2', points: 12, chapters: ['ch6'],
        question: R`The following model is used to analyze the tradeoff between time spent sleeping and working and to look at other factors affecting sleep: \(sleep=\beta_0+\beta_1totwrk+\beta_2education+\beta_3age+\mu\) where sleep and totwrk (total work) are measured in minutes per week and education and age are measured in years. [12 points]<br>1) If adults trade off sleep for work, what is the sign of \(\beta_1\)?<br>2) What signs do you think \(\beta_2\) and \(\beta_3\) will have?<br>3) What other factors might affect the time spent sleeping? Why? Are these likely to be correlated with totwrk?`,
        src: 'own',
        solution: R`<p><b>1)</b> A trade-off means more work ⇒ less sleep, holding education and age fixed: \(\boldsymbol{\beta_1&lt;0}\). (\(\beta_1\) is the minutes of sleep lost per extra minute of work per week; \(\beta_1=-1\) would mean a one-for-one trade-off.)</p>
<p><b>2)</b> These are judgement calls; there is no single correct sign:</p>
<ul><li>\(\beta_2\) (education): plausibly <b>negative</b>: more educated people may have more demanding jobs or a higher opportunity cost of time (more leisure/study activities competing with sleep), holding total work fixed. It could also be ~0.</li>
<li>\(\beta_3\) (age): ambiguous; plausibly <b>positive</b> (older people may need or take more rest), though sleep may also fall with age for physiological reasons. A quadratic in age could capture a non-monotonic effect (Chapter 7).</li></ul>
<p><b>3)</b> Other factors in μ: health status, number and age of young children, marital status, gender, commuting time, income/wage, shift work, stress, lifestyle (exercise, screen time). Many are likely <b>correlated with totwrk</b>: e.g. people with young children (especially mothers) may work fewer paid hours and also sleep less; poor health reduces both work and (or increases) sleep; higher wages change work hours. If such omitted factors affect sleep and are correlated with totwrk, then \(E(\mu\mid totwrk,\dots)\neq0\) and \(\hat\beta_1\) suffers omitted variable bias (Chapter 6).</p>`,
        practice: [{ q: R`Suppose \(\widehat{sleep}=3638-0.148totwrk-11.13educ+2.20age\). How much sleep is lost if totwrk rises by 5 hours (300 min) per week?`, a: R`−0.148 × 300 = −44.4 minutes per week, holding educ and age fixed.` }, { q: 'Name an omitted factor and the likely direction of bias on β̂₁.', a: R`E.g. young children: they reduce sleep (β < 0) and, for some, reduce work hours (corr < 0) ⇒ bias = (−)(−) > 0: β̂₁ is biased upward (less negative).` }] },

      { id: 'q3', label: 'Q3', points: 12, chapters: ['ch6', 'ch7'],
        question: R`Using a random sample on 4,137 college students, the following equation was estimated by OLS: \(\widehat{gpa}=1.392-0.0135hsperc+0.0148sat\) where gpa is measured on a four-point scale, hsperc is the percentile in the high school graduating class (defined so that, for example, hsperc = 5 means that the top 5% of the class), and sat is the combined math and verbal scores on the student achievement test. [12 points]<br>1) Why does it make sense for the coefficient on hsperc to be negative?<br>2) What is the predicted college GPA when hsperc = 20 and sat = 1,050?<br>3) Holding hsperc fixed, what difference in SAT scores leads to a predicted gpa difference of 0.50, or one-half of a grade point? Comment on your answer.`,
        src: 'own',
        solution: R`<div class="callout warn"><b>Possible typo in the assignment.</b> As printed, the sat coefficient is <b>0.0148</b>, which gives a predicted GPA of 16.66 on a four-point scale: impossible. The same equation in the course textbook (Wooldridge, Problem 3.2) has <b>0.00148</b>. Both versions are shown; the 0.00148 version is almost certainly intended.</div>
<p><b>1)</b> hsperc is defined so that a <b>smaller</b> number means a <b>better</b> rank (hsperc = 5 is the top 5%). A higher hsperc means a worse high-school performance, which predicts a lower college GPA, holding SAT fixed. So the negative sign makes sense: each additional percentile point (worse rank) lowers predicted GPA by 0.0135.</p>
<p><b>2)</b></p>
\[ \widehat{gpa}=1.392-0.0135(20)+0.00148(1050)=1.392-0.270+1.554=\mathbf{2.676} \]
<p>(As printed with 0.0148: \(1.392-0.270+15.54=16.662\), outside the 0–4 scale, which confirms the typo.)</p>
<p><b>3)</b> Holding hsperc fixed, \(\Delta\widehat{gpa}=\hat\beta_{sat}\Delta sat\), so \(\Delta sat=0.50/\hat\beta_{sat}\):</p>
\[ \Delta sat=\frac{0.50}{0.00148}=\mathbf{337.8}\text{ points}\qquad(\text{as printed: }0.50/0.0148=33.8) \]
<p><b>Comment:</b> a difference of about 338 SAT points (a large gap: roughly one-third of the 1,050 score in part 2) is needed to change predicted GPA by only half a grade point. SAT is a statistically useful but <b>economically modest</b> predictor of college GPA once high-school rank is controlled for. (With the printed coefficient, 34 points would be implausibly small.)</p>`,
        practice: [{ q: 'Using the textbook coefficients, what is the predicted GPA difference between two students with the same SAT but hsperc = 10 vs hsperc = 40?', a: '−0.0135 × 30 = −0.405: the student at the 40th percentile is predicted 0.405 lower.' }, { q: 'If SAT were measured in hundreds of points, what would its coefficient be?', a: R`0.00148 × 100 = 0.148 (rescaling an x multiplies its coefficient).` }] },

      { id: 'q4', label: 'Q4', points: 12, chapters: ['ch8', 'ch7', 'ch9'],
        question: R`The following table reports results from an OLS regression of log(earnings) on several explanatory variables using a sample of 500 workers. [12 points]
<table class="tbl"><thead><tr><th>Variable</th><th>Coefficient</th><th>Std. Error</th></tr></thead><tbody><tr><td>educ</td><td>0.080</td><td>0.015</td></tr><tr><td>exper</td><td>0.025</td><td>0.006</td></tr><tr><td>female</td><td>−0.220</td><td>0.040</td></tr><tr><td>educ*female</td><td>−0.015</td><td>0.020</td></tr><tr><td>constant</td><td>6.500</td><td>0.250</td></tr></tbody></table>
R² = 0.38, n = 500. Dependent variable: log(earnings).<br>1) Interpret the coefficient on educ. What is the estimated return to one additional year of education for a male worker? (Note: female = 1 if female, 0 if male.)<br>2) Interpret the coefficient on female. What is the estimated gender gap in log earnings for a worker with 0 years of education? Is this coefficient statistically significant at the 5% level? Show your calculation.<br>3) Interpret the interaction term educ*female. What does its sign imply about the return to education for women relative to men? Is the interaction statistically significant at the 5% level?`,
        src: 'own',
        solution: R`<p>Model: \(\ln(earnings)=\beta_0+\beta_1educ+\beta_2exper+\delta_0female+\delta_1(educ\times female)+u\). For men (female = 0) the slope on educ is \(\beta_1\); for women it is \(\beta_1+\delta_1\). df = 500 − 4 − 1 = 495, so the 5% two-sided critical value ≈ 1.96 (1.965).</p>
<p><b>1)</b> Because female = 0 for men, the coefficient on educ is the return to education <b>for male workers</b>: one more year of education raises earnings by about <b>8.0%</b> (100 × 0.080), holding experience fixed. Exact: \(100(e^{0.08}-1)=8.33\%\). (log-level model, Chapter 7.)</p>
<p><b>2)</b> The coefficient on female (−0.220) is the difference in log earnings between women and men <b>with zero years of education</b> (because of the interaction) and the same experience. The gender gap at educ = 0 is −0.220 log points: women earn about 22% less (exact: \(100(e^{-0.22}-1)=-19.7\%\)).</p>
\[ t=\frac{-0.220}{0.040}=-5.5,\qquad |t|=5.5&gt;1.96 \]
<p>⇒ statistically significant at the 5% level (reject \(H_0:\delta_0=0\)). Caveat: educ = 0 is likely outside the range of the data, so this intercept-gap is an extrapolation; the gap at the sample-average education is more meaningful: e.g. at educ = 12, \(-0.220-0.015(12)=-0.40\).</p>
<p><b>3)</b> The interaction −0.015 is the <b>difference in the return to education between women and men</b>: women’s return is \(0.080-0.015=0.065\) (6.5% per year) versus 8.0% for men. The negative sign implies a <b>smaller</b> return for women, so the gender gap widens with education.</p>
\[ t=\frac{-0.015}{0.020}=-0.75,\qquad |t|=0.75&lt;1.96 \]
<p>⇒ <b>not</b> statistically significant at 5%: we fail to reject \(H_0:\delta_1=0\); there is no statistical evidence that the return to education differs by gender (p ≈ 0.45).</p>`,
        practice: [{ q: 'Using the Q4 table, what is the predicted log-earnings gap between a woman and a man with 16 years of education and the same experience?', a: '−0.220 − 0.015(16) = −0.460 log points (≈ −37% exact: e^−0.46 − 1).' }, { q: 'Build a 95% CI for the return to education for men.', a: '0.080 ± 1.96(0.015) = [0.0506, 0.1094].' }, { q: 'How would you test that the earnings function is identical for men and women?', a: R`F test of H₀: δ₀ = δ₁ = 0 (q = 2), comparing the model with and without female and educ×female.` }] },

      { id: 'q5', label: 'Q5', points: 18, chapters: ['ch10'],
        question: R`A researcher is investigating how expenditure on food varies with household income using a sample of n = 800 households. She suspects heteroskedasticity because richer households may have more variable food expenditures. She estimates: \(foodexp_i=\beta_0+\beta_1income_i+\mu_i\). Suppose the researcher decides to use WLS, assuming \(Var(\mu_i\mid income_i)=\sigma^2\cdot income_i\). [9 points]<br>(1) Write down the transformed regression equation she should estimate.<br>(2) Explain why this procedure may produce more efficient estimates than OLS.<br>(3) If the assumed variance function is wrong, what are the consequences for the WLS estimator?<br>The researcher also considers simply reporting heteroskedasticity-robust standard errors instead of using WLS. [9 points]<br>(4) What are the advantages of robust standard errors over WLS?<br>(5) What are the disadvantages of robust standard errors compared with WLS?<br>(6) Which approach would you recommend, and why?`,
        src: 'own',
        solution: R`<p><b>(1)</b> Here \(h_i=income_i\). Divide every term by \(\sqrt{h_i}=\sqrt{income_i}\):</p>
\[ \frac{foodexp_i}{\sqrt{income_i}}=\beta_0\frac{1}{\sqrt{income_i}}+\beta_1\frac{income_i}{\sqrt{income_i}}+\frac{\mu_i}{\sqrt{income_i}}=\beta_0\frac{1}{\sqrt{income_i}}+\beta_1\sqrt{income_i}+\mu_i^* \]
<p>estimated by OLS <b>without an intercept</b> (β₀ is the coefficient on \(1/\sqrt{income_i}\)). Equivalently: minimize \(\sum(foodexp_i-\beta_0-\beta_1income_i)^2/income_i\), i.e. weights \(1/income_i\). Since \(Var(\mu_i^*\mid income_i)=\sigma^2income_i/income_i=\sigma^2\), the transformed error is homoskedastic.</p>
<p><b>(2)</b> If the original model satisfies A1–A4 and the variance assumption is correct, the transformed model satisfies <b>all</b> Gauss–Markov assumptions (A1–A5), so OLS on it (WLS/GLS) is <b>BLUE</b>. OLS on the original model is still unbiased but no longer BLUE under heteroskedasticity. Intuitively, WLS gives <b>less weight</b> to high-income households whose food expenditure is noisier and more weight to the more informative (low-variance) observations, which yields smaller sampling variances.</p>
<p><b>(3)</b> If \(Var(\mu_i\mid income_i)\neq\sigma^2income_i\): WLS is still <b>unbiased and consistent</b> (as long as A1–A4 hold, because \(E(\mu_i^*\mid income_i)=0\) still), but (a) it is <b>no longer efficient</b> (not BLUE; it may even be less efficient than OLS), and (b) the transformed errors remain heteroskedastic, so the <b>usual WLS standard errors and t/F statistics are invalid</b>. One should then compute heteroskedasticity-robust standard errors for the WLS estimates.</p>
<p><b>(4) Advantages of robust SEs:</b> they require <b>no assumption about the form</b> of heteroskedasticity (valid for any form, including homoskedasticity); the OLS point estimates are unchanged (no transformation needed); simple to compute (Stata <code>, robust</code>); valid inference in large samples. With n = 800 the large-sample justification is reasonable.</p>
<p><b>(5) Disadvantages:</b> they fix only <b>inference</b>, not efficiency: OLS remains inefficient, so estimates are less precise than correctly specified WLS (wider CIs, lower power). Robust t/F statistics are only asymptotically justified and may perform poorly in small samples. They don’t exploit known information about the variance structure.</p>
<p><b>(6) Recommendation (my judgement):</b> with n = 800 and no strong reason to believe the exact form \(\sigma^2income\), report <b>OLS with heteroskedasticity-robust standard errors</b>, which is valid whatever the form and is increasingly standard in applied work (Lecture 10’s conclusion). If the researcher is fairly confident about the variance function and wants more precision, WLS can be reported as well, ideally with robust SEs to guard against misspecification of h. Comparing the two is a useful robustness check.</p>`,
        practice: [{ q: R`If instead \(Var(\mu_i\mid income_i)=\sigma^2income_i^2\), what is the transformed equation?`, a: R`Divide by income: \(foodexp_i/income_i=\beta_0(1/income_i)+\beta_1+\mu_i/income_i\). Now β₁ is the intercept of the transformed regression.` }, { q: 'True or false: WLS with a wrong variance function is biased.', a: 'False: it remains unbiased/consistent under A1–A4; it is only inefficient and its usual SEs are wrong.' }] },

      { id: 'q6', label: 'Q6', points: 8, chapters: ['ch5'],
        question: R`In the simple regression analysis, under the mean zero error and mean independence assumptions: \(y=\beta_0+\beta_1x+\mu\). We can solve for the unknown parameters, or equivalently, OLS returns \(\beta_0,\beta_1\) that minimize the sum of squared errors (SSE) given all observed data. Please show the OLS estimator of \(\beta_1\) in math. [8 points]`,
        src: 'own',
        solution: R`<div class="callout note">Naming: the assignment calls the minimized quantity “SSE (sum of squared errors)”. In the lecture slides, SSE denotes the <b>explained</b> sum of squares and the minimized quantity is <b>SSR</b> (sum of squared residuals). Both mean \(\sum\hat u_i^2\) here.</div>
<p><b>Method 1: minimize the sum of squared residuals.</b></p>
\[ \min_{b_0,b_1}S(b_0,b_1)=\sum_{i=1}^n(y_i-b_0-b_1x_i)^2 \]
<p>First-order conditions:</p>
\[ \frac{\partial S}{\partial b_0}=-2\sum(y_i-\hat\beta_0-\hat\beta_1x_i)=0,\qquad \frac{\partial S}{\partial b_1}=-2\sum x_i(y_i-\hat\beta_0-\hat\beta_1x_i)=0 \]
<p>From the first: \(\sum y_i=n\hat\beta_0+\hat\beta_1\sum x_i\Rightarrow\hat\beta_0=\bar y-\hat\beta_1\bar x\).</p>
<p>Substitute into the second:</p>
\[ \sum x_i\big(y_i-\bar y-\hat\beta_1(x_i-\bar x)\big)=0\;\Rightarrow\;\sum x_i(y_i-\bar y)=\hat\beta_1\sum x_i(x_i-\bar x) \]
<p>Using \(\sum x_i(y_i-\bar y)=\sum(x_i-\bar x)(y_i-\bar y)\) and \(\sum x_i(x_i-\bar x)=\sum(x_i-\bar x)^2\) (because \(\sum\bar x(y_i-\bar y)=0\)):</p>
\[ \boxed{\hat\beta_1=\frac{\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y)}{\sum_{i=1}^n(x_i-\bar x)^2}=\frac{\widehat{Cov}(x,y)}{\widehat{Var}(x)}},\qquad \hat\beta_0=\bar y-\hat\beta_1\bar x \]
<p>provided \(\sum(x_i-\bar x)^2&gt;0\) (x varies in the sample). The second-order condition holds because S is a convex quadratic.</p>
<p><b>Method 2: method of moments</b> (the “mean zero error and mean independence” route). \(E(\mu)=0\) and \(E(\mu\mid x)=0\Rightarrow E(x\mu)=0\). Sample analogues: \(\frac1n\sum(y_i-\hat\beta_0-\hat\beta_1x_i)=0\) and \(\frac1n\sum x_i(y_i-\hat\beta_0-\hat\beta_1x_i)=0\), the same two equations, hence the same solution.</p>`,
        practice: [{ q: 'Given x̄ = 4, ȳ = 10, Σ(x−x̄)(y−ȳ) = 30, Σ(x−x̄)² = 15, find β̂₁ and β̂₀.', a: 'β̂₁ = 2, β̂₀ = 10 − 2(4) = 2.' }, { q: 'Show that the OLS line passes through (x̄, ȳ).', a: R`From \(\hat\beta_0=\bar y-\hat\beta_1\bar x\): \(\hat\beta_0+\hat\beta_1\bar x=\bar y\).` }] },

      { id: 'q7', label: 'Q7', points: 15, chapters: ['ch6'],
        question: R`Given the Gauss-Markov assumptions, the following regression model includes two independent variables (and a constant): \(y=\beta_0+\beta_1x_1+\beta_2x_2+\mu\). Please show: \(\mathbb{E}[\hat\beta_1]=\beta_1\). That is, the OLS estimators will be unbiased estimators of the population parameters. [15 points]`,
        src: 'own',
        solution: R`<p><b>Assumptions used:</b> A1 linear in parameters; A2 random sampling; A3 \(E(\mu\mid x_1,x_2)=0\); A4 no perfect collinearity. (A5 is not needed for unbiasedness.)</p>
<p><b>Step 1: partialling-out representation.</b> Let \(\hat r_{i1}\) be the residuals from regressing \(x_1\) on \(x_2\) (with intercept): \(x_{i1}=\hat\gamma_0+\hat\gamma_1x_{i2}+\hat r_{i1}\). Then</p>
\[ \hat\beta_1=\frac{\sum_i\hat r_{i1}y_i}{\sum_i\hat r_{i1}^2} \]
<p>By A4, \(x_1\) is not an exact linear function of \(x_2\), so \(\sum\hat r_{i1}^2&gt;0\).</p>
<p><b>Step 2: properties of the residuals</b> (OLS first-order conditions of the auxiliary regression):</p>
\[ \text{(a) }\sum_i\hat r_{i1}=0,\qquad\text{(b) }\sum_i\hat r_{i1}x_{i2}=0,\qquad\text{(c) }\sum_i\hat r_{i1}x_{i1}=\sum_i\hat r_{i1}(\hat\gamma_0+\hat\gamma_1x_{i2}+\hat r_{i1})=\sum_i\hat r_{i1}^2 \]
<p><b>Step 3: substitute the true model</b> \(y_i=\beta_0+\beta_1x_{i1}+\beta_2x_{i2}+\mu_i\):</p>
\[ \sum_i\hat r_{i1}y_i=\beta_0\underbrace{\sum\hat r_{i1}}_{0}+\beta_1\underbrace{\sum\hat r_{i1}x_{i1}}_{\sum\hat r_{i1}^2}+\beta_2\underbrace{\sum\hat r_{i1}x_{i2}}_{0}+\sum\hat r_{i1}\mu_i \]
\[ \Rightarrow\quad\hat\beta_1=\beta_1+\frac{\sum_i\hat r_{i1}\mu_i}{\sum_i\hat r_{i1}^2} \]
<p><b>Step 4: take expectations conditional on X</b> = all sample values of \((x_1,x_2)\). The \(\hat r_{i1}\) are functions of X only, so they act as constants:</p>
\[ E(\hat\beta_1\mid X)=\beta_1+\frac{\sum_i\hat r_{i1}E(\mu_i\mid X)}{\sum_i\hat r_{i1}^2}=\beta_1 \]
<p>because random sampling (A2) and zero conditional mean (A3) give \(E(\mu_i\mid X)=E(\mu_i\mid x_{i1},x_{i2})=0\).</p>
<p><b>Step 5: unconditional.</b> By the law of iterated expectations \(E(\hat\beta_1)=E[E(\hat\beta_1\mid X)]=\beta_1\). ∎ (By symmetry \(E(\hat\beta_2)=\beta_2\), and then \(E(\hat\beta_0)=\beta_0\).)</p>`,
        practice: [{ q: 'Which Gauss–Markov assumption is NOT needed for unbiasedness?', a: 'A5 homoskedasticity (needed for the variance formula and BLUE, not for unbiasedness).' }, { q: 'Where exactly does the proof fail if x₂ is omitted and correlated with x₁?', a: R`The error becomes β₂x₂ + μ, whose conditional mean given x₁ is not zero, so the term Σ(x₁−x̄₁)(β₂x₂+μ)/SST₁ has nonzero expectation β₂δ̃₁.` }] },

      { id: 'q8', label: 'Q8', points: 15, chapters: ['ch6'],
        question: R`For the multiple regression analysis: \(y_i=\beta_0+\beta_1x_{i1}+\beta_2x_{i2}+\dots+\beta_kx_{ik}+\mu_i\). Please show that (under the Gauss-Markov assumption), conditional on the sample values of the independent variables: \(Var(\hat\beta_j)=\dfrac{\sigma^2}{SST_j(1-R_j^2)}\) where \(SST_j=\sum_{i=1}^n(x_{ij}-\bar x_j)^2\) and \(R_j^2\) is the R-squared from regressing \(x_j\) on other independent variables (and including an intercept). [15 points]`,
        src: 'own',
        solution: R`<p><b>Step 1 (as in Q7, generalized).</b> Let \(\hat r_{ij}\) be the residuals from regressing \(x_j\) on all other regressors (with intercept). The same argument gives</p>
\[ \hat\beta_j=\beta_j+\frac{\sum_i\hat r_{ij}\mu_i}{\sum_i\hat r_{ij}^2}=\beta_j+\frac{\sum_i\hat r_{ij}\mu_i}{SSR_j},\qquad SSR_j\equiv\sum_i\hat r_{ij}^2 \]
<p>(because \(\hat r_{ij}\) sums to zero, is orthogonal to every other regressor, and \(\sum\hat r_{ij}x_{ij}=\sum\hat r_{ij}^2\)).</p>
<p><b>Step 2: variance conditional on X.</b> \(\beta_j\) and \(SSR_j\) are constants given X, so</p>
\[ Var(\hat\beta_j\mid X)=\frac{1}{SSR_j^2}Var\Big(\sum_i\hat r_{ij}\mu_i\,\Big|\,X\Big) \]
<p>Random sampling (A2) ⇒ the \(\mu_i\) are independent across i conditional on X, so covariances vanish and</p>
\[ Var\Big(\sum_i\hat r_{ij}\mu_i\,\Big|\,X\Big)=\sum_i\hat r_{ij}^2Var(\mu_i\mid X)=\sigma^2\sum_i\hat r_{ij}^2=\sigma^2SSR_j \]
<p>using homoskedasticity (A5) \(Var(\mu_i\mid X)=\sigma^2\). Therefore</p>
\[ Var(\hat\beta_j\mid X)=\frac{\sigma^2SSR_j}{SSR_j^2}=\frac{\sigma^2}{SSR_j} \]
<p><b>Step 3: express \(SSR_j\) with \(R_j^2\).</b> In the auxiliary regression of \(x_j\) on the other x’s, the total sum of squares is \(SST_j\) and \(R_j^2=1-SSR_j/SST_j\). Hence \(SSR_j=SST_j(1-R_j^2)\), and</p>
\[ \boxed{Var(\hat\beta_j\mid X)=\frac{\sigma^2}{SST_j\,(1-R_j^2)}} \]
<p>for \(j=1,\dots,k\). ∎ (A4 guarantees \(R_j^2&lt;1\).)</p>
<p><b>Interpretation:</b> larger σ² ⇒ larger variance; more sample variation in \(x_j\) (larger \(SST_j\), e.g. larger n) ⇒ smaller; stronger linear relation of \(x_j\) with the other regressors (larger \(R_j^2\), multicollinearity) ⇒ larger.</p>`,
        practice: [{ q: R`σ² = 9, SST₂ = 400, R₂² = 0.75. Find sd(β̂₂).`, a: R`Var = 9/(400 × 0.25) = 0.09, sd = 0.3.` }, { q: 'What happens to Var(β̂ⱼ) as n → ∞ (all else equal)?', a: 'SSTⱼ grows roughly proportionally to n, so Var(β̂ⱼ) → 0.' }] }
    ]
  },

  /* ============================================================ CW3 */
  {
    id: 'cw3', title: 'Lab Assignment 1 (Excel)', subtitle: 'Descriptive statistics, histograms, covariance, correlation and least squares in Excel',
    file: 'Excel_Instruction_1_to stu.xlsx', extraFiles: ['Lab Assignment Submission Requirements.docx', 'Group Assignment List-zhang.xlsx', 'Group Assignment List：2026-2027-1-ECON2010E-002.xlsx'],
    chapters: ['ch2', 'ch5'],
    meta: [['Graded parts', 'Sheet2, Sheet3, Sheet4 (Sheet1 is an example only)'], ['Groups', 'Up to 4 students, one PDF report per group'], ['Software', 'Excel (formulas, Data Analysis ToolPak)']],
    intro: R`<h4>Submission requirements (from <code>Lab Assignment Submission Requirements.docx</code>)</h4>
<ul><li>Questions are in Sheet2-exercise, Sheet3-exercise and Sheet4-exercise; <b>Sheet1-example is only an example</b>.</li>
<li>Groups of up to 4 students; names and student IDs of all members on the first page.</li>
<li>Label every answer with its question number (e.g. “Sheet2 Question 1”, “Sheet4 Question (c)”); show calculation steps or explanations where necessary.</li>
<li>Attach screenshots of Excel formulas, charts, frequency tables, descriptive statistics and regression output.</li>
<li>Save as PDF; one report per group; file name “lab Assignment 1- group leader’s name.pdf”. Deadline: before the end of class.</li></ul>
<div class="callout warn"><b>Contradiction between the English and Chinese versions.</b> English: “copy the PDF file to the teacher’s computer”. Chinese: send it <b>by email</b> before the end of class (an address is given). The Chinese “文件命名建议” (file-naming) line is <b>blank</b>. Confirm the submission method with the instructor.</div>
<h4>Lab schedule (from the Group Assignment Lists)</h4>
<table class="tbl"><thead><tr><th>Group list</th><th>Weeks</th><th>Time</th><th>Room</th></tr></thead><tbody>
<tr><td>List 1</td><td>Week 8, Weeks 10–14</td><td>Tuesday, periods 1–2</td><td>617, T2 Teaching Building</td></tr>
<tr><td>List 2</td><td>Weeks 9–14</td><td>Monday, periods 5–6</td><td>617, T2 Teaching Building</td></tr></tbody></table>
<div class="callout note">The group lists also contain classmates’ names and student IDs. That personal data is deliberately <b>not</b> reproduced on this site.</div>
<div class="callout note">All numerical answers below were computed by me from the spreadsheet data (no official answers except the Sheet1 example). Excel function names are given so you can reproduce them.</div>`,
    tasks: [
      /* ---------- Sheet1 example */
      { id: 's1', label: 'Sheet1 (example)', group: 'Sheet1-example: Bus waiting time (not graded)', src: 'given', chapters: ['ch2'],
        question: R`Bus waiting time (in minutes) was measured in a bus stop during 1 hour (50 observations).<br>(a) What is the appropriate graph for this kind of data set? Why?<br>(b) How many observations do you have?<br>(c) Using the data set, create a histogram with classes of 0~5, 5~10, 10~15, 15~20, 20~25, 25~30, 30~35.<br>(d) How do you deal with the upper limit such as 5 for class 0~5?<br>(e) Using the first set of classes, draw a frequency polygon and ogive for the data. Do these graphs convey some additional information?`,
        solution: R`<p><b>Answers given in the spreadsheet:</b></p>
<p>(a) Histogram, frequency polygon, or ogive, since the data are quantitative.</p>
<p>(b) 50 (<code>=COUNT(A26:A75)</code>).</p>
<p>(c) Frequencies 0~5: 12, 5~10: 16, 10~15: 11, 15~20: 7, 20~25: 2, 25~30: 1, 30~35: 1 (<code>=FREQUENCY(data, bins)</code>).</p>
<p>(d) Excel treats upper limits as closed, so set the bin upper limit slightly below the actual: 4.99 instead of 5.</p>
<p>(e) A frequency polygon expresses the histogram with lines (same information, easier to see the trend). The ogive gives the <b>cumulative</b> distribution: cumulative % 0.24, 0.56, 0.78, 0.92, 0.96, 0.98, 1.</p>
<p><b>Extra statistics (computed by me):</b> mean 10, median 8, sample SD 7.042, population SD 6.971: right-skewed (mean &gt; median).</p>
<div data-viz="bus"></div>`,
        practice: [{ q: 'From the ogive, what fraction of waits is under 15 minutes?', a: '0.78 (78%).' }, { q: 'Why is the mean (10) larger than the median (8)?', a: 'The distribution is right-skewed: a few long waits (up to 33 minutes) pull the mean up.' }] },

      /* ---------- Sheet2 */
      { id: 's2q1', label: 'Sheet2 Q1', group: 'Sheet2-exercise: NBA points per game (PPG), 50 leading scorers 2008-09 (1 = guard, 2 = center, 3 = forward)', src: 'own', chapters: ['ch2'],
        question: R`1. Calculate the mean and median for PPG? (Chinese: 计算 PPG 的均值和下中位数, “mean and <b>lower</b> median”)`,
        solution: R`<p>n = 50, ΣPPG = 1043.1.</p>
\[ \bar x=\frac{1043.1}{50}=\mathbf{20.862} \]
<p>With n even, the median is the average of the 25th and 26th ordered values: 20.5 and 20.6 ⇒ <b>median = 20.55</b> (<code>=MEDIAN()</code>).</p>
<div class="callout warn">The Chinese version asks for the <b>lower median</b> (下中位数), i.e. the 25th ordered value = <b>20.5</b>. Report both.</div>`,
        practice: [{ q: 'Compute the mode of PPG.', a: '20.8 (appears 3 times: Randolph, Butler, Carter).' }] },
      { id: 's2q2', label: 'Sheet2 Q2', src: 'own', chapters: ['ch2'],
        question: R`2. If LeBron's PPG were typed in as 284 by mistake, how much do you expect the mistaken mean PPG would be? How much about the median?`,
        solution: R`<p>The typo adds 284 − 28.4 = 255.6 to the sum, so the mean rises by 255.6/50 = 5.112:</p>
\[ \bar x_{mistake}=20.862+5.112=\mathbf{25.974} \]
<p>The median depends only on the middle order statistics; LeBron is already above the middle and stays above it, so the <b>median is unchanged</b> (20.55; lower median 20.5).</p>`,
        practice: [{ q: 'If instead the smallest value 17.2 were typed as 1.72, what happens to the mean?', a: 'Falls by 15.48/50 = 0.3096 to 20.552; median unchanged.' }] },
      { id: 's2q3', label: 'Sheet2 Q3', src: 'own', chapters: ['ch2'],
        question: R`3. Calculate the mistaken mean and median. Does the typo matter to the same extent? What does it suggest?`,
        solution: R`<p>Mistaken mean = 25.974; mistaken median = 20.55 (lower median 20.5). Mean shifts by +5.112 (+24.5%); median by 0.</p>
<p><b>Suggests:</b> the mean is <b>sensitive to outliers/extreme values</b>; the median is <b>robust</b>. With skewed data or possible data errors the median is a more reliable measure of center. (The SD would also explode: population SD 36.96 vs 2.91.)</p>`,
        practice: [{ q: 'Which measure of spread is robust to the typo: range, SD, or IQR?', a: 'IQR (range and SD are both heavily affected).' }] },
      { id: 's2q4', label: 'Sheet2 Q4', src: 'own', chapters: ['ch2'],
        question: R`4. Calculate appropriate measure of center for position.`,
        solution: R`<p>Position (1 = guard, 2 = center, 3 = forward) is a <b>categorical (nominal)</b> variable: the numbers are only codes, so the mean/median of the codes is meaningless. The appropriate measure of center is the <b>mode</b>.</p>
<table class="tbl center"><thead><tr><th>Position</th><th>Count</th><th>Mean PPG</th><th>Median PPG</th></tr></thead><tbody>
<tr><td>1 Guard</td><td><b>28</b></td><td>20.814</td><td>20.6</td></tr><tr><td>2 Center</td><td>10</td><td>20.43</td><td>20.15</td></tr><tr><td>3 Forward</td><td>12</td><td>21.333</td><td>20.15</td></tr></tbody></table>
<p><b>Mode = 1 (guard)</b>, 28 of 50 players (<code>=MODE.SNGL()</code> or <code>=COUNTIF()</code>).</p>
<div class="callout note">The question can also be read as “a measure of center of PPG for each position”; the table gives those too (<code>=AVERAGEIF()</code>).</div>`,
        practice: [{ q: 'Why is the average position code (≈1.68) meaningless?', a: 'Codes are labels without numerical order or distance; averaging them has no interpretation.' }] },
      { id: 's2q5', label: 'Sheet2 Q5', src: 'own', chapters: ['ch2'],
        question: R`5. To answer the question "are the 50 leading scorers equally good?", which kind of measure is relevant? Calculate them.`,
        solution: R`<p>“Equally good” is about <b>dispersion (variability)</b>, so use measures of spread. Treating the 50 players as the population of interest:</p>
<ul><li>Range = 30.2 − 17.2 = <b>13</b></li>
<li>Population variance \(\sigma^2=\frac1N\sum(x_i-\mu)^2=\mathbf{8.4508}\) (<code>=VAR.P()</code>)</li>
<li>Population SD \(\sigma=\mathbf{2.907}\) (<code>=STDEV.P()</code>)</li>
<li>CV = 2.907/20.862 = <b>0.139</b></li></ul>
<p>The scorers are not equally good: typical deviation from the mean is about 2.9 points per game, and the top scorer is 13 PPG above the lowest.</p>`,
        practice: [{ q: 'Compute the population variance if every PPG were increased by 2.', a: 'Unchanged (8.4508): adding a constant does not change dispersion.' }] },
      { id: 's2q6', label: 'Sheet2 Q6', src: 'own', chapters: ['ch2'],
        question: R`6. If we want to compare the variability of the 50 players scoring skill with the variability of their salary, which measure is relevant? Why?`,
        solution: R`<p>The <b>coefficient of variation</b> \(CV=s/\bar x\) (or σ/μ). PPG (points) and salary (dollars) have different units and very different magnitudes, so variances/SDs are not comparable. CV is unit-free: it measures dispersion relative to the mean. PPG CV ≈ 0.139 (population) or 0.141 (sample). (Salary data are not provided, so only the PPG side can be computed.)</p>`,
        practice: [{ q: 'Group A: mean 50, SD 10. Group B: mean 500, SD 50. Which is relatively more variable?', a: 'A: CV 0.2 vs B: 0.1.' }] },
      { id: 's2q7', label: 'Sheet2 Q7', src: 'own', chapters: ['ch2', 'ch4'],
        question: R`7. Suppose we are interested in PPG of all NBA players and using the 50 leading scorers as a sample, do the measures of center change value? If so, calculate them.`,
        solution: R`<p><b>No.</b> The sample mean and median are computed with the same formulas as the population versions: \(\bar x=20.862\), median 20.55 (lower median 20.5), mode 20.8. Only their <b>role</b> changes: they are now <b>estimates</b> of the population (all NBA players) parameters.</p>
<div class="callout warn">The 50 <b>leading</b> scorers are not a random sample of all NBA players, so \(\bar x\) is a heavily <b>biased</b> estimate of the mean PPG of all players (Chapter 4: random sampling).</div>`,
        practice: [{ q: 'Is the sample of the 50 leading scorers representative of all NBA players? Why does it matter?', a: 'No: it is selected on the outcome (top scorers), so estimates of the population mean are biased upward.' }] },
      { id: 's2q8', label: 'Sheet2 Q8', src: 'own', chapters: ['ch2'],
        question: R`8. Suppose we are interested in PPG of all NBA players and using the 50 leading scorers as a sample, do the measures of dispersion change value? If so, calculate them.`,
        solution: R`<p><b>Yes</b>: variance and SD use the divisor n − 1 for a sample:</p>
\[ s^2=\frac{1}{n-1}\sum(x_i-\bar x)^2=\frac{422.538}{49}=\mathbf{8.6232},\qquad s=\mathbf{2.9365} \]
<p>(<code>=VAR.S()</code>, <code>=STDEV.S()</code>), compared with 8.4508 and 2.9070 for the population versions. Range stays 13; CV = 2.9365/20.862 = 0.1408.</p>`,
        practice: [{ q: 'Why divide by n − 1 for a sample variance?', a: R`Because x̄ is estimated from the same data (one degree of freedom used), dividing by n − 1 makes s² unbiased for σ².` }] },
      { id: 's2q9', label: 'Sheet2 Q9', src: 'own', chapters: ['ch2'],
        question: R`9. Suppose the data set is a sample, apply Descriptive Statistics in Data Analysis and point out those outputs for PPG.`,
        solution: R`<p>Data → Data Analysis → Descriptive Statistics (input PPG, tick “Summary statistics” and “Confidence Level for Mean 95%”). Output (sample formulas):</p>
<table class="tbl"><tbody>
<tr><td>Mean</td><td>20.862</td><td>Standard Error</td><td>0.41529 (= s/√n)</td></tr>
<tr><td>Median</td><td>20.55</td><td>Mode</td><td>20.8</td></tr>
<tr><td>Standard Deviation</td><td>2.93654</td><td>Sample Variance</td><td>8.62322</td></tr>
<tr><td>Kurtosis</td><td>1.4784</td><td>Skewness</td><td>1.2651</td></tr>
<tr><td>Range</td><td>13</td><td>Minimum / Maximum</td><td>17.2 / 30.2</td></tr>
<tr><td>Sum</td><td>1043.1</td><td>Count</td><td>50</td></tr>
<tr><td colspan="2">Confidence Level (95.0%)</td><td colspan="2">0.8346 (= t₀.₀₂₅,₄₉ × SE)</td></tr></tbody></table>
<p>Positive skewness (1.27, mean &gt; median) shows a long right tail (a few very high scorers like Wade and LeBron). Excel’s kurtosis is <em>excess</em> kurtosis: 1.48 &gt; 0 ⇒ heavier tails than the normal.</p>`,
        practice: [{ q: 'Use the output to build a 95% CI for mean PPG.', a: '20.862 ± 0.8346 = [20.027, 21.697].' }] },

      /* ---------- Sheet3 */
      { id: 's3q1', label: 'Sheet3 Q1', group: 'Sheet3-exercise: 43 US metro areas: average home value vs average personal income (both in $000)', src: 'own', chapters: ['ch3', 'ch5'],
        question: R`1. Using your judgment only, do you think there is a relationship between average home value and average personal income? What relationship would you expect?`,
        solution: R`<p>Yes: we would expect a <b>positive</b> relationship: metro areas with higher incomes can afford (and bid up) more expensive homes, so average home value should rise with average income (roughly linearly, with scatter from land supply, regulation, amenities).</p>`,
        practice: [{ q: 'Name a factor besides income that could raise home values.', a: 'Land scarcity/geography (e.g. coastal cities), zoning, amenities, climate, population growth.' }] },
      { id: 's3q2', label: 'Sheet3 Q2', src: 'own', chapters: ['ch5'],
        question: R`2. Which do you think is the causal or independent variable? Which do you think is the response or dependent variable?`,
        solution: R`<p>Independent (explanatory, x): <b>average personal income</b>. Dependent (response, y): <b>average home value</b>. Income determines purchasing power, which drives housing demand and prices. (Reverse effects, e.g. housing wealth, exist, so a regression alone does not prove causality.)</p>`,
        practice: [] },
      { id: 's3q3', label: 'Sheet3 Q3', src: 'own', chapters: ['ch2', 'ch3'],
        question: R`3. If we are interested in the linear relationship between average home value and average personal income just for these 43 major metro areas, could you find population covariance and population correlation coefficient?`,
        solution: R`<p>These 43 areas are the population of interest, so divide by N = 43. With \(\bar x=45.2727\), \(\bar y=280.5535\), \(S_{xy}=\sum(x_i-\bar x)(y_i-\bar y)=38202.2\), \(S_{xx}=3057.566\), \(S_{yy}=777554.1\):</p>
\[ \sigma_{xy}=\frac{38202.2}{43}=\mathbf{888.42}\quad(\texttt{=COVARIANCE.P}),\qquad \rho=\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}=\mathbf{0.7835}\quad(\texttt{=CORREL}) \]`,
        practice: [{ q: 'Why are the population and sample correlation coefficients equal?', a: 'The divisor (N or n − 1) appears in both the covariance and the two SDs and cancels out.' }] },
      { id: 's3q4', label: 'Sheet3 Q4', src: 'own', chapters: ['ch2', 'ch3'],
        question: R`4. If we are interested in the relationship between average home value and average personal income among all the metro areas in USA, could you find sample covariance and sample correlation coefficient?`,
        solution: R`<p>Now the 43 areas are a sample; divide by n − 1 = 42:</p>
\[ s_{xy}=\frac{38202.2}{42}=\mathbf{909.58}\quad(\texttt{=COVARIANCE.S}),\qquad r=\frac{s_{xy}}{s_xs_y}=\frac{909.58}{8.5322\times136.0632}=\mathbf{0.7835} \]
<p>The correlation coefficient is the same as in Q3 (the divisor cancels).</p>`,
        practice: [] },
      { id: 's3q5', label: 'Sheet3 Q5', src: 'own', chapters: ['ch3', 'ch5'],
        question: R`5. What is the proper measure of the relative strength of the relationship? Explain why and interpret it.`,
        solution: R`<p>The <b>correlation coefficient</b> r = 0.78. Covariance depends on units (here $000 × $000) and has no bounded scale, so its size cannot tell us how strong the relationship is. r is unit-free and bounded in [−1, 1]. r = 0.78 means a <b>strong positive linear</b> relationship between average income and average home value. Also r² = 0.614: about 61% of the variation in home values is linearly associated with income (= R² of the regression in Q7).</p>`,
        practice: [{ q: 'If incomes were measured in dollars instead of thousands, what happens to cov and r?', a: 'Covariance is multiplied by 1000; r is unchanged.' }] },
      { id: 's3q6', label: 'Sheet3 Q6', src: 'own', chapters: ['ch2', 'ch5'],
        question: R`6. What is the best graphical representation for showing this relationship? Draw it.`,
        solution: R`<p>A <b>scatter plot</b> (x = average personal income, y = average home value), optionally with the fitted least-squares line (Excel: Insert → Scatter, then “Add Trendline”, display equation and R²). The interactive chart below draws it from the 43 data points.</p><div data-viz="metro"></div>`,
        practice: [] },
      { id: 's3q7', label: 'Sheet3 Q7', src: 'own', chapters: ['ch5'],
        question: R`7. What is the least squares line? Interpret the intercept and the slope.`,
        solution: R`\[ b_1=\frac{S_{xy}}{S_{xx}}=\frac{38202.2}{3057.566}=\mathbf{12.494},\qquad b_0=\bar y-b_1\bar x=280.5535-12.494(45.2727)=\mathbf{-285.10} \]
\[ \widehat{HomeValue}=-285.10+12.494\,Income,\qquad R^2=0.614 \]
<p>(<code>=SLOPE()</code>, <code>=INTERCEPT()</code>, <code>=RSQ()</code> or Data Analysis → Regression.)</p>
<p><b>Slope:</b> a metro area with $1,000 higher average personal income has, on average, about <b>$12,494</b> higher average home value.</p>
<p><b>Intercept:</b> the predicted home value at zero income (−$285,100) has <b>no meaningful interpretation</b>: income = 0 is far outside the data range (31.6 to 66.3) and a negative home value is impossible. It just positions the line.</p>
<p>Extras: σ̂ = 85.58, se(b₁) = 1.548, t = 8.07: highly significant.</p>`,
        practice: [{ q: 'Compute the residual for San Jose (income 66.29, value 633.23).', a: 'ŷ = −285.10 + 12.494(66.29) = 543.15; residual = 633.23 − 543.15 = 90.08.' }] },
      { id: 's3q8', label: 'Sheet3 Q8', src: 'own', chapters: ['ch5'],
        question: R`8. Predict the average home value in a metro area when average personal income is 40 thousand dollars.`,
        solution: R`\[ \widehat{HomeValue}=-285.0985+12.4943(40)=\mathbf{214.67}\text{ thousand dollars}\approx\$214{,}670 \]
<p>40 is inside the observed income range, so this is an interpolation (reasonable).</p>`,
        practice: [{ q: 'Would you trust a prediction at income = 100? Why?', a: 'No: it is far outside the data range (extrapolation).' }] },

      /* ---------- Sheet4 */
      { id: 's4a', label: 'Sheet4 (a)', group: 'Sheet4-exercise: weights (lbs) of the Indiana Hoosiers football roster', src: 'own', chapters: ['ch2'],
        question: R`(a) How many observations do you have?`,
        solution: R`<p><b>110</b> observations (<code>=COUNT()</code>). Summary: mean 234.55, median 221.5, sample SD 43.09, min 160, max 331.</p>`, practice: [] },
      { id: 's4b', label: 'Sheet4 (b)', src: 'own', chapters: ['ch2'],
        question: R`(b) Is this data numerical? If so, is it continuous or discrete?`,
        solution: R`<p>Yes, it is <b>numerical (quantitative)</b>. Weight is a <b>continuous</b> variable: it can take any value in an interval. It is recorded rounded to whole pounds, but the underlying quantity is continuous.</p>`,
        practice: [{ q: 'Is “number of touchdowns” continuous or discrete?', a: 'Discrete (countable integers).' }] },
      { id: 's4c', label: 'Sheet4 (c)', src: 'own', chapters: ['ch2'],
        question: R`(c) Draw two histogram based on this data, one with the bin class size of 20 lbs and the other with the bin class size of 50lbs.`,
        solution: R`<table class="tbl center"><thead><tr><th>20-lb class</th><th>Freq.</th></tr></thead><tbody>
<tr><td>160–180</td><td>4</td></tr><tr><td>180–200</td><td>22</td></tr><tr><td>200–220</td><td>26</td></tr><tr><td>220–240</td><td>18</td></tr><tr><td>240–260</td><td>8</td></tr><tr><td>260–280</td><td>6</td></tr><tr><td>280–300</td><td>14</td></tr><tr><td>300–320</td><td>10</td></tr><tr><td>320–340</td><td>2</td></tr></tbody></table>
<table class="tbl center"><thead><tr><th>50-lb class</th><th>Freq.</th></tr></thead><tbody><tr><td>150–200</td><td>26</td></tr><tr><td>200–250</td><td>50</td></tr><tr><td>250–300</td><td>22</td></tr><tr><td>300–350</td><td>12</td></tr></tbody></table>
<p>Classes are [lower, upper): in Excel use bin upper limits 179.99, 199.99, … (Sheet1 trick) with <code>=FREQUENCY()</code> or Data Analysis → Histogram. Use the bin-width toggle below.</p><div data-viz="weights"></div>`,
        practice: [] },
      { id: 's4d', label: 'Sheet4 (d)', src: 'own', chapters: ['ch2'],
        question: R`(d) Which histogram is more informative? Why?`,
        solution: R`<p>The <b>20-lb</b> histogram. It reveals that the distribution is <b>bimodal</b>: a large cluster around 180–240 lbs (skill positions, backs, receivers) and a second cluster around 280–320 lbs (linemen), with a dip at 240–280. The 50-lb bins are too wide and merge these groups into one lump, hiding the shape. (Bins that are too narrow would be noisy; 20 lbs is a good balance for n = 110.)</p>`,
        practice: [{ q: 'Why is the mean (234.6) a poor summary of a “typical” player here?', a: 'The distribution is bimodal: few players are near the mean; it lies between the two clusters.' }] }
    ]
  }];
})();
