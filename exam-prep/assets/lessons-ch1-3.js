/* Deep teaching layer, chapters 1–3: topics, worked examples, practice and formula guides.
   Numbers are my own illustrations unless marked as coming from the slides, the exercise or the lab file. */
(function () {
  const R = String.raw;
  const C = window.COURSE = window.COURSE || {};
  const L = C.lessons = C.lessons || {};
  const G = C.formulaGuide = C.formulaGuide || {};

  /* ================================================================ CHAPTER 1 */
  L.ch1 = {
    prereq: R`<p><b>No prior knowledge is needed.</b> You only need to know what an average is: add the numbers and divide by how many there are. Everything else is built up from zero here.</p>
<p>This chapter is mostly about <em>ideas</em>, not calculations. But those ideas (conditional averages, the error term, correlation vs causation) come back in every later chapter, so take your time with them.</p>`,
    topics: [
      {
        id: 'what', title: 'What econometrics is and why it exists', secs: ['what', 'role', 'debates', 'history'],
        intro: R`<h4>What is it?</h4>
<p><b>Econometrics</b> means “economic measurement”. It is the set of tools economists use to take <b>real data</b> and answer questions like <em>“how much?”</em> and <em>“does it really work?”</em>.</p>
<h4>Why does it exist? What problem does it solve?</h4>
<p>Economic theory makes predictions, but usually only about the <em>direction</em> of an effect. Theory says “more education should raise earnings”, or “a higher price should lower the quantity demanded”. A government deciding whether to pay for more schooling needs a <b>number</b>: how many extra dollars does one more year of schooling bring? Theory alone cannot give that number. Data alone cannot either, because data are messy and full of other influences. Econometrics joins the two.</p>
<h4>How does it work?</h4>
<p>The lecture describes the modern research strategy in four steps:</p>
<ol><li><b>Theory:</b> write down what you expect (e.g. earnings rise with schooling).</li><li><b>Data:</b> collect observations (e.g. a survey of workers’ earnings and years of schooling).</li><li><b>Econometric estimation and testing:</b> measure the relationship and check whether the theory survives contact with the data.</li><li><b>Application:</b> use the result, for example as a policy recommendation.</li></ol>
<div class="analogy"><b>Analogy.</b> Economic theory is like a weather forecaster’s model that says “clouds from the west bring rain”. Econometrics is the rain gauge and the statistics that check <em>how much</em> rain actually falls, and whether it is really the western clouds that cause it.</div>
<h4>How it connects to what comes next</h4>
<p>The next topic shows the <b>specific object</b> econometrics measures, the conditional expectation \(E[Y\mid X]\). The topic after that explains why measuring a <em>causal</em> effect is hard. Chapters 2–4 then give the statistics and probability tools, and Chapters 5–10 build the regression machinery.</p>`,
        terms: [
          ['Econometrics', 'Using statistics on economic data to measure and test relationships that economic theory suggests.'],
          ['Economic theory / model', 'A simplified story, often written as equations, about how economic variables are related.'],
          ['Empirical', 'Based on observation and data, not on pure reasoning.'],
          ['Statistical inference', 'Drawing conclusions about a whole population from a limited sample of data.'],
          ['Hypothesis', 'A specific claim that can be checked with data, e.g. “one more year of schooling raises earnings”.'],
          ['Policy evaluation', 'Measuring whether a policy (e.g. a training program) actually achieved its goal.'],
          ['Mathematical economics', 'Economic theory written in equations, without measuring anything in data.'],
          ['Applied statistics', 'General statistical methods used on any data, not designed around economic problems.']
        ],
        examples: [
          { lvl: 1, title: 'Sort the research steps',
            q: R`A researcher studies whether cheaper public transport increases employment. Put these activities into the four steps of the research strategy: (A) download city employment and fare data; (B) recommend lowering fares; (C) argue that cheaper travel lowers the cost of commuting to a job; (D) estimate how much employment changes when fares fall, and test whether the effect is zero.`,
            ask: 'Match each activity to one of the four steps: theory → data → empirical verification → application.',
            given: ['Four activities A–D.', 'The four steps from the lecture (slide 10).'],
            find: 'The correct order and the step that is econometrics.',
            method: 'Use the definition of each step.',
            why: 'Each step has a different job: think, collect, measure and test, then use.',
            spot: 'Questions that list research activities and ask about the “role of econometrics” always map to these four steps.',
            steps: [
              R`(C) is an argument about <em>why</em> something should happen ⇒ <b>theory</b>.`,
              R`(A) gathers observations ⇒ <b>data</b>.`,
              R`(D) measures the size of the relationship and tests it ⇒ <b>empirical verification</b>. This is exactly what econometrics does.`,
              R`(B) uses the result for a decision ⇒ <b>application / policy</b>.`
            ],
            answer: 'Order: C → A → D → B. Step D is the econometric step.',
            logic: R`<p>Theory gives a direction, data give raw material, econometrics turns the two into a measured, tested number, and only then do we act on it. In any similar question, look for the step that both <em>measures</em> and <em>tests</em>: that is the econometric one.</p>` },
          { lvl: 2, title: 'Design the research strategy for a policy question',
            q: R`A city wants to know: “Does raising the minimum wage reduce employment of young workers?” Describe each of the four research steps for this question.`,
            ask: 'Apply the four-step research strategy to a new question.',
            given: ['The question: effect of the minimum wage on youth employment.', 'The four steps.'],
            find: 'A concrete description of each step.',
            method: 'Go through the steps in order and fill each with specifics.',
            why: 'Examiners want to see that you can use the framework, not just recite it.',
            spot: R`Wording like “describe how an economist would study…” or “explain the role of econometrics in…”.`,
            steps: [
              R`<b>Theory:</b> standard supply-and-demand reasoning predicts that a price floor above the market wage reduces the quantity of labour demanded, so youth employment might fall.`,
              R`<b>Data:</b> employment of young workers and minimum wages across cities or over time (government statistics, surveys).`,
              R`<b>Empirical verification:</b> estimate how youth employment changes when the minimum wage rises, holding other factors (local economic growth, population) fixed, and test whether the effect differs from zero.`,
              R`<b>Application:</b> if the measured effect is small, the city may raise the wage; if it is large and negative, it may choose another policy.`
            ],
            answer: 'Theory: predicts lower youth employment. Data: wages and employment across places or over time. Econometrics: measure and test the effect holding other factors fixed. Policy: decide based on the size of the effect.',
            logic: R`<p>Notice the phrase “holding other factors fixed”. Cities that raise minimum wages may also be richer or growing faster. Separating the minimum-wage effect from those other factors is the central difficulty of econometrics (Topic 1.3).</p>` },
          { lvl: 3, title: 'Is econometrics just statistics or mathematics?',
            q: R`Student A says: “Econometrics is just mathematical economics.” Student B says: “Econometrics is just applied statistics.” Evaluate both claims, as you would in an exam answer.`,
            ask: 'Judge two claims using the definitions and debates in Lecture 1.',
            given: ['The definition of econometrics (applies statistics to measure relationships suggested by theory).', 'The lecture’s two debates.'],
            find: 'Whether each claim is right, with a reason.',
            method: 'Compare the definitions: what does each field do, and with what?',
            why: 'Both debates appear explicitly in the lecture, so the exam can ask them directly.',
            spot: 'Any question beginning “Is econometrics the same as…?” or “How does econometrics differ from…?”.',
            steps: [
              R`<b>Claim A.</b> Mathematical economics writes theory as equations <em>without</em> measuring or checking them against data. Econometrics measures and tests them. ⇒ Claim A is <b>wrong</b>: econometrics needs data and statistical inference.`,
              R`<b>Claim B.</b> Econometrics does use statistics, but its methods are driven by <em>economic</em> problems and <em>economic</em> data. Most economic data are observational, not experimental, and the key questions are causal. This calls for special tools, e.g. dealing with omitted variables. ⇒ Claim B is <b>incomplete / wrong</b>.`,
              R`<b>Conclusion:</b> econometrics = economic theory + data + statistical methods, adapted to economic questions.`
            ],
            answer: 'Both claims are wrong. Econometrics uses mathematics and statistics, but its purpose (measuring and testing economic relationships, especially causal ones, with observational data) gives it its own methods.',
            logic: R`<p>A strong exam answer (1) states the definition, (2) says what each other field does, and (3) points to the difference: data and causality. Use this three-part structure for any “compare X with Y” question.</p>` }
        ],
        mistakes: [
          ['Defining econometrics as “regression” or “fitting lines”.', 'Regression is the main tool, so students confuse the tool with the goal.', 'Say: econometrics <em>measures and tests</em> economic relationships with data, using statistical inference.'],
          ['Saying econometrics and mathematical economics are the same.', 'Both use equations and Greek letters.', 'Remember the key word <b>empirical</b>: only econometrics confronts the equations with data.'],
          ['Forgetting the last step (application/policy).', 'The four steps are memorised as a list and the last one gets dropped.', 'Think of the purpose: we measure things in order to <em>use</em> the answer.']
        ],
        confuse: [
          ['Econometrics', 'Mathematical economics', 'Econometrics measures and tests with data; mathematical economics only formulates theory in equations.'],
          ['Econometrics', 'Statistics', 'Statistics is general; econometrics adapts statistics to economic data (mostly observational) and economic questions (mostly causal).'],
          ['Theory says “direction”', 'Econometrics says “how much”', 'Theory predicts signs (+/−); econometrics estimates magnitudes and tests them.']
        ],
        tips: [
          R`Learn the lecture’s definition almost word for word: “applies mathematical statistics and statistical inference to the empirical measurement of relationships postulated by economic theory”.`,
          R`Typical question patterns: “Define econometrics”, “What is the role of econometrics in economic research?”, “Is econometrics the same as…?”. All are answered from this topic.`,
          R`The history facts (the word coined in 1926, the Econometric Society in 1930, <em>Econometrica</em> in 1933, Nobel prizes) are background. The 18 key concepts for the exam start with causal inference (key concept #1), so put most of your effort into Topics 1.2–1.3.`
        ],
        practice: [
          { lvl: 1, type: 'tf', q: 'Econometrics uses statistical methods to measure relationships suggested by economic theory.', answer: true, why: 'This is the lecture’s definition.', sol: 'True: it is almost exactly the definition given in Lecture 1.' },
          { lvl: 1, type: 'mcq', q: 'Which step of the research strategy is the main job of econometrics?', options: ['Developing a theory', 'Collecting data', 'Empirically verifying the model', 'Choosing the policy'], answer: 2, why: ['Developing theory is the job of economic theory.', 'Data collection comes before econometrics; econometrics uses the data.', 'Correct: measuring and testing the model with data is econometrics.', 'Policy uses the results of econometrics but is a separate step.'], sol: 'Econometrics is step 3: empirically verifying (measuring and testing) the economic model.' },
          { lvl: 1, type: 'tf', q: 'Mathematical economics checks theories against data.', answer: false, why: 'Mathematical economics expresses theory in equations without regard to empirical verification. Checking against data is econometrics.', sol: 'False: that is precisely the difference between the two fields.' },
          { lvl: 2, type: 'mcq', q: 'Which question is a typical econometric question?', options: ['Is a price floor drawn above or below equilibrium?', 'By how many dollars does one more year of schooling raise average monthly earnings?', 'What is the definition of a demand curve?', 'Which economist founded the Econometric Society?'], answer: 1, why: ['This is a theory/diagram question with no measurement.', 'Correct: it asks for a measured magnitude from data.', 'A definition, not a measurement.', 'A history fact, not an econometric question.'], sol: 'Econometric questions ask “how much?” and “is it really so?” using data.' },
          { lvl: 2, type: 'tf', q: 'Because econometrics uses statistics, it is simply applied statistics.', answer: false, why: 'The lecture argues that econometrics has its own ideas driven by economic problems and the nature of economic data (mostly observational).', sol: 'False: economic data and causal questions create the need for special methods.' },
          { lvl: 2, type: 'mcq', q: 'Which is NOT listed in the lecture as something econometrics lets us do?', options: ['Examine how well a theory explains historical data', 'Test the validity of economic theories', 'Evaluate policies such as a public training program', 'Prove a theory is true with certainty'], answer: 3, why: ['Listed on slide 11.', 'Listed on slide 11.', 'Listed on slide 11.', 'Correct: data can support or reject a theory statistically, but never prove it with certainty.'], sol: 'Statistical evidence is never absolute proof: tests can reject or fail to reject.' },
          { lvl: 3, type: 'mcq', q: 'A ministry finds that regions with more training centres have higher wages and concludes the centres raise wages. Which part of the research strategy did it skip?', options: ['Theory', 'Data collection', 'Careful empirical verification that holds other factors fixed', 'Application'], answer: 2, why: ['A theory exists: training raises skills.', 'They have data on regions.', 'Correct: richer regions may have both more centres and higher wages, so a simple comparison is not a tested causal effect.', 'They did apply it, too quickly.'], sol: 'They compared regions without holding other factors (like regional income) fixed. That is the empirical-verification step done badly.' },
          { lvl: 3, type: 'tf', q: 'Good econometrics = Model + Data + Method, so having a very large dataset alone guarantees a correct causal answer.', answer: false, why: 'A large dataset reduces random noise but does not remove systematic problems such as omitted factors. You still need a good model and method.', sol: 'False: all three ingredients are needed; more data cannot fix a wrong design.' },
          { lvl: 3, type: 'mcq', q: 'Which sentence best states why econometrics is needed even when a theory is well accepted?', options: ['Theories are always wrong', 'Theories usually predict only the direction of an effect, while decisions need its size and evidence that it holds in real data', 'Statistics cannot be used without econometrics', 'Data are always experimental'], answer: 1, why: ['Too strong: many theories are useful.', 'Correct: magnitude and empirical support are what theory cannot give.', 'Statistics is used in many fields without econometrics.', 'Economic data are mostly observational, not experimental.'], sol: 'Theory gives signs, econometrics gives tested magnitudes.' }
        ],
        take: [
          'Econometrics = economic theory + data + statistical inference, used to measure and test economic relationships.',
          'Research strategy: theory → data → empirical verification (econometrics) → application.',
          'It is neither mathematical economics (no data) nor generic statistics: economic data and causal questions need special methods.'
        ]
      },
      {
        id: 'cef', title: 'The conditional expectation function and the return to education', secs: ['cef'],
        formulas: ['Conditional expectation function', 'Linear model of earnings'],
        intro: R`<h4>What is it?</h4>
<p>Take many workers. Their earnings differ enormously, even among people with the same schooling. The <b>conditional expectation function (CEF)</b> cuts through this noise. For each level of schooling, it gives the <b>average earnings of everyone with that level</b>. We write it \(E[Y\mid X]\) and read it as “the expected value of Y given X”.</p>
<h4>Why do we need it?</h4>
<p>We cannot predict one person’s earnings exactly: luck, ability and family all matter. But we <em>can</em> describe how the <b>average</b> changes with schooling. That average relationship is what economic theory talks about (“more schooling ⇒ higher earnings on average”), and it is what regression estimates.</p>
<h4>How does it work?</h4>
<ol><li>Group people by their value of X (e.g. 12 years of school, 16 years…).</li><li>Compute the average Y in each group: that is \(E[Y\mid X=x]\).</li><li>Each person’s earnings = their group average + their personal deviation: \(Y_i=E[Y_i\mid X_i]+u_i\). The deviation \(u_i\) is the <b>error term</b>: everything else that affects their earnings.</li><li>If the group averages lie on a straight line, we can write \(E[\text{Earnings}\mid educ]=\beta_0+\beta_1 educ\). The slope \(\beta_1\) is the <b>return to education</b>: how much average earnings rise per extra year of school.</li></ol>
<div class="analogy"><b>Analogy.</b> Imagine shelves, one for each number of school years. Put each worker on their shelf and mark the shelf’s average earnings with a dot. The dots are the CEF; a line through the dots is the linear model; how far each worker sits above or below their shelf’s dot is their \(u\).</div>
<h4>Connections</h4>
<p>Chapter 3 defines conditional expectations formally. Chapter 5 shows how OLS estimates \(\beta_0\) and \(\beta_1\) from a sample. The next topic asks when \(\beta_1\) is a <em>causal</em> effect.</p>`,
        terms: [
          [R`\(Y\) (dependent variable)`, 'The outcome we want to explain, here earnings.'],
          [R`\(X\) (explanatory variable)`, 'The variable used to explain Y, here years of schooling.'],
          [R`\(E[Y\mid X=x]\)`, 'Conditional expectation: the average of Y among those whose X equals x.'],
          ['CEF', 'The whole function that gives E[Y | X = x] for every x.'],
          [R`Error term \(u\)`, 'The gap between an individual’s Y and the average for their X: all other influences.'],
          [R`\(\beta_0\) (intercept)`, 'Value of the line when X = 0.'],
          [R`\(\beta_1\) (slope)`, 'Change in average Y when X rises by one unit. In the earnings model: the return to education.'],
          ['Linear model', 'A model in which the CEF is a straight line in X.']
        ],
        examples: [
          { lvl: 1, title: 'Compute a CEF from a tiny dataset',
            q: R`Eight workers (earnings in thousand $/month). Schooling 12 years: 3, 4, 4, 5. Schooling 16 years: 5, 6, 7, 6. Find \(E[Y\mid X=12]\), \(E[Y\mid X=16]\) and the error \(u\) of the 16-year worker earning 7.`,
            ask: 'The group averages (CEF values) and one error term.',
            given: ['Two groups of four workers with their earnings.'],
            find: R`\(E[Y\mid 12]\), \(E[Y\mid 16]\), and \(u\) for one person.`,
            method: R`CEF value = average Y within the group; \(u_i = Y_i - E[Y\mid X_i]\).`,
            why: R`By definition the CEF is the conditional mean, and the CEF formula \(Y=E[Y\mid X]+u\) rearranges to give u.`,
            spot: 'Data grouped by X, plus a question about “average Y given X” or about a person’s “error/deviation”.',
            steps: [
              R`Group X = 12: sum = 3 + 4 + 4 + 5 = 16, four workers ⇒ \(E[Y\mid 12]=16/4=4\).`,
              R`Group X = 16: sum = 5 + 6 + 7 + 6 = 24 ⇒ \(E[Y\mid 16]=24/4=6\).`,
              R`The worker earning 7 is in group 16: \(u=7-6=+1\).`,
              R`Check: errors in group 16 are −1, 0, +1, 0, summing to 0. Errors always average to zero within each group, i.e. \(E(u\mid X)=0\).`
            ],
            answer: R`\(E[Y\mid 12]=4\), \(E[Y\mid 16]=6\) (thousand $), \(u=+1\) thousand $.`,
            logic: R`<p>The CEF separates what X <em>predicts on average</em> from <em>individual noise</em>. Because u is measured from the group’s own average, it averages to zero in every group. That property, \(E(u\mid X)=0\), is the assumption that makes regression work in Chapter 5.</p>` },
          { lvl: 2, title: 'From CEF values to the linear model',
            q: R`Average earnings are 3.0 at 10 years of school, 4.0 at 12 years and 5.0 at 14 years (thousand $/month). (a) Is the CEF linear? (b) Find \(\beta_0\) and \(\beta_1\). (c) Predict average earnings at 13 years.`,
            ask: 'Check linearity, find the line, use it to predict.',
            given: ['Three CEF points: (10, 3.0), (12, 4.0), (14, 5.0).'],
            find: R`Whether the points lie on a line, then \(\beta_0\), \(\beta_1\) and the prediction at 13.`,
            method: R`Slope = rise ÷ run between points; intercept from \(E[Y\mid X]=\beta_0+\beta_1X\).`,
            why: 'A linear CEF means equal changes in X give equal changes in average Y.',
            spot: R`“Find the return to education”, “interpret \(\beta_1\)”, “predict average Y”.`,
            steps: [
              R`Slope from 10 to 12: \((4.0-3.0)/(12-10)=0.5\). Slope from 12 to 14: \((5.0-4.0)/(14-12)=0.5\). Equal ⇒ the CEF is linear.`,
              R`\(\beta_1=0.5\).`,
              R`Intercept: \(4.0=\beta_0+0.5(12)\Rightarrow\beta_0=4.0-6.0=-2.0\).`,
              R`Prediction at 13: \(-2.0+0.5(13)=-2.0+6.5=4.5\).`
            ],
            answer: R`(a) Yes. (b) \(\beta_0=-2.0\), \(\beta_1=0.5\). (c) 4.5 thousand $ per month.`,
            logic: R`<p>\(\beta_1=0.5\) means each extra year of school goes with $500 more <em>average</em> monthly earnings. The intercept (−2 at zero schooling) is negative, which is impossible for earnings. That is fine: nobody in the data has zero schooling, so \(\beta_0\) is just where the line crosses the axis, not a meaningful prediction. Never interpret the intercept outside the range of the data.</p>` },
          { lvl: 3, title: 'Interpreting an estimated earnings equation (exam style)',
            q: R`A study reports \(\widehat{\text{Earnings}}=-1.2+0.45\,educ\), earnings in thousand $/month. (a) Interpret 0.45. (b) Predict the difference in average earnings between 12 and 16 years of schooling. (c) A person with 16 years earns 6.5. Treating the line as the true CEF, what is their \(u\)? (d) Can we conclude that schooling <em>causes</em> 0.45 more earnings per year?`,
            ask: 'Interpretation, a difference in predictions, an error term, and a causality judgement.',
            given: [R`Intercept −1.2, slope 0.45.`, 'Units: thousand $ per month, years of schooling.', 'One person: educ = 16, earnings = 6.5.'],
            find: 'Four short answers (a)–(d).',
            method: R`Slope interpretation; \(\Delta\hat y=\beta_1\Delta x\); \(u=Y-E[Y\mid X]\); causality requires \(E(u\mid educ)=0\).`,
            why: 'Each part tests one idea of this topic.',
            spot: 'Multi-part “interpret / predict / is it causal?” questions are the classic exam format for this material.',
            steps: [
              R`(a) One more year of education is associated with 0.45 thousand $ = <b>$450 more average monthly earnings</b>.`,
              R`(b) \(\Delta\widehat{\text{Earnings}}=0.45\times(16-12)=0.45\times4=1.8\) thousand $. The intercept cancels in a difference.`,
              R`(c) Predicted value at 16: \(-1.2+0.45(16)=-1.2+7.2=6.0\). So \(u=6.5-6.0=+0.5\) thousand $.`,
              R`(d) Only if the other factors in u (ability, family background, motivation) are unrelated to education. More able people may both study longer and earn more. Then 0.45 mixes the effect of school with the effect of ability, and it is <b>not</b> a clean causal effect.`
            ],
            answer: R`(a) +$450/month per year of school. (b) 1.8 thousand $. (c) \(u=+0.5\). (d) Not necessarily: causal only if \(E(u\mid educ)=0\).`,
            logic: R`<p>The pattern for any slope question: <b>“a one-unit increase in X is associated with a β₁-unit change in average Y”</b>, always with units. For differences, multiply the slope by the change in X. For causality, always ask: <em>what is in u, and is it related to X?</em> This question returns in Chapters 5 and 6 as the zero conditional mean assumption and omitted variable bias.</p>` }
        ],
        mistakes: [
          [R`Reading \(E[Y\mid X]\) as one person’s Y.`, 'The notation looks like a prediction for an individual.', 'It is an <b>average</b> over everyone with that X. Individuals differ by u.'],
          [R`Interpreting \(\beta_1\) without units or without “on average”.`, 'Students write “earnings go up by 0.45”.', 'Write “one more year of schooling is associated with $450 higher average monthly earnings”.'],
          [R`Interpreting a negative intercept as “people with no school earn negative money”.`, 'The intercept is read literally.', 'The intercept is often outside the data range. Only interpret it if X = 0 is realistic and observed.'],
          ['Calling β₁ causal automatically.', 'A regression coefficient looks like an “effect”.', 'Causal only if the other factors in u are unrelated to X (Topic 1.3, Chapter 5).']
        ],
        confuse: [
          [R`\(E[Y]\)`, R`\(E[Y\mid X=x]\)`, 'The first is the overall average; the second is the average within the group with X = x.'],
          [R`Error \(u\)`, R`Residual \(\hat u\)`, 'u is the deviation from the true population line (unobservable); the residual is the deviation from an estimated line (Chapter 5).'],
          ['Association', 'Causal effect', 'β₁ always measures association; it is causal only under extra assumptions.']
        ],
        tips: [
          R`Template sentence for any slope: “Holding … fixed, a one-unit increase in X is associated with a β₁-unit change in E(Y).” Add the units.`,
          R`Differences between two predictions only need the slope: \(\Delta\hat y=\hat\beta_1\Delta x\).`,
          R`If asked “what does u contain?”, list concrete factors: ability, experience, family background, location, luck.`,
          R`Typical patterns: “Write the CEF”, “interpret β₁”, “what is u?”, “is the estimate causal?”.`
        ],
        practice: [
          { lvl: 1, type: 'num', q: R`Workers with 14 years of school earn 4, 5 and 6 thousand $. What is \(E[Y\mid X=14]\)?`, answer: 5, unit: 'thousand $', hint: 'Average the three values.', sol: R`\((4+5+6)/3=15/3=5\).` },
          { lvl: 1, type: 'num', q: R`In the group above, what is \(u\) for the worker earning 4?`, answer: -1, hint: R`\(u=Y-E[Y\mid X]\).`, wrong: [[1, 'Sign error: u = Y − group average = 4 − 5, which is negative.']], sol: R`\(u=4-5=-1\).` },
          { lvl: 1, type: 'tf', q: R`In \(Y_i=E[Y_i\mid X_i]+u_i\), the error \(u_i\) contains all factors other than \(X_i\) that affect \(Y_i\).`, answer: true, why: 'u is everything that makes an individual differ from the group average.', sol: 'True. u collects ability, family background, luck, etc.' },
          { lvl: 2, type: 'num', q: R`Average earnings are 2.6 at 9 years and 3.8 at 12 years of school, and the CEF is linear. What is \(\beta_1\)?`, answer: 0.4, hint: 'Slope = change in average Y ÷ change in X.', wrong: [[1.2, 'That is the change in Y; divide by the change in X (3 years).']], sol: R`\((3.8-2.6)/(12-9)=1.2/3=0.4\).` },
          { lvl: 2, type: 'num', q: R`Same CEF. What is \(\beta_0\)?`, answer: -1, hint: R`Use \(2.6=\beta_0+\beta_1(9)\).`, sol: R`\(\beta_0=2.6-0.4(9)=2.6-3.6=-1.0\).` },
          { lvl: 2, type: 'mcq', q: R`\(\widehat{\text{Earnings}}=1.0+0.6\,educ\) (thousand $/month). Which interpretation is correct?`, options: ['Every person earns exactly $600 more per year of school', 'One more year of school is associated with $600 higher average monthly earnings', 'One more year of school causes $600 more earnings for everyone', 'People with no schooling earn $1,600'], answer: 1, why: ['Individuals differ: u is not zero.', 'Correct: slope × units, “on average”, “associated with”.', 'Causality needs extra assumptions; and effects differ across people.', 'With educ = 0 the prediction is 1.0 thousand = $1,000, not $1,600.'], sol: 'The slope gives the change in the average, in the units of Y per unit of X.' },
          { lvl: 3, type: 'num', q: R`\(\widehat{\text{Earnings}}=-1.2+0.45\,educ\). Predicted difference in average monthly earnings (thousand $) between 10 and 15 years of school?`, answer: 2.25, hint: R`Only the slope matters: \(\hat\beta_1\Delta x\).`, wrong: [[5.55, 'That is the prediction at 15 years. The question asks for a difference.']], sol: R`\(0.45\times(15-10)=0.45\times5=2.25\) thousand $.` },
          { lvl: 3, type: 'num', q: R`Same equation. A worker with 12 years earns 3.9. Treating the line as the CEF, what is their \(u\)?`, answer: -0.3, hint: R`Prediction at 12: \(-1.2+0.45(12)\).`, wrong: [[0.3, 'Sign: u = actual − predicted = 3.9 − 4.2.']], sol: R`Prediction \(=-1.2+5.4=4.2\). \(u=3.9-4.2=-0.3\).` },
          { lvl: 3, type: 'mcq', q: 'Why might 0.45 overstate the causal return to education?', options: ['Because the intercept is negative', 'Because higher-ability people tend to get more schooling and also earn more, and ability is in u', 'Because earnings are measured in thousands', 'Because the CEF is linear'], answer: 1, why: ['The intercept has nothing to do with bias in the slope.', 'Correct: ability is related to both education and earnings, so it inflates the slope (positive bias, Chapter 6).', 'Units change the number, not its causal meaning.', 'Linearity is a functional-form choice, not a source of this bias.'], sol: 'If u contains ability and ability is positively related to education, the slope picks up part of the ability effect.' }
        ],
        take: [
          R`\(E[Y\mid X=x]\) is the average of Y among those with X = x; the CEF collects these averages.`,
          R`\(Y_i=E[Y_i\mid X_i]+u_i\): outcome = conditional average + individual deviation. By construction \(E(u\mid X)=0\).`,
          R`In \(\text{Earnings}=\beta_0+\beta_1educ+u\), β₁ is the return to education: the change in average earnings per year of school.`,
          'Interpretation needs units and “on average”; causality needs u to be unrelated to education.'
        ]
      },
      {
        id: 'causal', title: 'Causal inference with observational data', secs: ['challenge'],
        intro: R`<h4>What is the problem?</h4>
<p>Economists want <b>causal effects</b>: “if we change X, keeping everything else the same, how does Y change?” This idea of “everything else the same” has a Latin name used throughout the course: <b>ceteris paribus</b>.</p>
<p>The data we have usually just record what people chose to do. These are <b>observational (non-experimental) data</b>. In such data, X and Y can move together for reasons other than X causing Y.</p>
<h4>Why is that a problem?</h4>
<p>Suppose people with more schooling earn more. Is that because schooling raises productivity? Or because people who are more able or more motivated both stay in school longer <em>and</em> earn more? With observational data both stories produce the same correlation. A third factor that drives both X and Y is called a <b>confounder</b> (in econometric language: an omitted variable in u that is correlated with X).</p>
<h4>How do we deal with it?</h4>
<ul><li>The ideal is a <b>randomised experiment</b>: a coin decides who gets the “treatment”. The coin cannot be related to ability, so the groups are alike in everything else.</li><li>Economics rarely allows experiments, so econometrics uses <b>models, data and methods</b> (“Model + Data + Method”) to get as close as possible: control for other factors (multiple regression, Chapter 6) and state assumptions clearly (e.g. \(E(u\mid x)=0\), Chapter 5).</li></ul>
<div class="analogy"><b>Analogy.</b> Cities with more firefighters have more fire damage. Firefighters do not cause damage: big fires cause both more firefighters to be sent and more damage. The size of the fire is the hidden third factor.</div>
<h4>Connections</h4>
<p>Correlation is defined in Chapter 3. The formal condition for a causal regression slope is the zero conditional mean assumption (Chapter 5). What goes wrong when it fails is omitted variable bias (Chapter 6).</p>`,
        terms: [
          ['Causal effect', 'The change in Y produced by changing X while everything else stays the same.'],
          ['Ceteris paribus', 'Latin for “other things equal”: holding all other relevant factors fixed.'],
          ['Correlation', 'A measure of how strongly two variables move together in a straight-line way. It says nothing about why.'],
          ['Observational data', 'Data recorded from what people actually did (surveys, records), without anyone assigning X.'],
          ['Experimental data', 'Data where the researcher assigns X, ideally at random.'],
          ['Confounder / omitted factor', 'A third variable that affects Y and is related to X, creating a misleading association.'],
          ['Spurious correlation', 'A correlation mistaken for a causal link, usually caused by a confounder or by chance.'],
          ['Random assignment', 'Deciding who receives a treatment by chance, which makes the groups comparable in everything else.']
        ],
        examples: [
          { lvl: 1, title: 'Experimental or observational?',
            q: R`Classify each dataset. (a) A firm randomly gives half its workers a training course and compares wages a year later. (b) A survey records workers’ wages and whether they chose to attend training. (c) Tax records of income and years of schooling.`,
            ask: 'Whether X was assigned by the researcher at random (experiment) or chosen by people (observational).',
            given: ['Three data descriptions.'],
            find: 'A label for each.',
            method: 'Ask: who decided the value of X?',
            why: 'Only random assignment guarantees that the groups are comparable in everything else.',
            spot: 'Wording such as “randomly assigned”, “chose to”, “survey”, “records”.',
            steps: [
              R`(a) The firm assigned training by chance ⇒ <b>experimental</b>.`,
              R`(b) Workers chose to attend ⇒ <b>observational</b>. Motivated workers may self-select.`,
              R`(c) People chose their schooling; the data just record it ⇒ <b>observational</b>.`
            ],
            answer: '(a) experimental; (b) observational; (c) observational.',
            logic: R`<p>Most economic data look like (b) and (c). That is why the course spends so much time on assumptions about u: without random assignment we must <em>argue</em> that other factors are held fixed.</p>` },
          { lvl: 2, title: 'Find the confounder',
            q: R`Across summer days, ice-cream sales and the number of drownings are strongly positively correlated (ρ = 0.8). A newspaper suggests banning ice cream to save lives. Explain what is wrong.`,
            ask: 'Whether the correlation reflects causation, and why not.',
            given: ['High positive correlation between two variables.', 'A causal claim based on it.'],
            find: 'The hidden factor and the correct interpretation.',
            method: 'Look for a third variable that drives both.',
            why: 'A confounder can create correlation between two variables that do not affect each other.',
            spot: 'Any question that jumps from “X and Y are correlated” to “X causes Y”.',
            steps: [
              R`Ask what makes ice-cream sales high: <b>hot weather</b>.`,
              R`Ask what makes drownings high: more people swimming, which also happens in <b>hot weather</b>.`,
              R`Temperature raises both ⇒ they move together even though ice cream has no effect on drowning.`,
              R`Holding temperature fixed (compare days with the same temperature), the association would largely disappear.`
            ],
            answer: 'The correlation is spurious: temperature is a confounder. Banning ice cream would not reduce drownings.',
            logic: R`<p>Always ask: <em>is there a factor that affects Y and is related to X?</em> If yes, the raw correlation mixes the effect of X with the effect of that factor. In regression language, temperature is in u and is correlated with X, so \(E(u\mid x)\neq0\).</p>` },
          { lvl: 3, title: 'Evaluating a training program (exam style)',
            q: R`Workers who attended a voluntary job-training program earn on average $3,000 per year more than workers who did not. (a) Give two reasons why $3,000 may not be the causal effect of the program. (b) In which direction would each reason bias the estimate? (c) Describe a study design that would identify the causal effect.`,
            ask: 'Threats to causality, the direction of bias, and a better design.',
            given: ['A raw difference of $3,000.', 'Participation was voluntary.'],
            find: 'Reasons, bias directions, a design.',
            method: 'Think about how participants differ from non-participants, then about how random assignment removes those differences.',
            why: 'Voluntary participation means people select themselves, so the groups are not comparable.',
            spot: R`“Voluntary”, “chose”, “participants vs non-participants” ⇒ self-selection.`,
            steps: [
              R`Reason 1: <b>motivation/ability</b>. Motivated people are more likely to join <em>and</em> would earn more anyway ⇒ the $3,000 <b>overstates</b> the effect (upward bias).`,
              R`Reason 2: <b>prior disadvantage</b>. If the program targets people with weak job histories, participants would have earned <em>less</em> anyway ⇒ the $3,000 <b>understates</b> the effect (downward bias).`,
              R`Design: <b>randomly assign</b> applicants to training or no training. Chance cannot be related to motivation or job history, so the groups are comparable and the difference in average earnings estimates the causal effect.`,
              R`If randomisation is impossible: collect data on the confounders (education, past earnings, age) and control for them in a multiple regression (Chapter 6).`
            ],
            answer: 'The $3,000 mixes the program effect with differences between the people who choose to join (motivation ↑ bias, disadvantage ↓ bias). A randomised experiment, or at least controlling for confounders, is needed.',
            logic: R`<p>The structure “name the omitted factor → say how it relates to X and to Y → conclude the bias direction” is exactly the omitted variable bias logic of Chapter 6. Learn it here in words; later you will do it with signs and formulas.</p>` }
        ],
        mistakes: [
          ['Treating a strong correlation as proof of causation.', 'Large ρ looks convincing.', 'Correlation measures co-movement only. Always look for a confounder.'],
          ['Thinking more data fixes confounding.', 'Bigger samples reduce random error.', 'A confounder creates a systematic bias that does not shrink with n.'],
          ['Ignoring self-selection.', 'Program participants look like a natural “treatment group”.', 'If people choose X themselves, ask how choosers differ from non-choosers.']
        ],
        confuse: [
          ['Correlation', 'Causality', 'Correlation: do X and Y move together? Causality: does changing X (holding others fixed) change Y?'],
          ['Observational data', 'Experimental data', 'Observational: X chosen by people or circumstances. Experimental: X assigned by the researcher, ideally at random.'],
          ['Confounder', 'Random noise', 'A confounder is systematically related to X and biases results; noise is unrelated to X and only adds imprecision.']
        ],
        tips: [
          R`Key concept #1 of the exam list is “correlation vs causality”. Prepare a 3-sentence answer: definition of each, why they differ (confounders/omitted factors), and how econometrics tries to get causality (ceteris paribus, assumptions such as \(E(u\mid x)=0\), controls, experiments).`,
          R`Always give a <b>concrete</b> confounder in examples: ability for schooling, weather for ice cream, motivation for training.`,
          R`For “which direction is the bias?” say how the confounder relates to Y (+/−) and to X (+/−). Same signs ⇒ overstated effect; opposite signs ⇒ understated (Chapter 6 makes this formal).`
        ],
        practice: [
          { lvl: 1, type: 'tf', q: 'A correlation coefficient close to 1 proves that X causes Y.', answer: false, why: 'Correlation says nothing about causality: a third factor may drive both.', sol: 'False. This is key concept #1.' },
          { lvl: 1, type: 'mcq', q: 'Which dataset is experimental?', options: ['A survey of household spending', 'Tax records of income', 'A trial where a coin decides which schools get extra teachers', 'Company accounts'], answer: 2, why: ['Observational: households choose their spending.', 'Observational records.', 'Correct: the treatment is assigned at random.', 'Observational records.'], sol: 'Random assignment by the researcher is what makes data experimental.' },
          { lvl: 1, type: 'mcq', q: '“Ceteris paribus” means…', options: ['On average', 'Other things being equal', 'Statistically significant', 'In the long run'], answer: 1, why: ['That is “in expectation”.', 'Correct.', 'Unrelated term (Chapter 9).', 'Unrelated.'], sol: 'Ceteris paribus = holding all other relevant factors fixed.' },
          { lvl: 2, type: 'mcq', q: 'Cities with more police officers have more crime. The most likely explanation is…', options: ['Police cause crime', 'High-crime cities hire more police (reverse causality / common causes)', 'The correlation must be negative', 'The data are experimental'], answer: 1, why: ['Unlikely: the correlation can arise without this.', 'Correct: crime levels influence police numbers, and city size affects both.', 'The statement says positive.', 'Police numbers are not randomly assigned.'], sol: 'Causation can run from Y to X, or a third factor (city size) can drive both.' },
          { lvl: 2, type: 'tf', q: 'If a confounder exists, collecting a sample ten times bigger removes the bias.', answer: false, why: 'Bias from a confounder is systematic; a bigger sample estimates the biased quantity more precisely but does not remove the bias.', sol: 'False: you need a better design or controls, not just more data.' },
          { lvl: 2, type: 'mcq', q: 'Students who use a study app score higher. Which is a plausible confounder?', options: ['The colour of the app', 'Students’ motivation', 'The exam date', 'The number of questions on the exam'], answer: 1, why: ['Not related to scores.', 'Correct: motivated students are more likely to use the app and to score higher.', 'Same for everyone, so it cannot explain differences.', 'Same for everyone.'], sol: 'A confounder must affect the outcome and be related to who uses the app.' },
          { lvl: 3, type: 'mcq', q: 'Motivated workers are more likely to join training and earn more anyway. The raw earnings gap between participants and non-participants…', options: ['equals the causal effect', 'overstates the causal effect', 'understates the causal effect', 'is always zero'], answer: 1, why: ['Only true if participants and non-participants are otherwise alike.', 'Correct: motivation adds to the gap (positive relation with both X and Y).', 'That would require the confounder to work against the gap.', 'No reason for this.'], sol: 'Motivation is positively related to both participation and earnings ⇒ upward bias.' },
          { lvl: 3, type: 'mcq', q: 'A program is given only to workers with poor job histories, who would earn less anyway. The raw gap between participants and non-participants…', options: ['overstates the effect', 'understates the effect', 'is unaffected', 'cannot be computed'], answer: 1, why: ['Selection here works against participants.', 'Correct: participants start from a lower level, so the gap is pulled down.', 'Selection affects the gap.', 'It can be computed; it is just biased.'], sol: 'Participants have a disadvantage that lowers their earnings ⇒ the raw comparison understates the program effect.' },
          { lvl: 3, type: 'tf', q: 'Randomly assigning the training program makes participation unrelated to motivation, so the difference in average earnings estimates the causal effect.', answer: true, why: 'Random assignment breaks any link between X and the other factors in u.', sol: 'True: this is why randomised experiments are the benchmark for causal inference.' }
        ],
        take: [
          'Causal effect = change in Y from changing X with everything else held fixed (ceteris paribus).',
          'Economic data are mostly observational, so correlations can be driven by confounders (omitted factors in u).',
          'Correlation ≠ causation. Random assignment solves the problem; otherwise we rely on controls and assumptions such as E(u | x) = 0.',
          'Bias direction: confounder related to X and Y with the same sign ⇒ overstated; opposite signs ⇒ understated.'
        ]
      }
    ]
  };

  /* ================================================================ CHAPTER 2 */
  L.ch2 = {
    prereq: R`<p>You need: adding, multiplying, squaring numbers and taking square roots, plus the idea of an average (Chapter 1).</p>
<p><b>Notation used in this chapter.</b> \(\sum_{i=1}^{n}x_i\) (“sigma”) means “add up \(x_1+x_2+\dots+x_n\)”. For example, if the data are 2, 5, 8 then \(\sum x_i=15\) and \(\sum x_i^2=4+25+64=93\).</p>`,
    topics: [
      {
        id: 'popsample', title: 'Statistics, populations and samples', secs: ['what', 'pop'],
        intro: R`<h4>What is it?</h4>
<p><b>Statistics</b> is the toolbox for turning raw data into useful information: averages, spreads, graphs, and conclusions about groups we cannot fully observe.</p>
<h4>Why do we need two words, “population” and “sample”?</h4>
<p>We almost never see <em>everybody</em> we care about. A government wants the average income of all 50 million households (the <b>population</b>) but can only survey 10,000 of them (the <b>sample</b>). Numbers describing the population, such as the true average income \(\mu\), are <b>parameters</b>: fixed but unknown. Numbers computed from the sample, such as the sample average \(\bar x\), are <b>statistics</b>: we know them, but they change from sample to sample.</p>
<h4>How does it work?</h4>
<ol><li><b>Descriptive statistics:</b> summarise the data you have (tables, graphs, averages).</li><li><b>Inferential statistics:</b> use the sample statistic to learn about the population parameter, e.g. use \(\bar x\) to estimate \(\mu\) and say how uncertain the estimate is.</li></ol>
<div class="analogy"><b>Analogy.</b> Tasting soup. The whole pot is the population; one spoonful is the sample. If the soup is well stirred (a random sample), the spoonful’s saltiness (statistic) tells you about the pot’s saltiness (parameter).</div>
<h4>Connections</h4>
<p>In regression (Chapters 5–10) the parameters are the population coefficients \(\beta_0,\beta_1,\dots\), and the statistics are the estimates \(\hat\beta_0,\hat\beta_1,\dots\). The hat \(\hat{\ }\) always marks something computed from a sample.</p>`,
        terms: [
          ['Population', 'Every item we are interested in. Size N (often huge or infinite).'],
          ['Sample', 'The part of the population we actually observe. Size n.'],
          ['Parameter', R`A fixed number describing the population, usually unknown: \(\mu\), \(\sigma^2\), \(\beta_1\).`],
          ['Statistic', R`A number computed from a sample: \(\bar x\), \(s^2\), \(\hat\beta_1\). It varies from sample to sample.`],
          ['Descriptive statistics', 'Summarising and presenting the data you have.'],
          ['Inferential statistics', 'Generalising from the sample to the population (estimating, testing, deciding).'],
          ['Histogram', 'Bar chart of how many observations fall into each interval of values.'],
          ['Skewness (right tail)', 'When a few very large values stretch the distribution to the right; the mean then exceeds the median.']
        ],
        examples: [
          { lvl: 1, title: 'Name the four objects',
            q: R`A university wants the average monthly spending of its 20,000 students. It surveys 400 randomly chosen students and finds an average of 1,250 yuan. Identify the population, the sample, the parameter and the statistic.`,
            ask: 'Label each element of the study.',
            given: ['20,000 students in total.', '400 surveyed.', 'Survey average 1,250.'],
            find: 'Population, sample, parameter, statistic.',
            method: 'Use the definitions: all vs observed; describes population vs computed from sample.',
            why: 'These four words are the vocabulary of every later inference question.',
            spot: 'Any study description followed by “identify the population/sample/parameter/statistic”.',
            steps: [
              R`Population: all <b>20,000 students</b>.`,
              R`Sample: the <b>400 surveyed students</b>.`,
              R`Parameter: the <b>true average spending of all 20,000</b>, \(\mu\). Unknown.`,
              R`Statistic: the <b>sample average 1,250 yuan</b>, \(\bar x\). Known, but a different 400 students would give a different value.`
            ],
            answer: R`Population = 20,000 students; sample = 400 students; parameter = \(\mu\) (unknown); statistic = \(\bar x=1{,}250\).`,
            logic: R`<p>The statistic is our best guess of the parameter, not the parameter itself. Inference is about how far apart they might be, which Chapter 4 makes precise.</p>` },
          { lvl: 2, title: 'Describing the bus waiting-time data (lab file)',
            q: R`In Lab Assignment 1, Sheet1, 50 bus waiting times have mean 10 minutes and median 8 minutes. (a) Is the distribution symmetric, right-skewed or left-skewed? (b) Which is a better “typical” wait, and why? (c) Is this descriptive or inferential statistics?`,
            ask: 'Read the shape from mean vs median, choose a summary, classify the analysis.',
            given: ['Mean 10, median 8 (from the lab file).', 'n = 50.'],
            find: 'Shape, best summary, type of statistics.',
            method: 'Compare mean and median: mean > median ⇔ long right tail.',
            why: 'The mean is pulled towards extreme values; the median is not.',
            spot: '“Mean is larger than the median” or a histogram with a long tail to one side.',
            steps: [
              R`Mean (10) &gt; median (8) ⇒ a few very long waits pull the mean up ⇒ <b>right-skewed</b>.`,
              R`Half of the waits are 8 minutes or less. The <b>median</b> better describes the typical passenger; the mean is useful for totals (e.g. total time lost).`,
              R`We are only summarising these 50 waits ⇒ <b>descriptive</b>. If we used them to claim something about all buses on the route, it would become inferential.`
            ],
            answer: '(a) Right-skewed. (b) The median (8 min) for a typical wait. (c) Descriptive.',
            logic: R`<p>Whenever the mean and median differ, the larger one points towards the long tail. The histogram below the section shows this tail. Use the same reasoning for incomes, house prices or waiting times, which are almost always right-skewed.</p>` },
          { lvl: 3, title: 'Parameter or statistic in a regression study (exam style)',
            q: R`A researcher uses 526 workers to estimate \(\widehat{wage}=-0.90+0.54\,educ\). (a) Which numbers are statistics, and what parameters do they estimate? (b) If another researcher drew a different random sample of 526 workers, which numbers would change? (c) Why do we need inferential statistics here?`,
            ask: 'Apply parameter/statistic to regression.',
            given: ['An estimated line from a sample of n = 526.'],
            find: 'Labels, which values are random, and the role of inference.',
            method: 'Hat = computed from a sample = statistic. Greek without hat = population parameter.',
            why: 'Regression output is just a set of statistics.',
            spot: R`Questions contrasting \(\beta_1\) with \(\hat\beta_1\), or asking what is “random”.`,
            steps: [
              R`−0.90 and 0.54 are <b>statistics</b>: \(\hat\beta_0\) and \(\hat\beta_1\), computed from the 526 workers.`,
              R`They estimate the population <b>parameters</b> \(\beta_0\) and \(\beta_1\) of \(wage=\beta_0+\beta_1educ+u\) for all workers.`,
              R`A new sample gives different workers ⇒ <b>different \(\hat\beta_0,\hat\beta_1\)</b>. The parameters \(\beta_0,\beta_1\) do not change.`,
              R`Since \(\hat\beta_1\) varies across samples, we need inference (standard errors, tests, confidence intervals in Chapter 9) to say what \(\beta_1\) could be.`
            ],
            answer: R`Statistics: \(\hat\beta_0=-0.90\), \(\hat\beta_1=0.54\); parameters: \(\beta_0,\beta_1\). The statistics change with the sample; inference tells us how much we can trust them.`,
            logic: R`<p>Every estimate has a sampling distribution because samples are random. That single idea connects this topic to standard errors (Topic 2.3), the CLT (Chapter 4) and hypothesis testing (Chapter 9).</p>` }
        ],
        mistakes: [
          [R`Calling \(\bar x\) a parameter.`, 'Both are “the mean”.', 'Population ↔ parameter (μ); sample ↔ statistic (x̄).'],
          ['Thinking a statistic equals the parameter.', 'The sample is “representative”.', 'A statistic is an estimate with sampling error; another sample gives another value.'],
          ['Calling any data summary “inferential”.', 'Both use numbers.', 'Inferential = making claims about the population beyond the data at hand.']
        ],
        confuse: [
          ['Parameter (μ, σ², β)', 'Statistic (x̄, s², β̂)', 'Fixed and unknown vs computed from data and random.'],
          ['N', 'n', 'Population size vs sample size.'],
          ['Descriptive', 'Inferential', 'Summarise what you have vs generalise to what you do not observe.']
        ],
        tips: [
          'Exam pattern: a short story about a survey followed by “identify population, sample, parameter, statistic”. Answer with concrete nouns from the story.',
          'Hat = estimate. If you see a hat, it is a statistic.',
          'Mean vs median: the mean moves towards the long tail. Income-type data are right-skewed.'
        ],
        practice: [
          { lvl: 1, type: 'mcq', q: R`Which symbol denotes a statistic?`, options: [R`\(\mu\)`, R`\(\sigma^2\)`, R`\(\bar x\)`, R`\(\beta_1\)`], answer: 2, why: ['μ is the population mean (parameter).', 'σ² is the population variance (parameter).', 'Correct: x̄ is computed from the sample.', 'β₁ is the population slope (parameter).'], sol: 'Statistics are computed from samples: x̄, s², β̂.' },
          { lvl: 1, type: 'tf', q: 'A parameter changes every time we draw a new sample.', answer: false, why: 'Parameters are fixed features of the population. Statistics change with the sample.', sol: 'False.' },
          { lvl: 1, type: 'mcq', q: 'Drawing a histogram of the data you collected is…', options: ['Descriptive statistics', 'Inferential statistics', 'Econometric testing', 'Neither'], answer: 0, why: ['Correct: it summarises the data at hand.', 'No claim about a wider population is made.', 'No test is done.', 'It is descriptive.'], sol: 'Graphs and averages of the data at hand are descriptive.' },
          { lvl: 2, type: 'mcq', q: 'House prices in a city have mean 3.2 million and median 2.4 million. The distribution is…', options: ['Symmetric', 'Right-skewed', 'Left-skewed', 'Uniform'], answer: 1, why: ['Symmetric would give mean ≈ median.', 'Correct: the mean is pulled up by a few very expensive houses.', 'Left skew gives mean < median.', 'Nothing suggests equal frequencies.'], sol: 'Mean > median ⇒ long right tail.' },
          { lvl: 2, type: 'tf', q: 'Using a sample of 1,000 voters to predict the share of all voters supporting a party is inferential statistics.', answer: true, why: 'It generalises from the sample to the population.', sol: 'True.' },
          { lvl: 2, type: 'mcq', q: 'A random sample of 200 firms has average profit 5.1 million. The “5.1 million” is…', options: ['the population mean', 'a parameter', 'a statistic that estimates the population mean', 'the population size'], answer: 2, why: ['We have not seen all firms.', 'Parameters describe the population.', 'Correct.', '200 is the sample size; 5.1 million is a mean.'], sol: 'It is x̄, an estimate of μ.' },
          { lvl: 3, type: 'mcq', q: R`In \(\widehat{wage}=-0.90+0.54\,educ\), which statement is correct?`, options: [R`0.54 is \(\beta_1\), the true return for all workers`, R`0.54 is \(\hat\beta_1\); a different sample would give a different value`, 'The intercept is a parameter, the slope a statistic', 'Both numbers are fixed population values'], answer: 1, why: ['It is the estimate, not the true value.', 'Correct.', 'Both are estimates from the same sample.', 'They come from a sample, so they are random.'], sol: R`Estimated coefficients are statistics; they estimate \(\beta_0,\beta_1\).` },
          { lvl: 3, type: 'tf', q: 'If a sample is very large, the sample mean is guaranteed to equal the population mean.', answer: false, why: 'A larger random sample makes x̄ closer to μ on average (Chapter 4), but it is still not exactly equal unless the sample is the whole population.', sol: 'False: sampling error shrinks with n but does not vanish.' },
          { lvl: 3, type: 'mcq', q: 'Why does econometrics need inferential (not only descriptive) statistics?', options: ['Because data are always wrong', 'Because estimates come from samples, so we must judge how close they are to the population parameters', 'Because descriptive statistics cannot compute averages', 'Because parameters are known'], answer: 1, why: ['Data may be accurate; the issue is sampling.', 'Correct.', 'They can.', 'Parameters are unknown; that is the problem.'], sol: 'Inference quantifies the uncertainty of sample-based estimates.' }
        ],
        take: [
          'Population (N, parameters μ, σ², β) vs sample (n, statistics x̄, s², β̂).',
          'Parameters are fixed and unknown; statistics are known but vary from sample to sample.',
          'Descriptive = summarise the data; inferential = learn about the population from the sample.',
          'Mean > median ⇒ right-skewed (long right tail).'
        ]
      },
      {
        id: 'spread', title: 'Measuring spread: variance and standard deviation', secs: ['disp'],
        formulas: ['Population variance', 'Sample variance', 'Standard deviations', 'Shortcut for the sum of squares'],
        intro: R`<h4>What is it?</h4>
<p>Two classes can have the same average mark (say 70) but be very different. In one class everyone scores between 65 and 75; in the other, marks range from 20 to 100. The <b>variance</b> and <b>standard deviation (SD)</b> measure this <b>spread</b>: how far observations typically are from the mean.</p>
<h4>Why do we need it?</h4>
<p>Spread is risk and uncertainty. Investors care about the spread of returns, firms about the spread of delivery times. In econometrics, the spread of an <em>estimator</em> tells us how precise it is (Topic 2.3, Chapters 4–5).</p>
<h4>How does it work, step by step?</h4>
<ol><li>Find the mean.</li><li>Compute each observation’s <b>deviation</b> from the mean: \(x_i-\bar x\). Deviations above and below the mean always sum to zero, so we cannot just average them.</li><li><b>Square</b> each deviation. This makes them all positive and gives big deviations more weight.</li><li><b>Average</b> the squared deviations. For a population divide by N; for a sample divide by \(n-1\). This is the <b>variance</b> (in squared units).</li><li>Take the <b>square root</b> to get back to the original units: the <b>standard deviation</b>.</li></ol>
<div class="analogy"><b>Analogy.</b> The SD is like the “typical distance” of a dart from the bull’s-eye. Darts clustered tightly ⇒ small SD; darts all over the board ⇒ large SD.</div>
<h4>Why \(n-1\) for a sample?</h4>
<p>The sample mean \(\bar x\) is computed from the same data, so it sits in the “middle” of the sample. Deviations from \(\bar x\) are therefore a bit <em>smaller</em> than deviations from the true \(\mu\). Dividing by \(n-1\) instead of \(n\) corrects this underestimate exactly. We lose one <b>degree of freedom</b> because one number (\(\bar x\)) was estimated first. The same idea gives \(n-2\) in simple regression and \(n-k-1\) in multiple regression.</p>`,
        terms: [
          ['Dispersion / spread', 'How widely the data are scattered around their centre.'],
          ['Deviation', R`\(x_i-\bar x\): how far one observation is from the mean (positive above, negative below).`],
          ['Sum of squares', R`\(\sum(x_i-\bar x)^2\): the total of squared deviations.`],
          ['Variance', 'Average squared deviation. Units are squared (e.g. points²).'],
          ['Standard deviation', 'Square root of the variance, in the original units.'],
          ['Degrees of freedom', 'Number of independent pieces of information left after estimating something from the same data; here n − 1.'],
          ['Coefficient of variation (CV)', 'SD ÷ mean. A unit-free measure of relative spread.']
        ],
        examples: [
          { lvl: 1, title: 'Population variance of three numbers',
            q: R`A tiny population has values 2, 4, 6. Find \(\mu\), \(\sigma^2\) and \(\sigma\).`,
            ask: 'Population variance and standard deviation.',
            given: ['All N = 3 values of the population.'],
            find: R`\(\mu\), \(\sigma^2\), \(\sigma\).`,
            method: R`\(\sigma^2=\frac1N\sum(x_i-\mu)^2\), then \(\sigma=\sqrt{\sigma^2}\).`,
            why: 'We have the whole population, so we divide by N.',
            spot: '“The population consists of…”, “treat the data as the population”.',
            steps: [
              R`\(\mu=(2+4+6)/3=12/3=4\).`,
              R`Deviations: \(2-4=-2\), \(4-4=0\), \(6-4=2\). Check: they sum to 0.`,
              R`Squares: 4, 0, 4. Sum of squares = 8.`,
              R`\(\sigma^2=8/3=2.667\).`,
              R`\(\sigma=\sqrt{2.667}=1.633\).`
            ],
            answer: R`\(\mu=4\), \(\sigma^2=2.667\), \(\sigma=1.633\).`,
            logic: R`<p>Every variance calculation follows the same five moves: mean → deviations → squares → average → square root. Only the divisor depends on population (N) vs sample (n − 1).</p>` },
          { lvl: 2, title: 'Sample variance of weekly sales',
            q: R`A shop’s weekly sales (thousand yuan) in a random sample of 5 weeks: 12, 15, 9, 18, 16. Compute the sample variance and SD.`,
            ask: 'Sample variance and standard deviation.',
            given: ['n = 5 sample observations.'],
            find: R`\(s^2\) and \(s\).`,
            method: R`\(s^2=\frac{1}{n-1}\sum(x_i-\bar x)^2\).`,
            why: 'These weeks are a sample from all weeks, so divide by n − 1.',
            spot: '“A random sample of…”, “estimate the variance”.',
            steps: [
              R`\(\bar x=(12+15+9+18+16)/5=70/5=14\).`,
              R`Deviations: −2, 1, −5, 4, 2 (sum 0 ✓).`,
              R`Squares: 4, 1, 25, 16, 4 ⇒ sum = 50.`,
              R`\(s^2=50/(5-1)=50/4=12.5\).`,
              R`\(s=\sqrt{12.5}=3.536\) thousand yuan.`
            ],
            answer: R`\(s^2=12.5\) (thousand yuan)², \(s=3.54\) thousand yuan.`,
            logic: R`<p>Interpretation: a typical week’s sales are about 3.5 thousand yuan away from the average of 14. If we had wrongly divided by n = 5 we would get 10, an underestimate of the true spread.</p>` },
          { lvl: 3, title: 'Shortcut formula and comparing variability (exam style)',
            q: R`(a) A sample of n = 10 has \(\sum x_i=50\) and \(\sum x_i^2=310\). Compute \(s\). (b) Points per game in a league: mean 20, SD 5. Player salaries: mean 8 million, SD 4 million. Which variable is relatively more variable?`,
            ask: 'Use summary sums to get s, then compare spreads measured in different units.',
            given: [R`n = 10, \(\sum x_i=50\), \(\sum x_i^2=310\).`, 'Means and SDs of two variables with different units.'],
            find: R`\(s\), and which variable has higher relative spread.`,
            method: R`(a) Shortcut \(\sum(x_i-\bar x)^2=\sum x_i^2-n\bar x^2\). (b) Coefficient of variation CV = SD/mean.`,
            why: '(a) Only sums are given, so the long method is impossible. (b) SDs in different units cannot be compared directly.',
            spot: R`(a) The question gives \(\sum x\) and \(\sum x^2\) instead of raw data. (b) Variables in different units or with very different means.`,
            steps: [
              R`(a) \(\bar x=50/10=5\).`,
              R`\(n\bar x^2=10\times25=250\).`,
              R`\(\sum(x_i-\bar x)^2=310-250=60\).`,
              R`\(s^2=60/9=6.667\), \(s=\sqrt{6.667}=2.582\).`,
              R`(b) CV(points) = 5/20 = 0.25; CV(salary) = 4/8 = 0.50.`,
              R`0.50 &gt; 0.25 ⇒ salaries are relatively more variable, even though “5” looks bigger than “4”.`
            ],
            answer: R`(a) \(s=2.58\). (b) Salaries (CV 0.50 vs 0.25).`,
            logic: R`<p>The shortcut works because expanding \((x_i-\bar x)^2\) and summing gives \(\sum x_i^2-2\bar x\sum x_i+n\bar x^2=\sum x_i^2-n\bar x^2\). The CV divides out the units, the same reason correlation divides covariance by SDs (Chapter 3).</p>` }
        ],
        mistakes: [
          ['Dividing by n for a sample.', 'It looks like a “normal” average.', 'Sample ⇒ n − 1. Only a full population uses N.'],
          ['Forgetting to square the deviations (or summing raw deviations).', 'Students add deviations and get 0.', 'Deviations always sum to zero; square them first.'],
          ['Reporting the variance as the SD (or forgetting the square root).', 'Both measure spread.', 'Variance is in squared units; take the square root for the SD.'],
          ['Using the shortcut with n instead of n·x̄².', 'Rushing the formula.', R`Subtract \(n\bar x^2\), not \(\bar x^2\).`],
          ['Comparing SDs of variables in different units.', 'Bigger number looks more spread.', 'Use the CV = SD/mean.']
        ],
        confuse: [
          [R`\(\sigma^2\) (divide by N)`, R`\(s^2\) (divide by n − 1)`, 'Population vs sample. s² is an unbiased estimate of σ².'],
          ['Variance', 'Standard deviation', 'Squared units vs original units; SD = √variance.'],
          ['SD', 'CV', 'Absolute spread in units vs relative, unit-free spread.']
        ],
        tips: [
          'Make a three-column table x, x − x̄, (x − x̄)². It prevents arithmetic errors and earns method marks.',
          'Check that deviations sum to zero before squaring: a quick error detector.',
          R`If the question gives \(\sum x\) and \(\sum x^2\), use the shortcut.`,
          'Read the word “sample” or “population” carefully: it decides the divisor.',
          'SD ≥ 0 always; SD = 0 only if all values are equal.'
        ],
        practice: [
          { lvl: 1, type: 'num', q: R`Population: 1, 3, 5. Compute \(\sigma^2\).`, answer: 2.6667, tol: 0.01, hint: 'Mean 3; squared deviations 4, 0, 4; divide by N = 3.', wrong: [[4, 'You divided by n − 1 = 2. For a population divide by N = 3.']], sol: R`\(\mu=3\); squares 4, 0, 4; sum 8; \(\sigma^2=8/3=2.667\).` },
          { lvl: 1, type: 'num', q: R`Sample: 1, 3, 5. Compute \(s^2\).`, answer: 4, hint: 'Same sum of squares (8), divide by n − 1.', wrong: [[2.6667, 'That is the population formula; a sample divides by n − 1 = 2.']], sol: R`\(s^2=8/2=4\).` },
          { lvl: 1, type: 'num', q: R`A variance is 49. What is the standard deviation?`, answer: 7, hint: 'Square root.', sol: R`\(\sqrt{49}=7\).` },
          { lvl: 2, type: 'num', q: R`Sample: 10, 12, 14, 16, 18. Compute \(s\) (2 decimals).`, answer: 3.16, tol: 0.01, hint: 'Mean 14; squared deviations 16, 4, 0, 4, 16.', wrong: [[10, 'That is s². Take the square root.'], [2.83, 'You divided by n = 5; use n − 1 = 4.']], sol: R`Sum of squares 40; \(s^2=40/4=10\); \(s=3.162\).` },
          { lvl: 2, type: 'num', q: R`n = 8, \(\sum x_i=40\), \(\sum x_i^2=232\). Compute \(\sum(x_i-\bar x)^2\).`, answer: 32, hint: R`\(\sum x^2-n\bar x^2\) with \(\bar x=5\).`, wrong: [[207, 'Subtract n·x̄² = 8 × 25 = 200, not x̄² = 25.']], sol: R`\(232-8(25)=232-200=32\).` },
          { lvl: 2, type: 'mcq', q: 'Which variable is relatively more variable? A: mean 50, SD 10. B: mean 200, SD 30.', options: ['A (CV 0.20)', 'B (CV 0.15)', 'They are equal', 'Cannot be compared'], answer: 0, why: ['Correct: 10/50 = 0.20 > 30/200 = 0.15.', 'B has the bigger SD but a much bigger mean; its CV is only 0.15.', 'The CVs differ.', 'The CV makes them comparable.'], sol: 'CV(A) = 0.20, CV(B) = 0.15 ⇒ A is relatively more variable.' },
          { lvl: 3, type: 'num', q: R`Quiz scores (Lecture 2): 40, 55, 75, 95, 95. Compute the sample SD.`, answer: 24.39, tol: 0.05, hint: 'Sum of squared deviations is 2380.', wrong: [[21.82, 'That is the population SD (divide by 5). Use n − 1 = 4.'], [595, 'That is s²; take the square root.']], sol: R`\(\bar x=72\); sum of squares 2380; \(s^2=595\); \(s=24.39\) (slide 13).` },
          { lvl: 3, type: 'num', q: R`Every value in a sample is multiplied by 3. The old SD was 2.5. What is the new SD?`, answer: 7.5, hint: 'Deviations are multiplied by 3; squares by 9; the SD by 3.', wrong: [[22.5, 'That is the new variance (9 × 6.25 = 56.25 would be the variance); the SD is multiplied by 3, not 9.'], [2.5, 'Multiplying the data changes the spread; adding a constant would not.']], sol: R`\(Var(3X)=9Var(X)\) ⇒ SD scales by \(\sqrt9=3\): \(3\times2.5=7.5\).` },
          { lvl: 3, type: 'tf', q: 'Adding 10 to every observation leaves the variance unchanged.', answer: true, why: 'The mean also rises by 10, so every deviation is unchanged.', sol: R`True: \(Var(X+c)=Var(X)\).` }
        ],
        take: [
          'Variance = average squared deviation from the mean; SD = its square root (original units).',
          R`Population: divide by N. Sample: divide by n − 1 (one degree of freedom used by \(\bar x\)), which makes \(s^2\) unbiased.`,
          R`Shortcut: \(\sum(x_i-\bar x)^2=\sum x_i^2-n\bar x^2\).`,
          'Compare spreads across different units with CV = SD/mean.'
        ]
      },
      {
        id: 'sdse', title: 'Standard deviation vs standard error', secs: ['sdse'],
        intro: R`<h4>What is it?</h4>
<p>A <b>standard deviation</b> describes how spread out <em>individual observations</em> are. A <b>standard error</b> describes how spread out an <em>estimate</em> would be if we repeated the whole study many times. It is the estimated SD of an estimator.</p>
<h4>Why does this matter?</h4>
<p>Your sample average \(\bar x\) is a statistic: draw a new sample and you get a slightly different \(\bar x\). How much would it move? That is \(sd(\bar X)=\sigma/\sqrt n\). Since \(\sigma\) is unknown, we plug in \(s\) and get the <b>standard error</b> \(se(\bar X)=s/\sqrt n\). Standard errors are the basis of every confidence interval and test in this course (key concept #9).</p>
<h4>How does it work?</h4>
<ul><li>Individual heights vary with SD ≈ 10 cm.</li><li>The <em>average</em> height of 100 people varies much less from sample to sample: \(10/\sqrt{100}=1\) cm.</li><li>Averaging cancels out individual ups and downs, so the estimate is more precise than any one observation.</li></ul>
<div class="analogy"><b>Analogy.</b> One person’s guess of a jar’s number of sweets can be far off (large SD). The average of 100 people’s guesses is usually much closer (small standard error), because errors in both directions cancel.</div>
<h4>Connections</h4>
<p>Chapter 4 derives \(Var(\bar X)=\sigma^2/n\). Chapter 5 gives the regression version \(se(\hat\beta_1)=\hat\sigma/\sqrt{SST_x}\). Chapter 9 uses standard errors in t statistics.</p>`,
        terms: [
          ['Standard deviation (SD)', 'Spread of a variable or of individual data points.'],
          ['Estimator', R`A rule for computing an estimate from data, e.g. \(\bar X\) for μ.`],
          ['Sampling distribution', 'The distribution of an estimator across all possible random samples.'],
          [R`\(sd(\bar X)=\sigma/\sqrt n\)`, 'The true SD of the sample mean; uses the unknown σ.'],
          [R`Standard error \(se(\bar X)=s/\sqrt n\)`, 'The estimated SD of the sample mean, using s in place of σ.'],
          ['Precision', 'How little an estimate varies across samples. Smaller standard error = more precise.']
        ],
        examples: [
          { lvl: 1, title: 'SD of a sample mean',
            q: R`Test scores have population SD \(\sigma=12\). For random samples of n = 36, what is \(sd(\bar X)\)?`,
            ask: 'How much the sample average varies across samples.',
            given: [R`\(\sigma=12\)`, 'n = 36'],
            find: R`\(sd(\bar X)\)`,
            method: R`\(sd(\bar X)=\sigma/\sqrt n\).`,
            why: 'σ is known, so we compute the true SD of the estimator.',
            spot: '“SD of the sample mean”, “how much would the average vary”.',
            steps: [R`\(\sqrt{36}=6\).`, R`\(sd(\bar X)=12/6=2\).`],
            answer: R`\(sd(\bar X)=2\) points.`,
            logic: R`<p>Individuals vary by about 12 points, but averages of 36 vary by only about 2 points. The averaging divides the spread by \(\sqrt n\).</p>` },
          { lvl: 2, title: 'Standard error from a sample',
            q: R`A random sample of 25 households has mean weekly spending 820 yuan and sample SD 150 yuan. Compute the standard error of the mean and explain what it means.`,
            ask: 'The standard error and its interpretation.',
            given: ['n = 25', R`\(\bar x=820\)`, R`\(s=150\)`],
            find: R`\(se(\bar X)\)`,
            method: R`\(se=s/\sqrt n\) (σ unknown, so we use s).`,
            why: 'We only have sample information, so we estimate the SD of the mean.',
            spot: '“Sample SD” given, question asks about the precision of the mean.',
            steps: [R`\(\sqrt{25}=5\).`, R`\(se=150/5=30\) yuan.`, R`Interpretation: if we repeated the survey with new random households, the sample mean would typically differ from the true mean by about 30 yuan.`],
            answer: R`\(se(\bar X)=30\) yuan.`,
            logic: R`<p>Note: 150 describes how much <em>households</em> differ; 30 describes how much the <em>estimate</em> would move between samples. Mixing these two up is the most common error on key concept #9.</p>` },
          { lvl: 3, title: 'Sample size needed for a target precision (exam style)',
            q: R`A pilot survey gives \(s=20\) with n = 100. (a) Compute the standard error. (b) How large must n be to cut the standard error in half? (c) To get a standard error of 0.5?`,
            ask: 'How the standard error responds to the sample size.',
            given: [R`\(s=20\)`, 'n = 100'],
            find: 'se now, n for half the se, n for se = 0.5.',
            method: R`\(se=s/\sqrt n\); solve for n: \(n=(s/se)^2\).`,
            why: R`se falls with \(\sqrt n\), not with n.`,
            spot: '“How many observations are needed…”, “to halve the standard error…”.',
            steps: [
              R`(a) \(se=20/\sqrt{100}=20/10=2\).`,
              R`(b) Halving se to 1 needs \(\sqrt n=20\Rightarrow n=400\): <b>four times</b> as many observations.`,
              R`(c) \(n=(20/0.5)^2=40^2=1600\).`
            ],
            answer: '(a) se = 2. (b) n = 400. (c) n = 1,600.',
            logic: R`<p>Because of the square root, precision is expensive: halving the standard error requires quadrupling the sample. The same \(\sqrt n\) law governs regression estimates (Chapters 5–9).</p>` }
        ],
        mistakes: [
          ['Using s instead of s/√n as the uncertainty of the mean.', 'Both are called “standard …”.', 'SD describes data; SE describes an estimator. For the mean, divide by √n.'],
          ['Thinking doubling n halves the standard error.', 'Linear intuition.', 'se ∝ 1/√n: doubling n divides se by √2 ≈ 1.41; quadrupling halves it.'],
          ['Calling σ/√n a standard error.', 'It looks like the same formula.', 'With the true σ it is the SD of the estimator; with s it is the standard error.']
        ],
        confuse: [
          ['Standard deviation', 'Standard error', 'Spread of individual values vs estimated spread of an estimator across samples.'],
          [R`\(sd(\bar X)=\sigma/\sqrt n\)`, R`\(se(\bar X)=s/\sqrt n\)`, 'Uses unknown σ vs estimated s.']
        ],
        tips: [
          'Key concept #9 (“SD vs SE”) is on the exam list. Memorise: “SE = estimated SD of an estimator’s sampling distribution”.',
          'Always say what the number is the spread <em>of</em>: households or the sample mean?',
          'Sample-size questions: invert se = s/√n to n = (s/se)².'
        ],
        practice: [
          { lvl: 1, type: 'num', q: R`\(\sigma=10\), n = 25. Compute \(sd(\bar X)\).`, answer: 2, hint: R`\(\sigma/\sqrt n\).`, wrong: [[0.4, 'You divided by n; divide by √n = 5.']], sol: R`\(10/5=2\).` },
          { lvl: 1, type: 'tf', q: 'The standard error of the mean is smaller than the SD of the data whenever n > 1.', answer: true, why: R`se = s/√n and √n > 1 for n > 1.`, sol: 'True.' },
          { lvl: 1, type: 'mcq', q: 'A standard error measures…', options: ['the spread of individual observations', 'the estimated spread of an estimator across repeated samples', 'the mean of the data', 'the bias of the estimator'], answer: 1, why: ['That is the SD.', 'Correct.', 'No.', 'Bias is a different concept (Chapter 5).'], sol: 'SE = estimated SD of the sampling distribution of an estimator.' },
          { lvl: 2, type: 'num', q: R`n = 64, \(s=24\). Compute \(se(\bar X)\).`, answer: 3, hint: R`\(\sqrt{64}=8\).`, sol: R`\(24/8=3\).` },
          { lvl: 2, type: 'num', q: R`se = 4 with n = 50. What will the se be with n = 200 (same s)?`, answer: 2, hint: 'n multiplied by 4 ⇒ se divided by √4.', wrong: [[1, 'se falls with √n, not with n: quadrupling n halves se.']], sol: R`\(4/\sqrt4=2\).` },
          { lvl: 2, type: 'mcq', q: 'Household income has SD 30,000. A survey of 900 households reports a mean. The typical sampling error of that mean is about…', options: ['30,000', '1,000', '33.3', '900'], answer: 1, why: ['That is the spread of individual incomes.', R`Correct: 30,000/√900 = 30,000/30 = 1,000.`, 'You divided by n instead of √n.', 'That is the sample size.'], sol: R`\(30000/\sqrt{900}=1000\).` },
          { lvl: 3, type: 'num', q: R`With \(s=15\), how many observations are needed for se = 1.5?`, answer: 100, hint: R`\(n=(s/se)^2\).`, wrong: [[10, 'That is √n. Square it.']], sol: R`\((15/1.5)^2=10^2=100\).` },
          { lvl: 3, type: 'num', q: R`Study A: s = 20, n = 100. Study B: s = 30, n = 400. What is the ratio se(A)/se(B)? (2 decimals)`, answer: 1.33, tol: 0.01, hint: 'Compute both se values.', sol: R`se(A) = 20/10 = 2; se(B) = 30/20 = 1.5; ratio 2/1.5 = 1.33. Study B is more precise despite noisier data.` },
          { lvl: 3, type: 'tf', q: R`In regression, \(se(\hat\beta_1)=\hat\sigma/\sqrt{SST_x}\) is a standard error because it replaces the unknown σ by its estimate.`, answer: true, why: R`Same logic as for the mean: sd uses σ, se uses \(\hat\sigma\).`, sol: 'True (Chapter 5).' }
        ],
        take: [
          'SD = spread of individual data; SE = estimated SD of an estimator across repeated samples.',
          R`For the mean: \(sd(\bar X)=\sigma/\sqrt n\), \(se(\bar X)=s/\sqrt n\).`,
          R`Precision improves with \(\sqrt n\): four times the data halves the SE.`
        ]
      }
    ]
  };

  /* ================================================================ CHAPTER 3 */
  L.ch3 = {
    prereq: R`<p>You need Chapter 2 (mean, variance, standard deviation) and fractions/percentages. Integrals appear only for continuous variables. If you have not seen them: \(\int_a^b f(x)\,dx\) is the area under \(f\) between \(a\) and \(b\), and it plays the same role as a sum \(\sum\) does for discrete values.</p>
<p><b>Throughout this chapter</b> we use one small joint table (my own numbers) to connect the ideas: X = 1 if a household is urban (0 if rural), Y = 1 if it has broadband internet (0 if not).</p>
<table class="tbl center"><thead><tr><th></th><th>Y = 0</th><th>Y = 1</th><th>Total</th></tr></thead><tbody><tr><th>X = 0 (rural)</th><td>0.15</td><td>0.25</td><td>0.40</td></tr><tr><th>X = 1 (urban)</th><td>0.06</td><td>0.54</td><td>0.60</td></tr><tr><th>Total</th><td>0.21</td><td>0.79</td><td>1.00</td></tr></tbody></table>
<p>The in-class exercise (Course Work 1) uses exactly the same methods on real South African data. Do it after this chapter.</p>`,
    topics: [
      {
        id: 'rv', title: 'Probability basics and random variables', secs: ['basics', 'rv'],
        intro: R`<h4>What is it?</h4>
<p>Probability is a number between 0 and 1 describing how likely something is. A <b>random variable</b> is a rule that attaches a <b>number</b> to each outcome of a random experiment: the number of heads in two coin flips, tomorrow’s exchange rate, a person’s wage.</p>
<h4>Why do we need it?</h4>
<p>In econometrics every observation is treated as a draw of a random variable. To say how reliable an estimate is, we must first describe how the underlying variables behave. Their <b>probability distribution</b> does this.</p>
<h4>How does it work?</h4>
<ol><li>List the <b>sample space</b>: all possible outcomes, each counted once (exhaustive, mutually exclusive).</li><li>An <b>event</b> is a set of outcomes; its probability is the sum of their probabilities.</li><li><b>Discrete</b> random variables take separate values (0, 1, 2…). The <b>PMF</b> \(f(x)=P(X=x)\) lists the probability of each value; probabilities add to 1.</li><li><b>Continuous</b> random variables take any value in an interval (time, income). Probability lives on intervals: it is the <b>area</b> under the <b>PDF</b> curve. The probability of one exact value is 0.</li><li>The <b>CDF</b> \(F(x)=P(X\le x)\) accumulates probability from the left. It works for both types.</li></ol>
<div class="analogy"><b>Analogy.</b> A PMF is like a bar chart of how many lottery tickets show each number. A PDF is like a sand pile spread along a line: the amount of sand between two points is the probability, but a single point holds no sand.</div>`,
        terms: [
          ['Random experiment', 'A process with several possible outcomes, where we do not know in advance which will occur.'],
          ['Sample space S', 'The list of all possible outcomes, each exactly once.'],
          ['Event', 'A set of outcomes, e.g. “an odd number”.'],
          ['Random variable', 'A numerical value determined by the outcome of a random experiment.'],
          ['Discrete', 'Takes separate, listable values.'],
          ['Continuous', 'Takes any value in an interval.'],
          ['PMF f(x)', 'Discrete: P(X = x).'],
          ['PDF f(x)', 'Continuous: a density curve; the area under it over an interval is the probability.'],
          ['CDF F(x)', 'P(X ≤ x): probability accumulated up to x.']
        ],
        examples: [
          { lvl: 1, title: 'Sample space and an event',
            q: R`Flip a fair coin twice. (a) Write the sample space. (b) Let X = number of heads. Give the PMF of X. (c) Find P(at least one head).`,
            ask: 'Outcomes, the distribution of X, and one probability.',
            given: ['Fair coin ⇒ each of the 4 outcomes has probability 1/4.'],
            find: 'S, the PMF of X, P(X ≥ 1).',
            method: 'List outcomes, count the ones in each value of X, add probabilities.',
            why: 'Equally likely outcomes ⇒ probability = count/total.',
            spot: 'Coins, dice, cards: small experiments where outcomes can be listed.',
            steps: [
              R`(a) S = {HH, HT, TH, TT}: 4 equally likely outcomes, 1/4 each.`,
              R`(b) X = 0: {TT} ⇒ 1/4. X = 1: {HT, TH} ⇒ 2/4. X = 2: {HH} ⇒ 1/4. Check: 1/4 + 1/2 + 1/4 = 1.`,
              R`(c) P(X ≥ 1) = P(X = 1) + P(X = 2) = 1/2 + 1/4 = 3/4. Or: 1 − P(X = 0) = 1 − 1/4.`
            ],
            answer: 'S = {HH, HT, TH, TT}; PMF 0.25, 0.50, 0.25; P(at least one head) = 0.75.',
            logic: R`<p>“At least one” is usually easiest through the complement: 1 − P(none). Always check that a PMF adds up to 1.</p>` },
          { lvl: 2, title: 'From a PMF to the CDF (Lecture 3, Exp1)',
            q: R`X takes values 0, 1, 2, 3 with probabilities 0.3, 0.3, 0.2, 0.2. (a) Is this a valid PMF? (b) Find F(1). (c) P(X ≥ 2). (d) P(1 ≤ X ≤ 2).`,
            ask: 'Validity and probabilities of ranges.',
            given: ['Values and probabilities from the lecture’s Exp1.'],
            find: 'Validity, F(1), two interval probabilities.',
            method: 'Valid PMF: each value in [0, 1] and total 1. CDF: add from the left. Interval: add the probabilities of included values.',
            why: 'For discrete variables every probability is a sum of PMF values.',
            spot: '“Find P(X ≤ …)”, “find the CDF”, from a table of values.',
            steps: [
              R`(a) All in [0, 1]; 0.3 + 0.3 + 0.2 + 0.2 = 1 ⇒ valid.`,
              R`(b) F(1) = P(X ≤ 1) = 0.3 + 0.3 = 0.6.`,
              R`(c) P(X ≥ 2) = 0.2 + 0.2 = 0.4 = 1 − F(1).`,
              R`(d) P(1 ≤ X ≤ 2) = P(1) + P(2) = 0.3 + 0.2 = 0.5. With the CDF: F(2) − F(0) = 0.8 − 0.3 = 0.5.`
            ],
            answer: '(a) Valid. (b) 0.6. (c) 0.4. (d) 0.5.',
            logic: R`<p>For discrete variables watch whether the end points are included: P(X ≤ 1) includes 1, P(X &lt; 1) does not. For continuous variables this distinction disappears because single points have probability 0.</p>` },
          { lvl: 3, title: 'A continuous random variable (exam style)',
            q: R`X has PDF \(f(x)=2x\) for \(0&lt;x&lt;1\) (0 elsewhere). (a) Show it is a valid PDF. (b) Find the CDF. (c) P(X ≤ 0.5). (d) P(X = 0.5).`,
            ask: 'Validity, CDF and probabilities for a continuous variable.',
            given: [R`\(f(x)=2x\) on (0, 1).`],
            find: 'Check validity, F(x), two probabilities.',
            method: R`Valid if \(f\ge0\) and the total area is 1. \(F(x)=\int_0^x f(u)\,du\). Probabilities are areas.`,
            why: 'Continuous ⇒ integrals replace sums.',
            spot: R`A formula for \(f(x)\) on an interval, words “density” or “PDF”.`,
            steps: [
              R`(a) \(2x\ge0\) on (0, 1). Area: \(\int_0^1 2x\,dx=[x^2]_0^1=1\). ✓ Valid.`,
              R`(b) \(F(x)=\int_0^x 2u\,du=x^2\) for \(0\le x\le1\) (0 below 0, 1 above 1).`,
              R`(c) \(P(X\le0.5)=F(0.5)=0.25\).`,
              R`(d) \(P(X=0.5)=0\): a single point has no area.`
            ],
            answer: R`(a) Valid. (b) \(F(x)=x^2\). (c) 0.25. (d) 0.`,
            logic: R`<p>The density rises with x, so values near 1 are more likely: half of the interval (0 to 0.5) holds only a quarter of the probability. The density value itself (e.g. f(0.9) = 1.8) is <em>not</em> a probability and can exceed 1. Only areas are probabilities.</p>` }
        ],
        mistakes: [
          ['Treating a PDF value as a probability.', 'For PMFs, f(x) is a probability.', 'For continuous X, only areas under f are probabilities; f(x) can be larger than 1.'],
          ['Forgetting that P(X = x) = 0 for continuous X.', 'It feels like a possible value should have positive probability.', 'A single point has zero width, hence zero area.'],
          ['Including or excluding end points wrongly for discrete X.', 'Sloppy reading of ≤ vs <.', 'Write out which values are included before adding.']
        ],
        confuse: [
          ['PMF', 'PDF', 'Discrete probabilities at points vs continuous density whose area gives probabilities.'],
          ['PDF f(x)', 'CDF F(x)', 'Height of the density vs accumulated probability up to x.'],
          ['Mutually exclusive', 'Exhaustive', 'No two outcomes occur together vs every possible outcome is listed.']
        ],
        tips: [
          '“At least one” ⇒ use 1 − P(none).',
          'Interval probabilities with a CDF: P(a < X ≤ b) = F(b) − F(a).',
          'Check validity questions: non-negative and total 1 (sum or integral).'
        ],
        practice: [
          { lvl: 1, type: 'num', q: 'A fair die is rolled. What is P(even number)?', answer: 0.5, hint: '3 of 6 outcomes.', sol: '{2, 4, 6}: 3/6 = 0.5.' },
          { lvl: 1, type: 'tf', q: 'For a continuous random variable, P(X = 2) is always 0.', answer: true, why: 'Single points have zero area.', sol: 'True.' },
          { lvl: 1, type: 'num', q: 'X takes 1, 2, 3 with probabilities 0.2, 0.5, p. Find p.', answer: 0.3, hint: 'Probabilities sum to 1.', sol: '1 − 0.2 − 0.5 = 0.3.' },
          { lvl: 2, type: 'num', q: 'X: values 0, 1, 2, 3 with probabilities 0.1, 0.4, 0.3, 0.2. Find F(2).', answer: 0.8, hint: 'Add P(0), P(1), P(2).', wrong: [[0.3, 'F(2) = P(X ≤ 2) is cumulative, not just P(X = 2).']], sol: '0.1 + 0.4 + 0.3 = 0.8.' },
          { lvl: 2, type: 'num', q: 'Same X. Find P(X > 1).', answer: 0.5, hint: '1 − F(1).', sol: 'P(2) + P(3) = 0.3 + 0.2 = 0.5.' },
          { lvl: 2, type: 'mcq', q: 'Which can NOT be a PMF?', options: ['0.2, 0.3, 0.5', '0.1, 0.1, 0.8', '0.6, 0.6, −0.2', '1, 0, 0'], answer: 2, why: ['Valid: non-negative, sums to 1.', 'Valid.', 'Correct: a probability cannot be negative (and 0.6 + 0.6 alone exceeds 1).', 'Valid: a variable that always takes the first value.'], sol: 'A PMF needs every probability in [0, 1] and a total of 1.' },
          { lvl: 3, type: 'num', q: R`PDF \(f(x)=2x\) on (0, 1). Find \(P(0.5&lt;X\le1)\).`, answer: 0.75, hint: R`\(F(x)=x^2\).`, sol: R`\(F(1)-F(0.5)=1-0.25=0.75\).` },
          { lvl: 3, type: 'num', q: R`X is uniform on (0, 4): \(f(x)=0.25\). Find P(1 < X < 2.5).`, answer: 0.375, hint: 'Area of a rectangle: width × height.', sol: R`Width 1.5 × height 0.25 = 0.375.` },
          { lvl: 3, type: 'tf', q: R`A PDF can take the value 1.8 at some point.`, answer: true, why: 'Density heights are not probabilities; only areas must be at most 1 (e.g. f(x) = 2x at x = 0.9).', sol: 'True.' }
        ],
        take: [
          'A random variable assigns numbers to random outcomes; its distribution lists values and probabilities.',
          'Discrete: PMF, probabilities are sums. Continuous: PDF, probabilities are areas, P(X = x) = 0.',
          'CDF F(x) = P(X ≤ x); P(a < X ≤ b) = F(b) − F(a).'
        ]
      },
      {
        id: 'ev', title: 'Expected value and variance of a random variable', secs: ['ev'],
        formulas: ['Expected value (discrete / continuous)', 'Variance'],
        intro: R`<h4>What is it?</h4>
<p>The <b>expected value</b> \(E(X)\) (also \(\mu\)) is the long-run average of a random variable: the average you would get if you repeated the experiment a huge number of times. The <b>variance</b> \(Var(X)\) (also \(\sigma^2\)) is the long-run average squared distance from that mean.</p>
<h4>Why do we need them?</h4>
<p>They are the two numbers that summarise any distribution: <em>where</em> it is centred and <em>how spread out</em> it is. In Chapter 2 you computed them for data. Here they are computed for a <em>random variable</em>, using probabilities as weights instead of counting observations.</p>
<h4>How does it work?</h4>
<ol><li>Each possible value is weighted by how likely it is: \(E(X)=\sum x\,P(x)\).</li><li>For variance, weight each squared distance from the mean: \(\sum(x-\mu)^2P(x)\). The shortcut is \(E(X^2)-\mu^2\).</li><li>Continuous variables: replace the sum by an integral and \(P(x)\) by \(f(x)\,dx\).</li></ol>
<p><b>Rules you will use constantly:</b> \(E(a+bX)=a+bE(X)\) and \(Var(a+bX)=b^2Var(X)\). Adding a constant shifts the centre but not the spread. Multiplying by b multiplies the spread (SD) by |b| and the variance by b².</p>
<div class="analogy"><b>Analogy.</b> E(X) is the balance point of a see-saw: put weights P(x) at positions x, and E(X) is where the board balances.</div>`,
        terms: [
          [R`\(E(X)=\mu\)`, 'Expected value: probability-weighted average of the possible values.'],
          [R`\(Var(X)=\sigma^2\)`, 'Probability-weighted average of squared deviations from μ.'],
          [R`\(E(X^2)\)`, 'The expected value of X squared: square each value first, then weight.'],
          ['Linearity of expectation', 'E(a + bX) = a + bE(X).'],
          ['Variance rule', 'Var(a + bX) = b²Var(X).']
        ],
        examples: [
          { lvl: 1, title: 'Expected winnings',
            q: R`A ticket pays 10 yuan with probability 0.1 and 0 otherwise. Find E(X), where X is the payout.`,
            ask: 'The long-run average payout.',
            given: ['Values 10 and 0 with probabilities 0.1 and 0.9.'],
            find: 'E(X).',
            method: R`\(E(X)=\sum x\,P(x)\).`,
            why: 'Probability-weighted average of the possible payouts.',
            spot: '“Expected payout / expected value / on average”.',
            steps: [R`\(E(X)=10(0.1)+0(0.9)\).`, R`\(=1+0=1\) yuan.`],
            answer: 'E(X) = 1 yuan.',
            logic: R`<p>You never actually receive 1 yuan: you get 10 or 0. E(X) is the average over many tickets. If the ticket costs more than 1 yuan, buying it loses money on average.</p>` },
          { lvl: 2, title: 'Mean and variance from a PMF (Lecture 3, Exp1)',
            q: R`X takes 0, 1, 2, 3 with probabilities 0.3, 0.3, 0.2, 0.2. Find E(X), Var(X) (both ways) and sd(X).`,
            ask: 'Centre and spread of X.',
            given: ['The PMF.'],
            find: 'E(X), Var(X), sd(X).',
            method: R`\(E(X)=\sum xP(x)\); \(Var(X)=\sum(x-\mu)^2P(x)=E(X^2)-\mu^2\).`,
            why: 'Two routes to the same number give a built-in check.',
            spot: 'A table of values and probabilities, asking for mean/variance.',
            steps: [
              R`\(E(X)=0(0.3)+1(0.3)+2(0.2)+3(0.2)=0+0.3+0.4+0.6=1.3\).`,
              R`Definition: deviations −1.3, −0.3, 0.7, 1.7; squares 1.69, 0.09, 0.49, 2.89.`,
              R`Weighted: \(1.69(0.3)+0.09(0.3)+0.49(0.2)+2.89(0.2)=0.507+0.027+0.098+0.578=1.21\).`,
              R`Shortcut: \(E(X^2)=0+0.3+0.8+1.8=2.9\); \(2.9-1.3^2=2.9-1.69=1.21\). ✓`,
              R`\(sd(X)=\sqrt{1.21}=1.1\).`
            ],
            answer: 'E(X) = 1.3, Var(X) = 1.21, sd(X) = 1.1.',
            logic: R`<p>The shortcut is usually faster. Remember \(E(X^2)\neq[E(X)]^2\): squaring first and averaging second gives a bigger number, and the difference is exactly the variance.</p>` },
          { lvl: 3, title: 'Linear transformation and a continuous case (exam style)',
            q: R`(a) With X as above (E = 1.3, Var = 1.21), let Y = 3X + 2. Find E(Y), Var(Y), sd(Y). (b) X has PDF \(f(x)=2x\) on (0, 1). Find E(X) and Var(X).`,
            ask: 'Rules for a + bX, then integrals for a continuous X.',
            given: ['E(X) = 1.3, Var(X) = 1.21.', R`\(f(x)=2x\) on (0, 1).`],
            find: R`E(Y), Var(Y), sd(Y); E(X), Var(X) of the continuous variable.`,
            method: R`(a) \(E(a+bX)=a+bE(X)\), \(Var(a+bX)=b^2Var(X)\). (b) \(E(X)=\int xf(x)dx\), \(E(X^2)=\int x^2f(x)dx\).`,
            why: '(a) Avoids recomputing the whole table. (b) Continuous ⇒ integrals.',
            spot: R`“Y = a + bX”, a change of units (e.g. yuan → dollars), or a density formula.`,
            steps: [
              R`(a) \(E(Y)=2+3(1.3)=5.9\).`,
              R`\(Var(Y)=3^2(1.21)=9(1.21)=10.89\). The +2 does not affect spread.`,
              R`\(sd(Y)=\sqrt{10.89}=3.3=3\times1.1\).`,
              R`(b) \(E(X)=\int_0^1x\cdot2x\,dx=\int_0^1 2x^2dx=2/3\).`,
              R`\(E(X^2)=\int_0^1x^2\cdot2x\,dx=\int_0^12x^3dx=2/4=1/2\).`,
              R`\(Var(X)=1/2-(2/3)^2=1/2-4/9=1/18=0.0556\).`
            ],
            answer: R`(a) E(Y) = 5.9, Var(Y) = 10.89, sd(Y) = 3.3. (b) E(X) = 2/3, Var(X) = 1/18 ≈ 0.056.`,
            logic: R`<p>Units changes are linear transformations: converting a wage from yuan to thousand yuan divides the mean and SD by 1000 and the variance by 1000². The same rule explains how rescaling variables changes regression coefficients (Chapter 7).</p>` }
        ],
        mistakes: [
          [R`Writing \(Var(a+bX)=b\,Var(X)\) or \(a+b^2Var(X)\).`, 'Mixing up the rules for E and Var.', 'Constants added disappear; multipliers come out squared.'],
          [R`Computing \(E(X^2)\) as \([E(X)]^2\).`, 'Notation looks similar.', 'Square each value first, then take the weighted average.'],
          ['Forgetting to weight by probabilities.', 'Taking a simple average of possible values.', 'E(X) = Σ x·P(x), not Σ x / k.']
        ],
        confuse: [
          [R`\(E(X^2)\)`, R`\([E(X)]^2\)`, 'Their difference is Var(X) ≥ 0, so E(X²) ≥ [E(X)]².'],
          ['Sample mean x̄ (Chapter 2)', 'Expected value E(X)', 'Average of observed data vs probability-weighted average of a random variable (a constant).'],
          ['Var(X + c) = Var(X)', 'Var(cX) = c²Var(X)', 'Shifting vs scaling.']
        ],
        tips: [
          R`Use the shortcut \(Var=E(X^2)-\mu^2\) and check with the definition if time allows.`,
          R`For a 0/1 variable with P(1) = p: E = p and Var = p(1 − p). Very common in exams.`,
          'Units questions (thousands, percent, cents) are linear transformations.'
        ],
        practice: [
          { lvl: 1, type: 'num', q: 'X takes 1 and 5 with probabilities 0.75 and 0.25. Find E(X).', answer: 2, hint: 'Σ x·P(x).', wrong: [[3, 'That is the simple average of 1 and 5; weight by the probabilities.']], sol: '1(0.75) + 5(0.25) = 0.75 + 1.25 = 2.' },
          { lvl: 1, type: 'num', q: 'E(X) = 4. Find E(2X + 3).', answer: 11, hint: 'a + bE(X).', sol: '3 + 2(4) = 11.' },
          { lvl: 1, type: 'num', q: 'Var(X) = 5. Find Var(X + 100).', answer: 5, hint: 'Adding a constant does not change spread.', sol: 'Var(X + c) = Var(X) = 5.' },
          { lvl: 2, type: 'num', q: 'X takes 0, 1, 2 with probabilities 0.5, 0.3, 0.2. Find Var(X).', answer: 0.61, tol: 0.005, hint: 'E(X) = 0.7, E(X²) = 1.1.', wrong: [[1.1, 'That is E(X²). Subtract μ² = 0.49.']], sol: R`E(X) = 0.3 + 0.4 = 0.7; E(X²) = 0.3 + 0.8 = 1.1; Var = 1.1 − 0.49 = 0.61.` },
          { lvl: 2, type: 'num', q: 'A 0/1 variable has P(X = 1) = 0.88. Find Var(X).', answer: 0.1056, tol: 0.0005, hint: 'p(1 − p).', sol: '0.88 × 0.12 = 0.1056 (the employment variable of Course Work 1).' },
          { lvl: 2, type: 'num', q: 'Var(X) = 4. Find Var(−3X + 7).', answer: 36, hint: 'b² with b = −3.', wrong: [[-12, 'Variance is never negative: square the multiplier.'], [12, 'Square the multiplier: (−3)² = 9.']], sol: '(−3)²·4 = 9·4 = 36.' },
          { lvl: 3, type: 'num', q: 'A wage W has mean 6,000 yuan and SD 1,500 yuan. Measured in thousand yuan, what is its SD?', answer: 1.5, hint: 'W/1000: the SD is divided by 1000.', sol: '1500/1000 = 1.5 thousand yuan.' },
          { lvl: 3, type: 'num', q: R`X uniform on (0, 2), \(f(x)=0.5\). Find Var(X) (3 decimals).`, answer: 0.333, tol: 0.003, hint: R`E(X) = 1, \(E(X^2)=\int_0^2x^2(0.5)dx\).`, sol: R`\(E(X^2)=0.5\cdot8/3=4/3\); Var = 4/3 − 1 = 1/3 ≈ 0.333.` },
          { lvl: 3, type: 'tf', q: R`For any random variable, \(E(X^2)\ge[E(X)]^2\).`, answer: true, why: 'Their difference is the variance, which is never negative.', sol: R`True: \(E(X^2)-[E(X)]^2=Var(X)\ge0\).` }
        ],
        take: [
          R`\(E(X)=\sum xP(x)\) or \(\int xf(x)dx\): a probability-weighted average (a constant).`,
          R`\(Var(X)=E[(X-\mu)^2]=E(X^2)-\mu^2\).`,
          R`\(E(a+bX)=a+bE(X)\); \(Var(a+bX)=b^2Var(X)\); sd scales by |b|.`,
          'Binary X: E = p, Var = p(1 − p).'
        ]
      },
      {
        id: 'cond', title: 'Conditional distributions, conditional expectation and the LIE', secs: ['cond', 'lie'],
        formulas: ['Conditional probability', 'Conditional expectation', 'Law of iterated expectations'],
        intro: R`<h4>What is it?</h4>
<p>A <b>conditional distribution</b> describes Y <em>within a subgroup</em>: among urban households only, what share has broadband? The <b>conditional expectation</b> \(E(Y\mid X=x)\) is the average of Y in that subgroup. That is exactly the CEF of Chapter 1.</p>
<h4>Why do we need it?</h4>
<p>Regression <em>is</em> a model of \(E(y\mid x)\). Every regression coefficient compares conditional averages: how average wages differ by schooling, how average test scores differ by class size.</p>
<h4>How does it work?</h4>
<ol><li><b>Zoom into the subgroup.</b> Keep only the row X = x of the joint table.</li><li><b>Rescale it so it adds to 1:</b> divide by the row total \(P(X=x)\). That is the conditional probability \(P(Y=y\mid X=x)=P(Y=y,X=x)/P(X=x)\).</li><li><b>Average Y</b> using these conditional probabilities: \(E(Y\mid X=x)=\sum y\,P(Y=y\mid X=x)\).</li><li>The <b>law of iterated expectations (LIE)</b> puts the subgroups back together: the overall average is the weighted average of subgroup averages, weighted by the subgroup sizes. \(E(Y)=\sum_x E(Y\mid X=x)P(X=x)\).</li></ol>
<div class="analogy"><b>Analogy.</b> A school’s overall average mark = (average of class A × share of students in A) + (average of class B × share in B). That is the LIE.</div>
<h4>Connection</h4>
<p>The LIE is how the assumption \(E(u\mid x)=0\) implies \(E(u)=0\) and \(Cov(x,u)=0\), the two conditions that define OLS (Chapter 5).</p>`,
        terms: [
          ['Joint probability P(X = x, Y = y)', 'Probability that both happen; a cell of the joint table.'],
          ['Marginal probability P(X = x)', 'Probability of one variable alone; a row or column total.'],
          ['Conditional probability P(Y = y | X = x)', 'Probability of Y = y within the subgroup X = x.'],
          ['Conditional expectation E(Y | X = x)', 'Average of Y within the subgroup X = x.'],
          ['Law of iterated expectations', 'E(Y) = E[E(Y | X)]: the average of subgroup averages, weighted by subgroup probabilities.']
        ],
        examples: [
          { lvl: 1, title: 'A conditional probability from the joint table',
            q: R`Using the chapter table, find the share of urban households with broadband, \(P(Y=1\mid X=1)\), and the share of rural ones, \(P(Y=1\mid X=0)\).`,
            ask: 'Probability of Y = 1 within each subgroup.',
            given: [R`\(P(X=1,Y=1)=0.54\), \(P(X=1)=0.60\).`, R`\(P(X=0,Y=1)=0.25\), \(P(X=0)=0.40\).`],
            find: 'Two conditional probabilities.',
            method: R`\(P(Y=y\mid X=x)=P(Y=y,X=x)/P(X=x)\).`,
            why: 'Divide the cell by its row total to rescale the subgroup to 1.',
            spot: '“Among…”, “given that…”, “of those who…”.',
            steps: [R`Urban: \(0.54/0.60=0.90\).`, R`Rural: \(0.25/0.40=0.625\).`],
            answer: '90% of urban and 62.5% of rural households have broadband.',
            logic: R`<p>Do not confuse \(P(X=1,Y=1)=0.54\) (54% of <em>all</em> households are urban with broadband) with \(P(Y=1\mid X=1)=0.90\) (90% <em>of urban</em> households have broadband). The denominator decides who “all” refers to.</p>` },
          { lvl: 2, title: 'Conditional expectation with three values',
            q: R`Y = number of cars per household, X = 1 urban, 0 rural. Joint probabilities: X = 0: Y = 0 (0.20), Y = 1 (0.15), Y = 2 (0.05). X = 1: Y = 0 (0.06), Y = 1 (0.30), Y = 2 (0.24). Find \(E(Y\mid X=0)\) and \(E(Y\mid X=1)\).`,
            ask: 'The average number of cars in each subgroup.',
            given: ['Six joint probabilities.'],
            find: 'Two conditional means.',
            method: R`Conditional probabilities (divide by the row total), then \(\sum y\,P(y\mid x)\).`,
            why: 'Conditional mean = mean of the conditional distribution.',
            spot: R`“Expected/average Y for those with X = …”.`,
            steps: [
              R`Row totals: \(P(X=0)=0.20+0.15+0.05=0.40\); \(P(X=1)=0.06+0.30+0.24=0.60\).`,
              R`Rural conditional probabilities: 0.5, 0.375, 0.125. \(E(Y\mid X=0)=0(0.5)+1(0.375)+2(0.125)=0.625\).`,
              R`Urban conditional probabilities: 0.1, 0.5, 0.4. \(E(Y\mid X=1)=0(0.1)+1(0.5)+2(0.4)=1.3\).`,
              R`Shortcut: \(E(Y\mid X=x)=\sum y\,P(x,y)/P(x)\): rural \((0.15+0.10)/0.40=0.625\), urban \((0.30+0.48)/0.60=1.3\).`
            ],
            answer: R`\(E(Y\mid X=0)=0.625\), \(E(Y\mid X=1)=1.3\) cars.`,
            logic: R`<p>The conditional mean changes with X, so X helps predict Y. A regression of Y on X would have slope \(1.3-0.625=0.675\): the difference in conditional means, exactly as dummy-variable regressions work in Chapter 8.</p>` },
          { lvl: 3, title: 'Law of iterated expectations (exam style)',
            q: R`(a) Using the car example, verify \(E(Y)=E[E(Y\mid X)]\). (b) In a firm, the average wage is 20 for men and 16 for women, and 40% of workers are women. Find the overall average wage. (c) Explain why \(E(u\mid x)=0\) implies \(E(u)=0\).`,
            ask: 'Apply and interpret the LIE.',
            given: ['Conditional means 0.625, 1.3 with P(X = 0) = 0.4, P(X = 1) = 0.6.', 'Wages 20 (men), 16 (women); women share 0.4.'],
            find: 'E(Y) two ways; the overall wage; a short proof.',
            method: R`\(E(Y)=\sum_x E(Y\mid X=x)P(X=x)\).`,
            why: 'The LIE rebuilds the overall average from subgroup averages.',
            spot: 'Given group averages and group shares, asked for the overall average; or “show that E(u) = 0”.',
            steps: [
              R`(a) LIE: \(0.625(0.4)+1.3(0.6)=0.25+0.78=1.03\).`,
              R`Direct: \(P(Y=1)=0.15+0.30=0.45\), \(P(Y=2)=0.05+0.24=0.29\) ⇒ \(E(Y)=0.45+2(0.29)=1.03\). ✓`,
              R`(b) \(E(wage)=20(0.6)+16(0.4)=12+6.4=18.4\). Not the simple average 18, because the groups differ in size.`,
              R`(c) \(E(u)=E[E(u\mid x)]=E[0]=0\). If the average of u is zero in every subgroup, it is zero overall.`
            ],
            answer: '(a) E(Y) = 1.03 both ways. (b) 18.4. (c) E(u) = E[E(u | x)] = E[0] = 0.',
            logic: R`<p>The LIE is a weighted average. The weights are the subgroup probabilities, never equal weights unless the groups are equal in size. In Chapter 5, the same one-line argument shows that \(E(u\mid x)=0\) gives both \(E(u)=0\) and \(E(xu)=0\), the equations that OLS solves.</p>` }
        ],
        mistakes: [
          ['Dividing by the column total instead of the row total (or vice versa).', 'Tables have two directions.', R`For \(P(Y\mid X=x)\) the condition is on X, so divide by P(X = x).`],
          ['Confusing P(Y = 1 | X = 1) with P(X = 1 | Y = 1).', 'Both use the same cell.', 'The condition after “|” decides the denominator.'],
          ['Averaging conditional means with equal weights.', 'It looks fair.', 'Weight by P(X = x): bigger groups count more.']
        ],
        confuse: [
          ['Joint P(X = x, Y = y)', 'Conditional P(Y = y | X = x)', 'Share of everyone vs share within the subgroup.'],
          ['P(Y | X)', 'P(X | Y)', 'Different denominators: P(X) vs P(Y).'],
          ['E(Y)', 'E(Y | X = x)', 'Overall average vs subgroup average (a number for each x).']
        ],
        tips: [
          'Write the joint table with row and column totals before anything else.',
          'Binary Y: E(Y | X = x) = P(Y = 1 | X = x).',
          'LIE check: compute E(Y) both directly and through conditional means. Matching numbers confirm your work.',
          'Course Work 1 (in-class exercise) is exactly this topic: practise it.'
        ],
        practice: [
          { lvl: 1, type: 'num', q: R`P(X = 1, Y = 1) = 0.3 and P(X = 1) = 0.5. Find P(Y = 1 | X = 1).`, answer: 0.6, hint: 'Joint ÷ marginal of the conditioning variable.', sol: '0.3/0.5 = 0.6.' },
          { lvl: 1, type: 'num', q: 'Chapter table: find P(Y = 0 | X = 0).', answer: 0.375, hint: '0.15 / 0.40.', sol: '0.15/0.40 = 0.375.' },
          { lvl: 1, type: 'tf', q: 'For a 0/1 variable Y, E(Y | X = x) = P(Y = 1 | X = x).', answer: true, why: '0·P(0 | x) + 1·P(1 | x) = P(1 | x).', sol: 'True.' },
          { lvl: 2, type: 'num', q: 'Chapter table: find P(X = 1 | Y = 1) (4 decimals).', answer: 0.6835, tol: 0.001, hint: 'Now condition on Y: divide by P(Y = 1) = 0.79.', wrong: [[0.9, 'That is P(Y = 1 | X = 1). Here the condition is on Y.']], sol: '0.54/0.79 = 0.6835.' },
          { lvl: 2, type: 'num', q: R`Average test score is 70 in small classes and 64 in large classes; 30% of pupils are in small classes. Find the overall average.`, answer: 65.8, hint: 'Weight by group shares.', wrong: [[67, 'That is the unweighted average. Weight by 0.3 and 0.7.']], sol: '70(0.3) + 64(0.7) = 21 + 44.8 = 65.8.' },
          { lvl: 2, type: 'num', q: R`Car example: find \(E(Y^2\mid X=1)\).`, answer: 2.1, hint: 'Conditional probabilities 0.1, 0.5, 0.4 for Y = 0, 1, 2.', sol: '0(0.1) + 1(0.5) + 4(0.4) = 2.1.' },
          { lvl: 3, type: 'num', q: R`Car example: find \(Var(Y\mid X=1)\).`, answer: 0.41, hint: R`\(E(Y^2\mid X=1)-[E(Y\mid X=1)]^2\).`, sol: R`\(2.1-1.3^2=2.1-1.69=0.41\).` },
          { lvl: 3, type: 'num', q: R`Course Work 1: E(Y | X = 0) = 0.8961, E(Y | X = 1) = 0.8313, P(X = 1) = 0.249. Compute E(Y) (2 decimals).`, answer: 0.88, tol: 0.003, hint: 'LIE with P(X = 0) = 0.751.', sol: '0.8961(0.751) + 0.8313(0.249) = 0.673 + 0.207 = 0.88.' },
          { lvl: 3, type: 'mcq', q: R`If \(E(u\mid x)=0\), which statement follows from the LIE?`, options: [R`\(E(u)=0\) and \(Cov(x,u)=0\)`, 'u is always zero', R`\(Var(u)=0\)`, 'x and u are perfectly correlated'], answer: 0, why: [R`Correct: \(E(u)=E[E(u\mid x)]=0\) and \(E(xu)=E[xE(u\mid x)]=0\).`, 'Only its conditional mean is zero; u itself varies.', 'Nothing is implied about the variance.', 'The opposite: they are uncorrelated.'], sol: 'This is how the zero conditional mean assumption delivers the OLS moment conditions.' }
        ],
        take: [
          R`\(P(Y=y\mid X=x)=P(Y=y,X=x)/P(X=x)\): divide by the total of the subgroup you condition on.`,
          R`\(E(Y\mid X=x)\) = average of Y within the subgroup; regression models it.`,
          R`LIE: \(E(Y)=\sum_xE(Y\mid X=x)P(X=x)\): a weighted average of subgroup averages.`,
          R`\(E(u\mid x)=0\Rightarrow E(u)=0\) and \(Cov(x,u)=0\).`
        ]
      },
      {
        id: 'cov', title: 'Independence, covariance and correlation', secs: ['indep', 'cov', 'causal'],
        formulas: ['Covariance shortcut', 'Correlation', 'Scaling covariance'],
        intro: R`<h4>What is it?</h4>
<p><b>Independence</b> means that knowing X tells you nothing about Y. <b>Covariance</b> measures whether X and Y tend to be above their means <em>at the same time</em> (positive), or one above while the other is below (negative). <b>Correlation</b> is covariance rescaled to lie between −1 and +1, so it has no units.</p>
<h4>Why do we need them?</h4>
<p>Regression slopes are built from covariances: \(\hat\beta_1=\widehat{Cov}(x,y)/\widehat{Var}(x)\) (Chapter 5). Omitted variable bias depends on the correlation between an included and an omitted variable (Chapter 6). And the exam’s key concept #1 asks you to separate correlation from causality.</p>
<h4>How does it work?</h4>
<ol><li><b>Independence check:</b> is \(P(X=x,Y=y)=P(X=x)P(Y=y)\) in every cell? Equivalently, are all conditional distributions equal to the marginal?</li><li><b>Covariance:</b> \(Cov(X,Y)=E[(X-\mu_X)(Y-\mu_Y)]=E(XY)-E(X)E(Y)\). Units: units of X × units of Y. That is why its size is hard to interpret.</li><li><b>Correlation:</b> divide by both SDs: \(\rho=Cov/(sd_X\,sd_Y)\). Unit-free, between −1 and 1; ±1 means an exact straight line.</li></ol>
<p><b>Two big warnings.</b> (1) Independent ⇒ uncorrelated, but <b>uncorrelated does not imply independent</b>: correlation only detects <em>straight-line</em> relationships (e.g. Y = X² can have zero correlation with X). (2) Correlation ≠ causation (Topic 1.3).</p>
<div class="analogy"><b>Analogy.</b> Covariance is like measuring how two dancers move together, but in different units (one in metres, one in feet). Correlation converts both to the same scale so you can say “they move together 80% in step”.</div>`,
        terms: [
          ['Independence', 'P(X = x, Y = y) = P(X = x)P(Y = y) for all x, y: no information flows between X and Y.'],
          ['Covariance', 'Average product of deviations from the means; sign shows the direction of linear co-movement.'],
          ['Correlation ρ', 'Covariance divided by the product of SDs; unit-free, −1 ≤ ρ ≤ 1.'],
          ['Uncorrelated', 'Cov(X, Y) = 0: no linear relationship.'],
          ['Spurious correlation', 'Correlation mistakenly read as causation.']
        ],
        examples: [
          { lvl: 1, title: 'Covariance and correlation from moments',
            q: R`E(XY) = 10, E(X) = 2, E(Y) = 4, Var(X) = 4, Var(Y) = 9. Find Cov(X, Y) and ρ.`,
            ask: 'The covariance and the correlation.',
            given: ['The moments listed.'],
            find: 'Cov and ρ.',
            method: R`\(Cov=E(XY)-E(X)E(Y)\); \(\rho=Cov/\sqrt{Var(X)Var(Y)}\).`,
            why: 'The shortcut uses exactly the moments given.',
            spot: 'Questions giving E(XY) and the means.',
            steps: [R`\(Cov=10-2(4)=2\).`, R`\(\sqrt{4\times9}=6\).`, R`\(\rho=2/6=0.333\).`],
            answer: 'Cov = 2, ρ = 0.33 (weak-to-moderate positive linear association).',
            logic: R`<p>The covariance 2 on its own says only “positive”. The correlation tells you the strength on a fixed scale.</p>` },
          { lvl: 2, title: 'Independence, covariance and correlation from the chapter table',
            q: R`Using the urban/broadband table: (a) are X and Y independent? (b) Cov(X, Y)? (c) ρ?`,
            ask: 'Check independence and measure linear association for two 0/1 variables.',
            given: ['Joint table with P(X = 1) = 0.60, P(Y = 1) = 0.79, P(X = 1, Y = 1) = 0.54.'],
            find: 'Independence verdict, Cov, ρ.',
            method: R`Independence: compare a cell with the product of its marginals. Cov via \(E(XY)-E(X)E(Y)\). Binary variances p(1 − p).`,
            why: R`For 0/1 variables \(E(XY)=P(X=1,Y=1)\) because XY = 1 only when both are 1.`,
            spot: 'A 2×2 joint table and “are they independent?”, “compute the covariance”.',
            steps: [
              R`(a) \(P(X=1)P(Y=1)=0.60\times0.79=0.474\neq0.54\) ⇒ <b>not independent</b>.`,
              R`(b) \(E(XY)=0.54\); \(E(X)E(Y)=0.474\); \(Cov=0.54-0.474=0.066\).`,
              R`(c) \(Var(X)=0.6(0.4)=0.24\); \(Var(Y)=0.79(0.21)=0.1659\); \(\sqrt{0.24\times0.1659}=\sqrt{0.03982}=0.1995\).`,
              R`\(\rho=0.066/0.1995=0.331\).`
            ],
            answer: 'Not independent; Cov = 0.066; ρ ≈ 0.33.',
            logic: R`<p>One failing cell is enough to reject independence. The positive covariance matches the conditional probabilities (90% vs 62.5%): urban households are more likely to have broadband. Being urban may not <em>cause</em> broadband by itself, though: income could drive both.</p>` },
          { lvl: 3, title: 'Uncorrelated but dependent, and rescaling (exam style)',
            q: R`(a) X takes −1, 0, 1 with probability 1/3 each, and Y = X². Show Cov(X, Y) = 0 but X and Y are not independent. (b) If Cov(X, Y) = 3, find Cov(2X + 1, −3Y + 5) and say what happens to the correlation.`,
            ask: 'The gap between zero correlation and independence; how linear transformations change covariance.',
            given: ['The distribution of X; Y = X².', 'Cov(X, Y) = 3.'],
            find: 'Cov in (a), an independence check, Cov in (b), the effect on ρ.',
            method: R`Covariance shortcut; independence via conditional probabilities; \(Cov(aX+b,cY+d)=ac\,Cov(X,Y)\).`,
            why: '(a) A non-linear relationship can hide from covariance. (b) Constants drop out; multipliers multiply.',
            spot: R`“Does zero correlation imply independence?”, “Y = X²”, “Cov(aX + b, cY + d)”.`,
            steps: [
              R`(a) \(E(X)=(-1+0+1)/3=0\). \(XY=X^3\) takes −1, 0, 1 ⇒ \(E(XY)=0\).`,
              R`\(Cov=E(XY)-E(X)E(Y)=0-0\cdot E(Y)=0\): uncorrelated.`,
              R`But \(P(Y=1\mid X=1)=1\) while \(P(Y=1)=2/3\). Knowing X tells you Y exactly ⇒ <b>not independent</b>.`,
              R`(b) \(Cov(2X+1,-3Y+5)=(2)(-3)(3)=-18\).`,
              R`Correlation: SDs scale by 2 and 3, so \(\rho\) keeps its size and only flips sign (because −3 &lt; 0).`
            ],
            answer: '(a) Cov = 0, yet Y is a function of X (dependent). (b) Cov = −18; |ρ| unchanged, sign reversed.',
            logic: R`<p>Correlation only measures <em>linear</em> association. Here the relationship is a perfect U-shape, which a straight line cannot capture. Hence: independent ⇒ uncorrelated, but not the reverse. Correlation is unit-free, which is why rescaling cannot change its size.</p>` }
        ],
        mistakes: [
          ['Saying “uncorrelated, therefore independent”.', 'Both sound like “unrelated”.', 'Zero correlation rules out only straight-line relationships.'],
          ['Comparing covariances across variable pairs.', 'Bigger number looks like a stronger relationship.', 'Covariance depends on units; compare correlations instead.'],
          ['Using the wrong independence condition (slide 29 typo).', 'The slide writes P(Y | X) = P(Y)P(X).', 'Correct: joint = product of marginals, or conditional = marginal.'],
          ['Reading a large correlation as causation.', 'See Topic 1.3.', 'Look for confounders.']
        ],
        confuse: [
          ['Independent', 'Uncorrelated', 'Independent ⇒ uncorrelated; uncorrelated ⇏ independent.'],
          ['Covariance', 'Correlation', 'Units of X × Y vs unit-free in [−1, 1].'],
          ['ρ = 0', 'No relationship at all', 'ρ = 0 means no linear relationship; a curved one may exist.'],
          ['Correlation', 'Causation', 'Co-movement vs effect of changing X with others fixed.']
        ],
        tips: [
          'Key concept #1: be ready to explain correlation vs causality AND uncorrelated vs independent, with the Y = X² counter-example.',
          R`For 2×2 tables of 0/1 variables: \(E(XY)=P(1,1)\), \(Var=p(1-p)\).`,
          'Independence fails if even one cell differs from the product of marginals.',
          R`Rescaling: \(Cov(aX+b,cY+d)=ac\,Cov\); correlation keeps its size, sign flips if ac &lt; 0.`
        ],
        practice: [
          { lvl: 1, type: 'num', q: 'E(XY) = 5, E(X) = 1, E(Y) = 2. Find Cov(X, Y).', answer: 3, hint: 'E(XY) − E(X)E(Y).', sol: '5 − 2 = 3.' },
          { lvl: 1, type: 'num', q: 'Cov(X, Y) = 6, sd(X) = 2, sd(Y) = 5. Find ρ.', answer: 0.6, hint: 'Cov / (sd_X sd_Y).', sol: '6/10 = 0.6.' },
          { lvl: 1, type: 'tf', q: 'If X and Y are independent, then Cov(X, Y) = 0.', answer: true, why: 'Independence implies E(XY) = E(X)E(Y).', sol: 'True.' },
          { lvl: 2, type: 'num', q: 'Cov(X, Y) = 4. Find Cov(3X − 2, 0.5Y + 7).', answer: 6, hint: 'a·c·Cov with a = 3, c = 0.5.', sol: '3 × 0.5 × 4 = 6.' },
          { lvl: 2, type: 'mcq', q: 'P(X = 1) = 0.5, P(Y = 1) = 0.4, P(X = 1, Y = 1) = 0.2. X and Y are…', options: ['independent', 'not independent', 'perfectly correlated', 'impossible to judge'], answer: 0, why: ['Correct: 0.5 × 0.4 = 0.2 equals the joint probability (and for 2×2 binary tables one matching cell is enough).', 'The product equals the joint probability.', 'Their covariance is 0.', 'We have enough information.'], sol: 'For two binary variables, P(1, 1) = P(X = 1)P(Y = 1) implies all four cells match, so they are independent.' },
          { lvl: 2, type: 'tf', q: 'A correlation of −0.9 indicates a weaker relationship than a correlation of +0.5.', answer: false, why: 'Strength is |ρ|: 0.9 > 0.5. The sign only shows the direction.', sol: 'False.' },
          { lvl: 3, type: 'num', q: R`Course Work 1 table: P(X = 1, Y = 1) = 0.207, P(X = 1) = 0.249, P(Y = 1) = 0.88. Find Cov(X, Y) (5 decimals).`, answer: -0.01212, tol: 0.00005, hint: 'E(XY) = 0.207.', sol: '0.207 − 0.249 × 0.88 = 0.207 − 0.21912 = −0.01212.' },
          { lvl: 3, type: 'mcq', q: R`X ~ N(0, 1) and Y = X². Which is true?`, options: ['Cov(X, Y) > 0', 'Cov(X, Y) = 0 and X, Y are independent', 'Cov(X, Y) = 0 but X, Y are dependent', 'Cov(X, Y) < 0'], answer: 2, why: ['E(X³) = 0 for a symmetric X, so the covariance is 0.', 'Y is a function of X, so they cannot be independent.', 'Correct: the lecture’s counter-example.', 'The covariance is exactly 0.'], sol: R`\(Cov=E(X^3)-E(X)E(X^2)=0\), but Y is determined by X.` },
          { lvl: 3, type: 'num', q: R`Chapter table: compute ρ(X, Y) (2 decimals).`, answer: 0.33, tol: 0.01, hint: 'Cov = 0.066, Var(X) = 0.24, Var(Y) = 0.1659.', sol: R`\(0.066/\sqrt{0.24\times0.1659}=0.066/0.1995=0.33\).` }
        ],
        take: [
          'Independence: joint = product of marginals (every cell). It implies zero covariance.',
          R`\(Cov(X,Y)=E(XY)-E(X)E(Y)\); \(\rho=Cov/(sd_Xsd_Y)\in[-1,1]\).`,
          'Zero correlation = no linear relationship, not no relationship (Y = X²).',
          R`\(Cov(aX+b,cY+d)=ac\,Cov(X,Y)\); |ρ| is unaffected by rescaling.`,
          'Correlation ≠ causation (key concept #1).'
        ]
      },
      {
        id: 'lin', title: 'Linear combinations of random variables', secs: ['lin'],
        formulas: ['Variance of a linear combination'],
        intro: R`<h4>What is it?</h4>
<p>A <b>linear combination</b> is a new variable built by adding scaled variables, e.g. \(Z=aX+bY\): a portfolio of two assets, total household income (wife + husband), or the sample mean \(\bar X=\frac1n(X_1+\dots+X_n)\).</p>
<h4>Why do we need it?</h4>
<p>Almost every estimator in econometrics is a linear combination of random variables. The OLS slope is a weighted sum of the y’s, and the sample mean is an equally weighted sum. To know an estimator’s mean and variance, we need these rules.</p>
<h4>How does it work?</h4>
<ul><li><b>Mean:</b> always simple, \(E(aX+bY)=aE(X)+bE(Y)\).</li><li><b>Variance:</b> \(Var(aX+bY)=a^2Var(X)+b^2Var(Y)+2ab\,Cov(X,Y)\). Each variable contributes its own spread (squared weights), plus a term for how they move together.</li><li>If X and Y move together (Cov &gt; 0), their sum varies <em>more</em>; if they move oppositely (Cov &lt; 0), they partly cancel out and the sum varies <em>less</em>. This is diversification.</li><li>If uncorrelated, the cross term disappears. Note: \(Var(X-Y)=Var(X)+Var(Y)\) for independent X, Y. Variances add even for differences.</li></ul>
<div class="analogy"><b>Analogy.</b> Two people carrying a table: if they stumble at the same time (positive covariance) the table shakes a lot; if one stumbles up while the other stumbles down (negative covariance) the shaking cancels.</div>`,
        terms: [
          ['Linear combination', 'aX + bY (+ constants): a weighted sum of random variables.'],
          ['Cross term 2ab·Cov(X, Y)', 'The part of the variance due to X and Y moving together.'],
          ['Diversification', 'Combining variables that do not move perfectly together, so that their variation partly cancels.']
        ],
        examples: [
          { lvl: 1, title: 'Mean and variance of a sum (independent)',
            q: R`E(X) = 1, E(Y) = 2, Var(X) = 4, Var(Y) = 9, X and Y independent. Find E(2X + 3Y) and Var(X + Y).`,
            ask: 'Mean of a combination and variance of a sum.',
            given: ['Means, variances, independence (so Cov = 0).'],
            find: 'E(2X + 3Y), Var(X + Y).',
            method: 'Linearity of E; variance formula with Cov = 0.',
            why: 'Independence removes the cross term.',
            spot: '“Independent”, “uncorrelated”, “sum of …”.',
            steps: [R`\(E(2X+3Y)=2(1)+3(2)=8\).`, R`\(Var(X+Y)=4+9+2(1)(1)(0)=13\).`],
            answer: 'E = 8, Var(X + Y) = 13.',
            logic: R`<p>Variances add for independent variables; standard deviations do not: sd(X + Y) = √13 = 3.61, not 2 + 3 = 5.</p>` },
          { lvl: 2, title: 'A two-asset portfolio',
            q: R`Asset returns: Var(A) = 0.04, Var(B) = 0.09, Cov(A, B) = −0.012. You invest half in each: P = 0.5A + 0.5B. Find Var(P) and sd(P).`,
            ask: 'The risk of the portfolio.',
            given: ['Variances and a negative covariance.', 'Weights 0.5 and 0.5.'],
            find: 'Var(P) and sd(P).',
            method: R`\(Var(aX+bY)=a^2Var(X)+b^2Var(Y)+2abCov\).`,
            why: 'A weighted sum of two correlated variables.',
            spot: '“Portfolio”, “total”, “average of two”, with a covariance or correlation given.',
            steps: [
              R`\(a^2Var(A)=0.25(0.04)=0.01\).`,
              R`\(b^2Var(B)=0.25(0.09)=0.0225\).`,
              R`\(2ab\,Cov=2(0.5)(0.5)(-0.012)=-0.006\).`,
              R`\(Var(P)=0.01+0.0225-0.006=0.0265\); \(sd(P)=\sqrt{0.0265}=0.163\).`
            ],
            answer: 'Var(P) = 0.0265, sd(P) ≈ 0.163 (16.3%).',
            logic: R`<p>sd(A) = 0.2 and sd(B) = 0.3, yet the portfolio’s sd is only 0.163, lower than either half-weighted average (0.25). The negative covariance makes the assets partly offset each other.</p>` },
          { lvl: 3, title: 'Sums, differences and a three-term combination (exam style)',
            q: R`Var(X) = 4, Var(Y) = 9, Corr(X, Y) = 0.5. Find (a) Cov(X, Y), (b) Var(X + Y), (c) Var(X − Y), (d) Var(3X − 2Y + 5). (e) If \(X_1, X_2\) are independent with variance σ², what is \(Var\big((X_1+X_2)/2\big)\)?`,
            ask: 'Covariance from a correlation, then several variances.',
            given: ['Variances, correlation 0.5.', 'Two independent draws with common variance σ².'],
            find: 'Five values.',
            method: R`\(Cov=\rho\,sd_Xsd_Y\); then the linear-combination formula.`,
            why: 'Every part is a special case of one formula.',
            spot: 'Correlation given instead of covariance: convert first.',
            steps: [
              R`(a) \(Cov=0.5\times2\times3=3\).`,
              R`(b) \(Var(X+Y)=4+9+2(3)=19\).`,
              R`(c) \(Var(X-Y)=4+9-2(3)=7\). Here a = 1, b = −1, so the cross term is \(2(1)(-1)(3)=-6\).`,
              R`(d) \(9(4)+4(9)+2(3)(-2)(3)=36+36-36=36\). The +5 does not matter.`,
              R`(e) \(Var\big(\tfrac12X_1+\tfrac12X_2\big)=\tfrac14\sigma^2+\tfrac14\sigma^2+0=\sigma^2/2\).`
            ],
            answer: '(a) 3; (b) 19; (c) 7; (d) 36; (e) σ²/2.',
            logic: R`<p>Part (e) is the seed of Chapter 4: averaging n independent draws gives \(Var(\bar X)=\sigma^2/n\). The same formula, applied with OLS weights, gives the variance of \(\hat\beta_1\) in Chapter 5.</p>` }
        ],
        mistakes: [
          ['Forgetting the cross term 2ab·Cov.', 'Treating all variables as independent.', 'Include it unless the variables are uncorrelated.'],
          [R`Writing \(Var(X-Y)=Var(X)-Var(Y)\).`, 'Pattern-matching on the minus sign.', R`Weights are squared: \((-1)^2=1\), so variances add; only the covariance term changes sign.`],
          ['Not squaring the weights.', 'Copying E-rules into Var.', R`\(Var(aX)=a^2Var(X)\).`],
          ['Using a correlation where a covariance is needed.', 'Both describe co-movement.', 'Convert: Cov = ρ·sd_X·sd_Y.']
        ],
        confuse: [
          ['E(aX + bY)', 'Var(aX + bY)', 'Weights enter linearly vs squared, plus a covariance term.'],
          ['Var(X + Y)', 'Var(X − Y)', 'Same except the covariance term has opposite signs.'],
          ['Variances add (independent)', 'SDs add', 'Only variances add; SDs never simply add.']
        ],
        tips: [
          'Write a, b, Var(X), Var(Y), Cov clearly before plugging in. Signs cause most errors.',
          'Constants added at the end never affect the variance.',
          R`Three variables: add \(c^2Var(Z)\) and the cross terms 2bc·Cov(Y, Z), 2ca·Cov(Z, X).`
        ],
        practice: [
          { lvl: 1, type: 'num', q: 'E(X) = 3, E(Y) = 5. Find E(4X − Y).', answer: 7, hint: 'Linearity.', sol: '12 − 5 = 7.' },
          { lvl: 1, type: 'num', q: 'X, Y independent with Var(X) = 2, Var(Y) = 3. Find Var(X − Y).', answer: 5, hint: 'Variances add, even for a difference.', wrong: [[-1, 'Variances never subtract: (−1)² = 1.']], sol: '2 + 3 = 5.' },
          { lvl: 1, type: 'num', q: 'Var(X) = 1, Var(Y) = 1, Cov = 0.5. Find Var(X + Y).', answer: 3, hint: '1 + 1 + 2(0.5).', sol: '3.' },
          { lvl: 2, type: 'num', q: 'Var(X) = 4, Var(Y) = 1, Cov = −1. Find Var(2X + 3Y).', answer: 13, hint: 'a = 2, b = 3.', sol: '4(4) + 9(1) + 2(2)(3)(−1) = 16 + 9 − 12 = 13.' },
          { lvl: 2, type: 'num', q: 'Var(X) = 9, Var(Y) = 16, ρ = −0.25. Find Var(X + Y).', answer: 19, hint: 'Cov = ρ·3·4 = −3.', sol: '9 + 16 + 2(−3) = 19.' },
          { lvl: 2, type: 'tf', q: 'Combining two assets with negatively correlated returns reduces the variance of the portfolio relative to the case of zero correlation.', answer: true, why: 'The cross term 2ab·Cov is negative.', sol: 'True: this is diversification.' },
          { lvl: 3, type: 'num', q: R`Var(X) = 4, Var(Y) = 9, Corr = 0.5. Find Var(3X − 2Y + 5).`, answer: 36, hint: 'Cov = 3; cross term 2(3)(−2)(3).', wrong: [[108, 'The cross term has a minus sign because b = −2: 36 + 36 − 36.']], sol: '36 + 36 − 36 = 36.' },
          { lvl: 3, type: 'num', q: R`\(X_1,X_2,X_3\) independent, each with variance 12. Find \(Var\big((X_1+X_2+X_3)/3\big)\).`, answer: 4, hint: 'Weights 1/3 each, squared.', sol: R`\(3\times\tfrac19\times12=4=\sigma^2/n\).` },
          { lvl: 3, type: 'num', q: R`Var(X) = Var(Y) = 1. For what Cov(X, Y) is Var(X − Y) = 0?`, answer: 1, hint: 'Var(X − Y) = 2 − 2Cov.', sol: R`\(2-2Cov=0\Rightarrow Cov=1\): perfect correlation, X = Y + constant.` }
        ],
        take: [
          R`\(E(aX+bY)=aE(X)+bE(Y)\) always.`,
          R`\(Var(aX+bY)=a^2Var(X)+b^2Var(Y)+2ab\,Cov(X,Y)\).`,
          'Uncorrelated ⇒ the cross term vanishes; variances add even for differences.',
          R`Average of n independent draws: variance \(\sigma^2/n\) (Chapter 4).`
        ]
      }
    ]
  };

  /* ================================================================ FORMULA GUIDES ch1–3 */
  G.ch1 = {
    'Conditional expectation function': {
      sym: [['Y_i', 'outcome of person i (here earnings)'], ['X_i', 'explanatory variable of person i (years of schooling)'], [R`E[Y_i\mid X_i]`, 'average outcome among all people with the same X as person i'], ['u_i', 'error term: how far person i is from their group average (all other influences)']],
      logic: R`<p>Any outcome can be split into a part X predicts on average plus a leftover. Because the leftover is measured from the group’s own average, it averages to zero within every group: \(E(u\mid X)=0\) holds automatically for the CEF error.</p>`,
      use: 'To describe how the average of Y changes with X, and to define the error term.',
      dont: 'Not as a prediction of an individual’s exact Y, and not as proof of causality.',
      mistakes: ['Reading E[Y | X] as one person’s value.', 'Assuming u is small: it can be large; it only averages to zero.'],
      spot: '“Write the CEF”, “what does u contain?”, “average earnings given schooling”.',
      compare: R`The CEF is the population object; a regression line is a (linear) model of it; an estimated line \(\hat y\) is its sample estimate.`
    },
    'Linear model of earnings': {
      sym: [[R`\text{Earnings}`, 'the outcome, e.g. monthly earnings'], [R`\text{education}`, 'years of schooling'], [R`\beta_0`, 'intercept: line’s value at zero schooling'], [R`\beta_1`, 'slope: change in average earnings per extra year (the return to education)'], ['u', 'all other factors affecting earnings']],
      logic: R`<p>Assumes the CEF is a straight line, so each extra year adds the same amount \(\beta_1\) to average earnings. Taking the conditional mean of both sides gives \(E(\text{Earnings}\mid educ)=\beta_0+\beta_1educ\) if \(E(u\mid educ)=0\).</p>`,
      use: 'When the change in average Y per unit of X is roughly constant; to interpret slopes and predict averages.',
      dont: 'Do not interpret β₀ outside the data range; do not call β₁ causal unless u is unrelated to education.',
      mistakes: ['Interpreting β₁ without units.', 'Forgetting “on average”.', 'Reading a negative intercept literally.'],
      spot: '“Interpret β₁”, “return to education”, “predict average earnings”.'
    }
  };
  G.ch2 = {
    'Population variance': {
      sym: [[R`\sigma^2`, 'population variance'], ['N', 'number of items in the whole population'], ['x_i', 'value of item i'], [R`\mu`, 'population mean'], [R`\sum_{i=1}^{N}`, 'add over all N items']],
      logic: R`<p>Measure each item’s distance from the centre, square it (so negatives don’t cancel and big gaps count more), and average. Because μ is the true mean, no correction is needed: divide by N.</p>`,
      use: 'When you have the entire population (every item of interest).',
      dont: 'Not for a sample: it would underestimate the spread. Use s² instead.',
      mistakes: ['Using it for sample data.', 'Forgetting to square.', 'Reporting σ² when σ is asked.'],
      spot: '“The population is…”, “treat these values as the population”.',
      compare: 'σ² divides by N with the true mean μ; s² divides by n − 1 with the estimated mean x̄.'
    },
    'Sample variance': {
      sym: [['s^2', 'sample variance (estimate of σ²)'], ['n', 'sample size'], [R`\bar x`, 'sample mean'], ['n-1', 'degrees of freedom: n minus the one mean estimated']],
      logic: R`<p>Deviations from \(\bar x\) are slightly too small (x̄ is fitted to these data), so dividing by n would underestimate σ². Dividing by n − 1 makes the estimate right on average: \(E(s^2)=\sigma^2\).</p>`,
      use: 'Whenever the data are a sample used to learn about a population. This is almost always the case in econometrics.',
      dont: 'Not when you truly observe the whole population.',
      mistakes: ['Dividing by n.', 'Using μ instead of x̄.', 'Forgetting the square root when s is asked.'],
      spot: '“A random sample of…”, “estimate the variance/SD”.',
      compare: 'The same degrees-of-freedom logic gives σ̂² = SSR/(n − 2) in simple regression and SSR/(n − k − 1) in multiple regression.'
    },
    'Standard deviations': {
      sym: [[R`\sigma`, 'population SD'], ['s', 'sample SD']],
      logic: R`<p>Variance is in squared units (points²). The square root returns to the original units, so the SD can be read as a “typical distance from the mean”.</p>`,
      use: 'To describe spread in understandable units.',
      dont: 'Do not compare SDs of variables in different units; use the CV.',
      mistakes: ['Adding SDs of independent variables (variances add, SDs do not).'],
      spot: '“Standard deviation”, “typical deviation”, “volatility”.'
    },
    'Shortcut for the sum of squares': {
      sym: [[R`\sum x_i^2`, 'sum of the squared values'], [R`n\bar x^2`, 'n times the squared mean']],
      logic: R`<p>Expanding: \(\sum(x_i-\bar x)^2=\sum x_i^2-2\bar x\sum x_i+n\bar x^2\), and since \(\sum x_i=n\bar x\), the middle term is \(-2n\bar x^2\), leaving \(\sum x_i^2-n\bar x^2\).</p>`,
      use: R`When the question gives \(\sum x\) and \(\sum x^2\) instead of raw data, or to check a hand calculation.`,
      dont: 'Avoid with very large numbers on a calculator (rounding errors); the deviation method is safer.',
      mistakes: [R`Subtracting \(\bar x^2\) instead of \(n\bar x^2\).`, R`Using \((\sum x_i)^2\) for \(\sum x_i^2\).`],
      spot: R`“Given Σx = … and Σx² = …”.`
    }
  };
  G.ch3 = {
    'Expected value (discrete / continuous)': {
      sym: [['E(X)', 'expected value (mean) of X, also μ'], ['x', 'a possible value of X'], ['P(x)', 'probability of that value (discrete)'], ['f(x)', 'density (continuous)'], [R`\int\dots dx`, 'continuous version of a sum']],
      logic: R`<p>A probability-weighted average: likely values count more. It is the long-run average over many repetitions and the balance point of the distribution.</p>`,
      use: 'To find the centre of a random variable from its distribution.',
      dont: 'Do not use simple averages of possible values (ignoring probabilities); do not confuse with x̄ from data.',
      mistakes: ['Forgetting to multiply by probabilities.', 'Forgetting the x inside the integral.'],
      spot: '“Expected value”, “on average”, “mean of the distribution”.',
      compare: 'x̄ averages observed data (a statistic); E(X) averages over the distribution (a constant parameter).'
    },
    'Variance': {
      sym: [['Var(X)', 'variance of X, also σ²'], [R`\mu`, 'E(X)'], ['E(X^2)', 'expected value of X squared']],
      logic: R`<p>Average squared distance from the mean. Expanding \(E[(X-\mu)^2]=E(X^2)-2\mu E(X)+\mu^2=E(X^2)-\mu^2\) gives the shortcut.</p>`,
      use: 'To measure the spread of a random variable.',
      dont: R`Do not write \(E(X^2)\) as \([E(X)]^2\).`,
      mistakes: ['Forgetting to subtract μ².', 'Var(aX) = a·Var(X) (should be a²).'],
      spot: '“Variance/SD of X” from a table or density.',
      compare: 'Binary X with P(1) = p: Var = p(1 − p).'
    },
    'Conditional probability': {
      sym: [['P(Y=y\\mid X=x)', 'probability of Y = y within the group X = x'], ['P(Y=y,X=x)', 'joint probability (a table cell)'], ['P(X=x)', 'marginal probability of the condition (row total)']],
      logic: R`<p>Restrict attention to the group X = x and rescale its probabilities so they sum to 1, by dividing by the group’s total probability.</p>`,
      use: '“Among…”, “given…”, “of those who…” questions from a joint table.',
      dont: 'Do not divide by the total of the other variable.',
      mistakes: ['Confusing P(Y | X) with P(X | Y).', 'Using the joint probability as the conditional one.'],
      spot: 'A joint table plus the word “given” or “among”.'
    },
    'Conditional expectation': {
      sym: [['E(Y\\mid X=x)', 'average of Y in the group X = x'], ['y_i', 'possible values of Y'], ['P(Y=y_i\\mid X=x)', 'conditional probabilities']],
      logic: R`<p>Exactly like an expected value, but using the conditional distribution. It is the CEF of Chapter 1 and the object regression models.</p>`,
      use: 'To compare average outcomes across groups.',
      dont: 'Do not weight by joint probabilities without dividing by P(X = x).',
      mistakes: ['Using unconditional probabilities.', 'For binary Y, forgetting it equals P(Y = 1 | X = x).'],
      spot: '“Expected Y given X”, “average Y for those with X = …”.'
    },
    'Law of iterated expectations': {
      sym: [['E[E(Y\\mid X)]', 'average of the conditional means over the distribution of X'], ['P(X=x)', 'weight of each group']],
      logic: R`<p>The overall mean is the weighted average of group means, weighted by group sizes.</p>`,
      use: 'To get E(Y) from group averages, and to prove that E(u | x) = 0 implies E(u) = 0 and Cov(x, u) = 0.',
      dont: 'Do not use equal weights unless the groups have equal probability.',
      mistakes: ['Simple average of group means.'],
      spot: '“Group averages and group shares are given; find the overall average”.'
    },
    'Covariance shortcut': {
      sym: [['Cov(X,Y)', 'covariance'], ['E(XY)', 'expected value of the product'], ['E(X)E(Y)', 'product of the means']],
      logic: R`<p>Expanding \(E[(X-\mu_X)(Y-\mu_Y)]\) gives \(E(XY)-\mu_X\mu_Y\). Positive when X and Y tend to be above their means together.</p>`,
      use: 'To compute a covariance from moments or a joint table.',
      dont: 'Do not compare covariances across variable pairs in different units.',
      mistakes: ['Using E(X)E(Y) for E(XY) (true only if uncorrelated).'],
      spot: 'Questions giving E(XY), or a joint table with numeric values.'
    },
    'Correlation': {
      sym: [[R`\rho`, 'correlation coefficient'], [R`\sqrt{Var(X)Var(Y)}`, 'product of the two standard deviations']],
      logic: R`<p>Dividing by both SDs removes units, so ρ is comparable across pairs and lies in [−1, 1]. ±1 means an exact straight line.</p>`,
      use: 'To measure the strength and direction of a linear relationship.',
      dont: 'Not as evidence of causality, nor of no relationship when ρ = 0 (non-linear relationships).',
      mistakes: ['Reading the sign as strength.', 'Forgetting the square root in the denominator.'],
      spot: '“How strong is the linear relationship?”, “compute the correlation”.'
    },
    'Variance of a linear combination': {
      sym: [['a, b', 'weights (constants)'], ['Cov(X,Y)', 'covariance between X and Y']],
      logic: R`<p>Each variable contributes its own variance times its squared weight; the cross term adds or subtracts depending on whether X and Y move together.</p>`,
      use: 'Portfolios, sums, differences, averages, estimator variances.',
      dont: 'Do not drop the covariance term unless the variables are uncorrelated.',
      mistakes: ['Not squaring weights.', 'Var(X − Y) = Var(X) − Var(Y).'],
      spot: '“Variance of a sum/difference/portfolio/average”.'
    },
    'Scaling covariance': {
      sym: [['a, c', 'multipliers (change the scale)'], ['b, d', 'added constants (shift the level)']],
      logic: R`<p>Shifting a variable does not change its deviations from its mean; multiplying scales the deviations. Covariance multiplies the two scale factors.</p>`,
      use: 'Changes of units, standardisations.',
      dont: 'Do not apply to correlation: |ρ| does not change with rescaling.',
      mistakes: ['Including b, d in the answer.', 'Forgetting the sign when a or c is negative.'],
      spot: '“Cov(aX + b, cY + d)”, “measured in different units”.'
    }
  };
})();
