# PP410 Topic 3: Unemployment Insurance

> **Sources:** Topic 3 slides (cited as "s."), Lecture 3 (13 Oct 2026), the first part of the 20 Oct lecture, Problem Set 2 with its handout ("PS2"), Gruber 1997 ("Gruber", journal pages) and its 1994 working paper, Spinnewijn 2019 ("Spinnewijn"), Chetty & Finkelstein 2013 ("CF", Handbook pages), exam papers 2023–2026.
> **How to use it:** sections 4–10 open with plain notes and end with questions. Read the notes, close them, then do the questions. Every question is folded, so answer aloud before opening it.
> **Labels:** [outside] = not in the PP410 materials. [practice] = written for this note, not a past-paper question. [interpretation] = my calculation or inference. [beyond syllabus] = don't revise it for the exam.
> **Short on time?** Do Q7, Q9, Q10, Q11, Q15, Q20, Q22, Q24, Q29 and Q35, then section 11.2.

**The topic in one sentence:** unemployment insurance (UI) moves money to people when they value it most, but it also makes that state more likely, so benefits should rise until the last pound's **insurance value** equals its **moral hazard cost**.

---

## 0. What this topic is worth

**UI or Baily–Chetty has been in all four papers from 2023 to 2026.** It was a 10-mark short question three times (about 18 minutes) and a full 25-mark question in 2024 (about 45 minutes).

| Theme | Where it has appeared |
|---|---|
| Short-term vs long-term unemployed | 2023 A2, **2024 B1 (a–b)** |
| Why savings and other responses drop out (envelope) | 2024 B1 (c) |
| What the moral hazard cost is, and what to do with it | 2024 B1 (d), 2025 A2 |
| Using the formula beyond UI | 2026 A1 |
| Same formula applied to pensions | 2025 B2 (b–c), which belongs to Topic 5 |

Every one of these questions turns on **what goes on each side of the formula**. None has asked for the algebra or named Gruber's paper. That is a pattern in four papers, not a forecast.

---

## 1. PP440 → PP410 bridge

**You probably already have:** risk aversion and concave utility, expected utility, actuarially fair insurance, the idea of moral hazard, the envelope theorem.

**PP410 adds:**
1. One condition that says how generous insurance should be.
2. A reason why you don't need to model everything people do in response.
3. Ways to measure each side of the condition, using the designs from PP419.

**Three habits to drop:**

| Tempting | PP410 says |
|---|---|
| Moral hazard is bad, so minimise it | It is a cost to **trade off**. Zero benefits would minimise it |
| When people search less, their own welfare falls | To first order it doesn't. The loss falls on the **government budget** |
| A low replacement rate means people badly need more insurance | Look at how much **consumption** falls, not at the benefit |

---

## 2. The model on one page

### 2.1 Notation

| Symbol | Meaning | Elsewhere |
|---|---|---|
| $b$, $\tau$ | Benefit; lump-sum tax on the employed | Same in Spinnewijn. Gruber's $t$ is a tax *rate* |
| $w$ | Wage when employed | $w_h$ in CF |
| $e$ | Search effort, measured as a utility cost | In CF, $e$ is the **probability** of the good state |
| $\pi(e)$ | Probability of finding a job | $e$ in CF; $1-S$ in Spinnewijn |
| $c_e$, $c_u$ | Consumption when employed, unemployed | $c_h$, $c_l$ in CF |
| $\gamma$ | Relative risk aversion, $-u''(c)c/u'(c)$ | $R(C_u)$ in Gruber |
| $\varepsilon_{1-\pi,b}$ | % rise in the unemployment probability when benefits rise 1% | $\varepsilon_{S,b}$ in Spinnewijn; $E^u_b$ in Gruber |

**Watch out:** the slides use $1-\pi$ for unemployment but sometimes write $\pi$ in its place (s.10). In the exam, define your letters.

### 2.2 Set-up

The agent starts unemployed and chooses effort (s.7–8):

$$\max_e\;\pi(e)\,u(\underbrace{w-\tau}_{c_e})+(1-\pi(e))\,u(\underbrace{b}_{c_u})-e$$

The government balances its budget:

$$\pi(e)\,\tau=(1-\pi(e))\,b$$

### 2.3 The optimality condition (Baily–Chetty)

$$\underbrace{\gamma\,\frac{\Delta c}{c}(b^*)}_{\text{insurance value (MB)}}\;\approx\;\underbrace{\varepsilon_{1-\pi(e),b}}_{\text{moral hazard cost (MC)}}\qquad\text{where }\frac{\Delta c}{c}=\frac{c_e-c_u}{c_e}$$

- **Left side above right side:** raise benefits.
- **Left side below right side:** cut them.

### 2.4 The diagram

![[PP410_L03_Baily-Chetty-diagram.png]]

*Drawn from the slides' numbers (s.19–20).*

- **Axes:** extra value or cost per £1 moved (vertical); replacement rate $b/w$ (horizontal).
- **MB slopes down:** more generous benefits leave a smaller consumption drop.
- **MC is drawn flat:** a simplification. The lecturer says there is no good evidence on its slope.
- **Optimum:** where they cross. If MB starts below MC, the optimum is zero.
- **Shifts:** more responsive people push MC up and lower $r^*$. More risk aversion or worse self-insurance pushes MB up and raises $r^*$.

### 2.5 What it assumes

1. People choose effort, savings and everything else **optimally for themselves**.
2. The only outside effect of those choices is on the **government budget**.
3. The policy change is **small**.

---

## 3. Definitions

Cover the right-hand column and define each term aloud.

| Term | Definition |
|---|---|
| Replacement rate | (Net) benefit ÷ (net) wage. The static measure of generosity |
| Potential benefit duration | How long you *can* claim. The dynamic measure of generosity |
| Unemployment duration | How long you *are* unemployed. An outcome |
| Moral hazard | Insurance weakens the incentive to avoid the insured event |
| Adverse selection | High-risk people are the keenest to buy insurance |
| Fiscal externality | The effect of my behaviour on the government budget, which I ignore |
| Consumption smoothing | Keeping consumption (strictly, marginal utility) similar across good and bad states |
| Self-insurance | Smoothing by your own means: savings, credit, a partner's earnings |
| Relative risk aversion ($\gamma$) | How fast marginal utility falls as consumption rises. Zero means risk neutral |
| Actuarially fair | The premium equals the expected payout |
| First best / second best | Effort can be observed and dictated / effort is hidden |
| Envelope condition | If you are already optimising, a small change in your choice barely affects your own welfare |
| Sufficient statistic | A measurable response that carries all the welfare information you need from the model |
| Liquidity effect | Cash lets someone without savings search for longer. It doesn't lower the payoff from working |
| Exit (hazard) rate | The share of those *still* unemployed who leave in a given month |

---

## 4. Insurance, incentives and the envelope logic

### 4.1 Why the state gets involved

Losing a job means losing earnings for months: the slides give an average spell of 8 months across the OECD. Risk-averse people would pay to be protected from that. The puzzle is why they can't simply buy the protection.

The answer is **adverse selection**. Insurers can't see who is likely to lose their job. At any single price, tenured academics stay out and people in shaky jobs buy in, so the price rises and more people leave. The market may not exist at all. Compulsory UI solves this by putting everyone in the same pool.

Two things make private solutions weaker still:
- **Saving is a poor substitute.** Everyone cuts consumption to build a buffer, though most never need it. Insurance pays only those who do. In practice buffers are tiny: the median US job loser had under \$200 in liquid assets (CF p. 143).
- **Recessions hit everyone together,** so a private insurer can't balance losses in one place against gains in another (CF p. 141).

Moral hazard is *not* on this list. The state is generally no better than a private insurer at dealing with it (CF p. 130). It explains why cover should be **limited**, not why the state provides it.

### 4.2 The benchmark: full insurance

Suppose the government could see how hard you search. It would tell you how much effort to make, then remove all the risk by setting $c_u=c_e$ (s.9).

This follows from **concave utility**. The curve is steep when consumption is low and flat when it is high, so moving £1 from the employed to the unemployed state raises utility until consumption is equal. A risk-neutral person has a straight-line utility function and gains nothing from the transfer.

### 4.3 The problem: effort is hidden

The government can't see effort, so it has **one tool, $b$, for two jobs**: giving insurance and keeping incentives. The closer $c_u$ is to $c_e$, the less there is to gain from finding work.

The agent isn't being irrational or dishonest when she searches less. She weighs the *private* gain from a job, $u(c_e)-u(c_u)$, against the cost of effort. She ignores that the government would save $b$ and collect $\tau$ if she succeeded. That gap between private and social returns is the **fiscal externality**. It is the same idea as pollution in Topic 2, except that the damage falls on the public budget.

### 4.4 The key argument: what happens when $b$ rises a little

1. **Money moves.** The unemployed gain and the employed pay. The gain per pound is the gap in marginal utility.
2. **The budget gets worse.** Effort falls, so more people claim and fewer pay in. Taxes must rise further. This is the **leaky bucket**: some of the money is lost on the way.
3. **Her own welfare barely changes from searching less.** She was already at the top of her hill. A small step from the top costs almost no height.

Step 3 is the **envelope condition**, and it is why the formula is so short. It also covers saving, a partner's work or moving in with parents. If people choose these optimally and nobody else is affected, they need no term of their own.

### 4.5 The result, and how to read it

$$\gamma\,\frac{\Delta c}{c}\approx\varepsilon_{1-\pi,b}$$

Read both sides as **pence per pound moved** from employment to unemployment.

- **Left:** the extra value of £1 when unemployed. It is large when consumption falls a lot (**exposure**) or when people strongly dislike that fall (**preferences**).
- **Right:** the extra cost of delivering £1. If $\varepsilon=0.5$, every £1 delivered needs another 50p, because more people are unemployed.

**Example.** Consumption falls 10%, $\gamma=2$ and $\varepsilon=0.5$. The last pound is worth 20p extra and costs 50p extra, so benefits are too high. With $\gamma=8$ it would be worth 80p extra, and benefits would be too low. Nothing about behaviour changed, only how much people mind risk.

The formula gives a **direction**. To know **how far** to go, you need to know how the two sides change as $b$ changes.

### 4.6 Questions

> [!question]- Q1. What goes wrong with no insurance, and with full insurance?
> - **None:** job loss causes a large fall in earnings and consumption, which risk-averse people dislike.
> - **Full:** the unemployed have no monetary reason to find or keep a job (s.3).
>
> For scale, the slides give 7.6% average unemployment in the OECD and an average spell of 8 months.

> [!question]- Q2. Why should the *government* provide UI?
> **Adverse selection.** If UI were voluntary, people with safe jobs (tenured academics) would opt out. Only high-risk workers would remain, and private markets may not exist (20 Oct lecture; Gruber p. 192). Compulsory cover prevents this.
>
> **Other reasons:**
> - **Aggregate risk:** recessions hit everyone at once, so private insurers can't spread the risk (CF p. 141).
> - **Small buffers:** the median US job loser had under \$200 in liquid assets (CF p. 143).

> [!question]- Q3. Is moral hazard a reason for public provision?
> **No. It is the reason to limit generosity.** The state has no general advantage over private insurers in dealing with it (CF p. 130, 140).
>
> - Adverse selection → *why* the state steps in.
> - Moral hazard → *how generous* it should be once it does.

> [!question]- Q4. Why not let people save for unemployment themselves?
> Saving is less efficient than pooling. Everyone cuts consumption today, but most never lose their job. Insurance pays only those who do (Gruber p. 192). Borrowing constraints make self-insurance harder still.

> [!question]- Q5. What is the first best, and what makes it *full* insurance?
> If effort could be observed, the government would dictate it and set $c_u=c_e$ (s.9). Two things are needed:
> 1. **Risk aversion:** $\gamma>0$, so a pound is worth more when consumption is low.
> 2. **Actuarially fair pricing:** the balanced budget provides it.
>
> If $\gamma=0$, insurance has no value. With administrative costs, less than full insurance is optimal.

> [!question]- Q6. What does the agent weigh up when choosing effort, and what does she leave out?
> $$\pi'(e)\,[u(c_e)-u(c_u)]=1$$
>
> Effort pays only because being employed is *better*. Raising $b$ narrows that gap, so effort falls.
>
> **Left out:** if she finds work, the government saves $b$ and collects $\tau$. That is the fiscal externality. [interpretation, from s.8; compare CF eq. 10]

> [!question]- Q7. Raise $b$ slightly, funded by $\tau$. Which effects matter, and which drops out?
> 1. **Direct:** $c_u$ rises and $c_e$ falls. Matters.
> 2. **Behaviour → budget:** less effort means more benefits paid and less tax collected. Matters, because she ignores it.
> 3. **Behaviour → her own utility:** **drops out.** She had already chosen effort optimally, so a small change costs her almost nothing (envelope condition, s.10).

> [!question]- Q8. Can you show that in algebra?
> With $\tau=\frac{1-\pi}{\pi}b$ (CF eq. 12–14):
>
> $$\frac{d\tau}{db}=\frac{1-\pi}{\pi}\left(1+\frac{\varepsilon}{\pi}\right)$$
>
> $$\frac{dW}{db}=(1-\pi)\left[u'(c_u)-\left(1+\frac{\varepsilon}{\pi}\right)u'(c_e)\right]=0\;\Rightarrow\;\frac{u'(c_u)-u'(c_e)}{u'(c_e)}=\frac{\varepsilon}{\pi}$$
>
> The left side is approximately $\gamma\,\Delta c/c$. Setting $\pi\approx1$ on the right gives the slide's version.

> [!question]- Q9. Interpret each side of the formula in pounds.
> - **Left:** how much *more* £1 is worth when unemployed. With $\gamma=2$ and a 10% drop it is 20p: you would give up £1.20 when employed to get £1 when unemployed (20 Oct lecture).
> - **Right:** the *extra* money needed to deliver £1, because more people become unemployed. With $\varepsilon=0.5$ it is 50p. This is the leak in the **leaky bucket** (Lecture 3).
>
> The left side has two parts: **exposure** ($\Delta c/c$) and **preferences** ($\gamma$).

> [!question]- Q10. You know both sides at today's benefit level. What do you know about policy, and what don't you know?
> You know the **direction**: raise benefits if the left side is larger, cut them if it is smaller.
>
> You don't know the **distance**. For that you need to know how $\Delta c/c$ (and ideally $\varepsilon$) changes with $b$. Gruber's slope supplies the first (20 Oct lecture).

> [!question]- Q11. More UI makes people save less and spouses work less. Why is there no term for that?
> Those choices are **optimal for the household** and don't affect anyone else, so a small change has only a second-order effect on its welfare (s.10, s.21).
>
> They still count *through the statistics*. More savings means a smaller observed $\Delta c/c$, so a lower value of UI. You need to know *how much* consumption falls, not *how* people smooth it.

---

## 5. Sufficient statistics: what the formula needs and when it fails

### 5.1 Two ways to find the best policy

**Structural.** Write down everything that drives behaviour (search costs, patience, borrowing limits, family help), estimate each piece, then simulate policies. This can answer big "what if" questions. But the pieces are hard to identify convincingly.

**Sufficient statistics.** Show that all those pieces affect welfare only *through* a few responses you can measure. Then measure those. Different models that produce the same responses give the same answer, so you needn't decide which model is true. The price is that the answer is **local**: it covers small changes from where you are now.

Baily (1978) wrote down the formula, Gruber (1997) first took it to data, and Chetty (2006) showed that it survives in much richer models (Spinnewijn p. 1–2).

### 5.2 The fuller cost term

The slides use $\varepsilon$ on the right. The exact version is $\varepsilon/\pi$, or equivalently $\frac{b+\tau}{b}\varepsilon$. When one more person is unemployed, the government pays $b$ **and** loses $\tau$.

With low unemployment the correction is small: 0.5 becomes 0.54 at 7.6% unemployment. It is larger if workers also pay income tax, because the government then loses that as well.

### 5.3 What the formula relies on

| Assumption | How it can fail | What happens to the formula |
|---|---|---|
| People optimise | Over-optimism about finding work; impatience | The envelope step fails, so an extra term is needed |
| The budget is the only outside effect | Income tax; people moving to disability benefits | The cost is bigger or smaller than $\varepsilon$ |
| $\gamma$ is known | It is usually assumed, not estimated | The answer can swing from 0% to 68% (Q36) |
| Spending measures wellbeing | Home cooking; utility differs when unemployed | $\Delta c/c$ misstates the insurance value |
| Small change | Large reform | Both sides move, so today's estimates may not apply |
| Fixed wages and jobs | Job rationing in recessions | The *macro* response can differ from the *micro* one |

### 5.4 Insurance is not redistribution

The basic model has one representative person, so UI only moves money between *her own* good and bad states. That is an **efficiency** gain. In reality low earners lose their jobs more often, so UI also moves money *between people*, which is an **equity** effect.

Keep the two apart. An argument that the unemployed are "undeserving" is about welfare weights. An argument that they respond strongly to benefits is about $\varepsilon$. The lecturer's complaint about policy debates is that the first is often presented as the second.

### 5.5 Questions

> [!question]- Q12. Structural vs sufficient statistics: compare them.
>
> | | Structural | Sufficient statistics |
> |---|---|---|
> | Method | Model all behaviour and estimate the primitives (search costs, discount rates, borrowing limits) | Write $b^*$ in terms of a few measurable responses |
> | Strength | Can judge large, untried reforms | Credible estimates; robust to the model's details |
> | Weakness | Primitives are hard to identify | **Local:** small changes around today's policy |
>
> (s.6; CF p. 143–144; Spinnewijn p. 11)

> [!question]- Q13. What does "sufficient" mean, and what doesn't it mean?
> **It means** two different models with the same $\gamma$, $\Delta c/c$ and $\varepsilon$ give the same welfare answer.
>
> **It doesn't mean** assumption-free. You still need optimising behaviour, a value for $\gamma$ and a small reform.

> [!question]- Q14. CF write $\varepsilon/\pi$ and Spinnewijn writes $\frac{b+\tau}{b}\varepsilon$. Are these different formulas?
> No. Each extra unemployed person costs the benefit $b$ **plus** the lost tax $\tau$. With a balanced budget, $b+\tau=b/\pi$, so the two are identical [interpretation].
>
> The slides set $\pi\approx1$. With 7.6% unemployment, 0.5 becomes 0.54, so little is lost.
>
> **When it matters:** if workers also pay income tax, $\tau$ is much bigger than the UI contribution and the true cost is well above $\varepsilon$ (Spinnewijn p. 10, 13). In the exam, use the slide version and mention this as a refinement.

> [!question]- Q15. Give the three criticisms most worth using in an exam answer.
> 1. **It is local.** It tests small changes. Solving for the optimum also assumes a constant $\varepsilon$ and a straight consumption line (CF p. 147–149).
> 2. **It leans on $\gamma$,** which is assumed and drives the result.
> 3. **It leaves out redistribution** in the basic version. Welfare weights can be added (Spinnewijn p. 11).

> [!question]- Q16. How do you keep insurance and redistribution apart?
> - **Insurance** moves money across *states* for the same person. It is an efficiency argument.
> - **Redistribution** moves money across *people*. Low earners lose jobs more often (Lecture 1), so UI does this too.
>
> **Worth using:** political arguments for low benefits often rest on the unemployed being *less deserving*, which is a low welfare weight. They are usually presented as claims about *moral hazard* (20 Oct lecture).

---

## 6. Evidence on the moral hazard cost

### 6.1 The identification problem

We want to know how unemployment responds when benefits rise. But benefits depend on past wages, and past wages predict job prospects. A raw comparison of people with generous and stingy benefits therefore mixes the effect of benefits with the kind of worker they are (s.14). Each design below looks for variation in benefits that isn't about the worker.

### 6.2 Three generations of evidence

**Cross-sections.** The early studies compared people with different replacement rates. They suffer from the problem above.

**Difference-in-differences.** A US state raises its *maximum* benefit. High earners gain and low earners don't. Compare the change for high earners with the change for low earners. This removes anything fixed about each group and anything that hit both groups. What remains is the assumption that the two would have moved in **parallel**.

**Discontinuities and kinks.** Benefit rules contain cutoffs (age, work history) and caps. People just either side of a cutoff are alike but face different rules. These are the most convincing designs, but the answer is **local** to the cutoff.

| Design | Variation | What it can't tell you |
|---|---|---|
| Difference-in-differences | A reform hits some earners or states only | Whether trends would have been parallel |
| Regression discontinuity | Longer benefits above an age cutoff | The response of people far from the cutoff |
| Kink design | The slope changes where the benefit cap binds | The response away from the kink |
| Severance pay comparison | Cash with no strings attached | The effect of changing the *price* of not working |

### 6.3 How big is the response?

The slides use **0.5**, which is large for a labour supply response. Studies range from about 0.5 to 1.5 (Spinnewijn p. 19). Responses are strongest for benefits paid **early** in a spell. So moral hazard is a real and sizeable cost.

### 6.4 Why a longer spell isn't always a bad sign

Benefits lengthen spells for two reasons. **Moral hazard:** working pays less compared with not working. **Liquidity:** a person with no savings can now afford to search properly.

A useful test is a one-off redundancy payment. It doesn't reward staying unemployed, so any longer search must come from liquidity. Such payments do lengthen spells, and Chetty (2008) attributes about 60% of the total effect to liquidity.

**What this changes.** Both channels cost the budget the same, so the right side still uses the *whole* elasticity. But a big liquidity effect tells you people were badly insured, which means the **left side is large**.

### 6.5 Questions

> [!question]- Q17. Why not compare people with high and low replacement rates?
> Replacement rates depend on past wages. High earners hit the benefit cap, so their rate is *lower*, and they also have better job prospects. The comparison mixes the two (s.14).

> [!question]- Q18. A state raises its maximum weekly benefit from \$350 to \$400. Design the difference-in-differences.
> - **Treated:** high earners, above the old cap. **Control:** lower earners, whose benefit doesn't change (s.15).
> - **Estimator:** $(\pi^T_A-\pi^T_B)-(\pi^C_A-\pi^C_B)$.
> - **Assumption:** parallel trends without the reform (s.16).
> - **Checks:** trends *before* the reform; the same two groups in a state with no reform.
>
> **Trap from the lecture:** plotting the two groups *after* the reform is your estimate, not a test of the assumption.

> [!question]- Q19. Which elasticity should you quote?
> - **Slides:** about **0.5**, high for a labour supply estimate (s.14).
> - **Literature:** roughly **0.5 to 1.5** (Spinnewijn p. 19).
> - **Gruber:** 0.9 (Meyer 1990) times 0.48 for take-up, so 0.43 (p. 202–203).
>
> It is higher for benefits paid to the *short-term* unemployed. In the US it is higher for benefit *levels* than for *duration*.

> [!question]- Q20. UI makes spells longer. Is all of that a distortion?
> No. There are two channels:
> - **Moral hazard:** the payoff from working falls.
> - **Liquidity:** someone with no savings is no longer forced to rush back.
>
> Chetty (2008) attributes about **60%** of the effect to liquidity. Lump-sum severance pay also lengthens spells, though it doesn't reward staying unemployed (CF §3.2.2).
>
> **Careful:** the budget cost still depends on the *whole* of $\varepsilon$. Liquidity matters because it reveals a **large left side**. So a high $\varepsilon$ alone doesn't prove benefits are too generous.

> [!question]- Q21. An RD at an income threshold finds that higher benefits lengthen spells. Does that tell you whether benefits should differ by income?
> **Not on its own.** It gives the response *at the threshold*. You need to know how responses *differ* between low and high earners, which takes separate variation in each group's benefits (Spinnewijn p. 18–19).
>
> A PP419 link: people moving across the threshold is a *threat* to the RD, but a *relevant response* for the policy.

---

## 7. Who should get more? Spinnewijn (2019)

### 7.1 From one benefit level to many

Real systems don't pay everyone the same rate. They vary benefits by past wage, age, work history and time unemployed. Spinnewijn's question is whether that makes sense. His answer is to apply Baily–Chetty **group by group** and pay more where the insurance value is high relative to the cost.

This is easier than setting the overall level. To compare groups you need only *relative* values. If both groups have a similar $\gamma$, it cancels.

**Example [practice].** The short-term unemployed face a 6% consumption drop and a cost of 0.60. The long-term face a 9% drop and a cost of 0.45. Drop divided by cost is 0.10 for the first and 0.20 for the second. Each pound does **twice as much** for the long-term group, whatever $\gamma$ is.

### 7.2 Should benefits fall over the spell?

Most countries cut benefits as spells lengthen. The usual argument is **anticipation**: if generous benefits are waiting at month 12, people search less from day one. That is a real cost, and it means benefits for the long-term unemployed affect everyone who might get there.

Three other forces matter:
- **Savings run out.** Early on, people can draw on what they have. Later, benefits are all there is.
- **The group changes.** Those who find work easily leave first. Those left are harder to employ and respond less to money.
- **Selection works on preferences too.** Those who stay may be people who mind low consumption less, which would weaken the case for paying them more.

Theory can't settle this, because the forces conflict. **Swedish evidence** (Kolsrud et al. 2018) finds that consumption drops are larger later in the spell *and* that the incentive cost is smaller. Both favour paying **more** to the long-term unemployed, not less.

### 7.3 When people can choose their group

Someone might earn a little less to qualify for a higher rate, or time a layoff to fall after a birthday. That adds a cost, because switching raises spending.

If benefits are the same for everyone, switching costs nothing. So this can be ignored when you **start** to differentiate a uniform system. It matters more the further apart the rates already are.

### 7.4 Recessions

The same two questions decide this. When jobs are scarce, searching harder achieves little, so the moral hazard cost falls. People may also find it harder to borrow, so insurance may be worth more, though evidence on that is thinner. Both point towards more generous benefits in recessions, as in the US.

### 7.5 Questions

> [!question]- Q22. How do you use Baily–Chetty to compare two groups?
> Apply it group by group (Spinnewijn eq. 7):
>
> $$\gamma_x\,\frac{\Delta c_x}{c_x}\quad\text{vs}\quad\frac{b_x+\tau_x}{b_x}\,\varepsilon_{S_x,b_x}$$
>
> Pay more to the group whose insurance value is higher **relative to** its moral hazard cost.
>
> **The big advantage:** only *relative* values matter. If $\gamma$ is similar across groups, it cancels. You can rank the groups without knowing $\gamma$, or whether benefits are too high overall.

> [!question]- Q23. Fill in the four arguments about long-term benefits.
>
> | | Pay the **long-term** more | Pay them **less** |
> |---|---|---|
> | **Insurance value** | Savings run out, so the consumption drop grows | Selection: those who stay unemployed may mind low consumption less |
> | **Moral hazard cost** | Those left are less employable and respond less | Anticipation: generous later benefits also discourage search *early on* |

> [!question]- Q24. What does the evidence say, and what follows?
> Kolsrud et al. (2018), Sweden, using a benefit cap that differs by spell length and changes over time:
> - The consumption drop is **larger** for the long-term unemployed.
> - The incentive cost is **larger** for benefits paid to the **short-term** unemployed. Anticipation exists, but differences in who is left dominate (Lecture 3; Spinnewijn p. 17–20).
>
> **Both point the same way:** pay the long-term unemployed **more**, the opposite of most real systems. The exception is if they have very different preferences or a different welfare weight. It is a **local** recommendation.

> [!question]- Q25. Why must the cost of long-term benefits include people who aren't yet long-term unemployed?
> Because forward-looking workers respond before they get there. The cost is the response of **total** unemployment to that benefit, scaled by the group's share (Spinnewijn eq. 11).
>
> [beyond syllabus] Starting from a flat profile, for the long-term benefit $b_L$:
>
> $$\frac{S_{ST}+S_{LT}}{S_{LT}}\cdot\frac{b+\tau}{b}\cdot\varepsilon_{[S_{ST}+S_{LT}],\,b_L}$$

> [!question]- Q26. What changes when people can influence which group they are in?
> There is an extra fiscal externality from **switching**, such as earning less to qualify for a higher low-income benefit.
> - **From a uniform policy** it is second order: both groups get the same benefit, so switching costs nothing.
> - **The more the policy differs by group**, the more it matters (Spinnewijn p. 14–15).

> [!question]- Q27. Should UI be more generous in recessions?
> Ask the two questions on s.13:
> - **Insurance value higher?** Plausible, since people are more credit constrained. Little good evidence yet (Lecture 3).
> - **Moral hazard lower?** Yes, with fairly good evidence. When jobs are scarce, searching harder achieves less.
>
> This supports the US practice of extending benefits in downturns, up to 99 weeks after the financial crisis.

---

## 8. Case study 1: Gruber (1997), essential reading and Problem Set 2

### 8.1 The paper on one card

| | |
|---|---|
| **Question** | How much does UI reduce the fall in consumption at job loss? |
| **Data** | Panel Study of Income Dynamics (PSID), 1968–87, plus a simulation of every state's UI rules |
| **Sample** | 1,604 cases: household heads employed at one interview, unemployed at the next. No temporary layoffs |
| **Outcome** | Change in log **food** consumption |
| **Treatment** | After-tax replacement rate the person is **eligible** for |
| **Variation** | Differences in UI law across states and over time |
| **Instrument** | Simulated replacement rate |
| **Main result** | 10 points more replacement cuts the drop by about **2.7–2.8 points** |
| **Without UI** | The drop would be **22–26%**, over three times the actual 6.8% |
| **Policy** | At usual values of $\gamma$, optimal benefits are generally below actual ones |

$$\left(\frac{c_e-c_u}{c_e}\right)_{ijt}=\beta_1+\beta_2\left(\frac{b}{w}\right)_{ijt}+\beta_3\delta_j+\beta_4\tau_t+\varepsilon_{ijt}$$

$\beta_1$ is the drop with no UI. $\beta_2$ is how the drop changes with generosity, so in this equation it is **negative** ($-0.28$).

### 8.2 How the identification works

Gruber wants to know whether people with better UI cut their consumption less. Simply comparing people fails, since benefits depend on wages. So he uses **state laws**: each US state sets its own rules and changes them at different times.

That leaves one more problem. A state's *average* replacement rate also depends on who loses their job there.

**Example [practice].** Two states have the same law: low earners get 50% and high earners get 30%. In state A, 80% of the unemployed are low earners, so the average is 46%. In state B only 20% are, so the average is 34%. The states look different although their laws are **identical**.

The **simulated instrument** fixes this by running the *same national group* through each state's rules. If half that group are low earners, both states score 40%, and the false difference disappears. Any difference that remains must come from the law.

It doesn't fix **policy endogeneity**. If states change their laws *because* times are good or bad, the law itself is linked to how much consumption falls. Gruber's best answer is a placebo: people who kept their jobs in the same states show almost no effect.

### 8.3 What he finds, and how stable it is

Food consumption falls 6.8% on average. Without UI it would fall by 22–26%. So UI removes roughly two-thirds of the fall that would otherwise happen. It is still far from pound for pound, because UI partly replaces what people would have done for themselves.

| Specification (Table 1) | Coefficient (SE) | Implied drop with no UI |
|---|---|---|
| OLS | 0.265 (0.091) | 22.2% |
| Simulated IV | 0.325 (0.180) | 25.7% |
| OLS with state effects and unemployment rates | **0.280** (0.105) | 23.1% |

| Group or horizon (Tables 2–3) | Coefficient (SE) |
|---|---|
| Re-employed a year later | 0.092 (0.116) |
| **Not** working a year later | **0.470** (0.180) |
| Could see the layoff coming | −0.038 (0.112) |
| Change over two years, everyone | 0.057 (0.118) |

The effect is largest for people still out of work a year later. It is close to zero for people who could see the layoff coming. Both fit the theory: insurance is worth most when a shock is **long** and **unexpected**.

### 8.4 From estimates to policy

The slides combine Gruber's line, $0.24-0.28r$, with $\varepsilon=0.5$. That leaves one unknown, $\gamma$.

- At today's rate of about 50%, the drop is 10%. The policy is right only if $\gamma=5$.
- At $\gamma=2$, a common value in economics, the best UI is **none at all**.
- At $\gamma=10$ the best rate is 68%.

So the policy conclusion depends almost entirely on $\gamma$. Gruber tried values from 1 to 4 and concluded that UI was generally too generous. Later work argues for much higher ones, partly because a 10% cut in *food* is severe, and partly because Swedish workers who can choose extra cover reveal a value near 8. On that evidence, current generosity looks about right.

### 8.5 Questions

> [!question]- Q28. Why can't you read insurance value off the replacement rate?
> Because $c_u=b+\text{self-insurance}$ (s.18). Savings, credit or a partner's earnings can fill the gap. Two countries with the same replacement rate can have very different consumption drops.

> [!question]- Q29. Explain the simulated instrument in three steps. What does it assume?
> **Problem:** a state's average replacement rate depends on its **laws** and on **who** loses their job there. Only the first is useful.
> 1. Take everyone who became unemployed that year, nationally.
> 2. Assign that **same group to every state** and compute what each state would pay them.
> 3. Use the state-year average as the instrument for the actual rate.
>
> Differences now come only from the law (PS2; Gruber p. 197).
>
> **Assumption:** changes in UI law are unrelated to anything else that affects the consumption drop.

> [!question]- Q30. What is policy endogeneity here, and which way is the bias?
> - **Gruber's story:** in good times states raise benefits *and* spouses find work easily, so drops are small. UI looks **too effective** (p. 197).
> - **PS2's story:** states raise benefits when smoothing is *hard*. Drops are then large where benefits are high. UI looks **less effective** [direction: interpretation].
>
> The instrument doesn't solve this. It removes *composition* effects only.

> [!question]- Q31. What evidence does Gruber offer against it?
> - Adding state effects and local unemployment rates barely moves the estimate (0.265 to 0.280).
> - **Placebo group:** for people who *stay employed*, the coefficient is only 0.017 (SE 0.012).
> - **Selection:** higher benefits don't predict who becomes unemployed in this sample.
>
> (p. 196–198)

> [!question]- Q32. Why use the benefits people are *eligible* for, not those they receive?
> 1. Take-up is a **choice** (about 67% of those eligible claim), so it is endogenous.
> 2. Reported receipt is **badly measured**.
> 3. Governments control **eligibility**, so this is the policy-relevant effect.
>
> \$1 of eligibility raises receipt by about 48 cents. In PP419 terms this is an ITT: the effect on people who actually claim is up to about twice as large (p. 194–195).

> [!question]- Q33. Gruber sees only food. Does that over- or understate insurance value?
> - **Understate:** food is a necessity, so other spending falls more.
> - **Overstate:** the unemployed cook at home, so food *spending* falls more than food *eaten*.
> - **In theory it needn't matter:** any good works if you pair it with risk aversion *over that good* (PS2).

> [!question]- Q34. What do these numbers teach you?
> - **The size is stable** across specifications, but the IV is imprecise: significant only at 7%.
> - **UI helps those with long spells most.** Short spells can be covered from savings. Only 18.6% of job losers have savings above two months' income (p. 200). This fits the long-term argument in section 7.
> - **Anticipated layoffs:** no measurable effect. People who expect to lose their job save for it.
> - **It is temporary.** After two years there is no detectable difference.

> [!question]- Q35. Is a 50% replacement rate optimal? Test it.
> At $r=0.5$ the drop is $0.24-0.14=0.10$. Compare $\gamma\times0.10$ with 0.5.
> - $\gamma=5$: equal, so 50% is optimal.
> - $\gamma=2$: $0.20<0.50$, so benefits are too generous (s.19).

> [!question]- Q36. Now solve for the optimal rate. Why is it zero at $\gamma=2$?
> $$\gamma(0.24-0.28\,r)=0.5\;\Rightarrow\;r^*=\frac{0.24-0.5/\gamma}{0.28}$$
>
> | $\gamma$ | 1 | 2 | 3 | 4 | 5 | 10 |
> |---|---|---|---|---|---|---|
> | $r^*$ | 0 | 0 | 0.26 | 0.41 | 0.50 | 0.68 |
>
> At $\gamma=2$ even the *first* pound is worth only $2\times0.24=0.48$ extra, less than its cost of 0.5. Slide 20 prints 0.20 for $\gamma=3$; its own formula gives 0.26.

> [!question]- Q37. Gruber found optimal UI to be low. Why do recent studies disagree?
> Because his conclusion depends on a **low assumed $\gamma$**. Reasons it should be higher:
> - **Food is a necessity,** so a 10% cut really hurts (20 Oct lecture).
> - **Commitments:** rent can't be cut quickly, so everything else takes the hit (Spinnewijn p. 17).
> - **Real choices:** Swedish workers can buy extra UI cover, and their choices imply $\gamma\approx8$ (20 Oct lecture).
>
> Other methods value UI at close to a **100% mark-up**, against 10–50% from the consumption approach (Spinnewijn p. 18). The lecturer's verdict: current generosity is "probably close to optimal".

---

## 9. Case study 2: when benefits run out

### 9.1 Germany: 12 or 18 months (Schmieder, von Wachter & Bender; s.17)

| | |
|---|---|
| **Question** | Do people leave unemployment when benefits run out? |
| **Rule** | Job losers under 45 can claim for 12 months, those over 45 for 18 |
| **Design** | RD on age at job loss |
| **Outcome** | Monthly exit rate |
| **Result** | A spike when benefits run out, and slower exits beforehand for those with 18 months |

Exit rates start at about 12% a month and drift down to about 4%, mainly because the most employable leave first. For the under-45s they jump at month 12, when benefits run out. For the over-45s the jump comes at month 18. A jump that **moves with the rule** is strong evidence that benefits matter.

Two details matter just as much:
- **Before month 12** the over-45s leave slightly more slowly, though both groups are getting the same benefit. They know they have longer.
- **After the jump** the rate falls back. If everyone responded to incentives in the same way, it would stay high. So a minority had a job within reach, and most did not.

The lecturer uses this graph against both sides of the debate: people do respond, but most of the long-term unemployed aren't unemployed *because* of their benefits.

### 9.2 Austria: 30 or 39 weeks (Nekoei & Weber 2017; PS2)

Workers who lose their job after turning 40 get nine more weeks of benefits. At the cutoff, time out of work rises by a few days. That is the familiar moral hazard cost.

The surprise is that **new wages are higher too**. The extra time seems to help people find better matches. A better-paid job also brings in more tax, so part of the cost comes back. The standard formula assumes no wage effect, so it would overstate the cost here.

### 9.3 Questions

> [!question]- Q38. The exit rate jumps at month 12. Why does the over-45 line make this convincing?
> Their spike is at month **18**. So the jump follows the **benefit rule**, not something else about month 12. It is about 7% against 4% (reading the slide).

> [!question]- Q39. The over-45s leave more slowly *before* month 12, when both groups get the same benefit. Why?
> **Anticipation.** They know they have six more months of cover. This is the "early" cost of generous later benefits from Q23.

> [!question]- Q40. After the spike the exit rate falls back to about 4%. What does that tell you?
> The group isn't uniform. A few people had a job option and used it when benefits ended. Most didn't, and lower benefits don't help them find work (both lectures). So moral hazard is real, but **not infinite**.

> [!question]- Q41. What must hold for the comparison at age 45 to be causal?
> Two assumptions (PS2):
> 1. Potential outcomes vary **smoothly with age** at the cutoff.
> 2. **No other policy** changes at that age.
>
> **Main threat:** manipulation, such as delaying a layoff until after a birthday. Check with a density test. See [[PP419_T5_Regression-Discontinuity]].

> [!question]- Q42. At age 40, durations *and* re-employment wages both jump up. What does each tell you?
> - **Longer spells** (a few days): a moral hazard cost.
> - **Higher wages:** more time gives better matches, which suggests an imperfect labour market.
>
> **For the formula:** better-paid jobs bring in more tax, which offsets part of the cost. You would add a benefit term based on the wage response (PS2).

---

## 10. Policy applications

### 10.1 How systems differ (Spinnewijn p. 5–9)

| Country | Level | Over the spell |
|---|---|---|
| **UK** | Lowest of 18 countries: 0.1 at the average wage, 0.2 at half of it | Contributory benefit ends after 6 months |
| **US** | About 50% up to a cap; 0.3 at the average wage | Usually 6 months, extended in recessions |
| **Germany** | 67% with children | Means-tested after 12 months, later for older workers |
| **Sweden** | 80% at half the average wage, 50% at the average | Falls only slightly |
| **Switzerland** | 80%, the highest | Depends on age and contributions |

No country fully insures the average worker. Benefits usually fall with duration, and caps give low earners higher rates.

### 10.2 UK [outside, checked 23 Dec 2026]

**Now.** New Style Jobseeker's Allowance pays £95.55 a week from age 25 (£75.65 below that) for up to 182 days. You qualify through National Insurance contributions, not low income. Because it is a **flat amount**, it replaces a smaller share of income the more you used to earn. Universal Credit is the means-tested backstop.

**Proposed.** On 17 December 2026 the Prime Minister, Andy Burnham, announced a time-limited "employment insurance" for people who have paid in. Press reports suggest around half of previous salary for six months, then less. No rate, cap or start date is confirmed.

**Through the formula.** At a replacement rate near 10%, the drop in consumption is probably large, so the first increases are easy to justify. Going all the way to 50% needs a high $\gamma$. Front-loading the money also runs against the Swedish evidence.

### 10.3 Belgium and Flanders (from the lectures)

**Belgium** stopped benefits after two years from January 2026, expecting the long-term unemployed to find work. As the lecturer reports it, exit rates barely moved, and many people went to other benefits. That fits section 7: this group responds least. It also shows why a saving in one budget can reappear in another.

**Flanders** gives early counselling to people with under a 65% predicted chance of a job within six months. It helped those near the cutoff and did little for those furthest from work. For that last group, the lecturer suggests focusing on a decent income.

### 10.4 Beyond unemployment (s.2, s.21; CF p. 145)

Nothing in the argument is specific to jobs. You need a bad state, a fall in consumption and a response that costs the budget.

| Programme | Left side: consumption drop | Right side: response |
|---|---|---|
| **Pensions** | Fall at retirement | Retiring earlier |
| **Disability** | Fall when unable to work | Claiming more, working less |
| **Health** | Treatment costs crowd out other spending | Over-use of care |

**Limits.** Pensions also move money across a lifetime, not only between good and bad states. Illness may change how much money is worth to you. And the formula sets *generosity* once everyone is covered. It doesn't deal with *who buys*, which is Topic 4.

### 10.5 Questions

> [!question]- Q43. How does New Style Jobseeker's Allowance look through Baily–Chetty?
> **Facts:** £95.55 a week from age 25 (£75.65 below that), for up to 182 days, in 2026/27. It depends on National Insurance contributions, not means.
> - **Flat rate:** the replacement rate falls as past wages rise, so higher earners are barely insured.
> - **Test:** at $r\approx0.1$ the slide's line gives a drop of about 21%. With $\varepsilon=0.5$, raising benefits passes for any $\gamma$ above about 2.4 [interpretation].
> - **Caveat:** those are US estimates. Universal Credit and partners' earnings change the UK picture.

> [!question]- Q44. December 2026: the government proposes "employment insurance". Assess it.
> **Facts:** announced on 17 December 2026 by the Prime Minister, Andy Burnham. The payment level is undecided: it could be linked to earnings or be a flat amount. Press reports suggest about half of previous salary for six months, then a lower rate. **No rate, cap or start date is confirmed.** An earlier plan (March 2025) would merge contributory JSA and ESA into one time-limited benefit.
> - **For:** at today's low rates, extra insurance is worth a lot.
> - **How far:** going all the way to 50% needs $\gamma\ge5$ on the slide's numbers. The first steps are easier to justify than the last [interpretation].
> - **Odd, if the press reports are right:** it would pay *more early and less later*, the reverse of the Swedish evidence (Q24). A flat amount would instead replace less of income the more someone used to earn.
> - **You would want:** UK estimates of $\Delta c/c$ and $\varepsilon$ by spell length.

> [!question]- Q45. Belgium limited benefits to two years from January 2026. What was expected, and what happened?
> - **Expected:** the long-term unemployed would find work.
> - **Early evidence, as the lecturer reports it:** exit rates barely rose. Many moved to social assistance or disability benefits, or got nothing.
> - **Lessons:** the response of the long-term unemployed is small, and spillovers to other programmes are part of the cost.
> - **Beware the headline** that "a third will find jobs". Without a baseline it means little, because many would have found jobs anyway.

> [!question]- Q46. What did the Flemish job-counselling cutoff show?
> People with under a 65% predicted chance of a job within six months got early help: an RD. It helped those **near** the cutoff but did little for those furthest from work (20 Oct lecture).
>
> For that last group, the lecturer suggests focusing on consumption smoothing, since the moral hazard cost is low.

> [!question]- Q47. Where does the formula travel least easily?
> - **Pensions** also shift consumption *over the life cycle*. In 2013 CF treated them as the exception. Kolsrud et al. (2024) have since applied the approach to pension reform.
> - **Health and disability:** being ill may itself change how much a pound is worth.
> - **Everywhere:** it sets *generosity*, given that everyone is covered. It says nothing about *who buys*. That needs Topic 4.

---

## 11. Exam applications

Real past-paper questions, **paraphrased**. Read the original wording before you practise. **These are not official solutions or a mark scheme.**

### 11.1 Frame for any Baily–Chetty question

1. **Verdict,** if it is a true/false/uncertain question.
2. **Formula,** with each side named in words.
3. **Diagram:** MB and MC against $b/w$.
4. **What the question changes:** the left side, the right side or both?
5. **Evidence:** one number, and how it was identified.
6. **Limit:** local, $\gamma$, selection or equity. Then one sentence of policy.

### 11.2 Short questions (10 marks, about 18 minutes)

> [!question]- 2026 A1. Baily–Chetty is useful for UI but less so for other social insurance. True, false or uncertain? Give an example.
> - **Verdict:** mostly false.
> - **Why it travels:** it needs only a bad state, a consumption drop and a behavioural response that costs the budget. The envelope argument holds for any behaviour people choose optimally.
> - **Example, pensions:** left side, the consumption drop at retirement; right side, retiring earlier. Kolsrud et al. (2024) find that early retirees have larger drops, so penalising early retirement has a redistributive cost.
> - **Where "uncertain" has a point:** Q47.

> [!question]- 2025 A2. The aim of UI design should be to minimise the moral hazard cost. True, false or uncertain?
> - **Verdict:** false.
> - **Reductio:** no benefits at all would minimise it, and would leave people uninsured.
> - **Right aim:** maximise welfare, so set insurance value equal to moral hazard cost *at the margin*. The optimum accepts some moral hazard.
> - **Evidence:** $\varepsilon\approx0.5$ is a real cost, but the value may match it if $\gamma$ is around 5 or more.
> - **What is true in it:** for a *given* level of insurance, lowering the cost is good, for example through job-search support.

> [!question]- 2023 A2. How can Baily–Chetty guide benefits for the short-term vs long-term unemployed?
> - Write the condition for each group (Q22).
> - **Left:** compare consumption drops by spell length. Only relative $\gamma$ matters.
> - **Right:** compare responses, counting anticipation (Q25).
> - **Evidence:** in Sweden, larger drops and smaller costs for the long-term unemployed.
> - **Conclusion:** benefits should rise with duration, unless the groups' preferences differ a lot.

> [!question]- [practice] "Unemployment is very responsive to benefits, so benefits should be cut." Discuss.
> - A high $\varepsilon$ raises the cost, so *other things equal* the optimum is lower.
> - You can't conclude anything without the left side.
> - Part of $\varepsilon$ may be liquidity, which signals that insurance is *worth more* (Q20).
> - Responses are strongest for the short-term unemployed, so *where* you cut matters.

> [!question]- [practice] How does Gruber identify the effect of UI on consumption? Give one threat.
> - Changes in state UI laws over time.
> - A simulated instrument, to strip out who becomes unemployed.
> - Assumption: law changes are unrelated to other causes of the drop.
> - Threat: policy endogeneity, with a direction and a defence (Q30, Q31).

### 11.3 Where the formula helps in another topic

**January 2025 B2 (b–c)** asks what governments can do about pension costs, and how the consumption evidence in Kolsrud et al. (2024) helps. Put later retirement on the right side and consumption drops on the left. The full treatment belongs in [[PP410_L05_Social-Security]].

---

## 12. Numbers without a calculator

Calculators aren't allowed, so learn the routine.

**The three-step routine**

1. **Drop:** $0.24-0.28\,r$.
2. **Test:** multiply by $\gamma$ and compare with $\varepsilon$.
3. **Solve:** $r^*=\dfrac{0.24-\varepsilon/\gamma}{0.28}$. If the top is negative, $r^*=0$.

| $r$ | 0 | 0.25 | 0.50 | 0.75 |
|---|---|---|---|---|
| Consumption drop | 24% | 17% | 10% | 3% |

**Only $\varepsilon/\gamma$ matters.** Doubling the elasticity does the same as halving risk aversion [interpretation]:

| $\gamma$ | 2 | 4 | 5 | 8 | 10 |
|---|---|---|---|---|---|
| $r^*$ if $\varepsilon=0.5$ | 0 | 0.41 | 0.50 | 0.63 | 0.68 |
| $r^*$ if $\varepsilon=1$ | 0 | 0 | 0.14 | 0.41 | 0.50 |

> [!question]- [practice] Take $\varepsilon=0.8$ and $\gamma=8$. Is a 50% replacement rate too high?
> - **Test:** $8\times0.10=0.80=\varepsilon$. It is exactly right.
> - **Check by solving:** $0.8/8=0.10$, and $(0.24-0.10)/0.28=0.50$. ✓

> [!question]- [practice] What is the smallest $\gamma$ that justifies *any* UI?
> The first pound is worth $0.24\gamma$, so you need $\gamma>\varepsilon/0.24$. With $\varepsilon=0.5$ that is about 2.1.

---

## 13. Exam traps

1. Mixing up moral hazard (behaviour changes *because of* insurance) and adverse selection (*who buys* it).
2. Treating moral hazard as something to minimise.
3. Reading insurance value off the replacement rate.
4. Saying the behavioural response "doesn't matter". It is second order for *her welfare*, not for the *budget*.
5. Claiming to know the optimal level when you only know the direction.
6. Reading $\varepsilon=0.5$ as 0.5 percentage points. It means 1% higher benefits raise the unemployment probability by 0.5%.
7. Saying "2.8 per cent" for 2.8 percentage *points*.
8. Mixing up benefit duration (policy) and unemployment duration (outcome).
9. Reading a falling exit rate as lost motivation. It may only reflect who is left.
10. Forgetting anticipation when costing long-term benefits.

---

## 14. Web sources

Accessed 23 December 2026.

- CF: https://economics.mit.edu/research/publications/social-insurance-connecting-theory-data
- Chetty (2008), abstract: https://dash.harvard.edu/entities/publication/73120378-a3ac-6bd4-e053-0100007fdf3b
- JSA rates: https://www.turn2us.org.uk/get-support/information-for-your-situation/jobseeker-s-allowance-jsa/how-much-jobseeker-s-allowance-jsa-will-i-get
- 2025 merger plan (Commons Library): https://researchbriefings.files.parliament.uk/documents/SN04517/SN04517.pdf
- Employment insurance: https://www.aol.com/articles/higher-benefits-people-paid-system-193124000.html and https://www.aol.co.uk/articles/andy-burnham-planning-1bn-benefit-171300000.html

---

## 15. Self-test

All [practice]. Write short answers before opening section 16.

**1.** In country X, $\Delta c/c=0.20-0.25r$, $\varepsilon=0.6$, $\gamma=4$ and $r=0.4$. Should benefits rise or fall? Find $r^*$. Then redo it using $\varepsilon/\pi$ with 10% unemployment.

**2.** A minister says: "Our replacement rate is only 20%, so our unemployed must badly need more insurance." In this country, extended families support people who lose their jobs. Respond.

**3.** A state raises its maximum benefit in the month that a boom begins in high-wage industries. Which way is the difference-in-differences estimate biased? Name two ways to check or fix it.

**4.** A one-off redundancy payment with no conditions makes people take longer to find work. Is this moral hazard? What does it suggest about the value of UI?

**5.** Apply Baily–Chetty to **sick pay**. Name both sides, one way to identify the right side, and one argument for paying more to the long-term sick.

---

## 16. Self-test answers

> [!success]- 1. Country X
> **Test:** at $r=0.4$ the drop is 0.10, so the left side is $4\times0.10=0.40<0.60$. **Cut.**
>
> **Solve:** $0.20-0.25r=0.6/4=0.15$, so $r^*=0.20$.
>
> **With $\pi=0.9$:** $0.6/0.9=0.667$, so $0.20-0.25r=0.167$ and $r^*\approx0.13$. Counting the lost tax lowers the optimum.

> [!success]- 2. The minister
> The replacement rate isn't the test; the **consumption drop** is. If families fill the gap, the drop and so the insurance value may be small.
>
> **But:**
> - Families are a small risk pool and bear the cost themselves.
> - People without family support may face large drops, which is a case for treating groups differently.
> - More UI may crowd out family help, so £1 of benefit buys less than £1 of consumption.

> [!success]- 3. The boom
> The boom lowers unemployment among high earners, who are the treated group. That hides any rise caused by the benefits, so the estimate is **too low** and moral hazard looks smaller than it is.
>
> **Checks and fixes** (any two): trends before the reform; a state with the same boom and no reform (a triple difference); a kink design at the benefit cap.

> [!success]- 4. Redundancy pay
> **Not moral hazard.** The payment is the same whether or not you find work, so the return to searching doesn't change. It is a **liquidity effect**.
>
> It shows that people were rushing back for lack of cash, so they were poorly insured. That points to a **large left side**.

> [!success]- 5. Sick pay
> - **Left:** $\gamma$ times the fall in consumption when off sick, adjusted if illness changes what a pound is worth.
> - **Right:** the elasticity of time off sick with respect to sick pay. The worker ignores what it costs the government or employer.
> - **Identification:** difference-in-differences around a reform that affects some workers only, such as removing unpaid waiting days.
> - **Long-term sick:** savings run out, so the drop is larger, and serious illness leaves less scope to respond. **Against:** generous later pay may discourage an early return.
