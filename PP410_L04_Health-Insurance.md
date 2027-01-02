# PP410 Topic 4: Health Insurance

> **Sources:** Lecture 4 slides (cited as "s."), the second half of the 20 Oct lecture and the 27 Oct lecture (cited by date), Einav, Finkelstein & Cullen 2010 ("EFC"), Finkelstein & McGarry 2006 ("FM") and Newhouse 1992 ("N"), all cited by page, Problem Set 4 solution ("PS4"), Gruber ch. 15 ("Gruber", textbook pages), Barr ch. 4, exam papers 2023–2026.
> **How to use it:** sections 4 to 13 open with plain notes and end with questions. Read the notes, close them, then do the questions. Every question is folded, so answer aloud before opening it.
> **Labels:** [interpretation] = my derivation or inference, not in the sources. [outside] = not in the PP410 materials. [practice] = written for this note, not a past-paper question. [beyond syllabus] = don't revise it for the exam. [Gruber] = from Gruber chapter 15, cited by textbook page.
> **Short on time?** Read the notes in 5 to 7, do Q4, Q5, Q7, Q12, Q13, Q14, Q19, Q20, Q21, Q25, Q27, Q30, Q33, Q38, Q43 and Q45, then section 14.2.

**The topic in one sentence:** what it costs to insure someone depends on who buys, so a competitive insurer charging one price covers *average* cost when efficiency needs *marginal* cost; the gap between the two is the market failure, and it also limits what policy can gain.

---

## 0. What this topic is worth

**Health has been in all four papers from 2023 to 2026.** Selection was a full 25-mark question in 2024 and 2026.

| Theme | Where it has appeared |
|---|---|
| Which way is the market selected? | 2024 B2a, 2025 A3, 2026 B2c |
| The diagram and the welfare cost of selection | 2023 A4, 2024 B2b–d, **2026 B2a** |
| Mandate vs subsidy | 2024 B2e, 2026 B2b |
| Health inequality and equity | 2023 A1, 2026 A2, 2026 B2d |
| Why health spending rises | 2023 A3 (shared with Topic 5) |
| Baily–Chetty beyond unemployment | 2026 A1 (shared with Topic 3) |

The format has been the same each year: five of six short questions (10 marks each), two of three long ones (25 each), 3 hours plus 15 minutes' reading, **no calculator**. That is 1.8 minutes a mark: 18 minutes for a short question, 45 for a long one.

Both long questions were built on the diagram in section 2.3. No question has named Newhouse, Finkelstein & McGarry or the chronic disease index, although 2023 A3 and 2026 A2 are hard to answer without them. That describes four papers; it isn't a forecast.

---

## 1. PP440 and Topic 3 → Topic 4 bridge

**You already have:** supply and demand, consumer surplus and risk aversion from micro; the insurance–incentives trade-off, moral hazard and "sufficient statistics" from Topic 3.

**Topic 4 adds:**
1. A cost curve that depends on *who* buys.
2. A second information problem, adverse selection, with its own welfare triangle.
3. Health as an outcome in its own right, unequal even where everyone is insured.

**Three habits to drop:**

| Habit | What Topic 4 says |
|---|---|
| Draw supply separately from demand | You can't. Demand decides who buys, and who buys decides cost (20 Oct) |
| The competitive equilibrium is efficient | Here competition gives $p=AC$; efficiency needs $p=MC$ (s.9) |
| Market failure, so intervene | Compare the gain with the cost of the fix. In EFC both standard fixes *lower* welfare (s.12) |

---

## 2. The model on one page

### 2.1 Notation

| Symbol | Meaning | Elsewhere |
|---|---|---|
| $v_i$ | Willingness to pay for insurance | $\pi(\zeta_i)$ in EFC |
| $\pi_i$ | Expected claims, i.e. cost to the insurer | $c(\zeta_i)$ in EFC |
| $r_i$ | Preference term, e.g. risk aversion | Not separated in EFC |
| $p$ | The one price everyone faces | Same |
| $Q$ | Share of the market insured | $D(p)$ |
| $\lambda$ | Social cost of raising £1 of tax, about 0.3 | Same in EFC |

**Watch out:** $\pi$ is *risk* on the slides and *willingness to pay* in EFC. In Topic 3, $\pi(e)$ is a job-finding probability. Define your letters.

### 2.2 Equilibrium and efficiency

$$v_i=\pi_i+r_i \qquad \text{buy if } v_i\ge p$$

$$AC(p)=E(\pi\mid v\ge p)\qquad MC(p)=E(\pi\mid v=p)$$

$$\text{Equilibrium: } p^c=AC(p^c)\qquad\text{Efficiency: } p^*=MC(p^*)$$

### 2.3 The two diagrams

![[PP410_L04_EFC-diagrams.png]]

| Point | Where it is, in both panels |
|---|---|
| A, B | Vertical intercepts of demand and of the cost curves |
| **C** | Demand meets $AC$: the **equilibrium** |
| **D** | $MC$ at the equilibrium quantity |
| **E** | Demand meets $MC$: the **efficient** point |
| G, H | $MC$ and demand when everyone is insured |

### 2.4 Areas and policy

| Area or formula | Meaning |
|---|---|
| ABE | Maximum surplus |
| **CDE** | Welfare cost of selection (slides write *CED*) |
| **EGH** | Loss from insuring people who value cover below its cost |
| $\Delta W_{\text{mandate}}=CDE-EGH$ | s.11 |
| $\Delta W_{\text{subsidy}}=CDE-\lambda(P_{eqm}-P_{eff})Q_{eff}$ | s.11, EFC p. 917 |

These are for **adverse** selection. Under advantageous selection both policies move the wrong way (Q19).

### 2.5 What the framework assumes

1. One fixed contract; only its price adjusts.
2. One price for everyone.
3. Choices reveal true value.
4. Competitive insurers.
5. No income effects.

---

## 3. Definitions

Cover the right-hand column and define each term aloud.

| Term | Definition |
|---|---|
| Asymmetric information | Buyers know their risk and the insurer doesn't, *or isn't allowed to price on it* |
| Adverse selection | Those who value insurance most cost **most** to insure: $MC$ falls as $Q$ rises |
| Advantageous selection | Those who value insurance most cost **least**: $MC$ rises with $Q$ |
| Moral hazard | Being covered changes behaviour and raises expected cost |
| Hidden knowledge / hidden action | Barr's labels for the source of adverse selection / moral hazard |
| Unravelling | Low risks leave, the premium rises, more leave, until the market disappears |
| Incomplete market | A risk nobody can insure, e.g. being born with a high-cost condition |
| Uncompensated care | Treatment of uninsured people that others end up paying for |
| Mandate | Everyone must buy |
| Community rating [outside] | Everyone pays the same premium whatever their risk |
| Deductible | What you pay yourself before cover starts |
| Coinsurance rate | The share of each bill you pay |
| Flat-of-the-curve medicine | Extra spending that brings little or no extra health |
| Chronic disease index (CDI) | Your chronic conditions, weighted by how strongly each predicts death at age 70 |

---

## 4. What health insurance does, and why governments step in

### 4.1 What insurance is for

Illness is unpredictable and treatment can cost more than most people have. Insurance collects a premium from everyone and pays the bills of those who fall ill. It moves money from the state where you are well to the state where you are ill, exactly as unemployment insurance does for job loss.

A risk-averse person will pay **more** than their expected bills for this. Someone with a 1 in 100 chance of a £20,000 operation has expected bills of £200, but might pay £250 to remove the risk. The extra £50 is the value of insurance itself. It is the $r$ in $v=\pi+r$. [practice]

### 4.2 How it differs from unemployment insurance (s.4, 20 Oct)

| | Unemployment insurance | Health insurance |
|---|---|---|
| **Players** | Worker and government | Patient, insurer and doctor |
| **What is paid** | Cash | *Treatment* |
| **Who decides how much** | The worker, through search | Often the doctor |
| **Private market** | Almost none | Large in the US; a top-up elsewhere |
| **Problem the lectures focus on** | Moral hazard | Adverse selection |

Two consequences follow. Because insurance pays for *treatment* and not for being ill, you must also ask whether treatment improves health. And because public and private cover coexist, government must regulate the mix. The lecturer puts private cover at around 10% of people in the UK and 20% in Sweden. When the public system rations by waiting time, demand for private care grows (20 Oct).

### 4.3 The efficiency reasons to intervene (s.6)

**Adverse selection.** People know more about their health than insurers do. Sicker people are keener to buy, which raises the premium and drives healthier people out. This is the core of the week.

**Externality.** In the US, emergency departments must treat uninsured patients, who may never pay the bill. Some people therefore skip insurance and leave the cost to others.

**Internality.** People misjudge their risks and the value of cover. They also under-weight the future cost of smoking, drinking and sugar.

**Doctors know more than patients.** That opens the door to over-treatment, which is why doctors are licensed and their pay is regulated.

**A missing market.** Some people are born with conditions that make them expensive to insure. They would have liked to insure against that before birth, but no such contract can exist.

Separately there is an **equity** reason: society may care about unequal health for its own sake. About 50 million Americans were uninsured before the Affordable Care Act (20 Oct).

### 4.4 A fairness rule can create a selection problem [interpretation]

Suppose government bans insurers from charging sick people more. That repairs the missing market and is fairer. But risk is now unpriced, and healthy people can walk away from a premium that is too high for *them*.

So a rule made for **equity** creates an **efficiency** problem, which then needs a mandate or a subsidy. This also answers a common objection. Insurers today may hold better data than patients, but what matters is whether risk is **priced**, not whether it is known.

### 4.5 Notes: employer insurance, the tax subsidy and the uninsured (Gruber p. 441–450)

**Where Americans get cover.** In 2013 about 201m people (64%) had private insurance, most through an employer (169m) and only 34.5m by buying directly. Medicare covered 49m, Medicaid 54m and 42m were uninsured, with some overlap between groups (Table 15-1).

**Why employers provide it, reason 1: risk pooling.** An insurer wants a large group whose total claims it can predict. Two things make a group predictable:
- **No adverse selection inside the group.** People rarely pick a job because of their health, so a firm's workers look like the average for their age and sex.
- **Group size.** The law of large numbers makes the average cost steadier as the group grows. Fixed administration costs are also spread thinner.

So 98% of firms with over 200 employees offer cover, against 44% of firms with under 10. Individuals are the opposite case: people who come to an insurer on their own may be doing so because they are sick.

**Connection to Alcoa [interpretation].** This is why a single employer is a gentle setting for studying selection. Nobody chose Alcoa for its health plan, so the selection EFC measure is about *which plan* people pick inside the firm, not whether they join.

**Reason 2: the tax subsidy.** Wages are taxed, but compensation paid as employer-provided insurance is not.

| | Jim | Peter |
|---|---|---|
| Marginal product | \$30,000 | \$30,000 |
| Insurance | Buys alone for \$4,000 | Through employer, costs \$5,000, wage falls to \$25,000 |
| After tax at 33% | \$20,000 | \$16,666 |
| After insurance | \$16,000 | \$16,666 |

Peter ends up \$666 better off even though his cover costs \$1,000 more. The subsidy goes to *employees*, not to employers (Table 15-2).

**Before the ACA, the individual market worked badly.** Insurers excluded pre-existing conditions, charged the sick many multiples of the healthy and raised rates over time. People weren't really insured against past or future illness. The ACA banned exclusions and sickness pricing, and added a mandate and subsidies. The individual market grew by 6.7m in 2014 (p. 445–446).

**Five reasons people are uninsured (p. 447–448)**
1. Administration costs, about 15% of premiums. Someone with low risk aversion may skip cover that isn't fairly priced.
2. Adverse selection raising the price.
3. *Implicit insurance*: hospitals must treat emergencies, and unpaid bills become uncompensated care.
4. They can't afford it.
5. Mistakes: underestimating risk, or self-control problems.

**Why we care about the uninsured (p. 448–449)**
- **Physical externality:** less vaccination and treatment of contagious disease.
- **Financial externality:** over \$50bn of uncompensated care in 2013, passed on to other patients as higher prices.
- **Inefficient care:** using the emergency room for minor illness.
- **Paternalism and equity:** mistakes in valuing cover, and a view that health care is a basic right.
- **Job lock** (next).

**Job lock.** Someone may stay in a worse-matched job to keep their insurance. Naive comparisons of mobility between insured and uninsured workers are biased, because people with insurance may be sicker or in "better jobs". The credible designs are quasi-experiments. One is difference-in-differences, comparing workers with and without spousal cover. The other uses state laws, and later the federal COBRA law, that let workers keep employer cover after leaving. Madrian (1994) found cover cuts mobility by up to 25% (p. 449–450). This connects to PP419 (difference-in-differences).

### 4.6 Questions

> [!question]- Q1. List the reasons for government intervention and match each to a policy. (s.6)
>
> | Reason | What goes wrong | Policy |
> |---|---|---|
> | Patient knows more than insurer | Adverse selection | Subsidy, mandate |
> | Externality | The uninsured rely on care others pay for, so they under-insure | Subsidise or provide insurance |
> | Internality | Misjudged risk; unhealthy habits | Provide insurance; sin taxes |
> | Doctor knows more than patient | Over-treatment | Licensing, regulated pay |
> | Incomplete market | No insurance before birth against being high-risk | Ban pricing on pre-existing conditions |
> | Equity | Health inequality may enter social welfare directly | Equal access, redistribution |

> [!question]- Q2. An insurer refuses someone with a known genetic condition. Is that adverse selection?
> No. The insurer *has* the information. The failure is an **incomplete market**: nobody could insure against being born high-risk.
>
> **The trade-off to remember [interpretation]:** banning pricing on health fixes this, but it leaves risk unpriced, which **creates** adverse selection. That is why such bans usually come with a mandate or a subsidy.

---

## 5. Adverse selection: building the model

### 5.1 Why you can't draw supply on its own

The cost of a can of lemonade doesn't depend on who drinks it. The cost of an insurance policy does. So demand decides *who* buys, and who buys decides *cost* (20 Oct).

Person $i$ values cover at $v_i=\pi_i+r_i$: expected claims plus a preference for being insured. The insurer pays only $\pi_i$. Everything this week follows from how $v$ and $\pi$ move together.

The insurer charges everyone the same price, either because it can't see $\pi_i$ or because the law forbids using it. The analysis is the same.

### 5.2 A market with five people

**Example [practice].** Rank people from the highest value to the lowest. $AC$ is the average cost of everyone down to that row.

| Person | Value $v$ | Cost $\pi$, i.e. $MC$ | $AC$ so far | Worth insuring? |
|---|---|---|---|---|
| 1 | 100 | 85 | 85 | Yes, +15 |
| 2 | 80 | 65 | 75 | Yes, +15 |
| 3 | 60 | 50 | 66.7 | Yes, +10 |
| 4 | 45 | 40 | 60 | Yes, +5 |
| 5 | 20 | 30 | 54 | No, −10 |

![[PP410_L04_five-person-market.png]]

- **Efficient:** insure persons 1 to 4. Each values cover above their own cost.
- **Market:** the price is 75, and only persons 1 and 2 buy. The insurer just breaks even.
- **Why it stops there:** to attract person 3 the price must fall to 60. Then all three pay 60 but cost 66.7 on average, so the insurer loses money.
- **The loss:** $10+5=15$, the gains persons 3 and 4 never get.

Person 3 isn't a bad risk. They cost 50 and would pay 60. They are shut out because the price reflects persons 1 and 2.

### 5.3 From the table to the curves

With many people the columns become curves: value is **demand**, cost is **$MC$**, and the running average is **$AC$**.

- **$MC$ slopes down,** because people who value cover less are, on average, healthier.
- **$AC$ slopes down more slowly.** It still includes the expensive people who joined first, so it lies above $MC$.

Each new buyer is cheaper than the average, so they pull it down, but never all the way to their own cost:

$$\frac{dAC}{dQ}=\frac{MC-AC}{Q}$$

**Straight lines.** If $AC=a-bQ$, total cost is $aQ-bQ^2$ and its slope is $MC=a-2bQ$. **Same intercept, twice the slope.** This is the one piece of algebra worth memorising.

### 5.4 Where the market stops, and where it should

**Equilibrium: demand meets $AC$.** Above it, insurers earn profits and a rival undercuts. Below it, they make losses.

**Efficiency: demand meets $MC$.** Keep going as long as the next person values cover above what *they* cost.

Since $AC>MC$, the market stops too early. The insurer isn't being foolish. It would gladly sell to person 3 at 55, but one price for all means cutting it for persons 1 and 2 as well.

The lost gains are the triangle **CDE**. Its height at the left, CD, is the gain from the *first* person shut out. The gain shrinks to zero at E.

### 5.5 How bad can it get?

**Example [practice].** Now let everyone value cover above their own cost. Values are 100, 80, 60, 45, 30 and costs are 95, 72, 50, 36, 22. All five should be insured. Start by charging the overall average.

| Round | Premium | Who still wants it |
|---|---|---|
| 1 | 55 | Persons 1, 2, 3 |
| 2 | 72 | Persons 1, 2 |
| 3 | 84 | Person 1 |
| 4 | 95 | Person 1 |

This is **unravelling**. Each time healthier people leave, the premium rises and drives out the next. Four of five good trades are lost.

**What decides the damage** is how closely value tracks cost.
- If people differ mainly in **risk**, the cost curves are steep and the loss can be large.
- If they differ mainly in **preferences**, keen and reluctant buyers cost about the same. $AC$ and $MC$ stay close, and the loss is small.

So unpriced risk is necessary for a problem, but it isn't enough.

### 5.6 What the diagram relies on

| Assumption | How it can fail | What happens |
|---|---|---|
| Contracts are fixed; only price moves | Insurers offer thin plans to attract healthy people (Rothschild & Stiglitz) | CDE misses the loss from distorted plans |
| Choices reveal true value | People misjudge their risk | Demand is no longer true benefit |
| Insurer's cost = society's cost | Unpaid emergency bills; extra care billed to another insurer | $MC$ must be adjusted for the externality (EFC p. 886) |
| Competition is perfect | A dominant insurer | Price is above $AC$, so the loss is larger |
| One price for all | Pricing by group | Each group needs its own diagram |
| Income effects are small | Premiums are large relative to income | The areas are only approximate |

The first row is the difference between two classic papers. **Akerlof** fixes the contract and asks *who* buys. **Rothschild and Stiglitz** let insurers also choose *how much* cover to sell. This week follows Akerlof.

### 5.7 Questions

> [!question]- Q3. Derive demand, $MC$ and $AC$ from a ranking of 100 people.
> 1. **Demand:** line people up from highest to lowest $v$. Lowering $p$ adds the next person.
> 2. **$MC$:** above each person, plot what *they* cost. If high-$v$ people are sicker, it slopes down.
> 3. **$AC$:** at each $Q$, average the costs of everyone so far.
>
> $AC$ and $MC$ start at the same height, because with one buyer the average *is* the marginal.

> [!question]- Q4. Why is $AC$ above $MC$ under adverse selection? Give the shortcut for straight lines.
> $$\frac{dAC}{dQ}=\frac{MC-AC}{Q}$$
> $AC$ falls exactly when $MC<AC$. Each new buyer is cheaper than the average, so they pull it down, but never all the way to their own cost.
>
> **Straight lines:** if $AC=a-bQ$, then $MC=a-2bQ$. **Same intercept, twice the slope.**

> [!question]- Q5. Why does competition push price to $AC$ and not to $MC$?
> - $p>AC$: profit, so a rival undercuts and takes the market.
> - $p<AC$: a loss, so the insurer raises its price.
>
> An insurer would gladly cover the next person at a price between their cost and their value. But it must charge **one price to all**, so cutting it for the marginal buyer cuts it for everyone, and revenue falls below cost (20 Oct).

> [!question]- Q6. Who is inefficiently uninsured? Describe them in words.
> The people between $Q_{eqm}$ and $Q_{eff}$. They value cover above what it costs to insure **them**, but below the average cost of **current buyers**. The sum of those lost gains is CDE.

> [!question]- Q7. Draw the adverse selection diagram from memory. What are the four things a marker looks for?
> 1. Axes: price and cost (vertical), share insured (horizontal).
> 2. Demand steepest; $AC$ falling gently; $MC$ falling faster from the **same intercept** as $AC$.
> 3. Both quantities marked, with $Q_{eqm}<Q_{eff}$.
> 4. CDE shaded: its **base** is the vertical gap at $Q_{eqm}$, its **tip** is at $Q_{eff}$.
>
> Check against 2.3. The list is [interpretation]; no official marking scheme is available.

> [!question]- Q8. If everyone is risk averse, why might $MC$ still cross demand?
> With $r_i>0$ for everyone, $v_i>\pi_i$ and universal cover is efficient. The curves can still cross because of **administrative costs, moral hazard or tastes for other plan features** (EFC p. 884 n. 5), or because people **misjudge their risk** (20 Oct).
>
> **Why it matters:** if they never cross, EGH is zero and a mandate has no efficiency cost.

> [!question]- Q9. What is unravelling, and does the market vanish completely?
> **Story:** the premium reflects the average buyer → the healthiest leave → average cost rises → the premium rises → more leave.
>
> **Diagram:** demand crosses $AC$ far to the left, so only a few, very sick people are covered.
>
> **Does it vanish? [interpretation]** Only if $AC$ lies above demand at *every* $Q$. If the sickest people value cover above their own cost, a few of them always buy. Administrative costs can remove even that margin.

> [!question]- Q10. Can risk differ, go unpriced, and still cause no welfare loss? [interpretation]
> Yes, in two ways:
> 1. **Everyone buys anyway:** even the lowest $v$ is above $AC$ at $Q=1$.
> 2. **Preferences offset risk:** $MC$ is flat, so $AC=MC$ (Q18).
>
> Unpriced risk is **necessary but not sufficient**.

---

## 6. Policy: subsidy or mandate?

### 6.1 A price tool and a quantity tool

The problem is that some people who should be insured are not. As with externalities in Topic 2, government can act on the price or on the quantity (27 Oct).

**Subsidy.** Lower what buyers pay until people between $Q_{eqm}$ and $Q_{eff}$ join. Government can't pay only the *new* buyers, so everyone who buys gets the money. Most of it is a transfer, not a loss. What society loses is the distortion from raising the tax, about 30p per £1.

**Mandate.** Require everyone to buy. This brings in those who should be insured, but also forces in those who value cover below its cost. Government can't exempt them, because it can't pick them out any better than an insurer can. That is why the lecturer calls it **blunt**.

### 6.2 Both tools on the five people

**Example [practice].**
- **Mandate:** gain 15 from persons 3 and 4, lose 10 on person 5. Net **+5**.
- **Subsidy:** buyers must face 45 in place of 75. That is 30 each for four people, a bill of 120, so the social cost is $0.3\times120=36$. Net $15-36=$ **−21**.

Here the mandate wins. In EFC's data both lose. **Theory tells you what to compare, not which side wins.**

**Who pays for the mandate?** The break-even premium is now 54.

| Person | Before | After | Change |
|---|---|---|---|
| 1, 2 | Pay 75 | Pay 54 | +21 each |
| 3 | Uninsured | Pays 54 for cover worth 60 | +6 |
| 4 | Uninsured | Pays 54 for cover worth 45 | −9 |
| 5 | Uninsured | Pays 54 for cover worth 20 | −34 |

The changes add up to +5. Total surplus rises, but persons 4 and 5 lose, so it is **not a Pareto improvement**. Note person 4: insuring them is efficient, yet they are worse off, because they pay the average cost of sicker people.

### 6.3 When does each work best?

**Mandate: when nearly everyone should be insured.** With straight lines there is a quick test. It raises welfare only if the gap from $Q_{eqm}$ to $Q_{eff}$ is wider than the gap from $Q_{eff}$ to everyone [interpretation].

**Subsidy: when few people are insured already,** so that little goes to people who would have bought anyway, and when taxes are cheap to raise.

**A small subsidy can pass when a full one fails.** The first people drawn in have the largest gap between value and cost. Each further person adds less, while the bill keeps growing.

**Equity can change the ranking.** One premium for all moves money from healthy to sick people. If sick people are also poorer, that is progressive.

### 6.4 What about letting insurers see more?

If insurers could price each person's risk exactly, selection would vanish and the market would be efficient. Sick people would then pay far more, and the missing market would be back.

Pricing on *some* traits isn't a halfway house. When EFC let price vary by family size, the welfare cost **rose** from \$9.55 to \$12.92, because selection remained inside each group (p. 916–917).

### 6.5 Questions

> [!question]- Q11. How does a subsidy help, and what does it really cost?
> It lowers the price buyers face, so people between $Q_{eqm}$ and $Q_{eff}$ join. The most it can gain is CDE.
>
> It goes to **every** buyer, not only the new ones. Most of that is a *transfer*; the social cost is the distortion from raising the tax, $\lambda$ times the bill.
>
> **[beyond syllabus, interpretation]** As healthier people join, insurers cut their own price to $AC(Q_{eff})$, so the subsidy needed per head is only $AC(Q_{eff})-P_{eff}$. Use the course formula and offer this as an evaluation point.

> [!question]- Q12. Compare the two on efficiency, public money, choice and losers.
>
> | | Subsidy | Mandate |
> |---|---|---|
> | Type | Price | Quantity |
> | Gain | Up to CDE | CDE |
> | Loss | $\lambda\times$ subsidy bill | EGH |
> | Public money | Needed | Not in itself |
> | Choice | Kept | Removed |
> | Who loses | Taxpayers, including the uninsured | People forced to pay more than they value |
> | Looks better when | Few already insured, $\lambda$ small | $Q_{eff}$ close to 1 |
>
> **Neither is a Pareto improvement.** Total surplus may rise, but someone loses.

> [!question]- Q13. Give a one-line test for whether a mandate beats the market. [interpretation]
> With straight lines, CDE and EGH are similar triangles, so
> $$\frac{EGH}{CDE}=\left(\frac{1-Q_{eff}}{Q_{eff}-Q_{eqm}}\right)^2$$
> A mandate wins only if $Q_{eff}-Q_{eqm}>1-Q_{eff}$.
>
> **Check on EFC:** $(0.244/0.139)^2\approx3.1$, matching their "about three times".

> [!question]- Q14. Demand is $P=160-150Q$ and $AC=120-50Q$. Find the equilibrium, the efficient point, CDE and EGH. Mandate, subsidy or neither? [practice]
> This is the left-hand panel in 2.3.
>
> | Step | Working | Result |
> |---|---|---|
> | $MC$ | Same intercept, twice the slope | $120-100Q$ |
> | Equilibrium | $160-150Q=120-50Q$ | $Q=0.4,\;P=100$ |
> | Efficient | $160-150Q=120-100Q$ | $Q=0.8,\;P=40$ |
> | CDE | $\tfrac12(0.4)(100-80)$ | $4$ |
> | EGH | $\tfrac12(0.2)(20-10)$ | $1$ |
> | Mandate | $4-1$ | $+3$ |
> | Subsidy to reach E | $4-0.3(60)(0.8)$ | $-10.4$ |
>
> **Mandate.** EFC found that both lose. The ranking is **empirical, not theoretical**.

> [!question]- Q15. The full subsidy fails. Should there be no subsidy at all?
> Not necessarily. Test the **first pound** at C (EFC p. 918 n. 26):
> - **Gain:** gap CD × new buyers per £1. Here $20\times\tfrac1{150}=0.13$.
> - **Cost:** $\lambda$ × existing buyers. Here $0.3\times0.4=0.12$.
>
> A small subsidy just passes. The gap shrinks as cover expands, so the best subsidy stops short of $Q_{eff}$. At Alcoa even the first dollar failed: $0.096<0.185$.

> [!question]- Q16. In the worked example, a mandate is priced to break even. Who gains and who loses? [interpretation]
> $AC(1)=70$, so the premium falls from £100 to £70.
> - **Gain:** everyone already insured, and anyone else with $v>70$.
> - **Lose:** people with $v<70$, i.e. $Q>0.6$. That is **40%** of the market.
>
> If high-risk people also tend to be poorer, this transfer is progressive.

---

## 7. Advantageous selection

### 7.1 When the safest people buy most

If risk drives demand, insured people should claim more. In some markets they don't. In the raw data, people with long-term care insurance are *less* likely to enter a nursing home. People with card-theft insurance are less likely to have a card stolen (27 Oct).

The reason is the second part of $v=\pi+r$. If people with a strong taste for insurance (high $r$) also tend to be low risk (low $\pi$), the keenest buyers can be the cheapest.

| Why taste and safety go together | Example |
|---|---|
| **Income** | Richer people buy more cover and are healthier |
| **Caution** | People who wear seat belts also insure |
| **Attention** | People who worry about card fraud also guard their card |

### 7.2 The same market, turned upside down

**Example [practice].**

| Person | Value $v$ | Cost $MC$ | $AC$ so far | Worth insuring? |
|---|---|---|---|---|
| 1 | 90 | 20 | 20 | Yes, +70 |
| 2 | 75 | 35 | 27.5 | Yes, +40 |
| 3 | 60 | 50 | 35 | Yes, +10 |
| 4 | 50 | 65 | 42.5 | **No, −15** |
| 5 | 35 | 80 | 50 | No, −45 |

The price settles at 42.5, and persons 1 to 4 buy. But person 4 costs 65 and values cover at only 50. They buy because persons 1 to 3 hold the average down.

So $MC$ slopes **up**, $AC$ lies **below** it, the price is too **low**, and there is **too much insurance**.

### 7.3 Policy goes into reverse

- A **mandate** adds person 5 and loses another 45.
- A **subsidy** pushes the same way.
- A **tax** that raises the price to, say, 55 removes person 4 and gains 15.

"Health risks differ and insurers can't see them" therefore doesn't tell you how the market fails. You must find out which way the cost curve slopes.

This is a verdict on *selection* only. Misjudged risk, unpaid bills or equity could still justify wider cover.

### 7.4 How to find out which case you are in

**Compare insured with uninsured people.** This is the usual test, and it can mislead twice:
1. Insured people may claim more *because* they are insured. That is moral hazard, not selection.
2. A zero gap may hide two kinds of private information that cancel out.

**Compare buyers of the *same* plan at different prices.** If a higher price leaves costlier buyers, selection is adverse. Everyone has identical cover, so moral hazard can't explain the change. The catch is that prices must vary for reasons unrelated to health.

**Example [practice].** A plan's price rises from £50 to £70. The share buying falls from 60% to 40%, and buyers' average claims rise from £55 to £62. The people who left cost $(0.6\times55-0.4\times62)/0.2=£41$ on average. Cheaper people left, so selection is **adverse**.

### 7.5 Questions

> [!question]- Q17. Redraw the diagram for advantageous selection. What flips?
> See the right-hand panel in 2.3: demand $140-100Q$, $AC=20+50Q$, $MC=20+100Q$.
> - Both cost curves slope **up**, and $MC$ is **above** $AC$.
> - $Q_{eqm}=0.8$ at £60; $Q_{eff}=0.6$ at £80. **Over-insurance.**
> - CDE $=\tfrac12(0.2)(40)=4$: people whose cost exceeds their value.
>
> **Intuition:** cheap, keen buyers hold the average down, so the price is too low (27 Oct; EFC p. 889).

> [!question]- Q18. How strong must the link between risk and preferences be? [beyond syllabus, interpretation]
> With $v=\pi+r$, cost rises with value when
> $$\mathrm{Cov}(\pi,v)=\mathrm{Var}(\pi)+\mathrm{Cov}(\pi,r)>0$$
> So selection is advantageous only if $\mathrm{Cov}(\pi,r)<-\mathrm{Var}(\pi)$. A negative correlation is **necessary but not enough**: it must outweigh the direct effect of risk. (Exact when $E(\pi\mid v)$ is linear.)

> [!question]- Q19. How does the policy advice change?
> **It reverses.** There is already too much insurance.
> - **Subsidy:** makes it worse.
> - **Mandate:** *always* makes it worse. In the example the loss rises from 4 to $\tfrac12(0.4)(80)=16$.
> - **Efficient response:** a higher price, e.g. a **tax**.
>
> This is the efficiency verdict on *selection* only. Misjudged risk, uncompensated care or equity could still justify wider cover.

> [!question]- Q20. Compare the positive-correlation test with the cost-curve test.
>
> | | Positive correlation | Cost curve (EFC) |
> |---|---|---|
> | Compares | Insured vs less insured | Buyers of the *same* plan at different prices |
> | Needs price variation? | No | **Yes** |
> | Separates selection from moral hazard? | **No:** both give a positive sign | **Yes:** cover is held fixed |
> | Can preferences hide private information? | Yes | Yes: it shows *net* selection |
> | Gives the welfare cost? | No | Yes, together with demand |
>
> **FM's alternative:** find a trait the insurer doesn't use that predicts both cover and risk. If one exists, information is asymmetric (p. 952).

---

## 8. Moral hazard

### 8.1 Too much care

**Example [practice].** A scan costs £200 and is worth £60 to you. Uninsured, you skip it. With cover that leaves you paying 20%, it costs you £40, so you have it. Society spends £200 to create £60 of value and loses £140.

![[PP410_L04_moral-hazard.png]]

The efficient amount of care, $M^*$, is where its benefit equals its full cost $P$. The insured patient stops where benefit equals what *they* pay, $cP$. Every unit in between is worth less than it costs. [Gruber p. 452–453]

You aren't being dishonest. You are responding sensibly to the price you face, like the job seeker in Topic 3 who ignores the public budget.

### 8.2 Doctors respond too

The doctor doesn't pay either. Barr calls this the **third-party payment problem**: neither person in the room bears the cost. A doctor paid per treatment, or worried about being sued, has reasons to do more.

So payment rules matter as much as patient charges. In 1983 US Medicare stopped paying hospitals roughly what each stay cost and began paying a fixed sum per admission. An extra day then brought in nothing, and lengths of stay fell (Newhouse p. 14).

### 8.3 How it differs from adverse selection

Adverse selection is about *who* signs up. Moral hazard is about *what people do* once covered. The first gives too little **insurance**; the second gives too much **care**. They are triangles in two different markets.

The role of government differs too. It can fix who is in the pool, because it can compel and tax. It can't see whether a scan was worthwhile any better than an insurer can. So EFC take moral hazard as given and study selection on top of it (p. 891).

### 8.4 Why not remove it?

You could, by making patients pay in full. Then there would be no insurance. As in Topic 3, every design trades protection against incentives:

$$\underbrace{\gamma\,\frac{\Delta c}{c}}_{\text{value of protection when ill}}\approx\underbrace{\varepsilon}_{\text{cost of extra care}}$$

**How big is the right side?** The RAND experiment assigned people to plans at random. Full cover raised spending by 40–50% compared with a large deductible, with no measurable gain in average health (Newhouse p. 5). Gruber's version: free care used about one-third more than 95% coinsurance, an elasticity of about $-0.2$ (p. 455). The two compare different plans.

That suggests some cost-sharing is cheap in health terms. But it is an *average*. Gruber reports that low-income patients with high blood pressure did worse under copayments, so charges aren't harmless for the poorest or sickest (p. 458). More in 8.5.

### 8.5 Notes: what Gruber adds (p. 451–466)

**Gruber's version of the moral hazard diagram (Figure 15-6, p. 452–453).** A doctor's visit costs \$100 to provide. Demand is the benefit of each visit. Without insurance, the patient chooses the number of visits where benefit equals \$100. With a \$10 copayment, they go until benefit falls to \$10. The triangle between is the deadweight loss. It is the same picture as the diagram in 8.1, with $P=100$ and $cP=10$. The gain from the copayment is consumption smoothing: paying \$10 instead of \$100 each visit.

**Why first-dollar coverage is a poor deal (p. 451–452, 458).** Insurance is valuable for large, unpredictable costs, and close to worthless for small, predictable ones, for two reasons:
- **Small risks barely matter to a risk-averse person.** Gruber's example: a 1% chance of a \$100 bill gives the same expected utility with or without cover, to three significant figures, because small changes in income hardly change marginal utility.
- **Small costs can be self-insured.** You can save for a check-up, but not for a heart attack.

First-dollar coverage still carries the full moral hazard cost. So the best plan has patients pay a large share within an affordable range and covers large costs in full. Feldstein's "Major Risk Insurance" is the example: 50% coinsurance until spending reaches 10% of income, then nothing. This is the Baily–Chetty logic for health, with a tiny benefit side for minor care and a large one for catastrophic care.

**What RAND found (p. 455, 458).** People were randomly assigned to plans with coinsurance from 0% to 95%, with a \$1,000 out-of-pocket maximum for everyone.
1. **Price matters.** Free care used about one-third more care than 95% coinsurance, an elasticity of about $-0.2$. A 10% price rise means 2% less care.
2. **No average health gain from the extra care:** "flat of the curve".
3. **But some patients lost.** Low-income people with high blood pressure had dangerous rises when they faced copayments. Later studies find that for the chronically ill, higher copayments can *raise* total cost through more hospital stays.

So the case is for **targeted** cost-sharing, called value-based insurance design: low or no copayments for care that clearly works. RAND doesn't show that insurance has no value, because everyone was fully covered beyond \$1,000.

**A second, independent estimate: Japan at age 70 (Shigeoka 2013, p. 456–457).** Coinsurance drops from 30% to 10% at exactly 70, which is a regression discontinuity. Outpatient visits jump 10% and inpatient admissions 8%. The implied elasticity is again about $-0.2$, and mortality doesn't jump. Experiment and RD agree, which strengthens both the elasticity and the flat-of-the-curve claim. This is a PP419 example.

**Flat of the curve (Figure 15-7, p. 454–455).** The extra health from the next dollar of spending falls: \$5 at \$1,000 of spending, \$1 at \$2,000, and 10 cents at \$5,000. People with generous cover keep going past the \$2,000 point. Gruber's evidence is McAllen, Texas, where Medicare spent \$15,000 per enrollee, twice the national average, with no better outcomes than nearby El Paso. In Fisher et al. (2003), high-spending areas gave 60% more care with no better survival.

**Why is US insurance so generous? (p. 459–462).** Americans are either uninsured or have fairly generous cover, with little in between (Figure 15-9). Three reasons:
1. **The tax subsidy.** A marginal dollar of wages buys 70 cents of other goods but a dollar of insurance. Removing the exclusion could cut employer insurance spending by almost half, but over 20 million people might lose cover. A cap on the exclusion, like the ACA's "Cadillac tax", is the compromise. Health savings accounts are the "carrot" alternative, with drawbacks: they cost revenue, favour the well off, and add another subsidy to offset the first.
2. **The access motive** (Nyman). Some of the extra care after getting insurance is not moral hazard but an *income effect*: insurance lets you afford a treatment you value. Moral hazard is only the substitution effect. So the textbook triangle overstates the loss, mainly for expensive treatments.
3. **Psychology:** insurance as a commitment device, and dislike of paying at the point of care.

This links to Newhouse's conclusion that ending the tax subsidy wouldn't be unambiguously good, while capping it makes sense.

**The provider side (p. 463–466).**
- **Retrospective reimbursement:** the insurer pays whatever was billed. Neither patient nor doctor has reason to economise, and a doctor who cares about income may do more.
- **Managed care.** PPOs shop for providers and negotiate discounts in return for patient volume. HMOs join insurance and delivery, either with salaried doctors or with *prospective* payment, a fixed sum per patient (for example, \$100 a month).
- **Prospective payment reverses the incentive.** Doing less now earns more, so the risk becomes too little care. Newhouse's fixed payment per hospital admission works the same way.
- **Evidence:** HMOs are cheaper, but they attract healthier members. RAND randomly assigned people to an HMO in Puget Sound. Costs were 72% of the traditional plans', with admissions of 7.1% against 11.2%. On quality, Gruber's verdict is "a definite maybe".

### 8.6 Questions

> [!question]- Q21. Separate adverse selection from moral hazard on five dimensions.
>
> | | Adverse selection | Moral hazard |
> |---|---|---|
> | Hidden | Knowledge (type) | Action (behaviour) |
> | Timing | **Before** buying | **After** being covered |
> | Causality | Risk → cover | Cover → spending |
> | Result | Too little *insurance* | Too much *care* |
> | Government's edge over the market | **Yes:** can compel or subsidise | Generally **none** (EFC p. 891) |

> [!question]- Q22. Draw the welfare cost of moral hazard. How does it differ from CDE? [Gruber p. 452–453]
> - **Axes:** price of care, quantity of *care*.
> - **Curves:** demand = marginal benefit; $MC$ flat at $P$.
> - The insured patient pays $cP$, so chooses $M_1>M^*$.
> - **DWL:** the triangle between $MC$ and demand from $M^*$ to $M_1$, equal to $\tfrac12(1-c)P\,\Delta M$ with linear demand.
>
> CDE is in the market for **insurance**. This one is in the market for **care**.

> [!question]- Q23. How large is moral hazard, and how do we know?
> The RAND randomised experiment, as reported by Newhouse (p. 5, 7): full cover raises spending by **40–50%** compared with a large deductible, with **no measurable health gain** on average. The price elasticity is about $-0.1$ to $-0.2$.
>
> **PP419 link:** random assignment removes selection. A raw comparison of insured and uninsured people doesn't.
>
> **Gruber adds (p. 455, 458):** the elasticity is about $-0.2$, and low-income chronically ill patients did worse with copayments. A Japanese RD at age 70 gives the same elasticity (section 8.5).

> [!question]- Q24. Where does moral hazard sit in the EFC framework?
> - Everyone on the cost curve holds the *same* plan, so its **slope** shows selection only.
> - Its **level** includes moral hazard, taken as given.
> - If the cheaper plan $L$ gives partial cover, extra care caused by $H$ also raises $L$'s bill. That externality should be subtracted from the gains (p. 890–892).

> [!question]- Q25. How does Baily–Chetty carry over to health insurance?
> The logic is the same: raise generosity until
> $$\gamma\frac{\Delta c}{c}\approx\varepsilon$$
> - **Left:** the value of smoother consumption when ill.
> - **Right:** the extra care that cover causes.
>
> Slide 2 of Topic 3 says the model "generalizes for other applications", because the envelope argument holds for any behaviour.
>
> **What it leaves out:** who buys. It sets *generosity*, given that everyone is covered. Selection needs the EFC diagram. Also, being ill may itself change how much a pound is worth to you [outside].

---

## 9. Case study 1: Alcoa (EFC 2010, essential reading)

### 9.1 The paper on one card

| | |
|---|---|
| **Question** | How large is the welfare cost of the inefficient pricing that selection causes? |
| **Data** | Alcoa, US, 2004: 3,779 salaried employees with family cover |
| **Choice** | High-cover plan $H$ or low-cover plan $L$. In-network deductible \$0 vs \$500 |
| **"Price"** | The *extra* premium for $H$: six values from \$384 to \$659 |
| **"Cost"** | The *extra* cost to the insurer of $H$, holding medical spending fixed |
| **Variation** | Presidents of about 40 business units each chose a price menu |
| **Method** | OLS of plan choice on price (everyone), and of cost on price ($H$ buyers only) |
| **Main result** | Adverse selection exists but costs **\$9.55 per employee a year, about 3% of surplus** |
| **Policy** | Here, both the efficient subsidy and a mandate would **lower** welfare |

### 9.2 The idea: one price change, two curves

Economists had good theory on selection, and tests for whether it exists, but little evidence on what it *costs*. Measuring CDE needs a demand curve and a cost curve.

You need price variation to estimate demand anyway. In insurance, the *same* variation gives you costs as well. At each price a different group chooses to buy, and their claims show what that group costs. Two rows of Table II:

| Extra premium for $H$ | Share choosing $H$ | Average extra cost of those who chose it |
|---|---|---|
| \$384 | 67% | \$451 |
| \$570 | 46% | \$493 |

The first two columns give **demand**. The first and third give **average cost**. A higher price leaves costlier buyers, and that is adverse selection.

You never need to know *why* people differ. Any mix of risk and taste that gives the same two curves gives the same welfare loss. That is what makes the curves **sufficient statistics**, like $\gamma\Delta c/c$ and $\varepsilon$ in Topic 3 (p. 879).

### 9.3 How the identification works

**What you want:** workers who are alike but face different prices.

**What Alcoa offers:** headquarters designed the plans, but the president of each business unit picked a price menu. An accountant in packaging and an accountant in primary metals could work in the same state and pay different amounts for the same plan.

**What could go wrong:** suppose a president with sick staff sets a high price. You would then see high costs at high prices even with no selection at all (27 Oct).

**Why the authors think it didn't** (p. 902–905):
- Workers facing different prices look similar in age, pay and family size.
- 2004 was the first year presidents had this choice, so they had little to go on.
- For *hourly* workers prices did line up with their traits, so those workers were dropped.

In PP419 terms, this treats price as if it were randomly assigned across salaried workers, supported by a balance table. It is weaker than a cutoff or a lottery, because someone *chose* the prices.

### 9.4 From two regressions to a welfare number

1. Plan choice on price: $D=0.940-0.00070\,p$.
2. Cost on price, for $H$ buyers only: $AC=391.7+0.155\,p$.
3. Derive $MC$ from these two. Nothing more to estimate.
4. **Equilibrium,** where $AC$ equals the price: about \$463, with 61.7% covered.
5. **Efficient point,** where $MC$ equals the price: about \$264, with 75.6% covered.
6. **Triangle:** width $0.139$, height \$138, so CDE is about \$9.60. The paper reports \$9.55.

### 9.5 What they find, and how solid it is

| Object | Per employee per year |
|---|---|
| Equilibrium | $Q=0.617$, price \$463.50 |
| Efficient | $Q=0.756$, price \$263.90 |
| **CDE** | **\$9.55** (95% CI \$1 to \$40) |
| Total surplus ABE | \$283.39 |
| Social cost of the efficient subsidy | \$45, about five times the gain |
| EGH from a mandate | \$29.46, about three times CDE |
| Loss from monopoly pricing | Just under \$100 |

For the exam, learn four: **\$9.55, 3%, five times, three times.**

**Why so small?** Two reasons.
- *Keen and reluctant buyers cost much the same.* Each extra \$1 of willingness to pay goes with only about 31 cents of extra cost [interpretation].
- *There is little to select on.* The plans differ mainly by a \$500 deductible. After 10% coinsurance that is worth \$450, and 68% of the sample cost the insurer **exactly** \$450 more under $H$ (p. 908).

**How solid?**
- *Selection exists:* the cost slope is significant ($p=0.02$).
- *Its size is less certain:* the 95% interval runs from \$1 to \$40.
- *The mandate result is weakest:* it needs the curves at 100% cover, when nobody saw a price that brought in more than 67%.

### 9.6 From estimates to policy

A subsidy large enough to reach the efficient point would cost society about \$45 to gain \$9.55. A mandate would lose \$29.46 to gain \$9.55. Even the first dollar of subsidy fails. So at Alcoa the best policy is to leave selection alone.

Don't generalise the number. These were employed people choosing between two good plans. Whether someone has *any* insurance is a different decision, with far more risk at stake.

**The lesson that does travel:** finding a market failure isn't enough. Measure it, then compare it with the cost of the cure.

### 9.7 Questions

> [!question]- Q26. What data do you need, and why isn't one price enough?
> 1. The options and prices each person faced.
> 2. What they chose.
> 3. Their claims.
> 4. **Exogenous price variation.**
>
> One price gives one point on each curve, so the size of the triangle is unknown. With straight lines, two prices are enough (27 Oct).

> [!question]- Q27. State the identifying assumption and the main threat.
> **Assumption:** the price an employee faces is unrelated to their demand for cover and to their health costs.
>
> **Threat:** a president with sick staff sets a high price. High costs at high prices would then reflect the *staff*, not selection (27 Oct). Differences in business-unit "culture" can't be ruled out (p. 905).

> [!question]- Q28. What evidence supports it, and how strong is it?
> - Observed traits look balanced across prices; joint F-test $p=0.14$.
> - 2004 was the first year presidents had this choice, so they had little to go on.
> - For *hourly* workers prices **did** vary with traits, so they were dropped (p. 902–905).
>
> **Weak points [interpretation]:**
> - Staff facing the lowest price had higher 2003 spending (\$7,027 vs \$5,922, $p=0.09$). If staff at high prices were healthier, the cost slope is biased **towards zero** and selection is understated.
> - Prices were set by business unit, but standard errors are clustered by state.
> - 78% of the sample faced the same price.

> [!question]- Q29. Interpret the two slopes: $-0.00070$ and $+0.155$.
> - **Demand:** \$100 more on the price means 7 percentage points fewer choose $H$ (s.e. 0.00032 per dollar).
> - **Average cost:** \$1 more on the price raises the average cost of those who still buy by about 16 cents (s.e. 0.064).
>
> The positive cost slope **is** the test for adverse selection: higher price, costlier buyers.

> [!question]- Q30. Why is the welfare cost so small?
> Most of the variation in willingness to pay is **preference, not cost**, so $AC$ and $MC$ stay close together (27 Oct).
>
> **Put a number on it [interpretation]:** $MC$ rises by $2\times0.155=0.31$ per \$1 of willingness to pay. So of each extra dollar someone will pay, about 31 cents is higher cost and 69 cents is preference.
>
> **Also:** the plans differ mainly by a \$500 deductible, so there is little to select on.

> [!question]- Q31. Give five limits. Which would matter most for national policy?
> 1. **Existing contracts only.** Plans that selection distorts or drives out are missed.
> 2. **Revealed preference.** If people misjudge risk, demand isn't true value (s.14).
> 3. **Extrapolation.** No price below \$384 was seen, but the efficient price is \$264. The mandate result needs $Q=1$ when at most 67% chose $H$.
> 4. **One firm, employed people, a small difference between plans.** The authors say there is no general lesson.
> 5. **No equity.** A dollar counts the same whoever gets it.
>
> For national policy, 4 [interpretation]: insured vs *uninsured* is a different margin from $H$ vs $L$.

---

## 10. Case study 2: Long-term care insurance (FM 2006, Problem Set 3)

### 10.1 The paper on one card

| | |
|---|---|
| **Puzzle** | Theory predicts that people with more cover are riskier. In several markets they aren't |
| **Data** | AHEAD (US Health and Retirement Study): about 5,000 people, average age 78, followed 1995–2000 |
| **Base rates** | 11% hold cover; 16% enter a nursing home |
| **Key variable** | Each person's own estimate of their chance of entering a home within five years |
| **Method** | Probits of entry and of cover, controlling for the insurer's own prediction |
| **Main result** | People hold private information about **two** things, risk and taste for insurance, and the two offset |

### 10.2 The puzzle

Long-term care insurance pays for nursing homes. If people know their own risk, those with cover should enter homes more often. Several studies of other insurance markets had found no such pattern, which suggested that private information wasn't a problem.

Finkelstein and McGarry had something those studies lacked: a survey that asked people how likely they were to move into a nursing home within five years.

### 10.3 The argument in three moves

**Move 1: people know something the insurer doesn't.** The authors rebuilt the insurer's own prediction from age, sex and health. Holding it fixed, people's own answers still predict who enters a home, *and* who holds insurance. So private information about risk exists, and people act on it.

**Move 2: yet insured people aren't riskier overall.** With the same control, cover and nursing home use are uncorrelated.

**Move 3: something must be pulling the other way.** They look for traits that raise demand for cover, lower the risk, and aren't used in pricing. Wealth and caution fit.

Holding the insurer's prediction fixed (Table 5):

| Characteristic | Enters a home | Holds insurance |
|---|---|---|
| Top vs bottom wealth quartile | $-0.038$\*\* | $+0.131$\*\*\* |
| Preventive health activity | $-0.054$\*\*\* | $+0.052$\*\*\* |
| Always wears a seat belt | $-0.031$\*\* | $+0.048$\*\*\* |

With the fullest controls the entry effects keep their sign but lose significance.

**Why wealth?** Medicaid pays nursing home costs for people who have run down their savings. The poor have a free substitute, so private cover appeals mostly to the better-off.

### 10.4 What it means

Two kinds of people buy: those who know they are high risk, and cautious people who are low risk. On average they cancel out, so the market *looks* free of selection.

It still isn't efficient. Both types pay one price although their costs differ, so the price is wrong for at least one of them (p. 940).

**For testing:** no correlation doesn't mean no asymmetric information. The authors suggest a better test. Find *any* trait the insurer doesn't use that predicts both cover and claims (p. 952).

### 10.5 Questions

> [!question]- Q32. What are the three steps of the argument, with numbers?
> 1. **Private information about risk exists.** Beliefs predict entry (0.043\*\*) *and* cover (0.099\*\*\*), over and above the insurer's prediction.
> 2. **Yet cover and risk aren't positively correlated:** $-0.047$, $p=0.25$, with the same control.
> 3. **Preferences offset risk.** Wealthier and more cautious people insure more and enter homes less (p. 944–950).

> [!question]- Q33. The lecture says cover and risk are *negatively* correlated here. How precise is that?
>
> | Comparison | Correlation |
> |---|---|
> | No controls | $-0.105$\*\*\* |
> | Controlling for the insurer's prediction | $-0.047$, not significant |
> | Controlling for all application data | $-0.028$, not significant |
> | Wealthy, insurable subsample | $-0.12$\* to $-0.19$\*\* |
>
> Negative in the raw data and among people with similar options. In the full sample, once pricing is controlled for, **zero can't be rejected**. EFC read it as possibly a *flat* cost curve (p. 895 n. 12).

> [!question]- Q34. If cover and risk are uncorrelated, is the market efficient?
> Not first best. Cautious low-risk buyers and high-risk buyers pay the **same price** but cost different amounts, so it can't be fair to both (p. 940). With a flat $MC$ it can still be the best you can do when price is the only tool.

> [!question]- Q35. Give three limits.
> 1. It can't separate adverse selection from moral hazard.
> 2. Stated beliefs are noisy: almost half say zero.
> 3. The average buyer bought at 67, but beliefs are measured at about 78, so beliefs may partly *reflect* having cover [interpretation].

---

## 11. Case study 3: Is rising health spending a problem? (Newhouse 1992)

### 11.1 The paper on one card

| | |
|---|---|
| **Question** | How much welfare is lost from the *rise* in US medical spending, as distinct from its *level*? |
| **Method** | Accounting in the style of Solow: explain what you can, call the residual technology |
| **Scale** | 4.5% of GNP in 1950, 12.2% in 1990. Slides: 17% in 2022, *projected* 38% in 2075 |
| **Main result** | Known factors explain well under half, perhaps under a quarter |
| **Verdict** | The level is probably too high. The growth may be largely wanted |

### 11.2 Explaining the rise

Everyone agrees that US health spending is *high*. Newhouse asks why it keeps *rising*. To explain a 50-year increase you need something that has itself been changing for 50 years.

His method copies Solow's. Add up what the known factors can explain, and call the rest technology:

$$\text{growth in spending}=\text{ageing}+\text{insurance}+\text{income}+\text{other}+\underbrace{\text{residual}}_{\text{technology}}$$

**Example of the method.** The share of people over 65 rose from 8% to 12% between 1950 and 1987. Older people cost more. Holding spending *per person at each age* fixed, that shift raises total spending by about 15%. Actual spending per head rose more than five-fold. So ageing, everyone's favourite explanation, accounts for very little (p. 5–6).

The same exercise for insurance and income also falls well short. Together the known factors explain well under half.

**What "technology" means here.** Not cheaper ways to do old things, but new things to do: transplants, dialysis, bypass surgery, scanners. Conditions that once couldn't be treated now can be, at a price.

### 11.3 Is that a problem?

**Perhaps not.** If a new treatment is worth its cost, a society that adopts it is better off *and* spends more. Health may also be a luxury good: as people get richer, extra years of life matter more to them than extra consumption.

**Perhaps.** Neither patient nor doctor faces the full price, so *using* a treatment doesn't prove it is worth its cost.

Newhouse resolves this by separating **level** from **growth**.
- The *level* is too high at any moment, because insurance hides the price.
- The *growth* is similar in countries that finance care in very different ways, including Canada and the UK, which set budgets explicitly. That suggests people want the new treatments.

He admits the evidence for the second point is indirect.

### 11.4 What controls on spending achieve (p. 13–15)

| Tool | Effect on the level | Effect on growth |
|---|---|---|
| Higher patient charges | Falls | Little |
| HMOs (a fixed sum per member) | Lower | Similar to everyone else |
| Fixed payment per hospital admission | Stays shortened within a few years, then levelled off | Not yet known in 1992 |

Each gives a one-off saving, and then growth resumes. A hard cap could slow growth, but it might block treatments people would gladly pay for.

### 11.5 Questions

> [!question]- Q36. How much does each factor explain?
>
> | Factor | Contribution |
> |---|---|
> | **Ageing** | About +15% (1950–87), against a more than five-fold rise |
> | **More insurance** | About +50% (1950–80); the actual rise was about eight times that |
> | **Higher income** | +35–70% of a 780% rise (1940–90); under a quarter even with an elasticity of 1 |
> | **Supplier-induced demand** | Growth in doctors per head doesn't track spending growth |
> | **Defensive medicine** | About 1% of spending in 1984 |
> | **Slow productivity growth in services** | Can't be measured well |
>
> "Technology" here means **new treatments**, not cheaper old ones (p. 5–11).

> [!question]- Q37. What three facts support the technology story?
> 1. **Hospitals:** patient-days per head barely changed, but the real cost *per day* rose nearly four-fold (1965–86).
> 2. **HMOs**, paid a fixed sum per member, are cheaper at any point in time, but their costs grew at a similar rate.
> 3. **Other countries** with very different systems saw similar growth, 1960–87: UK 3.7%, US 5.0%, France 5.8% a year (p. 11–13).

> [!question]- Q38. Level or growth? Why does the distinction decide the verdict?
> - **Level:** insurance hides the price, so some care is worth less than it costs.
> - **Growth:** if people would pay for insurance that covers new treatments, more spending isn't waste.
> - **Cost controls** cut the level **once** and leave growth almost unchanged. A binding cap on growth could *lower* welfare (p. 13–19).

> [!question]- Q39. "Nobody could afford dialysis without insurance, so insurance created a wasteful technology." Find the fallacy.
> The test isn't what a sick, uninsured person could pay. It is what people would pay **in advance** for insurance that covers it. Insurance moves income to the state where it is worth most (p. 13).

> [!question]- Q40. Health improved massively, yet care is "flat of the curve". How can both be true?
> **Average vs marginal.** Life expectancy rose by about ten years in roughly 50 years across rich countries, so spending paid off *on average*. At the *margin*, extra spending on many groups buys little (s.3, s.5). The US is the outlier: far more spending, smaller gains.
>
> A rising share isn't wrong in itself: if health is a **luxury good**, richer societies should spend a larger share on it.

> [!question]- Q41. Give three limits.
> 1. **A residual isn't direct evidence.** Everything unmeasured gets called technology.
> 2. **The factors interact.** Wider insurance may itself *induce* costly innovation. Newhouse accepts this but thinks it isn't well established.
> 3. **Evidence that people want it is indirect.** Employers subsidise plans, and malpractice law stops HMOs selling older, cheaper medicine.

---

## 12. Health inequality

### 12.1 The gap

Rank people by income, and life expectancy rises at every step, with no point where it levels off. In the US the gap from bottom to top is about 14 years. That is more than the whole population gained over the last half-century (27 Oct).

Sweden and the Netherlands insure everyone. Their poorest groups live longer than poor Americans, but the gap is still **more than 10 years**. So insurance is part of the answer, not all of it.

Resources already flow the right way. In the Netherlands, health spending on the poorest group is about twice that on the richest. The sickest receive about three times the income support of the healthiest, mostly disability insurance (27 Oct).

### 12.2 Three stories that fit the same graph (s.16)

- **Low income causes bad health,** through access to care, stress, scarcity or behaviour. Then transfers improve health.
- **Bad health causes low income,** because illness stops people working. Then transfers treat the symptom and better care treats the cause.
- **Something else causes both,** such as genes or childhood environment. Then neither does much, and you should act on that.

**Why it is hard to tell them apart (s.17).** Death is the easiest outcome to record, but it happens once and usually late. You learn who died, not when their health began to diverge. Behaviour, income and education move together. And clean experiments cover narrow groups.

### 12.3 The chronic disease index on one card (Danesh et al. 2025)

| | |
|---|---|
| **Question** | When in life does health inequality open up, and why? |
| **Data** | Dutch administrative records: medication use linked to income |
| **Index** | 22 chronic conditions, each weighted by how strongly it predicts death at 70 |
| **When?** | About **50%** of the age-70 gap is already there at 40. For mortality, only about 10% |
| **Why?** | About **60%** differential ageing, **40%** sorting |

### 12.4 Finding 1: the gap opens early

Dutch records show who takes which medicines, and medicines reveal conditions. The authors weight each condition by how strongly it predicts death at 70. A 30-year-old's score then means "the mortality you would face at 70 with today's conditions". One scale works at every age.

Half of the age-70 gap in chronic disease is already there at 40. In mortality only a tenth is. If you watched deaths alone, you would act decades too late.

### 12.5 Finding 2: ageing and sorting both matter

Two things can push income groups apart:
1. **Differential ageing.** Poorer people develop conditions faster.
2. **Sorting.** People who fall ill lose income and *join* the low-income group, while healthy people move up.

The change in a group's average is the sum of the two [interpretation check]:

$$\underbrace{E[CDI_{a+1}\mid Y_{a+1}=Y]-E[CDI_a\mid Y_a=Y]}_{\text{what you see}}=\text{ageing}+\text{sorting}$$

**Example [practice].** Between 40 and 50 the low-income group's average index rises by 0.012. People who were in the group *at 40* saw their own index rise by only 0.008. So 0.008 is **ageing**. The other 0.004 is **sorting**: sicker people joined and healthier people left.

You can only do this with **panel data**, which follow the same people even when their income changes.

**Result:** about 60% ageing and 40% sorting, but it differs by illness.

| Illness | Mostly | What follows |
|---|---|---|
| Heart disease, diabetes, breathing problems | Ageing | Prevention for low-income groups |
| Mental illness | Sorting | Income protection; help to stay in work |

### 12.6 Cancer: not mainly a story about access (27 Oct)

People on low incomes get slightly more cancer, are diagnosed later and survive less often. Poor access to care is the obvious explanation. The data say otherwise.

- Poorer people get *different* cancers. Lung cancer is about 2.5 times as common at the bottom.
- Those cancers are usually found late in **everyone**, because detection is poor.
- Among people with the same type of cancer, the income gap in late diagnosis shrinks from about 17 points to about 5.

About half of the gap comes from *which* cancer people get. The remedy is prevention, plus research on the cancers of the poor, which get about a quarter of the funding.

### 12.7 A doctor in the family (s.22–24)

If insurance and hospitals were everything, a medically trained relative shouldn't matter where care is universal. Chen et al. compare relatives of new **medical** students with relatives of new **law** students. The law families show what would have happened anyway, and the two groups look alike beforehand. Afterwards, mortality falls in the medical families.

So **knowledge, trust and everyday advice** are part of the gap, and insurance doesn't supply them. Richer families are more likely to have such a relative.

### 12.8 Questions

> [!question]- Q42. State the basic facts. What does universal insurance fix, and what does it not? (s.15, 27 Oct)
> - Life expectancy at 40 rises with income all the way up. In the US it runs from about 73 to 87: a **14-year gap**.
> - The Netherlands and Sweden have **universal cover**. Low-income groups do better than in the US, but the gap from bottom to top is still **more than 10 years**.
> - US infant mortality: 6 per 1,000 for white babies, 14 per 1,000 for Black babies (s.6).
>
> Universal insurance appears to protect the bottom. It doesn't close the gap.

> [!question]- Q43. Name three causal stories and the policy each implies. (s.16)
>
> | Story | Mechanisms | Policy |
> |---|---|---|
> | **Income → health** | Access to care, behaviour, scarcity and mental load | Redistribute income; equal access |
> | **Health → income** | Child development, productivity, disability | Better health care; health and disability insurance |
> | **Third factors → both** | Genes, parents, environment, stress | Public health; targeted prevention |

> [!question]- Q44. If the income–health correlation isn't causal, does it still matter for policy?
> Yes: slide 17 says the correlation itself is relevant for welfare. If poorer people are also less healthy, they are worse off than income alone shows, so society may put more weight on them [interpretation].
>
> What it *can't* tell you is whether an income transfer would **improve health**.

> [!question]- Q45. Split the widening gap into two mechanisms. Write the formula. (PS4)
> $Y$ is the income group and $a$ is age.
> $$\text{Biological ageing}=E[CDI_{a+1}-CDI_a\mid Y_a=Y]$$
> $$\text{Health-based sorting}=E[CDI_{a+1}\mid Y_{a+1}=Y]-E[CDI_{a+1}\mid Y_a=Y]$$
> - **Ageing:** fix who is in the group. Do poorer people get sick faster?
> - **Sorting:** fix health. Do sick people fall into the low-income group?

> [!question]- Q46. How does panel data isolate ageing?
> Take everyone who is rich at 35. Measure how *their* CDI changes by 45, **whether or not they are still rich**. Repeat at each age and add up the increases (PS4).

> [!question]- Q47. Which conditions are ageing, which are sorting, and why does it matter?
> - **Heart disease, diabetes, respiratory illness:** mostly *ageing* → prevention for low-income groups.
> - **Mental illness:** mostly *sorting*, and already important at 30 → income protection and help to stay in work (27 Oct).

> [!question]- Q48. Give three limits of this evidence.
> 1. The index sees only **treated** illness. Even in the Netherlands the poorest 5% look under-diagnosed, and in the US it would mislead.
> 2. The split is **descriptive**. "Ageing" says poorer people get sick faster, not that low income *causes* it.
> 3. The mediators on slides 20–21 explain very little: out-of-sample $R^2$ contributions of at most about 0.004 (reading the chart).

> [!question]- Q49. Cancer: which stage of the disease drives the income gap? (27 Oct, not in the posted slides)
>
> | Margin | Share of the gap | Policy lever |
> |---|---|---|
> | How many cancers people get | About 20% | Prevention |
> | **Which** cancers they get | **About 50%** | Prevention; research into those cancers |
> | When it is diagnosed | About 0 | Screening |
> | Survival after diagnosis | About 20% | Treatment |
>
> **The surprise:** poorer people are diagnosed later mainly because they get cancers that are *detected late for everyone*, such as lung cancer. Those cancers also get roughly a quarter of the research funding, adjusted for deadliness.

> [!question]- Q50. A doctor in the family (Chen et al. 2022): what is the design, and what does it show? (s.22–24, not discussed in the recording)
> - **Design:** event study. Compare relatives of people who start **medicine** with relatives of people who start **law**.
> - **Assumption:** the two groups of families would have followed parallel paths.
> - **Result:** no difference before; mortality then falls over the following decades (reading the figure).
> - **Message:** knowledge matters for health *even with* universal insurance, and medical expertise is more common in richer families.

---

## 13. Policy applications

### 13.1 How systems deal with selection

| System | How selection is handled | The price of doing it that way |
|---|---|---|
| **UK** | Everyone is covered through taxes | Tax distortion; waiting times do the rationing |
| **Netherlands, Sweden** | Universal cover | The same trade-offs; a large health gap remains (27 Oct) |
| **US, employers** | Workers are pooled by their job | Lose the job, lose the pool |
| **US, individual market** | Rules on pricing, plus subsidies | Healthy people can still leave |

[interpretation summary, from the lectures, Newhouse and the sources in section 17]

### 13.2 US: one rule needs the others [outside, checked 23 Dec 2026]

The Affordable Care Act (2010) banned insurers from pricing on health. Premiums may vary only by age, location, family size and tobacco use. On its own that invites healthy people to leave, so the law added a **mandate** to keep them in and **subsidies** to make cover affordable.

Two of the three supports have since weakened. The penalty for not buying has been \$0 since 2019. The enhanced subsidies ended on 31 December 2025.

**What followed.** People with paid-up marketplace cover fell from 21.8m to 19.2m. Early 2026 data show individual-market enrolment down 12.0% and average relative risk up 6.3%.

**Through the diagram.** The net price rose, so the market moved left along demand and up the $AC$ curve. That is what adverse selection predicts. It isn't clean evidence, because eligibility and enrolment rules changed at the same time.

### 13.3 UK: selection returns at the edges [interpretation]

Covering everyone through tax removes the problem of who buys. It is a mandate in effect, so it carries a mandate's costs: some care is worth less than it costs, and taxes distort.

With no price at the point of use, waiting times ration care. That pushes people who can afford it towards private cover (20 Oct), where insurers *can* exclude pre-existing conditions. So those who leave the queue are likely to be richer and healthier. Two questions follow: does that relieve the NHS, or weaken support for it?

### 13.4 Health gaps: match the policy to the cause

| If the gap comes from | Then | Weak response |
|---|---|---|
| Faster ageing among the poor | Early prevention; taxes on harmful goods | More hospital care at 70 |
| Illness that lowers income | Disability insurance; help to stay in work | Prevention alone |
| Lack of knowledge | Outreach; someone to guide patients | Cheaper insurance |
| Which cancers people get | Prevention; research funding | Quicker referral alone |

[interpretation, from s.16 and 27 Oct]

### 13.5 Questions

> [!question]- Q51. The enhanced US premium subsidies expired at the end of 2025. Predict the effect with the diagram, then check it.
> **Prediction:** the net price rises, so we move *left* along demand. The healthiest leave first, so average cost rises.
>
> **What happened:**
> - People with paid-up marketplace cover fell from 21.8m to 19.2m, the first fall in seven years (KFF).
> - To April, individual-market enrolment was down 12.0% and average relative risk **up 6.3%** (Wakely).
>
> **Reading:** a downward-sloping $AC$ curve, i.e. adverse selection.
>
> **Caution:** eligibility and enrolment rules also changed, so this isn't clean price variation. Nor does it give the size of CDE.

> [!question]- Q52. Why did the ACA combine a ban on health-based pricing, a mandate and subsidies?
> 1. The **ban** fixes the incomplete market, but creates adverse selection (Q2).
> 2. The **mandate** keeps healthy people in.
> 3. **Subsidies** make the mandate affordable.
>
> The federal mandate penalty has been \$0 since 2019, so subsidies have been the main tool holding the pool together.

---

## 14. Exam applications

Real past-paper questions, **paraphrased**. In statement questions every word counts, so read the original wording in the paper before you practise.

**These are not official solutions.** Every outline below is [interpretation], built from the slides, lectures and readings. Treat them as one good answer, not the marking scheme.

### 14.1 Frame for a selection question

1. **Mechanism:** who buys, and what do they cost?
2. **Direction:** adverse or advantageous, and how you know.
3. **Diagram:** demand, $AC$, $MC$, both quantities, CDE.
4. **Conditions:** $p=AC$ against $p=MC$.
5. **Policy:** the gain, minus $\lambda\times$ bill or EGH.
6. **Evidence:** EFC's 3%, and how it was identified.
7. **Verdict with its condition**, then equity.

For questions with two data points, use the routine in section 15.

**For true / false / uncertain:** verdict first, then the condition under which it flips.

### 14.2 Short questions (10 marks, about 18 minutes)

> [!question]- 2023 A1. The strong negative correlation between income and health is relevant for evaluating redistributive policy. True or false?
> **True, though it isn't enough on its own.**
> - Relevant *whatever the cause*: if poorer people are also sicker, income understates how badly off they are, so redistribution is worth more.
> - If income → health, redistribution brings an extra health gain.
> - If health → income, redistribution acts as insurance against ill health, but better care may tackle the cause more directly.
> - It changes who really benefits: richer people live longer, so they draw pensions for longer. Topic 5 argues this can make a progressive pension regressive.
> - **Limit:** the correlation doesn't tell you how much health a transfer buys. Evidence: about 60% ageing, 40% sorting.

> [!question]- 2023 A3. Changing demographics are the key driver of rising health *and* pension spending. True or false?
> **False for health, broadly true for pensions.**
> - **Health:** ageing raised spending by about 15%, against a more than five-fold rise (Newhouse calls it a "tiny fraction"). The main driver is technology.
> - Support: similar growth across countries and in HMOs; cost *per hospital day* rose, not days.
> - **Pensions:** longer lives and fewer workers per pensioner raise spending directly (Topic 5). Retirement age and generosity matter too.
> - **So what:** a higher retirement age helps pensions and does little for health spending growth.

> [!question]- 2023 A4. The correlation between insurance cover and health spending is sufficient to evaluate the welfare cost of adverse selection. True or false?
> **False, for three reasons.**
> 1. **Moral hazard** also creates a positive correlation.
> 2. **Preferences** can hide private information: long-term care insurance shows no positive correlation, yet information is asymmetric.
> 3. **Selection isn't welfare cost.** CDE needs demand *and* cost curves, so it needs exogenous price variation. At Alcoa selection was clear, but cost only about 3% of surplus.

> [!question]- 2025 A3. If people differ in health risk and insurers can't price it, a private market will be adversely selected. True, false or uncertain?
> **Uncertain.** Unpriced risk is necessary, not sufficient.
> - Standard case: value rises with risk, so $MC$ falls with $Q$ and there is too little insurance. Draw it.
> - But $v=\pi+r$. If low-risk people have strong enough preferences for cover, $MC$ slopes *up*: advantageous selection and over-insurance.
> - Evidence: selection in health insurance (Alcoa); offsetting preferences in long-term care.
> - **Why it matters:** the right policy flips from subsidy to tax.

> [!question]- 2026 A1. Baily–Chetty is useful for unemployment insurance but less so for other social insurance. Discuss, with one example.
> **Mostly false.**
> - The condition compares the value of smoother consumption with the cost of changed behaviour. That trade-off exists in any social insurance, and Topic 3 says the model generalises.
> - **Example, health:** the gain is protection from large bills; the cost is extra care. RAND measures the second.
> - **The true part:** other programmes raise issues it leaves out. In health: selection, and doctors' incentives. The two sufficient statistics must also be measured afresh.
> - Alternative example: pensions, which Topic 5 analyses with the same formula.

> [!question]- 2026 A2. Health gaps persist under universal insurance. Explain two non-insurance mechanisms and a policy for each.
> Pick two that differ, and give each a mechanism, evidence and a policy.
> - **Differential ageing:** environment, work and behaviour make poorer people develop chronic disease faster. About 60% of the gap. → Early, targeted prevention; sin taxes.
> - **Health-based sorting:** illness lowers earnings. About 40%, and most of the gap in mental illness. → Disability insurance; help to stay in work.
> - **Knowledge:** a doctor in the family lowers relatives' mortality. → Information and patient navigation.
>
> Open with the fact that motivates it: a gap of more than 10 years in Sweden and the Netherlands.

### 14.3 Long question

> [!question]- 2024 B2. At £500 half the market buys and $AC$ is £500. At £250, 75% buys and $AC$ is £490. (25 marks, 45 minutes)
> - **(a) Adverse, but mildly.** $AC$ falls as $Q$ rises. The people who join cost $(0.75\times490-0.5\times500)/0.25=£470$ on average, less than existing buyers.
> - **(b) £500,** where $p=AC$. At £250 price is far below $AC$, so insurers lose money. With straight lines this is the only crossing.
> - **(c)** Derive $MC$ from $AC$, find where it meets demand, and take the area between demand and $MC$ from 0.5 to $Q_{eff}$. It assumes choices reveal value and the price variation is exogenous.
> - **(d)** Demand $1000-1000Q$; $AC=520-40Q$; $MC=520-80Q$. $Q_{eff}=480/920\approx0.52$. Gap at C $=500-480=£20$. So CDE $\approx\tfrac12(0.02)(20)\approx£0.20$ per person: **tiny**.
> - **(e)** Compare CDE with EGH. The market gains only $0.02$ of extra cover but a mandate adds a further $0.48$ of people whose value is below cost, so the effect is **strongly negative**. At $Q=1$ demand is £0 and $MC$ is £440: EGH $\approx\tfrac12(0.48)(440)\approx£105$. This extrapolates beyond 75%, but even at 75% value (£250) is already below $MC$ (£460).

---

## 15. Numbers without a calculator

Calculators aren't allowed, so learn the routine.

**The routine, from two data points $(p, Q, AC)$**

1. **Direction:** $AC$ falls as $Q$ rises → adverse. It rises → advantageous.
2. **Equilibrium check:** is $p=AC$ at either point?
3. **Demand:** slope = change in $p$ ÷ change in $Q$.
4. **$AC$ line, then $MC$:** same intercept, twice the slope.
5. **$Q_{eff}$:** set demand equal to $MC$.
6. **CDE:** ½ × (width in $Q$) × (price minus $MC$ at $Q_{eqm}$).
7. **Mandate:** is $Q_{eff}-Q_{eqm}$ bigger than $1-Q_{eff}$?
8. **First pound of subsidy:** (gap at C) ÷ (demand slope), against $0.3\times Q_{eqm}$.

**Shortcut without lines.** The people who join cost $\Delta(AC\times Q)/\Delta Q$ on average. Compare that with $AC$ to see the direction and size of selection.

**How EGH compares with CDE, for straight lines [interpretation]:**

| $Q_{eqm}$ | $Q_{eff}$ | EGH ÷ CDE | Mandate? |
|---|---|---|---|
| 0.4 | 0.8 | ¼ | Raises welfare |
| 0.6 | 0.8 | 1 | No net effect |
| 0.7 | 0.8 | 4 | Lowers welfare |
| 0.5 | 0.52 | over 500 | Lowers it a lot |

> [!question]- [practice] At £80, 40% buy and $AC$ is £80. At £50, 60% buy and $AC$ is £70. Find CDE. Should government mandate cover?
> - **Direction:** $AC$ falls, so adverse. **Equilibrium:** £80, where $p=AC$.
> - **Demand:** $140-150Q$. **$AC$:** $100-50Q$. **$MC$:** $100-100Q$.
> - **$Q_{eff}$:** $140-150Q=100-100Q\Rightarrow Q=0.8$, at £20.
> - **CDE:** $\tfrac12(0.4)(80-60)=£4$ per person.
> - **Mandate:** $0.4>0.2$, so yes. It loses $\tfrac14\times4=£1$ and gains £4: net **+£3**.

> [!question]- [practice] Without any lines: what did the people who joined at £50 cost on average?
> $(0.6\times70-0.4\times80)/0.2=(42-32)/0.2=£50$. That is below the £80 average of the first group, so selection is adverse.

---

## 16. Exam traps

1. Using $MC$ for the equilibrium and $AC$ for efficiency. It is the other way round.
2. Putting the tip of CDE at the equilibrium. It is at $Q_{eff}$.
3. Saying "$MC$ is increasing" without saying in what. Adverse selection means rising in *price*, falling in *quantity*.
4. Treating a cover–claims correlation as proof of selection. Moral hazard gives the same sign.
5. Treating proof of selection as a measure of its cost.
6. Counting the whole subsidy bill as a social cost. Multiply by $\lambda$.
7. Calling a mandate a Pareto improvement.
8. Mixing the triangle for *insurance* (CDE) with the triangle for *care* (moral hazard).
9. Quoting 3% as if it covered health insurance in general. It is one firm.
10. Recommending a subsidy or mandate without checking the direction of selection.
11. Mixing up level and growth (Newhouse), or average and marginal (flat of the curve).
12. Assuming universal insurance means equal health.

---

## 17. Web sources

Accessed 23 December 2026.

- KFF, 2026 enrolment: https://www.kff.org/elections/midterm-election-update-the-affordable-care-act-marketplaces/
- Wakely, 2026 risk pool: https://www.wakely.com/blog/emerging-2026-aca-data-enrollment-drops-12-as-relative-risk-rises-6-3/
- CMS, rating rules: https://www.cms.gov/cciio/programs-and-initiatives/health-insurance-market-reforms/market-rating-reforms
- KFF, ACA overview: https://www.kff.org/affordable-care-act/health-policy-101-the-affordable-care-act/

---

## 18. Self-test

All [practice]. Write short answers before opening section 19.

**1.** At £300, 60% of a market buys and average cost is £300. At £200, 80% buys and average cost is £280. Assume straight lines and $\lambda=0.3$. Find the equilibrium, the efficient point and CDE. Mandate, subsidy or neither?

**2.** A phone insurer raises its premium. The share insured falls from 50% to 30%, but insured customers still break 12% of phones. Uninsured customers break 8%. Selection, moral hazard or both?

**3.** A cheap genetic test now predicts lifetime health costs. Compare two rules: (a) insurers may use the result; (b) only the individual sees it.

**4.** A minister says: "Higher patient charges will stop health spending rising faster than GDP." Evaluate, with evidence.

**5.** Between 40 and 50, the average CDI of the low-income group rises by 0.010 and that of the high-income group by 0.004. People who were low-income *at 40* saw their own CDI rise by 0.006; those high-income at 40, by 0.005. Split the widening gap into ageing and sorting. What policy follows?

---

## 19. Self-test answers

> [!success]- 1. Two data points
> - **Curves:** demand $600-500Q$; $AC=360-100Q$; $MC=360-200Q$.
> - **Equilibrium:** $Q=0.6,\;P=300$. **Efficient:** $Q=0.8,\;P=200$.
> - **CDE** $=\tfrac12(0.2)(300-240)=£6$ per person.
> - **Mandate:** $0.8-0.6=1-0.8$, so gain and loss cancel: **net zero**.
> - **Full subsidy:** costs $0.3(100)(0.8)=£24$. **First pound:** gains $60/500=0.12$, costs $0.3(0.6)=0.18$. Both fail.
>
> **Neither**, on efficiency grounds. Equity could tip it towards a mandate, which costs nothing in total surplus here.

> [!success]- 2. Phone insurance
> **No selection.** Average cost among buyers doesn't move with price, so $AC$ is flat: $(0.5\times12-0.3\times12)/0.2=12$. The gap between 12% and 8% is then **moral hazard**. The positive-correlation test alone couldn't have told you which.

> [!success]- 3. Genetic test
> **(a) Insurers use it.** Risk is priced, so adverse selection falls. But the test reveals the outcome before anyone can insure against it: an incomplete market, and people pay for bad luck at birth.
>
> **(b) Only the individual sees it.** Adverse selection gets **worse**, because buyers know more and insurers don't. Equity is better if the market survives, so this rule needs a mandate or subsidy (unless selection turns out to be advantageous).

> [!success]- 4. Patient charges
> **It confuses level with growth.** Charges cut the level: RAND found 40–50% more spending with full cover than with a large deductible. But growth comes mainly from new treatments, and it is similar across countries and in HMOs. Expect a **one-off fall**, then growth at about the same rate.
> - **Cost:** more financial risk for the sick.
> - **What would change the verdict:** if insurance itself drives innovation, less cover could slow growth in the long run.

> [!success]- 5. Ageing vs sorting
> - The gap widens by $0.010-0.004=0.006$.
> - **Ageing:** $0.006-0.005=0.001$, about 17%.
> - **Sorting:** $(0.010-0.006)-(0.004-0.005)=0.005$, about 83%.
>
> Mostly **health → income**, as with mental illness. Priorities: disability insurance, sick pay and help to stay in work. Prevention aimed at low-income groups would do less here.

---

## 20. Recap: explanations that work

The examples are all [practice].

### 20.1 The path, one line per step

1. A policy's **cost** is the claims the insurer expects from you. Your **value** is the most you'd pay. Value = cost + extra for peace of mind.
2. Everyone pays **one price**, and competition pushes it to the **average cost of whoever buys**.
3. People leave when their value is below that price. The ones who leave are mostly cheap to insure.
4. So the market stops too early. The gains it misses are the **deadweight loss, CDE**.
5. A **subsidy** or a **mandate** can bring people back. Each has its own cost.
6. If the keenest buyers are the *cheapest*, everything flips: too much insurance.
7. **Alcoa** measures all this with real prices. **Long-term care** shows how selection can hide.
8. **Moral hazard** is a separate problem: too much *care*, not too little *insurance*.
9. **Newhouse** explains why spending grows. **Health inequality** shows what insurance can't fix.

### 20.2 The three-person market

| | Cost | Value | Gain if insured |
|---|---|---|---|
| Anna | £200 | £250 | £50 |
| Carla | £600 | £700 | £100 |
| Ben | £2,000 | £2,300 | £300 |

**What the market does.** With all three in, average cost is about £930. Anna and Carla value cover below that, so they leave. Ben is then the whole pool, and the price becomes £2,000.

**What is lost.** All three should be insured. Anna's £50 and Carla's £100 never happen, so the deadweight loss is **£150**.

**With a mandate at £930.** Ben pays about £1,070 less. Carla pays £230 more than cover is worth to her, and Anna £680 more. The changes add up to about +£150. Society gains the deadweight loss back, but two of the three people lose.

**The US reform, one part at a time.**

| Step | What happens |
|---|---|
| Ban pricing on health | One price for all. Anna and Carla leave, and only Ben is covered |
| Add a mandate | All three stay, at £930. Harsh on Anna and Carla |
| Add a £400 subsidy each | They pay £530. Carla is now happy to buy. Anna still loses, but by less |

**Why the ban doesn't protect Ben.** It stops insurers charging *different* prices. It doesn't fix the *level* of the price, which still has to cover the average cost of whoever is left.

### 20.3 Ideas that took more than one go

**Reading the axes.** Each step to the right adds **one person**, highest value first. Demand is *that person's* value. $MC$ is *that person's* cost. $AC$ is the average cost of *everyone so far*.

**Why demand and $MC$ both slope down.** Demand falls because of how people are lined up. $MC$ falls only if people who value cover less also cost less. That second fact *is* adverse selection.

**Who is covered under each outcome**

![[PP410_L04_who-is-covered.png]]

- **CDE** adds up the gains of the red people. **EGH** adds up the losses of the grey people.
- A mandate collects red and pays for grey, so it beats the market when **CDE is bigger than EGH**. With straight lines, that means the red bar is longer than the grey one.
- It still overshoots E, so it is *better than the market*, not *efficient*.

**What a subsidy costs.** A pound paid to Ben is a **transfer**: a taxpayer loses it and Ben gains it. The real loss is the **distortion** from raising the tax, about 30p per £1. So the test is: deadweight loss recovered, against 30% of the whole bill.

**What the Alcoa test holds fixed.** Everyone being compared has the *same* plan, so the plan can't explain a change in average cost. Only a change in *who* buys can.

| As the price rises, average cost of those who stay | Who is leaving | Selection |
|---|---|---|
| Rises | Cheaper people | Adverse |
| Stays flat | People who cost the same | None |
| Falls | Costlier people | Advantageous |

**Why average cost rises when people leave.** Not because the pool is smaller. It rises because those who left were **cheaper than average**.

**Does the spiral ever stop? [interpretation]**

![[PP410_L04_spiral.png]]

Each price rise drives some people out, which raises average cost, which raises the price again. What matters is the size of the next step.
- If average cost rises by **less** than the price rise that caused it, the steps shrink and the market settles at C.
- If it rises by **more**, the steps grow and the market collapses.

On the diagram, the first case is $AC$ flatter than demand. The second is $AC$ steeper.

**Slope and position.** Slopes alone don't give the size of CDE. With the same slopes, demand starting at £160 gives CDE of £4, and starting at £140 gives £1. You need to know where the curves cross.

**First-dollar coverage.** A £100 check-up worth £20 to you gets done if it is free, wasting £80. Covering it protects you from almost nothing, because you could pay £100. A £50,000 operation is the reverse.

**Newhouse's ageing calculation.** Hold spending per person *at each age* fixed and change only the age mix. In the example, the average goes from £1,300 to £1,450. If everyone's spending also rises five-fold, it goes to £7,250. Ageing explains £150 of that £5,950 rise.

**Ageing vs sorting.** Higher scores mean sicker. The groups are *income* groups.

| Low-income group | At 40 | At 50 |
|---|---|---|
| Members (score) | A (2), B (4), C (6) | B (6), C (8), D (10) |
| Average | 4 | 8 |

A, B and C each got 2 points sicker: **ageing, 2**. The other 2 is **sorting**: healthy A moved up, and D fell ill, lost their job and joined.

### 20.4 Slips to watch

| Easy to say | Say this instead |
|---|---|
| People leave because value is below **cost** | Value is below the **price** |
| Average cost rises because the pool is **smaller** | Because those who left were **cheaper than average** |
| The insurer can't see Anna's **value** | It can't see her **risk**, i.e. her cost |
| Adverse selection: people **know they'll need it** | They know their risk is **higher than the insurer thinks** |
| Mandates fail when **more people are uninsured** | When **most of the uninsured aren't worth insuring** |
| A mandate is **efficient** if CDE > EGH | It is **better than the market** |
| Ageing explains **15% of the rise** | Ageing raises spending **by 15%**, against a rise of over 400% |
| Illness that cuts income needs **unemployment insurance** | **Disability insurance and sick pay** |
| Insured people cost more, because they **use insurance** | Two causes give that: **selection and moral hazard** |

### 20.5 Open questions

> [!question]- At Alcoa, a \$1 higher price raises average cost by about 16 cents. Would the spiral settle or run away? [interpretation]
> It **settles**, quickly. Each step is about 16% of the one before, so the price barely moves after the first round. Selection exists, but the market doesn't unravel.

> [!question]- What would have to change for Anna and Carla to stay in at one price, with no mandate or subsidy?
> Their values would have to be above the average cost of about £930. That needs a much larger extra for peace of mind. Or costs would have to be closer together, so that the average came down towards theirs.

> [!question]- Do the 2026 US figures prove adverse selection and measure its cost?
> They are **consistent** with it: fewer buyers and a costlier pool. They don't prove it, because the subsidy cut differed across people and other rules changed too. They can't give the welfare loss, which needs demand and cost curves. The net effect also includes the tax distortion saved.

> [!question]- If you know demand is steep but not where it starts, can you size the triangle?
> No. The triangle depends on where demand crosses $AC$ and $MC$, so you need position as well as slope.
