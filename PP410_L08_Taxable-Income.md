# PP410 Topic 8: Taxable Income Responses

> **Sources:** Lecture 8 slides (cited as "s."), Lecture 8 (24 Nov 2026), Lecture 9 slides ("L9 s.") and Lecture 9 (1 Dec 2026), Feldstein 1995 ("F"), Saez, Slemrod & Giertz 2012 ("SSG"), Kleven & Schultz 2014 ("KS"), Chetty, Friedman, Olsen & Pistaferri 2011 ("CFOP"), Diamond & Saez 2011 ("DS"), Problem Sets 6 and 7 of 2021 with handouts ("PS6", "PS7"), Class 9 notes, exam papers 2023–2026. Papers are cited by journal page.
> **How to use it:** each section opens with notes and ends with its questions. Every question is folded. Answer aloud first, then open it.
> **Looking something up?** Symbols and formulas are in section 15, and definitions in section 16.
> **Labels:** [outside] = not in the PP410 materials. [practice] = numbers or questions made up for this note. [own] = this note's own calculation or inference. [beyond syllabus] = don't revise it for the exam.
> **Short on time?** Read sections 1, 2, 3, 5 and 6, then do Q5, Q10, Q19, Q22, Q25, Q48 and the self-test.

**The topic in one sentence:** the elasticity of taxable income (ETI) adds up every way people respond to a tax, so under certain conditions it tells you both the revenue and the efficiency cost of raising a rate, but it is hard to estimate and governments can change it.

---

## Start here

### The week in five sentences

1. People respond to income tax by working less, but also by shifting, retiming or hiding income, and all of it shrinks what they report (**Part A**).
2. For a small tax rise, the revenue lost through those responses *is* the efficiency cost, and it also sets the rate at which revenue peaks (**Part B**).
3. One number, the elasticity of taxable income (ETI), sums up the responses, but it is hard to measure because top incomes change for many other reasons (**Part C**).
4. Early US estimates were above 1, and better designs point to roughly 0.1 to 0.4.
5. The ETI depends on the tax system, so a government facing a high one can cut the rate *or* close the escape routes (**Part D**).

### What this topic is worth

**The ETI, the Laffer rate or tax deadweight loss has been in all four past papers from 2023 to 2026**, and each paper had a 25-mark question on it. Lectures 8 and 9 are examined together, so treat this note and [[PP410_L09_Tax-Design]] as one block.

| Theme | Where it has appeared |
|---|---|
| Estimating the ETI from top income shares | 2023 A6, 2024 A4 (same question, near-identical wording), **2025 B3 (a–c)** |
| A better strategy than top income shares | **2025 B3 (d)**, 2026 B1 (b) |
| ETI vs labour supply elasticity, Denmark vs UK | 2023 A5 |
| Marginal deadweight loss | 2023 B3 (a), 2026 A3 |
| Laffer rate: formula, intuition, top vs flat | 2023 B3 (b–c), 2024 B3 (a), 2025 A4, 2026 B1 (a) |
| Avoidance, enforcement and the ETI | 2024 B3 (c–d), 2026 B1 (c) |
| Why not go all the way to the Laffer rate | 2024 B3 (b), 2026 B1 (d) |

**The pattern:** examiners want the formula, the identification assumption, the main threat, and what policy should do about it. None of the four papers has asked about bunching or named Chetty et al. (2011). That is a pattern in four papers, not a forecast.

### What you bring from earlier work

**You probably already have:** income and substitution effects, elasticities, deadweight-loss triangles, difference-in-differences (DiD), instrumental variables (IV).

**Lecture 8 adds:**
1. A broader outcome: reported taxable income, not hours of work.
2. A reason why that single number can be enough for welfare analysis.
3. A run of estimates that shrink as the research designs improve.
4. A formula that turns the number into a tax rate.

**Four habits to drop:**

| Tempting | PP410 says |
|---|---|
| Labour supply barely responds, so taxes are nearly free | People can also shift, hide or relabel income. Those responses cost revenue too |
| A tax elasticity is measured against the tax rate $\tau$ | It is measured against the **net-of-tax rate** $1-\tau$, so it is positive |
| A high ETI means "cut the rate" | It may mean "fix the tax base" |
| The ETI is a fact about people's preferences | It also depends on the tax code and on enforcement |

---

# Part A: What is the ETI?

## 1. Why hours of work miss most of the response

### 1.1 The puzzle: small labour supply responses

Lecture 7 ended on a comfortable result. Labour supply elasticities, at least for hours of prime-age men, are small. If the efficiency cost of a tax comes from people changing their behaviour, small elasticities mean cheap taxation.

Feldstein's challenge is that this looks at the wrong outcome. A tax on income doesn't care about hours. It applies to whatever number ends up on the tax return, and people can change that number in many ways without working one hour less. A surgeon facing a higher rate can take more pay as pension contributions. A company owner can leave profit inside the company. A plumber can leave a cash job off the form. Hours would show no response in any of these cases. Taxable income would.

So the literature changes its outcome variable from hours to **reported taxable income**.

### 1.2 The ETI, defined

Three symbols carry the whole topic:

- $z$ is **reported taxable income**: the number on the tax return.
- $\tau$ is the **marginal tax rate**: the share taken from one more pound.
- $1-\tau$ is the **net-of-tax rate**: the share you *keep* from one more pound.

The **elasticity of taxable income**, $\varepsilon$, is the percentage change in $z$ when the net-of-tax rate rises by 1%:

$$\varepsilon \equiv \frac{\%\text{ change in taxable income}}{\%\text{ change in the net-of-tax rate}}=\frac{dz/z}{d(1-\tau)/(1-\tau)}$$

Here $d$ means "a small change in". So with $\varepsilon=0.5$, letting people keep 10% more of each extra pound raises reported income by about 5%.

It is measured against what people *keep* because that is what drives the decision. It also makes the elasticity positive.

### 1.3 Four ways to report less income

The slides group the responses into four (s.4):

1. **Labour income:** hours, participation, migration, effort, job type, training, education.
2. **Capital income:** saving and portfolio choice.
3. **Tax avoidance:** legal shifting of income into untaxed or lower-taxed forms.
4. **Tax evasion:** illegal under-reporting.

The first two are mostly **real** responses, because economic activity itself changes. The last two are **reporting** responses, because the activity stays the same and the label changes. The ETI adds them all together.

Lecture 8 made the measurement point clearly. Splitting the channels needs demanding data: to see shifting you must link personal and company tax records, and to see evasion you need audits. Measuring the *total* needs only the tax return.

### 1.4 Why economists want this number

The slides give four reasons (s.5):

1. It is the **broadest** measure of response.
2. It captures margins that are **hard to observe** one by one, such as effort.
3. It determines the effect on **government revenue**.
4. **Under some conditions**, it determines economic efficiency and optimal tax policy.

The first three hold almost by construction, at least for the revenue from that one tax. The fourth is a theorem with assumptions attached. Section 2 shows where it comes from, and section 4 where it breaks.

### 1.5 How the ETI differs from the labour supply elasticity

The two elasticities can differ a lot, in the same country and for the same people. In general the ETI is at least as large, because it includes the labour response plus everything else.

That gives you a clean way to think about country comparisons. If Denmark has a lower ETI than the UK, it does **not** follow that Danes have less elastic labour supply. Denmark could have the same labour supply elasticity but fewer ways to avoid tax: broad bases, employers and banks reporting income directly to the tax authority, and strong enforcement. The gap would then sit in channels 3 and 4, not channel 1.

### 1.6 Questions

> [!question]- Q1. Name the four channels of taxable income response, and say which are real and which are reporting.
> Labour income and capital income are mostly real. Avoidance (legal) and evasion (illegal) are reporting responses. The ETI sums all four.

> [!question]- Q2. A minister says: "Hours of work barely respond to tax, so raising the top rate costs us almost nothing." What is missing?
> - Hours are only one margin. High earners can also shift income to company profits, pensions or capital gains, retime it, or under-report it.
> - All of these shrink the tax base and lose revenue, though hours don't move.
> - The relevant number is the ETI, which can be much larger than the hours elasticity.
> - **Best final line:** if most of the response is avoidance, the fix may be the base rather than the rate.

> [!question]- Q3. Why define the ETI against $1-\tau$ and not $\tau$?
> - What drives behaviour is what you keep from the next pound.
> - It makes the elasticity positive: keeping more raises taxable income.
> - It also gets the scale right. Feldstein's lowest group had its tax rate fall by 32% (22% to 15%), but the net-of-tax rate rose only 9% (78 to 85). The second number is the change in incentives (F p. 562).

> [!question]- Q4. Why is it easier to estimate the total response than its parts?
> The total only needs reported taxable income. Shifting needs linked personal and company records. Evasion needs audits, because the hidden income is missing from the return by definition.

---

# Part B: Why does the ETI matter?

## 2. Lost revenue is the efficiency cost

**Where we are:** the ETI measures how much reported income falls. This section shows why that fall is exactly the efficiency cost of a small tax rise.

### 2.1 What counts as an efficiency cost

A tax takes money from people. Most of that is a **transfer**: the taxpayer loses a pound and the government gains a pound. The efficiency cost is only what the taxpayer loses *over and above* what the government collects. In symbols, with $W$ the welfare loss in money terms and $R$ the revenue (PS7 notation):

$$DWL = W - R$$

The task is to work out how this changes when the rate rises slightly.

### 2.2 The argument in three steps

Raise $\tau$ by a small amount $d\tau$. Reported income then changes by a small amount $dz$.

**Step 1: what happens to revenue?** Two things. The government collects a bit more on every pound still reported, which is the mechanical effect $dM = z\,d\tau$. But reported income falls, and the government loses $\tau$ on each lost pound, which is the behavioural effect $dB=\tau\,dz<0$. So

$$dR = dM + dB$$

**Step 2: what happens to the taxpayer?** You might expect two losses here too: the extra tax, and the cost of rearranging their affairs. But the second one vanishes. The taxpayer was already at their optimum, so the last pound they earned was *just* worth earning. Dropping it costs them nothing, to a first approximation. This is the **envelope theorem**, the same step that did the work in [[PP410_L03_Unemployment-Insurance]]. So

$$dW = dM$$

**Step 3: subtract.**

$$dDWL = dW - dR = dM - (dM + dB) = -dB$$

**The marginal deadweight loss is the revenue lost through behaviour.** The mechanical part is a transfer and cancels.

### 2.3 Why the loss falls on the Treasury, not the taxpayer

Here is the point that usually causes trouble. If the taxpayer is indifferent about the last pound, why is there any loss at all?

Because the *government* is not indifferent. Before the change it was collecting $\tau$ on that pound. When the pound disappears, the taxpayer shrugs and the Treasury loses $\tau$. The tax wedge means private and social values differ at the margin, and the gap is exactly $\tau$.

That also explains why the first pound of tax is free. At $\tau=0$ there is no wedge, so nobody loses when the last unit goes.

### 2.4 Turning the argument into a formula

Now replace $dz$ with something we can estimate. From the definition of the elasticity, and using $d(1-\tau)=-d\tau$:

$$dz = -\varepsilon\cdot\frac{z}{1-\tau}\cdot d\tau$$

Put this into $-dB=-\tau\,dz$:

$$dDWL = \frac{\tau}{1-\tau}\cdot\varepsilon\cdot z\cdot d\tau$$

Look at what is on the right. We observe $\tau$ and $z$, and the government chooses $d\tau$. The only unknown is $\varepsilon$. That is what **sufficient statistic** means: you don't need to know *why* income fell, or anything else about preferences.

Read the formula for its four lessons (L9 s.9):

1. At $\tau=0$ the marginal cost is zero.
2. It **rises with the tax rate**, and faster than one-for-one, because $\tau/(1-\tau)$ is convex.
3. It rises with the **elasticity**.
4. It rises with the **income** being taxed.

> [!example] A worked example [practice]
> A flat tax of 50%, average income £40,000, ETI of 0.25. Raise the rate by 1 percentage point.
> - **Mechanical:** $0.01\times 40{,}000 = £400$ per person.
> - **Income change:** the net-of-tax rate falls from 0.50 to 0.49, or 2%. Income falls by $0.25\times 2\%=0.5\%$, which is £200.
> - **Behavioural:** $0.5\times 200=£100$ lost.
> - **Net revenue:** £300. **Extra deadweight loss:** £100.
>
> So each £3 the Treasury gains costs taxpayers £4. Check with the formula: $\frac{0.5}{0.5}\times0.25\times 40{,}000\times 0.01=£100$.

### 2.5 The diagram to draw in the exam

![[PP410_L08_ETI-diagrams.png]]

The diagram has taxable income on the horizontal axis and the net-of-tax rate on the vertical axis. The upward-sloping line is taxable income supply.

- Before the change, revenue is the rectangle between $1$ and $1-\tau$, out to $z$. The deadweight loss is the triangle to its right.
- Raise the rate, and the net-of-tax line drops by $d\tau$. Income falls from $z$ to $z'$.
- The government **gains** the thin horizontal strip $dM$.
- It **loses** the tall vertical strip $dB$, and that strip joins the deadweight-loss triangle.

Lecture 9 draws the same picture for labour supply, with hours on the horizontal axis and the wage on the vertical one. Either version should be acceptable if you label it.

### 2.6 Questions

> [!question]- Q5. Show in three steps that the marginal deadweight loss equals the behavioural revenue loss.
> 1. Revenue: $dR=dM+dB$, with $dM=z\,d\tau$ and $dB=\tau\,dz$.
> 2. Taxpayer welfare: $dW=dM$. The behavioural part drops out by the envelope theorem.
> 3. $dDWL=dW-dR=-dB$.
>
> **Key move:** the mechanical effect is a transfer, so it cancels.

> [!question]- Q6. If taxpayers are indifferent about the last pound they earn, why does losing it cost society anything?
> The taxpayer is indifferent, but the government was collecting $\tau$ on it. The loss falls on the budget. With $\tau=0$ there would be no loss.

> [!question]- Q7. Write the marginal deadweight-loss formula and give its four lessons.
> $dDWL=\frac{\tau}{1-\tau}\cdot\varepsilon\cdot z\cdot d\tau$. Zero at $\tau=0$; rising and convex in $\tau$; rising in $\varepsilon$; rising in $z$.

> [!question]- Q8. Raise a 20% tax by 1 point, then raise a 60% tax by 1 point. The ETI is the same. Why does the second do more damage? Give two reasons.
> - **Each lost pound costs more.** The Treasury loses 60p on it, not 20p.
> - **The same point is a bigger cut in what people keep.** It is 1 out of 40p, against 1 out of 80p, so people respond more.
> - Together these are the $\frac{\tau}{1-\tau}$ term.

---

## 3. How high can the top rate go?

**Where we are:** the same two effects, revenue gained and revenue lost, now tell us where revenue peaks.

### 3.1 The Laffer curve: two forces

Laffer's argument to Reagan starts from two points. A tax rate of 0% raises nothing. A rate of 100% also raises next to nothing, because nobody would earn or report income only to hand it all over. Revenue is positive in between, so the curve must rise and then fall (s.24).

Two forces shape it:

- **Mechanical:** a higher rate takes more from each pound reported.
- **Behavioural:** a higher rate means fewer pounds are reported.

At low rates the mechanical force wins. At high rates the behavioural force wins, for two reasons: each lost pound now costs the Treasury more, and a 1-point rise is a bigger *proportional* cut in what people keep. At the peak the two are equal. That is the **Laffer rate**.

To the left of the peak, tax cuts lose money. Only to the right do they pay for themselves. Which side a country is on is an empirical question, and it depends on the ETI.

### 3.2 The peak with one flat tax

Let $N$ be the number of taxpayers and $z$ their average income. Revenue is $R=\tau zN$. For a small rise $d\tau$:

$$dM=d\tau\cdot z\cdot N \qquad dB=\tau\cdot dz\cdot N=-\frac{\tau}{1-\tau}\,\varepsilon z\cdot d\tau\cdot N$$

Set $dM+dB=0$ and cancel $z$, $N$ and $d\tau$:

$$1=\frac{\tau}{1-\tau}\,\varepsilon \quad\Rightarrow\quad \boxed{\tau^*=\frac{1}{1+\varepsilon}}$$

Notice the link with section 2. The behavioural term is the marginal deadweight loss. So **at the Laffer rate, the entire mechanical gain is eaten by deadweight loss.** You are taking more from taxpayers and the Treasury receives nothing extra.

### 3.3 What alpha measures: how thin the top is

Real top rates apply only above a threshold, which we call $\bar z$. So before finding the top Laffer rate, we need to know how much of top earners' income sits above that line. Let $z$ now be the *average* income of people in the top bracket. Then

$$\alpha=\frac{z}{z-\bar z}=\frac{\text{their average income}}{\text{the part of it above the threshold}}$$

This is called the **Pareto parameter**.

$\alpha$ measures how **thin** the top of the distribution is.

- **Thick tail** (many very high incomes): average income is far above the threshold, most of it falls in the top bracket, and $\alpha$ is close to 1. The mechanical gain from a higher top rate is large.
- **Thin tail** (compressed incomes): average income is only just above the threshold, and $\alpha$ is large. There is little for the top rate to tax.

For the UK, Lecture 9 used a threshold of £125,000 and average income above it of about £250,000, so $\alpha=250/(250-125)=2$. For Scandinavia the slides give about 3.5. For the US, the slides give 1.8–2, while SSG and DS use 1.5.

### 3.4 The peak for the top bracket

A top rate only applies to income *above* the threshold $\bar z$. Someone on £200,000 with a threshold of £125,000 pays the top rate on £75,000. So revenue from the top bracket is $R=\tau(z-\bar z)N$.

Now redo the two effects:

- **Mechanical:** $dM = d\tau\,(z-\bar z)N$. This is *smaller*, because it applies only to the slice above the threshold.
- **Behavioural:** $dB=\tau\,dz\,N$. This is *unchanged*. The marginal incentive is the same as under a flat tax, so the whole of $z$ responds.

Set the sum to zero:

$$(z-\bar z)=\frac{\tau}{1-\tau}\,\varepsilon z \quad\Rightarrow\quad \boxed{\tau^*=\frac{1}{1+\alpha\varepsilon}},\quad \alpha=\frac{z}{z-\bar z}$$

Since $\alpha>1$, the top Laffer rate is **lower** than the flat-tax one for the same ETI. You get a full-sized response in exchange for a part-sized gain. If top earners also have a higher ETI, that lowers it further (PS7).

**What $\alpha$ does to the answer:** a thick tail ($\alpha$ close to 1) gives a high Laffer rate. A thin tail (large $\alpha$) gives a low one.

### 3.5 Is the UK near the peak?

The slides run the same calculation twice (s.26). Take the two ETIs as given for now. Part C shows where they come from.

| ETI | Where it comes from | $\tau^*$ with $\alpha=2$ | Reading |
|---|---|---|---|
| 0.5 | Similar to US estimates | $1/(1+1)=50\%$ | The UK is about at the Laffer point |
| 0.2 | Similar to Danish estimates | $1/(1+0.4)\approx70\%$ | The UK is well below it |

The policy conclusion turns on one uncertain number. That is why identification matters so much in this topic.

**How current is this?** The UK additional rate is still 45% on income over £125,140 in 2026–27, and stays there for earnings in 2027–28 (HMRC, Budget 2026 Annex A, updated Nov 2026) [outside].

**A gap in the slide's comparison.** It sets the 45% *income tax* rate against the Laffer rate. But the formula needs the **total** tax on an extra pound, because all of it is lost when income falls. SSG and DS do this for the US: they add state, Medicare and sales taxes to get 42.5%.

> [!example] The UK rate with everything included [own, outside]
> Take an employee over £125,140 in 2026–27. Employer National Insurance is 15%, employee National Insurance is 2%, and income tax is 45%.
> - The employer spends £1.15. The employee takes home £1.00 × (1 − 0.47) = £0.53.
> - Total tax: $1-0.53/1.15\approx54\%$.
> - If all of it is then spent on goods with 20% VAT, about 62%. That is an upper limit, because not everything carries full VAT.
>
> **So with an ETI of 0.5 the UK looks past the Laffer point, not at it. With 0.2 it is still below.** This is a rough calculation. It assumes workers ultimately bear employer National Insurance.

### 3.6 Why the Laffer rate is a ceiling, not a target

It maximises **revenue**, not welfare. It is the optimal rate only for a government that puts no weight on an extra pound for the people being taxed. With one flat tax that is the **Rawlsian** case, where only the worst-off count, and they live on the transfer that revenue pays for (L9 s.14).

If you care at all about top earners' extra consumption, stop earlier. Give their marginal pound a weight of $g$ relative to public funds:

$$\tau=\frac{1-g}{1-g+\alpha\varepsilon}$$

With $g=0$ you are back at the Laffer rate. (This is in DS p. 170, n. 7, rather than on the slides.)

Above the Laffer rate, a cut helps the taxpayer *and* raises revenue, so everyone can gain. Any such rate is **Pareto inefficient**. This is the one value-free claim in optimal tax (L9 s.17). Below it, the right rate depends on your social welfare function. More in [[PP410_L09_Tax-Design]].

### 3.7 Did Reagan's cuts pay for themselves?

Lecture 9 touched on this. The 1981 cut took the top rate from 70% to 50%. With an ETI of 0.5 and $\alpha=2$, the Laffer rate is 50%, so 70% was above it and cutting could have raised money. With 0.2, the Laffer rate is about 71% and it would not. The lecturer said it "maybe" raised revenue, and stressed that this is an estimate.

The later cut, from 50% to 28%, is much harder to defend. It needs an ETI above 0.5 for the top bracket even at the starting point, and much more by the end [own].

### 3.8 Questions

> [!question]- Q9. Derive the Laffer rate for a flat tax.
> $R=\tau zN$. $dM=z\,d\tau N$; $dB=-\frac{\tau}{1-\tau}\varepsilon z\,d\tau N$. Set $dM+dB=0$: $\frac{\tau}{1-\tau}\varepsilon=1$, so $\tau^*=\frac{1}{1+\varepsilon}$.

> [!question]- Q10. Derive the top-bracket Laffer rate, and explain why it is lower than the flat one.
> - $R=\tau(z-\bar z)N$. $dM=(z-\bar z)d\tau N$; $dB=-\frac{\tau}{1-\tau}\varepsilon z\,d\tau N$.
> - Setting the sum to zero gives $\tau^*=\frac{1}{1+\alpha\varepsilon}$, $\alpha=\frac{z}{z-\bar z}>1$.
> - **Intuition:** the extra tax falls only on income above the threshold, but the disincentive applies in full.

> [!question]- Q11. The threshold is £100,000 and average income above it is £300,000. The ETI is 0.4. Find $\alpha$ and $\tau^*$. [practice]
> $\alpha=300/200=1.5$. $\tau^*=1/(1+0.6)=62.5\%$.

> [!question]- Q12. Income inequality at the very top rises, so average income above the threshold goes up. What happens to $\alpha$ and to the Laffer rate?
> $\alpha$ **falls** and the Laffer rate **rises**. More of top incomes now sit in the top bracket, so the mechanical gain grows relative to the response.

> [!question]- Q13. Suppose the ETI is the same at every tax rate. Why does revenue still peak and then fall?
> - As the rate rises, each pound that disappears costs the Treasury more.
> - Each extra point is also a larger proportional cut in what people keep, so more pounds disappear.
> - The mechanical gain per point does not grow to match, and it shrinks as reported income falls. At some point the losses win.

> [!question]- Q14. Why is the Laffer rate an upper bound for any sensible government?
> Above it, cutting the rate raises revenue and leaves taxpayers better off. That is a Pareto improvement, so no social welfare function that respects Pareto would choose to be there.

> [!question]- Q15. Why is it misleading to compare the 45% additional rate with a 50% Laffer rate?
> When income falls, the Treasury loses National Insurance and VAT too. The formula needs the combined marginal rate. For a UK employee that is roughly 54% before VAT [own], so the comparison understates how close the UK is to the peak.

---

## 4. When the ETI misleads

**Where we are:** sections 2 and 3 treated every lost pound as a full loss of $\tau$. This section shows when that is wrong.

### 4.1 Five cases where the result fails

The result needs every pound that leaves the tax base to be a pure loss of $\tau$ to society. KS state the general condition: there must be a **single wedge** between the social costs and benefits of *any* change in taxable income, whatever caused it (KS p. 271, n. 1). It fails in five main cases.

| What breaks it | Why | Direction |
|---|---|---|
| **Income shifts to another taxed base** (e.g. company profits) | The Treasury gets some revenue back there | ETI **overstates** the cost |
| **Income shifts across time** | Revenue returns in another year | Overstates |
| **The response has external benefits** (e.g. charitable giving) | The "lost" income does some social good | Overstates |
| **Evasion with fines** | Some of what people lose in fines is gained by the government (Chetty 2009, via SSG) | Overstates |
| **People don't optimise** | The envelope step fails: they aren't indifferent at the margin [own] | Either way |

SSG also assume **no income effects**. With income effects, efficiency analysis needs the *compensated* elasticity (see [[PP410_L07_Labour-Supply]]). They argue income effects look small for reported income, and KS find the same in Denmark (KS p. 292).

### 4.2 Adjusting for income that turns up elsewhere

SSG extend the formula. Suppose a fraction $s$ of the income that leaves the personal base reappears in another base taxed at rate $t$. Each lost pound then costs the Treasury $\tau - s\,t$, not $\tau$:

$$dR = dM\left[1-\frac{\tau - s\,t}{1-\tau}\cdot \varepsilon\,\alpha\right]$$

Their illustration for the US uses $\alpha=1.5$, $\varepsilon=0.25$ and a combined top rate of 42.5%. With no shifting, 27.7% of the mechanical revenue is lost. If half the response reappears in a base taxed at 30%, only 17.9% is lost, and the Laffer rate rises from 72.7% to 76.8% (SSG pp. 9–11).

**The lesson for an exam:** a large personal ETI doesn't settle the matter. Ask where the income went. If it turned up as company profit, the personal ETI overstates both the revenue loss and the efficiency cost.

### 4.3 Questions

> [!question]- Q16. When does the ETI stop being a sufficient statistic? Give two cases and the direction of the error.
> - **Shifting to another taxed base or year:** some revenue comes back, so the ETI overstates the cost.
> - **Responses with external benefits**, such as charitable giving: also overstates.
> - The general condition is a single wedge between social cost and benefit for every kind of response (KS n. 1).

> [!question]- Q17. A firm answers a tax rise by giving staff free gym membership instead of pay. Does the ETI still measure the efficiency cost?
> Yes, if the perk is untaxed and has no external effects. The worker values the perk at just less than its cost, and the Treasury loses $\tau$. SSG list untaxed fringe benefits alongside reduced labour supply as cases where the basic formula works (SSG p. 10). It fails only when the income reappears somewhere that *is* taxed.

---

# Part C: How big is the ETI?

## 5. Four reasons it's hard to measure

**Where we are:** Part B showed that the policy answer turns on one number. Before looking at any estimates, here is what can go wrong. Every study in Part C is an attempt to deal with these four problems.

### 5.1 Your income sets your tax rate

You can't just compare people whose tax rates went down with people whose rates went up. In a progressive system, **your tax rate depends on your income**, and your income is the outcome.

Take someone on £48,000 facing 20%, with a 40% bracket starting at £50,000. Suppose the 20% rate is cut to 10%. They work more and reach £51,000. Their marginal rate is now 40%. The data show a rate that went *up* from 20% to 40% and income that rose. You would conclude that higher taxes make people work harder. (This is the PS6 handout's example.)

Economists call this **endogeneity**: the thing you are using as a cause is partly a result. Every study needs a tax change that people didn't bring on themselves, so they all use **reforms**.

### 5.2 Top incomes were rising anyway

Reforms bring a new problem. In the US, top tax rates came down over the same decades that inequality went up. Technology, globalisation and changing pay norms would have raised top incomes without any tax cut. A study that compares the rich before and after will credit the tax cut with some of that growth.

### 5.3 Lucky years fade

Suppose you pick out this year's top earners and follow them. Some are always rich. Others just had a very good year, and next year their income will fall back whatever happens to tax. This is **mean reversion**. It affects any study that sorts people by their income in one starting year.

### 5.4 People move income between years

Reforms are announced before they start. If a tax rise is coming in January, a December bonus looks attractive. Income jumps before the reform and drops after it, though nobody has changed how much they earn overall. A short comparison mistakes this **retiming** for a lasting response.

### 5.5 Which way each problem pushes the estimate

For inequality and mean reversion, the direction depends on whether the reform is a cut or a rise. **Both flip when the reform is a tax rise.** This is a common slip, so learn the table:

| Threat | Top-rate **cut** | Top-rate **rise** |
|---|---|---|
| Rising inequality | ETI biased **up** | ETI biased **down** |
| Mean reversion | ETI biased **down** | ETI biased **up** |

The logic: ask what the threat does to top incomes, then ask whether that looks like a response to this reform. SSG make this point about mean reversion and recommend using both rises and cuts (SSG p. 28).

**Retiming** usually makes the short-run estimate too large in both cases, because people move income towards the low-tax year.

### 5.6 How each study tackles them

| Problem | Main fix | Where to see it |
|---|---|---|
| Income sets the tax rate | Use tax changes caused by a reform, not by your own response | Sections 6 to 8 |
| Inequality was rising | Time trends, or a country where inequality was stable | Sections 6 and 8 |
| Mean reversion | Control for starting income, or compare people with the same income | Sections 7 and 8 |
| Retiming | Use a longer window | Section 6 |

Bunching (section 9) avoids before-and-after comparisons altogether, but has its own weakness.

### 5.7 Questions

> [!question]- Q18. Why can't you regress income on the actual net-of-tax rate?
> In a progressive system income determines the rate. Someone who responds to a cut by earning more may move into a higher bracket, so a tax cut can look like a tax rise. The regressor is caused by the outcome.

> [!question]- Q19. Rising inequality and mean reversion: give the direction of bias for a top-rate cut and for a top-rate rise.
> **Cut:** inequality up, mean reversion down. **Rise:** inequality down, mean reversion up. Work it out by asking what the threat does to top incomes, and whether that looks like a tax response.

> [!question]- Q20. A country *raises* its top rate while inequality is rising for non-tax reasons. Which way is the ETI biased?
> **Downwards, possibly to a negative number.** Top incomes keep growing despite the rise, which hides any true fall. This helps explain why 1991 vs 1994 gives −0.39.

> [!question]- Q21. A lottery winner is in this year's top 1%. Why does she cause trouble for a study that follows the top 1% after a tax cut?
> Her income will fall next year whatever happens to tax. The study sees a top earner's income drop after a tax *cut*, which hides part of any true response. The ETI is biased down.

---

## 6. Top income shares: big but fragile estimates

### 6.1 The idea: compare top incomes with everyone else

The US has changed its top tax rate many times, by large amounts. The top marginal rate was 94% in 1944–45, 91% before 1964, 70% before 1981, 50% before 1986, and 28% by 1988. It then rose to 39.6% in 1993 and fell to 35% by 2003 (s.7).

If top earners respond to tax, their reported income should jump when the rate falls. To separate that from general economic growth, compare them with everyone else. A neat way to do both at once is to use their **share** of total income:

$$s_t = \frac{\text{taxable income of the top group}}{\text{taxable income of the whole population}}$$

If the whole economy grows by 5%, the share doesn't move. It moves only if the top group grows faster or slower than everyone.

### 6.2 What the US graph shows

The slides plot the top 1% share against that group's average marginal rate, 1960–2006 (s.9), and then the same for the next 9% (s.10). Four things stand out (s.11):

1. The top 1% share **starts rising in 1981**, just when its tax rate starts falling.
2. It **jumps in 1986–88**, exactly when the Tax Reform Act of 1986 (TRA86) cuts the rate.
3. It **keeps rising in the 1990s**, even though the top rate goes *up*.
4. The **next 9%** share is smooth throughout. That group's tax rate also moved a lot, and nothing happened.

The first two suggest a large response. The last two should worry you. Something other than tax was pushing up top incomes, and a group just below the top didn't react to tax at all.

### 6.3 From one reform to an elasticity

Take the years just before (0) and after (1) a reform. As above, $s$ is the top group's income share, and $\ln$ is the natural log, so a change in logs is roughly a percentage change:

$$\varepsilon = \frac{\ln s_1 - \ln s_0}{\ln(1-\tau_1)-\ln(1-\tau_0)}$$

The top line is the percentage change in the share. The bottom line is the percentage change in the net-of-tax rate.

> [!example] TRA86 by hand [own]
> Reading the graph roughly, the top 1% share went from about 9.2% to 13.2%, and the group's average marginal rate from about 45% to 29%.
> - Share: up about 43%, or 0.36 in logs.
> - Net-of-tax rate: 55p to 71p, up about 29%, or 0.255 in logs.
> - Ratio: about 1.4. SSG report **1.36** from the exact series.

**Why this is a DiD.** The log share is the log of top income minus the log of population income. So the change in the log share is the percentage change for the top group *minus* the percentage change for the population. The top group is the treatment group and the population is the control.

Two approximations hide here. The "control" group includes the treated, which slightly understates the response. And the method assumes the control group's tax rate didn't change (SSG p. 19). The lecturer called the first an error the literature is happy to live with, provided the top group is small.

### 6.4 The assumption behind it

**Absent the tax change, the top income share would have stayed constant** (s.12). This is parallel trends in another form: top incomes and average incomes would have grown at the same rate.

Say it in exactly those terms in an exam. "No confounders" is too vague to earn full marks.

### 6.5 Using every reform, and why the estimate is too high

One reform gives one number, and it could be a coincidence. Using the whole series gives a regression (s.13):

$$\ln s_t = \varepsilon\cdot\ln(1-\tau_t)+u_t$$

Here $u_t$ is everything else that moves the top share in year $t$. The assumption is now slightly weaker. The share may move for non-tax reasons, as long as those movements are **uncorrelated with the top rate**.

That is still hard to believe. From 1960 to 2006, top rates trended down and inequality trended up. The regression will credit tax cuts with *everything* that raised top incomes: skill-biased technical change, globalisation, superstar markets, changing pay norms and policies favouring the rich (s.16). Lecture 8 added financial deregulation.

**The bias is upward.** The figure below shows why. The estimate counts the full gap between the actual path and a flat line, but the true effect is only the gap above the rising trend.

### 6.6 Why time trends help but don't cure it

The natural fix is to let the share have its own trend:

$$\ln s_t = \varepsilon\cdot\ln(1-\tau_t)+\beta_1 t+\beta_2t^2+\beta_3t^3+u_t$$

The $\beta$ terms draw a smooth curve through time. Now the tax effect is identified only from movements *around* a smooth curve, such as the jump in 1986–88. The assumption becomes: any non-tax change correlated with reforms is fully captured by the cubic trend (s.14).

Here is what happens to the estimates (s.15; SSG Table 1):

| | Top 1% | Next 9% |
|---|---|---|
| **Single reforms** | | |
| 1981 vs 1984 | 0.60 | 0.21 |
| 1986 vs 1988 (TRA86) | 1.36 | −0.20 |
| 1992 vs 1993 | 0.45 | – |
| 1991 vs 1994 | −0.39 | – |
| **Full series, 1960–2006** | | |
| No trend | 1.71 (0.31) | 0.01 (0.13) |
| Linear | 0.82 (0.20) | −0.02 (0.02) |
| Linear and square | 0.74 (0.06) | −0.05 (0.03) |
| Linear, square and cube | 0.58 (0.11) | −0.02 (0.02) |

The estimate falls by two-thirds as trends are added. This has two readings, and a good answer gives both:

- **Trends help.** They remove slow-moving inequality that has nothing to do with tax, so 0.58 is more believable than 1.71.
- **Sensitivity is itself bad news.** Nobody knows the right trend. If the answer depends heavily on an arbitrary choice, the variation underneath isn't convincing.

Nor can you just keep adding flexibility. The tax rate varies only over time. With a dummy for every year, nothing would be left to estimate from. **Rich enough controls soak up all the identifying variation** (s.14).

### 6.7 Why the 1993 reform gives two opposite answers

Look again at the two rows for the 1993 rise. Same reform, same group, and the elasticity is +0.45 or −0.39 depending on the years.

The rise was expected once Clinton won in late 1992. High earners pulled bonuses and stock options *forward* into 1992 to be taxed at the old rate. That made 1992 look high and 1993 look low, so the one-year comparison finds a big response. Widen the window to 1991–94 and it disappears, because the income had only been moved.

So a before-and-after estimate mixes a **permanent** response with **retiming**. The short-run number overstates what the tax does to income in the long run. TRA86 has the same problem in reverse: people had a reason to delay income from 1986 to 1987 and 1988 [own].

### 6.8 Questions

> [!question]- Q22. Write the top-share estimator and state its identification assumption.
> $\varepsilon=\frac{\ln s_1-\ln s_0}{\ln(1-\tau_1)-\ln(1-\tau_0)}$. Assumption: absent the tax change, the top income share would have stayed constant, i.e. top and average incomes would have grown at the same rate.

> [!question]- Q23. Why is the change in the log share a difference-in-differences?
> $\Delta\ln s$ = percentage change in top income minus percentage change in population income. First difference: before and after. Second: top group against the population.

> [!question]- Q24. A top rate falls from 60% to 50%, and the top share rises from 10% to 11%. Estimate the ETI. [practice]
> - Share: up 10%.
> - Net-of-tax rate: 40p to 50p, up 25%.
> - ETI ≈ 10/25 = **0.4**. (Exact logs give 0.43.)

> [!question]- Q25. Inequality is rising for non-tax reasons while top rates are being cut. Which way is the ETI biased, and why?
> **Upwards.** The method credits the tax cut with all of the rise in top incomes, including the part that would have happened anyway.

> [!question]- Q26. Why do time trends help, and why can't you add as many as you like?
> - They absorb slow non-tax changes, so the tax effect is identified from sharp movements around reforms.
> - Tax rates vary only over time. A flexible enough trend explains everything and leaves no variation for the tax rate.
> - In between, the choice is arbitrary. The drop from 1.71 to 0.58 tells you the design is fragile.

> [!question]- Q27. What do you learn from the next 9%?
> Their marginal rate moved a lot and their share didn't. Either the ETI is concentrated at the very top, or the top 1% result is partly non-tax trends that only affected the top 1%. The graph can't tell you which.

> [!question]- Q28. The 1993 reform gives +0.45 and −0.39. Explain.
> Retiming. The rise was anticipated, so income was pulled into 1992. Comparing 1992 with 1993 picks up that shift. Comparing 1991 with 1994 mostly avoids it, and then the upward trend in top incomes dominates.

---

## 7. Feldstein (1995): the same people, but unequal groups

**Where we are:** income shares lump everyone together. Feldstein follows individual taxpayers instead.

### 7.1 What was new: following the same taxpayers

Feldstein was the first to follow the **same taxpayers** before and after a tax reform to estimate the ETI. Earlier work, such as Lindsey (1987), compared separate cross-sections and had to assume that the top 1% in one year were the same people as the top 1% in another.

| | Feldstein (1995) |
|---|---|
| **Question** | How much does taxable income respond to the net-of-tax rate? |
| **Data** | Treasury panel of tax returns for 1985 and 1988. More than 4,000 taxpayers in the panel; married, non-aged couples in the analysis |
| **Policy** | TRA86, which cut the top rate from 50% to 28% and broadened the base |
| **Design** | DiD across groups defined by their **1985** marginal rate |
| **Finding** | ETI of at least 1, and up to 3 |
| **Implication** | Raising top rates brings in little revenue. He applied this to the 1993 rise |

### 7.2 How he compares the groups

He sorts people by their marginal rate in 1985. Those at the top got the biggest cuts, so they are "more treated". There is no untreated group, because almost everyone's rate fell.

In the formula, $T$ is the more-treated group, $C$ is the comparison group, and $\Delta$ is the change from 1985 to 1988:

$$\hat\varepsilon=\frac{\Delta\ln z^T-\Delta\ln z^C}{\Delta\ln(1-\tau^T)-\Delta\ln(1-\tau^C)}$$

| Group (1985 rate) | People | Net-of-tax rate | Taxable income |
|---|---|---|---|
| Medium (22–38%) | 3,538 | +12.2% | +6.2% |
| High (42–45%) | 197 | +25.6% | +21.0% |
| Highest (49–50%) | **57** | +42.2% | +71.6% |

Compare High with Medium: income rose by 14.8 points more, and the net-of-tax rate by 13.4 points more. The ratio is **1.10**. The Highest vs High comparison gives **3.05** (F p. 565).

### 7.3 Why the comparison group must respond equally

1. **Parallel trends:** without the reform, the groups' taxable incomes would have grown at the same rate.
2. **The same elasticity in each group.** This one is easy to forget. It is needed because the control group was *also* treated.

To see why the second matters, suppose the control group got half the tax cut and didn't respond at all, while the top group has a true elasticity of $\varepsilon_T$. The top line of the ratio picks up the full response. The bottom line is only half the top group's tax change. The estimate comes out at **twice** the true value (SSG p. 26).

This is realistic for TRA86. The next 9% had a cut about half the size of the top 1%'s, and an elasticity near zero.

### 7.4 Four sources of bias

**Rising inequality pushes the estimate up.** If top incomes were pulling away anyway, the top group's extra growth isn't all due to tax.

**Mean reversion pushes it down.** People are sorted by *1985* income. Some were at the top because 1985 was a lucky year, and their income would have fallen back anyway. That drags down the top group's measured growth. Feldstein notes this himself (F p. 562, n. 16).

**Unequal elasticities push it up,** for the reason in 7.3.

**Changes in the tax base can go either way.** TRA86 cut rates *and* closed loopholes. If the definition of taxable income gets broader, taxable income rises on paper with no change in behaviour. Feldstein adjusts for the main rule changes, but not perfectly.

The first two directions are for a tax **cut**. They flip for a rise (5.5).

### 7.5 Other weaknesses

- **57 people** carry the headline number.
- **Two years of data**, so pre-trends can't be checked.
- **Capital gains are excluded**, so shifting between gains and ordinary income is missed.
- **Only the short run**, with possible retiming around 1986.
- **Some of the rise was shifting.** After 1986 the top personal rate fell below the corporate rate, so businesses reorganised to be taxed as personal income (S-corporations). SSG attribute about a third of the 1986–88 rise in the top 0.01% share to this (SSG p. 33). The Treasury partly lost elsewhere what it gained here.

### 7.6 Why controlling for income doesn't fully solve it

Later US papers control for income in the starting year, to mop up both mean reversion and inequality trends. But the tax change itself depends on income. The more flexibly you control for income, the less tax variation is left. It is the time-trend problem again, in a different dimension.

SSG show how fragile this is using the 1993 reform and a much larger panel. The estimate is 1.40 with no income controls, then falls to around 0.5–0.6 with controls once more years are added, and to 0.14 with a different instrument (the variable used to isolate the part of the tax change people didn't choose) (SSG Table 2, next 9% as the control).

**What you want is people with the same income who get different tax changes.** That is the case for Denmark.

### 7.7 Questions

> [!question]- Q29. State Feldstein's design and its two identifying assumptions.
> DiD on a panel of the same taxpayers in 1985 and 1988, grouped by their 1985 marginal rate. Assumptions: parallel trends in taxable income across groups without the reform, and equal elasticities, because the comparison group was also treated.

> [!question]- Q30. Why is following the same people better than comparing the top 1% in two different years? What new problem does it create?
> - **Better:** the top 1% in 1988 are not all the same people as in 1985, so a change in the average may just reflect who is in the group.
> - **New problem:** you sort people by one starting year, which brings in mean reversion.

> [!question]- Q31. The control group got half the tax cut and has a zero elasticity. By how much is the estimate wrong?
> It is double the true top elasticity. The response in the numerator is complete, but the tax change in the denominator is only the *difference* between groups, i.e. half.

> [!question]- Q32. Why does it matter that TRA86 also broadened the base?
> - Reported taxable income rises mechanically when more is counted.
> - The elasticity itself changes, because there are fewer ways to avoid tax afterwards. The estimate then mixes two different ETIs (SSG p. 31).

> [!question]- Q33. S-corporation income surged after 1986. What does that do to the ETI and to its interpretation?
> It raises the measured personal ETI. But the income came from the corporate base, so total revenue changed by less, and no new activity was created. The ETI overstates the efficiency gain from the cut.

---

## 8. Denmark (Kleven & Schultz 2014): the same income, different tax changes

### 8.1 Why Denmark is a better place to look

The US evidence has two diseases: inequality was rising, and tax changes were tied to income. Denmark has neither.

- **A stable income distribution.** The Danish top 1% share stayed around 4–5% for the whole period. The US share roughly doubled. Without an inequality trend, that bias goes.
- **Tax changes not tied to income level.** Danish reforms changed rates, moved thresholds, and began taxing labour income, capital income and deductions differently. Two people with the *same* income but a different *mix* could get opposite tax changes.

The slides add two more advantages (s.17): administrative data on the full population over 25 years, and clear graphs around a large 1987 reform.

| | Kleven & Schultz (2014) |
|---|---|
| **Question** | How large is the ETI when it is cleanly identified? |
| **Data** | Full Danish population since 1980; about 37 million observations in the estimation sample |
| **Policy** | Reforms of 1987, 1994, 1999 and 2004 |
| **Design** | (1) DiD around 1987; (2) panel regressions on three-year changes, instrumented with mechanical tax changes |
| **Finding** | Modest elasticities: 0.2–0.3 around 1987, about 0.05–0.10 for labour income using all reforms |
| **Implication** | Broad bases and strong reporting let a country run high rates with small responses |

### 8.2 Isolating the tax change people didn't choose

Section 5.1 showed the problem: earning more can push you into a higher bracket, so your tax rate is partly your own doing.

The fix is to ask a different question: **what would this person's rate have become if their income had not changed?** That is the **mechanical** tax change. It uses the new tax law and the *old* income, so it can't be contaminated by the response.

### 8.3 The 1987 comparison, step by step

Using 1986 incomes, they predict who gets a tax cut (treatment) and who gets a tax rise (control). Then:

$$\ln z_{it}=\beta_0\,After_t+\beta_1\,Treat_i+\varepsilon\cdot\ln(1-\tau_{it})+\nu_{it}$$

Here $i$ is a person and $t$ a year. $After_t$ is 1 after the reform, $Treat_i$ is 1 for people due a tax cut, and $\nu_{it}$ is everything else. The ETI is $\varepsilon$, with $\ln(1-\tau_{it})$ **instrumented by** $After_t\times Treat_i$ (s.21).

In PP419 terms:
- **First stage:** the reform moves the treated group's actual net-of-tax rate relative to the controls'.
- **Reduced form:** it moves the treated group's income relative to the controls'.
- **The ETI is the ratio of the two,** as in a Wald estimator.
- **Exclusion:** being in the treated group after 1987 affects income only through the tax rate.

### 8.4 What they find: modest responses

The graph is the paper's best argument. From 1982 to 1986 the two groups' labour incomes are on top of each other. In 1987 they split, and most of the gap opens within three years.

| Estimate | Elasticity |
|---|---|
| Labour income, 1987 DiD | 0.214 (0.011) |
| – those with large tax cuts | 0.257 |
| – those with small tax cuts | 0.186 |
| Capital income, 1987 DiD | 0.278 (0.063) |
| Labour income, all reforms, wage earners | about 0.05 |
| Labour income, all reforms, self-employed | about 0.10 |
| Capital income, all reforms | 2–3 times the labour figure |
| Labour income, reforms after 1987 only | about 0.02–0.04 |
| Total taxable income, 1987 reform | about 0.19 |

Four patterns to remember:

1. **Modest overall.** Far below 1 to 3.
2. **Capital responds more than labour.** It is easier to move.
3. **Bigger reforms give bigger elasticities.** Section 9 explains why.
4. **Results don't depend on the specification,** unlike the US. Once *some* control for starting income is included, the exact form hardly matters.

That last qualifier matters. With *no* income control the wage-earner elasticity comes out at about −0.19 (KS Table 3). Mean reversion is still there in Denmark. What has gone is the inequality trend, so one simple control is enough.

### 8.5 Why is Denmark lower than the US?

The slides give two answers (s.22), and you should give both:

1. **Better identification.** The US numbers may be inflated by trends. If so, the gap isn't real.
2. **A truly lower ETI.** Danish bases are broad, so there are few places to move income to. Employers and banks report directly to the tax authority, so there is little scope to hide it.

KS say openly that they can't separate the two (KS pp. 298–9). The second point also leads to the best policy insight of the week, in section 11.

### 8.6 What Denmark can't tell us

- **External validity:** one small, high-trust country with excellent enforcement.
- **The control group was treated too**, with tax rises. So the DiD also needs similar elasticities in both groups [own].
- **Three-year windows** can't show career, education or business-formation responses.
- **Income types are substitutes.** They find evidence consistent with some shifting between labour and capital income. With several bases, a single overall ETI is not a sufficient statistic: you need own- and cross-tax elasticities (KS p. 274).

### 8.7 Questions

> [!question]- Q34. Give the two features of Denmark that fix the two main problems in US studies.
> A stable income distribution removes bias from inequality trends. Tax changes that weren't tied to income level mean you can compare people with similar incomes, which reduces the bias from mean reversion.

> [!question]- Q35. What is a "mechanical" tax change, and why is it a valid instrument?
> New tax law applied to pre-reform income. It reflects only the law, not behaviour. It still depends on *pre-reform* income, so you need that income not to predict growth for other reasons. That is why inequality trends and mean reversion remain the threats.

> [!question]- Q36. Describe the 1987 design as an IV: instrument, first stage, reduced form, exclusion.
> Instrument: $After\times Treat$. First stage: it shifts the net-of-tax rate. Reduced form: it shifts taxable income. ETI = reduced form ÷ first stage. Exclusion: the groups' incomes would have moved together but for the tax change, which the matching 1982–86 trends support.

> [!question]- Q37. Danish ETIs are about 0.2 and early US ones above 1. Give two explanations and say what each implies for UK policy.
> - **Identification:** the US figures are biased up, so the true UK figure may also be low and there is room to raise more.
> - **Tax system:** Denmark's low ETI comes from its base and enforcement. The UK can't borrow the number without borrowing the system.

---

## 9. Bunching: why small estimates can mislead

*Lecture 9 covered the basic method and Saez's graph, then ran out of time. The Chetty et al. slides (s.32–35) were not discussed in either recording, so 9.4–9.6 rest on the slides and the paper.*

### 9.1 Why people pile up at a threshold

A **kink** is an income level where the marginal rate jumps. Below £50,270 you keep 80p of an extra pound before National Insurance. Above it you keep 60p.

Think about people who would have chosen to earn a little more than the threshold under the lower rate. With the higher rate above it, the extra pounds are no longer worth it, so they cut back. But they won't go *below* the threshold, because there the old, better rate still applies. They stop exactly **at** it. If enough people do this, the income distribution has a spike there.

A **notch** is stronger. The *average* rate jumps, so crossing the line by £1 costs you a lump of money. Losing a whole benefit at a threshold is an example.

### 9.2 How the size of the pile reveals the ETI

Saez's (2010) insight is that the **size** of the spike tells you how far people moved. Follow the slide's two people (s.29):

- **L** would choose exactly $z^*$ with or without the kink.
- **H** would have chosen $z^*+dz^*$ under the lower rate, and is just willing to come down to $z^*$.

Everyone between L and H bunches. So the excess mass at $z^*$ equals the number of people who used to sit between $z^*$ and $z^*+dz^*$. Count the excess, compare it with the normal density, and you get $dz^*$. The person H then gives the elasticity, where $t$ is the lower tax rate and $dt$ is the jump at the kink:

$$\frac{dz^*}{z^*}=\varepsilon\cdot\frac{dt}{1-t}$$

More bunching means people came from further away, which means a larger elasticity. The figure below shows this.

**The identification assumption:** without the kink, the distribution would have been *smooth* through that point. There is no control group and no before-and-after. A good check is whether the spike follows the threshold when it moves.

### 9.3 The puzzle: employees don't bunch

At the first kink of the US EITC, the **self-employed** bunch sharply. **Wage earners** don't bunch at all (s.31).

Lecture 9 gave the reading. An employee can't pick their annual pay to the dollar. They choose between, say, a 20-hour job and a 40-hour job. The self-employed can choose what they earn, and also what they *report*. So the spike may be partly misreporting.

This leaves a puzzle. Does the absence of bunching among employees mean they don't care about taxes, or that they can't act on it?

### 9.4 Chetty et al. (2011): frictions hide the response

| | Chetty, Friedman, Olsen & Pistaferri (2011) |
|---|---|
| **Question** | Do adjustment costs and employers' constraints make measured elasticities too small? |
| **Data** | Danish population tax records matched to employers, 1994–2001 |
| **Design** | Bunching at large and small tax kinks, plus DiD on small reforms |
| **Finding** | Bigger kinks, and kinks that affect more workers, produce bigger elasticities |
| **Implication** | Small micro estimates may understate the long-run, economy-wide response |

The model has two frictions. Workers pay a **search cost** to change jobs, and firms offer jobs with **fixed hours**. Suppose a tax change would make your ideal income slightly lower. If the gain from adjusting is worth £50 and changing jobs costs you £500, you stay put [practice]. Your *true* elasticity isn't zero, but your *observed* one is.

The benchmark model without frictions says the elasticity should be the same whatever the size of the tax change. With frictions, it depends on two things.

**Size.** A big change is worth reacting to. At the top Danish kink, the net-of-tax rate falls by about 30%, and there is a clear spike. At the middle kink it falls by about 10%, and there is almost none: the excess mass is 0.06, when the top-kink elasticity predicts 0.16 (CFOP p. 784). For small tax reforms the estimate is about zero.

**Scope.** This is the original part. Employers and unions design jobs around what *most* workers want. About 60% of Danish wage earners have almost no deductions, so they all hit the top bracket at the same wage. Unions therefore bargain pay to sit at that point.

### 9.5 The proof: teachers who bunch at someone else's threshold

The proof is a group that bunches at a kink it doesn't face. Some teachers have deductions over DKr 20,000, so they don't start paying the top tax until they earn at least DKr 20,000 *more* than their colleagues. If individuals were choosing, they would bunch further up. In fact their pay spikes at the **same** place as everyone else's (s.35; CFOP p. 791).

They are there because the teachers' contract is written for the majority. The authors call this **aggregate bunching**.

**The placebo:** the self-employed have no boss, no contract and no job search. If frictions explain the patterns, they shouldn't show them. They don't: they bunch at large *and* small kinks, and don't bunch at a kink that isn't theirs. Their implied elasticity is 0.24, against about 0.01 for wage earners. Around 40% of their bunching is evasion, and removing it gives 0.14 (CFOP p. 801).

### 9.6 Small reforms vs whole-economy change

A **micro** elasticity comes from a small tax change that hits some people. A **macro** elasticity is what happens when a whole country lives under a different tax system, with time for jobs, contracts and careers to change. Frictions shrink the first more than the second.

Even so, be careful. The elasticity at the largest kink is still tiny. The authors' calibrations suggest the underlying one is about ten times larger, but they say the paper doesn't estimate it, and that it doesn't justify the values above 1 used in some macro models (CFOP p. 754).

The slides' three lessons (s.36):
1. People do respond to tax incentives.
2. Adjustment costs can mute the response, which may explain small micro estimates.
3. Avoidance and evasion explain much of the bunching we see, and probably much of the ETI.

### 9.7 Questions

> [!question]- Q38. Kink or notch: which is the start of a higher-rate band, and which is losing a whole benefit at £15,000?
> The higher-rate band is a kink: only the marginal rate changes. Losing the whole benefit is a notch: the average rate jumps, so crossing the line makes you worse off overall.

> [!question]- Q39. Explain in words how the amount of bunching reveals the ETI.
> The spike contains everyone who would have earned between $z^*$ and $z^*+dz^*$. A bigger spike means people came from further up, so a given change in the net-of-tax rate moved income by more. That is a higher elasticity.

> [!question]- Q40. What is the identification assumption for bunching? How would you support it?
> Without the kink, the income distribution would be smooth there. Check that the spike moves when the threshold moves. In Denmark it follows the threshold rather than inflation or wage growth (CFOP p. 779–81).

> [!question]- Q41. Why do the self-employed bunch at the EITC kink when wage earners don't?
> They can adjust earnings freely and can choose what to report. Wage earners face fixed hours and search costs. So the difference may reflect frictions and misreporting, not different preferences.

> [!question]- Q42. State the "size" and "scope" findings of Chetty et al. and the reason for each.
> **Size:** larger tax changes give larger elasticities, because only a big gain beats the cost of adjusting. **Scope:** changes that affect more workers give larger elasticities, because firms and unions redesign jobs for the majority.

> [!question]- Q43. Why is it striking that teachers with large deductions bunch at the statutory threshold?
> Their own tax rate doesn't change there. They can only be there because pay is set for the typical teacher. It shows the response comes through contracts, not just individual choice.

> [!question]- Q44. A government uses an elasticity from a small tax change to predict the effect of a major reform. What could go wrong?
> The small-change estimate is held down by frictions. A big, well-publicised reform is worth responding to, and contracts will adjust. The response could be larger than predicted. KS find the same: about 0.11 for the 1987 reform against 0.02–0.04 for later, smaller ones.

---

## 10. What to believe about the size of the ETI

### 10.1 How the estimates evolved

| Study | Setting | Design | ETI | Main worry |
|---|---|---|---|---|
| Feldstein (1995) | US, TRA86 | Panel DiD | 1 to 3 | Inequality, unequal elasticities, 57 people |
| Top income shares (SSG 2012) | US, 1960–2006 | Time series | 0.6 to 1.7 | Inequality trends |
| Gruber & Saez (2002, via SSG) | US, 1980s | Panel IV | 0.57 at the top, 0.11 to 0.18 lower down | Income controls |
| SSG's reading of the best evidence | US | Review | **0.12 to 0.40** | No convincing long-run estimate |
| Kleven & Schultz (2014) | Denmark | DiD and panel IV | 0.05 to 0.3 | External validity |
| Chetty et al. (2011) | Denmark | Bunching | About 0.01 for employees | Frictions hide the response |

**The pattern:** better designs gave smaller numbers. But don't turn that into "smaller is truer". Bunching gives the smallest numbers and they are too small for a known reason.

**A rule for exams:** use a **range**, about 0.1 to 0.4, and show that your conclusion does or doesn't survive it. L9 s.19 uses the same range.

### 10.2 Which design to trust when

| Design | Assumption | Works best when | Fails when |
|---|---|---|---|
| **Top shares, one reform** | The share would have stayed flat | The reform is sharp and hits a small group | Inequality is trending, or the reform was anticipated |
| **Top shares with trends** | Trends capture all non-tax change | You have a long series and several reforms | Results depend on the trend chosen |
| **DiD by income group** | Parallel trends and equal elasticities | Groups are close in income | Rich and less rich are on different paths |
| **DiD at the same income** (KS) | Parallel trends | Tax changes depend on income *type* | Few reforms do this |
| **Bunching** | The distribution would be smooth | There is a large, well-known kink | People can't fine-tune their income |

### 10.3 Why big reforms and clean comparisons rarely coincide

SSG describe it as a basic tension (SSG p. 31). **Big reforms** get noticed and overcome frictions, so they reveal real responses. But they usually hit the rich as a group, so there is no good control. **Small quirks** in the tax code create excellent controls, but people may not notice them. Denmark's 1987 reform is prized because it was large *and* varied at the same income level.

### 10.4 Questions

> [!question]- Q45. What range would you use for the ETI, and why not a single number?
> About 0.1 to 0.4. Estimates vary with the design, the income group and the tax system, and there is no convincing long-run figure. Show how the policy conclusion changes across the range.

> [!question]- Q46. Why are the most credible designs often the least informative about big reforms?
> Close comparisons come from small rule quirks that people may not notice or bother to act on. Large reforms get a response but usually lack a comparable control group.

> [!question]- Q47. You can use any data you like to estimate the UK's top ETI. What reform would you look for? [practice]
> - One that changes rates for some people but not for others **at the same income**, for example by treating income types differently.
> - Administrative panel data with several years beforehand, to test pre-trends and deal with mean reversion.
> - A window long enough to separate retiming from lasting change.
> - Linked company records, to see where the income goes.

---

# Part D: What should policy do?

## 11. Cut the rate or fix the tax base?

**Where we are:** we have a formula and a range for the ETI. The last step is to see that governments can change the ETI itself.

### 11.1 The ETI is not fixed by preferences

A **structural** parameter describes something basic, such as preferences, and stays put when policy changes. The ETI is not one of these (s.27). It mixes people's willingness to respond with their **opportunity** to respond, and governments decide the opportunity.

Go back to the channels. How much people want to work may be fixed. How easily a salary becomes a dividend, a pension contribution or an undeclared payment depends on the tax code and on enforcement.

Two features give a **low** ETI (s.27):
1. **A broad base,** with few untaxed or lightly taxed places to move income.
2. **Strong enforcement,** which limits evasion. Third-party reporting does most of the work: if your employer has already told the tax authority your pay, you can't under-report it.

### 11.2 Evidence that the tax base matters

- **US broad vs taxable income.** Gruber and Saez (2002) estimate an ETI of 0.57 for high earners. For *broad* income, before deductions, it is 0.17. The gap is deductions (SSG pp. 16, 39).
- **What that does to policy.** With $\alpha=1.5$, 0.57 gives a Laffer rate of 54% and 0.17 gives 80% (SSG p. 16). Broaden the base and the same people can be taxed at a much higher rate.
- **Denmark.** The gap between taxable and broad income elasticities is small, which suggests that deductions offer little scope for avoidance (KS p. 294).
- **The same US group at different times.** The Kennedy cuts of the 1960s raised the net-of-tax rate of the top 0.01% by about 75%, and their share stayed flat. In 1986 it surged. Preferences hadn't changed that much. The tax system had (SSG pp. 32–3).

### 11.3 Which responses are easiest?

SSG organise the evidence using a hierarchy from Slemrod (SSG p. 42):

- **Timing responds most.** Moving a bonus from January to December costs almost nothing.
- **Avoidance comes next.** It takes advice and paperwork.
- **Real responses are the smallest.** Changing how much you work or save is costly.

Their verdict on the US is blunt. There is compelling evidence of strong responses at the top, but in every case it is timing or avoidance. They find **no compelling evidence of real responses** at the top of the distribution.

This matters because the three layers call for different policies. A timing response fades. An avoidance response can be closed by changing the law. Only a real response is a fixed limit on what the tax can raise.

### 11.4 Two answers to a high ETI

Suppose you find a high ETI, so the Laffer rate is at or below the current rate. There are **two** options (s.27):

1. **Cut the rate.** Accept the ETI and move left along the axis.
2. **Cut the ETI.** Close loopholes, align rates across income types, invest in reporting and audits.

Which is better depends on *why* the ETI is high. If it is avoidance, option 2 usually wins, and it can be fairer too, because avoidance is concentrated among people with advisers. If it is real, option 2 can't help.

Option 2 isn't free. Audits cost money, reporting burdens firms, and some exemptions exist for good reasons: pension relief encourages saving, and gift relief supports charities. The optimal policy weighs these costs against the gain (s.27).

### 11.5 Does the type of response matter?

There is a tension here that examiners can use.

- **With the tax system fixed: no.** A pound lost to avoidance costs the Treasury the same as a pound lost to idleness, unless the income reappears in another taxed base.
- **When you can change the system: yes.** Avoidance can be designed away and real responses can't.

SSG make this distinction in their conclusion (SSG p. 42). It is the best single way to show you understand the topic.

### 11.6 UK applications [outside]

*Rates are from HMRC's Budget 2026 Annex A, updated November 2026.*

- **Different rates for different income.** Above £125,140 in 2026–27, earnings and savings are taxed at 45%, dividends at 39.35% and most capital gains at 24%, while the main company tax rate is 25%. Each gap is an incentive to relabel income, so it raises the ETI on earnings.
- **From April 2027** the rate on savings and property income for additional-rate taxpayers rises to 49%, while earnings stay at 45%. That treats income types *less* alike in one respect, and it moves unearned income above earned income in another. Work out which shifts it encourages and which it discourages.
- **The £100,000 band.** The personal allowance is withdrawn at £1 for every £2 above £100,000, so the marginal income tax rate is 60% up to £125,140. This is a kink where theory predicts bunching, for example through pension contributions.
- **Pay-as-you-earn** means employers report pay directly. The self-employed report their own. Theory predicts a higher ETI for the second group, as KS and CFOP find in Denmark.

### 11.7 Questions

> [!question]- Q48. "The ETI is not a structural parameter." Explain, with one piece of evidence.
> It reflects preferences *and* the opportunity to avoid or evade, which depends on the base and on enforcement. Evidence: for the same US high earners, 0.57 for taxable income but 0.17 for broad income. Or: strong response to the 1986 cuts, almost none to the large cuts of the 1960s.

> [!question]- Q49. Order timing, real and avoidance responses by size, and say why the order matters for policy.
> Timing, then avoidance, then real (SSG p. 42). Timing responses fade, so short-run estimates overstate the long run. Avoidance can be reduced by changing the base or enforcement. Only real responses are a hard constraint.

> [!question]- Q50. The ETI for top earners is 0.8 and $\alpha=2$. The top rate is 45%. What are the two policy options, and how do you choose?
> - $\tau^*=1/2.6\approx38\%$, so the current rate is above the Laffer rate.
> - **Option 1:** cut the rate towards 38% or lower. **Option 2:** reduce the ETI by broadening the base and improving enforcement.
> - Choose by the type of response: if it is avoidance, option 2. If it is real, option 1. Then weigh the administrative and other costs.

> [!question]- Q51. Does it matter whether the ETI reflects avoidance or real responses?
> With the tax system fixed, no, apart from income that turns up in another taxed base. If the system can change, yes: avoidance can be cut by policy.

> [!question]- Q52. Why does taxing labour and capital income at similar rates lower the ETI?
> It removes the gain from relabelling one as the other. **Counter-argument:** lower capital taxes may be wanted to encourage saving or because capital is mobile, so there is a trade-off.

---

# Part E: Exam and reference

## 12. Exam applications

*These outlines are not an official mark scheme.*

### 12.1 How to answer in this topic

**Section A (10 marks, about 18 minutes):** define → formula or design → assumption → threat with its direction → policy line.
**Section B (25 marks, about 45 minutes):** give each part time in proportion to its marks, about 1.8 minutes per mark. Use the reading time to spot which part needs the derivation and which needs a judgement.

Four things that lift an answer:
1. State the assumption in terms of **top income shares** or **taxable income**, not "no omitted variables".
2. Give the **direction** of the bias, and say it is for a cut or a rise.
3. Show the conclusion under **two** ETIs.
4. Finish on the **base-broadening** alternative.

### 12.2 Past questions with outlines

> [!question]- **2023 A5** (10). The ETI is smaller in Denmark than in the UK. Does that mean Danish workers have a smaller labour supply elasticity?
> - **Verdict:** no, not necessarily.
> - **Why:** the ETI includes labour supply *plus* capital income, avoidance and evasion. A gap can come from any of them.
> - **The Danish case:** broad bases and third-party reporting limit avoidance and evasion. So the ETI can be lower with identical labour supply.
> - **Evidence:** KS find a small gap between taxable and broad income elasticities, which suggests little avoidance through deductions.
> - **Limit:** the labour elasticity *could* also be lower. You would need hours or participation data to tell.
> - **Policy:** the ETI isn't structural, so the UK could lower its own.

> [!question]- **2023 A6 / 2024 A4** (10). Use top income shares and top rates to estimate the ETI. State the assumptions and threats.
> - **One reform:** give the ratio formula. Assumption: the top share would have stayed constant.
> - **Many years:** regress $\ln s_t$ on $\ln(1-\tau_t)$. Assumption: other movements in the share are uncorrelated with the top rate.
> - **Main threat:** rising inequality for non-tax reasons, coinciding with cuts. Biased upwards.
> - **Fix:** time trends. The estimate falls from 1.71 to 0.58. Too many trends remove the identifying variation.
> - **Second threat:** retiming, with 1993 as the example.
> - **Close:** a design that compares people at similar incomes, as in Denmark.

> [!question]- **2023 B3** (25). (a) Marginal deadweight loss and revenue. (b) The Laffer rate $1/(1+\varepsilon)$ and optimal tax. (c) Is the top Laffer rate higher or lower?
> - **(a) 10 marks:** draw panel A, or the labour supply version. Label $dM$ and $dB$. Argue $dDWL=-dB$ in three steps, and mention the envelope theorem.
> - **(b) 10 marks:** the rate where $dM+dB=0$. Higher $\varepsilon$ means more revenue lost, so a lower rate. At $\tau^*$ all the mechanical gain is lost to deadweight loss. It is optimal for a Rawlsian and an upper bound for everyone else.
> - **(c) 5 marks:** lower for the same ETI, because $\alpha>1$: extra tax only above the threshold, but a full response. A higher ETI at the top lowers it further.

> [!question]- **2024 B3** (25). UK top ETI 0.5, $\alpha=2$. (a) Rawlsian rate. (b) Utilitarian. (c) Third-party information. (d) ETI falls to 0.3.
> - **(a) 10 marks:** $\tau^*=1/(1+2\times0.5)=50\%$. Derive it from $dM+dB=0$, and explain that a Rawlsian maximises revenue because the worst-off live on the transfer.
> - **(b) 5 marks:** lower. A utilitarian puts some positive weight on top earners' consumption, so each pound taken has a cost. With diminishing marginal utility the weight is small, so the rate may not fall far.
> - **(c) 5 marks:** the ETI includes evasion and avoidance. If the tax authority sees overseas income, hiding it stops working, so reported income responds less. Real responses are unchanged.
> - **(d) 5 marks:** $\tau^*=1/(1+0.6)=62.5\%$. Less revenue is lost through behaviour, so the peak moves right. **Extra:** this is option 2 from section 11, raising revenue by lowering the ETI.

> [!question]- **2025 A4** (10). How might a government estimate the revenue-maximising top rate? **(Overlaps with January 2026 B1.)**
> - Formula: $\tau^*=1/(1+\alpha\varepsilon)$, with one line on $dM$ and $dB$.
> - **$\alpha$:** from tax records. Average income above the threshold ÷ (that average − threshold). About 2 in the UK.
> - **$\varepsilon$:** from tax reforms. Name a design, its assumption and its main threat.
> - **Range:** 0.2 gives about 70%, 0.5 gives 50%.
> - **Caveats:** use the combined tax rate; allow for shifting to other bases; the ETI can be changed; revenue-maximising isn't welfare-maximising.

> [!question]- **2026 A3** (10). Why does marginal deadweight loss rise with the tax rate and the labour supply elasticity?
> - **The rate:** each unit of work lost costs the Treasury the full wedge $\tau w$. The bigger the wedge, the more is lost per unit. At $\tau=0$ nothing is lost.
> - **The elasticity:** more elastic supply means more units lost for the same tax rise.
> - **Formula:** $\frac{\tau}{1-\tau}\,\varepsilon\,wh\,d\tau$.
> - **Graph:** the strip $dB$ is taller when $\tau$ is higher and wider when supply is flatter.
> - **Extra:** total deadweight loss rises roughly with the *square* of the rate, which argues for broad bases and low rates.

### 12.3 Practice questions [practice]

*Written for this note. These are not past-paper questions.*

1. (10) "Estimates of the ETI have fallen over time because people have become less responsive to tax." True, false or uncertain?
2. (10) "The absence of bunching at tax thresholds shows that employees do not respond to taxes." True, false or uncertain?
3. (10) A government taxes earnings at 45% and dividends at 39%. Explain how aligning the two rates would affect the ETI on earnings and the revenue-maximising rate.

---

## 13. Numbers without a calculator

**Calculators aren't allowed,** so learn a routine.

**Laffer rates.** Multiply $\alpha$ by $\varepsilon$, add 1, and take the reciprocal.

| $\varepsilon$ | Flat ($\alpha=1$) | $\alpha=1.5$ | $\alpha=2$ | $\alpha=3.5$ |
|---|---|---|---|---|
| 0.1 | 91% | 87% | 83% | 74% |
| 0.2 | 83% | 77% | 71% | 59% |
| 0.25 | 80% | 73% | 67% | 53% |
| 0.3 | 77% | 69% | 62.5% | 49% |
| 0.4 | 71% | 62.5% | 56% | 42% |
| 0.5 | 67% | 57% | 50% | 36% |
| 1.0 | 50% | 40% | 33% | 22% |

**Reciprocals worth knowing:** 1/1.2 ≈ 83%, 1/1.25 = 80%, 1/1.4 ≈ 71%, 1/1.5 ≈ 67%, 1/1.6 = 62.5%, 1/2 = 50%.

**ETI from a reform.** Convert the tax rate to the net-of-tax rate **first**. A cut from 50% to 40% takes the net-of-tax rate from 50 to 60, which is +20%, not −20%.

**Share of revenue lost.** $\frac{\tau}{1-\tau}\times\varepsilon\times\alpha$. The first term is 1 at 50%, 1.5 at 60% and 2/3 at 40%.

**Check yourself:** at the Laffer rate the share lost must equal exactly 1.

### Calculation drills

> [!question]- Q53. Flat tax of 60%, average income £30,000, ETI of 0.2. What does a 1-point rise do per person? [practice]
> - Mechanical: £300.
> - Net-of-tax rate falls from 0.40 to 0.39, or 2.5%. Income falls 0.5%, or £150.
> - Behavioural: $0.6\times150=£90$.
> - Net revenue £210, extra deadweight loss £90. That is 30% of the mechanical gain, which matches $\frac{0.6}{0.4}\times0.2=0.3$.

> [!question]- Q54. High group: net-of-tax rate +25.6%, income +21.0%. Medium: +12.2%, +6.2%. Compute the ETI.
> $(21.0-6.2)/(25.6-12.2)=14.8/13.4=1.10$.

> [!question]- Q55. Top rate 50%, ETI 0.25, $\alpha=2$. What share of the mechanical gain from a small rise is lost? [practice]
> $\frac{\tau}{1-\tau}\cdot\varepsilon\cdot\alpha=1\times0.25\times2=0.5$. Half. So each extra £1 of revenue comes with £1 of deadweight loss. The Laffer rate is $1/1.5\approx67\%$.

---

## 14. Exam traps

| Wrong | Right |
|---|---|
| The ETI is measured against the tax rate | It is measured against the **net-of-tax rate** |
| ETI = labour supply elasticity | It also includes capital income, avoidance and evasion |
| The behavioural effect is a welfare loss to the taxpayer | To first order the taxpayer loses only $dM$. The behavioural loss falls on the **budget** |
| The mechanical effect is part of deadweight loss | It is a transfer |
| Rising inequality always biases the ETI up | Up for a top-rate **cut**, down for a top-rate **rise** |
| Mean reversion biases it the same way as inequality | They go in **opposite** directions |
| Adding time trends solves the problem | They help, but the choice is arbitrary, and too many remove the variation |
| A DiD only needs parallel trends | If the control group is also treated, it needs **equal elasticities** too |
| High $\alpha$ means a thick tail | High $\alpha$ means a **thin** tail |
| The top Laffer rate is higher because the rich have more income | It is **lower** than the flat rate for the same ETI |
| The Laffer rate is the optimal rate | Only with zero weight on the taxed. Otherwise it is an upper bound |
| A high ETI means we should cut rates | Or broaden the base and enforce better |
| A low Danish ETI can be applied to the UK | It comes with the Danish tax system |
| No bunching means no response | Frictions can hide it |
| A kink is a jump in the average tax rate | That is a notch |

---

## 15. Symbols, formulas and diagrams

### 15.1 Symbols

| Symbol | Meaning | Elsewhere |
|---|---|---|
| $z$ | Reported taxable income | $z^m$ in SSG for the average in the top bracket |
| $\tau$, $1-\tau$ | Marginal tax rate; net-of-tax rate | Same everywhere |
| $\varepsilon$ | Elasticity of taxable income | $e$ in SSG and DS |
| $\bar z$ | Threshold where the top bracket starts | $z^*$ in DS |
| $\alpha$ | Pareto parameter, $z/(z-\bar z)$ | $a$ in SSG and DS |
| $N$ | Number of taxpayers affected | Same |
| $s_t$ | Top income share in year $t$ | $p_t$ in SSG |
| $dM$, $dB$ | Mechanical and behavioural revenue effects | Same in PS7 |

### 15.2 The four formulas

**Definition**

$$\varepsilon \equiv \frac{dz/z}{d(1-\tau)/(1-\tau)}$$

**Marginal deadweight loss**

$$dDWL = -dB = \frac{\tau}{1-\tau}\cdot\varepsilon\cdot z\cdot d\tau$$

**Laffer rate with one flat tax**

$$\tau^* = \frac{1}{1+\varepsilon}$$

**Laffer rate for the top bracket**

$$\tau^* = \frac{1}{1+\alpha\varepsilon},\qquad \alpha=\frac{z}{z-\bar z}$$

### 15.3 The estimating equation

$$\varepsilon = \frac{\ln s_1-\ln s_0}{\ln(1-\tau_1)-\ln(1-\tau_0)}$$

This says: the percentage change in the top group's share of income, divided by the percentage change in what they keep per extra pound.

### 15.4 The diagrams

The interactive diagrams are in the sections they belong to:

- Marginal deadweight loss (section 2).
- How the Laffer rate moves with $\varepsilon$ and $\alpha$ (section 3).
- Why a rising trend biases the simple estimate (section 6).
- Unequal elasticities in a difference-in-differences (section 7).
- Bunching at a kink (section 9).

The deadweight-loss and Laffer diagrams are the ones past questions have called for. Practise drawing the first until you can do it in two minutes.

---

## 16. Definitions

| Term | Meaning |
|---|---|
| **Taxable income** | Reported before-tax income that enters the calculation of tax owed (s.8) |
| **ETI** | The percentage change in taxable income when the net-of-tax rate rises by 1% |
| **Net-of-tax rate** | $1-\tau$: what you keep from one more pound |
| **Real response** | A change in actual economic activity: hours, effort, participation, saving |
| **Tax avoidance** | Legally moving income into an untaxed or lower-taxed form (s.4) |
| **Income shifting** | Avoidance that moves income to another tax base or another year |
| **Tax evasion** | Illegally under-reporting income (s.4) |
| **Mechanical effect** $dM$ | Extra revenue if nobody changed behaviour |
| **Behavioural effect** $dB$ | Revenue lost because people respond |
| **Fiscal externality** | A change in one tax base that changes revenue in another base or period (SSG p. 10) |
| **Sufficient statistic** | An estimable number that is enough for a welfare conclusion without the full model |
| **Laffer rate** | The rate that maximises revenue, where $dM+dB=0$ |
| **Pareto parameter** $\alpha$ | $z/(z-\bar z)$. **Low** $\alpha$ means a thick top tail |
| **Tax base** | What the rate applies to. A broad base has few exemptions |
| **Mean reversion** | People with an unusually good (or bad) year tend to drift back to normal |
| **Kink / notch** | A jump in the *marginal* rate / a jump in the *average* rate at a threshold |
| **Bunching** | A pile-up of people reporting income at a kink or notch |
| **Broad income** | Income before deductions. Its elasticity is usually smaller than the ETI |

---

## 17. Self-test

Answer all five without looking. The answers are below.

1. In two or three sentences, explain why the ETI is enough to measure the efficiency cost of a small tax rise, and give one case where it isn't.
2. A top rate is cut from 70% to 50%. The top share rises from 8% to 10%. Estimate the ETI, then give the biggest reason to distrust your number and the direction of bias.
3. Why does Feldstein's design need the control group to have the same elasticity as the treatment group?
4. The ETI is 0.4 and $\alpha=2.5$. What is the top Laffer rate? If better reporting halves the ETI, what does it become?
5. Danish employees barely bunch at a middle-bracket kink but bunch clearly at the top one. Give the Chetty et al. explanation, and say why the self-employed help prove it.

### Self-test answers

> [!success]- Answers
> 1. The taxpayer was indifferent about the last pound of income, so to first order they lose only the extra tax, which is a transfer. The efficiency cost is the revenue lost because reported income falls, and the ETI measures that fall. It overstates the cost if the income is shifted to another taxed base or year.
> 2. Share +25%. Net-of-tax rate from 30 to 50, +67%. ETI ≈ 25/67 ≈ **0.37**. (Exact logs give 0.44.) Rising inequality for non-tax reasons biases it **upwards**.
> 3. The control group's tax rate changed as well. The method divides by the *difference* in tax changes, which is right only if both groups respond equally per unit of tax change. If the control responds less, the estimate is too high.
> 4. $1/(1+1)=50\%$. With an ETI of 0.2: $1/(1+0.5)\approx67\%$.
> 5. Adjusting is costly, so people respond only when the gain is large. The top kink cuts the net-of-tax rate by about 30%, the middle one by about 10%. The self-employed don't face these frictions, and they bunch at both.
