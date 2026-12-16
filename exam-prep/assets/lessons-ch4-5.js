/* Deep teaching layer, chapters 4–5. Numbers are my own illustrations unless marked. */
(function () {
  const R = String.raw;
  const C = window.COURSE = window.COURSE || {};
  const L = C.lessons = C.lessons || {};
  const G = C.formulaGuide = C.formulaGuide || {};

  /* ================================================================ CHAPTER 4 */
  L.ch4 = {
    prereq: R`<p>You need: expected value and variance rules (Chapter 3), especially \(Var(aX+bY)=a^2Var(X)+b^2Var(Y)+2abCov(X,Y)\), and the idea of a standard error (Chapter 2).</p>
<p><b>Normal-table values used in this chapter</b> (Φ is the standard normal CDF, \(\Phi(z)=P(Z\le z)\)): Φ(0.5) = 0.6915, Φ(1) = 0.8413, Φ(1.09) = 0.8621, Φ(1.5) = 0.9332, Φ(1.67) = 0.9525, Φ(1.96) = 0.975, Φ(2) = 0.9772, Φ(2.5) = 0.9938. By symmetry \(\Phi(-z)=1-\Phi(z)\).</p>`,
    topics: [
      {
        id: 'moments', title: 'The sample mean is a random variable: its mean and variance', secs: ['random', 'moments'],
        formulas: ['Mean of the sample average', 'Variance and sd of the sample average'],
        intro: R`<h4>What is it?</h4>
<p>Before you collect data, you do not know which people will end up in your sample. So the sample average \(\bar X\) you are going to compute is <b>uncertain</b>: it is a random variable. If 100 researchers each drew their own random sample, they would get 100 different averages. The distribution of those averages is the <b>sampling distribution</b> of \(\bar X\).</p>
<h4>Why do we care?</h4>
<p>To trust an estimate we must know two things about its sampling distribution: (1) <b>where it is centred</b>: on the truth, or off to one side? (2) <b>how spread out</b> it is: do different samples give similar answers? Every estimator in econometrics, including OLS, is judged by these two questions.</p>
<h4>How does it work?</h4>
<ol><li><b>Random sampling</b> makes \(X_1,\dots,X_n\) <b>i.i.d.</b>: each is drawn from the same population (identically distributed), and one draw tells you nothing about another (independent).</li><li>\(\bar X=\frac1n(X_1+\dots+X_n)\) is a linear combination with weights 1/n, so Chapter 3 rules apply.</li><li><b>Centre:</b> \(E(\bar X)=\frac1n\cdot n\mu=\mu\). On average, the sample mean hits the population mean: it is <b>unbiased</b>.</li><li><b>Spread:</b> \(Var(\bar X)=\frac1{n^2}\cdot n\sigma^2=\frac{\sigma^2}{n}\) (independence removes all covariance terms). Hence \(sd(\bar X)=\sigma/\sqrt n\).</li></ol>
<div class="analogy"><b>Analogy.</b> One noisy thermometer can be off by ±2°. The average of 100 independent thermometers is off by only about ±0.2°: their errors partly cancel. That cancellation is the \(1/\sqrt n\).</div>
<h4>Connection</h4>
<p>OLS estimators are also weighted averages of the data, so the same logic gives \(E(\hat\beta_1)=\beta_1\) and \(Var(\hat\beta_1)=\sigma^2/SST_x\) in Chapter 5.</p>`,
        terms: [
          ['Sampling distribution', 'The distribution of a statistic over all possible random samples.'],
          ['Simple random sampling', 'Every observation is drawn at random from the same population, independently.'],
          ['i.i.d.', 'Independently and identically distributed.'],
          ['Unbiased', 'The estimator equals the true value on average: E(estimator) = parameter.'],
          [R`\(sd(\bar X)=\sigma/\sqrt n\)`, 'How much the sample mean typically varies across samples.']
        ],
        examples: [
          { lvl: 1, title: 'Centre and spread of a sample mean',
            q: R`A population has μ = 60 and σ = 20. For random samples of n = 16, find \(E(\bar X)\), \(Var(\bar X)\) and \(sd(\bar X)\).`,
            ask: 'The mean and spread of the sampling distribution of X̄.',
            given: ['μ = 60, σ = 20, n = 16, random sampling.'],
            find: R`\(E(\bar X)\), \(Var(\bar X)\), \(sd(\bar X)\).`,
            method: R`\(E(\bar X)=\mu\); \(Var(\bar X)=\sigma^2/n\).`,
            why: 'Random sampling ⇒ i.i.d. ⇒ these formulas hold.',
            spot: '“For samples of size n, what are the mean and SD of the sample mean?”',
            steps: [R`\(E(\bar X)=60\).`, R`\(\sigma^2=400\); \(Var(\bar X)=400/16=25\).`, R`\(sd(\bar X)=\sqrt{25}=5\) (= 20/4).`],
            answer: R`\(E(\bar X)=60\), \(Var(\bar X)=25\), \(sd(\bar X)=5\).`,
            logic: R`<p>Individuals vary by about 20 around 60; sample means of 16 vary by only about 5. Divide the variance by n, or the SD by √n.</p>` },
          { lvl: 2, title: 'The share of heads as a sample mean',
            q: R`Flip a fair coin n = 100 times. Let \(X_i=1\) for heads, 0 for tails. Find the mean and SD of \(\bar X\), the share of heads. What happens for n = 400?`,
            ask: 'Sampling distribution of a proportion.',
            given: [R`Each \(X_i\) is 0/1 with p = 0.5.`, 'n = 100, then 400.'],
            find: R`\(E(\bar X)\) and \(sd(\bar X)\) for both n.`,
            method: R`A share is a sample mean of 0/1 variables: \(\mu=p\), \(\sigma^2=p(1-p)\).`,
            why: 'Recognising a proportion as a mean lets you use the same formulas.',
            spot: '“Share”, “proportion”, “percentage of …” in a random sample.',
            steps: [
              R`\(\mu=0.5\), \(\sigma^2=0.5\times0.5=0.25\).`,
              R`n = 100: \(E(\bar X)=0.5\), \(Var(\bar X)=0.25/100=0.0025\), \(sd=0.05\).`,
              R`n = 400: \(Var=0.25/400=0.000625\), \(sd=0.025\).`
            ],
            answer: 'Mean 0.5 in both cases; SD 0.05 (n = 100) and 0.025 (n = 400).',
            logic: R`<p>Quadrupling the sample halves the SD. With 100 flips a share of 0.55 is only one SD away from 0.5 (nothing unusual). With 400 flips it is two SDs away (rare).</p>` },
          { lvl: 3, title: 'Why independence matters (exam style)',
            q: R`\(X_1,X_2\) each have variance σ² = 4. (a) Derive \(Var(\bar X)\) step by step if they are independent. (b) Repeat if \(Corr(X_1,X_2)=0.5\). (c) What does this tell you about the formula σ²/n?`,
            ask: 'Derive Var(X̄) and see what happens when the i.i.d. assumption fails.',
            given: ['σ² = 4 for each.', 'Case (a): independent. Case (b): correlation 0.5.'],
            find: R`\(Var(\bar X)\) in both cases.`,
            method: R`\(Var(\tfrac12X_1+\tfrac12X_2)=\tfrac14Var(X_1)+\tfrac14Var(X_2)+2\cdot\tfrac12\cdot\tfrac12Cov\).`,
            why: 'X̄ is a linear combination; the covariance term is zero only under independence.',
            spot: '“Derive the variance of the sample mean”, “what if observations are correlated?”',
            steps: [
              R`(a) Cov = 0: \(\tfrac14(4)+\tfrac14(4)+0=2=\sigma^2/n\). ✓`,
              R`(b) \(Cov=0.5\times2\times2=2\). Cross term: \(2\cdot\tfrac12\cdot\tfrac12\cdot2=1\).`,
              R`\(Var(\bar X)=1+1+1=3\), not 2.`,
              R`(c) σ²/n relies on independence. Positively correlated observations (e.g. students from the same class, repeated data on the same firm) carry less independent information, so \(\bar X\) is noisier than σ²/n suggests.`
            ],
            answer: R`(a) 2. (b) 3. (c) σ²/n understates the variance when observations are positively correlated.`,
            logic: R`<p>Each step of the derivation used an assumption: identical distribution (same μ and σ²) for the mean and the variance terms, independence for dropping covariances. Exam derivations reward naming the assumption at each step.</p>` }
        ],
        mistakes: [
          ['Writing sd(X̄) = σ/n.', 'Mixing up the variance and SD formulas.', 'Var divides by n; SD divides by √n.'],
          ['Thinking X̄ is a fixed number.', 'After computing it, it looks fixed.', 'Before sampling it is random; its sampling distribution describes how it would vary.'],
          ['Forgetting that Var(X̄) = σ²/n needs independence.', 'The i.i.d. assumption is easy to overlook.', 'Correlated observations add covariance terms.']
        ],
        confuse: [
          ['Distribution of X (population)', R`Sampling distribution of \(\bar X\)`, R`Same centre μ, but \(\bar X\) has variance σ²/n instead of σ².`],
          [R`\(sd(\bar X)=\sigma/\sqrt n\)`, R`\(se(\bar X)=s/\sqrt n\)`, 'True SD (σ known) vs its estimate.'],
          ['Unbiased', 'Precise', 'Centred on the truth vs small spread. An estimator can be one without the other.']
        ],
        tips: [
          'Proportions are means of 0/1 variables: σ² = p(1 − p).',
          'To halve the SD of X̄, multiply n by 4.',
          'For “derive” questions, write X̄ as Σ(1/n)Xᵢ and apply E and Var rules, naming the i.i.d. assumption.'
        ],
        practice: [
          { lvl: 1, type: 'num', q: R`σ = 12, n = 9. Find \(sd(\bar X)\).`, answer: 4, hint: R`\(\sigma/\sqrt n\).`, wrong: [[1.3333, 'Divide by √9 = 3, not by 9.']], sol: '12/3 = 4.' },
          { lvl: 1, type: 'num', q: R`σ² = 50, n = 25. Find \(Var(\bar X)\).`, answer: 2, hint: 'σ²/n.', sol: '50/25 = 2.' },
          { lvl: 1, type: 'tf', q: R`Under random sampling, \(E(\bar X)=\mu\).`, answer: true, why: 'X̄ is unbiased for μ.', sol: 'True.' },
          { lvl: 2, type: 'num', q: R`p = 0.2, n = 400. Find \(sd(\bar X)\) of the sample proportion.`, answer: 0.02, hint: R`\(\sqrt{p(1-p)/n}\).`, sol: R`\(\sqrt{0.16/400}=\sqrt{0.0004}=0.02\).` },
          { lvl: 2, type: 'num', q: R`σ = 16. What n gives \(sd(\bar X)=2\)?`, answer: 64, hint: R`\(\sqrt n=\sigma/sd\).`, sol: R`\(\sqrt n=8\Rightarrow n=64\).` },
          { lvl: 2, type: 'mcq', q: 'If n is multiplied by 9, sd(X̄) is…', options: ['divided by 9', 'divided by 3', 'multiplied by 3', 'unchanged'], answer: 1, why: ['That is what happens to the variance.', 'Correct: √9 = 3.', 'More data reduces spread.', 'It falls with √n.'], sol: R`\(sd\propto1/\sqrt n\).` },
          { lvl: 3, type: 'num', q: R`\(X_1,X_2\) with variance 9 each and Cov = −3. Find \(Var\big((X_1+X_2)/2\big)\).`, answer: 3, hint: R`\(\tfrac14\cdot9+\tfrac14\cdot9+2\cdot\tfrac14\cdot(-3)\).`, sol: '2.25 + 2.25 − 1.5 = 3.' },
          { lvl: 3, type: 'num', q: R`\(X_1,X_2,X_3\) i.i.d. with σ² = 6. Find \(Var(X_1+X_2+X_3)\) (the sum, not the mean).`, answer: 18, hint: 'Variances of independent variables add.', wrong: [[2, 'That is the variance of the mean; the sum has variance nσ².']], sol: '3 × 6 = 18.' },
          { lvl: 3, type: 'mcq', q: R`Which estimator of μ is unbiased but does NOT get more precise as n grows?`, options: [R`\(\bar X\)`, R`\(X_1\) (just the first observation)`, R`\(\bar X+1/n\)`, R`\(0.5\bar X\)`], answer: 1, why: [R`\(\bar X\) is unbiased and its variance σ²/n shrinks.`, R`Correct: \(E(X_1)=\mu\) but \(Var(X_1)=\sigma^2\) whatever n is.`, 'This is biased (by 1/n), although the bias vanishes.', 'This is biased: its mean is 0.5μ.'], sol: 'Using only one observation wastes the information in the rest.' }
        ],
        take: [
          'A statistic is random before sampling; its distribution across samples is the sampling distribution.',
          R`Random sampling ⇒ i.i.d. ⇒ \(E(\bar X)=\mu\) (unbiased) and \(Var(\bar X)=\sigma^2/n\).`,
          R`\(sd(\bar X)=\sigma/\sqrt n\): four times the data, half the spread.`,
          'Correlated observations break the σ²/n formula.'
        ]
      },
      {
        id: 'exact', title: 'Exact distributions and normal probabilities', secs: ['exact'],
        formulas: ['Exact result for normal data'],
        intro: R`<h4>What is it?</h4>
<p>Knowing the mean and SD of \(\bar X\) is not enough to compute probabilities such as \(P(\bar X&lt;95)\). For that we need the whole <b>shape</b> of its distribution. Sometimes we know the shape <b>exactly</b> for any sample size: if the data are normal, \(\bar X\) is exactly normal. Otherwise we rely on a large-sample <b>approximation</b> (the CLT, Topic 4.4).</p>
<h4>Why?</h4>
<p>Probabilities about \(\bar X\) are what tests and confidence intervals are built on. “Is a sample mean of 95 surprising if μ = 100?” is a probability question.</p>
<h4>How to compute a normal probability, step by step</h4>
<ol><li>Write the distribution: \(\bar X\sim N(\mu,\sigma^2/n)\).</li><li>Compute \(sd(\bar X)=\sigma/\sqrt n\).</li><li><b>Standardise:</b> \(z=(\text{value}-\mu)/sd(\bar X)\). This counts “how many SDs from the mean”.</li><li>Look up \(\Phi(z)\) and use symmetry: \(P(Z&gt;z)=1-\Phi(z)\), \(P(Z&lt;-z)=1-\Phi(z)\).</li></ol>
<div class="analogy"><b>Analogy.</b> Standardising is like converting temperatures from different cities into “degrees above normal for that city”. After converting, one table (the standard normal) works for everyone.</div>
<p><b>Exact vs asymptotic.</b> “Exact” means the result holds for every n. “Asymptotic” means it holds only approximately and becomes exact as n → ∞.</p>`,
        terms: [
          ['Normal distribution N(μ, σ²)', 'The symmetric bell-shaped distribution with mean μ and variance σ².'],
          ['Standard normal Z', 'N(0, 1). Its CDF is Φ(z).'],
          ['Standardising', 'z = (x − mean)/SD: the number of SDs a value is from the mean.'],
          ['Exact (finite-sample) distribution', 'Holds for every n.'],
          ['Asymptotic distribution', 'An approximation that becomes exact as n → ∞.']
        ],
        examples: [
          { lvl: 1, title: 'A probability about X̄ with normal data',
            q: R`IQ scores are N(100, 15²). For n = 9, find \(P(\bar X&lt;95)\).`,
            ask: 'A probability about the sample mean.',
            given: ['Normal data, μ = 100, σ = 15, n = 9.'],
            find: R`\(P(\bar X&lt;95)\).`,
            method: 'Exact normality of X̄, then standardise.',
            why: 'The data are normal, so X̄ is exactly normal even with n = 9.',
            spot: 'Normal population + small n + probability about the mean.',
            steps: [R`\(\bar X\sim N(100,225/9)=N(100,25)\), sd = 5.`, R`\(z=(95-100)/5=-1\).`, R`\(P(Z&lt;-1)=1-\Phi(1)=1-0.8413=0.1587\).`],
            answer: R`\(P(\bar X&lt;95)\approx0.159\).`,
            logic: R`<p>A single person below 95 is common (z = −0.33). An <em>average</em> of 9 people below 95 is rarer (z = −1), because averages vary less.</p>` },
          { lvl: 2, title: 'Probability of an interval',
            q: R`\(X_i\sim N(50,100)\) i.i.d., n = 25. Find \(P(46&lt;\bar X&lt;54)\).`,
            ask: 'Probability that X̄ lands within ±4 of μ.',
            given: ['μ = 50, σ² = 100 (σ = 10), n = 25.'],
            find: R`\(P(46&lt;\bar X&lt;54)\).`,
            method: R`Standardise both ends; \(P(a&lt;Z&lt;b)=\Phi(b)-\Phi(a)\).`,
            why: 'Normal data ⇒ exact normal X̄.',
            spot: '“Between”, “within … of the mean”.',
            steps: [R`\(sd(\bar X)=10/5=2\).`, R`\(z_1=(46-50)/2=-2\), \(z_2=(54-50)/2=2\).`, R`\(\Phi(2)-\Phi(-2)=0.9772-0.0228=0.9544\).`],
            answer: R`≈ 0.954.`,
            logic: R`<p>About 95% of sample means fall within 2 SDs of μ. This “±2 SD” rule is the core of 95% confidence intervals (Chapter 9).</p>` },
          { lvl: 3, title: 'Choosing n for a precision target (exam style)',
            q: R`Daily sales are N(μ, 5²). How large must n be so that \(P(|\bar X-\mu|&lt;1)\ge0.95\)?`,
            ask: 'The sample size that keeps X̄ within 1 of μ with 95% probability.',
            given: ['σ = 5, normal data.', 'Target: 95% within ±1.'],
            find: 'The minimum n.',
            method: R`\(P(|Z|&lt;1.96)=0.95\), so require \(1.96\,\sigma/\sqrt n\le1\).`,
            why: 'Standardising turns the condition into one about Z.',
            spot: '“How many observations are needed so that…”.',
            steps: [
              R`\(P(|\bar X-\mu|&lt;1)=P(|Z|&lt;1/(5/\sqrt n))=P(|Z|&lt;\sqrt n/5)\).`,
              R`Need \(\sqrt n/5\ge1.96\Rightarrow\sqrt n\ge9.8\).`,
              R`\(n\ge96.04\Rightarrow n=97\) (always round <b>up</b>).`
            ],
            answer: 'n = 97.',
            logic: R`<p>Round up because n = 96 would fall just short. The same calculation underlies survey sample-size planning.</p>` }
        ],
        mistakes: [
          ['Standardising with σ instead of σ/√n.', 'Using the population SD for a mean.', R`For \(\bar X\), the SD is \(\sigma/\sqrt n\).`],
          ['Saying X̄ is exactly normal for non-normal data.', 'Confusing exact and CLT results.', 'Exact normality needs normal data; otherwise it is approximate (large n).'],
          ['Rounding n down.', 'Normal rounding rules.', 'Sample sizes must meet the target, so round up.']
        ],
        confuse: [['Exact distribution', 'Asymptotic distribution', 'Holds for every n vs approximation for large n.'], ['Φ(z)', 'P(Z > z)', 'Left area vs right area = 1 − Φ(z).']],
        tips: ['Draw a bell curve and shade the area: it prevents sign mistakes.', 'Memorise Φ(1.96) = 0.975 and Φ(2) ≈ 0.977.', '“Exact” in the question ⇒ normal data assumed.'],
        practice: [
          { lvl: 1, type: 'num', q: R`\(\bar X\sim N(20,4)\). Find z for \(\bar X=23\).`, answer: 1.5, hint: 'sd = √4 = 2.', wrong: [[0.75, 'Divide by the SD (2), not the variance (4).']], sol: '(23 − 20)/2 = 1.5.' },
          { lvl: 1, type: 'num', q: 'P(Z > 1.5) = ? (4 decimals)', answer: 0.0668, tol: 0.0005, hint: '1 − Φ(1.5).', sol: '1 − 0.9332 = 0.0668.' },
          { lvl: 1, type: 'tf', q: 'If the data are normal, X̄ is exactly normal for any n.', answer: true, why: 'Sums of independent normals are normal.', sol: 'True.' },
          { lvl: 2, type: 'num', q: R`N(100, 15²), n = 25. Find \(P(\bar X&gt;106)\) (4 decimals).`, answer: 0.0228, tol: 0.0005, hint: 'sd = 3; z = 2.', sol: 'P(Z > 2) = 0.0228.' },
          { lvl: 2, type: 'num', q: R`N(50, 100), n = 4. Find \(P(\bar X&lt;45)\) (4 decimals).`, answer: 0.1587, tol: 0.0005, hint: 'sd = 10/2 = 5.', sol: 'z = −1 ⇒ 0.1587.' },
          { lvl: 2, type: 'mcq', q: 'Which result is exact (valid for every n)?', options: ['X̄ ≈ normal for skewed data with n = 40', 'X̄ ~ N(μ, σ²/n) when Xᵢ ~ N(μ, σ²) i.i.d.', 'X̄ → μ in probability', 'The CLT'], answer: 1, why: ['That uses the CLT (approximate).', 'Correct.', 'The LLN is a limit (large-n) result.', 'The CLT is asymptotic.'], sol: 'Only the normal-data result is exact.' },
          { lvl: 3, type: 'num', q: R`σ = 10, normal data. Minimum n so that \(P(|\bar X-\mu|&lt;2)\ge0.95\)?`, answer: 97, tol: 0, hint: R`\(1.96\times10/\sqrt n\le2\).`, wrong: [[96, 'n = 96.04 must be rounded up.']], sol: R`\(\sqrt n\ge9.8\Rightarrow n\ge96.04\Rightarrow97\).` },
          { lvl: 3, type: 'num', q: R`N(200, 40²), n = 16. Find \(P(190&lt;\bar X&lt;220)\) (4 decimals).`, answer: 0.8185, tol: 0.001, hint: 'sd = 40/4 = 10; z = −1 and 2.', sol: 'Φ(2) − Φ(−1) = 0.9772 − 0.1587 = 0.8185.' },
          { lvl: 3, type: 'num', q: R`N(μ, 9²). With n = 36, what is \(P(|\bar X-\mu|&lt;3)\)? (4 decimals)`, answer: 0.9544, tol: 0.001, hint: 'sd = 1.5; z = 2.', sol: '2Φ(2) − 1 = 0.9544.' }
        ],
        take: [
          R`Normal data ⇒ \(\bar X\sim N(\mu,\sigma^2/n)\) exactly, for any n.`,
          R`Standardise with \(sd(\bar X)=\sigma/\sqrt n\), then use Φ.`,
          'About 95% of sample means fall within 1.96 SDs of μ.',
          'Exact = any n; asymptotic = large-n approximation.'
        ]
      },
      {
        id: 'lln', title: 'The law of large numbers and consistency', secs: ['lln'],
        formulas: ['Law of large numbers'],
        intro: R`<h4>What is it?</h4>
<p>The <b>law of large numbers (LLN)</b> says that as the sample grows, the sample mean gets closer and closer to the population mean, with probability approaching 1. An estimator with this property is <b>consistent</b>.</p>
<h4>Why do we need it?</h4>
<p>Unbiasedness says “right on average across samples”. But you only have <em>one</em> sample. Consistency says: if your one sample is big enough, your estimate is very likely to be close to the truth. It is the minimum requirement for a good estimator in econometrics.</p>
<h4>How does it work?</h4>
<ol><li>\(Var(\bar X)=\sigma^2/n\to0\) as \(n\to\infty\).</li><li>A distribution centred at μ with shrinking spread piles up all its probability around μ.</li><li>So for any small distance ε, \(P(|\bar X-\mu|&gt;\varepsilon)\to0\). We write \(\bar X\xrightarrow{p}\mu\).</li></ol>
<p><b>Conditions (lecture):</b> i.i.d. observations and finite variance (σ² &lt; ∞: extreme outliers are unlikely).</p>
<div class="analogy"><b>Analogy.</b> Flip a coin 10 times and you might get 70% heads. Flip it 10,000 times and the share will be extremely close to 50%. The LLN is the guarantee behind casinos and insurance companies.</div>`,
        terms: [
          ['Law of large numbers', 'X̄ gets arbitrarily close to μ with probability → 1 as n → ∞.'],
          ['Convergence in probability (→ᵖ)', 'The chance of being more than any small ε away from the target goes to 0.'],
          ['Consistency', 'An estimator converges in probability to the true parameter.'],
          ['Finite variance', 'σ² < ∞: extreme outliers are unlikely.']
        ],
        examples: [
          { lvl: 1, title: 'Watch the spread shrink',
            q: R`Coin flips (σ² = 0.25). Compute \(sd(\bar X)\) for n = 100, 10,000 and 1,000,000.`,
            ask: 'How the spread of the share of heads changes with n.',
            given: ['σ² = 0.25.'],
            find: 'Three SDs.',
            method: R`\(sd(\bar X)=\sqrt{0.25/n}=0.5/\sqrt n\).`,
            why: 'The LLN works through this shrinking spread.',
            spot: '“What happens as n increases?”',
            steps: [R`n = 100: 0.5/10 = 0.05.`, R`n = 10,000: 0.5/100 = 0.005.`, R`n = 1,000,000: 0.5/1000 = 0.0005.`],
            answer: 'SD = 0.05, 0.005, 0.0005.',
            logic: R`<p>The spread heads to 0, so the share of heads collapses onto 0.5. That is convergence in probability.</p>` },
          { lvl: 2, title: 'Probability of being close to μ',
            q: R`σ = 1. Using the normal approximation, find \(P(|\bar X-\mu|&lt;0.1)\) for n = 25, 400 and 10,000.`,
            ask: 'How the probability of being within 0.1 of μ changes with n.',
            given: ['σ = 1, ε = 0.1.'],
            find: 'Three probabilities.',
            method: R`\(P(|Z|&lt;0.1\sqrt n/\sigma)=2\Phi(0.1\sqrt n)-1\).`,
            why: 'This makes the LLN concrete: the probability → 1.',
            spot: '“Show that the probability approaches 1”.',
            steps: [
              R`n = 25: sd = 0.2, z = 0.5 ⇒ \(2(0.6915)-1=0.383\).`,
              R`n = 400: sd = 0.05, z = 2 ⇒ \(2(0.9772)-1=0.954\).`,
              R`n = 10,000: sd = 0.01, z = 10 ⇒ ≈ 1.000.`
            ],
            answer: '0.383 → 0.954 → ≈ 1.',
            logic: R`<p>No matter how small you choose ε, a large enough n makes the probability of being within ε as close to 1 as you like. That is the definition of \(\xrightarrow{p}\).</p>` },
          { lvl: 3, title: 'Unbiased vs consistent (exam style)',
            q: R`Three estimators of μ from i.i.d. data with variance σ²: \(A=\bar X\), \(B=X_1\), \(C=\bar X+\tfrac1n\). For each, find its mean and variance and decide whether it is unbiased and whether it is consistent.`,
            ask: 'Classify estimators by bias and consistency.',
            given: ['Three formulas.'],
            find: 'E, Var, unbiased?, consistent?',
            method: 'Unbiased: E = μ for every n. Consistent: bias → 0 and variance → 0 as n → ∞.',
            why: 'These two criteria answer different questions.',
            spot: '“Is this estimator unbiased? consistent?”',
            steps: [
              R`A: \(E=\mu\), \(Var=\sigma^2/n\to0\) ⇒ unbiased and consistent.`,
              R`B: \(E=\mu\), \(Var=\sigma^2\) (does not shrink) ⇒ unbiased but <b>not</b> consistent.`,
              R`C: \(E=\mu+1/n\) (biased), but bias → 0 and \(Var=\sigma^2/n\to0\) ⇒ biased but <b>consistent</b>.`
            ],
            answer: 'A: unbiased & consistent. B: unbiased, inconsistent. C: biased, consistent.',
            logic: R`<p>Unbiasedness is about the centre for fixed n; consistency is about what happens as n grows. Neither implies the other. In Chapter 9, OLS is shown to be consistent under weaker assumptions than unbiasedness.</p>` }
        ],
        mistakes: [
          ['Equating consistency with unbiasedness.', 'Both sound like “correct”.', 'Unbiased: right on average for each n. Consistent: close to the truth for large n.'],
          ['Thinking the LLN makes every sample mean equal μ.', 'Overstating the theorem.', 'It is about probabilities approaching 1 as n → ∞.'],
          ['Forgetting the conditions.', 'They seem technical.', 'i.i.d. and finite variance are in the lecture; state them.']
        ],
        confuse: [['LLN', 'CLT', 'LLN: where X̄ goes (μ). CLT: the shape of its fluctuations (normal).'], ['Consistent', 'Unbiased', 'Large-sample property vs fixed-n property.']],
        tips: ['State the LLN with its conditions: i.i.d., finite variance.', 'To show consistency: bias → 0 and variance → 0.', 'Key concept #16 is about consistency: learn the definition in words.'],
        practice: [
          { lvl: 1, type: 'tf', q: 'The LLN says that X̄ converges in probability to μ as n → ∞.', answer: true, why: 'This is the statement.', sol: 'True.' },
          { lvl: 1, type: 'mcq', q: 'Which condition is required by the LLN in the lecture?', options: ['Normal data', 'Finite variance and i.i.d. data', 'n ≥ 30', 'μ = 0'], answer: 1, why: ['Not required.', 'Correct.', 'A rule of thumb for the CLT, not a condition for the LLN.', 'Not required.'], sol: 'i.i.d. + σ² < ∞.' },
          { lvl: 1, type: 'num', q: R`σ² = 4. Find \(Var(\bar X)\) for n = 400.`, answer: 0.01, hint: 'σ²/n.', sol: '4/400 = 0.01.' },
          { lvl: 2, type: 'mcq', q: R`Estimator \(\bar X+\frac{5}{n}\) is…`, options: ['unbiased and consistent', 'biased and consistent', 'unbiased and inconsistent', 'biased and inconsistent'], answer: 1, why: ['Its mean is μ + 5/n.', 'Correct: the bias 5/n → 0 and the variance → 0.', 'It is biased.', 'The bias disappears as n grows.'], sol: 'Bias vanishes and variance vanishes ⇒ consistent.' },
          { lvl: 2, type: 'num', q: R`σ = 2. Using the normal approximation, \(P(|\bar X-\mu|&lt;0.2)\) for n = 400? (4 decimals)`, answer: 0.9544, tol: 0.001, hint: 'sd = 0.1, z = 2.', sol: '2Φ(2) − 1 = 0.9544.' },
          { lvl: 2, type: 'tf', q: 'An unbiased estimator is always consistent.', answer: false, why: 'X₁ is unbiased but its variance never shrinks.', sol: 'False.' },
          { lvl: 3, type: 'mcq', q: R`Estimator \(\tfrac{1}{n-1}\sum X_i\) for μ (i.i.d., finite variance):`, options: ['unbiased', 'biased but consistent', 'inconsistent', 'undefined'], answer: 1, why: [R`Its mean is \(\frac{n}{n-1}\mu\neq\mu\) (if μ ≠ 0).`, R`Correct: the factor n/(n − 1) → 1 and the variance → 0.`, 'It converges to μ.', 'It is defined for n ≥ 2.'], sol: R`\(E=\frac{n}{n-1}\mu\to\mu\), Var → 0.` },
          { lvl: 3, type: 'num', q: R`σ = 5. Smallest n such that \(sd(\bar X)\le0.1\)?`, answer: 2500, tol: 0, hint: R`\(5/\sqrt n\le0.1\).`, sol: R`\(\sqrt n\ge50\Rightarrow n\ge2500\).` },
          { lvl: 3, type: 'tf', q: 'If observations have infinite variance (huge outliers are common), the LLN as stated in the lecture may fail.', answer: true, why: 'Finite variance is one of its conditions.', sol: 'True.' }
        ],
        take: [
          R`LLN: \(\bar X\xrightarrow{p}\mu\) under i.i.d. sampling with finite variance.`,
          'Consistency = estimator converges in probability to the true value.',
          'Unbiased ≠ consistent: check bias → 0 and variance → 0.'
        ]
      },
      {
        id: 'clt', title: 'The central limit theorem', secs: ['clt'],
        formulas: ['Central limit theorem'],
        intro: R`<h4>What is it?</h4>
<p>The <b>central limit theorem (CLT)</b> says: whatever the shape of the population (skewed, lumpy, 0/1), the <b>sample mean</b> is approximately <b>normally</b> distributed when n is large, with mean μ and variance σ²/n.</p>
<h4>Why is it so important?</h4>
<p>Real economic data are rarely normal: incomes, waiting times and house prices are skewed. Without the CLT we could not compute probabilities for \(\bar X\) or for regression coefficients. With it, the normal table works in large samples, so t tests and confidence intervals work too (Chapter 9).</p>
<h4>How does it work?</h4>
<ol><li>Averaging mixes many independent pieces; extreme values in one direction tend to be offset by values in the other.</li><li>As n grows, the distribution of \(\bar X\) becomes bell-shaped and narrower.</li><li>Standardise: \(Z=\dfrac{\bar X-\mu}{\sigma/\sqrt n}\overset{a}{\sim}N(0,1)\).</li><li>“Large enough” depends on skewness: n ≈ 30 is often fine; very skewed data need more.</li></ol>
<div class="analogy"><b>Analogy.</b> One die roll is flat (1–6 equally likely). The average of two dice peaks at 3.5. The average of ten dice is already a near-perfect bell. Use the CLT chart in this section to see it happen.</div>`,
        terms: [
          ['Central limit theorem', 'For large n, the standardised sample mean is approximately N(0, 1), whatever the population shape (finite variance).'],
          ['Convergence in distribution (→ᵈ)', 'The distribution of a statistic approaches a limit distribution.'],
          [R`\(\overset{a}{\sim}\)`, '“Is approximately distributed as” (for large n).'],
          ['Asymptotic normality', 'Being approximately normal in large samples.']
        ],
        examples: [
          { lvl: 1, title: 'CLT probability for skewed data',
            q: R`Delivery times are right-skewed with μ = 30 min and σ = 8 min. For n = 64 deliveries, approximate \(P(\bar X&gt;31.5)\).`,
            ask: 'Probability about the mean of non-normal data.',
            given: ['μ = 30, σ = 8, n = 64, data skewed.'],
            find: R`\(P(\bar X&gt;31.5)\).`,
            method: R`CLT: \(\bar X\overset{a}{\sim}N(\mu,\sigma^2/n)\); standardise.`,
            why: 'Data are not normal, but n is large.',
            spot: 'Non-normal (skewed) data + large n + probability about a mean.',
            steps: [R`\(sd(\bar X)=8/\sqrt{64}=1\).`, R`\(z=(31.5-30)/1=1.5\).`, R`\(P(Z&gt;1.5)=1-0.9332=0.0668\).`],
            answer: '≈ 0.067.',
            logic: R`<p>Always say “approximately, by the CLT” when the data are not normal: that is the exam phrase that earns the mark.</p>` },
          { lvl: 2, title: 'A sample proportion',
            q: R`30% of customers buy a product. In a random sample of 100, approximate the probability that more than 35% buy.`,
            ask: 'Probability about a sample share.',
            given: ['p = 0.3, n = 100.'],
            find: R`\(P(\bar X&gt;0.35)\).`,
            method: R`Share = mean of 0/1 ⇒ CLT with σ² = p(1 − p).`,
            why: 'The 0/1 data are very non-normal, but n = 100 is large.',
            spot: '“Proportion/percentage in a sample of n”.',
            steps: [R`\(sd(\bar X)=\sqrt{0.3(0.7)/100}=\sqrt{0.0021}=0.0458\).`, R`\(z=(0.35-0.30)/0.0458=1.09\).`, R`\(P(Z&gt;1.09)=1-0.8621=0.138\).`],
            answer: '≈ 0.14.',
            logic: R`<p>A 0/1 variable is as non-normal as it gets, yet its average is approximately normal. This is why linear probability models (Chapter 8) can still use normal-based inference in large samples.</p>` },
          { lvl: 3, title: 'Totals instead of means (exam style)',
            q: R`An insurer has 36 independent claims, each with mean 500 and SD 300 (highly skewed). Approximate the probability that the <b>total</b> exceeds 21,000.`,
            ask: 'A probability about a sum.',
            given: ['n = 36, μ = 500, σ = 300.'],
            find: R`\(P(S&gt;21000)\), \(S=\sum X_i\).`,
            method: R`\(S=n\bar X\): mean nμ, variance nσ², approximately normal by the CLT.`,
            why: 'A sum is just n times the mean, so the CLT applies.',
            spot: '“Total”, “sum of n independent …”.',
            steps: [
              R`\(E(S)=36\times500=18{,}000\).`,
              R`\(Var(S)=36\times300^2=3{,}240{,}000\); \(sd(S)=1{,}800\) (= 6 × 300).`,
              R`\(z=(21000-18000)/1800=1.67\).`,
              R`\(P(Z&gt;1.67)=1-0.9525=0.0475\).`,
              R`Caveat: with very skewed claims n = 36 may not be “large enough”, so treat this as a rough approximation.`
            ],
            answer: '≈ 0.048.',
            logic: R`<p>Same standardisation, different scaling: for a sum the SD grows like √n, for a mean it shrinks like 1/√n. Mentioning the skewness caveat shows you understand when the CLT may fail.</p>` }
        ],
        mistakes: [
          ['Saying the CLT makes the data normal.', 'Misreading the theorem.', 'It is the sample mean (or sum) that becomes approximately normal.'],
          ['Using σ/n.', 'Formula slip.', 'σ/√n.'],
          ['Treating n = 30 as a law.', 'Rule of thumb memorised as a rule.', 'Skewed data need larger n.']
        ],
        confuse: [['CLT (approximate, large n)', 'Exact normal result', 'Non-normal data vs normal data.'], ['Mean: sd σ/√n', 'Sum: sd σ√n', 'Divide vs multiply by √n.']],
        tips: ['Key concept #2 is the CLT: state it with conditions (i.i.d., finite variance, large n).', 'Write “by the CLT, approximately …” whenever data are not normal.', 'For proportions use σ² = p(1 − p).'],
        practice: [
          { lvl: 1, type: 'tf', q: 'The CLT says individual observations become normal when n is large.', answer: false, why: 'It is the sample mean that becomes approximately normal.', sol: 'False.' },
          { lvl: 1, type: 'num', q: R`μ = 10, σ = 7, n = 49. Approximate \(P(\bar X&gt;12)\) (4 decimals).`, answer: 0.0228, tol: 0.0005, hint: 'sd = 1, z = 2.', sol: '1 − 0.9772 = 0.0228 (the lab bus example).' },
          { lvl: 1, type: 'mcq', q: 'The CLT requires…', options: ['normal data', 'i.i.d. data with finite variance and large n', 'a small sample', 'a symmetric population'], answer: 1, why: ['That would make it unnecessary.', 'Correct.', 'It is a large-sample result.', 'Not needed.'], sol: 'i.i.d., finite variance, n large.' },
          { lvl: 2, type: 'num', q: 'p = 0.5, n = 100. Approximate P(share > 0.6) (4 decimals).', answer: 0.0228, tol: 0.0005, hint: 'sd = 0.05.', sol: 'z = 2 ⇒ 0.0228.' },
          { lvl: 2, type: 'num', q: R`μ = 40, σ = 12, n = 36. Approximate \(P(38&lt;\bar X&lt;42)\) (4 decimals).`, answer: 0.6826, tol: 0.001, hint: 'sd = 2.', sol: 'z = ±1 ⇒ 0.8413 − 0.1587 = 0.6826.' },
          { lvl: 2, type: 'mcq', q: 'For which data would n = 30 most likely be too small for the CLT to be accurate?', options: ['Heights', 'Test scores between 40 and 100', 'Lottery winnings (mostly 0, rarely huge)', 'Daily temperatures'], answer: 2, why: ['Roughly symmetric.', 'Moderately symmetric.', 'Correct: extremely skewed.', 'Roughly symmetric.'], sol: 'The more skewed the data, the larger n must be.' },
          { lvl: 3, type: 'num', q: 'Sum of 25 independent values with mean 4 and SD 2. Approximate P(sum > 110) (4 decimals).', answer: 0.1587, tol: 0.0005, hint: 'E(sum) = 25 × 4 = 100, sd(sum) = 2 × √25 = 10.', wrong: [[0.0228, 'Check the SD of the sum: σ√n = 2 × 5 = 10, so z = 1, not 2.']], sol: 'z = (110 − 100)/10 = 1 ⇒ P(Z > 1) = 0.1587.' },
          { lvl: 3, type: 'num', q: R`\(\sqrt n(\bar X-\mu)\xrightarrow{d}N(0,\sigma^2)\) with σ² = 16. For n = 100, what is the approximate SD of \(\bar X\)?`, answer: 0.4, hint: R`\(\sigma/\sqrt n\).`, sol: '4/10 = 0.4.' },
          { lvl: 3, type: 'tf', q: 'The CLT is why t tests on regression coefficients remain approximately valid in large samples even if the errors are not normal.', answer: true, why: 'Chapter 9: asymptotic normality of OLS.', sol: 'True.' }
        ],
        take: [
          R`CLT: \(\frac{\bar X-\mu}{\sigma/\sqrt n}\overset{a}{\sim}N(0,1)\) for large n, whatever the population shape (finite variance).`,
          'LLN tells where X̄ goes; CLT tells the shape of its fluctuations.',
          'n ≈ 30 is a rule of thumb; skewed data need more.',
          'Sums: mean nμ, SD σ√n.'
        ]
      }
    ]
  };

  /* ================================================================ CHAPTER 5 */
  L.ch5 = {
    prereq: R`<p>You need: the CEF and error term (Chapter 1), sample variance and the shortcut sums (Chapter 2), covariance, correlation and the law of iterated expectations (Chapter 3), and unbiasedness and standard errors (Chapters 2 and 4).</p>
<p><b>Running dataset for this chapter</b> (my own): four workers with x = years of experience 1, 2, 3, 4 and y = hourly wage 3, 5, 4, 8. Topic 5.2 computes the regression line from it; later topics reuse it.</p>`,
    topics: [
      {
        id: 'model', title: 'The regression model and the zero conditional mean assumption', secs: ['model', 'zcm'],
        intro: R`<h4>What is it?</h4>
<p>The <b>simple regression model</b> \(y=\beta_0+\beta_1x+u\) says that the outcome y equals a straight-line function of one explanatory variable x, plus an error u that collects everything else.</p>
<h4>Why do we need a model?</h4>
<p>A model turns a vague question (“does fertiliser raise crop yields?”) into a precise one: “what is \(\beta_1\)?” Once we have a number to estimate, we can estimate it, measure its precision and test claims about it.</p>
<h4>How is it interpreted?</h4>
<ul><li>If the other factors in u are held fixed (\(\Delta u=0\)), then \(\Delta y=\beta_1\Delta x\). So β₁ is the <b>ceteris paribus effect</b> of x on y.</li><li>Whether data can reveal that effect depends on the <b>zero conditional mean assumption</b> \(E(u\mid x)=0\): the average of the unobserved factors is the same at every value of x.</li><li>If it holds, \(E(y\mid x)=\beta_0+\beta_1x\): the population regression line is the CEF, and β₁ is causal.</li><li>If, say, higher-x people systematically have higher u, then comparing people with different x also compares different u’s, and the slope mixes the two.</li></ul>
<div class="analogy"><b>Analogy.</b> To judge a fertiliser, compare fields that got more and less of it. If farmers put more fertiliser on the best soil (soil quality is in u), the high-fertiliser fields would do better even if fertiliser did nothing. \(E(u\mid x)=0\) says this does not happen: soil quality is, on average, the same at every fertiliser level.</div>
<h4>Connections</h4>
<p>By the LIE (Chapter 3), \(E(u\mid x)=0\) implies \(E(u)=0\) and \(Cov(x,u)=0\). These two moment conditions are exactly what OLS imposes in the sample (Topic 5.2). Chapter 6 shows what happens when the assumption fails (omitted variable bias).</p>`,
        terms: [
          ['Dependent variable y', 'Outcome being explained (also: explained variable, regressand, left-hand-side variable).'],
          ['Independent variable x', 'Explanatory variable, regressor, covariate, right-hand-side variable.'],
          ['Error term u', 'All unobserved factors affecting y (“u” for unobserved).'],
          ['β₀, β₁', 'Population intercept and slope: fixed but unknown parameters.'],
          ['Ceteris paribus effect', 'Effect of x on y holding u fixed: Δy = β₁Δx.'],
          ['Zero conditional mean', 'E(u | x) = 0: the average of u does not depend on x.'],
          ['Exogenous / endogenous x', 'x is exogenous if E(u | x) = 0; endogenous if x is correlated with u.']
        ],
        examples: [
          { lvl: 1, title: 'Read a regression model',
            q: R`Model: \(yield=\beta_0+\beta_1fertilizer+u\) (yield in tonnes/ha, fertiliser in kg/ha). (a) Name y, x, u. (b) Interpret β₁ = 0.02. (c) Give two factors in u.`,
            ask: 'Identify parts of the model and interpret the slope.',
            given: ['A simple regression model with units.'],
            find: 'Names, interpretation, contents of u.',
            method: 'Definitions; Δy = β₁Δx with u fixed.',
            why: 'Every regression question starts by reading the model.',
            spot: '“Interpret β₁”, “what is in u?”.',
            steps: [R`(a) y = yield, x = fertiliser, u = everything else affecting yield.`, R`(b) Holding other factors fixed, 1 more kg/ha of fertiliser raises yield by 0.02 tonnes/ha (20 kg/ha). 100 kg more ⇒ +2 tonnes/ha.`, R`(c) Rainfall, soil quality, temperature, farmer skill.`],
            answer: 'y = yield, x = fertiliser; β₁: +0.02 t/ha per kg/ha, ceteris paribus; u: rainfall, soil quality, …',
            logic: R`<p>Always interpret with units and “holding other factors fixed”. Listing concrete factors in u prepares you for the next question: are they related to x?</p>` },
          { lvl: 2, title: 'Is E(u | x) = 0 plausible?',
            q: R`For the fertiliser model, judge \(E(u\mid x)=0\) in two settings: (a) a researcher randomly assigns fertiliser amounts to plots; (b) farmers choose how much fertiliser to use.`,
            ask: 'Whether unobserved factors are unrelated to x.',
            given: ['Two ways x is determined.'],
            find: 'Plausibility in each case, with a reason.',
            method: 'Ask: could the factors in u systematically differ across levels of x?',
            why: 'That is exactly what the assumption rules out.',
            spot: '“Is the zero conditional mean assumption likely to hold?”',
            steps: [
              R`(a) Random assignment: fertiliser is decided by chance, unrelated to soil or rain ⇒ <b>plausible</b>.`,
              R`(b) Farmer choice: skilled farmers or those with better land may use more fertiliser ⇒ soil quality/skill (in u) rise with x ⇒ \(E(u\mid x)\) increases with x ⇒ <b>violated</b>.`,
              R`Consequence in (b): the OLS slope picks up the effect of better land too, overstating the fertiliser effect.`
            ],
            answer: '(a) Plausible. (b) Likely violated; the slope would be biased upward.',
            logic: R`<p>The assumption is about <em>how x was determined</em>. Random assignment guarantees it; choices by people usually threaten it.</p>` },
          { lvl: 3, title: 'Zero conditional mean vs zero correlation (exam style)',
            q: R`(a) Show that \(E(u\mid x)=0\) implies \(Cov(x,u)=0\). (b) Give an example where Cov(x, u) = 0 but \(E(u\mid x)\neq0\). (c) In \(wage=\beta_0+\beta_1educ+u\) with u containing ability, what does the assumption require?`,
            ask: 'Logical relation between the two conditions and their meaning.',
            given: ['LIE from Chapter 3.'],
            find: 'A proof, a counter-example, an interpretation.',
            method: R`LIE: \(E(xu)=E[x\,E(u\mid x)]\).`,
            why: 'The lecture states that the assumption implies zero correlation but not conversely.',
            spot: '“Show that…”, “is the converse true?”, “what does the assumption mean here?”.',
            steps: [
              R`(a) \(E(u)=E[E(u\mid x)]=0\). \(E(xu)=E[x\,E(u\mid x)]=E[x\cdot0]=0\). So \(Cov(x,u)=E(xu)-E(x)E(u)=0\).`,
              R`(b) x takes −1, 0, 1 equally often and \(u=x^2-2/3\) (plus pure noise). Then Cov(x, u) = 0 (as in Chapter 3), but \(E(u\mid x=0)=-2/3\neq0\).`,
              R`(c) Average ability must be the same for people with 8, 12 or 16 years of education. If more able people study longer, \(E(ability\mid educ)\) rises with educ and the assumption fails.`
            ],
            answer: R`(a) By the LIE, E(u) = 0 and E(xu) = 0 ⇒ Cov = 0. (b) u = x² − 2/3: uncorrelated but E(u | x) depends on x. (c) Average ability must not vary with education.`,
            logic: R`<p>\(E(u\mid x)=0\) is stronger than zero correlation: it rules out <em>any</em> relation between x and the mean of u, not just linear ones. For unbiasedness of OLS the stronger version is assumed (A3).</p>` }
        ],
        mistakes: [
          ['Thinking E(u) = 0 is the important assumption.', 'It looks like the main condition.', 'E(u) = 0 is a harmless normalisation; E(u | x) = 0 is the critical one.'],
          ['Interpreting β₁ causally without discussing u.', 'Regression output looks causal.', 'Causal only if E(u | x) = 0.'],
          ['Claiming zero correlation implies E(u | x) = 0.', 'Mixing up the direction.', 'E(u | x) = 0 ⇒ Cov = 0, not the reverse.']
        ],
        confuse: [['E(u) = 0', 'E(u | x) = 0', 'Normalisation vs key assumption about the link between u and x.'], ['Cov(x, u) = 0', 'E(u | x) = 0', 'Weaker (linear) vs stronger (mean independence).'], ['Population β₁', 'Estimate β̂₁', 'Unknown parameter vs number from the sample.']],
        tips: ['Key concept #3 and #4: be able to state the assumption, its meaning and why it gives a causal interpretation.', 'For “is it plausible?” name a concrete factor in u and say how it relates to x.', 'Write the proof via the LIE in two lines: examiners love it.'],
        practice: [
          { lvl: 1, type: 'mcq', q: 'In y = β₀ + β₁x + u, the error u represents…', options: ['the residual from OLS', 'all unobserved factors affecting y', 'measurement units', 'the fitted value'], answer: 1, why: ['Residuals are sample estimates of u.', 'Correct.', 'No.', 'No.'], sol: 'u = unobserved factors.' },
          { lvl: 1, type: 'tf', q: 'E(u) = 0 is a harmless normalisation when the model includes an intercept.', answer: true, why: 'Any nonzero mean of u can be absorbed into β₀.', sol: 'True.' },
          { lvl: 1, type: 'num', q: 'β₁ = 0.6 (wage in $/hour, x = years of experience). Change in wage for 5 more years, u fixed?', answer: 3, hint: 'Δy = β₁Δx.', sol: '0.6 × 5 = 3 $/hour.' },
          { lvl: 2, type: 'mcq', q: 'Which situation most likely violates E(u | x) = 0 in a model of test score on hours of tutoring?', options: ['Tutoring hours assigned by lottery', 'Parents with more income buy more tutoring, and income also raises scores', 'Tutoring measured in hours instead of minutes', 'A large sample'], answer: 1, why: ['Lottery makes x unrelated to u.', 'Correct: family income is in u and correlated with x.', 'Units do not matter.', 'Size does not fix the assumption.'], sol: 'Omitted family income ⇒ E(u | x) varies with x.' },
          { lvl: 2, type: 'tf', q: 'If x and u are uncorrelated, then E(u | x) = 0 must hold.', answer: false, why: 'Zero correlation rules out only linear dependence.', sol: 'False.' },
          { lvl: 2, type: 'mcq', q: 'If E(u | x) = 0 holds, then E(y | x) equals…', options: ['β₁x', 'β₀ + β₁x', 'β₀ + β₁x + u', 'y'], answer: 1, why: ['Missing the intercept.', 'Correct.', 'u has conditional mean zero, so it drops.', 'No.'], sol: 'Take E(· | x): E(y | x) = β₀ + β₁x + E(u | x) = β₀ + β₁x.' },
          { lvl: 3, type: 'mcq', q: 'In wage = β₀ + β₁educ + u, ability is in u and more able people get more education. OLS tends to…', options: ['underestimate β₁', 'overestimate β₁', 'estimate β₁ without bias', 'estimate β₀ only'], answer: 1, why: ['That needs a negative link.', 'Correct: high-educ people also have high u.', 'The assumption fails.', 'Both are affected.'], sol: 'Positive correlation of educ with ability and positive effect of ability on wages ⇒ upward bias.' },
          { lvl: 3, type: 'tf', q: R`E(u | x) = 0 implies E(xu) = 0.`, answer: true, why: R`\(E(xu)=E[xE(u\mid x)]=0\).`, sol: 'True, by the LIE.' },
          { lvl: 3, type: 'mcq', q: 'Which statement about β₁ is correct?', options: ['It is computed from the sample', 'It is a fixed population parameter we try to estimate', 'It changes from sample to sample', 'It is the residual'], answer: 1, why: ['That is β̂₁.', 'Correct.', 'That is β̂₁.', 'No.'], sol: 'β₁ is a population parameter.' }
        ],
        take: [
          'y = β₀ + β₁x + u; β₁ = ceteris paribus effect of x on y (Δy = β₁Δx with Δu = 0).',
          'E(u | x) = 0 is the key assumption: then E(y | x) = β₀ + β₁x and β₁ is causal.',
          'E(u | x) = 0 ⇒ E(u) = 0 and Cov(x, u) = 0 (LIE); the converse fails.',
          'Violated when unobserved factors in u are related to x (e.g. ability and education).'
        ]
      },
      {
        id: 'ols', title: 'Computing OLS estimates; fitted values and residuals', secs: ['ols', 'resid'],
        formulas: ['OLS slope', 'OLS intercept', 'OLS objective'],
        intro: R`<h4>What is it?</h4>
<p><b>Ordinary least squares (OLS)</b> is the recipe that picks the “best” straight line through a cloud of points. “Best” means: the sum of squared vertical distances between the points and the line is as small as possible.</p>
<h4>Why squares?</h4>
<p>Distances above the line are positive, below negative; squaring stops them cancelling and penalises big misses more. And the squared criterion gives simple formulas.</p>
<h4>How does it work, step by step?</h4>
<ol><li>Compute the means \(\bar x\), \(\bar y\).</li><li>Deviations \(x_i-\bar x\) and \(y_i-\bar y\) for each observation.</li><li>Slope: \(\hat\beta_1=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}\) = sample covariance ÷ sample variance of x. It tells how much y moves with x, per unit of x’s own variation.</li><li>Intercept: \(\hat\beta_0=\bar y-\hat\beta_1\bar x\). This forces the line through the point of means \((\bar x,\bar y)\).</li><li><b>Fitted values</b> \(\hat y_i=\hat\beta_0+\hat\beta_1x_i\) and <b>residuals</b> \(\hat u_i=y_i-\hat y_i\).</li></ol>
<p><b>Two ways to the same answer</b> (lecture): the method of moments (make the sample versions of \(E(u)=0\) and \(E(xu)=0\) hold) or minimising the sum of squared residuals. Both give the formulas above. As a result, residuals always satisfy \(\sum\hat u_i=0\) and \(\sum x_i\hat u_i=0\).</p>
<div class="analogy"><b>Analogy.</b> Imagine springs connecting each point vertically to a rigid rod. Stronger pull from points further away. The rod settles where the total spring tension (squared distances) is smallest: that is the OLS line.</div>`,
        terms: [
          ['OLS', 'Ordinary least squares: chooses β̂₀, β̂₁ to minimise the sum of squared residuals.'],
          ['β̂₁, β̂₀', 'Estimated slope and intercept (statistics).'],
          ['Fitted value ŷᵢ', 'β̂₀ + β̂₁xᵢ: the line’s prediction for observation i.'],
          ['Residual ûᵢ', 'yᵢ − ŷᵢ: vertical distance from the point to the fitted line.'],
          ['SSR', 'Sum of squared residuals Σûᵢ².'],
          ['Moment conditions', 'Sample versions of E(u) = 0 and E(xu) = 0.'],
          [R`\(SST_x\)`, R`\(\sum(x_i-\bar x)^2\): total variation in x.`]
        ],
        examples: [
          { lvl: 1, title: 'OLS by hand on the running dataset',
            q: R`x = 1, 2, 3, 4 (years of experience), y = 3, 5, 4, 8 ($/hour). Compute \(\hat\beta_1\), \(\hat\beta_0\), the fitted values and residuals.`,
            ask: 'The OLS line and its residuals.',
            given: ['Four observations.'],
            find: R`\(\hat\beta_1\), \(\hat\beta_0\), \(\hat y_i\), \(\hat u_i\).`,
            method: 'OLS formulas with a deviation table.',
            why: 'Raw data are given, so compute from deviations.',
            spot: 'A small table of x and y and “estimate the regression”.',
            steps: [
              R`Means: \(\bar x=10/4=2.5\), \(\bar y=20/4=5\).`,
              R`\(x-\bar x\): −1.5, −0.5, 0.5, 1.5. \(y-\bar y\): −2, 0, −1, 3.`,
              R`Products: 3, 0, −0.5, 4.5 ⇒ \(\sum=7\). Squares of x-deviations: 2.25, 0.25, 0.25, 2.25 ⇒ \(SST_x=5\).`,
              R`\(\hat\beta_1=7/5=1.4\); \(\hat\beta_0=5-1.4(2.5)=1.5\).`,
              R`Fitted: 2.9, 4.3, 5.7, 7.1. Residuals: 0.1, 0.7, −1.7, 0.9.`,
              R`Checks: \(\sum\hat u=0\) ✓; \(\sum x\hat u=0.1+1.4-5.1+3.6=0\) ✓.`
            ],
            answer: R`\(\hat y=1.5+1.4x\); residuals 0.1, 0.7, −1.7, 0.9.`,
            logic: R`<p>Each year of experience is associated with $1.40/hour more on average in this sample. The two residual checks come from the first-order conditions and catch arithmetic errors.</p>` },
          { lvl: 2, title: 'OLS from summary statistics',
            q: R`n = 10, \(\bar x=12\) (years of schooling), \(\bar y=30\) (wage), \(\sum(x-\bar x)(y-\bar y)=240\), \(\sum(x-\bar x)^2=80\). Find the line, predict the wage at x = 14, and the residual of a person with x = 14 and y = 40.`,
            ask: 'Estimate from sums, predict, compute a residual.',
            given: ['Summary statistics.'],
            find: R`\(\hat\beta_1\), \(\hat\beta_0\), \(\hat y(14)\), \(\hat u\).`,
            method: 'OLS formulas; ŷ = β̂₀ + β̂₁x; û = y − ŷ.',
            why: 'Only sums are given.',
            spot: 'Questions that give Σ(x − x̄)(y − ȳ) and Σ(x − x̄)².',
            steps: [R`\(\hat\beta_1=240/80=3\).`, R`\(\hat\beta_0=30-3(12)=-6\).`, R`\(\hat y(14)=-6+3(14)=36\).`, R`\(\hat u=40-36=4\).`],
            answer: R`\(\hat y=-6+3x\); prediction 36; residual +4.`,
            logic: R`<p>A positive residual means the person earns more than the line predicts for their schooling. The negative intercept is meaningless (no one has 0 years of schooling in the data).</p>` },
          { lvl: 3, title: 'From covariance and correlation; reverse regression (exam style)',
            q: R`Sample statistics: \(\widehat{Cov}(x,y)=12\), \(\widehat{Var}(x)=4\), \(\widehat{Var}(y)=64\), \(\bar x=5\), \(\bar y=20\). (a) Find the OLS line of y on x. (b) Find the correlation and the R². (c) What is the slope of the regression of x on y? Is it 1/β̂₁?`,
            ask: 'Link OLS to covariance, correlation and R².',
            given: ['Sample covariance, variances and means.'],
            find: 'The line, r, R², reverse slope.',
            method: R`\(\hat\beta_1=\widehat{Cov}/\widehat{Var}(x)\); \(r=\widehat{Cov}/(s_xs_y)\); \(R^2=r^2\) in simple regression.`,
            why: 'The OLS slope is the ratio of covariance to variance (the 1/(n − 1) factors cancel).',
            spot: 'Questions giving covariance/variance or correlation instead of raw data.',
            steps: [
              R`(a) \(\hat\beta_1=12/4=3\); \(\hat\beta_0=20-3(5)=5\) ⇒ \(\hat y=5+3x\).`,
              R`(b) \(s_x=2\), \(s_y=8\); \(r=12/(2\times8)=0.75\); \(R^2=0.5625\).`,
              R`(c) Regressing x on y: slope = \(\widehat{Cov}/\widehat{Var}(y)=12/64=0.1875\).`,
              R`\(1/\hat\beta_1=1/3=0.333\neq0.1875\). The two regressions answer different questions (they minimise vertical vs horizontal distances) and coincide only if |r| = 1.`
            ],
            answer: R`(a) \(\hat y=5+3x\). (b) r = 0.75, R² = 0.5625. (c) 0.1875, not 1/3.`,
            logic: R`<p>Useful identity: \(\hat\beta_1=r\cdot s_y/s_x\) (here 0.75 × 8/2 = 3). The slope has the units of y per unit of x; the correlation is unit-free.</p>` }
        ],
        mistakes: [
          [R`Dividing by \(\sum(y-\bar y)^2\) instead of \(\sum(x-\bar x)^2\).`, 'Symmetric-looking formula.', 'The denominator is the variation of the regressor x.'],
          [R`Computing \(\hat\beta_0=\bar y-\bar x\).`, 'Forgetting the slope.', R`\(\hat\beta_0=\bar y-\hat\beta_1\bar x\).`],
          ['Residual = ŷ − y.', 'Order mix-up.', 'Residual = actual − fitted.'],
          ['Assuming the reverse regression slope is 1/β̂₁.', 'Algebra intuition.', 'Reverse slope = Cov/Var(y).']
        ],
        confuse: [['Error uᵢ', 'Residual ûᵢ', 'Deviation from the true (unknown) line vs from the estimated line; residuals are observed and sum to zero.'], ['β₁', 'β̂₁', 'Parameter vs estimate.'], ['Regression of y on x', 'Regression of x on y', 'Different slopes unless |r| = 1.']],
        tips: ['Use a 5-column table: x, y, x − x̄, y − ȳ, product (plus squares of x − x̄).', 'Check Σû = 0 and Σxû = 0.', R`Remember \(\hat\beta_1=r\,s_y/s_x\) and the line passes through \((\bar x,\bar y)\).`, 'Key concept #5 (OLS): be able to state that OLS minimises the sum of squared residuals and give both formulas.'],
        practice: [
          { lvl: 1, type: 'num', q: R`\(\sum(x-\bar x)(y-\bar y)=18\), \(\sum(x-\bar x)^2=6\). Find \(\hat\beta_1\).`, answer: 3, hint: 'Ratio.', sol: '18/6 = 3.' },
          { lvl: 1, type: 'num', q: R`\(\bar y=10\), \(\bar x=4\), \(\hat\beta_1=2\). Find \(\hat\beta_0\).`, answer: 2, hint: R`\(\bar y-\hat\beta_1\bar x\).`, sol: '10 − 8 = 2.' },
          { lvl: 1, type: 'tf', q: 'OLS residuals always sum to zero when the model has an intercept.', answer: true, why: 'First-order condition for β̂₀.', sol: 'True.' },
          { lvl: 2, type: 'num', q: 'x = 0, 2, 4; y = 1, 3, 8. Find β̂₁.', answer: 1.75, hint: 'x̄ = 2, ȳ = 4; products 6, 0, 8.', sol: R`\(\sum(x-\bar x)(y-\bar y)=(-2)(-3)+0+(2)(4)=14\); \(SST_x=8\); 14/8 = 1.75.` },
          { lvl: 2, type: 'num', q: 'Same data: find β̂₀.', answer: 0.5, hint: '4 − 1.75 × 2.', sol: '0.5.' },
          { lvl: 2, type: 'num', q: R`\(\hat y=1.5+1.4x\). Residual of the observation x = 3, y = 4?`, answer: -1.7, hint: 'Fitted 5.7.', wrong: [[1.7, 'Residual = y − ŷ = 4 − 5.7.']], sol: '4 − 5.7 = −1.7.' },
          { lvl: 3, type: 'num', q: R`r = 0.6, \(s_y=10\), \(s_x=4\). Find \(\hat\beta_1\).`, answer: 1.5, hint: R`\(r\,s_y/s_x\).`, sol: '0.6 × 10/4 = 1.5.' },
          { lvl: 3, type: 'num', q: R`Cov(x, y) = 8, Var(x) = 2, Var(y) = 50. Slope of the regression of x on y?`, answer: 0.16, hint: 'Cov / Var(y).', wrong: [[0.25, 'That is 1/β̂₁; the reverse slope is Cov/Var(y).']], sol: '8/50 = 0.16.' },
          { lvl: 3, type: 'mcq', q: 'Which pair of conditions defines the OLS estimates?', options: [R`\(\sum\hat u_i=0\) and \(\sum x_i\hat u_i=0\)`, R`\(\sum\hat u_i^2=0\)`, R`\(\sum y_i=0\)`, R`\(\hat\beta_1=\bar y/\bar x\)`], answer: 0, why: ['Correct: sample analogues of E(u) = 0 and E(xu) = 0.', 'Residuals are not all zero.', 'No.', 'No.'], sol: 'The two first-order conditions.' }
        ],
        take: [
          R`\(\hat\beta_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}=\frac{\widehat{Cov}(x,y)}{\widehat{Var}(x)}\); \(\hat\beta_0=\bar y-\hat\beta_1\bar x\).`,
          'OLS minimises the sum of squared residuals; same result as the method of moments.',
          R`Residuals satisfy \(\sum\hat u_i=0\), \(\sum x_i\hat u_i=0\); the line passes through \((\bar x,\bar y)\).`,
          'Residual (observed, sample) ≠ error (unobserved, population).'
        ]
      },
      {
        id: 'fit', title: 'Goodness of fit: SST, SSE, SSR and R²', secs: ['fit'],
        formulas: ['Sum-of-squares decomposition', 'R-squared'],
        intro: R`<h4>What is it?</h4>
<p>Once we have a line, we ask: <em>how much of the variation in y does it explain?</em> \(R^2\) answers that with a number between 0 and 1.</p>
<h4>How does it work?</h4>
<ol><li>Each \(y_i\) splits into a fitted part and a residual: \(y_i=\hat y_i+\hat u_i\).</li><li>Measure total variation around the mean: \(SST=\sum(y_i-\bar y)^2\).</li><li>The part the line explains: \(SSE=\sum(\hat y_i-\bar y)^2\). The part it misses: \(SSR=\sum\hat u_i^2\).</li><li>They add up: \(SST=SSE+SSR\). So \(R^2=SSE/SST=1-SSR/SST\) is the <b>share of variation explained</b>.</li></ol>
<p><b>What R² does NOT tell you:</b> whether β₁ is causal, whether \(E(u\mid x)=0\) holds, or whether the model is “good”. A low R² is common in microeconomic data, and the slope can still be well estimated and causal.</p>
<div class="analogy"><b>Analogy.</b> SST is the total “mystery” in y. The regression solves SSE of it; SSR stays unsolved. R² is the fraction of the mystery solved.</div>
<p><b>Warning about names:</b> in these slides SSE = explained and SSR = residual. Some textbooks (and Assignment Q6) use SSE for the <em>error</em> sum. Always define your notation.</p>`,
        terms: [['SST', 'Total sum of squares Σ(yᵢ − ȳ)².'], ['SSE', 'Explained sum of squares Σ(ŷᵢ − ȳ)².'], ['SSR', 'Residual sum of squares Σûᵢ².'], ['R²', 'SSE/SST: share of the sample variation in y explained by x.']],
        examples: [
          { lvl: 1, title: 'R² from the sums',
            q: R`SST = 50, SSR = 20. Find SSE and R².`,
            ask: 'Explained part and R².',
            given: ['SST and SSR.'],
            find: 'SSE, R².',
            method: 'SST = SSE + SSR; R² = 1 − SSR/SST.',
            why: 'Direct use of the decomposition.',
            spot: 'Two of the three sums given.',
            steps: [R`SSE = 50 − 20 = 30.`, R`R² = 30/50 = 0.6 (check: 1 − 20/50 = 0.6).`],
            answer: 'SSE = 30, R² = 0.6.',
            logic: R`<p>60% of the sample variation in y is explained by x; 40% is left in the residuals.</p>` },
          { lvl: 2, title: 'Full decomposition on the running dataset',
            q: R`For x = 1, 2, 3, 4; y = 3, 5, 4, 8 with \(\hat y=1.5+1.4x\), compute SST, SSE, SSR and R².`,
            ask: 'All three sums and R².',
            given: ['Data, fitted values 2.9, 4.3, 5.7, 7.1, residuals 0.1, 0.7, −1.7, 0.9.'],
            find: 'SST, SSE, SSR, R².',
            method: 'Definitions; check SST = SSE + SSR.',
            why: 'Builds intuition for each piece.',
            spot: '“Compute the R² of this regression”.',
            steps: [
              R`\(y-\bar y\): −2, 0, −1, 3 ⇒ SST = 4 + 0 + 1 + 9 = 14.`,
              R`\(\hat y-\bar y\): −2.1, −0.7, 0.7, 2.1 ⇒ SSE = 4.41 + 0.49 + 0.49 + 4.41 = 9.8.`,
              R`SSR = 0.01 + 0.49 + 2.89 + 0.81 = 4.2.`,
              R`Check: 9.8 + 4.2 = 14 ✓. Shortcut: \(SSE=\hat\beta_1^2SST_x=1.96\times5=9.8\).`,
              R`R² = 9.8/14 = 0.70.`
            ],
            answer: 'SST = 14, SSE = 9.8, SSR = 4.2, R² = 0.70.',
            logic: R`<p>The shortcut \(SSE=\hat\beta_1^2SST_x\) holds in simple regression because \(\hat y_i-\bar y=\hat\beta_1(x_i-\bar x)\).</p>` },
          { lvl: 3, title: 'Low R² but a useful slope (exam style)',
            q: R`A regression of test scores on class size gives R² = 0.051 with SST = 1000. (a) Find SSR. (b) What is |r|? (c) A student says “the model is useless because R² is low”. Respond. (d) If scores are rescaled from points to percentages (×1.25), what happens to R²?`,
            ask: 'Interpret R² correctly.',
            given: ['R² = 0.051, SST = 1000.'],
            find: 'SSR, |r|, an argument, the effect of rescaling.',
            method: 'R² = 1 − SSR/SST; R² = r²; meaning of R².',
            why: 'Exams test what R² can and cannot tell you.',
            spot: '“Is a low R² a problem?”, “what happens to R² if…”.',
            steps: [
              R`(a) SSR = (1 − 0.051) × 1000 = 949.`,
              R`(b) |r| = √0.051 = 0.226.`,
              R`(c) Test scores depend on many factors (family, ability…), so x explains little of the total variation. That does not make β̂₁ uninformative: if E(u | x) = 0 holds, it is an unbiased estimate of the causal effect of class size, and with enough data it can be precise. R² measures fit, not causality or usefulness.`,
              R`(d) Rescaling y multiplies SST, SSE and SSR by 1.25², so R² is unchanged (0.051).`
            ],
            answer: '(a) 949. (b) 0.226. (c) Low R² ≠ useless; R² is not about causality. (d) Unchanged.',
            logic: R`<p>R² is a correlation-type measure: unit-free, about fit, and silent on causality and on \(E(u\mid x)=0\).</p>` }
        ],
        mistakes: [['Reading R² as the probability the model is right.', 'Misunderstanding.', 'R² = share of sample variation explained.'], ['Thinking high R² ⇒ causal.', 'Good fit feels convincing.', 'Fit and causality are separate questions.'], ['Swapping SSE and SSR.', 'Naming conventions differ.', 'Define them: here SSE explained, SSR residual.']],
        confuse: [['SSE (explained)', 'SSR (residual)', 'Variation captured vs left over.'], ['R²', 'Correlation r', 'In simple regression R² = r²; r has a sign, R² does not.'], ['Good fit', 'Causal estimate', 'Different questions.']],
        tips: ['Key concept #6 (R²): state it is the share of sample variation explained, between 0 and 1, and not evidence of causality.', 'Unit changes never change R².', 'Two of SST, SSE, SSR give the third.'],
        practice: [
          { lvl: 1, type: 'num', q: 'SST = 200, SSE = 150. R²?', answer: 0.75, hint: 'SSE/SST.', sol: '0.75.' },
          { lvl: 1, type: 'num', q: 'SST = 80, R² = 0.25. SSR?', answer: 60, hint: 'SSR = (1 − R²)SST.', sol: '0.75 × 80 = 60.' },
          { lvl: 1, type: 'tf', q: 'R² is always between 0 and 1 for OLS with an intercept.', answer: true, why: 'SSE and SSR are non-negative and add to SST.', sol: 'True.' },
          { lvl: 2, type: 'num', q: 'Simple regression with r = −0.5. R²?', answer: 0.25, hint: 'r².', sol: '0.25.' },
          { lvl: 2, type: 'num', q: R`\(\hat\beta_1=2\), \(SST_x=10\), SST = 100. R²?`, answer: 0.4, hint: R`SSE = \(\hat\beta_1^2SST_x\).`, sol: 'SSE = 40; R² = 0.4.' },
          { lvl: 2, type: 'mcq', q: 'Wages are converted from $ to cents. R²…', options: ['rises', 'falls', 'is unchanged', 'becomes 1'], answer: 2, why: ['No.', 'No.', 'Correct: all sums scale by 100².', 'No.'], sol: 'R² is unit-free.' },
          { lvl: 3, type: 'mcq', q: 'A regression has R² = 0.02 but E(u | x) = 0 is credible (x randomly assigned). Which is true?', options: ['β̂₁ is biased', 'β̂₁ is an unbiased estimate of the causal effect', 'The regression should be discarded', 'x has no effect on y'], answer: 1, why: ['Bias depends on E(u | x), not R².', 'Correct.', 'Low R² is not a reason.', 'A small R² can coexist with a real effect.'], sol: 'R² and unbiasedness are unrelated.' },
          { lvl: 3, type: 'num', q: 'Running dataset: if y = 8 were 9 instead, SST would become? (ȳ changes to 5.25)', answer: 20.75, tol: 0.01, hint: 'y = 3, 5, 4, 9; deviations from 5.25.', sol: '(−2.25)² + (−0.25)² + (−1.25)² + 3.75² = 5.0625 + 0.0625 + 1.5625 + 14.0625 = 20.75.' },
          { lvl: 3, type: 'tf', q: 'Adding a constant to every y leaves SST, SSE, SSR and R² unchanged.', answer: true, why: 'Deviations from the mean do not change.', sol: 'True.' }
        ],
        take: ['SST = SSE + SSR (total = explained + residual).', 'R² = SSE/SST = 1 − SSR/SST = r² (simple regression).', 'R² measures fit only: not causality, not E(u | x) = 0.', 'Unit changes do not affect R².']
      },
      {
        id: 'unbiased', title: 'Unbiasedness of OLS: assumptions A1–A4', secs: ['unbiased'],
        formulas: ['Estimator decomposition'],
        intro: R`<h4>What is it?</h4>
<p>\(\hat\beta_1\) changes from sample to sample. OLS is <b>unbiased</b> if, averaged over all possible samples, \(\hat\beta_1\) equals the true \(\beta_1\): \(E(\hat\beta_1)=\beta_1\).</p>
<h4>Which assumptions are needed?</h4>
<ol><li><b>A1</b> Linear in parameters: \(y=\beta_0+\beta_1x+u\).</li><li><b>A2</b> Random sample from that population.</li><li><b>A3</b> Zero conditional mean: \(E(u\mid x)=0\).</li><li><b>A4</b> Sample variation in x (not all x equal), otherwise the slope cannot be computed.</li></ol>
<h4>How does the proof work?</h4>
<p>Plug the true model into the OLS formula and simplify: \(\hat\beta_1=\beta_1+\frac{\sum(x_i-\bar x)u_i}{SST_x}\). The estimate = truth + a weighted average of the errors. Under A3 the errors average to zero at every x, so the second term has expectation zero: \(E(\hat\beta_1)=\beta_1\).</p>
<div class="analogy"><b>Analogy.</b> An unbiased archer’s arrows are centred on the bull’s-eye, even if individual arrows miss. Unbiasedness says nothing about any single arrow: your one sample may still miss.</div>`,
        terms: [['Unbiased', 'E(β̂₁) = β₁: centred on the truth across samples.'], ['A1–A4', 'Linearity, random sampling, zero conditional mean, variation in x.'], ['Exogeneity', 'E(u | x) = 0 (x is exogenous).'], ['Sampling error', 'Σ(xᵢ − x̄)uᵢ / SSTₓ: the difference between β̂₁ and β₁ in a given sample.']],
        examples: [
          { lvl: 1, title: 'Which assumption fails?',
            q: R`For each case, name the violated assumption: (a) all workers in the sample have exactly 12 years of school; (b) only workers who earn over $50k are surveyed; (c) able people get more schooling and ability raises wages.`,
            ask: 'Match problems to A1–A4.',
            given: ['Three scenarios.'],
            find: 'The assumption violated in each.',
            method: 'Compare each with the four assumptions.',
            why: 'Exams often describe a data problem in words.',
            spot: '“Which assumption is violated…?”',
            steps: [R`(a) No variation in x ⇒ <b>A4</b> fails (slope cannot be computed: \(SST_x=0\)).`, R`(b) Selecting on the outcome ⇒ not a random sample of the population ⇒ <b>A2</b> fails.`, R`(c) Ability in u is correlated with x ⇒ <b>A3</b> fails.`],
            answer: '(a) A4; (b) A2; (c) A3.',
            logic: R`<p>A3 is the one most often violated with observational data and the one that matters most for causal interpretation.</p>` },
          { lvl: 2, title: 'Truth plus sampling error',
            q: R`True model \(y=1+2x+u\). Data x = 1, 2, 3 with errors u = 1, −1, 0.5. Compute \(\hat\beta_1\) via the decomposition and check directly.`,
            ask: 'See how errors move the estimate away from β₁.',
            given: ['β₁ = 2, three x values and errors.'],
            find: R`\(\hat\beta_1\).`,
            method: R`\(\hat\beta_1=\beta_1+\sum(x_i-\bar x)u_i/SST_x\).`,
            why: 'Shows exactly where randomness enters.',
            spot: '“Show that β̂₁ = β₁ + …”.',
            steps: [
              R`\(\bar x=2\); deviations −1, 0, 1; \(SST_x=2\).`,
              R`\(\sum(x-\bar x)u=(-1)(1)+0+(1)(0.5)=-0.5\).`,
              R`\(\hat\beta_1=2+(-0.5)/2=1.75\).`,
              R`Direct: y = 1 + 2x + u = 4, 4, 7.5. \(\bar y=5.1667\); \(\sum(x-\bar x)(y-\bar y)=(-1)(-1.1667)+0+(1)(2.3333)=3.5\); 3.5/2 = 1.75 ✓.`
            ],
            answer: R`\(\hat\beta_1=1.75\) (sampling error −0.25).`,
            logic: R`<p>In this sample the errors happened to pull the estimate down. In another sample they might push it up. Under A3 these pulls average out to zero: unbiasedness.</p>` },
          { lvl: 3, title: 'Proof and the direction of bias (exam style)',
            q: R`(a) Starting from \(\hat\beta_1=\beta_1+\sum(x_i-\bar x)u_i/SST_x\), show \(E(\hat\beta_1\mid x)=\beta_1\), naming where each assumption is used. (b) If instead \(E(u\mid x)=0.3(x-\bar x)\), what is \(E(\hat\beta_1)\)?`,
            ask: 'Formal unbiasedness and what happens when A3 fails.',
            given: ['The decomposition.'],
            find: 'A proof and a biased expectation.',
            method: 'Take conditional expectations term by term.',
            why: 'x’s are treated as fixed, u’s are random.',
            spot: '“Prove OLS is unbiased”, “what if E(u | x) ≠ 0?”.',
            steps: [
              R`(a) A1 lets us substitute \(y_i=\beta_0+\beta_1x_i+u_i\) to get the decomposition. A4 ensures \(SST_x&gt;0\).`,
              R`Condition on the x’s: \(E(\hat\beta_1\mid x)=\beta_1+\sum(x_i-\bar x)E(u_i\mid x)/SST_x\).`,
              R`A2 (random sampling) gives \(E(u_i\mid x_1..x_n)=E(u_i\mid x_i)\); A3 makes it 0 ⇒ \(E(\hat\beta_1\mid x)=\beta_1\).`,
              R`(b) Now \(\sum(x_i-\bar x)\cdot0.3(x_i-\bar x)/SST_x=0.3\,SST_x/SST_x=0.3\).`,
              R`\(E(\hat\beta_1)=\beta_1+0.3\): biased upward by 0.3.`
            ],
            answer: R`(a) Proof as above. (b) \(E(\hat\beta_1)=\beta_1+0.3\).`,
            logic: R`<p>When the mean of u rises with x, OLS attributes that rise to x. This is the core of omitted variable bias (Chapter 6).</p>` }
        ],
        mistakes: [['Saying unbiased means the estimate equals β₁.', 'Confusing one sample with all samples.', 'Unbiasedness is about the average over samples.'], ['Listing homoskedasticity as needed for unbiasedness.', 'All assumptions are memorised together.', 'A5 is for the variance formula and BLUE, not for unbiasedness.'], ['Forgetting A4.', 'It seems trivial.', 'Without variation in x the slope is undefined.']],
        confuse: [['Unbiasedness (A1–A4)', 'BLUE (A1–A5)', 'Centre vs centre + smallest variance.'], ['Error u', 'Sampling error of β̂₁', 'Individual unobservables vs the estimate’s deviation from β₁.']],
        tips: ['Key concept #8: list A1–A4 precisely and say which matters most (A3).', 'For proofs, label which assumption justifies each step.'],
        practice: [
          { lvl: 1, type: 'mcq', q: 'Which is NOT needed for unbiasedness of OLS?', options: ['Random sampling', 'E(u | x) = 0', 'Homoskedasticity', 'Variation in x'], answer: 2, why: ['Needed (A2).', 'Needed (A3).', 'Correct: homoskedasticity (A5) is not needed for unbiasedness.', 'Needed (A4).'], sol: 'A5 only affects the variance.' },
          { lvl: 1, type: 'tf', q: 'If OLS is unbiased, the estimate from our sample equals β₁.', answer: false, why: 'Only the average over repeated samples equals β₁.', sol: 'False.' },
          { lvl: 1, type: 'mcq', q: 'All observations have the same x. Which assumption fails?', options: ['A1', 'A2', 'A3', 'A4'], answer: 3, why: ['No.', 'No.', 'No.', 'Correct.'], sol: 'No variation in x.' },
          { lvl: 2, type: 'num', q: R`β₁ = 3, \(SST_x=4\), \(\sum(x-\bar x)u=2\). Find \(\hat\beta_1\).`, answer: 3.5, hint: 'β₁ + 2/4.', sol: '3.5.' },
          { lvl: 2, type: 'num', q: 'True β₁ = 0.5. Five samples give 0.4, 0.7, 0.45, 0.6, 0.35. Average estimate?', answer: 0.5, hint: 'Mean of the five.', sol: '2.5/5 = 0.5: consistent with unbiasedness.' },
          { lvl: 2, type: 'mcq', q: 'Surveying only employed people when studying the effect of training on employment probability mainly threatens…', options: ['A1', 'A2 (random sample)', 'A4', 'Nothing'], answer: 1, why: ['No.', 'Correct: the sample is selected on the outcome.', 'No.', 'It is a serious problem.'], sol: 'Selection on y violates random sampling.' },
          { lvl: 3, type: 'num', q: R`If \(E(u\mid x)=-0.2(x-\bar x)\) and β₁ = 1, find \(E(\hat\beta_1)\).`, answer: 0.8, hint: 'Bias = −0.2.', sol: '1 − 0.2 = 0.8.' },
          { lvl: 3, type: 'mcq', q: 'In wage = β₀ + β₁educ + u, family wealth is in u, raises wages and is positively related to education. E(β̂₁) is…', options: ['= β₁', '> β₁', '< β₁', 'undefined'], answer: 1, why: ['A3 fails.', 'Correct: positive bias.', 'Signs give positive bias.', 'No.'], sol: 'Positive × positive ⇒ upward bias.' },
          { lvl: 3, type: 'tf', q: 'Unbiasedness of OLS requires the errors to be normally distributed.', answer: false, why: 'Normality is not among A1–A4.', sol: 'False (normality matters for exact inference, Chapter 9).' }
        ],
        take: [R`\(\hat\beta_1=\beta_1+\sum(x_i-\bar x)u_i/SST_x\): truth + weighted errors.`, 'Under A1–A4, E(β̂₁) = β₁ (unbiased).', 'A3 (E(u | x) = 0) is the crucial and most fragile assumption.', 'Unbiasedness concerns repeated samples, not one estimate.']
      },
      {
        id: 'variance', title: 'Precision: variance, standard errors and Gauss–Markov', secs: ['variance', 'gm'],
        formulas: ['Variance and sd of the slope', 'Error variance estimator', 'Standard error of the slope'],
        intro: R`<h4>What is it?</h4>
<p>Unbiasedness says where \(\hat\beta_1\) is centred. Its <b>variance</b> says how much it jumps around from sample to sample. A small variance means a precise estimate.</p>
<h4>How does it work?</h4>
<ol><li>Add <b>A5 homoskedasticity</b>: \(Var(u\mid x)=\sigma^2\), the same spread of errors at every x.</li><li>Then \(Var(\hat\beta_1)=\sigma^2/SST_x\). Precision improves with <b>less noise</b> (small σ²) and <b>more variation in x</b> (large SSTₓ, which also grows with n).</li><li>σ² is unknown, so estimate it from residuals: \(\hat\sigma^2=SSR/(n-2)\). Divide by n − 2 because two parameters were estimated (degrees of freedom).</li><li>Replace σ with σ̂: the <b>standard error</b> \(se(\hat\beta_1)=\hat\sigma/\sqrt{SST_x}\). This is what software reports.</li></ol>
<p><b>Gauss–Markov theorem:</b> under A1–A5, OLS has the smallest variance among all linear unbiased estimators: it is <b>BLUE</b> (Best Linear Unbiased Estimator).</p>
<div class="analogy"><b>Analogy.</b> To measure the slope of a hill, two marker posts far apart (large SSTₓ) give a much more reliable slope than two posts a step apart, especially on bumpy ground (large σ²).</div>`,
        terms: [['Homoskedasticity (A5)', 'Var(u | x) = σ²: constant error variance.'], [R`\(sd(\hat\beta_1)\)`, R`True SD σ/√SSTₓ (σ unknown).`], [R`\(\hat\sigma^2\)`, 'SSR/(n − 2): unbiased estimate of σ².'], [R`\(se(\hat\beta_1)\)`, 'σ̂/√SSTₓ: estimated SD of β̂₁.'], ['Degrees of freedom', 'n − 2 in simple regression (two estimated coefficients).'], ['BLUE', 'Best (smallest variance) Linear Unbiased Estimator.']],
        examples: [
          { lvl: 1, title: 'Variance of the slope with known σ²',
            q: R`σ² = 4, \(SST_x=100\). Find \(Var(\hat\beta_1)\) and \(sd(\hat\beta_1)\).`,
            ask: 'The precision of the slope.',
            given: ['σ² and SSTₓ.'],
            find: 'Var and sd.',
            method: R`\(\sigma^2/SST_x\).`,
            why: 'A1–A5 assumed.',
            spot: 'σ² given (true value).',
            steps: [R`\(Var=4/100=0.04\).`, R`\(sd=\sqrt{0.04}=0.2\).`],
            answer: 'Var = 0.04, sd = 0.2.',
            logic: R`<p>Doubling SSTₓ (more spread or more data in x) would halve the variance.</p>` },
          { lvl: 2, title: 'From SSR to a standard error',
            q: R`n = 20, SSR = 72, \(SST_x=50\), \(\hat\beta_1=1.2\). Find \(\hat\sigma^2\), \(\hat\sigma\) and \(se(\hat\beta_1)\).`,
            ask: 'The standard error of the slope.',
            given: ['n, SSR, SSTₓ.'],
            find: R`\(\hat\sigma^2\), \(\hat\sigma\), se.`,
            method: R`\(\hat\sigma^2=SSR/(n-2)\); \(se=\hat\sigma/\sqrt{SST_x}\).`,
            why: 'σ is unknown, so we estimate it.',
            spot: 'SSR or “Root MSE” given with n.',
            steps: [R`df = 20 − 2 = 18.`, R`\(\hat\sigma^2=72/18=4\); \(\hat\sigma=2\).`, R`\(se=2/\sqrt{50}=2/7.071=0.283\).`, R`(Preview of Chapter 9: \(t=1.2/0.283=4.24\).)`],
            answer: R`\(\hat\sigma^2=4\), \(\hat\sigma=2\), se = 0.283.`,
            logic: R`<p>\(\hat\sigma\) is the typical size of a residual (Stata’s “Root MSE”). The se scales it by how much x varies.</p>` },
          { lvl: 3, title: 'Running dataset and study design (exam style)',
            q: R`Running dataset: SSR = 4.2, n = 4, \(SST_x=5\), \(\hat\beta_1=1.4\). (a) Find se(β̂₁). (b) A second study uses x = 0, 0, 5, 5 (same n): what is its SSTₓ, and by what factor does se change (same σ̂)? (c) Explain the difference between sd and se. (d) What does Gauss–Markov add?`,
            ask: 'Standard error, design and theory.',
            given: ['Running-dataset results.'],
            find: 'se, the new SSTₓ, the se ratio, two explanations.',
            method: R`\(se=\hat\sigma/\sqrt{SST_x}\).`,
            why: 'Shows what drives precision.',
            spot: '“How could the precision be improved?”, “sd vs se”.',
            steps: [
              R`(a) \(\hat\sigma^2=4.2/2=2.1\), \(\hat\sigma=1.449\); \(se=1.449/\sqrt5=0.648\).`,
              R`(b) x = 0, 0, 5, 5: \(\bar x=2.5\); deviations ±2.5 ⇒ \(SST_x=4\times6.25=25\) (5 times larger).`,
              R`se ratio: \(\sqrt{5/25}=1/\sqrt5=0.447\): se falls to about 0.29.`,
              R`(c) sd(β̂₁) = σ/√SSTₓ uses the unknown true σ; se replaces σ with σ̂ from residuals (key concept #9).`,
              R`(d) Under A1–A5, no other linear unbiased estimator has a smaller variance than OLS (BLUE).`
            ],
            answer: '(a) 0.648. (b) SSTₓ = 25; se × 0.447. (c) sd uses σ, se uses σ̂. (d) OLS is BLUE.',
            logic: R`<p>Spreading out the x values is as valuable as collecting more data. Gauss–Markov justifies using OLS, but only under homoskedasticity; Chapter 10 shows what changes without it.</p>` }
        ],
        mistakes: [['Using n or n − 1 instead of n − 2.', 'Chapter 2 habit.', 'Simple regression estimates two parameters: n − 2.'], ['Calling σ/√SSTₓ a standard error.', 'Formula looks the same.', 'With σ it is the sd; with σ̂ it is the se.'], ['Thinking homoskedasticity is needed for unbiasedness.', 'All assumptions memorised together.', 'A5 matters for the variance formula and BLUE only.']],
        confuse: [['sd(β̂₁)', 'se(β̂₁)', 'True (σ) vs estimated (σ̂).'], ['σ² (error variance)', 'Var(β̂₁)', 'Spread of y around the line vs spread of the slope estimate.'], ['Unbiased', 'BLUE', 'A1–A4 vs A1–A5 and minimal variance.']],
        tips: ['Key concepts #9 and #12: sd vs se, Gauss–Markov/BLUE. Memorise the one-sentence definitions.', 'Precision ↑ when σ² ↓, n ↑ or spread of x ↑.', 'Root MSE = σ̂.'],
        practice: [
          { lvl: 1, type: 'num', q: R`σ² = 9, \(SST_x=36\). \(sd(\hat\beta_1)\)?`, answer: 0.5, hint: R`\(\sigma/\sqrt{SST_x}\).`, sol: '3/6 = 0.5.' },
          { lvl: 1, type: 'num', q: 'n = 32, SSR = 150. Find σ̂².', answer: 5, hint: 'SSR/(n − 2).', wrong: [[4.6875, 'Divide by n − 2 = 30, not n.']], sol: '150/30 = 5.' },
          { lvl: 1, type: 'tf', q: 'OLS is BLUE under assumptions A1–A5.', answer: true, why: 'Gauss–Markov theorem.', sol: 'True.' },
          { lvl: 2, type: 'num', q: R`σ̂ = 3, \(SST_x=225\). se(β̂₁)?`, answer: 0.2, hint: '3/15.', sol: '0.2.' },
          { lvl: 2, type: 'num', q: R`SSTₓ multiplied by 4 (same σ̂). By what factor is se multiplied?`, answer: 0.5, hint: '1/√4.', sol: '0.5.' },
          { lvl: 2, type: 'mcq', q: 'Which change makes β̂₁ more precise?', options: ['Choose x values closer together', 'Increase the error variance', 'Increase the variation in x', 'Reduce n'], answer: 2, why: ['Reduces SSTₓ.', 'Raises variance.', 'Correct.', 'Reduces SSTₓ.'], sol: 'Var = σ²/SSTₓ.' },
          { lvl: 3, type: 'num', q: R`n = 12, SSR = 40, \(SST_x=16\). Find se(β̂₁).`, answer: 0.5, hint: 'σ̂² = 4.', sol: 'σ̂ = 2; se = 2/4 = 0.5.' },
          { lvl: 3, type: 'num', q: R`\(\hat\beta_1=0.9\), se = 0.3. What is the ratio β̂₁/se (the t statistic)?`, answer: 3, hint: 'Divide.', sol: '3.' },
          { lvl: 3, type: 'mcq', q: 'If errors are heteroskedastic but A1–A4 hold, OLS is…', options: ['biased', 'unbiased but not necessarily BLUE, and the usual se formula is wrong', 'BLUE', 'inconsistent'], answer: 1, why: ['A5 is not needed for unbiasedness.', 'Correct (Chapter 10).', 'BLUE needs A5.', 'Still consistent.'], sol: 'Heteroskedasticity affects the variance, not the unbiasedness.' }
        ],
        take: [R`Under A1–A5: \(Var(\hat\beta_1)=\sigma^2/SST_x\).`, R`\(\hat\sigma^2=SSR/(n-2)\); \(se(\hat\beta_1)=\hat\sigma/\sqrt{SST_x}\).`, 'sd uses σ (unknown); se uses σ̂ (computed).', 'Gauss–Markov: under A1–A5 OLS is BLUE.']
      }
    ]
  };

  /* ================================================================ FORMULA GUIDES ch4–5 */
  G.ch4 = {
    'Mean of the sample average': {
      sym: [[R`\bar X`, 'sample mean (random before sampling)'], [R`\mu_X`, 'population mean']],
      logic: R`<p>\(E(\bar X)=\frac1n\sum E(X_i)=\frac1n\,n\mu=\mu\): each draw has mean μ, so their average does too.</p>`,
      use: 'To show X̄ is unbiased; to centre the sampling distribution.',
      dont: 'Does not say any single X̄ equals μ.',
      mistakes: ['Confusing E(X̄) with the observed x̄.'],
      spot: '“Is the sample mean unbiased?”, “what is the mean of X̄?”.'
    },
    'Variance and sd of the sample average': {
      sym: [[R`\sigma_X^2`, 'population variance of each observation'], ['n', 'sample size'], [R`sd(\bar X)`, 'SD of the sample mean across samples']],
      logic: R`<p>\(Var(\frac1n\sum X_i)=\frac1{n^2}\sum Var(X_i)=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}{n}\), using independence to drop covariances.</p>`,
      use: 'To measure precision of X̄; sample-size planning; standardising X̄.',
      dont: 'Not valid when observations are correlated (e.g. clustered data).',
      mistakes: ['σ/n instead of σ/√n.', 'Forgetting independence.'],
      spot: '“SD of the sample mean”, “how large must n be…”.',
      compare: 'With s instead of σ you get the standard error s/√n.'
    },
    'Exact result for normal data': {
      sym: [[R`\overset{iid}{\sim}`, 'independently, identically distributed as'], [R`N(\mu,\sigma^2/n)`, 'normal with mean μ and variance σ²/n']],
      logic: R`<p>Sums of independent normal variables are normal; scaling by 1/n keeps normality.</p>`,
      use: 'Normal population, any n (even small).',
      dont: 'Not for non-normal data (use the CLT, approximate, large n).',
      mistakes: ['Claiming exactness for skewed data.'],
      spot: '“Xᵢ ~ N(…)”, “exact distribution of X̄”.'
    },
    'Law of large numbers': {
      sym: [[R`\xrightarrow{p}`, 'converges in probability']],
      logic: R`<p>Var(X̄) = σ²/n → 0, so the distribution of X̄ piles up on μ.</p>`,
      use: 'To argue an estimator is consistent.',
      dont: 'Says nothing about the shape of the distribution (that is the CLT).',
      mistakes: ['Equating with unbiasedness.', 'Omitting the conditions (i.i.d., finite variance).'],
      spot: '“As n increases…”, “consistency”.'
    },
    'Central limit theorem': {
      sym: [[R`\xrightarrow{d}`, 'converges in distribution'], [R`\overset{a}{\sim}`, 'approximately distributed as (large n)'], [R`\sigma_X/\sqrt n`, 'SD of X̄']],
      logic: R`<p>Averaging many independent pieces produces a bell shape regardless of the pieces’ distribution; standardising gives N(0, 1).</p>`,
      use: 'Probabilities about X̄ (or sums) for non-normal data with large n.',
      dont: 'Small n with very skewed data; dependent data.',
      mistakes: ['Saying the data become normal.', 'Forgetting √n.'],
      spot: 'Skewed/0-1 data + large n + probability about a mean or total.'
    }
  };
  G.ch5 = {
    'OLS slope': {
      sym: [[R`\hat\beta_1`, 'estimated slope'], [R`x_i-\bar x`, 'deviation of x from its mean'], [R`y_i-\bar y`, 'deviation of y from its mean'], [R`\sum(x_i-\bar x)^2`, R`\(SST_x\), total variation in x`]],
      logic: R`<p>Numerator: do x and y move together (sample covariance × (n − 1)). Denominator: how much x moves (sample variance × (n − 1)). Ratio: change in y per unit of x.</p>`,
      use: 'Estimating the slope of y on one regressor.',
      dont: 'When x does not vary (SSTₓ = 0).',
      mistakes: ['Using Σ(y − ȳ)² in the denominator.', 'Dropping signs of deviations.'],
      spot: 'Raw data or sums with “estimate β₁”.',
      compare: R`Equivalent forms: \(\widehat{Cov}/\widehat{Var}(x)\) and \(r\,s_y/s_x\).`
    },
    'OLS intercept': {
      sym: [[R`\hat\beta_0`, 'estimated intercept'], [R`\bar y,\bar x`, 'sample means']],
      logic: R`<p>Comes from \(\sum\hat u_i=0\): the line passes through the point of means.</p>`,
      use: 'After computing β̂₁.',
      dont: 'Do not interpret it when x = 0 is outside the data.',
      mistakes: ['Forgetting to multiply x̄ by β̂₁.'],
      spot: '“Find β̂₀”.'
    },
    'OLS objective': {
      sym: [['b_0,b_1', 'candidate intercept and slope'], [R`(y_i-b_0-b_1x_i)^2`, 'squared residual for a candidate line']],
      logic: R`<p>Choose the line with the smallest total squared vertical miss. Setting derivatives to zero gives \(\sum\hat u_i=0\) and \(\sum x_i\hat u_i=0\).</p>`,
      use: 'To explain what OLS does and to derive the formulas.',
      dont: 'It does not minimise horizontal or absolute distances.',
      mistakes: ['Saying OLS minimises the sum of residuals (that sum is always 0).'],
      spot: '“What does OLS minimise?”'
    },
    'Sum-of-squares decomposition': {
      sym: [['SST', 'total variation of y'], ['SSE', 'explained variation (fitted values)'], ['SSR', 'residual variation']],
      logic: R`<p>\(y_i-\bar y=(\hat y_i-\bar y)+\hat u_i\); squaring and summing, the cross term vanishes by the OLS first-order conditions.</p>`,
      use: 'Computing R²; checking calculations.',
      dont: 'Without an intercept the decomposition can fail.',
      mistakes: ['Swapping SSE and SSR names.'],
      spot: 'Two sums given, the third asked.'
    },
    'R-squared': {
      sym: [['R^2', 'share of sample variation in y explained by x'], [R`Corr(y,\hat y)`, 'correlation between actual and fitted values']],
      logic: R`<p>Fraction of total variation captured by the fitted line.</p>`,
      use: 'Measuring fit.',
      dont: 'Not for judging causality or the validity of E(u | x) = 0.',
      mistakes: ['High R² ⇒ causal.', 'Comparing R² across different dependent variables.'],
      spot: '“How well does the model fit?”',
      compare: 'In simple regression R² = r²; adjusted R² (Chapter 6) penalises extra regressors.'
    },
    'Estimator decomposition': {
      sym: [[R`\beta_1`, 'true slope'], ['u_i', 'true errors'], ['SST_x', 'variation in x']],
      logic: R`<p>Substituting the true model shows the estimate = truth + weighted sum of errors. Its expectation is zero under A3.</p>`,
      use: 'Proving unbiasedness; deriving the variance.',
      dont: 'Cannot be computed in practice (u unobserved).',
      mistakes: ['Using residuals instead of errors.'],
      spot: '“Show OLS is unbiased”.'
    },
    'Variance and sd of the slope': {
      sym: [[R`\sigma^2`, 'error variance (A5: constant)'], ['SST_x', 'total variation in x']],
      logic: R`<p>Applying Var to the decomposition with independent, homoskedastic errors: \(\sum d_i^2\sigma^2/SST_x^2=\sigma^2/SST_x\).</p>`,
      use: 'Under A1–A5; to see what drives precision.',
      dont: 'Under heteroskedasticity (Chapter 10).',
      mistakes: ['Forgetting the square root for sd.'],
      spot: '“Variance of β̂₁”, σ² given.'
    },
    'Error variance estimator': {
      sym: [[R`\hat\sigma^2`, 'estimate of the error variance'], ['SSR', 'sum of squared residuals'], ['n-2', 'degrees of freedom']],
      logic: R`<p>Residuals are slightly smaller than errors because two coefficients were fitted; dividing by n − 2 corrects this.</p>`,
      use: 'Simple regression.',
      dont: 'Multiple regression uses n − k − 1.',
      mistakes: ['Dividing by n.'],
      spot: '“Estimate σ²”, “Root MSE”.',
      compare: 'Sample variance uses n − 1 (one mean estimated).'
    },
    'Standard error of the slope': {
      sym: [[R`\hat\sigma`, 'estimated error SD (Root MSE)'], [R`se(\hat\beta_1)`, 'estimated SD of β̂₁']],
      logic: R`<p>Plug σ̂ into the sd formula.</p>`,
      use: 't tests, confidence intervals.',
      dont: 'Under heteroskedasticity use robust SEs.',
      mistakes: ['Calling it the sd.'],
      spot: '“Compute the standard error”.'
    }
  };
})();
