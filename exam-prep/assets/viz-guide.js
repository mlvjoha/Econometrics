/* "How to read this graph" guides for every interactive chart (rendered under each [data-viz]). */
(function () {
  const R = String.raw;
  const C = window.COURSE = window.COURSE || {};
  C.vizGuide = {
    normal: {
      what: 'The bell-shaped density of a normal variable X ~ N(μ, σ²). The shaded area between a and b is the probability P(a < X < b).',
      x: 'Possible values of X.',
      y: 'Density f(x): how concentrated the probability is near each value. It is not a probability itself; only areas are probabilities.',
      curves: 'Blue curve = your N(μ, σ²); dashed grey curve = the standard normal N(0, 1) for comparison; vertical grey line = the mean μ; blue shading = the probability you asked for.',
      change: 'Moving μ slides the whole bell left or right without changing its shape. Raising σ makes it lower and wider (the area must stay 1). Moving a and b changes the shaded area; the readout gives the area and the z-scores (a − μ)/σ and (b − μ)/σ.',
      exam: 'Any normal probability is “standardise, then use Φ”: about 68% of the area lies within μ ± σ and 95% within μ ± 1.96σ. P(X = x) = 0 for a continuous variable.'
    },
    pmf: {
      what: 'The probability distribution of two discrete variables from Lecture 3 (defects per product for persons A and B), shown either as a PMF (bars) or a CDF (steps).',
      x: 'Number of defects (0, 1, 2, 3).',
      y: 'PMF view: probability of each value. CDF view: cumulative probability F(x) = P(X ≤ x).',
      curves: 'Blue = X (person A), orange = Y (person B). Dashed vertical lines mark the expected values E(X) = 1.3 and E(Y) = 1.1.',
      change: 'Switch between PMF and CDF. In the CDF the jump at each value equals the bar height in the PMF, and the last step reaches 1.',
      exam: 'E(X) = Σx·P(X = x) is the balance point of the bars. Read P(X ≤ 1) directly from the CDF (0.6 for X), and P(X = 2) as a jump size.'
    },
    pdf2x: {
      what: 'A continuous density f(x) = 2x on (0, 1) from Lecture 3. The shaded area up to c is the probability P(X ≤ c) = c².',
      x: 'Values of X between 0 and 1.',
      y: 'Density f(x); it reaches 2 at x = 1, which is allowed because only areas are probabilities.',
      curves: 'Blue line = the density; blue shading = P(X ≤ c); grey vertical line = E(X) = 2/3.',
      change: 'Moving c changes the shaded triangle; its area c² is shown in the readout. Half the probability lies below c = 0.707, not 0.5.',
      exam: 'For a continuous variable: probabilities are integrals (areas), F(c) = ∫ f(x)dx, E(X) = ∫ x f(x)dx. A density above 1 is not an error.'
    },
    correlation: {
      what: 'A scatter of 200 simulated (X, Y) pairs. It shows what different correlations look like and that correlation only measures linear association.',
      x: 'X (standardised units).',
      y: 'Y.',
      curves: 'Blue dots = observations; orange line = fitted OLS line. Its slope has the same sign as the correlation.',
      change: 'Raising |ρ| tightens the cloud around a line; ρ = 0 gives a round blob. Choose “Y = X²”: Y is completely determined by X, yet r ≈ 0.',
      exam: 'Correlation is unit-free, lies in [−1, 1] and measures linear dependence only. Independence ⇒ zero correlation, but zero correlation does not imply independence.'
    },
    lln: {
      what: 'The running average of simulated fair-die rolls as the number of rolls grows: the law of large numbers in action.',
      x: 'Number of rolls n.',
      y: R`The sample mean \(\bar X_n\) after n rolls.`,
      curves: 'Blue line = running mean; grey horizontal line = the population mean μ = 3.5.',
      change: 'Increase n: the blue line wobbles a lot at the start, then settles close to 3.5. “Roll again” gives a different path, but every path ends near 3.5.',
      exam: 'X̄ converges in probability to μ (consistency) under i.i.d. sampling with finite variance. The spread shrinks like σ/√n.'
    },
    clt: {
      what: 'The distribution of the standardised sample mean across 2,000 simulated samples, compared with the standard normal curve: the central limit theorem.',
      x: R`Standardised sample mean \((\bar X-\mu)/(\sigma/\sqrt n)\).`,
      y: 'Density (bar heights scaled so the total area is 1).',
      curves: 'Blue bars = simulated sample means; orange curve = N(0, 1).',
      change: 'Choose a skewed population (exponential, Bernoulli 0.1) with n = 1: the bars are far from the curve. Raise n: the bars approach the bell curve. Skewed populations need larger n than symmetric ones.',
      exam: 'For large n, X̄ is approximately N(μ, σ²/n) whatever the population shape (finite variance). The readout’s “share with |z| ≤ 1.96” approaches 95%.'
    },
    ols: {
      what: 'Least squares fitting on the cookies data from Lecture 5. You choose an intercept and slope; the chart shows the residuals and their sum of squares.',
      x: 'Cookies eaten (x).',
      y: 'Level of happiness (y).',
      curves: 'Blue dots = data; orange line = your line; dashed grey line = the OLS line; vertical segments = residuals ûᵢ = yᵢ − ŷᵢ.',
      change: 'Move the sliders and watch SSR in the readout: every line other than OLS has a larger SSR. “Snap to OLS” moves your line onto the dashed one.',
      exam: 'OLS minimises the sum of squared residuals. Residuals sum to zero and the line passes through (x̄, ȳ).'
    },
    ssdecomp: {
      what: 'The three sums of squares of the cookies regression side by side.',
      x: 'No scale: three bars (SST, SSE, SSR).',
      y: 'Size of each sum of squares.',
      curves: 'Blue = SST (total variation), green = SSE (explained), orange = SSR (residual).',
      change: 'No controls. Compare heights: green + orange = blue.',
      exam: 'SST = SSE + SSR and R² = SSE/SST = 1 − SSR/SST. Watch the naming: in this course SSE is explained and SSR is residual.'
    },
    betadist: {
      what: 'The sampling distribution of β̂₁ over 1,000 simulated samples from a model with true β₁ = 2.',
      x: 'Value of the estimate β̂₁.',
      y: 'Density of the estimates.',
      curves: 'Blue bars = estimates; grey vertical line = the true β₁ = 2.',
      change: 'Raise n: the histogram narrows (more precise) but stays centred at 2. Raise σ: it widens.',
      exam: R`Centred on the truth = unbiased. Width = \(sd(\hat\beta_1)=\sigma/\sqrt{SST_x}\); in one sample we estimate it with se(β̂₁).`
    },
    ovb: {
      what: 'Omitted variable bias: the slope of y on x₁ when a relevant, correlated variable x₂ is left out, compared with the true effect.',
      x: 'x₁.',
      y: 'y.',
      curves: 'Grey dots = data; blue line = true effect of x₁ (slope 1); orange line = short regression without x₂.',
      change: 'Set β₂ = 0 or Corr(x₁, x₂) = 0: the two lines coincide (no bias). Same signs ⇒ orange line steeper (upward bias); opposite signs ⇒ flatter (downward bias).',
      exam: 'E(β̃₁) = β₁ + β₂δ̃₁. Bias sign = sign(β₂) × sign(Corr(x₁, x₂)). The readout checks this numerically.'
    },
    vif: {
      what: 'How the variance inflation factor grows with collinearity.',
      x: 'Rⱼ²: R² from regressing xⱼ on the other regressors.',
      y: 'VIF = 1/(1 − Rⱼ²).',
      curves: 'Blue curve = VIF; orange dot = your Rⱼ²; dashed line = the VIF = 5 rule of thumb.',
      change: 'Move Rⱼ²: the curve is flat at first, then explodes as Rⱼ² → 1.',
      exam: 'Var(β̂ⱼ) = (σ²/SSTⱼ)·VIF. Multicollinearity inflates variances (larger SEs, smaller t) but does not cause bias. VIF > 5 signals high collinearity (Lecture 9).'
    },
    logapprox: {
      what: 'How well 100·Δln(x) approximates the true percentage change, starting from x₀ = 100.',
      x: 'True % change in x.',
      y: 'Percent: the true change (45° line) and the log approximation.',
      curves: 'Blue curve = 100·Δln x; dashed grey line = exact % change; orange dot = your x₁.',
      change: 'Near 0 the curves overlap. For large increases the log approximation falls below the true change; for large decreases it overstates the fall.',
      exam: 'Use 100·β as a % effect only for small changes. Exact log-level effect: 100(e^{β} − 1)%; the readout computes both for the chosen β̂₁.'
    },
    quadratic: {
      what: 'A quadratic wage–experience profile with the slide estimates (3.73 + 0.298·exper − 0.0061·exper²).',
      x: 'Years of experience.',
      y: 'Predicted wage.',
      curves: 'Blue curve = predicted wage; orange dot and grey line = turning point x*.',
      change: 'Make β₂ more negative: the peak moves left and the curve bends more. Set β₂ > 0: a U shape with a minimum.',
      exam: 'Marginal effect = β₁ + 2β₂x (depends on x); turning point x* = −β₁/(2β₂) ≈ 24.4 years. Check that x* lies inside the data.'
    },
    interaction: {
      what: 'Health cost as a function of BMI for three ages in a model with an Age × BMI interaction (illustrative numbers).',
      x: 'BMI.',
      y: 'Annual health cost.',
      curves: 'Blue = age 25, orange = age 45, green = age 65.',
      change: 'Raise β₃: the lines fan out (BMI matters more for older people). With β₃ = 0 they are parallel.',
      exam: 'Effect of BMI = β₁ + β₃·Age; β₁ alone is the effect at Age = 0. Report the effect at meaningful ages (e.g. the mean).'
    },
    dummy: {
      what: 'Predicted log earnings by education for men and women in the Assignment Q4 model (experience fixed at 10 years).',
      x: 'Years of education.',
      y: 'Predicted log(earnings).',
      curves: 'Blue = men (female = 0); orange = women (female = 1). The vertical gap between them is the gender gap in log points.',
      change: 'δ₀ shifts the women’s line up or down (intercept). δ₁ tilts it (different return to education). With δ₁ = 0 the lines are parallel.',
      exam: 'Women’s intercept = β₀ + δ₀, slope = β₁ + δ₁; gap at educ e = δ₀ + δ₁e. Exact % gap = 100(e^{gap} − 1).'
    },
    ttest: {
      what: 'The t distribution used for t tests, with the rejection region for your α and alternative, and your t statistic.',
      x: 'Value of the t statistic.',
      y: 'Density under H₀.',
      curves: 'Blue = t with the chosen df; dashed grey = N(0, 1); orange shading = rejection region; vertical line = your t.',
      change: 'Few df ⇒ fatter tails and larger critical values. Switching to one-sided moves all of α into one tail (smaller critical value). The readout gives the p-value.',
      exam: 'Reject H₀ if the statistic falls in the shaded region ⟺ p < α. Two-sided 5% large-df critical value: 1.96.'
    },
    ftest: {
      what: 'The F distribution for a joint test, with the critical value and your F statistic (default: the Lecture 9 test-score example, F = 8.01).',
      x: 'Value of the F statistic (always ≥ 0).',
      y: 'Density under H₀.',
      curves: 'Blue curve = F(q, n − k − 1); orange shading = rejection region; vertical line = your F.',
      change: 'Enter R² of the two models, q, n and k: the readout computes F with the R² formula, its critical value and p-value.',
      exam: 'F = [(R²ᵤᵣ − R²ᵣ)/q]/[(1 − R²ᵤᵣ)/(n − k − 1)]. Reject when F exceeds the critical value; the test is one-tailed (right tail only).'
    },
    chi2: {
      what: 'The chi-squared density with m degrees of freedom: the distribution of a sum of m squared standard normals.',
      x: 'Value w (always ≥ 0).',
      y: 'Density.',
      curves: 'Blue curve = χ²ₘ density; grey vertical line = its mean m.',
      change: 'Raising m moves the distribution right (mean m) and spreads it out (variance 2m); it becomes more symmetric.',
      exam: 'χ² is the building block of t = Z/√(W/m) and F = (W/m)/(V/n). Know the definitions.'
    },
    ci: {
      what: '95% confidence intervals for β₁ from 40 independent simulated samples (true β₁ = 2).',
      x: 'Value of β₁.',
      y: 'Sample number (1 to 40).',
      curves: 'Each horizontal segment = one interval β̂₁ ± t·se, the dot = β̂₁; blue intervals cover 2, orange ones miss; grey vertical line = true β₁.',
      change: 'Raise n: intervals get shorter but about 95% still cover 2. “Draw 40 new samples” shows that which ones miss is random.',
      exam: 'The interval is random and the parameter is fixed: “95% of intervals built this way contain β”. Do not say “β lies in this interval with probability 0.95”.'
    },
    hetero: {
      what: 'Simulated saving–income data with homoskedastic or heteroskedastic errors (Lecture 10’s saving example).',
      x: 'Income.',
      y: 'Saving.',
      curves: 'Blue dots = households; orange line = OLS fit.',
      change: 'γ = 0: an even band (homoskedastic). Raise γ: the cloud fans out as income grows. The readout compares usual and robust (White) SEs.',
      exam: 'Fanning-out residuals signal heteroskedasticity. OLS stays unbiased, but usual SEs are wrong: use robust SEs or WLS.'
    },
    wls: {
      what: 'Sampling distributions of the OLS and WLS slope estimates over 600 simulated samples with Var(u|income) = σ²·income.',
      x: 'Estimated slope.',
      y: 'Density.',
      curves: 'Blue = OLS; orange = WLS (weights 1/income); grey vertical line = true slope 0.2.',
      change: 'No controls. Compare the two curves: both centred at 0.2, WLS narrower.',
      exam: 'With the correct h(x), WLS is unbiased and more efficient (BLUE) than OLS. The readout reports the variance ratio Var(WLS)/Var(OLS) < 1.'
    },
    bus: {
      what: 'Lab data: waiting times for 50 buses as a histogram, frequency polygon or ogive.',
      x: 'Waiting time in minutes (classes of width 5).',
      y: 'Histogram/polygon: frequency in each class. Ogive: cumulative share up to each class limit.',
      curves: 'Blue bars = class frequencies; orange line = frequency polygon (joins class midpoints); blue line with dots = ogive.',
      change: 'Switch the graph type to see the same data three ways.',
      exam: 'A long right tail with mean > median signals right skew. Read medians and percentiles off the ogive (where it crosses 50%, 25%…).'
    },
    weights: {
      what: 'Lab data: weights of 110 football players, with a choice of bin widths.',
      x: 'Weight (lbs).',
      y: 'Number of players per bin.',
      curves: 'Blue bars = counts per bin.',
      change: 'Narrow bins (20 lbs) reveal two clusters; wide bins (50 lbs) hide them; very narrow bins (10 lbs) look noisy.',
      exam: 'The choice of bin width changes what a histogram shows: too wide hides structure, too narrow shows noise.'
    },
    metro: {
      what: 'Lab data: average home value against average income for 43 US metro areas, with the least-squares line.',
      x: 'Average personal income ($000).',
      y: 'Average home value ($000).',
      curves: 'Blue dots = metro areas (hover for names); orange line = least-squares line; orange dot = prediction at your income.',
      change: 'Move the income slider to read predictions off the line.',
      exam: 'Interpret b₁ as the change in predicted home value per $1,000 of income; R² is the share of variation explained. Predicting far outside the data range is risky.'
    },
    partial: {
      what: 'The partialling-out result: the multiple-regression coefficient on x₁ equals the slope of y on the part of x₁ unrelated to x₂.',
      x: 'r̂₁: residuals from regressing x₁ on x₂ (x₁ purged of x₂).',
      y: 'y.',
      curves: 'Blue dots = observations plotted against r̂₁; orange line = slope Σr̂y/Σr̂².',
      change: 'Raising |ρ| shrinks the spread of r̂₁ (less independent variation in x₁), but the slope still equals β̂₁. The readout also shows the biased simple-regression slope.',
      exam: 'β̂₁ uses only the variation in x₁ that is uncorrelated with the other regressors: that is what “holding x₂ fixed” means (Assignment Q1).'
    }
  };
})();
