# PP410 L07: Labour Supply Responses

> [!info] How to use this note
> **Read in order.** Each section builds on the one before. Teaching comes first, a short set of questions comes last.
> **The questions only test what you have just read.** Each one ends with the subsection that answers it, such as (2.3). They are folded, so answer aloud before opening.
> **Reference sheets are at the back:** the model on one page (16), definitions (17) and diagrams (18).
> **Short on time?** Read sections 2, 4 and 5, then 14.
> **Labels:** [outside] = not in the PP410 materials. [own] = this note's own reasoning, not a source's. [practice] = numbers made up for this note.
> **Sources:** Lecture 7 slides ("s." numbers) and transcript (17 Nov 2026), the start of Lecture 8 (24 Nov, where this topic finished), Lecture 9 slides, Eissa 1995 ("E95"), Eissa & Liebman 1996 ("EL"), Kleven 2014 ("K14"), Kleven 2020 in its May 2024 revision ("K20"), Gruber ch. 21 ("G", a newer edition than the syllabus lists), the 2021 problem set handout, class 7 notes and past papers.

**The topic in one sentence:** a tax or benefit changes both *whether* people work and *how much* they work, those two decisions depend on different tax rates, and the evidence on how strongly people respond is much shakier than it first looked.

## The argument in seven steps

1. A tax pushes people to work less *and* more, so theory can't tell you the total effect on hours (section 2).
2. Only one of those pushes creates waste, and the waste grows with the tax rate (section 3).
3. Deciding *whether* to work is different. Small changes can cause big jumps (section 4).
4. The EITC uses this: it pays people to enter work, at the price of discouraging hours later (section 5).
5. Early studies found that taxes and the EITC had large effects (sections 6–8).
6. Later work found those results fragile (sections 9–10).
7. Taxes aren't the whole story. What governments spend the money on matters too (sections 11–13).

---

# Part A: Theory

## 1. Why labour supply matters

The slides give three reasons (s. 3). Employment is a political goal in itself. People in work pay tax instead of drawing benefits. And the size of the response tells us how costly a tax is: the bigger the response, the bigger the efficiency loss and the lower the optimal rate. That third reason is the bridge to [[PP410_L09_Tax-Design]].

Hours and participation are only the *measurable* responses. People can also change effort, occupation, education or country (s. 4).

This topic stays with hours and participation. Section 3.4 comes back to what they leave out.

---

## 2. How many hours? Income and substitution effects

### 2.1 The choice between working and consuming

Start with one person deciding how many hours to work. Four things describe their situation:
- $h$ is hours worked and $c$ is consumption, meaning everything they can buy.
- $w$ is the hourly wage.
- $\tau$ is the tax rate on the next pound earned, called the **marginal tax rate**.
- $y$ is income they have without working, such as benefits or a partner's pay.

An hour of work adds $(1-\tau)w$ to consumption. This is the **net wage**. So what they can afford is
$$c = (1-\tau)wh + y$$

**On the diagram,** put hours across and consumption up. The budget line starts at $y$ and climbs with slope $(1-\tau)w$.

Indifference curves slope *upwards*. Work is unpleasant, so you need more consumption to put up with more of it. They get steeper as hours rise, because each extra hour costs you more than the last. Better off means **up and to the left**: more consumption for less work.

**The best point** is where the two slopes match. The slope of the indifference curve is the pay you *need* for one more hour. The slope of the budget line is the pay you *get*:
$$\underbrace{-\frac{u'_h}{u'_c}}_{\text{pay you need}} = \underbrace{(1-\tau)w}_{\text{pay you get}}$$

Here $u'_c$ is the extra happiness from one more pound, and $u'_h$ is the (negative) effect on happiness of one more hour. If you get more than you need, work more. If you need more than you get, you are working too much.

> [!warning] Gruber draws this the other way round
> He puts *leisure* across, so his budget line slopes down and better off is up and to the *right*. The economics is the same. In the exam pick one, label it, and don't switch. The lecture's is the safer choice.

### 2.2 What a tax rise does: two effects

A higher $\tau$ makes the budget line flatter, and two things happen at once.

**Substitution effect: work less.** Each extra hour now pays less, so leisure is cheaper. You buy more of it.

**Income effect: work more.** Every hour you were already working also pays less, so you are poorer. When you are poorer you can afford less leisure, so you work more.

They pull in opposite directions, so **theory alone can't tell you whether hours rise or fall.**

**Worked example** [practice]. Someone has £20 of non-labour income and a net wage of £10. They work **7** hours. A tax cuts the net wage to £6.
- Give them just enough money to stay as happy as before: they would work **4.4** hours. That is the substitution effect, −2.6 hours.
- Now take that money away: they work **6.3** hours. That is the income effect, +1.9 hours.
- Total: −0.7 hours. A small overall response is hiding two large ones.

**How to draw it.** Three steps:
1. Draw the original budget line and mark the choice, A.
2. Draw a line with the *new* slope that just touches the *old* indifference curve. The tangency is B. Moving from A to B is the substitution effect: the price of leisure has changed but happiness hasn't.
3. Draw the actual new budget line, starting from the same $y$, and mark the choice, C. It is parallel to the line in step 2 but lower. Moving from B to C is the income effect: the price is now the same, and only income has changed.

![[PP410_L07_1-tax-rise.png]]

### 2.3 Which effect wins?

**A quick way to feel the income effect** (G p. 660): imagine someone who works only to buy one \$20 CD a week. At \$5 an hour they work four hours. Tax cuts their pay to \$4, so they now work five. A lower wage has made them work *more*, because all they care about is hitting a target.

**Why the income effect grows with hours** (G p. 661): it is proportional to the hours you already work. Someone working zero hours loses nothing when wages are taxed, so they have no income effect at all.

**So labour supply can bend backwards.** At long hours and high wages the income effect can win, and a further rise makes people work *less*. At zero hours it can't win, because it doesn't exist. The lecture adds that it can also dominate near subsistence, where a wage cut forces people to work more just to survive.

Which effect wins for most people is an empirical question. Part B takes it up.

### 2.4 Who feels which effect?

"Will a tax cut make people work more?" has no single answer, because different people feel different effects. Two questions sort everyone out:
1. **Does the return to their *next* hour change?** If so, there is a substitution effect.
2. **Does the change make them richer or poorer?** If so, there is an income effect.

This table answers most true/false questions on tax cuts. [own, built from the lecture's model]

| Person | Substitution | Income | Effect of a tax *cut* on work |
|---|---|---|---|
| Not working, single | Yes: work pays more | None: they have no earnings to be taxed | **Up or no change** |
| Working, on the rate that is cut | Work more | Work less | **Ambiguous** |
| Working, on a *higher* bracket than the one cut | None: their marginal rate hasn't moved | Work less | **Down** |
| Gets a lump sum (lottery, inheritance) | None | Work less | **Down** |
| Not working, but their spouse gets the tax cut | None or more | Work less | **Ambiguous** |

The third row is easy to miss. If the basic rate is cut, a higher-rate taxpayer pays less tax on their lower band of income but faces the same rate on their next pound. They are richer with no new incentive, so they should work slightly *less*.

The first row matters just as much. Someone with no earnings pays no income tax, so cutting the rate doesn't make them any richer. It only makes a job more attractive. That is why tax cuts have a clearer effect on getting single people *into* work than on how much workers do.

The last row is why couples are harder to predict. A partner's tax cut is extra household income, so the other partner can afford to stay at home.

### Questions

> [!question]- Q1. A tax rises. Explain both effects on hours, and why the total is ambiguous. *(2.2)*
> Substitution: the next hour pays less, so leisure is cheaper and you work **less**. Income: the hours you already work pay less, so you are poorer, buy less leisure and work **more**. The total depends on which is larger.

> [!question]- Q2. How do you show the two effects on a diagram? *(2.2)*
> Draw a line with the new slope touching the old indifference curve. From the original point to that tangency is substitution. From there to the final choice is income.

> [!question]- Q3. Why might labour supply bend backwards at high wages but not at zero hours? *(2.3)*
> The income effect is proportional to the hours you already work. At long hours it can outgrow the substitution effect. At zero hours there is no income effect at all.

> [!question]- Q4. The basic rate of tax is cut. What happens to the work of a single non-worker, a basic-rate worker and a higher-rate worker? *(2.4)*
> **Non-worker:** up or no change, substitution only. **Basic-rate worker:** ambiguous, both effects. **Higher-rate worker:** slightly down, because they are richer but their marginal rate hasn't moved.

---

## 3. What does a tax cost? Elasticities and waste

### 3.1 Three elasticities

An elasticity is a percentage response to a 1% change. This topic uses three, and each matches something in section 2.

| Elasticity | Symbol | What changes | What it captures |
|---|---|---|---|
| **Uncompensated** | $\varepsilon^u$ | The net wage | The total effect, both pushes together |
| **Income** | $\eta$ | Non-labour income $y$ only | The income effect. Negative if leisure is normal |
| **Compensated** | $\varepsilon^c$ | The net wage, with the person kept equally happy | The substitution effect. Always positive |

The uncompensated one is what you usually observe when a tax changes. To see the income effect alone you need something like a lottery win, which changes $y$ and leaves the wage alone. The compensated one can't be seen directly. You get it by removing the income effect from the total:
$$\varepsilon^c = \varepsilon^u - \frac{(1-\tau)wh}{y}\,\eta$$

Because $\eta$ is negative, subtracting it makes $\varepsilon^c$ *larger* than $\varepsilon^u$. The fraction in front only converts units: it is earnings relative to non-labour income. [outside: the standard Slutsky equation. The lecture says to subtract one elasticity from the other, which is the right idea without the scaling.]

**One habit to form now.** These are elasticities with respect to the *net-of-tax rate*, $1-\tau$, not to $\tau$. If a tax falls from 50% to 40%, the net-of-tax rate rises from 0.5 to 0.6, which is a 20% rise. That 20% is what you divide by.

### 3.2 Why only the compensated elasticity measures waste

Imagine a **lump-sum tax**: everyone pays £1,000 whatever they do. It makes people poorer, so they work more. But nothing is wasted, because the return to each hour is unchanged. So an income effect on its own isn't a sign of inefficiency.

Waste comes from the changed *price*. When tax cuts the return to an hour, people skip hours that were worth doing: the employer valued the hour more than the worker disliked it, but the tax got in the way. That is the substitution effect, and $\varepsilon^c$ measures it.

**The surprising result:** a tax can leave hours unchanged and still be wasteful. If the two effects cancel, $\varepsilon^u = 0$, but people have still been pushed away from the choice they would have made had you taken the same money as a lump sum.

### 3.3 Why waste grows faster than the tax rate

This comes from Lecture 9, but it uses only what you already have, and it has been examined.

**Deadweight loss** (DWL) is the value lost because of hours that no longer happen. Ask what society loses when one hour disappears:
- the hour would have produced output worth $w$;
- the worker needed only $(1-\tau)w$ to be willing to do it;
- so the loss is the gap, $w-(1-\tau)w=\tau w$.

At a tax of zero the gap is zero. The last hour is worth exactly what it costs the worker, so losing it wastes nothing. At a high tax the gap is wide, and each lost hour is a serious loss.

Now raise the tax slightly, by $d\tau$. The extra waste is *hours lost* times *loss per hour*:
$$dDWL = \frac{\tau}{1-\tau}\cdot\varepsilon\cdot wh\cdot d\tau$$

- $\tau/(1-\tau)$ is the size of the existing distortion. It rises steeply with $\tau$.
- $\varepsilon$ says how many hours are lost. If nobody responds, there is no waste.
- $wh$ is how much earnings the tax applies to.

**On a labour market diagram** the total loss is a triangle. A higher tax makes it both taller and wider, so doubling a small tax roughly *quadruples* the loss. That is why economists prefer low rates on a broad base to high rates on a narrow one.

**The same amount seen another way:** the extra waste equals the revenue government loses because people change their behaviour. That is why this elasticity limits how high taxes should go. See [[PP410_L09_Tax-Design]].

### 3.4 Why labour supply isn't the whole response

People can react to tax without changing their hours. They can put in less effort, choose an easier job, claim more deductions, or hide income. The **elasticity of taxable income** (ETI) picks up all of these at once, which is why Lecture 8 moves on to it.

So the two elasticities can differ a lot, and a small ETI doesn't prove that labour supply is unresponsive. **Denmark is the standard example.** Around 95% of income there is reported to the tax authority by third parties such as employers and banks, and there are few deductions. That leaves little room to avoid or evade. Kleven reports Danish elasticities of 0.05–0.15, against 0.4–0.5 in the most-cited US work (K14 p. 84). The gap may reflect the tax *system*, not how willing Danes are to work.

This makes the ETI partly a policy choice. Close the loopholes and it falls. See [[PP410_L08_Taxable-Income]].

### Questions

> [!question]- Q5. Why is the compensated elasticity the one that matters for efficiency? *(3.2)*
> A lump-sum tax also has an income effect, and it wastes nothing. Waste comes from the changed price of an hour, and the compensated elasticity isolates the response to that.

> [!question]- Q6. "Hours didn't change after the tax rise, so there was no deadweight loss." True? *(3.2)*
> False. The two effects may have cancelled out. The substitution effect still pushed people away from their best choice.

> [!question]- Q7. Why does losing one hour cost more when the tax is high? *(3.3)*
> The loss is the gap between what the hour produces and what the worker needed for it. That gap is $\tau w$, so it grows with the tax.

> [!question]- Q8. Denmark's ETI is smaller than America's. Do Danes care less about tax when choosing hours? *(3.4)*
> You can't tell. The ETI includes avoidance and evasion, and Denmark leaves little room for either.

---

## 4. Whether to work at all: the extensive margin

Economists use two words here. The **intensive margin** is how many hours you work, given that you work. The **extensive margin** is whether you work at all. Section 2 was about the first. The second behaves differently.

### 4.1 What the simple model predicts, and why it fails

In the standard model, someone stays out of work when even the *first* hour isn't worth it: their indifference curve at $h=0$ is steeper than the budget line. If the net wage rises a little, they might start working, but only a little. The model predicts lots of people working one, two or three hours a week.

We don't see that. People tend to work zero hours or quite a lot.

The model misses this because it assumes you can add work in tiny amounts, starting from nothing, at no extra cost. Real jobs don't come that way.

### 4.2 Why jobs come in lumps

A budget set is **convex** if it has no holes or inward kinks, like the straight line in section 2. Then small changes always cause small responses. The slides give three reasons why real budget sets are **non-convex** (s. 11):

1. **Fixed costs for workers.** Childcare and commuting cost the same whether you work two hours or eight.
2. **Fixed costs for employers.** Recruiting, contracts and equipment mean nobody hires for one hour a week. Production lines need everyone there together, and US overtime rules (time and a half above 40 hours) make firms reluctant to offer long hours (G p. 662).
3. **Means-tested benefits.** These are benefits paid only to people on low incomes. Losing them as you start to earn makes the first hours pay little or nothing.

With a fixed cost, the question is no longer "one more hour?" but "a proper job or nothing?" You compare two whole situations:
- **not working:** consumption $y$, no effort;
- **your best job:** your pay, plus $y$, minus the fixed cost, with the effort of doing it.

You take the job only if the second is better. A job that pays for its hours but not for the childcare isn't worth taking.

### 4.3 Ann and Bea: small change, big jump

An example [practice]. Ann and Bea are both paid £10 an hour and have £40 of other income. Working at all costs £22. Bea dislikes work slightly more.

| | Best hours at £10 | Gain from work before the fixed cost | Works? | At £11 |
|---|---|---|---|---|
| Ann | 5 | £25 | Yes, 25 > 22 | 5.5 hours: **+0.5** |
| Bea | 4 | £20 | No, 20 < 22 | 4.4 hours: **+4.4** |

A 10% wage rise moves Ann by half an hour and moves Bea by more than four. They are almost the same person. Bea was simply near the edge.

*(Behind the numbers: dislike of work is $\theta h^2/2$ with $\theta = 2$ for Ann and $2.5$ for Bea. Best hours are $w/\theta$ and the gain is $w^2/2\theta$.)*

**What to take from it:** the total response depends on how many people are near the edge, not on how much each worker adjusts.

![[PP410_L07_2-fixed-cost.png]]

Three things follow.
- **The extensive response can be large even when each worker barely adjusts.** It comes from people crossing a line, not sliding along one.
- **It depends on where people are.** If many are close to the edge, a small reform moves a lot of them. If nobody is, even a big reform does little.
- **Cutting the fixed cost works too.** Take £3 off Bea's £22 and she would work at the old wage, because her gain of £20 now covers it. That is the logic of subsidised childcare (section 12).

### 4.4 How means-testing traps people out of work

The lecture's Dutch example: you get €1,000 a month if you don't work, and lose €1 of it for every €1 you earn. Your first €1,000 of earnings leaves you no better off. The budget line is flat: an effective marginal tax rate of **100%**, aimed at the poorest people.

This is a general problem. If you give to people with low incomes, you have to take it back somewhere as income rises, and **taking it back is a tax**.

### 4.5 Two decisions, two tax rates

For *one more hour*, what matters is the tax on that hour: the marginal rate. For *taking a job*, what matters is how much better off you are in total. That is measured by the **participation tax rate**: the share of a job's value lost to all taxes *and* to benefits you no longer get. It is an average over the whole job.

The two can be far apart. Someone might face a marginal rate of 20% but lose a large benefit the day they start work. The 20% looks harmless, and the job is still not worth taking.

**How to build it.** Kleven's version asks: of what it costs an employer to hire you, how much becomes extra consumption? (K14 p. 87)
$$1-\text{participation tax rate} = \frac{1-\tau_i-\tau_{pw}-b}{(1+\tau_{pf})(1+\tau_c)}$$

- **On top** is what you take home from £1 of pay: £1, less income tax $\tau_i$, less payroll tax on the worker $\tau_{pw}$, less benefits lost $b$.
- **Underneath** are two things that shrink it further. The employer pays its own payroll tax $\tau_{pf}$ on top of your wage. And consumption tax $\tau_c$ raises the price of what you buy.

*Why include consumption tax, when people out of work pay it too?* A student asked this in the lecture. The rate measures what the *extra* pay will buy, and VAT shrinks that.

**Worked example** [practice]. Income and worker payroll tax come to 30%, lost benefits are 20%, employer payroll tax is 25% and consumption tax is 25%. The top is $1-0.3-0.2=0.5$. The bottom is $1.25\times1.25=1.5625$. Dividing gives 0.32, so the participation tax rate is **68%**, although no single tax is above 30%. Small taxes stack up.

**A last point on income effects.** For a single non-worker, a tax cut can't discourage entry, because they have no earnings for an income effect to work on (E95 p. 14). But *cutting out-of-work benefits* does have an income effect: it makes the person out of work poorer, and so pushes them towards a job (K20 p. 6). This becomes important in section 9.

### Questions

> [!question]- Q9. Why does the simple model get participation wrong? *(4.1, 4.2)*
> It lets people add work in tiny amounts, so it predicts many people working an hour or two. Fixed costs mean real people choose between nothing and a proper job.

> [!question]- Q10. Use Ann and Bea to explain why a small pay rise can have a large extensive effect. *(4.3)*
> Ann already works and slides along her budget line by half an hour. Bea was just short of covering the fixed cost. The rise tips her over, and she jumps to a full 4.4 hours.

> [!question]- Q11. Which tax rate matters for hours, and which for taking a job? *(4.5)*
> Hours: the marginal rate. Taking a job: the participation tax rate, because you are comparing two whole situations, including benefits lost.

> [!question]- Q12. Why does a benefit cut have an income effect on entry when an income tax cut doesn't? *(4.5)*
> The benefit cut makes the person out of work poorer. A tax cut leaves them just as well off as before, because they had no earnings to be taxed.

---

## 5. Paying people to work: the EITC

### 5.1 The problem it was built to solve

Section 4.4 left a dilemma. If you support people who don't work, you have to withdraw that support as they earn, and that discourages work among the poorest.

**In-work benefits** turn this round: no work, no money. At zero earnings you get nothing. Once you earn, the government tops up your pay. So entry is subsidised, not taxed.

The US has the **Earned Income Tax Credit** (EITC). The UK had the **Working Families' Tax Credit** (WFTC), now replaced by Universal Credit. These schemes are usually *means-tested* (low earners only) and *categorical* (limited to certain groups, mainly families with children) (s. 27).

The cost is clear from the start: someone who *can't* work gets nothing.

### 5.2 How the credit is built

Take a stylised credit [practice]. It pays 40p per £1 on the first £10,000 of earnings, holds at £4,000 up to £15,000, then withdraws 20p per £1 until it is gone at £35,000.

**Follow one person up the scale.**
- At £5,000 of earnings the credit is £2,000. Every extra £1 brings £1.40.
- At £12,000 it is £4,000, the maximum. An extra £1 brings just £1, because the credit isn't growing.
- At £20,000 it has fallen to £3,000: £4,000 less 20p for each of the £5,000 above £15,000. An extra £1 brings 80p.
- At £35,000 it has gone.

![[PP410_L07_3-in-work-credit.png]]

### 5.3 Effect on people already working

Apply the two questions from section 2.4 to each region. Does the return to the next hour change? Is the person richer?

| Region | You keep per extra £1 | Substitution | Income | Hours of someone already there |
|---|---|---|---|---|
| **Phase-in** (£0–10k) | £1.40 | More work | Less work | **Ambiguous** |
| **Plateau** (£10–15k) | £1.00 | None | Less work | **Fall** |
| **Phase-out** (£15–35k) | £0.80 | Less work | Less work | **Fall** |
| **Just beyond** (over £35k) | £1.00 | They may jump down to claim | | **Fall or no change** |

**Phase-in.** The next hour pays more, so work more. But the credit makes you richer, so work less. This is the same standoff as any wage rise.

**Plateau.** The next hour pays exactly what it did before. The credit is just a lump sum here, so only the income effect is left.

**Phase-out.** You are still richer than without the credit. *And* the next hour pays less, because some credit is taken away. Both effects say work less, which is why there is no ambiguity.

**Just beyond.** Nothing has changed for this person directly. But by cutting hours they could fall into the credit range and make up part of the lost pay. Some will jump down.

**Why this matters.** EL note that over 70% of recipients are on the plateau or in the phase-out (EL p. 606). So for most people already in work, theory predicts *fewer* hours.

### 5.4 Effect on entering work

For a single adult, entry is **unambiguously encouraged**. The value of not working hasn't changed, because there is no credit at zero earnings. The value of working is higher at every level of earnings below the cut-off. So nobody who preferred working before would now stop, and some who stayed home will start (EL p. 609).

In the stylised example, a £12,000 job now brings in £16,000. The marginal rate at £12,000 is unchanged, but the *average* reward for taking the job is a third higher. This is the clearest case of the two margins depending on different rates.

### 5.5 Couples are the exception

The credit depends on *family* income. If one partner already earns, the second partner's pay may push the family into the phase-out. This is the one case where even **participation** can fall (EL p. 610, note 7).

Think of the couple deciding in turn. The husband works first, and his pay already brings the family to the maximum credit. His wife then faces only the phase-out: every pound she earns shrinks it. For her the credit is a tax on starting work (G p. 672).

The evidence fits: Eissa and Hoynes (1998) found a modest fall in married women's labour supply and no effect on married men (G p. 673).

### 5.6 Every case where the credit reduces work

Putting 5.3 to 5.5 together:

1. **On the plateau:** income effect only.
2. **In the phase-out:** both effects.
3. **Just above the cut-off:** some cut hours to qualify.
4. **In the phase-in, possibly:** if the income effect is larger.
5. **Second earners:** the only case where *participation* can fall.

So participation rises for single adults, while the effect on *total hours* is ambiguous. When you're asked "does the EITC raise labour supply?", first ask which margin and whose.

### 5.7 Why the phase-out can't be designed away

Suppose a minister wants to keep the credit for low earners but remove the disincentive. It can't be done. If low earners get something and high earners get nothing, the credit has to fall somewhere in between. Wherever it falls, earning more means losing credit, and that is a marginal tax.

What you *can* choose is the shape:

| | Fast phase-out | Slow phase-out |
|---|---|---|
| Targeting | Tight: money goes to the poorest | Loose: money reaches higher earners |
| Marginal tax rate | High | Low |
| People facing it | Few | Many |

You can choose where to put the disincentive and how steep to make it. You can't remove it. Added to other taxes it can be large: EL calculate a combined marginal rate of 53% for some families with two children in 1996 (EL p. 606).

### Questions

> [!question]- Q13. How does an in-work benefit differ from ordinary welfare in its effect on entry? *(5.1)*
> Welfare pays people who don't work and is withdrawn when they start, so it taxes entry. An in-work benefit pays nothing at zero and tops up earnings, so it subsidises entry.

> [!question]- Q14. For each region, give the substitution effect, the income effect and the result for hours. *(5.3)*
> **Phase-in:** more, less, ambiguous. **Plateau:** none, less, fall. **Phase-out:** less, less, fall. **Just beyond:** some cut hours to qualify.

> [!question]- Q15. Why is entry by a single adult unambiguously encouraged? *(5.4)*
> Not working pays the same as before. Working pays more or the same at every level of earnings. Nobody has a new reason to stay out.

> [!question]- Q16. Why might the EITC make a married woman less likely to work? *(5.5)*
> The credit depends on family income. If her husband's pay already puts them at the maximum, her earnings push the family into the phase-out, so each pound she earns reduces the credit.

> [!question]- Q17. A minister wants to abolish the phase-out but keep the credit targeted. Your reply? *(5.7)*
> Impossible. A credit that is positive for low earners and zero for high earners must fall in between, and that fall is a tax. The choice is only steep and short, or gentle and long.

---

# Part B: Evidence

## 6. How do we measure responses?

### 6.1 Why simply comparing people misleads

The obvious approach is to compare people with high and low net wages and see who works more:
$$\ln h = \beta_0 + \beta_1 \ln\big[(1-\tau)w\big] + \beta_2 \ln y + \beta_3 x + \nu$$

$x$ is anything else you can observe, such as age or education, and $\nu$ is everything you can't. Both sides are in logs, so $\beta_1$ reads directly as the uncompensated elasticity (s. 15). The trouble is that people with different net wages differ in other ways too.

| Problem | What goes wrong | Direction |
|---|---|---|
| **Omitted taste for work** | People who like work put in more hours *and* earn higher wages | Upward |
| **Reverse causality** | In a progressive system, more hours push you into a higher bracket, which *lowers* your net wage | Downward [own: the slides don't sign it] |
| **Measurement error in wages** | Noise in the wage isn't matched by hours | Towards zero |
| **Functional form** | Nobody knows that the true relationship is log-linear | Unknown |
| **Non-participants** | They have no observed wage, and $\beta_1$ mixes the two margins | Unknown |

**The first row in words.** Some people are simply driven. They work long hours *and* get promoted. You would see high wages alongside long hours even if wages had no effect on hours at all.

**The second row in words.** Hours affect the tax rate as well as the other way round. Working more moves you into a higher bracket and lowers your net wage, which makes high net wages look *less* linked to long hours than they are.

Since the biases run in different directions, you can't even say whether the answer is too high or too low.

### 6.2 Where better comparisons come from

You need net wages to change for a reason unrelated to people's own choices. Randomised experiments do this best but are rare in tax policy and often use small, unusual samples. So most evidence comes from **quasi-experiments**, mainly tax reforms that hit some people and not others.

### 6.3 Difference-in-differences

A tax reform hits some people (the **treated**) and not others (the **controls**). There are two tempting comparisons, and both fail:
- **Before and after, treated only.** This confuses the reform with anything else that changed over time.
- **Treated against controls, afterwards.** This confuses the reform with how different the groups always were.

**Difference-in-differences** (DiD) combines them. Take the change in the treated group and subtract the change in the control group. The first difference removes fixed differences between the groups. The second removes changes that hit everyone.

As a regression:
$$h_{it} = \beta_0 + \beta_1\,After_t + \beta_2\,Treat_i + \beta_3\,(After_t \times Treat_i) + \beta_4 x_i + \nu_{it}$$
$\beta_1$ is the common change over time, $\beta_2$ is the fixed gap between the groups, and $\beta_3$ is the extra change in the treated group. That is the estimate.

**Everything rests on one assumption, parallel trends:** without the reform, both groups would have changed by the same amount. You can't test it, because you never see that world.

### 6.4 Four ways it goes wrong

You can check whether the groups moved together *before* the reform. That helps, but it isn't proof. Each problem below appears in one of the papers that follow.

**1. The groups start in very different places.** This doesn't break the assumption by itself. But it suggests they are different kinds of people, who may react differently to the same events. *(Eissa; Eissa and Liebman)*

**2. Another shock arrives at the same moment.** Trends beforehand can be perfect and the estimate still wrong, if something else hits only the treated group when the reform does. Pre-trends tell you about the past. They can't warn you about this. *(The 1993 EITC reform)*

**3. Levels or percentages?** If the groups start at 46% and 69%, "the same rise in points" isn't "the same rise in per cent". In general only one of these can be true, and the estimate depends on which you choose. *(Eissa)*

**4. The mix of workers changes.** Suppose a reform draws new people into short-hours jobs. Average hours *among workers* fall, although nobody already working changed anything. In PP419 terms, you are conditioning on an outcome of the treatment. *(Both papers' hours results)*

### Questions

> [!question]- Q18. Give two reasons a simple regression doesn't recover the elasticity, with the direction of each bias. *(6.1)*
> **Taste for work** raises both wages and hours: upward. **Reverse causality:** more hours mean a higher bracket and a lower net wage: downward.

> [!question]- Q19. What does each of the two differences in DiD remove? *(6.3)*
> The change within each group removes fixed differences between them. Subtracting the control group's change removes shocks common to both.

> [!question]- Q20. Trends were parallel before a reform. Is the DiD estimate safe? *(6.4)*
> Not necessarily. Another shock could have hit only the treated group at the same moment, and pre-trends can't reveal that.

> [!question]- Q21. After a reform more people work and average hours among workers fall. Did existing workers cut back? *(6.4)*
> Not necessarily. New entrants on short hours can pull the average down by themselves.

---

## 7. Study 1: tax cuts for high earners (Eissa 1995)

> [!abstract] One-card summary
> **Question:** how much do high-income married women respond to a tax cut?
> **Reform:** Tax Reform Act of 1986 (TRA86). The top US rate fell from 50% to 28%.
> **Design:** DiD. Treated: wives at or above the 99th percentile of *other* household income. Controls: wives at the 75th to 80th percentiles, and a second group at the 90th to 95th.
> **Data:** Current Population Survey, tax years 1983–85 and 1989–91.
> **Finding:** total hours elasticity about 0.8, at least half of it from participation. Imprecise.
> **Status now:** not robust. Later work finds elasticities close to zero (s. 26, citing Liebman and Saez 2006).

### 7.1 The idea: sort wives by their husbands' income

The Tax Reform Act cut tax most for the highest-income families. So compare women who got a big cut with women who got a small one.

But you can't sort women by their *own* tax rate, because it depends on how much they work. You would be building the outcome into the treatment.

Eissa's way round this uses the fact that US couples are taxed **jointly**. A wife's first dollar is taxed at the rate her *husband's* income has already reached. So she sorts women by everything *except* their own earnings: husband's income plus other family income. Women with very rich husbands got a big tax cut for reasons that had nothing to do with their own hours.

**What this assumes.** The husband's earnings mustn't respond to his wife's work, and his own tax cut mustn't change her choice. If couples decide together, that fails (E95 p. 11). Section 2.4 shows why it is a worry: a husband's tax cut makes the household richer, which could lead her to work *less*.

**Choosing controls involves a trade-off.** Women at the 90th percentile are more like the treated group, but they also got a sizeable tax cut, so there is little difference to learn from. Women at the 75th got a much smaller cut, but they are less alike. Eissa reports both.

### 7.2 The results

| | Treated (99th) | Control (75th) | DiD (SE) |
|---|---|---|---|
| Marginal tax rate | 52.1% → 38.2% | 36.5% → 32.4% | **−9.8 pp** |
| Participation | 46.4% → 55.4% | 68.7% → 74.0% | **+3.7 pp** (2.8) |
| Annual hours if working | 1,283 → 1,446 | 1,504 → 1,559 | **+108.6** (65.1) |

*(s. 23–25; E95 Tables II and III)*

**From changes to an elasticity.** The elasticity is with respect to the *net-of-tax* share $1-\tau$, not $\tau$. For the treated group that went from 0.479 to 0.618, up 29%. For controls it rose about 6%. The relative rise is roughly 23% (E95 p. 17 reports 22.6%). Eissa's regression puts the relative rise in total hours at about 18%, so the elasticity is $18/23 \approx 0.8$.

### 7.3 Should you believe it?

1. **It is imprecise.** The participation effect is 3.7 with a standard error of 2.8, so $t \approx 1.3$. That is not significant at 5%.
2. **The groups start far apart.** 46% against 69%. Women's participation was rising across the US in these years, and a group starting lower may simply have been catching up. DiD would credit that to the tax cut.
3. **The answer depends on levels or percentages.** The 3.7-point gain is about 8% of the treated group's starting level. But if you assume both groups would have grown at the same *percentage* rate, the effect is $19.5 - 7.2 = 12.3\%$. Eissa reports both (E95 p. 17).
4. **Demand for educated workers rose in the 1980s,** and the treated women were more educated. Allowing for this halves the participation effect with the 75th percentile control, from 8.4% to 4.3% (E95 p. 30).
5. **Hours conditional on working** mixes real responses with a change in who works. Eissa says so herself (E95 p. 17).

**The verdict.** The design is clever and the estimate is large. But it is imprecise, and the "catching up" story could explain much of it. Eissa does test for different trends beforehand, comparing 1983 with 1985, but the test is too imprecise to reassure anyone (E95 pp. 27–28). When Liebman and Saez (2006) plotted a longer time series, the result didn't hold up (s. 26).

### Questions

> [!question]- Q22. Why sort women by their husband's income and not their own? *(7.1)*
> Their own income depends on how much they work. The husband's income sets the tax on the wife's first dollar and is outside her own choice of hours.

> [!question]- Q23. What must be true of couples for this to work? *(7.1)*
> The husband's earnings don't respond to his wife's work, and his tax cut doesn't affect her decision.

> [!question]- Q24. Explain the "catching up" criticism and the direction of the bias. *(7.3)*
> Treated women started at 46% participation, controls at 69%, while women's participation was rising nationally. If low starters rose faster anyway, DiD credits that to the tax cut: upward bias.

---

## 8. Study 2: the EITC and single mothers (Eissa & Liebman 1996)

> [!abstract] One-card summary
> **Question:** did expanding the EITC bring single mothers into work, and did it cut hours?
> **Reform:** the 1987 EITC expansion, part of TRA86. The maximum credit rose from \$550 to \$851 and the credit reached further up the income scale.
> **Design:** DiD. Treated: single women *with* children. Control: single women *without* children.
> **Data:** Current Population Survey, tax years 1984–86 and 1988–90; 67,097 observations.
> **Finding:** participation up by 2.4 pp in raw data and up to 2.8 pp with controls. No fall in hours for those already working.
> **Status now:** the hours result has held up better than the participation result.

### 8.1 The idea: use who qualifies

The EITC then had two entry conditions, and each gives a comparison.

**Having children.** Single women without children couldn't claim, so they are an untreated group facing the same economy. This is the main design.

**Having a low income.** Among women who *all* have children, less-educated mothers are likely to qualify and better-educated mothers are less likely to. Comparing them avoids the problem that mothers and childless women differ.

Each fixes the other's weakness. The first control group is clearly untreated but lives a different life. The second lives a similar life, but differs in education and wages, and some of them *are* treated.

### 8.2 The results, and why they are awkward

![[PP410_L07_4-control-groups.png]]

| Treated group | Control group | DiD, pp (SE) |
|---|---|---|
| All single mothers | Single women, no children | **2.4** (0.6) |
| Mothers, less than high school | Same education, no children | **4.1** (1.9) |
| Mothers, less than high school | *Mothers*, beyond high school | **0.9** (1.5) |
| Mothers, high school | Same education, no children | **2.5** (0.9) |
| Mothers, high school | *Mothers*, beyond high school | **1.4** (1.1) |

*(EL Table II; s. 34; the figure plots the same numbers)*

Compare the rows. When the control group is **women without children**, the effect is significant. When it is **other mothers**, it isn't. A robust result should survive both.

### 8.3 A sharper test: the triple difference

The worry is that having children matters for reasons other than the EITC. You can test that directly.

The main DiD compares women with and without children. A **placebo DiD** makes the same comparison where the EITC can't matter, such as highly educated women, or men, or years with no reform. Then

$$DDD = DiD_{main} - DiD_{placebo}$$

If parallel trends holds, the placebo should be zero and the DDD should equal the main estimate. A non-zero placebo means having children matters for reasons other than the EITC, and the main estimate can't be trusted. The class handout treats this mainly as a **test** of the design.

**How to read it** [practice]. Suppose the main estimate is 2.4 points. Then you run the same with-and-without-children comparison for highly educated women, who can't claim, and find 2 points. The EITC can't explain those 2 points. Mothers must have been gaining for some other reason, and only about 0.4 of the 2.4 is left for the credit.

### 8.4 The case against

1. **Children change everything.** Mothers and childless women started at 73% and 95% participation. They face different constraints and may react differently to the same economy.
2. **The control group is near the ceiling.** At 95% there is little room to rise, so it can't show you a general upward trend if there was one.
3. **You can't see it in the graph.** Trends beforehand look parallel, but there is no visible break at 1986. Year-to-year wobbles are as big as the effect.
4. **TRA86 changed other things.** Tax allowances for parents rose too, so this is the effect of the whole package.

### 8.5 The case for, which the slides leave out

A good evaluation gives both sides. The authors' replies:
- **The better-educated mothers were partly treated.** Many could claim the EITC too, so a smaller estimate is what you would expect (EL p. 618).
- **The timing fits.** Most of the rise came in 1989, not 1988. People would first notice the bigger credit in their refund in spring 1988 (EL pp. 628–629).
- **It is largest where it should be.** 6.1 pp for mothers without a high school diploma and 0.4 pp for those educated beyond high school (EL Table IV). The second number works like a placebo test, and it is close to zero.
- **The ceiling worry can be checked.** Single men without children started at 93.5% and still rose by a point (EL p. 619, note 12).

One more point: "not significant" doesn't mean "zero". An estimate of 0.9 with a standard error of 1.5 is compatible with anything from about −2 to +4. It fails to confirm the main result, but it doesn't contradict it. [own]

### 8.6 The hours puzzle

Theory says most working recipients should cut hours. EL find no cut: +25 hours a year (SE 15) among those working (EL Table V). Their explanations (EL pp. 634–635):
- Few people understood the credit, and it arrived as a **yearly lump sum**. You don't need to know the phase-out rate to notice that working pays. You do need to know it to trim your hours.
- Hours are badly measured, because people report round numbers.
- Participation generally responds more than hours.
- Some other shock may have raised both.

**The first explanation is the most interesting.** It would explain why entry responds and hours don't. But section 9.4 shows that Kleven doesn't accept it.

**The verdict.** EL is suggestive, not convincing. The effect is largest where eligibility is highest, and the timing fits. But it depends on comparing mothers with childless women, and you can't see it in the raw series. The next step is to ask whether *other* EITC reforms show the same thing.

### Questions

> [!question]- Q25. What is good and bad about each of EL's two control groups? *(8.1)*
> **Childless women:** clearly untreated, but children shape labour supply and they start much higher. **Better-educated mothers:** also have children, but differ in education and wages, and some are treated, which pushes the estimate towards zero.

> [!question]- Q26. Why is a control group at 95% participation a problem? *(8.4)*
> It can hardly rise. If participation was rising in general, the control group wouldn't show it, and DiD would credit the rise to the EITC.

> [!question]- Q27. What would a non-zero placebo tell you in the triple difference? *(8.3)*
> That having children matters for reasons other than the EITC, so the main estimate can't be trusted.

> [!question]- Q28. Theory predicts fewer hours among recipients. EL find no fall. Give two explanations. *(8.6)*
> People didn't understand the schedule and got the credit as a yearly lump sum. Hours are badly measured.

---

## 9. The challenge: was it really the EITC? (Kleven 2020)

> [!abstract] One-card summary
> **Question:** do *all* EITC reforms raise participation, or just the ones people have studied?
> **Data:** every federal reform (1975, 1986, 1990, 1993, 2009) and state reforms since 1984.
> **Design:** event studies, run under hundreds of different specifications.
> **Finding:** apart from 1993, no clear effect. About 500 estimates are spread evenly around zero. The 1993 jump fits welfare reform and the boom better than the EITC.
> **What it does not say:** that the true effect is zero, or that the EITC is a bad policy.

### 9.1 The picture that starts the argument

Plot participation for single women with and without children over fifty years. The gap was about 14 points in 1968, and about the same in the early 1990s. Then single mothers closed **the whole gap in about five years**. After that the two lines ran together again (K20 p. 2).

If the EITC did that, why didn't the reforms of 1975, 1986, 1990 or 2009 move the gap at all? The 1975 and 2009 tax cuts were also very large.

### 9.2 What else happened in the 1990s

- **Welfare reform.** States cut access to cash welfare from 1992 to 1996, followed by a national law in 1996 with time limits and work requirements.
- **A boom.** Unemployment fell steadily from 1992 to 2000.
- **Changing attitudes** towards welfare and work.

All three plausibly hit single mothers harder than childless women, at the same time as the EITC expansion. **Parallel pre-trends can't detect this**, because the problem isn't what came before. It is what arrived at the same moment.

This is the second problem from section 6.4, in its purest form.

### 9.3 Telling the two explanations apart

The EITC and welfare reform arrived together, so comparing before with after can't separate them. Kleven looks for places where they predict *different* things.

| Test | The EITC predicts | Welfare reform predicts | The data |
|---|---|---|---|
| **By family size** | A gap between 1 and 2 children, then little more | Bigger effects with every extra child, since larger families relied more on welfare | About 10, 15, 20 and nearly 30 pp for 1, 2, 3 and 4+ children |
| **By state, 1994–96** | A rise everywhere | A rise only where states had reformed welfare | Close to zero in states without reforms |
| **By size** | An elasticity of 0.25 would explain only 10% of the rise among low earners | | The rise is far too big for the EITC |

*(K20 pp. 31–36)*

The state test is the cleanest. The EITC was federal, so it reached every state. The rise appeared only where welfare had also changed.

**The best argument on the other side.** Gruber points out that you can avoid childless women altogether. The 1993 expansion was large for families with two or more children and small for families with one, so compare those two groups of *mothers*. He says this removes any bias from changing attitudes to working mothers, and that such tests confirmed a large EITC effect (G p. 672).

Kleven's reply is the first row of the table. Families with two children relied more on welfare than families with one, so welfare reform also hit them harder. That comparison removes one confounder but not the other. The giveaway is families with three or more: they got the *same* EITC increase as families with two, yet their employment rose much more.

### 9.4 Why would people ignore free money?

Kleven's answer is that many didn't know about it. He also argues against the usual reading of EL, that people respond on entry because they only need to know the credit exists. With a fixed cost of work, you need to know roughly how much you would get *at the job you would take* (K20 p. 10).

Welfare reform worked differently. Losing benefits is immediate and obvious. It also has an **income effect** that pushes people into work, which a tax credit doesn't have (K20 p. 6).

### 9.5 What it does and doesn't show

- It is a **short-run** result. Slow learning could mean bigger effects later.
- It shows the *designs* are weak, which isn't the same as showing the effect is nil.
- The nearest thing to an experiment, Paycheck Plus, found modest effects in New York and none in Atlanta. But it covered workers without dependent children (K20 p. 6).
- **If nobody responds, the EITC is still a transfer to poor workers with no distortion.** Whether it is good policy then depends on how much you value giving to the working poor, and on who pays (K20 p. 39). If it is paid for by cutting benefits for people out of work, the case is much weaker.

So "Kleven shows the EITC doesn't work, scrap it" is wrong twice. He shows that the evidence for large effects is fragile, not that the effect is zero. And even with no effect on work, the credit could still be worth having as redistribution.

### Questions

> [!question]- Q29. Describe Kleven's 50-year graph and the puzzle it creates. *(9.1)*
> The gap between single women with and without children was about 14 points for decades, closed in about five years, then stayed closed. If the EITC drives participation, the other federal reforms should have narrowed it too.

> [!question]- Q30. Trends before 1993 look good. Why isn't 1993 a clean experiment? *(9.2)*
> Welfare reform, a boom and changing attitudes hit single mothers at the same time.

> [!question]- Q31. How do family size and state differences separate the EITC from welfare reform? *(9.3)*
> **Family size:** the credit was the same for two or more children, but the rise kept growing with each child, as welfare dependence did. **States:** the EITC was national, but between 1994 and 1996 employment rose only where welfare had been reformed.

> [!question]- Q32. "Kleven shows the EITC doesn't work, so scrap it." Evaluate. *(9.5)*
> He shows fragile evidence, not a zero effect. And a transfer that changes nobody's behaviour has no efficiency cost, so it can still be worthwhile redistribution.

---

## 10. What does the evidence add up to?

### 10.1 Four ways of finding out

You have now seen two DiD studies and a challenge to one of them. Gruber puts them alongside other methods (G pp. 663–665):

| Method | Example | Finding | Main weakness |
|---|---|---|---|
| Cross-section regression | Many | Large for second earners, near zero for main earners | Driven people earn more *and* work more |
| Randomised experiment | US negative income tax trials, 1968–76 | Men's elasticity about 0.1 | Mostly about men; old |
| Difference-in-differences | Eissa (1995) | About 0.8 for wives of very rich men; little effect on the men | Groups start far apart (section 7.3) |
| Bunching at a tax threshold | Chetty et al. (2011), Denmark | Under 0.025 for employees, about 0.25 for the self-employed | The self-employed may be changing what they *report*, not what they do |

**Main and second earners.** Gruber's summary is an elasticity of about **0.1 for primary earners** and **0.5 to 1 for secondary earners**, most of it from participation (G pp. 662–663). The reason is the outside option: someone with a good alternative use of their time, such as caring for children, is easier to move.

**The gap is closing.** Married women's elasticity in the US fell from about 0.8 in 1980 to 0.4 in 2000 (Blau and Kahn 2007, G p. 666). As women became more attached to work, they began to respond more like men. So Eissa's 0.8 may not describe today, even if it was right for the 1980s.

**Be careful with the Danish number.** Lecture 8 stresses that people face frictions in adjusting their hours. Little bunching can mean "can't easily adjust" and not "don't care", so 0.025 may understate the long-run response. See [[PP410_L08_Taxable-Income]].

**A memorable example: Iceland's tax-free year.** Moving to a new tax system meant that income earned in 1987 was never taxed. Employment rose from 78% to 85% that year and then fell back (G pp. 657–658). It shows people *can* respond a lot. But it doesn't tell you what a permanent tax cut would do, because people had a reason to squeeze work into that one year. [own]

### 10.2 The three studies side by side

| | Eissa 1995 | Eissa & Liebman 1996 | Kleven 2020 |
|---|---|---|---|
| **Policy** | Top tax cut, 1986 | EITC expansion, 1986 | All EITC reforms |
| **People** | Wives of rich men | Single mothers | Single mothers |
| **Entry** | Large, imprecise | +2.4 points | No clear effect outside 1993 |
| **Hours** | Rise, imprecise | No fall | Not the focus |
| **Main weakness** | Groups start far apart | Result depends on the control group | Can't rule out a modest effect |

### 10.3 What you can safely say in the exam

- **Theory is clear on direction, evidence is unclear on size.** Single people should be drawn into work. How many are is disputed.
- **Main earners' hours respond very little to tax.**
- **Second earners and people near the edge of working respond more,** mostly by entering or leaving.
- **Large EITC effects are no longer the consensus,** although Gruber still presents them that way.

### Questions

> [!question]- Q33. Who responds more, main earners or second earners? Give rough elasticities and the reason. *(10.1)*
> Second earners: about 0.5 to 1, against about 0.1. They have a better alternative use of their time. The gap has been closing.

> [!question]- Q34. Iceland's employment jumped in its tax-free year. Why is that a poor guide to a permanent tax cut? *(10.1)*
> People had a reason to squeeze work into that one year. A permanent cut gives no such reason.

---

# Part C: Policy

## 11. The Scandinavian puzzle (Kleven 2014)

### 11.1 High taxes, high employment

Section 4.5 built the participation tax rate. Here it is for real countries:

| | Denmark | Norway | Sweden | Germany | UK | US |
|---|---|---|---|---|---|---|
| Participation tax rate | 87% | 78% | 77% | 63% | 56% | 37% |

*(K14 Table 1; data from 2009–10)*

If taxes were the main thing, high-tax countries should have low employment. The graph shows the **opposite**: Scandinavia has the highest tax rates and some of the highest employment. The pattern is even stronger for women, who are supposed to be the most responsive.

**This is not causal.** It doesn't mean higher taxes raise employment. It means other differences between countries are big enough to swamp the effect of taxes.

One detail to keep: the pattern holds only for *participation*. Among people in work, average hours *are* higher where top tax rates are lower (K14 p. 90, note 4).

### 11.2 It depends what the money is spent on

A participation tax rate counts what government *takes*. It ignores what government *gives back* in ways that help people work.

Scandinavian countries spend about 6% of total labour income on childcare, preschool and elderly care, more than anywhere else (K14 p. 90). These are **complements to work**: people who work need them more than people who don't.

Put this into the Ann and Bea model. Childcare is a fixed cost of working. Subsidise it, and *any* job becomes more attractive, while staying at home is worth the same. People near the edge enter, and they enter with substantial hours. So a country can tax work heavily *and* lower the cost of working, and the two partly cancel out.

Education may work in a similar way, because better-educated people have more to gain from a job.

### 11.3 Or is it culture?

Norms about work and trust do differ between countries. But they are hard to measure, and they may be a *result* of these institutions and not their cause. Treat culture as a possibility, not an explanation you can lean on.

### 11.4 The policy argument

If childcare subsidies already pull people into work, there is less need for an EITC. Kleven goes as far as suggesting that Scandinavia (large childcare subsidies, no EITC) may have got it right and the US (small subsidies, large EITC) may have got it wrong (K14 p. 92).

That is a strong claim resting on a cross-country pattern. Section 12 checks it against better evidence.

### Questions

> [!question]- Q35. High participation taxes go with high employment. What can and can't you conclude? *(11.1)*
> You can't conclude that taxes raise employment. You can conclude that other differences between countries are big enough to outweigh the effect of taxes.

> [!question]- Q36. Use fixed costs to explain how subsidised childcare raises employment. *(11.2)*
> It cuts the fixed cost of working, so every job is worth more while staying home is worth the same. People near the edge enter, with substantial hours.

---

## 12. Childcare: does cutting the cost of working work?

### 12.1 How tax pushes parents towards staying home

**The wedge** (G pp. 677–679). Market work is taxed. Looking after your own children isn't. That tilts the choice towards staying home, even when it wastes output.

*Gruber's example.* A parent can earn \$1,000 a week. Childcare would cost \$600. The tax rate is 50%.

| | Take-home pay | Cost of childcare | Decision |
|---|---|---|---|
| No tax | \$1,000 | \$600 | Work |
| 50% tax | \$500 | \$600 | **Stay home** |
| 50% tax, childcare deductible | \$800 | \$600 | Work |

In the middle row society gives up \$1,000 of output to get \$600 of childcare, a loss of \$400. In the last row she is taxed only on $1{,}000 - 600 = 400$, pays \$200, and works.

There are two ways to level the field: tax home childcare (sensible in theory, unworkable in practice) or make paid childcare deductible. The deduction shrinks the tax base, so other rates have to be higher. Gruber favours it, because mothers' work responds more to tax than the tax base as a whole does.

### 12.2 What happens when childcare gets cheaper

**The evidence** (G p. 676). Simply comparing areas with cheap and expensive childcare doesn't work: booming areas have both high childcare wages and more women working. Three better designs:

| Study | Source of variation | Elasticity of labour supply to childcare cost |
|---|---|---|
| Berger and Black (1992) | Subsidies allocated by lottery | −0.1 to −0.35 |
| Gelbach (2002) | School-entry birthday cut-off | −0.16 to −0.35 |
| Baker, Gruber and Milligan (2008) | Quebec's \$5-a-day childcare, DiD | −0.24 |

**What this does to Kleven's argument.** The direction supports him: cheaper childcare raises work. But the size is **modest**. An elasticity of −0.24 means a 10% fall in cost raises labour supply by about 2.4%. Childcare is probably part of the Scandinavian story and not all of it. [own]

### 12.3 Childcare subsidy or in-work credit?

Both raise the reward for entering work, by different routes. [own]

| | Childcare subsidy | In-work credit |
|---|---|---|
| **How it works** | Lowers the fixed cost of working | Tops up pay |
| **Phase-out?** | None, if it is universal | Always |
| **Who gains** | Only parents who use formal childcare | Low earners, however they arrange care |
| **Choice** | Must be spent on childcare | Cash, to spend as they like |
| **Main waste** | Pays for care people would have bought anyway | Discourages hours in the phase-out |

They suit different problems. If parents are kept out by the *cost* of working, subsidise childcare. If they are kept out by low *pay*, top it up.

### Questions

> [!question]- Q37. Explain the childcare tax wedge: pay \$1,000, childcare \$600, tax 50%. *(12.1)*
> After tax she keeps \$500, less than childcare costs, so she stays home. Society loses \$1,000 of output and gains \$600 of care. If childcare is deductible she keeps \$800 and works.

> [!question]- Q38. Does the evidence support childcare subsidies as a way to raise employment? *(12.2)*
> In direction, yes. In size, modestly: elasticities of about −0.1 to −0.35.

---

## 13. Policy design in the US and UK

*Sections 13.1, 13.3, 13.5 and 13.6 are [outside] unless marked. Figures checked December 2026.*

### 13.1 The US EITC today

Tax year 2026, single parent (not filing jointly):

| | One child | Two children | Three or more |
|---|---|---|---|
| Phase-in rate | 34% | 40% | 45% |
| Maximum credit | \$4,427 | \$7,316 | \$8,231 |
| Reached at earnings of | \$13,020 | \$18,290 | \$18,290 |
| Phase-out starts at | \$23,890 | \$23,890 | \$23,890 |
| Phase-out rate | 15.98% | 21.06% | 21.06% |

*Sources: [IRS](https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill), [Congressional Research Service](https://www.everycrsreport.com/files/2026-09-14_R43805_98db5efec04e335c27966dc3c98d56cdc45fc1ee.html), [Kiplinger](https://www.kiplinger.com/taxes/2026-family-tax-credits-three-irs-changes-you-need-to-know-now) for the thresholds.*

The credit that EL studied was far smaller: a maximum of about \$1,000 in 1992 dollars.

### 13.2 What is wrong with its design

From Gruber (G pp. 673–675), so this is reading-list material:
- **Marriage penalty.** The credit depends on *family* income, so two low earners who marry can be pushed into the phase-out and lose credit. A non-earner who marries a low earner can gain.
- **Very little for people without children:** at most \$664 in 2026 [outside: sources in 13.1].
- **Complexity.** About one in seven eligible people don't claim, and most who do pay someone to prepare their tax return. This supports Kleven's point about awareness.
- **No help for people who can't work.** So an EITC adds to a guaranteed income. It doesn't replace one (G p. 673, note 7).

### 13.3 UK Universal Credit

Universal Credit works differently. There is **no phase-in**. You get the most when you earn nothing, and it is withdrawn as you earn.

- People with children, or with limited capability for work, have a **work allowance** they keep in full: £710 a month, or £427 if they also get housing support (2026–27).
- Above that, the **taper** takes 55p of every £1 of take-home pay. It was 63% until late 2021.
- People with neither have no allowance, so the 55% starts from the first pound.

*Sources: [DWP rates 2026–27](https://www.gov.uk/government/publications/benefit-and-pension-rates-2026-to-2027/proposed-benefit-and-pension-rates-2026-to-2027), [Working Families](https://workingfamilies.org.uk/?p=30866).*

**Stacking the rates** [own calculation]. Take £1 of extra pay for someone paying 20% income tax and 8% National Insurance. They take home 72p. The taper removes 55% of that, 39.6p. They keep 32.4p: an effective marginal rate of about **68%**.

| | EITC | Universal Credit |
|---|---|---|
| Income if you don't work | Nothing | Maximum award |
| First pounds of earnings | Subsidised | Kept in full (with an allowance) or tapered |
| Later earnings | Phase-out up to 21% | Taper of 55% |
| Strength | Rewards entry | Protects people with no earnings |
| Weakness | Leaves out the poorest | Weaker incentive to earn more |

That is the central trade-off: **protecting people who can't work against rewarding people who do.**

**What the UK evidence showed.** WFTC raised employment, but by less than the EITC was thought to. Blundell and Hoynes (2004) explain this by noting that benefits for people *out* of work became more generous at the same time (G p. 671). What matters for entry is the **gap** between working and not working. Raising both sides leaves it unchanged. That is the participation tax rate at work.

### 13.4 Worked policy question: cutting the Universal Credit taper

Suppose the taper falls from 55% to 45%. Go group by group, using section 2.4. [own]

**People out of work.** A job now leaves them better off than before, and being out of work pays the same. **Entry rises.**

**People already on Universal Credit and working.** They keep more of each extra pound (work more), but they are also richer (work less). **Ambiguous.**

**People who earned slightly too much to qualify.** This group is easy to forget. A slower withdrawal means the award runs further up the scale, so some of them now receive it. They are richer, *and* they now face the taper on their next pound. Both effects say work less. **Hours fall.**

The same three-group method works for any change to a means-tested benefit. Making a phase-out gentler always brings new people into it.

### 13.5 Simple rules on hours get big responses

The old WFTC required **16 hours** of work a week. IFS researchers noted a spike in lone parents' hours at exactly 16, the threshold for its predecessor ([IFS Briefing Note 3](https://www.ifs.org.uk/sites/default/files/output_url_files/bn3.pdf)). Later work on time-limited credits found that paying at 16+ hours raised only part-time work, while paying at 30+ raised full-time work ([Brewer and Cribb](https://epflicht.ulb.uni-bonn.de/download/pdf/305749)). People respond when a rule is simple and visible. The EITC's gentle slopes are neither.

### 13.6 A cliff edge at £100,000

In England, eligible working parents get 30 funded hours of childcare from nine months, but lose it entirely if either parent's income goes over £100,000. A 2026 study compares English parents with Scottish ones, who also lose their personal allowance above £100,000 but face no childcare cliff. It attributes about 40% of the bunching just below £100,000 to the childcare rule ([Advani and co-authors 2026](https://taxpolicy.org.uk/wp-content/uploads/2026/09/AdvaniFlewPepin-HallSummers2026_Removing-the-childcare-cliff-edge-1.pdf)).

It is a neat example for two reasons. A work *complement* has been turned into a work *deterrent* by means-testing it. And the Scottish comparison isolates one policy from another, which is exactly what the 1993 EITC studies struggled to do. Bunching itself is covered in [[PP410_L08_Taxable-Income]].

### Questions

> [!question]- Q39. Compare entry incentives under the EITC and Universal Credit for a single parent. *(13.3)*
> The EITC pays nothing to non-workers and tops up the first pounds, so entry is strongly rewarded. Universal Credit pays most to non-workers and withdraws 55% of take-home pay above the allowance, so the gain is smaller but non-workers are protected.

> [!question]- Q40. The taper is cut to 45%. Which three groups do you discuss, and what happens to each? *(13.4)*
> **Out of work:** more entry. **Already claiming and working:** ambiguous. **Newly brought into the taper:** fewer hours.

---

# Part D: Exam

## 14. Exam questions

### 14.1 How this topic has been examined

**It has been in all four past papers from 2023 to 2026, always as a 10-mark Section A question** (about 18 minutes). It has never been a 25-mark question.

| Paper | Question | How central is this lecture? |
|---|---|---|
| 2023 A5 | Does a smaller ETI in Denmark mean a smaller labour supply elasticity? | Shared with [[PP410_L08_Taxable-Income]] |
| 2024 A3 | "Cutting the income tax rate will make people supply more labour." | Central |
| 2025 A5 | "Policies to raise participation should focus on cutting effective tax rates." | Central |
| 2026 A3 | Why does marginal deadweight loss rise with the tax rate and the elasticity? | Shared with [[PP410_L09_Tax-Design]] |
| 2026 A5 | EITC: extensive vs intensive margin, and when are responses negative? | Central |

Two patterns are worth noticing. The three central questions are all about **theory plus judgement**, not about reciting estimates. And the topic is the foundation for tax, which carries the most marks, so time spent here pays twice.

### 14.2 A template for 10-mark questions

About 18 minutes each. In roughly this order:
1. **Verdict in the first line** (true, false or uncertain, and the reason in one clause).
2. **Split the margins:** extensive, then intensive.
3. **Split the effects:** substitution, then income, for each group.
4. **Diagram,** labelled, with one sentence saying what it shows.
5. **One piece of evidence,** including how it was identified and its main weakness.
6. **A policy conclusion** that follows from the above.

### 14.3 Past questions with outlines

*These outlines are not an official mark scheme, so treat each as one good answer.*

> [!example]- 2026 A5: EITC, extensive vs intensive, when are responses negative?
> - **Set-up:** draw the budget line with and without the credit. Mark phase-in, plateau, phase-out, and a fixed cost of work.
> - **Extensive:** unambiguously positive for a single adult. Zero earnings pays nothing extra, any job pays more. With fixed costs, entrants jump to substantial hours.
> - **Intensive:** phase-in ambiguous, plateau negative (income effect), phase-out negative (both effects).
> - **Negative cases:** plateau, phase-out, just above the cut-off, and second earners.
> - **Couples:** the credit uses family income, so a second earner often faces only the phase-out. Married women's work fell modestly.
> - **Evidence:** EL find +2.4 pp participation and no fall in hours. K20 finds no robust participation effect outside 1993, a reform that coincided with welfare reform.
> - **Close:** the sign on participation is clear in theory, the size is contested in practice, and the effect on total hours is ambiguous.
> - *The question asks you to explain **theoretically**, so keep the evidence to two sentences.*

> [!example]- 2024 A3: "Cutting the income tax rate will cause individuals to supply more labour."
> - **Verdict:** uncertain.
> - **Non-workers:** more likely to enter, since they face only a substitution effect.
> - **Workers on the rate being cut:** ambiguous. Diagram: a steeper budget line, split into two effects.
> - **Workers in higher brackets:** if only a lower rate is cut, they get an income effect only, and may work less.
> - **Evidence:** main earners barely respond (about 0.1). Second earners respond more (0.5 to 1 in older studies), but that has been falling. Eissa's 0.8 for high-income wives isn't robust.
> - **Close:** even if labour supply rises, it needn't rise enough to pay for the tax cut. That depends on where the rate sits relative to the revenue-maximising rate ([[PP410_L09_Tax-Design]]).

> [!example]- 2026 A3: Why does marginal deadweight loss rise with the tax rate and the elasticity?
> - **Formula** (Lecture 9): $dDWL = \dfrac{\tau}{1-\tau}\cdot\varepsilon\cdot wh\cdot d\tau$.
> - **Why the tax rate matters:** each hour lost costs society the gap between what it produces ($w$) and what the worker needed for it ($(1-\tau)w$). That gap is $\tau w$. At a tax of zero the last hour is worth exactly what it costs the worker, so losing it wastes nothing. The higher the tax, the more valuable each lost hour.
> - **Why the elasticity matters:** it decides *how many* hours are lost.
> - **Diagram:** labour supply curve with the net wage falling. Total DWL is a triangle, so doubling a small tax roughly quadruples it.
> - **Link:** the marginal DWL equals the revenue lost through behaviour, which is why the elasticity limits how high the tax should go.
> - **Refinement:** use the *compensated* elasticity.

> [!example]- 2023 A5: Danish ETI is smaller than the UK's. Does that mean a smaller labour supply elasticity?
> - **Verdict:** no.
> - **Why:** taxable income responds through hours, but also through avoidance and evasion. A small ETI can come from there being few ways to avoid tax.
> - **Denmark:** almost all income (about 95%) is reported by third parties, and the tax base is broad with few deductions. Kleven reports Danish elasticities of 0.05–0.15 against 0.4–0.5 in the most-cited US work (K14 p. 84). He gives no UK figure there.
> - **It could go either way:** the Danish *labour supply* elasticity could be equal or larger.
> - **Close:** the ETI is partly a policy choice, not a fixed feature of people.

---

## 15. Traps

### 15.1 Common mistakes

1. **Mixing up the axes.** The lecture puts *hours worked* across, so better is up and to the *left*. **Gruber puts *leisure* across**, so better is up and to the *right*, and his budget line slopes down. Pick one, label it clearly, and don't switch halfway. The lecture's is the safer choice.
2. **Getting the income effect backwards.** A tax *rise* makes you poorer, so the income effect is *more* work. A tax *cut* makes you richer: *less* work.
3. **Saying the EITC raises labour supply** without naming a margin.
4. **Forgetting the income effect in the phase-in.** It is ambiguous, not positive.
5. **Using the marginal rate to explain entry.** Entry depends on the participation tax rate.
6. **Dividing by the change in $\tau$.** Elasticities use $1-\tau$.
7. **Treating "not significant" as "no effect".** This applies to criticism of EL and to K20.
8. **Treating parallel pre-trends as proof.** The 1993 reform had good pre-trends and was still confounded.
9. **Reading the Kleven 2014 graph as causal.**
10. **Mixing up the two Kleven papers.** 2014 is Scandinavia. 2020 is the EITC.

---

# Part E: Reference

## 16. The model on one page

| Symbol | Meaning |
|---|---|
| $c$, $h$ | Consumption; hours worked |
| $w$, $\tau$ | Hourly wage; marginal tax rate |
| $(1-\tau)w$ | Net wage: what one more hour adds to consumption |
| $y$ | Non-labour income (benefits, a spouse's income, returns on wealth) |
| $y_F$, $h_F$ | Fixed cost of working; minimum hours a job requires |
| $\varepsilon^u$, $\varepsilon^c$, $\eta$ | Uncompensated, compensated and income elasticities |

**Hours:** pay needed equals pay received (2.1).
$$-\frac{u'_h}{u'_c} = (1-\tau)w$$

**Entry with a fixed cost:** the best job must beat staying home (4.2). $h^*$ is the best number of hours if you work.
$$u\big((1-\tau)wh^* + y - y_F,\; h^*\big) \;>\; u(y, 0)$$

**Elasticities** (3.1):
$$\varepsilon^u = \varepsilon^c + \frac{(1-\tau)wh}{y}\,\eta$$

**Marginal deadweight loss** (3.3):
$$dDWL = \frac{\tau}{1-\tau}\cdot\varepsilon\cdot wh\cdot d\tau$$

| Decision | Margin | Rate that matters |
|---|---|---|
| One more hour? | Intensive | **Marginal** tax rate |
| Work at all? | Extensive | **Participation** tax rate: an average over the whole job, including lost benefits |

**Four habits to drop:**

| Tempting | PP410 says |
|---|---|
| Lower taxes make people work more | Substitution says yes, income says no. Theory alone can't sign it for people already working |
| The marginal tax rate drives everything | It drives *hours*. Entry depends on the *average* rate across the whole job |
| The EITC encourages work | It encourages *entry*. For most recipients already working, it discourages hours |
| Parallel pre-trends settle it | They don't rule out another shock hitting one group at the same time |

---

## 17. Definitions

Cover the right-hand column and define each term aloud.

| Term | Definition |
|---|---|
| Intensive margin | How many hours people work, given that they work |
| Extensive margin | Whether people work at all |
| Substitution effect | The change in hours when the net wage changes but you are compensated to stay on the same indifference curve |
| Income effect | The change in hours caused only by being richer or poorer |
| Uncompensated elasticity $\varepsilon^u$ | % change in hours for a 1% rise in the net wage. The total effect, and what we usually observe |
| Compensated elasticity $\varepsilon^c$ | The same, with the income effect removed. The part that creates deadweight loss |
| Normal good (leisure) | You want more of it when you get richer |
| Corner solution | Choosing zero hours because even the first hour isn't worth it |
| Non-convex budget set | A budget set with a hole or an inward kink, so small changes can cause jumps |
| Participation tax rate | The share of a job's value lost to taxes *and* lost benefits when you move into work |
| Means-tested | Paid only below an income or asset limit |
| Categorical | Paid only to a certain group, such as single parents |
| In-work benefit | A transfer you get only if you work |
| Phase-in, plateau, phase-out | Credit rises with earnings; stays at its maximum; is withdrawn as earnings rise |
| Difference-in-differences (DiD) | Change in the treated group minus change in the control group |
| Parallel trends | Without the reform, both groups would have changed by the same amount |
| Triple difference | The main DiD minus a placebo DiD for groups the policy didn't touch |

---

## 18. Diagrams to draw from memory

| Diagram | Must show |
|---|---|
| Tax rise | Axes ($h$ across, $c$ up), intercept $y$, both slopes labelled $(1-\tau)w$, three points, arrows for both effects |
| Fixed cost of work | The point at $y$, the gap $y_F$, a budget line starting lower, one person jumping from zero |
| Means-tested benefit | Flat section, then a rising line |
| EITC | Three regions with vertical dividers, an entry arrow from zero, arrows left on the plateau and phase-out, one arrow from beyond the cut-off |
| Childcare wedge | A small table is clearer than a graph: pay, tax, childcare cost, decision |
| DiD | Two lines, the reform date, the dotted counterfactual, the effect marked as the gap |
| Marginal DWL | Labour supply curve, $w$, $(1-\tau)w$, the triangle, and the strip added by a small tax rise |

---

## 19. Self-test

These apply the ideas to new situations. Do them closed book, then open each answer.

**1.** A single parent working 35 hours a week earns just above the EITC cut-off, and the credit is made more generous. Which margins could respond, and in which direction?

> [!success]- Answer 1
> **Intensive, negative.** She already works, so entry is irrelevant. If the cut-off moves up past her earnings she joins the phase-out: richer (income effect) and facing a higher marginal rate (substitution effect), so both cut hours. If the cut-off stays below her, she may still drop hours to qualify.

**2.** A country has a marginal tax rate of 20% on low earnings but withdraws a housing benefit completely on the day someone starts work. Which margin has the bigger problem, and why might a cut in the 20% rate do little?

> [!success]- Answer 2
> **Extensive.** Losing the whole benefit at the moment of entry makes the participation tax rate very high, whatever the marginal rate is. Cutting the 20% rate changes the return to each hour but leaves the lost benefit in place, so people near the edge may still not find work worthwhile.

**3.** A reform raises participation among treated women from 50% to 56%, and among controls from 80% to 84%. Give the DiD in percentage points and the effect assuming equal *percentage* growth. Which assumption makes the reform look better?

> [!success]- Answer 3
> Percentage points: $6 - 4 = 2$. Percentage growth: $12\% - 5\% = 7\%$, which is 3.5 points on a base of 50. The equal-*percentage*-growth assumption makes the reform look better, because it expects a low starter to gain fewer points.

**4.** Name one shock that would bias a DiD even with perfect parallel pre-trends, using an example from this topic.

> [!success]- Answer 4
> Welfare reform in the mid-1990s. It hit single mothers and not childless women, at about the same time as the 1993 EITC expansion, so DiD credits its effect to the EITC.

**5.** Why might subsidised childcare raise employment more cheaply than a tax cut of the same cost?

> [!success]- Answer 5
> It is aimed at the people near the edge: parents whose fixed cost of working is high. It raises the payoff to entry, and most of the money goes to people who need childcare in order to work. A general tax cut mostly goes to people already working, and for them the income effect pushes the other way. *(Two caveats: a universal subsidy also pays for childcare people would have bought anyway, and measured responses to childcare costs are modest, about −0.1 to −0.35.)*
