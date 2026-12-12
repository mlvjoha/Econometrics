/* Chapters 1–5. Source of truth: the uploaded lecture slides. TeX inside \( \) and \[ \]. */
(function () {
  const R = String.raw;
  const C = window.COURSE = window.COURSE || {};
  C.chapters = C.chapters || [];

  // Final-exam scope list, verbatim from "Summary of Key Concepts.pdf"
  C.keyConcepts = [
    'Causality vs. Correlation: Differences and Links',
    'Sampling distribution and Central Limit Theorem (CLT)',
    'Gauss-Markov assumptions in the regression model',
    'Error term vs. residual term',
    'Goodness of fit: R-square and adjusted R-square',
    'Ordinary Least Squares (OLS) estimation',
    'Partial effect (ceteris paribus) and coefficient interpretation',
    'Unbiasedness and variance of the OLS estimators',
    'Standard deviation vs. Standard error',
    'The consequences of the multicollinearity',
    '“Partialling out” interpretation in multiple regression',
    'The Zero Conditional Mean Assumption, endogeneity issue and omitted variable bias (OVB)',
    'Functional form: Redefining variables, taking the log, or using interactions etc.',
    'Dummy (category) variables and explanation',
    'Hypothesis tests (t/F test), p-values, and confidence intervals',
    'Consistency of the OLS estimators and inference in large sample',
    'Conditional heteroskedasticity and heteroskedasticity robust SE',
    'Weighted Least Squares (WLS)'
  ];

  /* ===================================================== CHAPTER 1 */
  C.chapters.push({
    id: 'ch1', num: 1, title: 'Introduction to Econometrics', short: 'Introduction',
    lecture: 'Lecture 1', files: ['ecmt-lec1.pdf'], keyConcepts: [1],
    overview: R`<p>Econometrics is the branch of economics that uses <b>mathematical statistics and statistical inference</b> to <b>measure empirically the relationships postulated by economic theory</b>. This chapter explains what econometrics is for, why it is hard (we usually only have <em>observational</em> data), and introduces the running example of the course, the <b>return to education</b>, written as a conditional expectation function (CEF).</p>`,
    objectives: [
      'Define econometrics and explain how it differs from mathematical economics and from statistics.',
      'Describe the role of econometrics in the modern economic research strategy.',
      'Write the return-to-education model as a CEF and as a linear regression, and interpret β₁.',
      'Explain why causal inference with non-experimental data is the central challenge.',
      'Know the course logistics: textbook, software (Stata), grading.'
    ],
    sections: [
      { id: 'what', title: 'What is econometrics?', html: R`
<p>The slides give two complementary views:</p>
<ul>
<li><b>Historical:</b> the word was coined in 1926; the Econometric Society was founded in 1930 and its journal <em>Econometrica</em> first appeared in 1933. Its founding editorial describes the aim as <em>unifying the theoretical-quantitative and the empirical-quantitative approach to economic problems</em>, with rigorous thinking like in the natural sciences.</li>
<li><b>Definition (Yongmiao Hong):</b> econometrics is <em>the field of economics</em> that applies mathematical statistics and statistical inference to the <em>empirical measurement of relationships postulated by economic theory</em>.</li>
</ul>
<p>Top journals named in the lecture: <em>Econometrica, Journal of Econometrics, Review of Economics and Statistics, Econometric Theory</em>.</p>
<div class="callout warn"><b>Check this with your instructor.</b> Slides 7–8 attribute the term and the 1933 editorial to “Norway economist Fisher”. The Norwegian economist who coined “econometrics” (1926) and wrote the 1933 <em>Econometrica</em> editorial is usually given as <b>Ragnar Frisch</b> (slide 23 lists Frisch as the 1969 Nobel laureate). “Fisher” is probably a typo for Frisch.</div>` },
      { id: 'role', title: 'The role of econometrics', html: R`
<p><b>Modern economic research strategy</b> (slide 10):</p>
<ol><li>Develop economic theories / models.</li><li>Collect data and summarize empirical stylized facts.</li><li><b>Empirically verify</b> the economic models ← econometrics.</li><li>Apply the results (policy recommendation).</li></ol>
<p>Concretely, econometrics lets us (slide 11):</p>
<ul><li>examine how well an economic theory explains historical data;</li><li>test the validity of economic theories and hypotheses;</li><li>evaluate policies, e.g. a public training program.</li></ul>
<div class="flow"><span>Theory</span><i>→</i><span>Data</span><i>→</i><span>Econometric model &amp; estimation</span><i>→</i><span>Test / verify</span><i>→</i><span>Policy</span></div>` },
      { id: 'cef', title: 'Running example: the return to education and the CEF', html: R`
<p>Human-capital theory predicts that people with more schooling earn more <em>on average</em>. To test this quantitatively, the lecture uses the <b>conditional expectation function (CEF)</b>:</p>
\[ Y_i = E[\,Y_i \mid X_i\,] + u_i \]
<p>where \(Y_i\) is earnings of individual \(i\), \(X_i\) is years of schooling and \(u_i\) is the <b>error term</b>: all other factors affecting earnings, which we want to control for as much as possible.</p>
<p>If the CEF is <b>linear</b>, the simplest version is</p>
\[ \text{Earnings} = \beta_0 + \beta_1\,\text{education} + u \]
<p>and the estimate of \(\beta_1\) is the <b>return to education</b> (see Angrist &amp; Krueger, 1991, <em>QJE</em>).</p>
<div class="callout note">The CEF \(E[Y\mid X]\) is the <em>average</em> of Y for each value of X. It summarizes the predictive power of schooling for earnings despite huge individual variation. Whether \(\beta_1\) is also <em>causal</em> depends on what is in \(u\): this question runs through the whole course (Chapters 5–6).</div>
<div class="callout warn">Slide 13 says “the connection between <em>education and schooling</em>”. From context this means the connection between <b>earnings</b> and schooling.</div>` },
      { id: 'challenge', title: 'The central challenge: causal inference with observational data', html: R`
<p>Economic data are <b>non-experimental (observational)</b>: not collected in a lab but from surveys, claims, tax records, etc. Econometric analysis helps identify <b>real-world patterns from real-world data</b>, but without random assignment a correlation need not be a causal effect.</p>
<p><b>Good econometrics = Model + Data + Method.</b></p>
<table class="tbl"><thead><tr><th></th><th>Correlation</th><th>Causality</th></tr></thead><tbody>
<tr><td>Question</td><td>Do X and Y move together (linearly)?</td><td>If we change X, holding everything else fixed, how does Y change?</td></tr>
<tr><td>Tool</td><td>Covariance, correlation coefficient</td><td>Regression <em>plus</em> assumptions such as \(E(u\mid x)=0\)</td></tr>
<tr><td>Typical failure</td><td>—</td><td>Spurious correlation driven by omitted factors</td></tr></tbody></table>
<p>This is key concept #1 of the exam list; it is developed in Chapter 3 (correlation) and Chapters 5–6 (zero conditional mean, omitted variable bias).</p>` },
      { id: 'debates', title: 'Debates: econometrics vs mathematical economics vs statistics', html: R`
<p><b>Is econometrics the same as mathematical economics?</b> No. Mathematical economics expresses theory as equations <em>without regard to measurability or empirical verification</em>. To check whether a theory is consistent with reality, one needs econometrics.</p>
<p><b>Is econometrics just applied statistics?</b> No. It has its own ideas, driven by economic problems; the nature of <em>economic data</em> and <em>economic problems</em> often requires special methods (e.g. causal identification with observational data).</p>` },
      { id: 'history', title: 'Econometrics and the Nobel Prize; roadmap', html: R`
<p>15 of 89 Nobel laureates (1969–2021) were awarded for contributions to econometrics: 1969 Frisch &amp; Tinbergen (dynamic models); 1973 Leontief (input–output); 1980 Klein (econometric models of fluctuations); 1984 Stone (national accounts); 1989 Haavelmo (probability foundations, simultaneous structures); 2000 Heckman (selective samples) &amp; McFadden (discrete choice); 2003 Engle (ARCH) &amp; Granger (cointegration); 2011 Sims (cause and effect in the macroeconomy); 2013 Hansen (asset prices); 2021 Card (labour economics), Angrist &amp; Imbens (causal relationships).</p>
<p><b>Roadmap.</b> This course covers probability and statistics and introductory econometrics. Advanced courses: micro-, time-series, financial and spatial econometrics.</p>
<p><b>Conclusion of the lecture:</b> econometrics is powerful, but must be applied carefully.</p>` },
      { id: 'admin', title: 'Course information', html: R`
<table class="tbl"><tbody>
<tr><th>Textbook</th><td>J. M. Wooldridge, <em>Introductory Econometrics: A Modern Approach</em>, 7th ed. (2022)</td></tr>
<tr><th>Reference</th><td>Stock &amp; Watson, <em>Introduction to Econometrics</em>, 4th ed. (2019)</td></tr>
<tr><th>Software</th><td>Stata (lab sessions also use Excel)</td></tr>
<tr><th>Grading</th><td>Homework assignments 35% (group homework, max 4 per group, lab assignments and project) · In-class quizzes 10% (3–4 questions via WeChat) · <b>Closed-book final exam 55%</b></td></tr>
<tr><th>Exam scope</th><td>“The scope of the final exam will not exceed the concepts listed” in <em>Summary of Key Concepts</em> (18 items, see Quick Revision); answers to all of them are in the slides.</td></tr></tbody></table>` }
    ],
    definitions: [
      ['Econometrics', 'The field of economics that applies mathematical statistics and statistical inference to the empirical measurement of relationships postulated by economic theory.'],
      ['Conditional expectation function (CEF)', R`\(E[Y_i\mid X_i]\): the population average of \(Y\) for each value of \(X\). \(Y_i = E[Y_i\mid X_i] + u_i\).`],
      [R`Error term \(u\)`, 'All other (unobserved) factors that affect the dependent variable besides the included regressors.'],
      ['Return to education', R`\(\beta_1\) in \(\text{Earnings}=\beta_0+\beta_1\,\text{education}+u\): the change in (expected) earnings from one more year of schooling.`],
      ['Observational (non-experimental) data', 'Data not generated by a controlled experiment, e.g. surveys, claims, tax records.']
    ],
    formulas: [
      { name: 'Conditional expectation function', tex: R`Y_i = E[Y_i\mid X_i] + u_i`, explain: 'Every outcome = its conditional mean given X + a deviation u. By construction E(u | X) = 0 for the CEF error.' },
      { name: 'Linear model of earnings', tex: R`\text{Earnings} = \beta_0 + \beta_1\,\text{education} + u`, explain: 'Assumes the CEF is linear. β₁ is the return to education; β₀ is expected earnings with zero schooling.' }
    ],
    examples: [
      { title: 'Interpreting a return-to-education estimate', src: 'own', problem: R`Suppose the estimated model is \(\widehat{\text{Earnings}} = 2.0 + 0.5\,\text{education}\) with earnings in thousands of $ per month. Interpret the slope.`, solution: R`<p>Each additional year of education is associated with \(0.5\) thousand $ (= $500) higher <em>average</em> monthly earnings. It is a <b>causal</b> return only if the other factors in \(u\) (ability, family background…) are unrelated to education, i.e. \(E(u\mid \text{education})=0\).</p>` }
    ],
    practice: [
      { q: 'Explain in two sentences why econometrics is not simply “applied statistics”.', a: 'Econometrics is driven by economic questions (especially causal ones) and by the nature of economic data, which are mostly observational. These features create the need for special methods (e.g. dealing with omitted variables and endogeneity) that general statistics does not focus on.' },
      { q: 'Give one example of a policy evaluation question econometrics can answer, and the main threat to a causal answer.', a: 'E.g. “Does a public job-training program raise participants’ wages?” Threat: people who choose to participate may differ (motivation, ability) from those who do not, so a simple comparison mixes the program effect with selection (an omitted-variable problem).' },
      { q: 'Write the CEF for earnings and schooling and state what u contains.', a: R`\(Y_i = E[Y_i\mid X_i]+u_i\); \(u_i\) contains all other factors affecting earnings (ability, experience, family background, luck…).` }
    ],
    mistakes: [
      'Treating a strong correlation between schooling and earnings as proof that schooling causes higher earnings.',
      'Thinking econometrics only “fits curves”: its main task is credible measurement and testing of economic relationships.',
      'Confusing mathematical economics (theory in equations) with econometrics (empirical verification).'
    ],
    summary: R`<p>Econometrics combines economic theory, data and statistical methods to measure and test economic relationships. The return-to-education example frames regression as estimating a conditional expectation \(E[Y\mid X]\). The fundamental difficulty is <b>causal inference with observational data</b>: correlation alone does not establish causation.</p>`,
    memorize: ['Definition of econometrics (Hong)', 'Research strategy: theory → data → empirical verification → policy', R`CEF: \(Y_i=E[Y_i|X_i]+u_i\)`, 'Good econometrics = Model + Data + Method', 'Final exam: closed book, 55%; scope = 18 key concepts']
  });

  /* ===================================================== CHAPTER 2 */
  C.chapters.push({
    id: 'ch2', num: 2, title: 'Basic Concepts in Statistics', short: 'Statistics basics',
    lecture: 'Lecture 2', files: ['ecmt-lec2.pdf', 'Excel_Instruction_1_to stu.xlsx'], keyConcepts: [9],
    overview: R`<p>Statistics turns <b>data</b> into <b>information</b>. This chapter fixes the vocabulary used for the rest of the course: population vs sample, parameter vs statistic, descriptive vs inferential statistics, and the measures of dispersion: <b>variance</b> and <b>standard deviation</b>, with the crucial \(n-1\) divisor for samples.</p>`,
    objectives: [
      'Distinguish population/sample and parameter/statistic, and use the notation N, n, μ, x̄, σ², s².',
      'Explain the difference between descriptive and inferential statistics.',
      'Compute population and sample variance and standard deviation by hand.',
      'Explain why the sample variance divides by n − 1.',
      'Know when standard deviations are comparable (same units) and how the coefficient of variation helps.'
    ],
    sections: [
      { id: 'what', title: 'What is statistics?', html: R`
<p><b>Statistics</b> is the science of collecting, organizing, analyzing, interpreting and presenting data. “Statistics is a way to get information from data”:</p>
<div class="flow"><span>Data (facts, especially numerical)</span><i>→</i><span>Statistics</span><i>→</i><span>Information (knowledge about a fact)</span></div>
<p>Example from the slides: a list of last term’s scores (95, 82, 70, 54, 78, 69, 89, …) becomes information such as the class average, the share of A’s, the most frequent mark, and the distribution of marks.</p>
<p><b>Describing a distribution with a graph</b> (Lab Assignment 1, Sheet1 example). For quantitative data use a <b>histogram</b>, a <b>frequency polygon</b> or an <b>ogive</b> (cumulative distribution). The chart below uses the lab’s 50 bus waiting times: the long right tail is why the mean (10) exceeds the median (8).</p>
<div data-viz="bus"></div>` },
      { id: 'pop', title: 'Population vs sample; parameter vs statistic', html: R`
<ul><li><b>Population</b>: the group of <em>all</em> items of interest; frequently very large, sometimes infinite.</li>
<li><b>Sample</b>: a set of data drawn from the population; potentially large, but smaller than the population.</li>
<li>A population has <b>parameters</b>; a sample has <b>statistics</b>. A statistic is a single number summarizing a sample.</li></ul>
<table class="tbl"><thead><tr><th></th><th>Population (parameter)</th><th>Sample (statistic)</th></tr></thead><tbody>
<tr><td>Size</td><td>\(N\)</td><td>\(n\)</td></tr>
<tr><td>Mean</td><td>\(\mu\) — a parameter</td><td>\(\bar x\) — a statistic</td></tr>
<tr><td>Variance</td><td>\(\sigma^2\)</td><td>\(s^2\)</td></tr>
<tr><td>Standard deviation</td><td>\(\sigma\)</td><td>\(s\)</td></tr></tbody></table>
<p><b>Descriptive statistics</b> arrange, summarize and present data (graphs, averages). <b>Inferential statistics</b> generalize from a sample to the population: estimating unknown parameters, drawing conclusions, making decisions. <b>Statistical inference</b> = estimate, predict or decide about a population’s <em>parameters</em> based on a sample’s <em>statistics</em>.</p>` },
      { id: 'disp', title: 'Dispersion: variance and standard deviation', html: R`
<p><b>Dispersion</b> is the spread of data around the centre of the distribution.</p>
<p><b>Population variance</b>: sum of squared deviations around the mean divided by the population size:</p>
\[ \sigma^2 = \frac{\sum_{i=1}^{N}(x_i-\mu)^2}{N} \]
<p><b>Sample variance</b>: divide by \(n-1\) instead of \(n\), otherwise it would tend to <em>underestimate</em> the unknown population variance:</p>
\[ s^2 = \frac{\sum_{i=1}^{n}(x_i-\bar x)^2}{n-1} \]
<p><b>Standard deviation</b> = square root of the variance; it measures how individual values vary from the mean, in the <em>original units</em>: \(\sigma=\sqrt{\sigma^2}\), \(s=\sqrt{s^2}\).</p>
<div class="callout key"><b>Why n − 1?</b> The deviations \(x_i-\bar x\) are measured around \(\bar x\), which is itself computed from the same data and is closer to the data than \(\mu\) is. So \(\sum(x_i-\bar x)^2\) is too small on average; dividing by \(n-1\) (the degrees of freedom left after estimating one mean) corrects this, making \(E(s^2)=\sigma^2\). The same logic gives \(n-2\) in simple regression and \(n-k-1\) in multiple regression.</div>
<p><b>Properties</b> (slide 14): the SD is non-negative (deviations are squared); it is zero only when every observation equals the mean; its size depends on the units of measurement, so <b>compare SDs only for data measured in the same units</b>. To compare variability across different units (e.g. points vs salary), use the <b>coefficient of variation</b> CV = SD / mean (used in the lab assignment).</p>
<div class="callout warn"><b>Slide typo.</b> Slides 10 and 12 write the population variance with the sum running to \(n\) but dividing by \(N\). The summary table (slide 15) has the consistent form \(\sum_{i=1}^{N}(x_i-\mu)^2/N\).</div>` },
      { id: 'sdse', title: 'Standard deviation vs standard error (preview of key concept #9)', html: R`
<p>The <b>standard deviation</b> describes the spread of a random variable or of data. A <b>standard error</b> is an <em>estimated</em> standard deviation of an <b>estimator</b>’s sampling distribution. Example: \(sd(\bar X)=\sigma/\sqrt n\) uses the unknown σ; its estimate \(se(\bar X)=s/\sqrt n\) is the standard error. In regression, \(sd(\hat\beta_1)=\sigma/\sqrt{SST_x}\) and \(se(\hat\beta_1)=\hat\sigma/\sqrt{SST_x}\) (Chapter 5).</p>` }
    ],
    definitions: [
      ['Population', 'The group of all items of interest to a statistics practitioner.'],
      ['Sample', 'A set of data drawn from the population.'],
      ['Parameter', 'A number describing a population (e.g. μ, σ²). Usually unknown.'],
      ['Statistic', 'A single number computed from sample data (e.g. x̄, s²). It is random because the sample is random.'],
      ['Descriptive statistics', 'Methods for arranging, summarizing and presenting data (graphs, numerical measures).'],
      ['Inferential statistics', 'Generalizing from a sample to a population: estimation, conclusions, decisions.'],
      ['Variance', 'Average squared deviation from the mean (σ² divides by N; s² by n − 1).'],
      ['Standard deviation', 'Square root of the variance; spread in the original units.'],
      ['Coefficient of variation', 'SD / mean; a unit-free measure of relative dispersion.']
    ],
    formulas: [
      { name: 'Population variance', tex: R`\sigma^2=\frac{1}{N}\sum_{i=1}^{N}(x_i-\mu)^2`, explain: 'Average squared distance from the population mean.' },
      { name: 'Sample variance', tex: R`s^2=\frac{1}{n-1}\sum_{i=1}^{n}(x_i-\bar x)^2`, explain: 'Unbiased for σ². One degree of freedom is used up by estimating μ with x̄.' },
      { name: 'Standard deviations', tex: R`\sigma=\sqrt{\sigma^2},\qquad s=\sqrt{s^2}`, explain: 'Back to the original units of the data.' },
      { name: 'Shortcut for the sum of squares', tex: R`\sum(x_i-\bar x)^2=\sum x_i^2-n\bar x^2`, explain: 'Handy for hand calculation (used in the 5-quiz-scores table: 28300 − 5·72² = 2380).' }
    ],
    examples: [
      { title: 'Five quiz scores (Lecture 2, slide 13)', src: 'slides', problem: R`Scores: 40, 55, 75, 95, 95. Compute the sample standard deviation.`, solution: R`
<p>Mean: \(\bar x=360/5=72\).</p>
<table class="tbl"><thead><tr><th>\(x_i\)</th><th>\(x_i-\bar x\)</th><th>\((x_i-\bar x)^2\)</th></tr></thead><tbody>
<tr><td>40</td><td>−32</td><td>1024</td></tr><tr><td>55</td><td>−17</td><td>289</td></tr><tr><td>75</td><td>+3</td><td>9</td></tr><tr><td>95</td><td>+23</td><td>529</td></tr><tr><td>95</td><td>+23</td><td>529</td></tr><tr><th>Sum</th><th>0</th><th>2380</th></tr></tbody></table>
\[ s=\sqrt{\frac{2380}{5-1}}=\sqrt{595}=24.39 \]
<p>Check with the shortcut: \(\sum x_i^2=28300\), \(28300-5(72^2)=28300-25920=2380\). ✓ Deviations always sum to zero.</p>` },
      { title: 'Same data treated as a population', src: 'own', problem: 'If the five scores were the entire population, what are σ² and σ?', solution: R`<p>\(\sigma^2=2380/5=476\), \(\sigma=\sqrt{476}=21.82\). Smaller than \(s=24.39\) because we divide by \(N=5\) instead of \(n-1=4\).</p>` }
    ],
    practice: [
      { q: R`Data: 2, 4, 4, 4, 5, 5, 7, 9. Compute the sample mean, sample variance and sample SD.`, a: R`\(\bar x=40/8=5\). Squared deviations: 9,1,1,1,0,0,4,16 → sum 32. \(s^2=32/7=4.571\), \(s=2.138\). (As a population: σ² = 32/8 = 4, σ = 2.)` },
      { q: 'Why can’t you compare the SD of NBA points per game with the SD of NBA salaries directly? What would you use instead?', a: 'They are in different units (points vs dollars) with very different means, so SD magnitudes are not comparable. Use the coefficient of variation CV = SD/mean, which is unit-free.' },
      { q: 'Is the sample mean x̄ a parameter or a statistic? Is μ?', a: 'x̄ is a statistic (computed from a sample; random). μ is a parameter (fixed, usually unknown, describes the population).' }
    ],
    mistakes: [
      'Dividing by n instead of n − 1 when the data are a sample (biased variance estimate).',
      'Comparing standard deviations of variables measured in different units.',
      'Forgetting to square-root the variance to get the SD (units!).',
      'Calling x̄ a parameter; it is a statistic.'
    ],
    summary: R`<p>A population has parameters (\(N,\mu,\sigma^2\)); a sample has statistics (\(n,\bar x,s^2\)) used to infer the parameters. Dispersion is measured by the variance and standard deviation; for samples divide by \(n-1\) to avoid underestimating \(\sigma^2\).</p>`,
    memorize: [R`\(s^2=\frac{\sum(x_i-\bar x)^2}{n-1}\), \(\sigma^2=\frac{\sum(x_i-\mu)^2}{N}\)`, 'Parameter ↔ population; statistic ↔ sample', 'SD ≥ 0; SD = 0 iff all values equal the mean', 'Compare SDs only in the same units; otherwise CV']
  });

  /* ===================================================== CHAPTER 3 */
  C.chapters.push({
    id: 'ch3', num: 3, title: 'Working with Probability', short: 'Probability',
    lecture: 'Lecture 3', files: ['ecmt-lec3.pdf', 'Exercise1.pdf'], keyConcepts: [1],
    overview: R`<p>Probability is the language of econometrics: data are realizations of <b>random variables</b>, estimators are random, and regression is built on the <b>conditional expectation</b>. This chapter covers random variables and their distributions (PMF, PDF, CDF), expected value and variance rules, conditional distributions and expectations, the <b>law of iterated expectations</b>, independence, covariance and correlation, and why <b>correlation is not causality</b>.</p>`,
    objectives: [
      'Define sample space, event, probability and random variable (discrete vs continuous).',
      'Work with PMF, PDF and CDF; compute E(X) and Var(X) for discrete and continuous variables.',
      'Apply the laws of expectation, variance and covariance, including Var(aX + bY).',
      'Compute conditional distributions and conditional expectations from a joint table.',
      'Use the law of iterated expectations E(Y) = E[E(Y|X)].',
      'Distinguish independence from zero correlation, and correlation from causality.'
    ],
    sections: [
      { id: 'basics', title: 'Random experiments, sample space, events, probability', html: R`
<p>A <b>random experiment</b> leads to one of several possible outcomes (flip a coin → H/T; flip twice → (H,H),(H,T),(T,H),(T,T); exam marks 0–100; assembly time t &gt; 0; grades F…A+).</p>
<p>The <b>sample space</b> \(S=\{O_1,\dots,O_k\}\) is a set of outcomes that is <b>collectively exhaustive</b> (all possible outcomes included) and <b>mutually exclusive</b> (no two can occur at the same time). An <b>event</b> is a subset of the sample space (one or more outcomes), e.g. A = {1, 3, 5}.</p>
<p>A <b>probability</b> is a number in [0, 1] describing how likely an event is; the probabilities of all outcomes sum to 1: \(\sum_{i=1}^k P(O_i)=1\).</p>` },
      { id: 'rv', title: 'Random variables and distributions (PMF, PDF, CDF)', html: R`
<p>A <b>random variable</b> takes a numerical value determined by a random occurrence.</p>
<ul><li><b>Discrete</b>: finite or countably infinite values; we can list every value and its probability.</li>
<li><b>Continuous</b>: any value in an interval; probability is assigned only to <em>ranges</em>, never to a single value.</li></ul>
<p>A <b>probability distribution</b> (table, formula or graph) gives the values and their probabilities.</p>
<ul><li><b>PMF</b> (discrete): \(f(x)=P(X=x)\), with \(0\le f(x)\le 1\) and \(\sum f(x_i)=1\).</li>
<li><b>PDF</b> (continuous): \(f(x)\ge 0\), \(\int f(x)\,dx=1\); \(f\) gives <em>relative likelihood</em>, and \(P(X=x)=0\) for every \(x\).</li>
<li><b>CDF</b>: \(F(x)=P(X\le x)\); discrete \(F(x)=\sum_{u\le x}f(u)\), continuous \(F(x)=\int_{-\infty}^{x}f(u)\,du\).</li></ul>
<div data-viz="pmf"></div>
<div data-viz="normal"></div>` },
      { id: 'ev', title: 'Expected value and variance', html: R`
<table class="tbl"><thead><tr><th></th><th>Discrete</th><th>Continuous</th></tr></thead><tbody>
<tr><td>\(E(X)=\mu\)</td><td>\(\sum_x x\,P(x)\)</td><td>\(\int_{-\infty}^{\infty} x f(x)\,dx\)</td></tr>
<tr><td>\(V(X)=\sigma^2\)</td><td>\(\sum_x (x-\mu)^2 P(x)\)</td><td>\(\int (x-\mu)^2 f(x)\,dx\)</td></tr></tbody></table>
<p>In general \(V(X)=E[(X-E(X))^2]=E(X^2)-[E(X)]^2\). Note that \(E(X)\) is a <b>constant</b>.</p>
<div class="grid2"><div class="callout note"><b>Laws of expected value</b><br>1. \(E(c)=c\)<br>2. \(E(X+c)=E(X)+c\)<br>3. \(E(cX)=cE(X)\)</div>
<div class="callout note"><b>Laws of variance</b><br>1. \(Var(c)=0\)<br>2. \(Var(X+c)=Var(X)\)<br>3. \(Var(cX)=c^2Var(X)\)</div></div>
<div data-viz="pdf2x"></div>` },
      { id: 'cond', title: 'Conditional distribution and conditional expectation', html: R`
<p>The <b>conditional distribution</b> of Y given X = x:</p>
\[ P(Y=y\mid X=x)=\frac{P(Y=y,\,X=x)}{P(X=x)} \]
<p>The <b>conditional expectation</b> is the mean of that conditional distribution:</p>
\[ E(Y\mid X=x)=\sum_{i=1}^{k} y_i\,P(Y=y_i\mid X=x) \]
<p>Conditional expectations are how econometrics relates one variable to another: the regression function is \(E(y\mid x)\).</p>` },
      { id: 'lie', title: 'The law of iterated expectations (LIE)', html: R`
<p>The expectation of Y equals the expectation of the conditional expectation of Y given X:</p>
\[ E(Y)=E\big[E(Y\mid X)\big] \]
<p>The inner expectation uses the conditional distribution of Y given X; the outer one averages over the <b>marginal distribution of X</b>. With three variables:</p>
\[ E(Y\mid Z)=E\big[E(Y\mid X,Z)\mid Z\big],\qquad E(Y\mid X)=E\big[E(Y\mid X,Z)\mid X\big] \]
<div class="callout key"><b>Why it matters:</b> if \(E(u\mid x)=0\) then, by the LIE, \(E(u)=E[E(u\mid x)]=0\) and \(E(xu)=E[x\,E(u\mid x)]=0\), i.e. \(Cov(x,u)=0\). This is exactly how the zero-conditional-mean assumption delivers the OLS moment conditions (Chapter 5).</div>` },
      { id: 'indep', title: 'Independence', html: R`
<p>X and Y are <b>independent</b> if knowing one gives no information about the other, i.e. the conditional distribution equals the marginal:</p>
\[ P(Y=y\mid X=x)=P(Y=y) \quad\Longleftrightarrow\quad P(Y=y,\,X=x)=P(Y=y)\,P(X=x) \]
<div class="callout warn"><b>Slide error (Lecture 3, slide 29).</b> The slide writes “if X and Y are independent, then \(P(Y=y\mid X=x)=P(Y=y)P(X=x)\)”. The correct statement is about the <b>joint</b> probability: \(P(Y=y,X=x)=P(Y=y)P(X=x)\). It follows from substituting \(P(Y=y\mid X=x)=P(Y=y)\) into the definition of conditional probability.</div>` },
      { id: 'cov', title: 'Covariance and correlation', html: R`
<p><b>Covariance</b> measures the extent to which X and Y move together linearly:</p>
\[ Cov(X,Y)=\sigma_{XY}=E[(X-\mu_X)(Y-\mu_Y)] \]
<p>Discrete: \(\sum_{(x,y)}(x-\mu_X)(y-\mu_Y)P(x,y)\); continuous: \(\iint (x-\mu_X)(y-\mu_Y)f(x,y)\,dx\,dy\).</p>
<p><b>Laws of covariance:</b> (1) \(Cov(X,Y)=E(XY)-E(X)E(Y)\); (2) \(Cov(X,X)=Var(X)\); (3) \(Cov(X,c)=0\); (4) \(Cov(aX+b,cY+d)=ac\,Cov(X,Y)\); (5) \(Cov(X+Y,Z)=Cov(X,Z)+Cov(Y,Z)\).</p>
<p>Covariance has awkward units (units of X × units of Y): e.g. CEO age–salary covariance 248.32 dollar-years vs income–height covariance 77.72 dollar-inches cannot be compared. The <b>correlation coefficient</b> is unit-free:</p>
\[ Corr(X,Y)=\rho=\frac{Cov(X,Y)}{\sqrt{Var(X)\,Var(Y)}},\qquad -1\le\rho\le 1 \]
<ul><li>\(\rho=\pm1\): perfect (deterministic) linear relationship \(Y=aX+b\), \(a\neq0\) (ρ = 1 if a &gt; 0, −1 if a &lt; 0).</li>
<li>\(\rho&gt;0\): move in the same direction; \(\rho&lt;0\): opposite directions; \(\rho=0\): no <em>linear</em> relationship.</li>
<li>X and Y are <b>uncorrelated</b> if \(Cov(X,Y)=0\).</li></ul>
<div data-viz="correlation"></div>` },
      { id: 'causal', title: 'Correlation vs causality; uncorrelated vs independent', html: R`
<p><b>The correlation coefficient tells us nothing about causality.</b> A “spurious” correlation interprets a large ρ as a causal link that does not exist; often two variables move together by luck or because of a third variable. This is an important distinction between econometrics and statistics: econometricians aim to uncover the <b>causal effect</b> of one variable on another.</p>
<p><b>Which is stronger, uncorrelated or independent?</b> Independence is stronger: it excludes <em>all</em> forms of association, while zero correlation only rules out <em>linear</em> association.</p>
\[ \text{independent} \;\Rightarrow\; \text{uncorrelated},\qquad \text{uncorrelated} \;\not\Rightarrow\; \text{independent} \]
<p>Counter-example: \(X\sim N(0,1)\), \(Y=X^2\). Then \(Cov(X,Y)=E(X^3)-E(X)E(X^2)=0\), but Y is a function of X (try the “Y = X²” option in the chart above).</p>` },
      { id: 'lin', title: 'Linear combinations of random variables', html: R`
<p>For \(Z=aX+bY\) (and with a third variable Z’):</p>
\[ E[aX+bY]=aE[X]+bE[Y] \]
\[ V[aX+bY]=a^2V[X]+b^2V[Y]+2ab\,Cov[X,Y] \]
<p>If X and Y are uncorrelated the covariance term drops: \(V[aX+bY]=a^2V[X]+b^2V[Y]\). For three variables: \(V[aX+bY+cZ]=a^2V[X]+b^2V[Y]+c^2V[Z]+2ab\,Cov[X,Y]+2bc\,Cov[Y,Z]+2ca\,Cov[Z,X]\).</p>
<div class="callout note">Special case used constantly: \(Var(X-Y)=Var(X)+Var(Y)-2Cov(X,Y)\). The variance of a <em>difference</em> of independent variables is the <em>sum</em> of the variances.</div>` }
    ],
    definitions: [
      ['Sample space', 'A set of collectively exhaustive and mutually exclusive outcomes, S = {O₁,…,O_k}.'],
      ['Event', 'A subset of the sample space (one or more outcomes).'],
      ['Random variable', 'A variable whose numerical value is the result of a random occurrence; discrete or continuous.'],
      ['PMF', 'f(x) = P(X = x) for a discrete random variable.'],
      ['PDF', 'Non-negative function whose integral over an interval gives the probability of that interval; integrates to 1.'],
      ['CDF', 'F(x) = P(X ≤ x).'],
      ['Expected value', 'Probability-weighted average of the values of X; the centre of its distribution.'],
      ['Conditional expectation', 'E(Y | X = x): the mean of the conditional distribution of Y given X = x.'],
      ['Law of iterated expectations', 'E(Y) = E[E(Y | X)].'],
      ['Independence', 'P(Y = y | X = x) = P(Y = y) for all x, y; equivalently the joint equals the product of marginals.'],
      ['Covariance', 'E[(X − μ_X)(Y − μ_Y)]: direction of linear co-movement (unit-dependent).'],
      ['Correlation', 'Cov(X,Y)/(sd_X sd_Y); unit-free, between −1 and 1; measures linear association only.'],
      ['Spurious correlation', 'A correlation mistakenly interpreted as causal, often driven by a third variable or chance.']
    ],
    formulas: [
      { name: 'Expected value (discrete / continuous)', tex: R`E(X)=\sum_x xP(x)\qquad E(X)=\int x f(x)\,dx`, explain: 'Weight each value by its probability (or density) and add up.' },
      { name: 'Variance', tex: R`Var(X)=E[(X-\mu)^2]=E(X^2)-\mu^2`, explain: 'The second form is usually quicker by hand.' },
      { name: 'Conditional probability', tex: R`P(Y=y\mid X=x)=\frac{P(Y=y,X=x)}{P(X=x)}`, explain: 'Joint probability divided by the marginal of the conditioning variable.' },
      { name: 'Conditional expectation', tex: R`E(Y\mid X=x)=\sum_i y_i\,P(Y=y_i\mid X=x)`, explain: 'Mean of Y within the sub-population X = x.' },
      { name: 'Law of iterated expectations', tex: R`E(Y)=E[E(Y\mid X)]=\sum_x E(Y\mid X=x)P(X=x)`, explain: 'Average the conditional means using the marginal probabilities of X.' },
      { name: 'Covariance shortcut', tex: R`Cov(X,Y)=E(XY)-E(X)E(Y)`, explain: 'Zero for independent variables, since then E(XY) = E(X)E(Y).' },
      { name: 'Correlation', tex: R`\rho=\frac{Cov(X,Y)}{\sqrt{Var(X)Var(Y)}}\in[-1,1]`, explain: 'Covariance rescaled to remove units.' },
      { name: 'Variance of a linear combination', tex: R`Var(aX+bY)=a^2Var(X)+b^2Var(Y)+2ab\,Cov(X,Y)`, explain: 'Drop the last term if X and Y are uncorrelated.' },
      { name: 'Scaling covariance', tex: R`Cov(aX+b,\,cY+d)=ac\,Cov(X,Y)`, explain: 'Adding constants does not change covariance; multiplying scales it.' }
    ],
    examples: [
      { title: 'Exp1: whose defect rate is higher? (Lecture 3)', src: 'slides', problem: R`<table class="tbl"><tr><th>X (Person A)</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>Prob</th><td>0.3</td><td>0.3</td><td>0.2</td><td>0.2</td></tr><tr><th>Y (Person B)</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>Prob</th><td>0.2</td><td>0.5</td><td>0.3</td><td>0.0</td></tr></table>`, solution: R`
<p>\(E(X)=0(0.3)+1(0.3)+2(0.2)+3(0.2)=0.3+0.4+0.6=1.3\)</p><p>\(E(Y)=0(0.2)+1(0.5)+2(0.3)+3(0)=0.5+0.6=1.1\)</p>
<p>Since 1.3 &gt; 1.1, <b>Person A has the higher expected number of defects</b> (slide answer).</p>
<p><em>Extension (own work):</em> \(E(X^2)=0.3+0.8+1.8=2.9\), \(Var(X)=2.9-1.69=1.21\); \(E(Y^2)=0.5+1.2=1.7\), \(Var(Y)=1.7-1.21=0.49\). B is also more consistent.</p>` },
      { title: 'Exp2: expected value of f(x) = 2x on (0,1) (Lecture 3)', src: 'own', problem: R`\(f(x)=2x\) for \(0&lt;x&lt;1\), 0 otherwise. Compute E(X). (The slide states the problem; the answer below is a worked solution.)`, solution: R`
<p>Check it is a density: \(\int_0^1 2x\,dx=[x^2]_0^1=1\) ✓.</p>
\[ E(X)=\int_0^1 x\cdot 2x\,dx=\Big[\tfrac{2x^3}{3}\Big]_0^1=\tfrac23\approx0.667 \]
<p>Further: \(E(X^2)=\int_0^1 2x^3dx=\tfrac12\), so \(Var(X)=\tfrac12-\tfrac49=\tfrac1{18}\approx0.0556\).</p>` },
      { title: 'Exp. LIE: is there salary discrimination? (Lecture 3, slides 23–27)', src: 'slides', problem: R`X = schooling (1 or 2), Y = monthly income, Z = gender (1 = men, 2 = women). \(P(X=1)=P(X=2)=0.5\), \(P(Z=1)=P(Z=2)=0.5\).
<table class="tbl"><tr><th>X</th><th>Z</th><th>E(Y | X, Z)</th></tr><tr><td>1</td><td>1</td><td>1200</td></tr><tr><td>1</td><td>2</td><td>800</td></tr><tr><td>2</td><td>1</td><td>400</td></tr><tr><td>2</td><td>2</td><td>500</td></tr></table>
(a) Check if there is salary discrimination on women. (b) Find E(Y).`, solution: R`
<p><b>Step 1: average out X within each gender</b> (LIE with conditioning on Z):</p>
\[ E(Y\mid Z=1)=\sum_x E(Y\mid X=x,Z=1)P(X=x)=0.5(1200)+0.5(400)=800 \]
\[ E(Y\mid Z=2)=0.5(800)+0.5(500)=650 \]
<p>(a) Since 650 &lt; 800, the conditional expectations suggest salary discrimination against women (slide conclusion). Note that this is a comparison of averages; whether it is <em>discrimination</em> also depends on whether other factors differ by gender.</p>
<p>(b) <em>(worked solution; not given on the slides)</em> Average out Z: \(E(Y)=0.5(800)+0.5(650)=725\).</p>
<div class="callout note">The slides use the unconditional \(P(X=x)\) inside each gender, which implicitly assumes schooling is distributed the same for men and women (X independent of Z).</div>` },
      { title: 'Variance of a portfolio-type combination', src: 'own', problem: R`Var(X) = 4, Var(Y) = 9, Cov(X,Y) = −2. Find Var(2X − Y) and Corr(X,Y).`, solution: R`<p>\(Var(2X-Y)=4(4)+(-1)^2(9)+2(2)(-1)(-2)=16+9+8=33\).</p><p>\(\rho=-2/\sqrt{4\cdot 9}=-2/6=-0.333\).</p>` }
    ],
    practice: [
      { q: R`Using the In-class Exercise table (P(X=0,Y=0)=0.078, P(X=0,Y=1)=0.673, P(X=1,Y=0)=0.042, P(X=1,Y=1)=0.207), compute P(Y=1 | X=1).`, a: R`\(P(Y=1\mid X=1)=0.207/0.249=0.8313\).` },
      { q: R`If \(E(Y\mid X)=2+3X\) and \(E(X)=4\), what is \(E(Y)\)?`, a: R`By the LIE, \(E(Y)=E[2+3X]=2+3(4)=14\).` },
      { q: R`X and Y are independent with Var(X) = 2, Var(Y) = 3. Find Var(X − Y) and Cov(3X+1, 2Y−5).`, a: R`Var(X − Y) = 2 + 3 = 5. Cov(3X+1, 2Y−5) = 3·2·Cov(X,Y) = 0.` },
      { q: 'True or false: if Corr(X,Y) = 0 then X and Y are independent.', a: 'False. Zero correlation rules out only linear association. Example: X ~ N(0,1), Y = X² has zero correlation but Y is completely determined by X.' },
      { q: R`Show that \(Var(X)=E(X^2)-[E(X)]^2\).`, a: R`\(E[(X-\mu)^2]=E[X^2-2\mu X+\mu^2]=E(X^2)-2\mu E(X)+\mu^2=E(X^2)-\mu^2\).` }
    ],
    mistakes: [
      'Writing P(X = x) > 0 for a continuous variable: it is always 0; only intervals have probability.',
      'Thinking a density value must be ≤ 1 (f(x) = 2x reaches 2).',
      'Forgetting the covariance term in Var(aX + bY), or its sign when b < 0.',
      'Concluding independence from zero correlation.',
      'Interpreting a high correlation as a causal effect.',
      'Using the conditional formula P(Y|X) = P(Y)P(X) for independence (the slide typo); it is the joint that factorizes.'
    ],
    summary: R`<p>Random variables have distributions (PMF/PDF, CDF) summarized by expected value and variance, which obey simple linear rules. Conditional expectations relate variables; the LIE \(E(Y)=E[E(Y|X)]\) links conditional and unconditional means. Covariance and correlation measure <em>linear</em> association only; independence is stronger than zero correlation, and <b>correlation is not causality</b>.</p>`,
    memorize: [R`\(E(cX)=cE(X)\), \(Var(cX)=c^2Var(X)\), \(Var(X+c)=Var(X)\)`, R`\(Var(aX+bY)=a^2Var X+b^2Var Y+2ab\,Cov\)`, R`\(Cov(X,Y)=E(XY)-E(X)E(Y)\)`, R`\(\rho=Cov/\sqrt{Var X\,Var Y}\in[-1,1]\)`, R`LIE: \(E(Y)=E[E(Y|X)]\)`, 'Independent ⇒ uncorrelated; not conversely', 'Correlation ≠ causality']
  });

  /* ===================================================== CHAPTER 4 */
  C.chapters.push({
    id: 'ch4', num: 4, title: 'Sampling Distribution and the Central Limit Theorem', short: 'Sampling & CLT',
    lecture: 'Lecture 4', files: ['ecmt-lec4.pdf'], keyConcepts: [2, 16],
    overview: R`<p>A statistic such as the sample mean \(\bar X\) is itself a <b>random variable</b>: it changes from sample to sample. Its distribution is the <b>sampling distribution</b>. This chapter derives \(E(\bar X)\) and \(Var(\bar X)\) under i.i.d. sampling and presents the two large-sample tools used throughout econometrics: the <b>law of large numbers</b> (consistency) and the <b>central limit theorem</b> (asymptotic normality).</p>`,
    objectives: [
      'Explain why a sample statistic is random and define the sampling distribution.',
      'Define simple random sampling and i.i.d. observations.',
      'Derive E(X̄) = μ and Var(X̄) = σ²/n.',
      'Distinguish exact (finite-sample) and asymptotic (approximate) distributions.',
      'State the LLN and the CLT and their conditions; explain convergence in probability (consistency).',
      'Standardize X̄ and use the normal approximation.'
    ],
    sections: [
      { id: 'random', title: 'Random sampling: the sample mean is a random variable', html: R`
<p>Cast a die twice: \(X_1\) from the first trial, \(X_2\) from the second; each has the same distribution as the population. We might observe (3, 5), giving a sample mean of 4; but <em>before</em> observing the draws we don’t know the mean. So \(\bar X=(X_1+X_2)/2\) is a <b>random statistic</b> with its own distribution, the <b>sampling distribution</b>. Characterizing sampling distributions of averages is essential for understanding how econometric procedures perform.</p>
<p>Under <b>simple random sampling</b>, \(X_1,\dots,X_n\) are drawn at random from the same population: each \(X_i\) has the same marginal distribution (that of X in the population), and knowing \(X_i\) gives no information about \(X_j\). They are <b>independently and identically distributed (i.i.d.)</b>.</p>` },
      { id: 'moments', title: 'Mean and variance of the sample average', html: R`
<p>If \(X_1,\dots,X_n\) are i.i.d. with mean \(\mu_X\) and variance \(\sigma_X^2\):</p>
\[ E(\bar X)=\frac1n\sum_{i=1}^n E(X_i)=\mu_X \]
\[ Var(\bar X)=Var\Big(\frac1n\sum_{i=1}^n X_i\Big)=\frac{1}{n^2}\sum_{i=1}^n Var(X_i)=\frac{\sigma_X^2}{n},\qquad sd(\bar X)=\frac{\sigma_X}{\sqrt n} \]
<div class="callout key"><b>Step-by-step for the variance:</b> (1) pull out the constant \(1/n\): it becomes \(1/n^2\); (2) independence ⇒ all covariances are 0, so the variance of the sum is the sum of variances \(=n\sigma_X^2\); (3) \(n\sigma_X^2/n^2=\sigma_X^2/n\). Quadrupling n halves the standard deviation of \(\bar X\).</div>
<p>If the \(X_i\) are i.i.d. \(N(\mu,\sigma_X^2)\), a sum of normals is normal, so <b>exactly</b> \(\bar X\sim N(\mu,\sigma_X^2/n)\).</p>` },
      { id: 'exact', title: 'Exact vs asymptotic distributions', html: R`
<ul><li><b>Exact (finite-sample) distribution</b>: a formula that holds exactly for any n, e.g. normal X ⇒ normal \(\bar X\).</li>
<li>If X is not normal, the exact distribution of \(\bar X\) is generally complicated and depends on the distribution of X.</li>
<li><b>Asymptotic distribution</b>: an approximation that relies on large n and becomes exact as \(n\to\infty\). The two key tools are the LLN and the CLT, and the resulting asymptotic distributions are simple.</li></ul>` },
      { id: 'lln', title: 'The law of large numbers (LLN) and consistency', html: R`
<p>Under general conditions, \(\bar X\) will be near \(\mu_X\) with very high probability when n is large. The property that \(\bar X\) is near \(\mu_X\) with probability approaching 1 as n increases is <b>convergence in probability</b>, or <b>consistency</b>:</p>
\[ \bar X \xrightarrow{\;p\;} \mu_X \]
<p><b>Conditions:</b> \(X_1,\dots,X_n\) i.i.d. and \(Var(X_i)=\sigma_X^2&lt;\infty\) (large outliers are unlikely).</p>
<div data-viz="lln"></div>` },
      { id: 'clt', title: 'The central limit theorem (CLT)', html: R`
<p>Under general conditions, the distribution of \(\bar X\) is well approximated by a <b>normal distribution</b> when n is large: approximately \(N(\mu_X,\sigma_{\bar X}^2)\) with \(\sigma_{\bar X}^2=\sigma_X^2/n\), the same as the exact result for normal data, <b>even if the \(X_i\) themselves are not normal</b>.</p>
<p>Standardizing makes this easier to see: \(\dfrac{\bar X-\mu_X}{\sigma_{\bar X}}\) has mean 0 and variance 1 and is approximately \(N(0,1)\) for large n. Either way, \(\bar X\) is <b>asymptotically normal</b>.</p>
<p><b>Formal statement:</b> if \(X_i\) are i.i.d. with \(E(X_i)=\mu_X\) and \(Var(X_i)=\sigma_X^2&lt;\infty\), then as \(n\to\infty\)</p>
\[ \sqrt n\,(\bar X-\mu_X)\xrightarrow{\;d\;}N(0,\sigma_X^2) \]
<p><b>How large is “large enough”?</b> It depends on the distribution of the underlying \(X_i\): the more skewed, the larger the n needed. In many practical situations n = 30 may be sufficient.</p>
<div data-viz="clt"></div>
<div class="callout note">The LLN tells us <em>where</em> \(\bar X\) goes (to μ); the CLT tells us the <em>shape</em> of its fluctuations around μ on the \(1/\sqrt n\) scale (normal). Both reappear for OLS in Chapter 9: \(\hat\beta_j\) is consistent and asymptotically normal.</div>` }
    ],
    definitions: [
      ['Sampling distribution', 'The probability distribution of a statistic (e.g. X̄) over repeated random samples.'],
      ['Simple random sampling', 'Each observation is drawn at random from the same population, independently of the others.'],
      ['i.i.d.', 'Independently and identically distributed.'],
      ['Exact (finite-sample) distribution', 'The sampling distribution that holds exactly for any n.'],
      ['Asymptotic distribution', 'A large-sample approximation that becomes exact as n → ∞.'],
      ['Law of large numbers', 'X̄ converges in probability to μ (for i.i.d. data with finite variance).'],
      ['Consistency / convergence in probability', 'The estimator is arbitrarily close to the true value with probability → 1 as n → ∞.'],
      ['Central limit theorem', 'The standardized sample mean is approximately N(0,1) for large n, whatever the population distribution (finite variance).']
    ],
    formulas: [
      { name: 'Mean of the sample average', tex: R`E(\bar X)=\mu_X`, explain: 'X̄ is an unbiased estimator of μ.' },
      { name: 'Variance and sd of the sample average', tex: R`Var(\bar X)=\frac{\sigma_X^2}{n},\qquad sd(\bar X)=\frac{\sigma_X}{\sqrt n}`, explain: 'Requires independence (no covariance terms). The estimated version s/√n is the standard error of X̄.' },
      { name: 'Exact result for normal data', tex: R`X_i\overset{iid}{\sim}N(\mu,\sigma^2)\;\Rightarrow\;\bar X\sim N(\mu,\sigma^2/n)`, explain: 'Holds for every n.' },
      { name: 'Law of large numbers', tex: R`\bar X\xrightarrow{p}\mu_X`, explain: 'Consistency of the sample mean.' },
      { name: 'Central limit theorem', tex: R`\sqrt n(\bar X-\mu_X)\xrightarrow{d}N(0,\sigma_X^2)\quad\text{or}\quad\frac{\bar X-\mu_X}{\sigma_X/\sqrt n}\overset{a}{\sim}N(0,1)`, explain: 'Asymptotic normality; justifies normal-based inference in large samples.' }
    ],
    examples: [
      { title: 'Two dice: sampling distribution of the mean', src: 'own', problem: R`A fair die has \(\mu=3.5\), \(\sigma^2=35/12\approx2.917\). For \(\bar X=(X_1+X_2)/2\) find \(E(\bar X)\), \(Var(\bar X)\) and \(P(\bar X=4)\).`, solution: R`<p>\(E(\bar X)=3.5\); \(Var(\bar X)=2.917/2=1.458\).</p><p>\(\bar X=4\) ⇔ sum = 8: outcomes (2,6),(3,5),(4,4),(5,3),(6,2) → 5/36 = 0.139. (Slide example: observing (3,5) gives a mean of 4.)</p>` },
      { title: 'Using the CLT', src: 'own', problem: R`Waiting times have mean 10 minutes and SD 7 minutes (close to the bus data of the lab). For a random sample of n = 49 waits, approximate \(P(\bar X&gt;12)\).`, solution: R`<p>\(sd(\bar X)=7/\sqrt{49}=1\). By the CLT \(\bar X\overset{a}{\sim}N(10,1)\), so \(P(\bar X&gt;12)\approx P(Z&gt;2)=1-0.9772=0.0228\). The individual waits are right-skewed, but the mean of 49 of them is approximately normal.</p>` }
    ],
    practice: [
      { q: R`\(X_i\) i.i.d. with \(\sigma^2=16\). How large must n be for \(sd(\bar X)\le 0.5\)?`, a: R`\(4/\sqrt n\le0.5\Rightarrow\sqrt n\ge8\Rightarrow n\ge64\).` },
      { q: 'What two conditions does the LLN (as stated in the lecture) require?', a: 'The observations are i.i.d., and the variance is finite (σ² < ∞), i.e. large outliers are unlikely.' },
      { q: 'Explain the difference between the LLN and the CLT in one sentence each.', a: 'LLN: the sample mean converges in probability to the population mean (consistency). CLT: the (standardized) sample mean is approximately normally distributed in large samples, regardless of the population shape.' },
      { q: R`\(X_i\) i.i.d. N(50, 100), n = 25. Find the exact distribution of \(\bar X\) and \(P(\bar X&lt;46)\).`, a: R`\(\bar X\sim N(50,4)\), sd = 2. \(P(\bar X&lt;46)=P(Z&lt;-2)=0.0228\). This is exact because the data are normal.` }
    ],
    mistakes: [
      'Saying the CLT makes the data (individual X’s) normal: it is the sample mean that becomes approximately normal.',
      'Using σ/n instead of σ/√n for the sd of X̄.',
      'Forgetting that Var(X̄) = σ²/n relies on independence.',
      'Confusing consistency (n → ∞) with unbiasedness (correct on average for fixed n).'
    ],
    summary: R`<p>Simple random sampling gives i.i.d. observations. The sample mean is a random variable with \(E(\bar X)=\mu\) and \(Var(\bar X)=\sigma^2/n\). The LLN says \(\bar X\xrightarrow{p}\mu\) (consistency); the CLT says the standardized \(\bar X\) is approximately \(N(0,1)\) in large samples, even when the data are not normal.</p>`,
    memorize: [R`\(E(\bar X)=\mu\), \(Var(\bar X)=\sigma^2/n\)`, 'LLN ⇒ consistency (i.i.d. + finite variance)', R`CLT: \(\sqrt n(\bar X-\mu)\to_d N(0,\sigma^2)\)`, 'Normal data ⇒ exact normality of X̄ for any n', 'Rule of thumb n ≈ 30, but it depends on skewness']
  });

  /* ===================================================== CHAPTER 5 */
  C.chapters.push({
    id: 'ch5', num: 5, title: 'Simple Linear Regression', short: 'Simple regression',
    lecture: 'Lecture 5', files: ['ecmt-lec5.pdf'], keyConcepts: [1, 3, 4, 5, 6, 8, 9, 12],
    overview: R`<p>The simple regression model \(y=\beta_0+\beta_1x+u\) relates one outcome to one regressor. This chapter derives the <b>OLS estimators</b>, introduces fitted values and <b>residuals</b> (not the same as errors!), measures <b>goodness of fit</b> with \(R^2\), states the assumptions for <b>unbiasedness</b> (A1–A4), derives the <b>variance</b> of \(\hat\beta_1\) under homoskedasticity, distinguishes <b>standard deviation vs standard error</b>, and presents the <b>Gauss–Markov theorem</b> (OLS is BLUE).</p>`,
    objectives: [
      'Write the population model and interpret β₀, β₁ and u; use the regression terminology.',
      'Explain the zero conditional mean assumption E(u|x) = 0 and why it is needed for causal interpretation.',
      'Derive the OLS estimators from the moment conditions / minimizing SSR.',
      'Distinguish error term u from residual û.',
      'Compute SST, SSE, SSR and R², and explain what R² does and does not tell us.',
      'List assumptions A1–A4 (unbiasedness) and A5 (homoskedasticity); state the Gauss–Markov theorem.',
      'Compute sd(β̂₁) = σ/√SSTₓ, σ̂² = SSR/(n − 2) and se(β̂₁) = σ̂/√SSTₓ.'
    ],
    sections: [
      { id: 'model', title: 'The population model and terminology', html: R`
<p>We have data on \(y\) (outcome) and \(x\), and do not believe the relationship is deterministic, so we add randomness \(u\). The simplest relationship is linear:</p>
\[ y=E(y\mid x)+u=\beta_0+\beta_1x+u \]
<ul><li>\(y\): dependent variable; \(x\): regressor/independent variable; \(u\): <b>error term</b>, think “<b>u</b>nobserved”: random variation in y not captured by x.</li>
<li>\(\beta_0\): intercept (constant term); \(\beta_1\): slope parameter. Both are <b>population parameters</b>: interesting, but <b>unknown</b>.</li></ul>
<table class="tbl"><thead><tr><th>y</th><th>x</th></tr></thead><tbody><tr><td>Dependent variable</td><td>Independent variable</td></tr><tr><td>Left-hand side variable</td><td>Right-hand side variable</td></tr><tr><td>Explained variable</td><td>Explanatory variable</td></tr><tr><td>Regressand</td><td>Regressor</td></tr><tr><td></td><td>Covariate, control variable</td></tr></tbody></table>
<p><b>Interpretation:</b> if the other factors in u are held fixed (\(\Delta u=0\)), then \(\Delta y=\beta_1\Delta x\). The hard question is whether the model really allows <b>ceteris paribus</b> conclusions: that depends on how the unobserved u is related to x.</p>` },
      { id: 'zcm', title: 'The zero conditional mean assumption', html: R`
\[ E(u\mid x)=E(u)=0 \]
<ul><li>\(E(u)=0\) alone says nothing about the relationship between u and x; it is a harmless normalization when the model has an intercept (e.g. average ability = 0 in the population).</li>
<li>\(E(u\mid x)=0\) is the <b>stringent</b> (critical) part: the average of the unobservables is the same for every value of x. Consequence: \(E(y\mid x)=\beta_0+\beta_1x\), so \(\beta_1\) has a <b>causal</b> interpretation.</li>
<li>It implies that u contains no systematic information about x that could predict the mean of y; hence <b>x and u are uncorrelated</b>. The converse is not true: zero correlation only rules out <em>linear</em> dependence, while \(E(u|x)=0\) rules out any dependence of the mean of u on x.</li>
<li>If x and u are correlated, the assumption is violated, and without it we can never infer the causal effect of x on y. With observational data this is almost always a concern: if u contains factors affecting y that are correlated with x we get <b>spurious correlation</b> (discussed further as omitted variable bias in Chapter 6).</li></ul>` },
      { id: 'ols', title: 'Deriving the OLS estimators', html: R`
<p><b>Method of moments.</b> With \(E(u)=0\) and \(E(u\mid x)=0\) (which implies \(E(xu)=0\)) we get two population moment conditions:</p>
\[ E(y-\beta_0-\beta_1x)=0,\qquad E\big[x(y-\beta_0-\beta_1x)\big]=0 \]
<p>Replacing expectations with sample averages:</p>
\[ \frac1n\sum_{i=1}^n(y_i-\hat\beta_0-\hat\beta_1x_i)=0,\qquad \frac1n\sum_{i=1}^n x_i(y_i-\hat\beta_0-\hat\beta_1x_i)=0 \]
<p>The first gives \(\bar y=\hat\beta_0+\hat\beta_1\bar x\), i.e. \(\hat\beta_0=\bar y-\hat\beta_1\bar x\). Substituting into the second and using \(\sum x_i(y_i-\bar y)=\sum(x_i-\bar x)(y_i-\bar y)\) and \(\sum x_i(x_i-\bar x)=\sum(x_i-\bar x)^2\):</p>
\[ \hat\beta_1=\frac{\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y)}{\sum_{i=1}^n(x_i-\bar x)^2}=\frac{\widehat{Cov}(x,y)}{\widehat{Var}(x)},\qquad \hat\beta_0=\bar y-\hat\beta_1\bar x \]
<p><b>Least squares.</b> The same estimates minimize the <b>sum of squared residuals</b>:</p>
\[ \min_{b_0,b_1}\;\sum_{i=1}^n(y_i-b_0-b_1x_i)^2 \]
<p>The first-order conditions (derivatives w.r.t. \(b_0\) and \(b_1\) set to zero) are exactly the two sample moment conditions above, hence the name <b>ordinary least squares</b>. Requirement: \(\sum(x_i-\bar x)^2&gt;0\) (x must vary).</p>
<div class="callout warn"><b>Slide notation issue.</b> Lecture 5, slide 17 writes the second condition as “\(E(u\mid x)=x(y-\beta_0-\beta_1x)=0\)”. The intended condition is \(E[x(y-\beta_0-\beta_1x)]=0\), i.e. \(E(xu)=0\), which follows from \(E(u\mid x)=0\) by the law of iterated expectations.</div>
<div data-viz="ols"></div>` },
      { id: 'resid', title: 'Fitted values, residuals and the error term', html: R`
<p>For any estimates define the <b>fitted value</b> \(\hat y_i=\hat\beta_0+\hat\beta_1x_i\) and the <b>residual</b> \(\hat u_i=y_i-\hat y_i\).</p>
<table class="tbl"><thead><tr><th></th><th>Error term \(u_i\)</th><th>Residual \(\hat u_i\)</th></tr></thead><tbody>
<tr><td>Definition</td><td>\(y_i-\beta_0-\beta_1x_i\) (true line)</td><td>\(y_i-\hat\beta_0-\hat\beta_1x_i\) (estimated line)</td></tr>
<tr><td>Observed?</td><td>No: depends on the unknown β’s</td><td>Yes: computed from the data</td></tr>
<tr><td>Nature</td><td>Population concept; unobserved factors</td><td>Sample concept; an estimate of \(u_i\)</td></tr>
<tr><td>Properties</td><td>Assumed \(E(u\mid x)=0\)</td><td>Algebraic facts: \(\sum\hat u_i=0\), \(\sum x_i\hat u_i=0\) always</td></tr></tbody></table>
<p>OLS returns the \(\hat\beta_0,\hat\beta_1\) that minimize \(SSR=\sum\hat u_i^2\) given the observed data.</p>` },
      { id: 'fit', title: 'Goodness of fit: SST, SSE, SSR and R²', html: R`
<p>Two separate questions after running a regression: ① is the model fitting the data? ② is the model capturing a causal parameter we care about? Goodness of fit only answers ①. Each observation is an explained part plus an unexplained part, \(y_i=\hat y_i+\hat u_i\):</p>
\[ SST=\sum_{i=1}^n(y_i-\bar y)^2,\qquad SSE=\sum_{i=1}^n(\hat y_i-\bar y)^2,\qquad SSR=\sum_{i=1}^n\hat u_i^2 \]
<p>with \(SST=SSE+SSR\). The <b>R-squared</b> is the fraction of the sample variation in y explained by the regression:</p>
\[ R^2=\frac{SSE}{SST}=1-\frac{SSR}{SST} \]
<p>It also equals the squared correlation between \(y_i\) and \(\hat y_i\):</p>
\[ R^2=\frac{\big(\sum(y_i-\bar y)(\hat y_i-\bar{\hat y})\big)^2}{\sum(y_i-\bar y)^2\sum(\hat y_i-\bar{\hat y})^2}=\rho^2 \]
<p><b>Notes on R²:</b> always between 0 (no relationship) and 1 (perfect line); it is a correlation measure, hence <b>not indicative of causality</b>; even low-R² models can have strong causal interpretations; R² says nothing about \(E(u\mid x)=0\).</p>
<div class="callout warn"><b>Naming convention.</b> In these slides SSE = <em>explained</em> sum of squares and SSR = <em>residual</em> sum of squares. The Assignment (Q6) instead says OLS minimizes “the sum of squared errors (SSE)”. In the lecture’s notation OLS minimizes <b>SSR</b>. Always define your notation in exam answers.</div>
<div data-viz="ssdecomp"></div>` },
      { id: 'unbiased', title: 'Unbiasedness of OLS: assumptions A1–A4', html: R`
<p>\(\hat\beta\) is random: its value depends on the sample drawn. <b>Unbiasedness</b> means the sampling distribution of \(\hat\beta\) is centred at \(\beta\): \(E(\hat\beta)=\beta\). This requires:</p>
<ol><li><b>A1 Linear in parameters:</b> \(y=\beta_0+\beta_1x+u\).</li>
<li><b>A2 Random sample</b> of size n: \(\{(x_i,y_i)\}\) i.i.d. from the population model, \(y_i=\beta_0+\beta_1x_i+u_i\).</li>
<li><b>A3 Zero conditional mean:</b> \(E(u\mid x)=0\), so x is (conditionally) exogenous.</li>
<li><b>A4 Sample variation in x:</b> x is not constant across observations.</li></ol>
<p><b>Proof sketch.</b> Since \(\sum(x_i-\bar x)(y_i-\bar y)=\sum(x_i-\bar x)y_i\) and \(y_i=\beta_0+\beta_1x_i+u_i\):</p>
\[ \hat\beta_1=\beta_1+\frac{\sum(x_i-\bar x)u_i}{SST_x} \]
<p>Conditional on the x’s, \(E(\hat\beta_1\mid x)=\beta_1+\frac{\sum(x_i-\bar x)E(u_i\mid x)}{SST_x}=\beta_1\) by A3 (A2 makes \(E(u_i\mid x_1..x_n)=E(u_i\mid x_i)\); A4 makes \(SST_x&gt;0\)).</p>
<p>Unbiasedness is a property of the <em>sampling distribution</em>; it says nothing about the estimate from one particular sample, which may be unluckily far from β.</p>
<div data-viz="betadist"></div>` },
      { id: 'variance', title: 'Variance of the OLS estimators; sd vs se', html: R`
<p>Besides the centre, we want the spread of \(\hat\beta\) around β (smaller is better). Add <b>A5 conditional homoskedasticity</b>: \(Var(u\mid x)=\sigma^2\) (σ² is the <b>error variance</b>, the spread of observations around the regression line). Then</p>
\[ Var(\hat\beta_1)=\frac{\sigma^2}{SST_x},\qquad sd(\hat\beta_1)=\frac{\sigma}{\sqrt{SST_x}},\qquad SST_x=\sum_{i=1}^n(x_i-\bar x)^2 \]
<p>\(sd(\hat\beta_1)\) <b>cannot be computed</b> because σ is unknown. Estimate the error variance with the residuals:</p>
\[ \hat\sigma^2=\frac{\sum\hat u_i^2}{n-2}=\frac{SSR}{n-2},\qquad E(\hat\sigma^2)=\sigma^2 \]
<p>The divisor \(n-2\) corrects the bias from estimating two coefficients. Plugging in gives the <b>standard error</b>:</p>
\[ se(\hat\beta_1)=\frac{\hat\sigma}{\sqrt{SST_x}} \]
<div class="callout key"><b>Standard deviation vs standard error (key concept #9).</b> \(sd(\hat\beta_1)\) is the true (unknown) standard deviation of the estimator’s sampling distribution. \(se(\hat\beta_1)\) is its estimate from the sample (σ replaced by σ̂). The se is what software reports and what we use in t tests and confidence intervals.</div>
<p><b>Derivation of the variance</b> (under A1–A5, conditional on x): from \(\hat\beta_1=\beta_1+\sum d_iu_i/SST_x\) with \(d_i=x_i-\bar x\), and independent \(u_i\) with variance σ²: \(Var(\hat\beta_1)=\sum d_i^2\sigma^2/SST_x^2=\sigma^2SST_x/SST_x^2=\sigma^2/SST_x\).</p>` },
      { id: 'gm', title: 'The Gauss–Markov theorem: OLS is BLUE', html: R`
<p>Under A1–A4 there may be many unbiased estimators. Could another have a smaller variance? The four assumptions plus homoskedasticity (A5) are the <b>Gauss–Markov assumptions</b>. Under them, OLS has the <b>smallest variance among all linear unbiased estimators</b>: OLS is <b>BLUE</b>, the Best Linear Unbiased Estimator. If these assumptions hold, use OLS: it is unbiased and efficient.</p>
<div class="flow"><span>A1 linear</span><span>A2 random sample</span><span>A3 E(u|x)=0</span><span>A4 variation in x</span><i>⇒</i><span>Unbiased</span><i>+ A5 homoskedasticity ⇒</i><span>BLUE</span></div>` }
    ],
    definitions: [
      ['Simple regression model', 'y = β₀ + β₁x + u with one regressor.'],
      ['Zero conditional mean', 'E(u | x) = 0: the average of unobservables does not depend on x. Key assumption for causal interpretation.'],
      ['OLS', 'Ordinary least squares: chooses β̂₀, β̂₁ to minimize the sum of squared residuals.'],
      ['Fitted value', 'ŷᵢ = β̂₀ + β̂₁xᵢ.'],
      ['Residual', 'ûᵢ = yᵢ − ŷᵢ, the observed estimate of the error; sums to zero.'],
      ['Error term', 'uᵢ = yᵢ − β₀ − β₁xᵢ, unobserved deviation from the population line.'],
      ['SST / SSE / SSR', 'Total, explained and residual sums of squares; SST = SSE + SSR.'],
      ['R-squared', 'SSE/SST = 1 − SSR/SST, share of the sample variation in y explained by x.'],
      ['Unbiased estimator', 'E(β̂) = β: the sampling distribution is centred on the true value.'],
      ['Homoskedasticity', 'Var(u | x) = σ², constant for all x.'],
      ['Standard error', 'Estimated standard deviation of an estimator, e.g. se(β̂₁) = σ̂/√SSTₓ.'],
      ['BLUE', 'Best (smallest variance) Linear Unbiased Estimator: OLS under the Gauss–Markov assumptions.'],
      ['Spurious correlation', 'A relationship between y and x that is really due to unobserved factors correlated with x.']
    ],
    formulas: [
      { name: 'OLS slope', tex: R`\hat\beta_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}`, explain: 'Sample covariance of x and y divided by sample variance of x (the 1/(n−1) factors cancel).' },
      { name: 'OLS intercept', tex: R`\hat\beta_0=\bar y-\hat\beta_1\bar x`, explain: 'The OLS line always passes through the point of means (x̄, ȳ).' },
      { name: 'OLS objective', tex: R`\min_{b_0,b_1}\sum_{i=1}^n(y_i-b_0-b_1x_i)^2`, explain: 'Minimize SSR. FOCs: Σûᵢ = 0 and Σxᵢûᵢ = 0.' },
      { name: 'Sum-of-squares decomposition', tex: R`SST=SSE+SSR`, explain: 'Total variation = explained + unexplained.' },
      { name: 'R-squared', tex: R`R^2=\frac{SSE}{SST}=1-\frac{SSR}{SST}=[Corr(y,\hat y)]^2`, explain: 'Between 0 and 1 (with an intercept). Not a test of causality.' },
      { name: 'Estimator decomposition', tex: R`\hat\beta_1=\beta_1+\frac{\sum(x_i-\bar x)u_i}{SST_x}`, explain: 'Starting point for proving unbiasedness and deriving the variance.' },
      { name: 'Variance and sd of the slope', tex: R`Var(\hat\beta_1)=\frac{\sigma^2}{SST_x},\quad sd(\hat\beta_1)=\frac{\sigma}{\sqrt{SST_x}}`, explain: 'Requires homoskedasticity. More noise ↑ variance; more variation in x ↓ variance.' },
      { name: 'Error variance estimator', tex: R`\hat\sigma^2=\frac{SSR}{n-2}`, explain: 'Unbiased for σ² (two parameters estimated). σ̂ is the “standard error of the regression” (Stata: Root MSE).' },
      { name: 'Standard error of the slope', tex: R`se(\hat\beta_1)=\frac{\hat\sigma}{\sqrt{SST_x}}`, explain: 'Estimated sd; used in t tests and confidence intervals.' }
    ],
    examples: [
      { title: 'OLS by hand: cookies and happiness (data from the Lecture 5 scatterplot)', src: 'own', problem: R`x (cookies) = 1,…,10; y (happiness) = 0.5, 2, 1, 2.5, 3, 1.5, 2, 2.5, 2, 3. (Points read from the slide figure; the slide shows the line but not the numbers.) Compute \(\hat\beta_0,\hat\beta_1,R^2\).`, solution: R`
<p>\(\bar x=5.5\), \(\bar y=20/10=2\).</p>
<p>\(x_i-\bar x\): −4.5, −3.5, −2.5, −1.5, −0.5, 0.5, 1.5, 2.5, 3.5, 4.5 → \(SST_x=82.5\).</p>
<p>\(y_i-\bar y\): −1.5, 0, −1, 0.5, 1, −0.5, 0, 0.5, 0, 1 → products: 6.75, 0, 2.5, −0.75, −0.5, −0.25, 0, 1.25, 0, 4.5 → \(\sum=13.5\).</p>
\[ \hat\beta_1=13.5/82.5=0.1636,\qquad \hat\beta_0=2-0.1636(5.5)=1.10 \]
<p>Fitted line \(\hat y=1.10+0.164x\) (matches the slide picture: about 1.26 at x = 1 and 2.74 at x = 10).</p>
<p>\(SST=\sum(y_i-\bar y)^2=2.25+0+1+0.25+1+0.25+0+0.25+0+1=6.0\); \(SSE=\hat\beta_1^2SST_x=0.1636^2(82.5)=2.209\); \(SSR=6.0-2.209=3.791\); \(R^2=2.209/6=0.368\).</p>
<p>\(\hat\sigma^2=3.791/8=0.474\), \(\hat\sigma=0.688\), \(se(\hat\beta_1)=0.688/\sqrt{82.5}=0.0758\).</p>` },
      { title: 'Test scores and class size (Lecture 5, slide 24 figure)', src: 'slides', problem: 'The slide plots test score (Y) against the student–teacher ratio (X) for seven districts with the population line β₀ + β₁X. What is uᵢ in the figure?', solution: R`<p>The vertical distance from the i-th point to the <em>population</em> regression line, \(u_i=Y_i-(\beta_0+\beta_1X_i)\), is the population error term. Points above the line have \(u_i&gt;0\), below have \(u_i&lt;0\). With estimated coefficients the analogous distance is the residual \(\hat u_i\).</p>` },
      { title: 'Lab: metro home values on income (Excel sheet 3)', src: 'own', problem: 'Using the 43 metro areas, regress average home value (y, $000) on average personal income (x, $000).', solution: R`<p>\(\bar x=45.273\), \(\bar y=280.553\), \(\sum(x-\bar x)(y-\bar y)=38202.2\), \(SST_x=3057.57\).</p><p>\(\hat\beta_1=38202.2/3057.57=12.494\); \(\hat\beta_0=280.553-12.494(45.273)=-285.10\).</p><p>Each extra $1,000 of average income is associated with $12,494 higher average home value. r = 0.783, R² = 0.614. Prediction at x = 40: −285.10 + 12.494(40) = 214.67 ($000). The intercept (negative home value at zero income) is an extrapolation with no meaningful interpretation. See the Lab course work.</p><div data-viz="metro"></div>` }
    ],
    practice: [
      { q: R`Given n = 5, \(\sum(x_i-\bar x)^2=10\), \(\sum(x_i-\bar x)(y_i-\bar y)=25\), \(\bar x=3\), \(\bar y=10\). Find the OLS line.`, a: R`\(\hat\beta_1=25/10=2.5\), \(\hat\beta_0=10-2.5(3)=2.5\). \(\hat y=2.5+2.5x\).` },
      { q: R`If SST = 200 and SSR = 150, what is R²? What fraction is unexplained?`, a: R`\(R^2=1-150/200=0.25\); 75% of the sample variation is unexplained.` },
      { q: R`With n = 52, SSR = 400 and \(SST_x=25\), compute \(\hat\sigma\) and \(se(\hat\beta_1)\).`, a: R`\(\hat\sigma^2=400/50=8\), \(\hat\sigma=2.828\); \(se=2.828/5=0.566\).` },
      { q: 'Explain why a regression with R² = 0.05 can still give a credible causal estimate.', a: 'R² measures how much of the variation in y is explained, not whether E(u|x) = 0 holds. If x is (as good as) randomly assigned, β̂₁ is unbiased for the causal effect even when many other factors (in u) explain most of the variation in y.' },
      { q: 'Name two algebraic properties that OLS residuals always satisfy (with an intercept).', a: R`\(\sum\hat u_i=0\) and \(\sum x_i\hat u_i=0\) (residuals have zero sample mean and zero sample covariance with x). Also, the line passes through \((\bar x,\bar y)\).` }
    ],
    mistakes: [
      'Calling û the error term: û is the residual (observed), u is the error (unobserved).',
      'Saying OLS “assumes” Σûᵢ = 0: it is an algebraic consequence of the first-order conditions.',
      'Interpreting a high R² as evidence of a causal effect, or a low R² as evidence against one.',
      'Using n instead of n − 2 for σ̂² in simple regression.',
      'Confusing sd(β̂) (unknown, uses σ) with se(β̂) (estimated, uses σ̂).',
      'Forgetting that homoskedasticity is NOT needed for unbiasedness, only for the variance formula and BLUE.'
    ],
    summary: R`<p>OLS chooses the line that minimizes the sum of squared residuals: \(\hat\beta_1=\sum(x_i-\bar x)(y_i-\bar y)/\sum(x_i-\bar x)^2\), \(\hat\beta_0=\bar y-\hat\beta_1\bar x\). \(R^2=SSE/SST\) measures fit, not causality. Under A1–A4 OLS is unbiased; adding homoskedasticity (A5) gives \(Var(\hat\beta_1)=\sigma^2/SST_x\) and makes OLS BLUE. The key assumption for causal inference is \(E(u\mid x)=0\).</p>`,
    memorize: [R`\(\hat\beta_1=\frac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2}\), \(\hat\beta_0=\bar y-\hat\beta_1\bar x\)`, R`\(R^2=SSE/SST=1-SSR/SST\)`, 'A1 linear, A2 random sample, A3 E(u|x)=0, A4 variation in x ⇒ unbiased', 'A5 Var(u|x)=σ² ⇒ BLUE (Gauss–Markov)', R`\(Var(\hat\beta_1)=\sigma^2/SST_x\); \(\hat\sigma^2=SSR/(n-2)\); \(se=\hat\sigma/\sqrt{SST_x}\)`, 'Error u (unobserved) vs residual û (observed)', 'sd (true, unknown) vs se (estimated)']
  });
})();
