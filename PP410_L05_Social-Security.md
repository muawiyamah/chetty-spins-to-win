# PP410 Lecture 5: Social Security and Pensions

> **Sources:** Lecture 5 slides ("s."), the 9 November lecture ("L"), Chetty et al. 2014 ("C") and Kolsrud et al. 2024 ("K"), both cited by journal page, Gruber chapter 13 ("G", textbook page; its US figures are from 2014–15), Problem Set 5 solution ("PS5"), class notes 4 and 5 ("CN"), Lecture 4 for life expectancy, exam papers 2023–2026.
> **How to use it:** sections 4 to 12 open with plain notes and end with questions. Read the notes straight through first. Then close them and do the questions. Every question is folded, so answer aloud before opening it.
> **Labels:** [interpretation] = my derivation or inference, not in the sources. [outside] = not in the PP410 materials. [practice] = written for this note, not a past-paper question.
> **Short on time?** Do Q1, Q4, Q8, Q13, Q16, Q26, Q27, Q30, Q32, Q34, Q36, Q40, Q45, Q49, Q51, Q57 and Q60, then section 13.2.

**The topic in one sentence:** a pension smooths consumption between work and retirement and insures against stopping work early or living long, so good design weighs that smoothing against what people do in response: saving less privately, or retiring earlier.

---

## 0. What this topic is worth

**Pensions have been in all four papers from 2023 to 2026**, including a full 25-mark question in January 2025.

| Theme | Where it has appeared |
|---|---|
| Why pensions are under fiscal pressure | 2023 A3 (shared with Lecture 4), 2025 B2a |
| Raising the retirement age: does it work, is it good? | **2024 A5, 2026 A4**, 2025 B2b |
| Baily–Chetty outside unemployment | 2026 A1 (shared with Lecture 3) |
| The Kolsrud et al. consumption evidence | **2025 B2c** |
| Unequal life expectancy | 2025 B2d (and 2023 A1, on redistribution generally) |

The format has been the same each year: five of six short questions (10 marks each), two of three long ones (25 each), 3 hours plus 15 minutes' reading, **no calculator**. That is 1.8 minutes a mark: 18 minutes for a short question, 45 for a long one.

**None of those four papers has asked about active and passive savers**, although Problem Sets 4 and 5 both did. That describes four papers; it isn't a forecast. 13.3 has a practice long question on it.

---

## 1. Lectures 2–4 and PP440 → Lecture 5 bridge

**You already have:** intertemporal choice from micro; internalities (Lecture 2); Baily–Chetty and the envelope argument (Lecture 3); adverse selection and unequal life expectancy (Lecture 4).

**Lecture 5 has no new basic model** (L). It adds two applications and one accounting identity:
1. **Active vs passive savers:** which tool raises saving depends on how people decide.
2. **Early vs late retirees:** Baily–Chetty, now comparing two groups of *retired* people.
3. **Who pays for whom:** funding, demographics and the dependency ratio.

**Three habits to drop:**

| Habit | What Lecture 5 says |
|---|---|
| More money in pension accounts means more saving | It may only have moved from another account. Look at **total** saving |
| Later retirement is good, so reward it | The reward is paid for by early retirees, who are poorer and sicker (s.10, 14, 16) |
| Consumption falls at retirement, so people under-save | *Spending* falls. Consumption may not |

---

## 2. The model on one page

### 2.1 Notation

| Symbol | Meaning |
|---|---|
| $P^I,\;P^E,\;P^G$ | Pension contributions chosen by the individual, made by the employer, required by government |
| $P=P^I+P^E+P^G$ | Total pension saving |
| $S$ | Saving in ordinary taxable accounts (bank, shares) |
| $\psi$ | Subsidy to the return on pension saving |
| $\gamma$ | Relative risk aversion: how fast marginal utility rises as consumption falls |
| $\tilde r$ | The retirement age at which the pension profile is steepened |
| $SMU$ | Social marginal utility: what society gains from giving a group one more krona |
| $FE$ | Fiscal externality: the budget effect of people changing behaviour |
| $\varepsilon$ | Elasticity: how strongly retirement responds, in % per 1% change in the reward |
| $w,\;\tau$ | Pay for one more year of work; tax paid on it |
| $\Delta NPV$ | Change in the lifetime value of your pension if you work one more year |
| $\bar c$ | Average consumption of a group of retirees |
| $t,\;\rho,\;D$ | Contribution rate; average pension ÷ average wage; retirees per worker |

### 2.2 Saving: active vs passive

$$c_1=W-S-P,\qquad c_2=(1+r)S+(1+r+\psi)P$$

| | Automatic contribution ($P^E$ or $P^G$ up) | Subsidy ($\psi$ up) |
|---|---|---|
| **Active saver** | Cuts $P^I$ one for one. **Total saving unchanged** | Moves money into the pension. Total saving: uncertain |
| **Passive saver** | $P^I$ fixed, so pension saving rises. **Total saving: uncertain in theory, up in the data** | No response at all |

Source: C Table I, p. 1149. **Pass-through** is the rise in saving per krone of automatic contribution. **Crowd-out** is one minus pass-through.

### 2.3 Retirement: Baily–Chetty for pensions

**Version 1, the level of pensions** (class version, CN). Compare *working* with *retired*:
$$\gamma\,\frac{\Delta c}{c}\approx\varepsilon$$

**Version 2, the slope of pensions** (K eq. 10). Compare *early* with *late* retirees. Steepening at age $\tilde r$ raises welfare if

$$\underbrace{\frac{\tau-\Delta NPV}{w}\times\varepsilon}_{\text{fiscal gain: people work longer}}\;>\;\underbrace{\gamma\left[\frac{\bar c_{\text{late}}}{\bar c_{NRA}}-\frac{\bar c_{\text{early}}}{\bar c_{NRA}}\right]}_{\text{smoothing cost: early retirees are poorer}}$$

- $\tau$ is income tax on the extra year. $\Delta NPV$ is the extra pension that year earns.
- "Early" means everyone who retires at or before $\tilde r$, "late" everyone after. $NRA$ is the normal retirement age group.
- Sweden: fiscal gain about **0.15**; smoothing cost **0.27 to 0.80** (K 117, 126).

### 2.4 Pay-as-you-go budget [interpretation]

A standard identity: money in equals money out. Gruber makes the same point with a numerical table (G 374–75), not a formula.

$$\underbrace{t}_{\text{contribution rate}}=\underbrace{\rho}_{\text{average pension / average wage}}\times\underbrace{D}_{\text{retirees / workers}}$$

### 2.5 Four pictures to know

![[PP410_L05_Pension-diagrams.png]]

| Panel | What to say while drawing it | Source |
|---|---|---|
| A | The jump in employer saving is mechanical. What *total* saving does is the result | Schematic of s.7 |
| B | Same average generosity, steeper slope: early lose, late gain | Schematic of s.13 |
| C | Overall gradient up, but flat between 61 and 65 | Read by eye from s.14 |
| D | Cost above gain at every age, by least between 61 and 64 | Read by eye from K Figure 10 |

### 2.6 What the pension formula assumes

1. **A small reform.** Then behaviour drops out of people's own welfare (envelope theorem).
2. **Same marginal utility at the same consumption** across retirement-age groups.
3. **Budget-neutral and within one cohort**, so the overall size of pensions is a separate question.
4. **People optimise.** If they don't, an internality term is added (K 96).

---

## 3. Definitions

Cover the right-hand column and define each term aloud.

| Term | Definition |
|---|---|
| Social security | A programme that taxes workers to give income support to the elderly (s.3) |
| Three pillars | Government pensions; employer accounts; individual retirement accounts |
| Annuity | A regular payment for as long as you live |
| Longevity risk | Living longer than your savings last |
| Work longevity risk | Having to stop work earlier than planned, e.g. through illness |
| Active saver | Re-optimises, so offsets automatic contributions and responds to subsidies |
| Passive saver | Leaves own contributions unchanged whatever the policy does |
| Default | What happens if you do nothing. You can still opt out |
| Mandate | Compulsory contribution, no opt-out |
| Pass-through / crowd-out | Extra total saving per krone contributed / the share offset elsewhere |
| Retirement-consumption puzzle | Spending drops at retirement although retirement is predictable |
| Pension profile | Lifetime pension value as a function of the age you retire |
| Early entitlement age | The earliest age you can *claim* a pension (61 in Sweden) |
| Normal retirement age | The age for a full pension (65 in Sweden) |
| Premature / early / normal / late | Retiring at 56–60 / 61–63 / 64–65 / 66–69 (K 104) |
| Defined benefit (DB) | The formula fixes what you *get* |
| Defined contribution (DC) | The rules fix what you *pay in*. What you get depends on that and on returns |
| Notional DC (NDC) | Looks like DC to the worker, but the account is only on paper: today's contributions pay today's pensions |
| Fully funded | Contributions are saved and pay the contributor's own later pension |
| Pay-as-you-go (PAYG) | Today's workers pay today's retirees |
| Legacy debt | The cost left by the first PAYG generation, which received pensions without paying in |
| Old-age dependency ratio | Elderly people per 100 of working age |
| Replacement rate | Pension ÷ earnings before retirement |
| Actuarial adjustment | A smaller yearly pension if you claim early, a bigger one if you wait, so the expected total is about the same |
| Implicit tax on work | The pension wealth you *lose* by working one more year, as a share of that year's pay (G 383) |
| Social Security wealth | Value today of the benefits you expect, minus the contributions you expect to pay (G 376) |
| Retirement hazard rate | Of the people still working at a given age, the share who retire at that age |
| Trust fund | A reserve built from past surpluses. It makes a PAYG system *partly* funded |
| Privatisation | Replacing PAYG with funded accounts that individuals control |

---

## 4. Why governments run pensions

### 4.1 What the state actually does

Social security taxes workers and gives income support to the elderly (s.3). In many countries it is the largest social insurance programme. Krugman's line on the slides is that the modern government is roughly a big pension fund that also happens to have an army.

Retirement income comes from **three pillars**, and the state acts differently in each:

1. **Government pensions.** The state pays you directly once you retire.
2. **Employer accounts.** Your employer puts part of your pay into a pension. The state encourages this with tax breaks.
3. **Individual accounts.** You save for yourself, again with tax breaks, usually up to a cap.

So the state has two kinds of tool: **transfers** in the first pillar and **subsidies** in the other two. Sections 5 and 6 are about pillars 2 and 3. Sections 7 to 10 are mostly about pillar 1.

### 4.2 Three jobs, not one

Think of someone aged 30. Three different things could leave them short of money later.

1. **They will stop earning.** Everyone expects this.
2. **They may have to stop early.** Illness or a lost job can end a career at 57.
3. **They may live very long.** Savings for 20 years don't last for 30.

A pension helps with all three, but the case for the state is different each time. Mixing them up is the easiest way to lose marks on "why does the government provide pensions?", so take them one by one.

### 4.3 Job 1: moving money from work to retirement

This is the job people think of first, and it has the *weakest* automatic case for the state.

With unemployment there is a real risk: you can't know if you will lose your job, and you can't insure yourself alone. Retirement is different. You know it is coming. You could simply save. No insurer is needed, so no insurance market has failed. The lecturer calls this **intertemporal smoothing**, to separate it from insurance.

The state's argument here has to be **paternalistic**: left alone, people wouldn't save enough. In the language of Lecture 2, this is an **internality**. The person who saves too little at 30 imposes a cost on themselves at 75. It may come from impatience, from putting off a dull decision, or from not knowing how much is enough.

Gruber is blunt about this. Annuity failure is the classic *economic* rationale, but the real reason most policymakers support the programme is paternalism (G 380). It is a legitimate argument, but it needs evidence. That is what 4.7 is about.

### 4.4 Job 2: insurance against stopping early

Take two people aged 55 with identical careers. One stays healthy and works to 67. The other gets ill and stops now. Neither could have known at 30 which one they would be. This is **work longevity risk**, and it is a true insurance problem.

A personal savings account doesn't solve it. If illness stops you at 55, the account holds what you paid in up to 55, and it now has to last longer. You need a system that pays *more* than you put in when you are unlucky, funded by those who were lucky.

This job drives sections 7 and 8. Any reform that ties pensions tightly to years worked weakens exactly this insurance.

### 4.5 Job 3: insurance against living long

**Example [practice].** 100 people reach 65, each with £100,000. Half will live 10 more years and half will live 30. Nobody knows which group they are in. Ignore interest.

- **Alone,** a careful person must plan for 30 years, so they spend £3,333 a year. Half of them die with most of the money unspent.
- **Together,** they put the money in a pot that pays £5,000 a year to everyone still alive. It works out exactly: 50 people for 10 years plus 50 people for 30 years is 2,000 person-years, and the pot is £10 million.

Pooling raises everyone's yearly income by **half**, with no extra money. That is what an **annuity** does: it pays as long as you live. People who die early fund those who live long, and before the fact everyone gains.

**So why don't private markets do it?** Suppose people *do* have some idea how long they will live. Those expecting 10 years won't buy at £5,000. Once they leave, only the long-lived remain, and the pot can pay just £3,333. The gain from pooling has gone. This is **adverse selection**, exactly as in Lecture 4. A compulsory state pension keeps everyone in the pool.

**How strong is this in practice? The sources disagree.**
- **Gruber** treats it as the classic economic case for social security. He cites evidence that people who go on to live long are much more likely to buy annuities, and choose the type that pays most to the long-lived (G 380 n. 21).
- **The lecturer** says tests find private annuities are *not that* adversely selected.

These can both be true: selection can exist and still be too small to explain why hardly anyone buys. What both accept is a second problem, that people misread the product. They see an annuity as a gamble ("what if I die next year?") when it removes one. In an exam, say that selection is the textbook argument and that its size is disputed.

### 4.6 A fourth reason: redistribution over a lifetime

Many state pensions began in the first half of the 20th century because so many old people were poor (L). Poverty relief is still a main purpose.

Pensions can also redistribute in a way income tax can't. Income tax sees one year at a time. A student and a lifelong low earner may look the same this year. A pension formula sees the whole earnings record, so it can direct help to people who were poor over their **lifetime**.

| Job | Why not leave it to people and markets? | Type of argument |
|---|---|---|
| Smoothing | People may save too little | Internality, so paternalism |
| Work longevity | Own savings give no cover against stopping early | Missing insurance |
| Longevity | Adverse selection in annuities; people misunderstand them | Market failure, plus mistakes |
| Redistribution | Income tax sees only one year | Equity |

### 4.7 Two tests for making people save

Compulsory or subsidised saving has a cost. Some people have good reasons to save little: they are paying off debt, raising children or expecting an inheritance. A rule for everyone overrides them. So the policy must pass **both** tests on s.5:

1. **People would otherwise save too little.** If not, you are fixing nothing.
2. **It raises *total* saving.** If people just save less elsewhere, nothing has changed except the name on the account.

The two are independent. Someone may badly under-save *and* fully offset the policy: test 1 passes, test 2 fails. Someone else may respond fully but have been saving enough already: test 2 passes, test 1 fails.

Test 2 can be measured, and sections 5 and 6 do it. Test 1 is harder. There are three kinds of evidence:

- **Spending falls at retirement.** This is the famous one, and 7.1 explains why it is weaker than it looks.
- **Are people prepared?** One US study asked whether people in their late 60s could keep up their standard of living. Most could, but a large minority couldn't: 80% of married couples were prepared, against only 55% of single people (Hurd & Rohwedder 2011, G 380).
- **What happened when pensions grew?** In 1960, 35% of elderly Americans were poor. By 2013 it was 9.5%, lower than for everyone else. Engelhardt and Gruber compare birth cohorts that gained more and less from pension increases, and conclude that the growth of Social Security explains the *whole* fall (G 381–82). If people had been saving enough by themselves, bigger pensions would have replaced their savings and poverty would barely have moved.

**What to conclude.** Under-saving looks real, but it is *concentrated*. That supports helping the people at risk more than it supports forcing everyone to save more.

### 4.8 Questions

> [!question]- Q1. Name the three consumption-smoothing roles of social security. Which one is not insurance?
> 1. Moving income from working years to retirement.
> 2. Insurance against a short *working* life.
> 3. Insurance against a long *life*.
>
> The first isn't insurance: retirement is predictable, so people could in principle do it themselves.

> [!question]- Q2. Give one reason for government involvement in each role.
> - **Smoothing:** people under-save (internality, paternalism).
> - **Work longevity:** an individual savings account gives no cover against having to stop early.
> - **Longevity:** adverse selection in annuities, plus misunderstanding of what an annuity does.
> - **Extra:** redistribution on *lifetime* income, and relief of old-age poverty.

> [!question]- Q3. Why does an annuity insure you against living long? Who gains from it after the fact?
> It pays only while you are alive, so people who die early fund those who live long. Before the fact, nobody knows which they will be, so everyone gains from the cover.
>
> **The complication (section 9):** if life expectancy is *predictable* from income, part of that transfer isn't insurance. It is redistribution from poor to rich.

> [!question]- Q4. State the two conditions that justify mandated saving. Can a mandate pass one and fail the other?
> 1. People would save too little otherwise. 2. It raises total saving.
>
> Yes. If people under-save but fully offset the mandate, it does nothing. If the mandate raises saving but people were already saving enough, it does harm.

> [!question]- Q5. Why might a pension redistribute in a way income tax can't?
> Income tax looks at one year. Someone with one bad year and someone poor all their life can look the same. A pension formula uses the whole earnings record, so it can target **lifetime** income (L).

> [!question]- Q6. Is there good evidence that people save too little? What does it imply for policy?
> - **Weak:** spending falls at retirement (could be cheaper living, not hardship).
> - **Better:** most people in their late 60s can maintain their living standards, but a large minority, especially single people, can't.
> - **Strong:** elderly poverty in the US fell as pensions grew. Had people been saving enough, bigger pensions would have replaced savings.
>
> **Implication:** the problem is concentrated, so target the people at risk.

---

## 5. Active and passive savers

### 5.1 The worry: crowd-out

The government makes you save 10% of your pay. You used to save 10% yourself. You stop. Your total saving is the same as before, and the policy has achieved nothing. This is **crowd-out**: public or compulsory saving replaces private saving.

Early research struggled to measure it, because it could usually see only one account. If money in retirement accounts goes up after a policy change, that could be new saving, or it could be money moved from a bank account the researcher can't see. The answer depends on *how people decide*, so that is where Chetty et al. start.

**What about the state pension itself?** The same worry applies: if the state promises you a pension, why save? This is hard to test in the US, because everyone is in the same system. Two people with different pensions also differ in pay, age or marriage, and those things affect saving too.

Italy gave a better test. In 1992 it cut future pensions sharply for *young public-sector* workers and much less for older and private-sector workers. Comparing how the two groups' saving changed is a **difference-in-differences**. About **30–40%** of the lost pension was made up by extra private saving, and a UK study found similar (G 382).

So crowd-out is real but partial. It is also larger than the roughly 20% that Chetty et al. find for workplace contributions. One possible reason is that a big, well-publicised pension cut wakes people up, while a change in an employer's contribution rate goes unnoticed [interpretation].

### 5.2 One job switch

This is the lecturer's example. You work at the University of Copenhagen, where 5% of pay goes into your pension by default. You move to Aarhus, where the default is 7%. You can change your own saving at any time. What happens to your *total* saving?

- **If you are active,** you had already decided to save, say, 9% in total. The new job puts in 2 points more, so you cut your own saving by 2 points. Total: still 9%.
- **If you are passive,** you do nothing. Your own saving stays where it was. Total: 11%.

The *same* default gives opposite results, depending on who it reaches. That is panel A in 2.5.

### 5.3 The active saver: why undo it exactly?

The active saver is the person in a PP440 textbook. They choose how much to consume now and later, given their lifetime resources. The default changes neither. It only changes *which pocket* some of the saving comes from.

Since employer contributions and their own contributions end up in the same kind of account with the same tax treatment, one is a perfect substitute for the other. So they cut their own by exactly the amount the employer added. Nothing about their plan has changed, so nothing about their consumption should.

### 5.4 The passive saver: what gives?

A passive saver fixed a contribution at some point and left it. Chetty et al. don't commit to one reason. It could be the hassle of changing it, procrastination or not knowing (C 1148).

It is tempting to say: "they do nothing, so total saving rises." That skips a step. Suppose their pension contribution goes up by 100. Take-home pay falls by 100. They must adjust *something*, even if they never think about pensions:

- **They spend 100 less**, and the bank balance stays the same. Total saving is **up 100**.
- **They spend the same**, and the bank balance ends 100 lower. Total saving is **unchanged**.

So theory alone says *uncertain*. It depends on whether people run their lives by a spending habit or by a bank-balance habit. In the data most passive savers cut spending: about **82%** keep their bank saving fixed (C 1174). A natural reading is that people live on what arrives in their account [interpretation].

### 5.5 How a subsidy works, and why it does so little

A subsidy raises the return on pension saving. For an active saver this does three things (C 1151):

1. **Moves money between accounts.** The pension now beats the bank, so they shift. Total saving doesn't change.
2. **Makes future consumption cheaper.** They save more. This is the substitution effect.
3. **Makes them richer.** They can reach the same retirement income with less saving, so they spend more now. This is the income effect.

Effects 2 and 3 pull in opposite directions, which is why the total effect is uncertain. Effect 1 is the one that shows up in the statistics. For a *passive* saver, none of this happens. They don't react.

**Example [practice].** 100 people each save £100 a year in a pension. The government starts paying £10 for every £100. The 85 passive savers carry on as before. The 15 active savers each move another £100 across from their bank.

| | Before | After |
|---|---|---|
| Money going into pensions | £10,000 | £11,500 |
| Change in bank saving | | £1,500 less |
| **New saving in total** | | **£0** |
| Cost to the government | £0 | £1,150 |

The minister can truthfully say pension saving rose 15%. Yet nobody saves a penny more, and £1,000 of the £1,150 was paid on saving that was already happening, including the active savers' original £100 each. That part is called an **inframarginal transfer**: a payment for something people were already doing. Of it, £850 goes to passive savers, who did nothing different.

Denmark looks much like this. One krone of subsidy raised total saving by **less than 1 øre** (0.01 krone).

### 5.6 Match the tool to the person

| | Works on active savers? | Works on passive savers? |
|---|---|---|
| **Quantity tool:** default, mandate | No, they undo it | **Yes** |
| **Price tool:** tax relief, subsidy | They respond, but mostly by *moving* money | No |

A price tool needs people to act. A quantity tool works *because* they don't. In Denmark roughly **85% are passive and 15% active** (s.6), so for most people the quantity tool is the only one that reaches them.

There is a second reason to care who responds. Active savers tend to be wealthier and are already planning for retirement. So subsidies go mainly to people who need least help, and defaults reach those who are least prepared.

### 5.7 Default or mandate?

Both raise contributions without anyone acting, but they treat people differently.

- A **default** can be switched off. Someone with a good reason to save less can say so. Active savers lose nothing and passive savers are helped. PS5 calls this **libertarian paternalism**: push people towards a better choice, but leave the choice open.
- A **mandate** can't. An active saver can still undo it by saving less elsewhere, but only if they *have* saving elsewhere. A 25-year-old with rent to pay and an empty account is simply forced to spend less [interpretation].

A mandate is the stronger tool, and also the one that can do harm.

### 5.8 From more saving to more welfare

Suppose the default works and total saving rises. Is that good? Chetty et al. say clearly that they haven't answered this (C 1216). Their paper is **positive**: it shows what happens. "Good" is a **normative** claim, and it needs one more step: passive savers were saving **too little**.

Two facts make that plausible. Passive savers have less wealth relative to their income. And someone who never looks at their pension probably hasn't checked that it is enough. Neither fact proves it. The lecturer calls it a concern that the paper hints at.

You can say something useful even without proof. A small push costs a rational saver almost nothing, because they were at their best choice and small steps from the top cost little (the envelope idea again). The same small push gives a real gain to someone far from *their* best choice. So a *modest* default can be a good bet even if you aren't sure how many people under-save.

### 5.9 Questions

> [!question]- Q7. Define an active and a passive saver. What does each do when the employer contribution rises by 2% of pay?
> - **Active:** maximises utility given the policy. Cuts own saving by 2%. Total unchanged.
> - **Passive:** own contributions are fixed. Pension saving rises by 2%. Total rises *if* they cut spending and leave the bank balance alone.

> [!question]- Q8. Fill in the four cells: automatic contribution and subsidy, for active and passive savers. Which are "uncertain", and why?
>
> | | Automatic: total saving | Subsidy: total saving |
> |---|---|---|
> | Active | No change | **Uncertain** |
> | Passive | **Uncertain** | No change |
>
> - **Active + subsidy:** a higher return makes saving more attractive (up), but makes them richer, so they spend more now (down). Much of the response is also just moving accounts.
> - **Passive + automatic:** depends on whether spending or the bank balance absorbs the lower take-home pay.

> [!question]- Q9. Defaults raise pension balances. Why is that not enough to show they raise saving?
> The money could come out of the person's bank account. You need data on **all** assets. Earlier work on defaults saw only the retirement account (C 1145–46).

> [!question]- Q10. When would you prefer a price tool to a quantity tool for saving?
> When the people you want to reach are active, and the response would be *new* saving. The Danish evidence goes against both. A price tool also respects differences in what people want, which matters if under-saving isn't widespread.

> [!question]- Q11. Give the three reasons subsidies were ineffective in Denmark.
> 1. Only about 19% of contributors responded. 2. Those who did mainly shifted money between accounts. 3. Responders were already better prepared.

> [!question]- Q12. Compare the gain from nudging a passive under-saver with the loss from disturbing an active, rational saver. (links to 2024 A2)
> For a *small* change:
> - The under-saver is away from their best choice, so moving them closer gives a **first-order** gain.
> - The rational saver is at their best choice, so a small push costs only a **second-order** amount (envelope theorem). With a default, they can also opt out.
>
> So a small default change can be worth it even if only some people are biased. A *large* mandate loses this protection.

> [!question]- Q13. "Mandates raise total saving, so they raise welfare." What is missing? (PS5 Q1.5)
> The claim that people were **under-saving**. The paper is positive (what happens), not normative (is it good). You would also want to check:
> - who is constrained: people with nothing to cut can't offset a mandate;
> - what they give up: lower spending now may hurt if they are poor or in debt;
> - default or mandate: only the first allows opt-out.
>
> **Note:** the question says *mandating*. The PS5 solution argues mostly about *defaults*. Say which you mean.

> [!question]- Q14. Why is it hard to measure how far the US state pension crowds out saving, and how did Italy get round it?
> **US problem:** one national system. People with different pensions also differ in pay, age and marriage, which affect saving directly.
>
> **Italy 1992:** pensions were cut sharply for young public-sector workers and much less for others. Compare the *change* in saving of the two groups. About 30–40% of the loss was offset.
>
> **Assumption:** without the reform, both groups' saving would have moved in parallel. **Threat:** young public-sector workers were worried about their jobs or pay at the same time.

---

## 6. Case study 1: Denmark (Chetty et al. 2014, essential reading)

### 6.1 The paper on one card

| | |
|---|---|
| **Question** | Do retirement savings policies raise *total* wealth, or only move it between accounts? |
| **Data** | Danish tax records, 1995–2009: 41 million observations, all assets |
| **Why Denmark?** | A wealth tax meant people's assets were reported, so total saving is visible (L) |
| **Three sources of variation** | Job switches; a compulsory 1% scheme; a cut in one tax subsidy |
| **Main result** | About 85% passive. Automatic contributions raise total saving by roughly 80 per 100. Subsidies raise it by almost nothing |
| **Policy** | To raise saving, change what happens when people do nothing |

### 6.2 The ideal experiment, and three ways to get near it

In an ideal world you would pick people at random, move DKr 1,000 of their pay into a pension, and see what happens to everything else they save. Total pay would be the same, so any change would come from the policy.

Nobody ran that experiment. The authors use three real events that come close:

| | Employer pensions | Mandatory Savings Plan (MSP) | Subsidy cut |
|---|---|---|---|
| **What changed** | Moving to a firm with a different contribution rate | From 1998, 1% of pay saved compulsorily if earning over DKr 34,500 | From 1999, top-bracket relief on "capital pensions" cut from 59 to 45 øre per krone |
| **Method** | Event study | Regression discontinuity | Difference-in-differences |
| **Compares** | The same person before and after | Just above vs just below the cutoff | Above vs below the top-tax threshold, before and after |
| **Assumption** | Taste for saving doesn't jump at the switch | Everything else is smooth at the cutoff | Parallel trends without the reform |
| **Main check** | No pre-trend; mass layoffs | No bunching in the income distribution | Below-threshold group unchanged |
| **Result** | 95% pass-through to pensions, 78% to total saving | 85% to pensions; total saving 127% (s.e. 36) | Contributions fall 48%, all from 19% of people |

The first two test the *quantity* tool. The third tests the *price* tool.

### 6.3 Design 1: what happens when people change jobs

**Set the event.** Take people whose new employer pays in at least 3 points more of pay than the old one. On average the jump is 5.57 points. This jump is there because of how the sample was chosen, so it isn't a finding (C 1161). Think of it as the first stage.

**Look at everything else.** In the same year, people's own pension contributions fall by 0.11 points and their saving in ordinary accounts falls by 0.11. Against a 5.57-point rise, that is almost nothing. If most people were active, one of those lines should have dropped sharply.

**Allow for people who couldn't respond.** About 62% of these people weren't contributing anything of their own beforehand, so they had nothing to cut. They might *look* passive when they are only stuck. So the authors repeat the exercise for people who *were* contributing. Pass-through to pensions is still 90% (C 1164–65).

**Look at the distribution.** An average can hide a mix, for example half the people offsetting fully and half increasing. That isn't what happens. Among those already contributing, the largest single group (42%) changes nothing at all, and almost nobody makes the cut needed to offset. When people switch jobs with *no* change in employer pension, 52% change nothing. The pension change pushed only a few extra people into acting (C 1167).

**Check that it lasts.** Pass-through is still about 80% ten years later, and people reach 60 with more wealth (C 1176–77). Nobody catches up later.

**The two numbers to remember.** Per 100 of extra employer contribution, *pension* saving rises by about 95 and *total* saving by about 78. The gap of 17 is money taken from ordinary savings. The first number is what earlier studies could see. The second is what policy cares about.

### 6.4 Is a job switch a fair experiment?

People choose their jobs, so this is the natural attack. Suppose someone decides to get serious about saving, and *therefore* moves to a firm with a good pension. Then the wish to save raises saving, and the default gets the credit.

Notice what kind of problem this is. Someone who has *always* been a keen saver is no threat, because the comparison is the same person before and after. The threat is a taste for saving that **changes at the moment of the move**.

Four answers:
1. **No run-up.** If tastes were shifting, own saving should start rising before the move. It is flat.
2. **Mass layoffs.** People whose firm collapsed didn't leave for a better pension. Pass-through is about the same: 83% vs 78%. This sample is small, so the estimate is less precise (s.e. 19).
3. **It would be an odd way to save more.** Your own contributions get the same tax treatment as your employer's. Anyone wanting to save more could just raise them, without changing jobs (C 1168 n. 15).
4. **It isn't about higher pay.** New jobs often pay more. But out of an extra krone of *earnings*, people save only about 12 øre. Out of an extra krone of *employer contribution*, total saving rises by 78 øre (C 1174). A pay rise can't produce that.

### 6.5 Design 2: the compulsory 1%

In 1998 the government feared the economy was overheating and wanted people to spend less. It made everyone earning above DKr 34,500 put 1% of pay into a special retirement account. Someone earning just over the line had to save DKr 345. Someone just under it saved nothing extra.

People either side of the line are alike in every other way, so any jump in saving at the line is the effect of the scheme. This is a standard **regression discontinuity**. The first check is whether people bunch just below the line to avoid it, and they don't.

Compared with job switches, this has one advantage: the money comes out of the person's *own* pay, so it is closer to the ideal experiment. It has two weaknesses. DKr 345 is tiny next to the normal ups and downs of a bank account, so the estimate for total saving is imprecise (127%, s.e. 36). And people near the line earn very little, so the result is local to them. The authors use a separate difference-in-differences to show similar pass-through to pensions at higher incomes (C 1184).

The scheme only makes sense as a way to cut spending if policymakers already believed most people were passive. The authors make this point themselves (C 1178 n. 21).

### 6.6 Design 3: cutting the subsidy

In 1999 tax relief on one type of pension account was cut for top-bracket taxpayers only. People just below the top bracket saw no change, so they are the control group.

At first sight the price tool looks powerful. Contributions to that account fell by 48%. But two things change the picture.

**Who moved?** The whole fall came from **19%** of contributors, and most of them stopped paying in altogether. The other 81% carried on as if nothing had happened. A rational saver facing a new price should change *something*, so doing nothing at all is a sign of passivity.

**Where did the money go?** Follow each krone that left:
1. **57 øre** went into another type of pension account whose relief hadn't changed.
2. The other **43 øre** left pensions, and about **99%** of that reappeared in ordinary savings, counted before tax (C 1198, 1207).

So people *moved* their savings. Total saving fell by less than 1 øre for each krone the government saved on the subsidy. The upper confidence limit is 28 øre (C 1209), so the paper can rule out a large effect but not a small one.

**The lesson to carry into other topics:** a big response in one account isn't a big response in behaviour. You will meet this again with taxable income in Lecture 8.

### 6.7 Where the 85% comes from

Each design gives its own estimate of the active share: about 6% from job switches, 15% from the compulsory scheme and 19% from the subsidy cut. The paper sums this up as about 15% active and 85% passive.

They needn't agree exactly. The same person might pay attention to a tax change that was in the news and never notice what their employer pays in. "Active" and "passive" describe behaviour in a situation better than they describe fixed types of people.

**Who is active?** People with more wealth relative to income, and older people. They respond more to the subsidy *and* offset employer contributions more. Education points the same way for the subsidy, but has little link to offsetting employer contributions (C 1214).

### 6.8 What the paper doesn't show

It shows that defaults raise saving. It doesn't show that people are better off for it, or that passive savers end up struggling in retirement. The lecturer was asked about this in class: the data didn't run long enough to follow the same people into old age, and as far as he knew nobody had yet made that link.

### 6.9 Questions

> [!question]- Q15. Why must the authors observe total saving? (PS5 Q1.2)
> The employer's contribution rises by construction. The question is whether people offset it elsewhere. With only pension accounts you would see 95% pass-through to pensions and miss any fall in bank saving. With everything, total saving rises by 78 per 100, so crowd-out is about 22.

> [!question]- Q16. State the identifying assumption of the job-switch design, the main threat, and the two strongest pieces of support. (PS5 Q1.1)
> **Assumption:** switching employer is unrelated to *changes* in the taste for saving.
>
> **Threat:** people who decide to save more choose firms with generous pensions.
>
> **Support:** no pre-trend in individual saving; the same result after mass layoffs (0.83, s.e. 0.19, vs 0.78).

> [!question]- Q17. A person who always saves a lot moves to a firm with a generous pension. Does this break the design?
> No. The event study compares the same person before and after, so a *fixed* high taste for saving drops out. Only a taste that *changes at the time of the move* is a problem. Writing "savers choose better firms" without "changes" loses precision.

> [!question]- Q18. What does the distribution of responses add to the average? (PS5 Q1.3)
> It shows the average isn't a mix of large opposite moves. The spike is at zero, with almost nobody at full offset. That is what a population of mostly passive people looks like (s.8).

> [!question]- Q19. What does the small response of saving to *earnings* tell you? (PS5 Q1.4)
> People save only about 12% of extra earnings but 78% of an extra employer contribution. So the jump in saving isn't driven by higher pay at the new firm.
>
> **Precision:** the question calls it a "zero-response". The estimate is 11.8%: small, not zero. It rules out an *income* explanation. It doesn't by itself rule out *sorting*; the pre-trend and layoffs do that.

> [!question]- Q20. Describe the MSP design. Why is it closer to the ideal experiment, and why is it less precise?
> **Design:** people earning just over DKr 34,500 had to put in 1% (DKr 345). Those just under didn't. Compare saving either side.
>
> **Closer to ideal:** the money comes out of the person's own pay, so total compensation is fixed.
>
> **Less precise:** DKr 345 is small and taxable saving is noisy: 127% with a standard error of 36.
>
> **PP419 link:** density test at the cutoff, balance of covariates, and a *local* estimate, here for people on very low incomes. The authors use a separate difference-in-differences to reach higher incomes.

> [!question]- Q21. Set up the difference-in-differences for the subsidy cut. What would break it?
> - **Treated:** income DKr 25,000–75,000 above the top-tax cutoff. **Control:** the same distance below.
> - **Before/after:** 1996–98 vs 1999–2001. **Estimate:** $-2{,}449$ on a base of 5,113, about $-48\%$.
> - **Would break it:** anything else that changed in 1999 for top-bracket savers only.

> [!question]- Q22. How do the authors get from an average fall of 48% to "19% are active"?
> A rational saver facing a new price should change their contribution by *something*. Most people changed nothing, and the fall came mainly from people who stopped contributing altogether. Scaling up the clearest type of response gives 19.3% (C 1196).
>
> **So the active share depends on the test:** 6% (job switches), 15% (MSP), 19% (subsidy). "About 15%" is the paper's summary.

> [!question]- Q23. Who are the active savers? How strong is that evidence?
> - **Strong:** more wealth relative to income, older. They respond more to the subsidy *and* offset employer contributions more.
> - **Mixed:** education and economics training raise the response to the *subsidy*, but have little link to offsetting *employer* contributions (C 1214).
> - The lecture adds low *income* as a marker of passivity. The heterogeneity table doesn't test income directly.

> [!question]- Q24. Give four limits of the paper.
> 1. **No welfare analysis.** It shows more saving, not better lives.
> 2. **No link to consumption in retirement.** The panel is too short to see whether passive savers struggle later (L).
> 3. **Two types is a simplification.** The same person may be active about tax and passive about employer pensions.
> 4. **External validity.** Denmark has a basic state pension, collective agreements and good reporting. The authors think the lesson carries to the US but say direct evidence is needed.

---

## 7. Retirement consumption and the pension trade-off

### 7.1 The puzzle

If retirement is predictable, a forward-looking person should save for it and keep consumption smooth. In the 1980s, better data showed something else: household spending falls sharply when people retire. The lecturer puts it at 5 to 10%. Many concluded that people don't prepare (s.5). This became known as the **retirement-consumption puzzle**.

Then came the counter-argument: **spending isn't consumption.** Retired people have time. They can cook instead of eating out, shop around for lower prices, and stop paying for commuting and work clothes. The same standard of living costs less.

So a fall in *spending* could mean hardship, or it could mean cheaper lunches. That makes it weak evidence for test 1 in 4.7. The idea that people under-save may still be true, but this fact alone doesn't show it.

### 7.2 Carrying Baily–Chetty over from Lecture 3

The unemployment argument had three parts. Each has a pension version:

| | Unemployment | Pensions |
|---|---|---|
| **Bad state** | Losing your job | Stopping work, especially early |
| **Value of insurance** | Consumption falls when unemployed | Consumption falls when retired |
| **Response that costs the budget** | Searching less | Retiring earlier |

In its simplest form (CN):
$$\gamma\,\frac{\Delta c}{c}\approx\varepsilon$$

The left side is how much retired people value an extra pound. The right side is how much the budget loses because higher pensions lead people to retire sooner: they pay in for fewer years and draw for more.

### 7.3 Two different questions, two different comparisons

This is the most common confusion in the topic, so it is worth slowing down.

**Question A: how *generous* should pensions be overall?** Compare people who are *working* with people who are *retired*. The left side is the fall in consumption at retirement. This is the version above.

**Question B: how should pensions *vary with the age you retire*?** Now everyone in the comparison is retired. Compare those who stopped *early* with those who stopped *late*. The left side is the gap between these two groups.

Most real reforms are about B. Governments rarely say "pensions are too high". They say "people retire too early". Kolsrud et al. answer B.

**The puzzle in 7.1 matters for A and mostly drops out of B.** If home cooking lowers spending by 5% for *everyone* who retires, it lowers it for early and late retirees alike. The *difference* between them is unaffected.

### 7.4 The reform governments keep choosing

**The background.** In the 1970s and 80s many countries introduced generous early retirement, partly in the hope of freeing up jobs for the young. The lecturer's verdict is that this didn't work well, but the schemes stayed and older people left the labour force.

You can see the result on s.11. Among men in France, the UK and the US, employment is almost identical at ages 30 to 50. After 55 it differs widely. That is where policy seems to bite, and governments have responded. Employment at 55–64 rose in almost every rich country between 2000 and 2016, by about 30 points in Germany (s.12), and by more among people with higher education (L).

**The tool.** Give a bigger pension to people who retire late and a smaller one to people who retire early. This **steepens the pension profile**. Sweden's 1998 reform is the textbook case:
- **Old system (ATP):** a pension based on your 15 best years, with full rights after 30 years of work. Working past 65 added nothing, so the profile went flat.
- **New system (NDC):** every year's contributions count, at any age. The profile keeps rising.

Everyone now has a stronger reason to work longer. But look at panel B in 2.5. If the budget is fixed, the extra money for late retirees has to come *from* early retirees.

### 7.5 The trade-off, one krona at a time

Take 1 krona from people who retire at 63 or earlier and give it to people who retire later. Three things happen.

1. **Money moves between people.** Early retirees lose a krona and late retirees gain one. If early retirees are poorer, the krona was worth more to them. Society loses the difference. By consumption levels in Sweden, that loss is about **28 öre**.
2. **The budget improves.** Some people now work longer. An extra year of work brings the state about 45% of that year's pay. Spread over everyone, the gain is about **15 öre** per krona moved.
3. **People's plans change.** Someone who would have stopped at 63 now works to 64. They lose a year of leisure and gain a year of pay.

The surprise is that item 3 **doesn't count**. Who changes their date because of a *tiny* change in the pension? Only someone who was almost undecided between 63 and 64 already. For that person the two options were worth nearly the same, so switching costs them almost nothing. This is the **envelope argument** from Lecture 3. Their choice matters to the budget (item 2), because they weren't thinking about the budget. It doesn't matter to them.

So the reform is worth doing only if item 2 beats item 1. Here $15<28$, so it makes things about **13 öre worse** per krona. Notice what this means: the reform "works", in the sense that people do retire later, and it is still a bad idea.

**When does item 3 come back?** After a *big* reform, people are pushed far from what they wanted, and the loss is real. The same is true if people weren't choosing well to begin with.

### 7.6 A worked example [practice]

Set the consumption of people who retire at the normal age to 100. Early retirees consume 95 and late retirees 105. Risk aversion is $\gamma=4$.

- **Smoothing cost:** $4\times(1.05-0.95)=0.40$. Moving a krona loses 40 öre of value.
- **Fiscal gain:** 15 öre.
- **Verdict:** don't steepen.

Two ways the answer could flip:
- **People mind inequality less.** Break-even is $\gamma=0.15/0.10=1.5$.
- **Early retirees aren't poorer.** If they consumed 103 and normal retirees 100, the "cost" would be $4\times(1.00-1.03)=-0.12$, which is a *gain*. Then steepening helps on both sides. Section 8.6 shows this isn't only hypothetical.

### 7.7 Levels or drops: what are you trying to fix?

**Example [practice].** Two early retirees:

| | Before retiring | After retiring |
|---|---|---|
| Ana | 80 | 80 |
| Ben | 120 | 100 |

Who needs the krona more?
- **By level:** Ana. She has 80 and he has 100.
- **By drop:** Ben. His consumption fell by 17% and hers didn't fall at all.

Neither answer is wrong. They reflect different jobs for the pension. Levels count everything, including the fact that Ana was poor all her life. That is **redistribution plus insurance**. Drops take lifelong differences as given and count only the shock. That is **insurance alone**.

Which to use depends on what else the state does. If income tax and benefits already deal with lifelong inequality, pensions can focus on insurance, so use drops. If you think pensions should also redistribute, use levels.

There is a technical difference too. Levels only work if a krona means the same to everyone at the same consumption. Drops compare each group with *its own past*, so permanent differences in tastes cancel. This is the same reason a difference-in-differences beats a simple comparison.

### 7.8 The other side: do people really respond?

Everything in 7.5 assumes that pensions affect when people stop work. Here is the evidence, mostly from Gruber.

**The idea of an implicit tax.** Suppose you are 62 and could claim your pension now. If you work one more year instead, four things happen to your pension (G 383):

| Working from 62 to 63 means... | Effect on you |
|---|---|
| You pay another year of contributions | Lose |
| You miss a year of pension | Lose |
| Your yearly pension is higher because you claimed later | Gain |
| A good year may replace a bad one in your earnings record | Gain |

If the losses are bigger, the pension system is charging you for working. That is the **implicit tax on work**. It never appears on a payslip, but it can be huge. In the Netherlands in the 1990s, stopping at 60 gave you 91% of your pay and waiting gave you nothing extra. After contributions, people *lost* money by working (G 387–88). Most stopped.

This is the $\Delta NPV$ term in 2.3. A steeper profile is a *lower* implicit tax.

**Three pieces of evidence**, in Gruber's order:

1. **Over time.** US pensions grew in the 1960s and 70s while older people's employment fell. But many other things changed too, and in recent years both have been rising (G 384).
2. **Spikes at pension ages.** Among American men still working, about 10% retire at 61, 25% at 62 and 8% at 63. At 62 you can first claim. That alone could be coincidence. But in 1960, before men could claim at 62, there was **no spike there**. It appeared only after the rule came in (G 385–86).
3. **Across countries.** France's spike is at 60, its own pension age. Germany cut its claiming age from 65 to 60, and the average retirement age fell from 63 to 58 within seven years. Across eleven countries, the size of the implicit tax explains 82% of the differences in how many older people don't work (G 386–89).

The US spike and the German case are persuasive for the same reason as the unemployment graph in Lecture 3: behaviour **moves when the rule moves**. The 82% figure is weaker than it sounds. It is a correlation across eleven countries, so culture or labour markets could be part of it [interpretation].

**A puzzle that matters for policy.** At 62 the US implicit tax is about *zero*. So why the spike? Gruber gives two views (G 387 n. 23):
- **No savings.** People wanted to stop earlier but couldn't afford to until the pension began.
- **Misunderstanding or impatience.** People think waiting costs them money, or don't think it through.

Both mean that the *age* in the rules matters beyond the money. Kolsrud et al. cite German evidence of the same thing (K 96 n. 6). A formula based only on financial incentives misses this.

**How this fits with Kolsrud et al.** They agree that people respond, and turn to the question Gruber leaves open: is the response worth what early retirees lose? They also point out that the budget gain from longer work comes mostly from ordinary **income tax**, not from the implicit pension tax (K 126).

### 7.9 Questions

> [!question]- Q25. What is the retirement-consumption puzzle? Give three explanations that don't involve mistakes.
> Spending falls when people retire, although retirement is predictable.
> 1. Home production. 2. More time to find low prices. 3. No work-related costs.
>
> All three lower *spending* without lowering *consumption*.

> [!question]- Q26. Write the Baily–Chetty formula for the *level* of pensions and explain both sides. (PS5 Q2.2)
> $$\gamma\,\frac{\Delta c}{c}\approx\varepsilon$$
> - **Left, benefit:** the fall in consumption at retirement, weighted by risk aversion. A higher pension fills the gap.
> - **Right, cost:** higher pensions lead people to retire earlier, so they pay in less and draw for longer.
>
> Raise pensions while the left side is bigger.

> [!question]- Q27. Now do it for the *slope*. When should the profile be steeper?
> Steepen at age $\tilde r$ if the fiscal gain from later retirement is bigger than
> $$\gamma\times(\text{relative consumption of later retirees}-\text{relative consumption of earlier retirees}).$$
> If early retirees are *richer*, the right side is negative and there is no trade-off at all.

> [!question]- Q28. Why doesn't the retirement-consumption puzzle undermine Kolsrud et al.?
> They compare retirees with *retirees*. The fall in the year of retirement is about 5% in **all four** groups. Whatever causes it is common to all, so it can't explain why early retirees end up with less (K 110).

> [!question]- Q29. A steeper profile makes some people work a year longer than they wanted. Why isn't their lost leisure in the formula?
> For a small reform, only people who were almost indifferent change their date, so their own loss is second order. The first-order effects are (1) the transfer itself and (2) the budget.
>
> **When it fails:** a big reform, or people who weren't choosing well to begin with.

> [!question]- Q30. Levels or drops: what does each capture, and what must you assume?
>
> | | Levels | Drops |
> |---|---|---|
> | Captures | Redistribution + insurance | Insurance only |
> | Assumes | Same marginal utility at the same consumption, across groups | Any *change* in tastes at retirement is the same across groups |
> | Survives permanent taste differences? | No | **Yes** |

> [!question]- Q31. What is an implicit tax on work? Name the four effects of working one more year on your pension.
> It is the pension wealth you lose by working another year, as a share of that year's pay.
> - **Lose:** another year of contributions; a year of pension missed.
> - **Gain:** a higher yearly pension for claiming later; possibly a better earnings record.
>
> If the losses are bigger, the system pays people to stop.

> [!question]- Q32. Many Americans retire at exactly 62, when they can first claim. Is that evidence that the pension causes it?
> **Not alone.** People might like 62 for other reasons.
>
> **What makes it convincing:** the spike wasn't there in 1960, before men could claim at 62, and it grew after the rule arrived. Other countries have spikes at *their own* pension ages. The pattern follows the rule, not the age.

> [!question]- Q33. The US implicit tax at 62 is about zero, but many people still retire then. Give two explanations. Why does it matter which is right?
> 1. **No savings:** they wanted to stop earlier and couldn't afford to.
> 2. **Mistake or impatience:** they think waiting costs them money, or don't think it through.
>
> **Why it matters [interpretation]:** if (1), raising the earliest age hurts people who badly need the money. If (2), a later age may help them, and better information might do the same without force. Financial incentives alone would do little in either case.

---

## 8. Case study 2: Sweden (Kolsrud et al. 2024, essential reading, by the lecturer)

### 8.1 The paper on one card

| | |
|---|---|
| **Question** | What does it cost, in lost redistribution and insurance, to reward later retirement? |
| **Data** | Swedish registers: 418,252 people born 1938–43. Consumption 2000–2007 |
| **How is consumption measured?** | From the budget: income minus the change in assets |
| **Method** | Compare consumption by retirement age, at the same age and in the same cohort; event study around retirement |
| **Main result** | Early retirees consume less and see bigger falls. The smoothing cost is larger than, or similar to, the fiscal gain |
| **Policy** | An **S-shaped** profile: weak incentives before 60 and after 65, strong ones between |

### 8.2 Why this paper, and how it measures consumption

Many papers ask whether pension incentives make people retire later. They do. That is the *right* side of the formula. Very little was known about the *left* side: who is being asked to pay, and how much does it hurt them? This paper fills that gap.

Tax records don't contain a line for spending. But if you know someone's income and how much their assets changed, spending is what is left over. Someone who earned 300 and whose savings rose by 40 must have spent 260. Sweden recorded all wealth because it taxed it, so the authors can do this for the whole population.

They split people into four groups by the age they stopped working for good: **premature** (56–60), **early** (61–63), **normal** (64–65) and **late** (66–69). The key age is **61**, the earliest you can claim a pension. Premature retirees stopped *before* any pension was available.

### 8.3 Finding 1: early retirees have less

To compare like with like, take two people born in the same year, look at both at, say, 68, and ask how much each consumes given when they retired.

| Group | Consumption when retired, vs normal retirees |
|---|---|
| Premature (56–60) | about 5% **lower** |
| Early (61–63) | about 3% **higher** |
| Normal (64–65) | reference |
| Late (66–69) | 10–20% **higher** |

(K 107–08.) From end to end that is roughly a 20% gap. It shrinks to about 14% (reading Figure 3) when you compare people with the same family situation, earlier income and career length, so most of it isn't explained by those things.

**Where does the extra come from?** More than half of the late retirees' advantage is money from wealth: savings and property. The rest is mainly larger pensions. Premature retirees have less of everything: smaller state and employer pensions, less wealth and less income from a partner (K 113).

### 8.4 Finding 2: their consumption also falls more

Now follow each group through time and compare it with *its own* level two years before retiring.

| Group | From 2 years before to 2 years after |
|---|---|
| Premature | falls about 9% |
| Early | falls about 4% |
| Normal | falls about 4% |
| Late | falls about 1%, not clearly different from zero |

(Read by eye from K Figure 4B.)

**Look at *when* the gap opens.** In the year people actually stop, all four groups fall by about the same: 5%. That is the puzzle from 7.1, and it is common to everyone. The difference comes from the two years *before*. Consumption of premature retirees is already falling, by 2.5%. Consumption of late retirees rises by 8%.

That timing is a clue. If retirement itself caused the gap, it would open at retirement. A gap that opens beforehand suggests something happened first, and that retirement was the *result*.

### 8.5 What happened first? The case for shocks

The pattern fits people being hit by bad news. Around the time premature retirees stop, their health is getting worse, which isn't true of the other groups. At age 60 they are much more likely to be on disability or unemployment benefits. They are almost 14 percentage points more likely than late retirees to have died by 75 (K 113, 116).

At least half of the consumption gap between groups opens in this last stage of working life. It can't be explained by earlier income, career length or earlier consumption (K 112).

So a large part of the gap is exactly the **work longevity risk** from 4.4. Many of these people probably didn't choose to retire early and then fail to save for it. Something stopped them.

The lecturer is careful about the wording. The evidence is *consistent with* illness forcing people out. It doesn't prove causality.

### 8.6 The exception: between 61 and 65

The pattern breaks in the middle. People who retire at 61–63 consume slightly *more* than those who wait until 65. Why?

Two kinds of people retire early:
- Those who **have to**: ill, disabled or laid off.
- Those who **can afford to**: more wealth, or a partner with a good income. They are more often women and the second earner in a couple, probably timing it with an older spouse (K 116).

Before 61 there is no pension to claim, so mostly the first group leaves. At 61 a pension becomes available and the second group joins in. They pull the average up.

**Why this matters so much for policy.** Within this range, moving money from early to normal retirees takes from people who are slightly *better* off. And it makes people work longer. Both sides of the formula point the same way, so there is **no trade-off**. It is the closest thing to a free lunch in this topic.

One caution: an average hides people. Some of those who stop at 62 *are* ill, and they lose too.

### 8.7 The welfare numbers

The cost of moving 1 krona to later retirees, with $\gamma=4$ (K Table 2, p. 118). Compare each with the fiscal gain of **0.15**.

| Steepen at | Levels | Drops |
|---|---|---|
| 60 | 0.34 | 0.21 |
| 63 | 0.28 | **0.12** |
| 65 | 0.76 | **0.14** |
| Whole Swedish reform (K 127) | 0.36 | 0.14 |

**Read across the columns.** With levels, every reform fails, often badly. With drops, steepening at 63 or 65 roughly breaks even. So the *same data* give a different verdict depending on whether you want pensions to redistribute or only to insure. Saying that clearly is one of the best evaluation points you can make.

**Where does 0.15 come from?** Two numbers. An extra year of work brings in about 45% of pay, mostly income tax. And people respond with an elasticity of 0.22, borrowed from a study of a Swedish tax credit for older workers (K 126). The paper doesn't estimate this side itself.

### 8.8 From numbers to an S-shape

Put the pieces together and ask, at each age, whether to reward working longer.

- **Before 60: no.** Mostly people who can't work. A penalty hurts them and changes little.
- **From 60 to 65: yes.** Many could work longer and can afford the penalty.
- **After 65: no.** Late retirees are already the best off. Paying them more is regressive, and costly.

Flat, then steep, then flat: that is the **S-shape**. Sweden did something else. It steepened the profile everywhere, and most of all after 65, which is where the levels cost is highest.

**The condition behind it.** It assumes people respond to incentives about equally at every age. If older workers responded much more, rewards after 65 might pay for themselves. The authors say the evidence here is thin (K 127).

### 8.9 Other things you could base pensions on

The method works for any feature, not only retirement age. For each, ask two questions: who has more in retirement, and did the gap open around retirement?

| Reward people for... | Who has more? | Did it open at retirement? |
|---|---|---|
| Retiring late | Late retirees | **Yes**, largely |
| Working many years **before 55** | People with *medium* careers. Long careers consume about 12–15% **less** | No. Lifelong |
| High income | Top quarter: 40–45% more than the bottom | No. Lifelong |
| High wealth | Top quarter: 45–70% more than the bottom | **Yes.** The poorest quarter falls about 12% |

(K 121–25.) Two of these are worth remembering.

**Early careers.** Rewarding people who worked a lot *before* 55 helps people with lower consumption: often men with less education who started work young. So it is progressive *and* encourages work. But the gap was there all along, so this is redistribution and gives no insurance. And people with very short careers, under 29 years by age 55, are also poor. They are more likely to be women, probably with time out for family. They would need a minimum pension.

**Wealth.** Wealth is the only one of the other features that also predicts the *fall* in consumption. Low-wealth people reach retirement unprepared. That links back to section 5: they may be the passive savers, although nobody has shown this. Taking wealth into account would send pensions where they are valued most. The open question is how much people would save less if saving cost them part of their pension.

### 8.10 Can you trust the comparison?

**"There's no natural experiment."** True, and for the main result none is needed. Normally you worry that early retirees are *different* people, sicker and poorer. Here that difference **is the answer**. The policy question is who gets the krona and how much they need it. Selection isn't bias; it is what is being measured [interpretation]. The fiscal side is another matter. That does need a causal response, which is why it is borrowed.

**"A krona may mean something different to a sick person."** This is the serious objection. If illness lowers the enjoyment you get from spending, early retirees need the money less than their consumption suggests. The authors check three ways:
- **What people buy.** Spending patterns are very similar across groups, so there is no sign of very different tastes (K 119).
- **What people do with a windfall.** When share prices rise unexpectedly, people who retired before 65 spend a substantial part of the gain. Late retirees spend almost none (K 92, 120). People who are short of money spend extra money. This check needs no value for $\gamma$.
- **Adjusting for health.** Allowing for sick people valuing money less cuts the cost by about 20%. Allowing for their shorter lives raises it by about 10% (K 127). The conclusion survives.

**"It's only Sweden."** US and European survey data show the same shape, flat part included. The US gap is about 40%, twice as large (K 109). A thinner safety net seems to make the cost of these reforms *higher*.

### 8.11 Questions

> [!question]- Q34. State the two main findings and the exception.
> 1. People who retire earlier consume less in retirement: the late group about 20% more than the premature.
> 2. They also see bigger falls *around* retirement: about 9% vs 1%.
>
> **Exception:** between 61 and 65 there is no gradient, or a slightly negative one.

> [!question]- Q35. "At" retirement vs "around" retirement: why does one word matter?
> *At* retirement (year $r$ to $r+1$): about 5% for everyone. *Around* retirement ($r-2$ to $r+2$): very different across groups. The gap opens *before* people stop, which points to shocks and not to the act of retiring.

> [!question]- Q36. Use the paper to evaluate Sweden's reform with Baily–Chetty. (PS5 Q2.3)
> - **Fiscal side:** later retirement means more tax, about 15 öre per krona moved.
> - **Smoothing side:** early retirees consume less and fall further, so they lose more than late retirees gain: 36 öre (levels) or 14 öre (drops).
> - **Verdict:** a net loss if pensions should redistribute; about break-even if they should only insure.
> - **Design point:** Sweden steepened most *after 65*, where the levels cost is highest. The results favour steepening between 61 and 65 instead.

> [!question]- Q37. Why an S-shaped profile? Explain each section.
> - **Before 60, flat:** mostly people who can't work. Penalising them is costly.
> - **60 to 65, steep:** many can afford to stop. Little or no redistribution cost, and people work longer.
> - **After 65, flat:** late retirees are already well off. Rewarding them is regressive.
>
> **Condition:** responses to incentives are similar at all ages. The authors say evidence on this is thin (K 127).

> [!question]- Q38. Where does the fiscal gain of 0.15 come from?
> - **Tax on an extra year of work:** about 45% of earnings, mostly income tax.
> - **Response:** an elasticity of 0.22, estimated for Swedes over 65 from an age-based tax credit (Laun 2017).
>
> **Trap [interpretation]:** $0.45\times0.22$ is 0.10, not 0.15. The formula uses the elasticity of the *ratio* of late to early retirees, $S/(1-S)$, which is $0.22/(1-S)$ and so bigger. The exact steps are in the paper's online appendix.

> [!question]- Q39. How sensitive is the verdict to $\gamma$? [interpretation]
> The levels cost is proportional to $\gamma$. Halve it to 2 and the costs become 0.17, **0.14** and 0.38. Steepening at 63 then just passes; the other two still fail. The authors suggest $\gamma$ should, if anything, be *above* 4 (K 120 n. 31).

> [!question]- Q40. PS5 Q2.4 suggests basing pensions on early-career work. What does the paper show, and where does the solution go wrong?
> **Right:** it encourages work, and long-career people consume *less* in retirement, so the transfer is progressive: a gain of up to 37 öre per krona by levels.
>
> **Wrong:** the solution says these people have *larger consumption drops*. The paper finds the opposite pattern: the gap is lifelong, falls are similar (short-career workers fall slightly more), and by drops the gain is about zero (K 123–24, Table 2B).
>
> **Say instead:** it **redistributes**, but it doesn't **insure**. Add that short-career people need a minimum pension and that the fiscal effect hasn't been estimated.

> [!question]- Q41. Why single out wealth and not income?
> Both predict *levels*. Only wealth also predicts the *fall*: about 12% for the bottom quarter, far less for others. So targeting wealth adds insurance as well as redistribution: 26 to 33 öre by drops, about zero for income.
>
> **Against:** it taxes saving. If most savers are passive the response may be small, but Danish evidence is about pension accounts, not wealth tests [interpretation].

> [!question]- Q42. A PP419 classmate says: "There is no exogenous variation in retirement age, so the paper identifies nothing." Reply.
> For the *smoothing cost*, no causal effect of retirement age is needed. It asks how much each group has, because that measures how much they value a krona. Selection into early retirement is part of the answer.
>
> They are right about the other half: the **fiscal gain** needs a causal response, and the paper borrows that from other studies.

> [!question]- Q43. Can the paper evaluate a drastic reform?
> Not directly. It uses consumption *before* the reform and assumes behaviour doesn't affect people's own welfare. After a big reform, people would save more or avoid retiring early, so the starting numbers no longer apply. The lecturer adds: this says the *method* suits small reforms, not that small reforms are better.

> [!question]- Q44. Give five limits.
> 1. **Same response at all ages** is assumed.
> 2. **Health and marginal utility.** If sick people value consumption less, the cost falls by about 20% (K 127).
> 3. **Different life spans.** Weighting for shorter lives raises the cost by about 10% (K 127).
> 4. **Household spending** stands in for individual consumption.
> 5. **Sweden's safety net is generous.** In US survey data the gap is about 40%, not 15–20% (K 109).

---

## 9. Unequal life expectancy

### 9.1 The facts (Lecture 4)

In the US, life expectancy rises with income all the way up, from about 73 at the bottom to about 87 at the top: a **14-year gap**. You might expect universal health care to close it. In Sweden and the Netherlands the gap is smaller, but it is still **more than 10 years**.

For most policies this is background. For pensions it goes to the heart of the matter, because a pension is paid *per year of life*. If richer people live 10 years longer, they collect for 10 years more.

### 9.2 Two ways to measure "progressive"

A pension formula usually favours low earners: they get back a larger share of their earnings. So people call the system progressive. But that looks at one year. What matters is everything paid in against everything taken out.

**Example [practice].** Both people pay 10% of earnings for 40 years and can retire at 67.

| | Low earner | High earner |
|---|---|---|
| Earnings per year | 20 | 50 |
| Pension per year | 10 | 14 |
| **Pension ÷ earnings** | **50%** | **28%** |
| Dies at | 75 | 87 |
| Years drawing a pension | 8 | 20 |
| Paid in | 80 | 200 |
| Received | 80 | 280 |
| **Received ÷ paid in** | **1.0** | **1.4** |

Look at the two bold rows. In any single year, the low earner has the better deal. Over a lifetime, the high earner does. The formula leans one way and the calendar leans the other, and here the calendar wins.

To see that it is life expectancy doing this, suppose both died at 81. The ratios would be 1.75 and 0.98, and the system would be progressive again. Nothing in the pension rules changed.

**So are real pension systems regressive? The sources differ.**
- **The lecturer** says that once you count years of life, systems are much less progressive than they look, and some may even be regressive.
- **Gruber** agrees the effect is sizeable, but says it isn't big enough to change the basic result for the US: the poor still gain relative to the rich. A single man retiring in 2030 is expected to get about \$22,000 *more* than he paid in if he is a low earner, and about \$206,000 *less* if he is a high earner (G 377–79). He adds that later work, using the growing gap in life expectancy, finds much less redistribution than this (n. 17).

The safe exam line: unequal life expectancy **erodes** progressivity. Whether it **reverses** it depends on how strongly the formula favours low earners.

### 9.3 Is that unfair, or is it just insurance?

A good objection: *of course* long-lived people get more. That is the point of an annuity. In 4.5 the people who died early paid for the ones who lived long, and everyone agreed to it in advance.

The difference is what people **knew in advance**. In 4.5 nobody could tell which group they were in. That made it insurance. If you can predict who will live long by looking at their payslip, part of the transfer is known from the start, and it runs from poor to rich. The unpredictable part is still insurance. The predictable part is redistribution, in the wrong direction.

### 9.4 What this does to pension reform

**Raising the pension age.** Take the example and move the age from 67 to 69. Both people lose two years.
- The low earner loses 2 years of 8: **25%** of their pension.
- The high earner loses 2 years of 20: **10%**.

The same rule for everyone takes proportionally more from people with short lives. They are also less likely to be fit enough to work through the two years.

**Steepening the profile.** In Sweden, those who retire very early also die younger. So they get hit **twice**: less money per year, for fewer years.

**Automatic links.** Sweden and the Netherlands adjust pensions as *average* life expectancy rises. This solves a real problem, since without it a longer-lived population becomes steadily more expensive. But an average hides the differences. If most of the gains go to the rich, the poor see their pension cut for extra years they don't get (L).

**How to use this in an answer.** It isn't an argument against all reform. It is a reason to ask *how* the saving is made, and to pair a higher age with something for people who can't work or have short lives.

### 9.5 Questions

> [!question]- Q45. How can a pension be progressive in a given year but regressive over a lifetime?
> The formula gives low earners a higher pension relative to their earnings. But richer people live more than 10 years longer, so they draw it for much longer. Added up over life, that can outweigh the generous formula.

> [!question]- Q46. Why is raising the pension age regressive in proportion?
> A two-year cut is a larger share of a short retirement. People with low life expectancy lose more of what they were due. They are also less likely to be fit enough to work through the gap.

> [!question]- Q47. Suggest three designs that respond to unequal life expectancy. Give one problem for each. [interpretation]
> 1. **Higher replacement rates for low lifetime earners.** Weakens the link between paying in and getting out.
> 2. **Early access for long careers or poor health.** Hard to verify; may draw in people who could work.
> 3. **A higher pension age plus strong disability insurance.** People may move from one programme to the other.
>
> Paying different pensions by *predicted* life expectancy would be the direct fix, but it is hard to defend politically and could be seen as discrimination.

> [!question]- Q48. Where does unequal life expectancy enter the Baily–Chetty comparison?
> - **Weights:** society may care more about people who get fewer years.
> - **Smoothing cost:** Kolsrud et al. find it rises by about 10% with life-expectancy weights.
> - It pushes the same way as the consumption evidence: against steeper profiles.

---

## 10. Demographic pressure and funding

### 10.1 Where the pressure comes from

Three trends, all on s.17:

1. **People live longer.** Each pension is paid for more years.
2. **Fewer children are born.** There will be fewer workers to pay.
3. **Wages grow more slowly.** The tax base grows more slowly too, while pensions already promised don't shrink.

None of these would matter much if working lives had stretched in step. They haven't. If you live five years longer and still stop at 65, all five extra years are pension years. The lecturer's phrase is that "something needs to give".

On s.18 there were about 13 elderly people for every 100 of working age in 1950 and about 20 in 2010. The projection is 35 from around the mid-2030s, pushed up by the baby-boom generation retiring. After that the line is flat. (The slide names no country, but Gruber prints an updated version of this chart for the US, reaching 38 by 2050, G 389.) So the boomers are not a passing wave: the ratio climbs to a new level and stays there.

### 10.2 The arithmetic of pay-as-you-go [interpretation]

In most countries today's workers pay today's pensions. What goes in must equal what comes out:

$$\underbrace{t\times \text{wage}\times \text{workers}}_{\text{money in}}=\underbrace{\text{pension}\times \text{retirees}}_{\text{money out}}
\quad\Rightarrow\quad t=\rho\times D$$

$t$ is the contribution rate, $\rho$ is the average pension as a share of the average wage, and $D$ is retirees per worker.

**Example [practice].** Pensions average 40% of wages.
- With 20 retirees per 100 workers: $t=0.4\times0.20=$ **8%** of wages.
- With 35 per 100: $t=0.4\times0.35=$ **14%**.

Nobody became more generous. The age structure alone nearly doubled the bill.

The formula also shows that there are only three ways out:
1. **Raise $t$.** Workers pay more. This discourages work.
2. **Cut $\rho$.** To hold $t$ at 8%, pensions must fall from 40% to about 23% of wages. Retirees pay.
3. **Cut $D$.** Later retirement, more births or more migration.

Later retirement is popular with governments because it works on $D$ from both ends: one fewer retiree *and* one more worker. Most reforms you will meet are one of these three, or a mix.

### 10.3 Pay-as-you-go vs funded

**Fully funded.** Your contributions are invested and later pay *your* pension. If the scheme closed tomorrow, there would be a pot to hand back to everyone who paid in.

**Pay-as-you-go (PAYG).** Your contributions go straight to *today's* pensioners. There is no pot. What you get in return is a promise that future workers will do the same for you.

**What return do you get?** In a funded scheme, whatever the market pays. In PAYG, it depends on the *next* generation. Gruber's example has everyone living for two periods: young and working, then old and retired. The workforce and wages each grow 5% a period, and workers pay 10% of wages (G 374–75).

| Generation | Paid in when young | Received when old | Return |
|---|---|---|---|
| **First:** already old when the scheme starts | \$0 | \$2,205 | Infinite |
| **Middle** | \$2,100 | \$2,310 | 10% |
| **Last:** the young refuse to pay any more | \$2,315 | \$0 | Loses everything |

**Where does the 10% come from?** Nothing was invested. It comes from there being 5% more workers, each earning 5% more. So the return on PAYG is roughly **workforce growth plus wage growth**. If the workforce shrinks, the return can be negative.

The first American pensioner, Ida May Fuller, paid in \$24.75 and lived to 100. She received \$22,889 (G 375–76).

**What happened to that return in the US?** Before 1973, workforce growth of 1.5% a year plus wage growth of 2.5% gave about 4%. Since then it has been about 1% plus 0.6% (G 378). The promises were made in the first period and have to be paid in the second. That is the third trend in 10.1, seen from the inside.

So PAYG looks wonderful when population and wages are booming, and poor when they aren't. That is why it was easy to expand after the war and is hard to sustain now.

### 10.4 Why not just switch to a funded system?

When PAYG began, the first retirees received pensions without having paid in. The lecturer calls them the lucky generation. They are the first row of the table in 10.3. That gift was never repaid. Each generation has passed the bill to the next.

Suppose we stop now and tell workers to save for themselves. The current pensioners are still there, and they were promised a pension. *Someone* has to pay it. So the workers of the switch pay twice: once for today's pensioners and once for their own future. They are the *unlucky* generation.

That unpaid bill is the **legacy debt**. Switching doesn't create it. Switching makes it visible and concentrates it on one generation.

### 10.5 A separate question: defined benefit or defined contribution?

PAYG vs funded asks **where the money comes from**. Defined benefit (DB) vs defined contribution (DC) asks **what you are promised**.

- **DB:** the *pension* is fixed by a formula, for example a share of your best 15 years' pay. If you live longer than expected or markets do badly, the state or employer covers the gap.
- **DC:** the *contribution* is fixed, for example 8% of pay. Your pension is whatever that grows into. If things go badly, you carry it.

Any combination is possible:

| | **Defined benefit** | **Defined contribution** |
|---|---|---|
| **Pay-as-you-go** | Most state pensions. Sweden's old ATP | Sweden's NDC |
| **Funded** | Traditional employer schemes | Most workplace pots; Danish employer accounts |

The top-right box surprises people. In Sweden's **notional** DC system you have an account that records everything you paid in, uprated with wages. At retirement it is divided by life expectancy to give your pension (K 101). It behaves like a savings account, but there is no money in it. Your contributions went to today's pensioners.

**The link to section 7.** DC is the extreme case of a steep profile: work another year, get exactly what that year paid in. That is excellent for incentives. It is bad for insurance, because someone who falls ill at 55 has only what they had saved by 55. DB can be generous to that person, and in being generous it makes early retirement attractive to everyone. It is the same trade-off in different words (s.17). The UK's flat state pension is near the DB extreme: roughly the same amount whatever you earned (L), though the full amount needs 35 qualifying years [outside].

### 10.6 Would funding solve ageing?

This is a favourite claim in public debate, so have an answer ready. Slide 17 asks whether the problem comes from PAYG and DB, and replies "not really".

Take the three trends one at a time:
- **Longer lives hit every system.** If you save in your own pot and live five years longer, the pot has to stretch. You must save more, work longer or live on less. It is the same choice as in PAYG, made by you and not by the government.
- **Fewer births and slower wage growth hit PAYG hardest,** because it relies directly on the next generation's wages.

So funding helps with two of the three, and brings transition costs and market risk. The thing that would help *every* system is people working longer as they live longer. And that brings you back to section 7, and to the question of who can.

### 10.7 Questions

> [!question]- Q49. Why are Western pension systems under fiscal pressure? (PS5 Q2.1)
> People live longer but don't work correspondingly longer, so fewer workers support more retirees for more years. Low birth rates and slow wage growth make it worse for pay-as-you-go systems.

> [!question]- Q50. Pensions average 50% of wages and there are 24 retirees per 100 workers. What contribution rate balances the scheme? What if there are 36? [practice]
> $0.5\times0.24=12\%$. Then $0.5\times0.36=18\%$. To stay at 12%, pensions would have to fall to $0.12/0.36=$ one third of wages.

> [!question]- Q51. "Switching from DB to DC means moving from PAYG to funded." True or false?
> **False.** They are separate choices. Sweden's NDC is defined contribution *and* pay-as-you-go.

> [!question]- Q52. Which demographic shocks hit both PAYG and funded schemes, and which hit only PAYG?
> - **Both:** longer lives.
> - **Mainly PAYG:** lower birth rates and slower wage growth.
>
> **Extension [outside]:** if a smaller next generation also lowers asset prices or returns, funded schemes don't fully escape either.

> [!question]- Q53. Why does moving from PAYG to a funded system make someone pay twice?
> Existing promises must be honoured. During the switch, workers fund current pensioners *and* save for themselves. The gain the first generation received has to be paid for by someone.

> [!question]- Q54. Compare DB and DC on incentives, insurance and who bears risk.
>
> | | DB | DC |
> |---|---|---|
> | Incentive to work longer | Weak, unless the formula rewards it | Strong |
> | Insurance against stopping early | Can be good | None |
> | Investment risk | Sponsor (employer or state) | Worker |
> | Living longer than expected | Sponsor | Worker, unless they buy an annuity |

> [!question]- Q55. Who wins and who loses from a pay-as-you-go pension, across generations?
> - **First generation:** wins. It draws a pension without having paid in.
> - **Middle generations:** get a return equal to workforce growth plus wage growth. Good in a boom, poor when both slow.
> - **Last generation, if there is one:** loses. It paid in and gets nothing.
>
> **So what:** you can't end the system without deciding who becomes the last generation.

---

## 11. Reform options compared

### 11.1 One table for "what can governments do?"

| Lever | Helps the budget? | Who carries it? | Evidence or catch |
|---|---|---|---|
| Raise contributions | Yes | Workers | Discourages work (Lectures 7–8) |
| Lower pensions for all | Yes | All retirees | Old-age poverty was why pensions began |
| **Steepen the profile** | Yes, about 15 öre per krona moved | Early retirees: poorer, sicker | Costs 12 to 76 öre depending on age and measure |
| **Raise the statutory age** | Yes | People who can't work longer; people with short lives | UK evidence in section 12 |
| Steepen only from 61 to 65 | Yes | Slightly better-off early retirees | Close to a free lunch (K 118) |
| Reward early-career work | Probably; not estimated | People with short careers | Redistributes, doesn't insure |
| Target by wealth | Depends on the saving response | Wealthier retirees | Reaches those with the biggest falls |
| Link to average life expectancy | Yes, automatically | Everyone by the same rule, so people with short lives lose most | Used in Sweden and the Netherlands |
| Bring in more workers or raise the earnings cap | Yes, quickly | Newcomers and high earners | On average they pay in more than they will get back: good for the budget, bad for them (G 392) |
| Raise pensions by less than inflation | Yes, and few voters notice | The very old, often widows | The cut grows every year you live (G 393) |
| Privatise | No, not by itself | Workers of the changeover | Old promises must still be paid (11.6) |
| Raise workplace defaults | Not directly | Passive savers' spending today | Raises adequacy; about 80% pass-through |
| Cut pension tax relief | Yes | Mostly higher earners | Little effect on total saving in Denmark |

### 11.2 Three questions for any reform

You don't need to memorise the table. Ask the same three questions of anything the examiner proposes:

1. **Who responds, and does the budget gain?** Think about who is near the margin. A reward for retiring at 68 does nothing for someone who stopped at 58 with a bad back.
2. **Who loses, and how much did they have?** Look at consumption, health and years of life left.
3. **Is there a way to get the same gain from people who can better afford it?** This is where alternatives come in.

**Worked through once: raising the pension age by a year.** (1) Some people work the extra year, so tax goes up and pensions paid go down. (2) People who can't work lose a full year of income, and they tend to be poorer and to live less long. (3) You could steepen only between 61 and 65, or pair the higher age with better disability benefits. That is already the skeleton of a good answer.

### 11.3 Statutory ages are incentives too

"Raise the retirement age" sounds like a rule. It works like a price.

**Raising the *normal* retirement age** from 65 to 67 means that someone who still stops at 65 now takes a reduction. Someone at 67 gets the full amount. That is just a steeper profile under another name, which is the lecturer's point. Gruber puts it more bluntly: raising the full pension age is simply a **benefit cut**, because at any age you claim you now get less. An American claiming at 62 went from about 75% of a full pension to about 70% when the full age rose to 67 (G 393). So the formula in 7.5 applies, and so does the question about who is retiring early and why.

**Raising the *earliest claiming* age** is harsher. It doesn't lower the early pension; it removes it. A person who can't work must live on savings or turn to disability or unemployment benefits until the new age arrives. Gruber expects a much larger effect on retirement from this, because so many people stop at exactly the earliest age (7.8). He names the same cost: some people find it very hard to work past 62.

### 11.4 Why disability insurance is half the answer

The problem with rewarding later retirement is that it can't tell two people apart: the one who *could* work longer and the one who *can't*. Both stop at 60 and both are penalised.

Disability insurance tries to tell them apart. If it does this well, the pension system no longer has to protect people who fall ill, and it can afford a steep profile. If it does it badly, the pension *is* their insurance, and steepening it takes that away.

So the right pension reform depends on what sits next to it. It also means you should watch for people moving between programmes. A saving in the pension budget can reappear in the disability budget.

### 11.5 Adequacy and sustainability are different goals

Two questions often get mixed together:
- **Adequacy:** will people have enough to live on?
- **Sustainability:** can the state keep its promises?

Raising workplace defaults helps the first and does little directly for the second. Cutting the state pension helps the second and hurts the first. They connect over time, since people with bigger private pensions may need less from the state. When a question says "fiscal pressure" it is about sustainability. When it says "under-saving" it is about adequacy.

### 11.6 The radical option: privatisation

**The proposal.** Let each worker pay into their own account, invest it, and live on it later. It is the move from the top-left to the bottom-right box in 10.5: funded *and* defined contribution.

**The case for it** (G 395–96):
- It may raise national saving, since money is actually put aside.
- The pot belongs to individuals, so governments can't spend it.
- People can choose how much risk to take.

**The argument you will hear most** is about returns. PAYG in the US returns about 2% a year and shares have returned about 7%. So why force people into the worse investment?

**Why that argument fails.** Today's pensioners still have to be paid. If workers' money goes into their own accounts, the state must find the pensions from somewhere else, through extra tax or borrowing. Geanakoplos and co-authors show that once workers pay that extra tax, the higher return is **exactly cancelled** (G 396). The low return on PAYG isn't a sign of bad management. It is the repayment of what the first generation was given. If the state borrows instead, the new private saving is matched by new public debt, and national saving doesn't rise.

**Three further problems** (G 396–97):
1. **Costs.** Running many small accounts is expensive. A charge of 1.24% a year, against 0.19%, leaves you with a pot only two-thirds the size after 40 years.
2. **A contradiction.** If people can't be trusted to *save* enough, why trust them to *invest* well? Given section 5, many would stay wherever they were put.
3. **Lost insurance** [interpretation]. Nobody covers you if you stop early, or live long, unless the scheme adds that back.

**A middle way** is regulated accounts: a few simple funds, capped charges and a compulsory annuity. Notice that every safeguard puts back something the state pension already did.

### 11.7 Questions

> [!question]- Q56. Name four ways to relieve fiscal pressure. For each, say who bears it.
> Any four rows of 11.1. A strong answer covers different *types*: more revenue, lower benefits, longer work, better targeting.

> [!question]- Q57. Why is raising the retirement age the same trade-off as steepening the profile?
> Both lower what you get if you stop early, relative to stopping late. Both raise revenue by keeping people in work. Both take from early retirees.

> [!question]- Q58. Is there any reform with no trade-off?
> Close to one: steepening *locally* between the early and normal retirement ages. Early retirees there consume about 3% *more*, so the transfer isn't regressive, and people work longer.
>
> **Caveats:** the 3% shrinks towards zero with controls, and an average hides people in that group who are ill.

> [!question]- Q59. Does raising workplace defaults fix the state pension budget?
> Not directly. It improves people's *own* retirement income. It could allow a smaller state pension later, or reduce means-tested support. Keep **adequacy** (do people have enough?) apart from **sustainability** (can the state pay?).

> [!question]- Q60. Raising the *full* pension age and raising the *earliest claiming* age sound alike. How do they differ in effect and in who is hurt?
> - **Full age up:** you can still stop when you like, but for less money. It is a benefit cut spread over everyone.
> - **Earliest age up:** the option disappears. Probably a bigger effect on retirement, and the cost falls hardest on people who can't work and have no savings.
>
> The first keeps some insurance for people forced out early. The second removes it until they reach the new age.

> [!question]- Q61. "Shares return 7% and the state pension 2%, so we should privatise." What is wrong with this?
> It ignores the pensions already promised. Someone must still pay today's retirees. Once workers pay that bill, the extra return is cancelled. The low return on pay-as-you-go *is* the repayment of the first generation's gift.
>
> **Also:** higher charges, poor investment choices, more risk for the individual, and less insurance.
>
> **What could be a real gain:** more national saving, but only if the changeover is paid for by tax and not by borrowing.

> [!question]- Q62. A government raises pensions by 1% less than inflation each year. Why might economists prefer an open cut of the same size?
> The gap builds up every year, so it hits hardest those who live longest. The very old are poorer than the recently retired, and many are widows. An open cut spreads the loss evenly. The hidden version is attractive to politicians because few people notice it.

---

## 12. Policy applications (checked 23 December 2026)

All [outside], with links in section 16.

### 12.1 UK: raising the State Pension age

- It started rising from 66 to 67 in April 2026 and reaches 67 in 2028. The rise to 68 is legislated for 2044–46. A review is under way and must report by March 2029.
- **What happened last time (65 to 66)?** The IFS estimates that employment at 65 rose by **7.4 points for men and 8.5 for women**. Absolute poverty among 65-year-olds rose by **14 points, to 24%**. It rose most for renters, single people and those with little education.
- **Read it through the formula:** the first number is the fiscal gain, the second is the smoothing cost. People respond, but most of those affected don't change their work. They simply have less money.
- **Life expectancy:** at 65, the gap between the most and least deprived areas of England is about 5.5 years for men and 4.8 for women (slope index, 2022–24).

### 12.2 UK: automatic enrolment

- Eligible employees are enrolled by default at 8% of a band of earnings and can opt out.
- Participation among eligible employees rose from **55% in 2012 to about 9 in 10**. Opt-out is only 8–10%.
- The Pensions Commission's interim report (May 2026) says the 8% floor has become "more of a norm than a minimum": about a third of eligible private-sector employees get only the minimum. It estimates that 15 million people are saving too little.
- **Read it through Chetty et al.:** defaults bring people in, and passive savers stay wherever you put them. If the default is too low, inertia keeps them there. So the *level* of the default matters as much as having one.
- **Compare tax relief:** its net cost was about £53bn in 2023–24, and roughly two-thirds of the income tax relief goes to higher- and additional-rate taxpayers.

### 12.3 UK: the triple lock

- The State Pension rises each year by the highest of earnings growth, inflation or 2.5%. That ratchets it up relative to wages whenever wages lag.
- The October 2026 Budget keeps this until April 2029. From April 2030 the earnings part changes to whatever keeps the pension's value relative to wages, which removes the ratchet.
- **In the arithmetic of 10.2:** the triple lock lets $\rho$ drift up while $D$ rises too. The change stops the first.

### 12.4 US: the trust fund

- **How the pension works** (G 370–72). It averages your best 35 years of pay, then applies a formula that gives back 90% of the first slice, 32% of the next and 15% of the top. So a typical low earner gets about 60% of earlier pay, an average earner 40% and a high earner 20%. You can claim from 62 at a lower rate, or wait to get more.
- **Why 35 years?** Too *long* a period punishes people for early part-time jobs. Too *short* rewards gaming: when pensions depend on the last few years, people pile up overtime or late promotions just before retiring (G 371–72).
- The 2026 Trustees' report projects that the retirement trust fund runs out in late **2032**. Contributions would then cover about **78%** of promised benefits.
- **Common error:** this doesn't mean pensions stop. In a mostly pay-as-you-go system, workers' contributions keep coming in. The fund was built up after 1983 to help pay for the baby boomers (G 390).

### 12.5 Questions

> [!question]- Q63. Use the UK evidence to evaluate: "Raising the State Pension age works."
> **Works at what?** Employment rose, so the budget gains twice: more tax, less pension. But absolute poverty among 65-year-olds more than doubled, concentrated on people with few other resources. So it is *effective* but *costly*, and the cost is about who pays. Better support for people who can't work would improve the trade-off.

> [!question]- Q64. Low opt-out rates show people like automatic enrolment. Agree?
> Not necessarily. Low opt-out is exactly what **passivity** predicts, whether or not the default suits them. The same inertia that brings people in keeps them at the minimum.
>
> **Also:** participation isn't total saving. To show that, you would need Danish-style data on all accounts.

---

## 13. Exam applications

Real past-paper questions, **paraphrased**. In statement questions every word counts, so read the original wording before you practise.

**These are not official solutions.** Every outline below is [interpretation], built from the slides, lecture, readings and PS5. Treat them as one good answer, not the marking scheme.

### 13.1 Two frames

**A pension reform** (retirement age, steeper profile, lower benefits):
1. **Name the trade-off:** fiscal gain from longer work vs smoothing cost for early retirees.
2. **Write the condition** and say what each side measures.
3. **Fiscal side:** do people respond? Yes, moderately.
4. **Smoothing side:** early retirees consume less, fall further, are sicker.
5. **Exception:** 61 to 65.
6. **Life expectancy:** makes it more regressive.
7. **Verdict with its condition**, then a better-targeted alternative.

**A savings policy** (tax relief, default, mandate):
1. Would people under-save otherwise?
2. Active or passive: who responds to this tool?
3. *Total* saving, not one account.
4. Evidence and how it was identified.
5. From more saving to more welfare: what else must be true?

**Draw something.** Panel B plus C takes under two minutes and carries most pension answers.

### 13.2 Short questions (10 marks, about 18 minutes)

> [!question]- 2024 A5. Raising the age at which people can retire and claim a pension encourages later retirement and so raises welfare. True, false or uncertain?
> **Uncertain: the first half is right, the "so" is wrong.**
> - **It does delay retirement.** Retirement spikes at pension ages, and the spikes move when the rules do: the US gained one at 62 only after men could claim then (G 385–86). Later retirement helps the budget.
> - **Welfare has a second side.** It takes from people who stop early. In Sweden they consume less, fall further and are in worse health. For the ones who *can't* work, the change is a loss of insurance.
> - **Condition:** welfare rises only if fiscal gain > smoothing cost. Sweden: 0.15 vs 0.27–0.80 (levels), 0.12–0.21 (drops).
> - **Where it could be right:** if the affected group is 61 to 65 and can afford to stop.
> - **UK check [outside]:** 65 to 66 raised employment by 7–9 points and absolute poverty at 65 by 14.
> - **Verdict:** depends on *who* is at the margin and what support exists for those who can't work.

> [!question]- 2026 A4. Raising the statutory retirement age is the most efficient way to deal with the fiscal pressure of ageing. True, false or uncertain?
> **Uncertain, leaning false because of "most efficient".**
> - **Why it appeals:** ageing means more retirees per worker. A higher age acts on both parts of $t=\rho D$: more workers *and* fewer pensioners.
> - **Why it isn't clearly best:** "efficient" must count the lost insurance, not only the budget. The cost falls on people who can't work longer, and on people with short lives.
> - **Say which age.** Raising the *full* age is a benefit cut for everyone (G 393). Raising the *earliest* age removes the option altogether: a bigger effect, and a harsher one.
> - **Compare alternatives:** steepen only from 61 to 65; reward early-career work, with a minimum pension; target by wealth; raise contributions.
> - **What we don't know:** the fiscal effect of those alternatives hasn't been estimated, so nobody can yet show which is *most* efficient.
> - **Verdict:** a useful part of a package, with good disability insurance. Not demonstrably the most efficient on its own.

> [!question]- 2023 A3. Changing demographics are the key driver of rising health *and* pension spending. True or false? (pension half)
> **Broadly true for pensions, false for health.**
> - **Pensions:** longer lives and fewer births raise the number of retirees per worker, which feeds straight into cost. But policy matters too: benefit levels and retirement ages are choices, and people haven't lengthened their careers in line with their lives.
> - **Health:** ageing explains little of the growth; new technology explains most. See [[PP410_L04_Health-Insurance]].
> - **So what:** a later retirement age helps pensions and does little for health spending.

> [!question]- 2026 A1. Baily–Chetty is useful for unemployment insurance but less so for other social insurance. True, false or uncertain? Give an example. (using pensions)
> **Mostly false.**
> - **The logic is general:** the value of smoother consumption against the budget cost of changed behaviour.
> - **Example:** pensions. Left side: how much more early retirees value a krona. Right side: tax from people working longer. Sweden: 0.36 vs 0.15 for the 1998 reform (levels).
> - **What carries over:** the envelope argument and the sufficient-statistics method.
> - **What changes:** the comparison is between two groups of *retirees*, retirement is partly a choice, and under-saving adds an internality.
> - **The true part:** it doesn't cover adverse selection, or how a pension is funded.

> [!question]- Related questions you can now answer better
> - **2024 A2**, correcting a non-rational person vs disturbing a rational one: use Q12, with active and passive savers as the example.
> - **2023 A1**, the link between income and health and redistribution: add section 9.
> - **2024 B1**, benefits for the long-term unemployed: the *same* comparison between groups. Its parts (b) and (c) on who is in the group and on the envelope argument match Q42 and Q29.

### 13.3 A practice long question

> [!question]- [practice] A government wants households to save more for retirement. Option A raises tax relief on pension contributions. Option B raises the default workplace contribution by 2% of pay, with opt-out. (25 marks, 45 minutes)
> **(a) What must be true for either policy to be justified? (5)**
> People would otherwise save too little, *and* the policy raises total saving. Name the first as an internality. Mention that falling spending at retirement is weak evidence for it.
>
> **(b) Compare the effects of A and B on active and passive savers. (10)**
> - Set out the four cells (2.2), then add the evidence.
> - **B:** passive savers save more, provided they cut spending. Active savers offset. Denmark: about 80 per 100 overall.
> - **A:** passive savers don't react, so relief on what they already pay in is a pure transfer. Active savers mostly shift accounts. Denmark: under 1 øre per krone.
> - **Who pays and gains:** A costs tax revenue and favours people already saving. B is paid from the worker's own take-home pay (or lower wages, if the employer pays).
> - Draw panel A.
>
> **(c) How would you estimate how much of B is crowded out? State the identifying assumption. (5)**
> - Event study of people who move between employers with different defaults. Outcome: *total* saving.
> - **Assumption:** the taste for saving doesn't change at the time of the move.
> - **Support:** no pre-trend; mass layoffs. **Data:** all assets, not one account.
>
> **(d) If B raises total saving, does welfare rise? (5)**
> - Only if passive savers were under-saving. Likely, not shown.
> - Small default change: big gains for people far from their best choice, tiny losses for the rest, who can opt out.
> - Risk: a poor household now has less to spend, or borrows. Danish debt didn't rise.
> - **Verdict:** B over A, with opt-out, and check who ends up worse off.

---

## 14. Numbers without a calculator

Calculators aren't allowed, so learn the routines.

### 14.1 Four routines

| Task | Routine | Example |
|---|---|---|
| **Crowd-out** | (rise in total saving) ÷ (rise in automatic contribution) = pass-through. The rest is crowd-out | Contribution up 5, other saving down 1: $4/5=80\%$, crowd-out 20% |
| **Smoothing cost, levels** | $\gamma\times(\text{late}-\text{early})$, both relative to normal retirees | $4\times(1.05-0.95)=0.40$ |
| **Steepen or not** | Compare the smoothing cost with the fiscal gain | $0.40>0.15$, so no |
| **PAYG balance** | $t=\rho\times D$ | $0.5\times0.30=15\%$ |

### 14.2 How the verdict moves with risk aversion [interpretation]

The levels cost is proportional to $\gamma$, so you can rescale the paper's numbers in your head:

| Steepen at | $\gamma=1$ | $\gamma=2$ | $\gamma=4$ |
|---|---|---|---|
| 60 | 0.09 | 0.17 | 0.34 |
| 63 | 0.07 | 0.14 | 0.28 |
| 65 | 0.19 | 0.38 | 0.76 |

Against a fiscal gain of 0.15, steepening passes everywhere except 65 if $\gamma=1$, only at 63 if $\gamma=2$, and nowhere if $\gamma=4$. So, as in Lecture 3, a lot rests on a number that is assumed and not estimated.

### 14.3 What the dependency ratio does to contributions

| Retirees per 100 workers | 20 | 25 | 30 | 35 |
|---|---|---|---|---|
| $t$ if pensions are 40% of wages | 8% | 10% | 12% | 14% |
| $t$ if pensions are 50% of wages | 10% | 12.5% | 15% | 17.5% |

> [!question]- [practice] An employer raises its contribution by 6 points. Workers cut their own pension saving by 0.6 and bank saving by 1.2. Find both pass-through rates.
> - **Pensions:** $5.4/6=90\%$.
> - **Total:** $4.2/6=70\%$. Crowd-out is 30%.

> [!question]- [practice] Early retirees consume 98 and late retirees 103, with normal retirees at 100. The fiscal gain is 0.15. What is the largest $\gamma$ at which steepening is worthwhile?
> The gap is 0.05, so you need $0.05\gamma\le0.15$, i.e. $\gamma\le3$.

---

## 15. Exam traps

1. Calling higher *pension* saving higher *saving*.
2. Saying passive savers *necessarily* save more. In theory it is uncertain; in the data they do.
3. Treating defaults and mandates as the same thing.
4. "Saving rises, so welfare rises", without claiming under-saving.
5. Reading a fall in *spending* as a fall in *consumption*.
6. Mixing up working vs retired (level) with early vs late (slope).
7. Saying early retirees have bigger falls *at* retirement. It is *around* retirement.
8. Forgetting that the gradient is flat between 61 and 65.
9. Assuming every early retiree is poor or ill. Some can simply afford to stop.
10. Mixing up PAYG/funded with DB/DC.
11. Saying funding solves ageing.
12. Calling a pension "progressive" from its formula without asking how long people draw it.
13. Mixing up *claiming* a pension with *retiring*. In Sweden 69% claim at 65 but only about 22% stop work then (K 102 n. 16).
14. Saying a funded system earns more, without mentioning who pays today's pensioners.
15. Treating a higher full pension age as something other than a benefit cut.
16. Mixing up the implicit tax from the *pension* with ordinary income tax. The second is the bigger part of the fiscal gain in Sweden.

---

## 16. Further practice and sources

**Gruber problems worth doing** (G 400–02, paraphrased)
- **12:** should a country borrow to move from PAYG to personal accounts? Tests 11.6.
- **13:** does social security smooth consumption more or less than unemployment insurance? Tests 4.3 and 7.2.
- **17c:** is a new PAYG scheme a "free lunch"? Tests 10.3 and 10.4.
- **18b and 18d:** the pros and cons of cutting pensions for the wealthy, and of a much higher retirement age. Close in style to the exam.

**Web sources (accessed 23 December 2026)**
- State Pension age: https://commonslibrary.parliament.uk/research-briefings/sn06546/ and https://publications.parliament.uk/pa/cm5902/cmselect/cmworpen/76/report.html
- IFS, employment effects of 65 to 66: https://ifs.org.uk/publications/labour-market-effects-increase-state-pension-age-65-66
- IFS, income effects of 65 to 66: https://ifs.org.uk/publications/how-did-increasing-state-pension-age-65-66-affect-household-incomes
- Pensions Commission interim report, May 2026: https://assets.publishing.service.gov.uk/media/6a073f6cf7c2e79c33db903d/Second_Pensions_Commission_Report_standard.pdf
- Budget 2026, triple lock: https://assets.publishing.service.gov.uk/media/6ae20b9039d29f3f9b9b3f55/E03668986_HMT_Budget_2026_TEXT_PRINT__1_.pdf
- Life expectancy at 65 by deprivation: https://www.gov.uk/government/statistics/public-health-outcomes-framework-may-2026-data-update/public-health-outcomes-framework-commentary-may-2026
- US Trustees 2026: https://www.ssa.gov/news/en/press/releases/2026-06-09.html

---

## 17. Self-test

All [practice]. Write short answers before opening section 18.

**1.** People move to firms whose employer contribution is 4 points higher. On average their own pension saving falls by 0.4 points and their bank saving by 0.8. Find pass-through to pensions, pass-through to total saving, and (in the two-type model) the share of passive savers who protect their bank balance.

**2.** Relative to people retiring at the normal age, those who retire before $\tilde r$ consume 0.94 and those after consume 1.04. $\gamma=3$ and the fiscal gain is 0.18. Should the profile be steeper at $\tilde r$? At what $\gamma$ would you change your mind?

**3.** A minister says: "Tax relief works. Contributions to the new subsidised account doubled." Give your reply in three sentences.

**4.** A country moves from a flat pension to notional accounts, and divides each account by *average* life expectancy. Who gains, who loses, and what would you add to the reform?

**5.** Two reforms save the same money. X raises the pension age by one year for everyone. Y cuts pensions by 10% for the wealthiest quarter of retirees. Compare them on insurance, redistribution and behaviour. What do you still need to know?

---

## 18. Self-test answers

> [!success]- 1. Pass-through
> - **Pensions:** $(4-0.4)/4=90\%$.
> - **Total saving:** $(4-0.4-0.8)/4=70\%$. Crowd-out is 30%.
> - **Two-type model:** 90% are passive. Of these, $70/90\approx78\%$ keep the bank balance fixed and cut spending.
>
> **Check the assumption:** some people had no private saving to cut, so they *look* passive. Restrict to people who were already saving.

> [!success]- 2. Steeper or not?
> Smoothing cost $=3\times(1.04-0.94)=0.30>0.18$. **Not steeper.**
>
> Break-even: $\gamma=0.18/0.10=1.8$. Below that, steepen.
>
> **Add:** this uses levels. By drops the cost would probably be lower, so state your view on redistribution.

> [!success]- 3. Tax relief
> "A rise in one account may just be money moved from another, so show me *total* saving. In Denmark, savers who responded to a subsidy change moved almost all the money between accounts, and total saving changed by less than 1 øre per krone of subsidy. Most of the relief also goes to people who would have saved anyway."

> [!success]- 4. Notional accounts
> - **Gain:** people with long careers, high earnings and long lives. Reward for working longer rises.
> - **Lose:** people with short or interrupted careers, anyone forced out early, and people with short lives, who are averaged with longer-lived people.
> - **Add:** a minimum pension, good disability insurance, and credits for time out of work.
>
> **Note:** it is still pay-as-you-go, so it doesn't build a fund. Linking to life expectancy handles longer lives, not low birth rates.

> [!success]- 5. Pension age vs wealth targeting
>
> | | X: age up for all | Y: cut for wealthiest quarter |
> |---|---|---|
> | Insurance | Hurts people who can't work | Little lost: the wealthy fall least |
> | Redistribution | Regressive in proportion to remaining life | Progressive |
> | Behaviour | More work: extra revenue | May discourage saving, or encourage hiding assets |
>
> On smoothing, Y is clearly better. **Still need:** how much saving falls under Y, and how many people under X would keep working. If savers are mostly passive the first may be small, but that isn't established for a wealth test.
