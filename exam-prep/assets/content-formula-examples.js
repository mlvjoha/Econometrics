/* A step-by-step worked example for every formula, keyed by chapter id and formula name.
   All numbers are my own illustrations unless the example says it uses numbers from the slides, the lab file or the exercise. */
(function () {
  const R = String.raw;
  const C = window.COURSE = window.COURSE || {};
  const E = C.formulaExamples = {};
  // small dataset reused in Chapter 5 and later: x = 1..5, y = 2,4,5,4,5
  const DS = R`\(x=1,2,3,4,5\), \(y=2,4,5,4,5\)`;

  /* ------------------------------------------------------------ ch1 */
  E.ch1 = {
    'Conditional expectation function': {
      q: R`Six workers: those with 12 years of schooling earn 3, 4, 5; those with 16 years earn 5, 6, 7 (thousand $/month). Find \(E[Y\mid X=12]\), \(E[Y\mid X=16]\) and the error \(u\) of the worker with 16 years who earns 7.`,
      steps: [
        R`The CEF is the <b>average of Y within each value of X</b>: \(E[Y\mid X=12]=(3+4+5)/3=4\).`,
        R`\(E[Y\mid X=16]=(5+6+7)/3=6\).`,
        R`Rearrange \(Y_i=E[Y_i\mid X_i]+u_i\) to \(u_i=Y_i-E[Y_i\mid X_i]\): \(u=7-6=1\).`,
        R`Check: within each group the errors (−1, 0, 1) average to 0, i.e. \(E(u\mid X)=0\) holds by construction.`
      ],
      a: R`\(E[Y\mid 12]=4\), \(E[Y\mid 16]=6\), \(u=+1\): this worker earns 1 thousand above the average for their schooling.`
    },
    'Linear model of earnings': {
      q: R`Using the CEF values above (4 at 12 years, 6 at 16 years), find the line \(Earnings=\beta_0+\beta_1education\) through them and interpret \(\beta_1\).`,
      steps: [
        R`Slope = change in E(Y) ÷ change in X: \(\beta_1=(6-4)/(16-12)=2/4=0.5\).`,
        R`Intercept from one point: \(4=\beta_0+0.5(12)\Rightarrow\beta_0=4-6=-2\).`,
        R`Model: \(E(Earnings\mid educ)=-2+0.5\,educ\).`,
        R`Interpretation: one more year of schooling raises <em>expected</em> earnings by 0.5 thousand $ ($500) per month. The intercept (−2 at zero schooling) is outside the data and has no meaning.`
      ],
      a: R`\(\beta_1=0.5\) (return to education), \(\beta_0=-2\).`
    }
  };

  /* ------------------------------------------------------------ ch2 */
  E.ch2 = {
    'Population variance': {
      q: R`Treat the five quiz scores of Lecture 2 (40, 55, 75, 95, 95) as the whole population. Compute \(\sigma^2\).`,
      steps: [
        R`Mean: \(\mu=(40+55+75+95+95)/5=360/5=72\).`,
        R`Deviations \(x_i-\mu\): −32, −17, 3, 23, 23.`,
        R`Squares: 1024, 289, 9, 529, 529; sum = 2380.`,
        R`Divide by N = 5: \(\sigma^2=2380/5=476\).`
      ],
      a: R`\(\sigma^2=476\) (points²).`
    },
    'Sample variance': {
      q: R`Now treat the same five scores as a <b>sample</b>. Compute \(s^2\).`,
      steps: [
        R`\(\bar x=72\) and \(\sum(x_i-\bar x)^2=2380\), exactly as before.`,
        R`Divide by \(n-1=4\) (one degree of freedom is used up by \(\bar x\)): \(s^2=2380/4=595\).`
      ],
      a: R`\(s^2=595\), larger than 476 because the divisor is smaller.`
    },
    'Standard deviations': {
      q: R`Convert the two variances (476 and 595) into standard deviations.`,
      steps: [
        R`\(\sigma=\sqrt{476}=21.82\).`,
        R`\(s=\sqrt{595}=24.39\) (the value on the slide).`,
        R`Both are in points, the original units, so they are easier to interpret than variances.`
      ],
      a: R`\(\sigma=21.82\), \(s=24.39\).`
    },
    'Shortcut for the sum of squares': {
      q: R`Compute \(\sum(x_i-\bar x)^2\) for 40, 55, 75, 95, 95 with the shortcut.`,
      steps: [
        R`\(\sum x_i^2=1600+3025+5625+9025+9025=28300\).`,
        R`\(n\bar x^2=5\times72^2=5\times5184=25920\).`,
        R`Subtract: \(28300-25920=2380\), the same as the long way.`
      ],
      a: R`\(\sum(x_i-\bar x)^2=2380\).`
    }
  };

  /* ------------------------------------------------------------ ch3 */
  E.ch3 = {
    'Expected value (discrete / continuous)': {
      q: R`(a) Lecture 3, Exp1: X takes 0, 1, 2, 3 with probabilities 0.3, 0.3, 0.2, 0.2. (b) X has pdf \(f(x)=2x\) on (0, 1). Find E(X) in both cases.`,
      steps: [
        R`(a) Multiply each value by its probability and add: \(0(0.3)+1(0.3)+2(0.2)+3(0.2)\).`,
        R`\(=0+0.3+0.4+0.6=1.3\).`,
        R`(b) Replace the sum by an integral: \(E(X)=\int_0^1x\cdot2x\,dx=\int_0^12x^2dx\).`,
        R`\(=\big[\tfrac{2x^3}{3}\big]_0^1=\tfrac23\approx0.667\).`
      ],
      a: R`(a) \(E(X)=1.3\); (b) \(E(X)=2/3\).`
    },
    'Variance': {
      q: R`Same discrete X (0, 1, 2, 3 with 0.3, 0.3, 0.2, 0.2). Compute Var(X) with the shortcut.`,
      steps: [
        R`\(E(X^2)=0^2(0.3)+1^2(0.3)+2^2(0.2)+3^2(0.2)=0+0.3+0.8+1.8=2.9\).`,
        R`\(\mu^2=1.3^2=1.69\).`,
        R`\(Var(X)=E(X^2)-\mu^2=2.9-1.69=1.21\), so \(sd(X)=1.1\).`
      ],
      a: R`\(Var(X)=1.21\).`
    },
    'Conditional probability': {
      q: R`In-class exercise table: \(P(X=1,Y=1)=0.207\), \(P(X=1)=0.249\). Find the probability that a college graduate is employed, \(P(Y=1\mid X=1)\).`,
      steps: [
        R`Condition on the event X = 1: divide the joint probability by the probability of that event.`,
        R`\(P(Y=1\mid X=1)=0.207/0.249=0.8313\).`
      ],
      a: R`83.1% of college graduates are employed.`
    },
    'Conditional expectation': {
      q: R`Using the same table, compute \(E(Y\mid X=0)\) (Y = 1 employed, 0 unemployed).`,
      steps: [
        R`Conditional probabilities for X = 0: \(P(Y=0\mid X=0)=0.078/0.751=0.1039\), \(P(Y=1\mid X=0)=0.673/0.751=0.8961\).`,
        R`Weight each value of Y: \(E(Y\mid X=0)=0(0.1039)+1(0.8961)\).`,
        R`\(=0.8961\). For a 0/1 variable, the conditional mean equals the conditional probability of 1.`
      ],
      a: R`\(E(Y\mid X=0)=0.8961\).`
    },
    'Law of iterated expectations': {
      q: R`Check the LIE with the exercise: \(E(Y\mid X=0)=0.8961\), \(E(Y\mid X=1)=0.8313\), \(P(X=0)=0.751\), \(P(X=1)=0.249\).`,
      steps: [
        R`Weight each conditional mean by the probability of its group: \(0.8961(0.751)+0.8313(0.249)\).`,
        R`\(=0.6730+0.2070=0.88\).`,
        R`This equals the marginal \(E(Y)=P(Y=1)=0.88\) from the table total. ✓`
      ],
      a: R`\(E(Y)=0.88\). The average of the group averages is the overall average.`
    },
    'Covariance shortcut': {
      q: R`From the exercise table compute Cov(X, Y).`,
      steps: [
        R`For 0/1 variables, \(XY=1\) only when both are 1, so \(E(XY)=P(X=1,Y=1)=0.207\).`,
        R`\(E(X)=0.249\), \(E(Y)=0.88\), so \(E(X)E(Y)=0.21912\).`,
        R`\(Cov(X,Y)=0.207-0.21912=-0.01212\).`
      ],
      a: R`Cov = −0.0121: slightly negative, so X and Y are not independent.`
    },
    'Correlation': {
      q: R`Turn that covariance into a correlation.`,
      steps: [
        R`Bernoulli variances: \(Var(X)=0.249(0.751)=0.1870\), \(Var(Y)=0.88(0.12)=0.1056\).`,
        R`\(\sqrt{0.1870\times0.1056}=\sqrt{0.019747}=0.1405\).`,
        R`\(\rho=-0.01212/0.1405=-0.086\).`
      ],
      a: R`\(\rho\approx-0.09\): a weak negative linear association.`
    },
    'Variance of a linear combination': {
      q: R`Var(X) = 4, Var(Y) = 9, Cov(X, Y) = −2. Compute Var(2X − Y).`,
      steps: [
        R`Identify a = 2, b = −1.`,
        R`\(a^2Var(X)=4\times4=16\); \(b^2Var(Y)=1\times9=9\).`,
        R`\(2ab\,Cov=2(2)(-1)(-2)=+8\).`,
        R`Sum: \(16+9+8=33\).`
      ],
      a: R`\(Var(2X-Y)=33\). The negative covariance <em>raises</em> the variance of a difference.`
    },
    'Scaling covariance': {
      q: R`Cov(X, Y) = 3. Find Cov(2X + 1, −3Y + 5).`,
      steps: [
        R`Added constants (1 and 5) do not change co-movement, so drop them.`,
        R`Multiply by the scale factors: \(ac=2\times(-3)=-6\).`,
        R`\(-6\times3=-18\).`
      ],
      a: R`Cov = −18. Correlation is unchanged in size (only the sign flips because c < 0).`
    }
  };

  /* ------------------------------------------------------------ ch4 */
  E.ch4 = {
    'Mean of the sample average': {
      q: R`Roll a fair die twice (μ = 3.5). What is \(E(\bar X)\) for \(\bar X=(X_1+X_2)/2\)?`,
      steps: [
        R`Linearity: \(E(\bar X)=\tfrac12[E(X_1)+E(X_2)]\).`,
        R`\(=\tfrac12(3.5+3.5)=3.5=\mu\).`
      ],
      a: R`\(E(\bar X)=3.5\): the sample mean is unbiased.`
    },
    'Variance and sd of the sample average': {
      q: R`A die has \(\sigma^2=35/12=2.917\). Find \(Var(\bar X)\) and \(sd(\bar X)\) for n = 2 and n = 10.`,
      steps: [
        R`n = 2: \(Var(\bar X)=2.917/2=1.458\), \(sd=\sqrt{1.458}=1.208\).`,
        R`n = 10: \(Var(\bar X)=2.917/10=0.2917\), \(sd=0.540\).`,
        R`Five times more data divides the variance by 5 and the sd by \(\sqrt5\approx2.24\).`
      ],
      a: R`sd falls from 1.21 to 0.54.`
    },
    'Exact result for normal data': {
      q: R`IQ scores are \(N(100,15^2)\). For a random sample of n = 9, find \(P(\bar X&lt;95)\).`,
      steps: [
        R`Normal data ⇒ \(\bar X\) is <b>exactly</b> normal: \(\bar X\sim N(100,\;225/9)=N(100,25)\), so \(sd(\bar X)=5\).`,
        R`Standardize: \(z=(95-100)/5=-1\).`,
        R`\(P(Z&lt;-1)=0.1587\).`
      ],
      a: R`\(P(\bar X&lt;95)\approx0.159\).`
    },
    'Law of large numbers': {
      q: R`Flip a fair coin n times; \(\bar X\) = share of heads (μ = 0.5, σ² = 0.25). How does the spread of \(\bar X\) change from n = 100 to n = 10,000?`,
      steps: [
        R`\(sd(\bar X)=\sqrt{0.25/n}\).`,
        R`n = 100: \(sd=0.5/10=0.05\), so the share is typically within ±0.05 of 0.5.`,
        R`n = 10,000: \(sd=0.5/100=0.005\).`,
        R`As n → ∞ the sd → 0, so \(\bar X\) piles up on 0.5: that is convergence in probability.`
      ],
      a: R`The sample share collapses on μ = 0.5 as n grows (LLN ⇒ consistency).`
    },
    'Central limit theorem': {
      q: R`Bus waits (lab file) have μ ≈ 10 and σ ≈ 7 minutes and are right-skewed. For n = 49 random waits, approximate \(P(\bar X&gt;12)\).`,
      steps: [
        R`The individual waits are not normal, but n = 49 is large, so by the CLT \(\bar X\overset{a}{\sim}N(\mu,\sigma^2/n)\).`,
        R`\(sd(\bar X)=7/\sqrt{49}=1\).`,
        R`\(z=(12-10)/1=2\).`,
        R`\(P(Z&gt;2)=1-0.9772=0.0228\).`
      ],
      a: R`About a 2.3% chance.`
    }
  };

  /* ------------------------------------------------------------ ch5 */
  E.ch5 = {
    'OLS slope': {
      q: R`Data: ${DS}. Compute \(\hat\beta_1\).`,
      steps: [
        R`Means: \(\bar x=3\), \(\bar y=20/5=4\).`,
        R`Deviations: \(x_i-\bar x=-2,-1,0,1,2\); \(y_i-\bar y=-2,0,1,0,1\).`,
        R`Cross-products: \(4+0+0+0+2=6=\sum(x_i-\bar x)(y_i-\bar y)\).`,
        R`\(SST_x=\sum(x_i-\bar x)^2=4+1+0+1+4=10\).`,
        R`\(\hat\beta_1=6/10=0.6\).`
      ],
      a: R`\(\hat\beta_1=0.6\): one more unit of x goes with 0.6 more units of y on average.`
    },
    'OLS intercept': {
      q: R`Same data (\(\bar x=3,\bar y=4,\hat\beta_1=0.6\)). Compute \(\hat\beta_0\).`,
      steps: [
        R`\(\hat\beta_0=\bar y-\hat\beta_1\bar x=4-0.6(3)\).`,
        R`\(=4-1.8=2.2\).`,
        R`Fitted line: \(\hat y=2.2+0.6x\). It passes through \((\bar x,\bar y)=(3,4)\).`
      ],
      a: R`\(\hat\beta_0=2.2\).`
    },
    'OLS objective': {
      q: R`Show that the line \(\hat y=2.2+0.6x\) has a smaller sum of squared residuals than the line \(2+0.7x\).`,
      steps: [
        R`OLS line fitted values: 2.8, 3.4, 4.0, 4.6, 5.2; residuals: −0.8, 0.6, 1.0, −0.6, −0.2.`,
        R`Sum of squares: \(0.64+0.36+1+0.36+0.04=2.4\).`,
        R`Other line fitted values: 2.7, 3.4, 4.1, 4.8, 5.5; residuals: −0.7, 0.6, 0.9, −0.8, −0.5.`,
        R`Sum of squares: \(0.49+0.36+0.81+0.64+0.25=2.55\).`
      ],
      a: R`2.4 &lt; 2.55. No other line can beat 2.4: that is what “least squares” means.`
    },
    'Sum-of-squares decomposition': {
      q: R`For the same data compute SST, SSE and SSR and check \(SST=SSE+SSR\).`,
      steps: [
        R`\(SST=\sum(y_i-\bar y)^2=4+0+1+0+1=6\).`,
        R`\(\hat y_i-\bar y=-1.2,-0.6,0,0.6,1.2\), so \(SSE=1.44+0.36+0+0.36+1.44=3.6\).`,
        R`\(SSR=\sum\hat u_i^2=2.4\) (previous example).`,
        R`\(3.6+2.4=6\). ✓`
      ],
      a: R`SST = 6, SSE = 3.6, SSR = 2.4.`
    },
    'R-squared': {
      q: R`Compute R² for the same regression in two ways.`,
      steps: [
        R`\(R^2=SSE/SST=3.6/6=0.6\).`,
        R`Check: \(1-SSR/SST=1-2.4/6=0.6\).`,
        R`Check with the correlation: \(r=6/\sqrt{10\times6}=0.7746\), \(r^2=0.6\).`
      ],
      a: R`\(R^2=0.6\): 60% of the sample variation in y is explained by x.`
    },
    'Estimator decomposition': {
      q: R`Suppose the true model is \(y=2.5+0.5x+u\). For the same data, find the errors \(u_i\) and show that \(\hat\beta_1=\beta_1+\sum(x_i-\bar x)u_i/SST_x\).`,
      steps: [
        R`\(u_i=y_i-2.5-0.5x_i\): −1, 0.5, 1, −0.5, 0. These are unobservable in practice; they are known here only because we chose the true model.`,
        R`\(\sum(x_i-\bar x)u_i=(-2)(-1)+(-1)(0.5)+0+(1)(-0.5)+(2)(0)=1\).`,
        R`Divide by \(SST_x=10\): 0.1.`,
        R`\(\beta_1+0.1=0.5+0.1=0.6=\hat\beta_1\). ✓ This sample’s errors happened to push the estimate up by 0.1; on average over samples this term is 0 (unbiasedness).`
      ],
      a: R`\(\hat\beta_1=0.5+0.1=0.6\).`
    },
    'Variance and sd of the slope': {
      q: R`If the true error variance were \(\sigma^2=1\), what are \(Var(\hat\beta_1)\) and \(sd(\hat\beta_1)\) for x = 1, …, 5? What if each x value appeared twice (n = 10)?`,
      steps: [
        R`\(SST_x=10\) ⇒ \(Var(\hat\beta_1)=1/10=0.1\), \(sd=0.316\).`,
        R`Doubling the data doubles \(SST_x\) to 20 ⇒ \(Var=0.05\), \(sd=0.224\).`
      ],
      a: R`More variation in x (or more data) gives a more precise slope.`
    },
    'Error variance estimator': {
      q: R`Same regression: SSR = 2.4, n = 5. Estimate σ² and σ.`,
      steps: [
        R`Two parameters estimated ⇒ \(df=n-2=3\).`,
        R`\(\hat\sigma^2=2.4/3=0.8\).`,
        R`\(\hat\sigma=\sqrt{0.8}=0.894\) (the “Root MSE” in Stata).`
      ],
      a: R`\(\hat\sigma^2=0.8\), \(\hat\sigma=0.894\).`
    },
    'Standard error of the slope': {
      q: R`Compute \(se(\hat\beta_1)\) and the t statistic for \(H_0:\beta_1=0\).`,
      steps: [
        R`\(se(\hat\beta_1)=\hat\sigma/\sqrt{SST_x}=0.894/\sqrt{10}=0.894/3.162=0.283\).`,
        R`\(t=0.6/0.283=2.12\). With only 3 df the 5% two-sided critical value is 3.182, so we cannot reject (Chapter 9).`
      ],
      a: R`\(se=0.283\).`
    }
  };

  /* ------------------------------------------------------------ ch6 */
  E.ch6 = {
    'OLS first-order conditions': {
      q: R`For the Chapter 5 data (${DS}) the residuals are −0.8, 0.6, 1.0, −0.6, −0.2. Verify both first-order conditions.`,
      steps: [
        R`\(\sum\hat u_i=-0.8+0.6+1.0-0.6-0.2=0\). ✓`,
        R`\(\sum x_i\hat u_i=1(-0.8)+2(0.6)+3(1.0)+4(-0.6)+5(-0.2)=-0.8+1.2+3-2.4-1=0\). ✓`,
        R`With k regressors there is one such equation per regressor plus one for the intercept: k + 1 equations.`
      ],
      a: R`Residuals sum to zero and are uncorrelated with every regressor.`
    },
    'Partial effect': {
      q: R`Suppose \(\widehat{wage}=-3.4+0.64\,educ+0.07\,exper\). Predict the change in wage when (a) educ rises by 2 years with exper fixed; (b) educ +1 and exper +5 at once.`,
      steps: [
        R`(a) \(\Delta\hat y=0.64(2)+0.07(0)=1.28\).`,
        R`(b) \(\Delta\hat y=0.64(1)+0.07(5)=0.64+0.35=0.99\).`
      ],
      a: R`(a) +1.28; (b) +0.99 ($/hour).`
    },
    'Partialling out': {
      q: R`Data: \(x_1=2,3,5,6\); \(x_2=1,2,3,4\); \(y=3,4,8,9\). Find \(\hat\beta_1\) by partialling out \(x_2\).`,
      steps: [
        R`Step 1: regress \(x_1\) on \(x_2\). \(\bar x_2=2.5\), \(\bar x_1=4\); slope \(=\sum(x_2-\bar x_2)(x_1-\bar x_1)/\sum(x_2-\bar x_2)^2=7/5=1.4\); intercept \(=4-1.4(2.5)=0.5\).`,
        R`Fitted \(x_1\): 1.9, 3.3, 4.7, 6.1. Residuals \(\hat r_{i1}\): 0.1, −0.3, 0.3, −0.1 (the part of \(x_1\) unrelated to \(x_2\)).`,
        R`\(\sum\hat r_{i1}y_i=0.3-1.2+2.4-0.9=0.6\); \(\sum\hat r_{i1}^2=0.01+0.09+0.09+0.01=0.2\).`,
        R`\(\hat\beta_1=0.6/0.2=3\).`,
        R`Check: the full regression of y on \(x_1,x_2\) gives \(\hat y=-1+3x_1-2x_2\), so the coefficient on \(x_1\) is indeed 3.`
      ],
      a: R`\(\hat\beta_1=3\).`
    },
    'Simple vs multiple slope': {
      q: R`Same data. The multiple regression gives \(\hat\beta_1=3\), \(\hat\beta_2=-2\). Predict the simple-regression slope of y on \(x_1\) without running it.`,
      steps: [
        R`Regress \(x_2\) on \(x_1\): \(\tilde\delta_1=\sum(x_1-\bar x_1)(x_2-\bar x_2)/\sum(x_1-\bar x_1)^2=7/10=0.7\).`,
        R`\(\tilde\beta_1=\hat\beta_1+\hat\beta_2\tilde\delta_1=3+(-2)(0.7)=1.6\).`,
        R`Direct check: \(\sum(x_1-\bar x_1)(y-\bar y)/\sum(x_1-\bar x_1)^2=16/10=1.6\). ✓`
      ],
      a: R`\(\tilde\beta_1=1.6\), much smaller than 3, because the omitted \(x_2\) has a negative effect and is positively related to \(x_1\).`
    },
    'Adjusted R²': {
      q: R`n = 30, k = 3, SSR = 40, SST = 100. Compute \(R^2\) and \(\bar R^2\).`,
      steps: [
        R`\(R^2=1-40/100=0.60\).`,
        R`Degrees-of-freedom factor: \((n-1)/(n-k-1)=29/26=1.1154\).`,
        R`\(\bar R^2=1-1.1154\times0.40=1-0.4462=0.5538\).`
      ],
      a: R`\(R^2=0.60\), \(\bar R^2=0.554\).`
    },
    'Omitted variable bias': {
      q: R`True model: \(\ln wage=\beta_0+0.06\,educ+0.10\,abil+u\). In the population, regressing abil on educ gives slope \(\tilde\delta_1=0.25\). What does the regression without ability estimate on average?`,
      steps: [
        R`\(E(\tilde\beta_1)=\beta_1+\beta_2\tilde\delta_1=0.06+0.10(0.25)\).`,
        R`\(=0.06+0.025=0.085\).`,
        R`Bias = +0.025: β₂ > 0 and Corr(educ, abil) > 0 ⇒ positive bias (sign table).`
      ],
      a: R`The short regression reports about 8.5% instead of the true 6% return.`
    },
    'Variance of a slope': {
      q: R`σ² = 4, \(SST_1=100\). Compute \(Var(\hat\beta_1)\) when \(R_1^2=0\) and when \(R_1^2=0.9\).`,
      steps: [
        R`\(R_1^2=0\): \(4/(100\times1)=0.04\), sd = 0.2.`,
        R`\(R_1^2=0.9\): \(4/(100\times0.1)=0.4\), sd = 0.632.`,
        R`Collinearity multiplies the variance by \(1/(1-R_1^2)=10\).`
      ],
      a: R`Variance 0.04 → 0.4.`
    },
    'Error variance estimator': {
      q: R`n = 60 observations, k = 3 regressors plus an intercept, SSR = 280. Estimate σ².`,
      steps: [
        R`\(df=n-k-1=60-3-1=56\).`,
        R`\(\hat\sigma^2=280/56=5\), \(\hat\sigma=2.236\).`
      ],
      a: R`\(\hat\sigma^2=5\).`
    },
    'Standard error': {
      q: R`Continue: \(\hat\sigma=2.236\), \(SST_1=50\), \(R_1^2=0.36\). Compute \(se(\hat\beta_1)\).`,
      steps: [
        R`\(SST_1(1-R_1^2)=50\times0.64=32\).`,
        R`\(\sqrt{32}=5.657\).`,
        R`\(se=2.236/5.657=0.395\).`
      ],
      a: R`\(se(\hat\beta_1)=0.395\).`
    }
  };

  /* ------------------------------------------------------------ ch7 */
  E.ch7 = {
    'Rescaling y by c': {
      q: R`With y in dollars: \(\hat y=500+20x\), se(slope) = 4. Re-express y in cents.`,
      steps: [
        R`c = 100, so every coefficient and standard error is multiplied by 100.`,
        R`\(\hat y=50000+2000x\), se = 400.`,
        R`t = 20/4 = 2000/400 = 5: unchanged; R² is unchanged too.`
      ],
      a: R`Slope 2000 (cents), se 400, t still 5.`
    },
    'Rescaling xⱼ': {
      q: R`Salary regressed on sales in dollars gives slope 0.015 (se 0.005). Sales are re-measured in thousands of dollars.`,
      steps: [
        R`New regressor = sales/1000, so c = 1000.`,
        R`Coefficient: \(0.015\times1000=15\); se: \(0.005\times1000=5\).`,
        R`t = 3 in both versions.`
      ],
      a: R`Slope 15 per $1,000 of sales; significance unchanged.`
    },
    'Log approximation': {
      q: R`x rises from 50 to 55, and separately from 50 to 75. Compare \(100\Delta\ln x\) with the exact % change.`,
      steps: [
        R`50 → 55: \(100\ln(55/50)=100\ln1.1=9.53\) vs exact 10%: close.`,
        R`50 → 75: \(100\ln1.5=40.5\) vs exact 50%: far off.`
      ],
      a: R`The approximation works for small changes only.`
    },
    'Log-log': {
      q: R`Lecture example: \(\ln q=4.7-1.25\ln p\). Price rises 4%. What happens to quantity?`,
      steps: [
        R`β₁ = −1.25 is the elasticity.`,
        R`\(\%\Delta q\approx-1.25\times4=-5\%\).`
      ],
      a: R`Quantity demanded falls by about 5%.`
    },
    'Log-level': {
      q: R`Lecture example: \(\widehat{\ln wage}=2.7+0.094\,educ\). Effect of one more year of education?`,
      steps: [
        R`Approximate: \(100\times0.094=9.4\%\).`,
        R`Exact: \(100(e^{0.094}-1)=100(1.0986-1)=9.86\%\).`
      ],
      a: R`About 9.4% (exactly 9.86%).`
    },
    'Level-log': {
      q: R`\(\hat y=10+5\ln x\). x rises by 10%. Change in y?`,
      steps: [
        R`Approximate: \(\Delta y\approx(\beta_1/100)\times\%\Delta x=0.05\times10=0.5\).`,
        R`Exact: \(5\ln1.1=0.477\).`
      ],
      a: R`y rises by about 0.5 units.`
    },
    'Quadratic marginal effect': {
      q: R`Lecture example: \(\widehat{wage}=3.73+0.298\,exper-0.0061\,exper^2\). Marginal effect of experience at 1, 10 and 30 years?`,
      steps: [
        R`Formula: \(0.298+2(-0.0061)exper=0.298-0.0122\,exper\).`,
        R`exper = 1: \(0.298-0.0122=0.2858\) (slide value).`,
        R`exper = 10: \(0.298-0.122=0.176\).`,
        R`exper = 30: \(0.298-0.366=-0.068\): past the peak, wage falls.`
      ],
      a: R`0.286, 0.176, −0.068 $/hour per extra year.`
    },
    'Turning point': {
      q: R`Same model. Find the experience level where predicted wage peaks and the peak wage.`,
      steps: [
        R`\(x^*=-\hat\beta_1/(2\hat\beta_2)=-0.298/(2\times-0.0061)=0.298/0.0122=24.4\).`,
        R`β̂₂ &lt; 0 ⇒ it is a maximum.`,
        R`Wage at the peak: \(3.73+0.298(24.43)-0.0061(24.43)^2=3.73+7.28-3.64=7.37\).`
      ],
      a: R`Peak at about 24.4 years, predicted wage ≈ 7.37 (as in the slides).`
    },
    'Interaction partial effect': {
      q: R`\(\widehat{cost}=200+30BMI+10Age+1.5\,Age\times BMI\). Effect of +1 BMI at ages 40 and 60?`,
      steps: [
        R`\(\partial cost/\partial BMI=30+1.5\,Age\).`,
        R`Age 40: \(30+60=90\).`,
        R`Age 60: \(30+90=120\).`
      ],
      a: R`The BMI effect grows by 1.5 per year of age (90 → 120).`
    }
  };

  /* ------------------------------------------------------------ ch8 */
  E.ch8 = {
    'Group difference': {
      q: R`\(\widehat{wage}=-1.57-1.81\,female+0.57\,educ\). Predict wages for a man and a woman with 12 years of education.`,
      steps: [
        R`Man (female = 0): \(-1.57+0.57(12)=-1.57+6.84=5.27\).`,
        R`Woman (female = 1): \(-1.57-1.81+6.84=3.46\).`,
        R`Difference: \(3.46-5.27=-1.81=\hat\delta_0\), the same at every education level.`
      ],
      a: R`Women earn $1.81/hour less than men with the same education.`
    },
    'Exact % effect of a dummy in a log model': {
      q: R`Assignment Q4: the coefficient on female is −0.220 in a log(earnings) model. Exact percentage gap?`,
      steps: [
        R`\(e^{-0.22}=0.8025\).`,
        R`\(100(0.8025-1)=-19.75\%\).`,
        R`The approximation 100 × (−0.22) = −22% overstates the gap.`
      ],
      a: R`Women earn about 19.7% less (at educ = 0).`
    },
    'Slope for D = 1 group': {
      q: R`Assignment Q4: educ 0.080, educ × female −0.015. Return to education for each group?`,
      steps: [
        R`Men (D = 0): β₁ = 0.080 ⇒ 8.0% per year.`,
        R`Women (D = 1): \(\beta_1+\delta_1=0.080-0.015=0.065\) ⇒ 6.5% per year.`
      ],
      a: R`8.0% for men, 6.5% for women (the difference is not significant: t = −0.75).`
    },
    'LPM variance': {
      q: R`In a linear probability model, compute Var(y | x) for observations with predicted probability 0.3 and 0.9.`,
      steps: [
        R`p = 0.3: \(0.3\times0.7=0.21\).`,
        R`p = 0.9: \(0.9\times0.1=0.09\).`,
        R`The variance depends on x through p(x), so the LPM is heteroskedastic.`
      ],
      a: R`0.21 vs 0.09.`
    }
  };

  /* ------------------------------------------------------------ ch9 */
  E.ch9 = {
    't statistic': {
      q: R`Lecture example: \(\hat\beta_{STR}=-1.10\), se = 0.43, n = 420, k = 2. Test \(H_0:\beta_{STR}=0\) against a two-sided alternative at 5%.`,
      steps: [
        R`\(t=(-1.10-0)/0.43=-2.56\).`,
        R`df = 420 − 2 − 1 = 417 ⇒ critical value ≈ 1.96.`,
        R`\(|t|=2.56&gt;1.96\) ⇒ reject H₀.`
      ],
      a: R`STR is statistically significant at 5%.`
    },
    'Confidence interval': {
      q: R`Same estimate. Build the 95% CI for \(\beta_{STR}\).`,
      steps: [
        R`Critical value \(t_{0.025,417}\approx1.966\).`,
        R`Margin: \(1.966\times0.43=0.845\).`,
        R`CI: \(-1.10\pm0.845=[-1.945,\,-0.255]\).`,
        R`0 is outside ⇒ consistent with rejecting \(\beta=0\) at 5%.`
      ],
      a: R`[−1.95, −0.26].`
    },
    'Two-sided p-value': {
      q: R`A test gives t = 2.18 with large df. Find the two-sided p-value.`,
      steps: [
        R`\(\Phi(2.18)=0.9854\).`,
        R`\(p=2(1-0.9854)=0.029\).`,
        R`0.029 &lt; 0.05 ⇒ reject at 5%; 0.029 &gt; 0.01 ⇒ not at 1%.`
      ],
      a: R`p ≈ 0.03.`
    },
    'F statistic (SSR form)': {
      q: R`Test q = 3 exclusion restrictions: \(SSR_r=510\), \(SSR_{ur}=480\), n = 120, k = 6.`,
      steps: [
        R`Numerator: \((510-480)/3=10\).`,
        R`Denominator: \(480/(120-6-1)=480/113=4.248\).`,
        R`\(F=10/4.248=2.35\).`,
        R`5% critical value of \(F_{3,113}\) ≈ 2.68 ⇒ fail to reject.`
      ],
      a: R`F = 2.35: the three variables are jointly insignificant at 5%.`
    },
    'F statistic (R² form)': {
      q: R`Lecture example: \(R^2_{ur}=0.4366\), \(R^2_r=0.4149\), q = 2, n = 420, k = 3.`,
      steps: [
        R`Numerator: \((0.4366-0.4149)/2=0.01085\).`,
        R`Denominator: \((1-0.4366)/416=0.001354\).`,
        R`\(F=0.01085/0.001354=8.01\).`,
        R`1% critical value of \(F_{2,\infty}\) = 4.61 ⇒ reject.`
      ],
      a: R`F = 8.01: STR and Expn are jointly significant.`
    },
    'Overall significance F': {
      q: R`vote1.dta: R² = 0.7926, k = 3, n = 173. Check Stata’s F(3,169).`,
      steps: [
        R`\(R^2/k=0.7926/3=0.2642\).`,
        R`\((1-R^2)/(n-k-1)=0.2074/169=0.001227\).`,
        R`\(F=0.2642/0.001227=215.3\) (Stata: 215.23; the difference is rounding).`
      ],
      a: R`F ≈ 215 ⇒ the regressors are jointly highly significant.`
    },
    'F and t': {
      q: R`vote1.dta: test lexpendA = 1 with \(\hat\beta=6.083316\), se = 0.38215.`,
      steps: [
        R`\(t=(6.0833-1)/0.38215=13.30\).`,
        R`\(t^2=176.9\), which matches Stata’s <code>test lexpendA=1</code>: F(1,169) = 176.94.`
      ],
      a: R`One restriction: F = t².`
    },
    't distribution': {
      q: R`Draw Z = 1.5 from N(0,1) and W = 8 from \(\chi^2_4\) (independent). Build one draw of a \(t_4\) variable.`,
      steps: [
        R`\(W/m=8/4=2\).`,
        R`\(\sqrt2=1.414\).`,
        R`\(t=1.5/1.414=1.06\).`
      ],
      a: R`t = 1.06. Dividing by an estimated (random) scale gives t its fatter tails.`
    },
    'F distribution': {
      q: R`W = 6 from \(\chi^2_3\) and V = 20 from \(\chi^2_{10}\), independent. Build one draw of \(F_{3,10}\).`,
      steps: [
        R`\(W/m=6/3=2\).`,
        R`\(V/n=20/10=2\).`,
        R`\(F=2/2=1\).`
      ],
      a: R`F = 1. Both parts have mean about 1, so F values near 1 are typical under H₀.`
    },
    'VIF': {
      q: R`Regressing \(x_j\) on the other regressors gives \(R_j^2=0.8\). Compute \(VIF_j\) and the effect on se.`,
      steps: [
        R`\(VIF_j=1/(1-0.8)=5\).`,
        R`The variance is 5 times what it would be with \(R_j^2=0\); the se is \(\sqrt5=2.24\) times larger.`,
        R`5 is the rule-of-thumb threshold for high multicollinearity.`
      ],
      a: R`VIF = 5.`
    },
    'Asymptotic normality': {
      q: R`Large sample (n = 526): \(\hat\beta_{educ}=0.0789\), se = 0.0074, errors not assumed normal. Build an approximate 95% CI.`,
      steps: [
        R`Without normality we use \((\hat\beta-\beta)/se\overset{a}{\sim}N(0,1)\), so the critical value is 1.96.`,
        R`Margin: \(1.96\times0.0074=0.0145\).`,
        R`CI: \(0.0789\pm0.0145=[0.0644,\,0.0934]\).`
      ],
      a: R`[0.064, 0.093], valid approximately because n is large.`
    }
  };

  /* ------------------------------------------------------------ ch10 */
  E.ch10 = {
    'Heteroskedastic variance of β̂₁': {
      q: R`x = 1, 2, 3 with error variances \(\sigma_i^2=1,2,9\). Compute the true \(Var(\hat\beta_1)\) and compare with the usual formula using the average variance 4.`,
      steps: [
        R`\(\bar x=2\); deviations −1, 0, 1; \(SST_x=2\).`,
        R`\(\sum(x_i-\bar x)^2\sigma_i^2=1(1)+0(2)+1(9)=10\).`,
        R`\(Var(\hat\beta_1)=10/2^2=2.5\).`,
        R`Usual formula: \(\bar\sigma^2/SST_x=4/2=2\): it understates the true variance.`
      ],
      a: R`True variance 2.5 vs usual 2.`
    },
    'White’s estimator (simple)': {
      q: R`x = 1, 2, 3; OLS residuals 0.5, −1, 0.5. Compute the robust variance of \(\hat\beta_1\) and compare with the usual one.`,
      steps: [
        R`Replace each \(\sigma_i^2\) by \(\hat u_i^2\): 0.25, 1, 0.25.`,
        R`\(\sum(x_i-\bar x)^2\hat u_i^2=1(0.25)+0(1)+1(0.25)=0.5\).`,
        R`Robust variance: \(0.5/2^2=0.125\), so robust se = 0.354.`,
        R`Usual: \(\hat\sigma^2=SSR/(n-2)=1.5/1=1.5\) ⇒ \(1.5/2=0.75\), se = 0.866.`
      ],
      a: R`Robust se 0.354 vs usual 0.866. The robust one can be smaller.`
    },
    'White’s estimator (multiple)': {
      q: R`Partialling-out residuals of \(x_1\) are \(\hat r_{i1}=0.1,-0.3,0.3,-0.1\) (\(SSR_1=0.2\)); y is now 3.2, 3.8, 7.8, 9.2, so the fitted line is still \(\hat y=-1+3x_1-2x_2\) and the OLS residuals are \(\hat u_i=0.2,-0.2,-0.2,0.2\). Compute the robust variance of \(\hat\beta_1\).`,
      steps: [
        R`Check the residuals: they sum to 0 and are orthogonal to \(x_1\) and \(x_2\), as OLS residuals must be.`,
        R`\(\sum\hat r_{i1}^2\hat u_i^2=0.01(0.04)+0.09(0.04)+0.09(0.04)+0.01(0.04)=0.008\).`,
        R`\(SSR_1^2=0.2^2=0.04\).`,
        R`\(\widehat{Var}(\hat\beta_1)=0.008/0.04=0.2\), so robust se = \(\sqrt{0.2}=0.447\).`
      ],
      a: R`Robust se ≈ 0.447.`
    },
    'Variance model for WLS': {
      q: R`Savings: \(Var(u\mid inc)=\sigma^2\,inc\). Compare the error spread of families with income 20 and 80.`,
      steps: [
        R`h = inc: variances \(20\sigma^2\) and \(80\sigma^2\).`,
        R`Ratio of variances 4 ⇒ ratio of sds \(\sqrt4=2\).`
      ],
      a: R`The richer family’s error sd is twice as large.`
    },
    'WLS transformation': {
      q: R`Assignment Q5 model, \(Var(u\mid income)=\sigma^2income\). Transform the observation foodexp = 30, income = 25.`,
      steps: [
        R`\(\sqrt{h}=\sqrt{25}=5\).`,
        R`\(y^*=30/5=6\); \(x_0^*=1/5=0.2\) (replaces the intercept); \(x_1^*=25/5=5\).`,
        R`Run OLS of \(y^*\) on \(x_0^*\) and \(x_1^*\) <b>without</b> a constant.`
      ],
      a: R`Transformed observation: (6; 0.2, 5).`
    },
    'WLS objective': {
      q: R`Two observations both have residual 2; one has h = 4, the other h = 1. How much does each contribute to the WLS objective?`,
      steps: [
        R`Squared residual: 4 for both.`,
        R`Weights 1/h: 1/4 and 1.`,
        R`Contributions: \(4/4=1\) and \(4/1=4\).`
      ],
      a: R`The noisy observation (h = 4) counts four times less.`
    },
    'Averaged data': {
      q: R`City averages: city A has \(m=10{,}000\) people, city B 1,000. Compare the variances of their average errors and their WLS weights.`,
      steps: [
        R`\(Var(\bar u_A)=\sigma^2/10000\), \(Var(\bar u_B)=\sigma^2/1000\).`,
        R`\(h=1/m\) ⇒ weight \(1/h=m\): 10,000 vs 1,000.`
      ],
      a: R`City A gets 10 times the weight because its average is 10 times less noisy.`
    },
    'LPM variance estimate': {
      q: R`LPM fitted values \(\hat y=0.3\) and \(\hat y=1.05\). Compute \(\hat h\) and the WLS weights.`,
      steps: [
        R`\(\hat y=0.3\): \(\hat h=0.3(0.7)=0.21\), weight \(1/0.21=4.76\).`,
        R`\(\hat y=1.05\): \(\hat h=1.05(-0.05)=-0.0525&lt;0\): impossible as a variance.`,
        R`With fitted values outside (0, 1), use OLS + robust SEs instead (or adjust the fitted values).`
      ],
      a: R`0.21 (weight 4.76); the second observation breaks WLS.`
    }
  };
})();
