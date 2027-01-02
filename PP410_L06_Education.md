---
course: PP410
topic: 6
title: Education
status: first draft
tags: [PP410, education, crowd-out, vouchers, Tiebout, signalling, human-capital, Project-STAR, mobility, exam]
---

# PP410 Topic 6: Education

> **Sources:** education slides (cited as "s."; the file is named Lecture 5, but this is Topic 6), Lecture 6 transcript (10 Nov 2026, "Lecture"), Gruber ch. 11 ("Gruber", cited by page), Problem Set 6 and its solution ("PS6"), Class 6 notes, Chetty et al. 2011 ("STAR", cited by page), Chetty et al. 2020 ("CFSTY", cited by page), Barr ch. 3, exam papers 2023–2026.
> **How to use it:** sections 4–12 open with plain notes and end with questions. Read the notes, close them, then do the questions. Every `[!question]` is folded, so answer aloud before opening it.
> **Labels:** [outside] = not in the PP410 materials. [own] = my reasoning, not a source's. [practice] = numbers or questions made up for this note. [beyond syllabus] = don't revise it for the exam.
> **Short on time?** Read the notes in sections 5, 6 and 8, then do Q10, Q12, Q16, Q20, Q32, Q36, Q49, Q52 and section 13.

**The topic in one sentence:** people probably buy too little education, but *how* the state steps in matters as much as *whether*, because a free school can make some people choose less, and because the right amount to spend depends on whether school builds skills or only reveals them.

---

## 0. What this topic is worth

**Education has been in all four past papers on file.** It was a full 25-mark question in 2023 and 2025 (about 45 minutes), and a 10-mark question in 2024 and 2026 (about 18 minutes).

| Theme | Where it has appeared |
|---|---|
| Efficiency and equity case for intervention | 2025 B1a |
| Free public schooling and crowd-out | 2023 B2b, 2024 A1, 2025 B1b |
| Vouchers against free schools | 2023 B2c, 2025 B1b |
| Price subsidy against vouchers | 2023 B2d |
| Spence signalling: assumptions and policy | **2023 B2a and B2e, 2026 A6** |
| Testing whether vouchers work | 2025 B1c–d |

Neither Chetty paper has been named in an exam question so far. That is a pattern in four papers, not a forecast: both are on the reading list, and STAR was a problem set question.

---

## 1. PP440 → PP410 bridge

*I have no PP440 notes to work from, so correct this if it misjudges what you covered.*

**You probably already have:** budget lines and indifference curves, externalities and internalities ([[PP410_L02_Externalities-Public-Goods-Internalities]]), adverse selection and unravelling ([[PP410_L04_Health-Insurance]]), and crowd-out from the pensions lecture the day before ([[PP410_L05_Social-Security]]).

**This topic adds:**
1. Crowd-out that can be *more* than one for one.
2. Choices between options that can't be combined.
3. Signalling, where the informed side acts to reveal what it knows.
4. One fact, two models, opposite policies.

**Four habits to drop:**

| Tempting | PP410 says |
|---|---|
| Giving something away raises how much people get | Not if taking it means giving up something better |
| Graduates earn more, so school works | It may show only that able people go |
| A causal effect on wages proves that skills were built | A signal also raises your wage. Ask whether *output* rises |
| Equal access means equal benefit | Who takes it up, and what they gain, both matter |

---

## 2. The model on one page

### 2.1 Notation

| Symbol | Meaning |
|---|---|
| $c$ | Consumption of everything except education |
| $e$ | **Quality** of the school attended in a given year |
| $p$ | Price per unit of quality in the private market |
| $y$ | Income |
| $\bar{e}$ | Quality of the free public school |
| $s$ | Subsidy per unit of quality |
| $e_i^*$ | The quality family $i$ would buy with no policy (s.6) |
| $\hat{e}$ | Years of education that employers reward (Spence only) |
| $k_H$, $k_L$ | Yearly cost of education for able and less able people (Spence only) |

The letters follow the slides (s.6). I write $\hat{e}$ for the Spence level because the slides already use a star for the family's preferred quality.

**Watch out:** the lecture uses "attainment" and "quality" to mean the same thing. The argument needs $e$ to be quality in one year, because you can't attend two schools at once. Gruber calls our persons 1, 2 and 3 families X, Y and Z.

### 2.2 Four budget sets

| Policy | Budget set | Price of a bit more quality |
|---|---|---|
| Private market | $c + pe = y$ | $p$ |
| Free public school | Same line **plus one point** $(\bar{e}, y)$ | $\dfrac{pe}{e-\bar{e}} > p$ |
| Voucher worth $p\bar{e}$ | $c + pe = y + p\bar{e}$, with $c \le y$ | $p$ above $\bar{e}$ |
| Price subsidy | $c + (p-s)e = y$ | $p - s$ |

The last column is the whole topic in miniature. A free school **raises** the price of doing better, a voucher **leaves it alone**, and a subsidy **lowers it**.

### 2.3 Spence in one line

Two types have productivity $w_H > w_L$ and yearly costs of education $k_H < k_L$. A level $\hat{e}$ separates them if

$$\frac{w_H - w_L}{k_L} \;\le\; \hat{e} \;\le\; \frac{w_H - w_L}{k_H}$$

The left side stops low types copying. The right side keeps high types willing.

### 2.4 The diagrams

![[PP410_L06_Education-diagrams.png]]

*All four panels use the made-up numbers in sections 5, 6 and 8.* [practice] *The course's own versions are s.8 (panel A) and s.11 (panel B), and Gruber's Figures 11-2 and 11-3.*

- **A, free school:** one new point. The middle person moves *left*, to lower quality. The slides also draw a flat line out to that point and a vertical drop below it. Nobody using the free school would choose anywhere but the corner.
- **B, voucher:** the whole line shifts out in parallel. Everyone moves right.
- **C, voucher against subsidy:** the subsidy pivots the line. It does more for people who buy a lot.
- **D, Spence:** wages step up at $\hat{e}$. The step is worth climbing only for those with the flatter curve.

---

## 3. Definitions

Cover the right-hand column and define each term aloud.

| Term | Definition |
|---|---|
| Fiscal externality | The extra tax the state collects when education raises your earnings, which you ignore when choosing |
| Credit constraint | You can't borrow against future earnings, so you skip investments that would pay off |
| Bounded rationality | Here: limited information about the returns, so choices rest on wrong beliefs |
| Crowd-out | Public provision replacing private spending. Above 100%, the total *falls* |
| Indivisibility | You take one school or another. You can't buy a bit of each |
| School voucher | Public money that can be spent only on education, at a school you choose |
| Top-up | Paying privately on top of public funding |
| Inframarginal | Someone who would have done it anyway, so paying them changes little |
| Tiebout competition | Local governments compete because residents can move ("voting with your feet") |
| Tiebout unbundling | With vouchers, people can choose where to live for non-school reasons |
| Capitalisation | Good local services pushing up house prices |
| Teaching to the test | Effort shifting to what is measured and rewarded |
| Human capital | Skills that raise productivity |
| Signalling | An action by the informed side that reveals their type, because it is cheaper for good types |
| Separating / pooling equilibrium | Types choose differently and are told apart / types choose the same and are paid the average |
| Intent-to-treat | Comparing people by the group they were *assigned* to, whatever they did next |
| Leave-out mean | The class average excluding the student you are looking at |
| Sheepskin effect | A jump in pay from holding the diploma itself, beyond the years of study |
| Charter school | Publicly funded and free, but outside most rules for public schools |
| Fade-out | Test score gains that shrink over later years |
| Mobility rate | Share of a college's students who come from the bottom fifth **and** reach the top fifth |

---

## 4. Why the state gets involved

### 4.1 The starting point

Schooling could in principle be sold like haircuts. A school can turn away anyone who hasn't paid, and an extra child in the class leaves less for the others. So school isn't a pure public good (Gruber p. 308), and "education is important" isn't an argument for government either. Food is important too, and we mostly leave it to markets.

The question is what goes wrong if families simply buy the schooling they want. A family weighs what it pays against what it expects to gain. That gives the right answer for society only if the family bears all the costs, receives all the gains, can afford to act on them, and judges them correctly. In education each of those conditions is doubtful.

### 4.2 Failure 1: benefits that go to other people

Some of the return to your education lands on people who didn't pay for it. Slide 3 lists five routes: tax, productivity spillovers, crime, citizenship and health.

The most concrete is **tax**. If education raises your earnings, the state collects part of the rise. You count only what you keep. This is a *fiscal externality*, the same idea as in unemployment insurance, except that here your choice helps the public budget instead of hurting it.

The second is **work**: educated people make their colleagues more productive, and some go on to innovate or start businesses. The rest is **everything else**: education is linked to less crime, more voting and better health. None of this enters a family's calculation. These wider benefits are a stronger argument for primary school than for university (Gruber p. 309, 330).

**A trap.** Being more productive isn't an externality in itself. If your wage rises by the full amount you add, you have captured the gain. Only the parts that leak out count: the tax you pay, and what your colleagues gain without paying you (Gruber p. 308–309).

**The tax route in numbers [practice].** A course costs 10 and raises lifetime earnings by 14 in today's money. The tax rate is 40%.
- Society gains $14 - 10 = 4$, so the course should happen.
- You keep $0.6 \times 14 = 8.4$, which is less than 10. You say no.
- If the state pays 40% of the cost, you pay 6 and keep 8.4. You say yes.

The subsidy rate that fixes the problem equals the tax rate. The state shares the cost in the same proportion as it shares the gain. [own]

One warning for later. This argument needs education to create **extra output**. If it only decides who gets the good jobs, your extra tax is someone else's lost tax. Section 8 takes that possibility seriously.

### 4.3 Failure 2: no way to pay for it now

Suppose there were no spillovers at all. There would still be a problem, because the costs of education come first and the returns arrive over the next forty years.

A bank will lend against a house, because it can repossess it. It can't repossess a degree. "I will earn a lot in twenty years" isn't collateral, so families without savings turn down investments that would easily pay for themselves. The loss is largest for poor families, which is why this *efficiency* problem is also an *equity* problem.

The natural cure is a loan, not a gift. So why do governments lend for university but give primary school away? Because a loan works only if someone takes it. Parents would have to borrow for their child's benefit, and some won't. Lending can't fix that, and free or compulsory school can (Gruber p. 309–310). That leads to the third failure.

### 4.4 Failure 3: the choice is made by the wrong person, or made badly

**Parents choose for children, and their interests can differ.** The lecture's example is a farming family. Sending a child to school costs the parents a pair of hands in the fields, while the benefit goes to the child years later. Even loving parents may weigh that differently from the child.

**Even a well-meaning chooser may not know the returns.** It is hard for economists to say what an extra year of school or a particular degree is worth. In low-income countries, people tend to *underestimate* the return, and so choose less schooling than they would if they knew. This is what the slide calls *bounded rationality*.

**Present bias pushes the same way.** The effort and the fees are today, and the benefits are far off.

These are internalities in the language of Topic 2: the person harmed by the mistake is the one being educated. Barr makes a related point about compulsory schooling. Overriding people's choices works only where they can't undo it, and a school place can't be sold on for cash.

**The common thread.** All three failures push towards **too little** education, so here the arguments add up instead of conflicting.

### 4.5 Different failures need different tools

It is tempting to jump from "there is a market failure" to "schools should be free". But each problem has its own natural cure. [own]

| What goes wrong | Tool that fits |
|---|---|
| You ignore gains to others | A subsidy equal to the ignored gain |
| You can't pay now | A loan, repaid out of later earnings |
| Parents' interests differ | Compulsory schooling |
| You underrate the return | Information, or a subsidy equal to the part you miss |
| Children start unequal | Help aimed at low-income children |

**In Topic 2's terms,** a discount is a *price* tool and compulsory school is a *quantity* tool. Most rich countries lean on a third: they supply a fixed level free of charge (Gruber p. 310). Section 5 is about what that does.

**Paying for schools and running them are separate decisions too.** Barr stresses that finance and production can be split. The state can pay for schools it also runs (free public schools), or pay for schools that others run (vouchers), or run something and charge for it. So an argument for public *money* isn't automatically an argument for public *schools*. Most of this lecture is about that gap.

### 4.6 The equity case, and its catch

Few people want complete equality of income or health, because effort plays a part and should be rewarded. Equality of **opportunity** in education has much wider appeal. It asks only that everyone starts level. It also works against low social mobility: where you end up is strongly tied to where your parents were, and school is one of the few levers a state has on that.

**The catch is take-up.** Richer families tend to want more education. (The slide says *high-ability* families, s.4.) If the state subsidises it, much of the money can flow to them. How serious this is depends on the stage.

| Stage | Who uses it | Likely effect of public money |
|---|---|---|
| Primary | Nearly everyone | Equalising |
| University | Mostly better-off families | Can widen gaps |

**There is a reply.** Low-income students may *gain more* from a place, even if fewer of them take one up. Then the overall effect depends on two numbers pulling in opposite directions: who gets in, and how much each person gains. That is why slide 4 says the *returns to education* are key to the equity argument. Section 11 has some evidence on both.

**Is it income or taste?** A student asked this in the lecture, and it matters. If richer families buy more education only because they are richer, you could redistribute money through the tax system and leave the schooling choice to families. If they also have different preferences, cash alone won't close the gap, and there is a reason to act on education directly.

### 4.7 Questions

> [!question]- Q1. Name three market failures in education. Which way does each push?
> 1. **Externalities:** taxes, colleagues, innovation, crime, citizenship.
> 2. **Credit constraints:** you can't borrow against future earnings.
> 3. **Bad or misaligned decisions:** parents choose, returns are misjudged, the present looms too large.
>
> All three lead to **too little** education.

> [!question]- Q2. "Education makes workers more productive, so it has a positive externality." What is missing?
> If the worker's wage rises by the full amount, they have captured the gain. There is an externality only through **taxes** and **coworkers** (Gruber p. 308–309).

> [!question]- Q3. Would there be a case for intervention with no externalities at all?
> Yes. If a course pays for itself but you can't borrow to take it, a good investment is lost. The matching tool is a **loan**, not necessarily a subsidy.

> [!question]- Q4. A course costs 20 and adds 30 to lifetime earnings. Tax is 50%. What happens, and what fixes it? [practice]
> You keep 15, less than 20, so you decline. Society loses a net gain of 10.
>
> Subsidise 50% of the cost: you pay 10 and keep 15, so you accept.

> [!question]- Q5. Why does the fiscal externality argument weaken if education is pure signalling? [own]
> Output doesn't rise. Your higher wage is matched by lower pay for people now seen as low ability, so total tax revenue barely changes.

> [!question]- Q6. Why is equality in education an easier sell than equality of income? What is the catch?
> It gives equal **opportunity**, before effort enters. The catch is take-up: richer families use more education, especially at university, so subsidies can flow upwards.

> [!question]- Q7. Could subsidising elite universities still reduce inequality?
> Yes, if poorer students gain more from a place. CFSTY find that the return to a more selective college is small on average but **larger for low-income students** (pp. 1624–26, note 53). Weigh that against how few get in.

> [!question]- Q8. If rich families buy more education only because they are rich, what follows?
> You could redistribute income through tax and let families choose. If tastes differ as well, that isn't enough.

---

## 5. Free public schools and crowd-out

### 5.1 What you would expect, and what can go wrong

Most governments respond to these problems by opening schools and charging nothing. It seems obvious that this must raise education. Nobody is forced to use the free school, and everyone has one more option than before.

The lecture's point is that this is wrong, an argument that goes back to Peltzman in 1973 (Gruber p. 311). Some people respond to a free school by choosing **less** education than they had. For them, public money replaces private money more than one for one.

### 5.2 The private market first

A family has income $y$ and chooses between a school of quality $e$ and everything else, $c$. Private schools come in every quality, and each extra unit costs $p$. So the family faces a straight budget line with slope $-p$.

Families differ in how much they care about school. Someone who values it highly will give up a lot of consumption for a bit more quality, so their indifference curves are **steep**. Someone who cares less has **flat** ones. Each family picks the point where its curve just touches the line. The keen family ends up at an expensive, high-quality school, the less keen one at a cheap one.

### 5.3 Now add a free school

The government opens a school of quality $\bar{e}$ and charges nothing. In the diagram this adds **one point**: quality $\bar{e}$ with *all* of your income left over. The private line stays where it was.

Take three people with income 100, facing a price of 1 per unit. The free school has quality 20. [practice]

| | Before | After | Private spending falls by | Crowd-out |
|---|---|---|---|---|
| Person 1 (low value) | 10 | **20** | 10 | 50% |
| Person 2 (middle) | 30 | **20** | 30 | **150%** |
| Person 3 (high value) | 60 | **60** | 0 | none |
| Total | 100 | 100 | 40 | 100% |

**Person 1** was buying quality 10. The free school is better *and* saves the fee. This is an easy yes, and it is what the government hoped for.

**Person 2** was buying quality 30. The free school is worse, but it saves 30 of consumption. Is that a good swap? Draw the indifference curve through their old choice. The free school lies *above* it, so they prefer it. They give up 10 units of quality, gain 30 of consumption, and are happier with **less education**.

**Person 3** was buying quality 60. The same saving exists, but dropping from 60 to 20 is too much for someone who cares this much about school. The free-school point lies *below* their indifference curve. They stay where they are.

The state has spent 40 on two places, and average quality hasn't moved. Whether the average rises or falls in practice depends on where families are bunched. If most are like person 2, a free school lowers it (s.5; Gruber p. 313).

(Behind the numbers: $U = (1-a)\ln c + a\ln e$ with $a = 0.1, 0.3, 0.6$.)

### 5.4 Why it happens: a hidden price rise

The puzzle is why person 2 moves *down*. The answer is that the free school changes the price of doing better than the free school.

Before, person 2 paid 30 for 30 units of quality: a price of 1.

After, the first 20 units are available for nothing. Going private still costs the full 30, but it now buys only **10 more** units than the free option. So the price of extra quality has tripled.

$$\text{price of extra quality} = \frac{pe}{e - \bar{e}}$$

This is the sentence to remember: **by making some quality free, the state makes additional quality expensive.**

The formula also explains who is affected. Just above $\bar{e}$ the bottom of the fraction is tiny, so the price is enormous. Far above $\bar{e}$ it approaches the ordinary price $p$. That is why the *middle* of the distribution steps down and the top doesn't.

### 5.5 The root cause is that you can't mix

Suppose person 2 could take the free 20 units and pay for 10 more on top. The extra units would cost 10, as before, and nobody would step down. The problem is that schooling is **indivisible**. In any one year you go to one school or the other. Choosing private means handing back the whole public subsidy.

This is also why $e$ has to mean *quality in a given year*. If it meant years of schooling, you could take free primary school and pay for later stages, and the argument would fail.

It also tells you when to expect less crowd-out. Where tutoring is common, families can use the free school and buy extra hours on top, as a student pointed out in the lecture. The model rules this out by assumption (Gruber p. 311, note 8).

### 5.6 Would a better free school solve it?

Not by itself. Raise $\bar{e}$ from 20 to 40 in the same example. [practice]
- Persons 1 and 2 both move up to 40.
- Person 3 now finds the free school good enough, and drops from 60 to 40.

Average quality rises from 33 to 40, and everyone gets the same. But the state now pays 120, and the person stepping down is a different one. A better free school **moves the problem up the distribution**. It doesn't remove it.

### 5.7 How bad is this, really?

**Nobody in the example is worse off by their own judgement.** Persons 1 and 2 are both happier. The fall in person 2's education is a problem only because of section 4: if people were already choosing too little, pushing some of them lower makes a real failure worse.

**Equity points the other way.** Person 1, who had the least, gained the most. You may well accept person 2's fall as the price of that.

**Tax is missing.** Someone pays the 40. If all three share it, person 3 pays and gets nothing back. That makes the system more redistributive than it looks, if people like person 3 tend to be richer.

**Compare pensions.** Crowd-out also came up the day before, where a public pension can replace private saving. The lecturer's point about education is that, because you can't mix, the replacement can be **bigger than one for one** for some people.

### 5.8 Questions

> [!question]- Q9. Draw the budget set with a free public school. What changes?
> One point is added at $(\bar{e}, y)$. The private line doesn't move. See diagram D1.

> [!question]- Q10. Who gains quality, who loses it, and who doesn't change?
> - **Private choice below $\bar{e}$:** quality rises.
> - **Somewhat above $\bar{e}$:** quality **falls**.
> - **Far above:** no change.

> [!question]- Q11. How do you *prove* on the diagram that person 2 switches?
> Draw their indifference curve through the private choice. If the free-school point lies **above** it, they prefer the free school. Being cheaper isn't proof on its own.

> [!question]- Q12. Why does a free school raise the price of quality?
> To beat it you pay for the **whole** private school and gain only the difference: $pe/(e-\bar{e})$.
>
> Free school at 20, private at 25, price 1: you pay 25 for 5 extra units, or **5 each**.

> [!question]- Q13. How can crowd-out exceed 100%?
> When private spending falls by more than the public money going in. Person 2 drops 30 of spending for a place worth 20.

> [!question]- Q14. Which assumption drives the result? Name something that weakens it.
> **Indivisibility.** Tutoring weakens it, because families can add private hours to a free place.
>
> It also fails if $e$ means *years*: you could take free primary school and pay for later stages.

> [!question]- Q15. Person 2 gets less education. Are they worse off?
> No. They chose it, so they are better off by their own judgement. It is a problem only if they were already choosing too little, because of externalities, credit or mistaken beliefs.

---

## 6. Vouchers and price subsidies

### 6.1 The idea of a voucher

If the trouble is that going private means losing the public money, let the money **follow the child**. Instead of spending $p\bar{e}$ on a free school place, the state gives each family a voucher worth $p\bar{e}$. It can be spent only on education, but at any school, and families can add their own money.

In the diagram, the free school added a single point. The voucher adds a whole **line**. It starts at the same point, quality $\bar{e}$ with all your income left, and then runs down with slope $-p$. An extra unit of quality costs $p$ again, so the hidden price rise has gone.

If education is a **normal good** (people want more of it when they are richer), everyone now chooses at least as much as they did before any policy (s.10–11). With our three people and a voucher worth 20, quality goes from 10, 30, 60 to **20, 36, 72**. Person 2, who fell to 20 under the free school, now rises to 36.

Belgium does something close to this. The government pays each school per pupil, including Catholic schools, and parents pay nothing. That is a voucher paid to the school instead of the family. By the incidence logic of Lecture 1, it doesn't matter which side receives the cheque.

### 6.2 Who is a voucher really different from cash for?

This is a useful point to have ready, because it explains most of what follows. Gruber's version is that a voucher works like a lump-sum grant with a minimum spend attached (p. 313).

Persons 2 and 3 would spend more than 20 on school anyway. For them, 20 of voucher is just 20 of extra income. They spend some of it on school and the rest, in effect, on other things. That is why person 2's quality rises by 6 and not by 20.

Person 1 is different. Given 20 in *cash*, they would choose quality 12. The voucher can't be spent on anything else, so they use all of it and stop at exactly 20. The restriction binds only for people who care least about school, and it is what guarantees a floor.

### 6.3 What vouchers cost, and who pays

The free school cost 40, because person 3 stayed away. The voucher costs 60, because person 3 now collects one too. They were already buying private school, so part of the voucher just frees up their own money: their quality rises by 12 and their other spending by 8.

That is the main objection to giving vouchers to everyone: much of the money is **inframarginal**, paid to people for something they were already doing. Gruber's summary is neat: crowd-out has been removed for person 2 and *introduced* for person 3 (p. 318). Since people like person 3 tend to be richer, it is an equity problem as well.

**One answer is to make vouchers shrink as income rises.** That sends money to families whose choices are more likely to change, stops most of it going to the better-off, and gives extra money to schools in poor areas (Gruber p. 318).

**PS6 adds the tax bill, and the answer changes.** (It is Gruber's problem 13, p. 333.) Three families earn 20,000 each. Under the old system each pays 4,000 in tax and state school places cost 6,000. Under vouchers each receives 6,000, and tax rises to 6,000 to pay for it.

| | Free public school | Voucher system |
|---|---|---|
| Income after tax | 16,000 | 14,000 |
| Using the state school | $c = 16{,}000$, $e = 6{,}000$ | $c = 14{,}000$, $e = 6{,}000$ |
| Going private | $c = 16{,}000 - e$ | $c = 20{,}000 - e$ |

- **Family A** stays at the state school. Same school, 2,000 more tax. **Worse off.**
- **Family C** was already private. They gain a 6,000 voucher and pay 2,000 more tax. **Better off** by 4,000.
- **Family B** switches to private. They gain quality and lose at least 2,000 of consumption. **You can't tell** from the information given. It depends on how much they value education, which is the slope of their indifference curve.

Notice who is paying whom. Family A pays more tax so that family C can be paid for a choice it had already made. Without the tax rise all three would gain, and the question would be trivial. The lesson is to **always ask how the voucher is funded**.

### 6.4 A price subsidy works on the margin

There is a third option: make each unit of quality cheaper. If the state pays $s$ per unit, families face a price of $p - s$.

The difference from a voucher is the difference between an income effect and a substitution effect. A voucher makes you richer but leaves the price of the *next* unit unchanged. A subsidy also makes that next unit cheaper, so you have an extra reason to buy more. For the same public money, it raises education by more.

| Policy | Quality chosen | Average | Public cost | Share going to person 3 |
|---|---|---|---|---|
| None | 10, 30, 60 | 33 | 0 | – |
| Free school | 20, 20, 60 | 33 | 40 | 0% |
| Voucher | 20, 36, 72 | 43 | 60 | 33% |
| Subsidy of 37.5% | 16, 48, 96 | **53** | 60 | **60%** |

**When is the subsidy exactly right?** Go back to the third failure, and suppose everyone underrates the return to each unit of quality by the same amount. Every family then stops too early, because the last unit looks less valuable than it is. The mistake is *on the margin*, so the cure should be too. Set $s$ equal to the part of the return that people miss, and each family chooses as if it could see the truth.

This is the internality tax from Topic 2 with the sign reversed: there we taxed a good people overvalue, here we subsidise one they undervalue. A voucher doesn't do this. It leaves anyone above $\bar{e}$ facing the same price with the same wrong belief. That argument is question (d) of 2023 B2.

**What the subsidy does badly.** The more you buy, the more you receive. In the example, 60% of the money goes to person 3, and person 1 ends up at 16, below the 20 that the voucher guarantees.

### 6.5 Choosing between the three

There is no overall winner. It depends on what you are trying to fix.

| If your main worry is... | Then lean towards | Because |
|---|---|---|
| A guaranteed minimum for everyone | Free school or voucher | Both put a floor at $\bar{e}$ |
| The middle stepping down | Voucher | The money follows the child |
| Everyone choosing too little at the margin | Price subsidy | It lowers the price of the next unit |
| Keeping public money away from the better-off | Free school | They opt out and still pay tax |

The last row is easy to miss. A free school of moderate quality targets itself, because people who want something better leave. The cost is that person 2 steps down. [own]

### 6.6 The case against vouchers

Gruber lists five problems (p. 315–319). The money going to person 3 is one. The others are about how a real market in schools would behave.

**Schools may specialise too much.** Some of the benefit to society comes from everyone learning a common core. A market could supply "football schools" that teach little else. You can regulate that, but the more you regulate, the less choice is left. This matters more in primary school than later.

**Schools may become more segregated.** Children with motivated parents leave, and the rest are left together. The other side has a point too: today, poor families are stuck with their local school, and a voucher lets some of them out. Gruber's judgement is that vouchers would probably *reduce* segregation by race and place and *increase* it by ability and motivation.

**The market may not be competitive.** A rural area can support only one school. And if a big city school fails, someone still has to teach its pupils, so the government won't let it close. A school that knows it is "too important to fail" feels little pressure.

**Some children cost more to teach.** A pupil with special educational needs costs over twice as much on average, but brings the same voucher. Schools then have a reason to put them off. This is adverse selection in the sense of Topic 4, with schools choosing pupils. Bigger vouchers for costlier pupils would help, but need is hard to measure.

I would add a sixth. **Fees may rise.** If private places are scarce, vouchers give more families the money to compete for the same seats, and schools can keep part of it. Lecture 1 made this point about housing vouchers and landlords. [own application]

### 6.7 Questions

> [!question]- Q16. Why does a voucher avoid the crowd-out?
> You keep the public money when you go private, and can add to it. The line shifts out in parallel, so an extra unit still costs $p$. If education is a normal good, nobody chooses less.

> [!question]- Q17. For whom is a voucher the same as cash?
> For anyone who would spend more than the voucher on school anyway. It differs from cash only for people who would have spent less, whom it pushes up to $\bar{e}$.

> [!question]- Q18. PS6: taxes rise from 4,000 to 6,000 and everyone gets a 6,000 voucher. Who wins?
> - **A,** stays public: **worse off** by 2,000 of consumption.
> - **C,** already private: **better off** by 4,000.
> - **B,** switches: **can't tell**. It depends on the slope of B's indifference curve.
>
> With no tax rise, everyone would gain.

> [!question]- Q19. Why does a voucher scheme cost more than a free school of the same quality?
> It also pays families who were **already** private. They change little, so much of the money is inframarginal.

> [!question]- Q20. Same budget, voucher or price subsidy: which raises average quality more, and why?
> The **subsidy**. It makes each extra unit cheaper, so people are richer *and* face a lower price. For most people the voucher only makes them richer.

> [!question]- Q21. When is a uniform price subsidy exactly right?
> When everyone underrates each unit of quality by the **same** amount. Set $s$ equal to the missed return and each person chooses as if they saw the truth. If the mistakes differ, one rate can't fit all.

> [!question]- Q22. When would you still pick the voucher?
> When you care about the **bottom**. It guarantees everyone at least $\bar{e}$. The subsidy leaves low-demand families lower and sends most of the money to big spenders.

> [!question]- Q23. Private places are fixed in number. What does a universal voucher do?
> Families compete for the same places, so **fees rise** and schools capture much of the voucher. Supply has to be able to expand. [own application of Lecture 1]

> [!question]- Q24. Give four problems with vouchers, other than cost.
> 1. **Specialisation:** schools neglect the common core.
> 2. **Segregation:** by ability and motivation in particular.
> 3. **Weak competition:** few schools in rural areas, and failing schools that can't be allowed to close.
> 4. **Special needs:** costly pupils bring the same voucher, so schools avoid them.
>
> (Gruber p. 315–319)

> [!question]- Q25. How would you design a voucher to meet the cost, equity and special-needs objections?
> - **Shrink it with income,** so less goes to families already paying.
> - **Raise it for pupils who cost more to teach.**
>
> **Limit:** need is hard to measure, so schools can still pick the cheaper pupils within each band.

---

## 7. Making public schools good

### 7.1 The problem

So far the free school offered quality $\bar{e}$ because the government said so. But a government doesn't teach. It hires a head and teachers, and tells them what standard it wants. The question is what makes them deliver it.

In an ordinary market the answer is that customers leave. A free school is protected from that, because leaving means paying the **whole** private fee. It attracts pupils partly because it is good and partly just because it is free.

**How much slack does that create?** In our example, person 1 stays until quality falls below about 4, and person 2 until about 13. The school could let quality drop from 20 to 13 and lose nobody. [practice]

The lecture covers three ways to restore some pressure: competition from private schools, competition between local governments, and rules with monitoring.

### 7.2 Competition from private schools

Give everyone a voucher and the protection disappears. Families can now buy quality 20 elsewhere at no extra cost. If the public school slips to 19, there is no reason to stay. It has to match what the money would buy.

So vouchers have **two** separate efficiency arguments, and exam questions like to ask for both:
1. They remove the **price distortion**, which is about families' choices (section 6.1).
2. They create **pressure on public schools**, which is about schools' behaviour.

The second doesn't need private schools to be *better*. It only needs them to be a credible alternative. That matters when you read the evidence in section 9.4, most of which asks a different question.

The first argument also has a second half: **matching**. The model ranks schools from worse to better, as if everyone agreed. In reality a school that suits one child may not suit another. Slide 12 says vouchers let families match school to taste, and Gruber calls this *consumer sovereignty* (p. 314).

### 7.3 Competition between local governments

Tiebout's idea is that public providers can compete even with no private sector at all. If the next town's schools are better, families can **move** there. A local government that lets its schools slide loses residents. People "vote with their feet".

This was a reply to the Topic 2 view that public goods are always under-provided.

It works only under conditions that often fail:

- **Moving must be cheap.** If it isn't, each school has a captive audience.
- **Schools must be decisive.** A town offers a bundle: parks, transport, policing. One with beautiful parks can keep families despite a poor school.
- **There must be room.** If housing is limited, demand for good schools pushes up house prices instead of moving people. Richer families then buy access, and the "free" school has an entry fee: the house. The lecture's example is London's catchment areas.

**Is there evidence that it works?** One well-known US study found better results and lower spending in areas with more school districts to choose from (Hoxby 2000). It has been disputed since (Gruber p. 315).

**Vouchers and Tiebout work well together.** Once school choice doesn't depend on your address, you can pick a town for its parks and policing, and a school for its teaching. Towns then compete on the services that are left. This is called **Tiebout unbundling**.

### 7.4 Rules and targets

The third approach is to say what schools must do and check that they do it. Belgium ties public money to a set curriculum for each grade. The difficulty is deciding what to check.

**The US No Child Left Behind Act** rewarded schools for their pupils' results in standardised tests (s.13). Three things followed:
- **Teaching to the test.** Pupils improved more on the tests that counted than on broader measures of ability.
- **Selection.** Schools reclassified weak pupils as having special needs, so that they didn't have to sit the test. The slide calls this "adverse selection".
- **Cheating.** Teachers with more at stake were more likely to give pupils the answers. Some schools even served higher-calorie lunches around test time.

**It wasn't all bad.** Several studies find that accountability raised test scores. In Texas, pupils at schools under threat of sanctions were later more likely to finish college (Gruber p. 322). So the fair verdict is that incentives work, on whatever you choose to reward.

The general lesson is that **rewarding what you can measure pulls effort away from what you can't**. STAR sharpens this. Its best classrooms produced gains that had disappeared from test scores within a few years, but showed up in earnings two decades later (section 10.5). A system based on later test scores would have rated them as no better than average.

### 7.5 Questions

> [!question]- Q26. Why can a free school get away with falling quality?
> Leaving means paying the whole private fee. Being free gives it room to slip before anyone goes.

> [!question]- Q27. State the two efficiency arguments against free public provision, and how vouchers answer each.
> 1. **Price distortion:** extra quality becomes dear. Vouchers carry the money with the child.
> 2. **Weak incentives:** no pressure to be good. Vouchers let families leave.

> [!question]- Q28. What is Tiebout's argument, and what does it need?
> Families can move, so local governments compete. It needs cheap moving, schools that matter enough in the decision, and enough housing.

> [!question]- Q29. How does Tiebout competition create inequality?
> Good schools push up house prices, so only richer families can buy in. A "free" school then has an entry fee: the house.

> [!question]- Q30. What went wrong with No Child Left Behind?
> Teaching to the test, cheating, and keeping weak pupils out of the exam. Rewarding one measure pulls effort away from everything unmeasured.
>
> **For balance:** test scores did rise, and Texas pupils in threatened schools were later more likely to finish college (Gruber p. 322).

> [!question]- Q31. How does STAR strengthen the case against judging schools on later test scores?
> The kindergarten gains **vanished** from tests by grade 4 and came back in earnings. A test-based rule would have scored a good classroom as useless.

---

## 8. Human capital or signalling?

### 8.1 One fact, two stories

How much should the state spend on education? The cost side is simple accounting. The return side starts from one very solid fact: people with more education earn more.

Two theories can each explain that fact on their own, and they disagree about what it means. Slide 16 puts them in one line each:
- **Human capital:** education ⇒ ability ⇒ wages.
- **Signalling:** ability ⇒ education ⇒ wages.

**Human capital.** School teaches skills. Skilled people produce more, so employers pay them more. More education means more output.

**Signalling (Spence 1973).** Gruber calls it *screening*. People arrive at school with different ability. School doesn't change it. But the able find school easier, so finishing it shows employers that you are able. Education *reveals* skill and doesn't create it.

| | Human capital | Signalling |
|---|---|---|
| Why graduates earn more | They are more productive because of school | They were more productive all along |
| Does more education raise output? | Yes | Not directly |
| Should the state subsidise it? | Yes, given the failures in section 4 | No, though degrees still have a use |

### 8.2 How the signal works

Employers can't see how good a new hire will be. If they can't tell people apart, they pay everyone the **average**. The most able would like to say "I am worth more than this", but anyone can say that.

What would be convincing is something the less able **wouldn't** copy. It must be costly, and it must cost them more. Education fits. The cost isn't mainly tuition. It is the effort of getting through the exams, which is lower if you find the work easy.

**In numbers [practice].** Half of workers are able and produce 50. Half are less able and produce 30. A year of education costs an able person 2 and a less able person 5.

*Without education,* employers pay everyone the average, 40.

*With education,* suppose employers pay 50 to anyone with at least $\hat{e} = 4$ years and 30 to everyone else.
- **A less able person** who copies gets $50 - 5 \times 4 = 30$. That is no better than stopping at once, so they don't copy.
- **An able person** gets $50 - 2 \times 4 = 42$, which beats 30. They stay for four years.

Now look at it from the employer's side. Everyone with four years *is* able, and everyone without *isn't*. The belief turns out to be true, so nobody has a reason to change. A regression on this world would show wages rising by 5 for each year of education, although **school taught nobody anything**.

### 8.3 What has to be true

1. **Ability is hidden.** Workers know their own, employers don't. If employers could see it, no signal would be needed.
2. **Ability matters for output**, and exists before school.
3. **Education is cheaper for the able.** This is the heart of the model. If it cost both types the same, whatever was worth doing for one would be worth doing for the other. Everyone would copy, and the degree would say nothing.
4. **Employers can see the education** and pay according to what it implies.

### 8.4 Why this isn't just "ability bias"

It is easy to confuse signalling with the usual worry that ability is an omitted variable. They are different, and the difference is worth a sentence in an exam.

With **ability bias**, able people would earn more even without the degree. The degree does nothing for your wage, and a good research design would find a zero effect.

With **signalling**, the degree *does* raise your wage. Turn up without it and you are paid 30, not 50. A perfect experiment would find a large causal effect on the wages of the person who got it. What it doesn't raise is what you **produce**.

So showing that *one person's* degree raises *that person's* wage can't settle which story is right. [own] You need evidence about *why* the wage rises, which is what section 9.3 looks for.

### 8.5 What it means for policy

**A general subsidy is wasteful.** Suppose the state pays 1 of each year's cost. Copying now costs the less able only 4 a year, so four years would be worth it for them ($50 - 4 \times 4 = 34$, more than 30). To keep the signal meaningful, employers must raise the bar to five years. The same people end up in the same jobs, but the real cost of each able person's signal has gone from 8 to 10. This is **credential inflation**: more education, no more output. Gruber describes it as a negative externality: each extra graduate lowers the value of everyone else's degree (p. 324).

**But abolishing education isn't free either.** Remember what happens without a signal. Able people are paid the average, and some of them have better options. Suppose they can earn 41 working for themselves. At a wage of 40 they leave. The average of those who remain falls to 30, and firms are left with the less able only. This is the **unravelling** from health insurance: hidden information drives out the good types one by one. If able people are most productive working together in firms, something real is lost.

| World | What an able person yields, net of schooling |
|---|---|
| Employers can see ability | 50 |
| Hidden ability, with signalling | 42 |
| Hidden ability, no signal, they work for themselves | 41 |

Signalling is therefore **second best**. It is wasteful compared with a world where ability is visible, and useful compared with one where the market falls apart. In a first-best world there would be no education at all (s.17). So the state should **support having schools**, because they make signalling possible, but **not necessarily subsidise** people to attend them. That distinction is the slide's, and it is the best one-line answer to 2026 A6.

**The tax argument weakens too.** In section 4 the state gained because education raised output. Here the able person's higher wage is matched by a lower wage for those now identified as less able. Total output is the same, so total tax is too. [own]

### 8.6 The arms race

Nothing in the model says that the bar must be four years. Anything from 4 to 10 keeps the types apart. Suppose custom settles on 6.
- An able person nets $50 - 12 = 38$. A less able person gets 30.
- If nobody signalled, everyone would get 40.

**Everyone would be better off if nobody bothered.** Yet no able person can stop alone. The one who does is taken for less able, and gets 30 instead of 38. It is like everyone standing up at a concert: each person sees better by standing, and all would be more comfortable sitting.

This is the last part of 2023 B2. A single student who underrates the return to education makes a costly mistake. If *all* students underrate it, they may all stop signalling and all gain. Note the "may": at a bar of 4 years the able net 42, more than 40, and would rather keep the signal.

### 8.7 Which story is right?

Almost certainly both. Gruber's reading of the evidence is that **most** of the return is human capital, with some signalling value in completing a degree (p. 325). The lecturer thinks signalling could explain a fair part, but not all. The larger that part, the weaker the case for subsidy.

The mix probably differs by stage. A five-year-old learning to read is acquiring a skill, and no employer will ever ask about it. A final exam for a degree is more likely to be doing some signalling. [own]

### 8.8 Questions

> [!question]- Q32. What does Spence's model need?
> 1. Workers know their ability, employers don't.
> 2. Ability differs, and matters for output.
> 3. Education is **cheaper for the able**.
> 4. Employers see education and pay on what it implies.

> [!question]- Q33. Productivity is 80 or 50. A year costs the able 3 and the less able 6. Which $\hat{e}$ separate them? [practice]
> - Low types don't copy: $80 - 6\hat{e} \le 50$, so $\hat{e} \ge 5$.
> - High types still want it: $80 - 3\hat{e} \ge 50$, so $\hat{e} \le 10$.
>
> Anything from **5 to 10**.

> [!question]- Q34. What happens if education costs both types the same?
> Whatever is worth doing for one is worth doing for the other. Everyone copies or nobody does, and education says nothing about ability.

> [!question]- Q35. "Education causally raises wages, so it builds human capital." What is wrong?
> In Spence's world getting the degree *does* raise your wage. It changes what employers **believe**, not what you **produce**. The private return is real and the gain in output is zero.
>
> **Don't overclaim, though.** If a law keeps *everyone* in school longer and wages still rise, signalling has trouble explaining it. The course treats that as evidence for human capital (s.18).

> [!question]- Q36. What does pure signalling imply for policy?
> - **Support schools existing.** They make signalling possible. Without it, able people may leave and the market can unravel.
> - **Don't necessarily subsidise attendance.** That raises the bar and wastes effort, and each extra graduate devalues the others' degrees.
>
> (s.17; Gruber p. 324)

> [!question]- Q37. How is signalling like adverse selection, and how is it different?
> **Same root:** one side knows more. **Different response:** in insurance the uninformed side sees only who turns up. Here the informed side *acts* to reveal itself.

> [!question]- Q38. One student underestimates the return to a degree. Then all of them do. Compare. (2023 B2e)
> - **One:** skips the degree, is taken for low ability, earns less. Worse off.
> - **All:** nobody signals, everyone gets the average wage and saves the cost. **Could** all be better off.
>
> With the numbers in 8.6: 30 instead of 38 alone, but 40 instead of 38 together.

> [!question]- Q39. Suppose poor but able students can't afford to signal. What does a degree then show? [own]
> Partly family income. That gives an equity reason to help with access even in a signalling world, through targeted aid rather than a general subsidy.

---

## 9. Measuring what school does

### 9.1 Why it is hard

Someone who goes to university differs from someone who doesn't in many ways besides the degree: ability, family, ambition, health. If graduates earn more, part of the gap would be there anyway.

In the raw data, each extra year of education goes with about 7% higher earnings (Gruber p. 323). The ideal experiment would take people who are identical beforehand (*ex ante*, s.18), give them different amounts of schooling at random, and wait thirty years. The designs below try to get close to that.

### 9.2 Four substitutes for the ideal experiment

**Identical twins** (Ashenfelter & Rouse 1998, s.18). Twins share genes and usually a home. If one studies longer and earns more, ability can't explain it. The weakness is that *something* made one of them study longer, perhaps better health or a good teacher, and that may affect earnings too.

**Changes in the school-leaving age.** When a country raises the minimum age from 16 to 17, some teenagers stay who would have left. Compare those just caught by the law with those just missed. In PP419 terms the law is an **instrument**: the first stage is schooling, the second stage is earnings. The result applies to people the law forced to stay, who may gain more or less than a typical student. US studies compare states that changed their laws with states that didn't.

Across the quasi-experimental studies, a year of schooling raises wages by **7 to 10%** (Gruber p. 326). Correcting for selection doesn't make the return disappear.

**Building schools** (Duflo 2001, s.18). Indonesia built over 61,000 primary schools in the 1970s, more in some regions than others. Compare young people with those already too old to benefit, in regions that got many schools and regions that got few. This is a difference-in-differences ([[PP419_T3_Difference-in-Differences]]). Schooling rose more where more schools were built, and so, years later, did wages (Gruber p. 326).

**Lotteries.** When a school has more applicants than places and draws lots, winners and losers are alike except for luck. This is the closest to a real experiment, but it covers only people who applied.

### 9.3 Skills or signals: what the evidence says

These designs remove **selection**. The course also reads them as evidence for **human capital** (s.18; Gruber p. 326). That takes one more step, and it is worth being able to explain it. [own]

If *one* person gets more schooling, a signal would raise their wage too. But suppose the law makes *everyone* stay until 17. Then staying until 17 says nothing about who is able. In a pure signalling world wages shouldn't rise, and yet they do. A sceptic can only reply that employers didn't know about the law.

Two tests go after signalling more directly.

**Change something employers can't see.** This is the clever part of using STAR. An employer looks at your degree. They don't know how many children were in your kindergarten class, or how good the teacher was. If those things affect your earnings twenty years later, you must have learned something (Lecture; s.18). One caution: better classrooms also made children more likely to attend college, and employers *can* see that. [own]

**Look at the diploma itself.** If education is a signal, finishing should pay off by more than the last year of learning is worth. This is the *sheepskin effect*. Early studies found one: diploma holders earned 10–25% more than people with similar scores and years of schooling. But a later study compared people who **just passed** and **just failed** the high school exit exam, and found that the diploma itself made little difference (Martorell & Clark 2010, in Gruber p. 326). That is a regression discontinuity ([[PP419_T5_Regression-Discontinuity]]), and it counts against signalling, at least for high school.

### 9.4 Do private schools do better?

Comparing average results tells you almost nothing, because the pupils are different. The lecturer's complaint about league tables is that parents credit the school with what its intake would have achieved anywhere.

**The lottery solution: Rouse (1998), s.14.** From 1990, low-income families in Milwaukee could apply for a voucher worth about \$3,200. Private schools with too many applicants had to draw lots. Everyone in the draw *wanted* to go, so motivation is the same on both sides, and the only difference is luck. Winners' maths scores grew 1–2% a year faster. Reading didn't change (Gruber p. 321).

**Elsewhere, results vary.** In **Colombia**, where vouchers were also given out by lottery, winners were 10% more likely to finish eighth grade and scored higher on tests. The programme cost the government \$24 per winner and raised wages by \$36–300 a year (Gruber p. 321). A later lottery study in Louisiana found that vouchers *lowered* maths scores by 0.4 standard deviations, perhaps because weaker private schools joined the scheme (Abdulkadiroğlu, Pathak & Walters 2018) [outside].

**Even a clean lottery leaves two questions open.**

*Is it the school or the classmates?* A winner gets different teachers and different peers together. If the gain comes from sitting next to stronger pupils, it isn't something the school is doing.

*Does it scale?* A lottery moves one child into a school that otherwise stays the same. A national policy moves everyone, which changes who sits in every classroom. The gain measured for the first child may not survive that. Nor does the lottery tell you how public schools react to competition, which was the second argument for vouchers. The slide puts it this way: the **partial** equilibrium effect is easy to identify, but what about the **general** equilibrium effect? For that you need whole systems. Studies there disagree: some find that public schools improve when vouchers spread, but the evidence for Canada and Chile points both ways (Gruber p. 320, note 15).

### 9.5 Questions

> [!question]- Q40. Give two reasons why the wage gap between graduates and others doesn't show what school *teaches*.
> 1. **Selection:** abler people get more education and would earn more anyway.
> 2. **Signalling:** the degree itself is rewarded, even if it taught nothing.
>
> Good designs remove the first. The second needs more: a reform that moves a *whole* cohort, or a change that employers can't see.

> [!question]- Q41. Why isn't comparing identical twins a perfect experiment?
> Something made one twin study longer: health, motivation, a teacher. That may affect earnings too.

> [!question]- Q42. Set up the school-leaving-age design in PP419 terms.
> - **Instrument:** being in a cohort covered by the new law.
> - **First stage:** more schooling. **Second stage:** earnings.
> - **Exclusion:** the law affects earnings only through schooling.
> - **Estimates:** the effect for people the law forced to stay on.

> [!question]- Q43. Set up Duflo's study of school building in Indonesia.
> - **Treated:** children young enough to use the new schools, in regions where many were built.
> - **Comparisons:** older people in the same regions, and both age groups in regions with few new schools.
> - **Method:** difference-in-differences. **Assumption:** without the schools, the gap between young and old would have moved in parallel across regions.
> - **Result:** more schooling, then higher wages.

> [!question]- Q44. How can an exam pass mark test signalling?
> People who just pass and just fail have almost the same skills, but only one group holds the diploma. Under signalling their pay should jump at the pass mark.
>
> For the US high school diploma it barely does (Gruber p. 326), which counts **against** signalling.

> [!question]- Q45. Why does a lottery among applicants solve the selection problem?
> Everyone in the draw wanted the place. Luck alone separates winners from losers.
>
> **PP419 detail:** some winners don't enrol. Comparing winners with losers gives intent-to-treat. Dividing by the difference in enrolment gives the effect for those who enrol because they won.

> [!question]- Q46. A lottery finds that private schools help. Should we move everyone?
> It doesn't follow. The gain may come from classmates, and moving everyone changes who the classmates are. A lottery also can't show how public schools respond to competition.

> [!question]- Q47. Why might vouchers do more in Colombia than in Milwaukee?
> In poorer countries public schools may be weaker and private schools are a closer substitute, so moving changes more (Gruber p. 321). A result from one country needn't carry over to another.

---

## 10. Case study 1: Project STAR (Chetty et al. 2011), essential reading and PS6

### 10.1 The paper on one card

| | |
|---|---|
| **Question** | Do better early classrooms raise earnings in adulthood? |
| **Experiment** | Tennessee, 1985–89. 11,571 children and their teachers randomly assigned to classrooms *within* 79 schools, kindergarten to grade 3 |
| **Treatment** | Small class (15.1 on average) or large (22.6), for about two years |
| **New data** | Tax records, with 95% of children matched, earnings at 25–27 |
| **Class size** | +4.8 percentiles on tests, +1.8 points in college attendance at 20. **No significant effect on earnings** |
| **Teacher experience** | Kindergarten teacher with over 10 years: +\$1,093 a year (6.9%) |
| **Class quality** | Classrooms matter: 1 SD is worth \$1,520 a year (9.6%) |
| **Surprise** | Test gains fade by grade 4, then the benefit reappears in earnings |

### 10.2 Why the paper mattered

STAR was already a famous experiment (s.19). Earlier studies had shown that small classes, better teachers and better classmates raise test scores. But what governments care about is the lives people lead, and nobody knew whether the gains lasted. The new step was **data**, not design: the authors matched the children to US tax records twenty years later.

The paper opens with a striking picture. Rank five-year-olds by their score at the end of kindergarten, and their average earnings at 25–27 rise steadily along the ranking. This is only a **correlation**, but it shows how early the gaps appear. The real question is whether earnings follow if you *improve* the classroom.

### 10.3 Question one: what does class size do?

This part is simple. Children were assigned to small or large classes by lot within their school, so you can compare them directly. Some children moved between class types later, perhaps because parents pushed for it. To avoid that bias the authors stick with the **original** assignment. This is intent-to-treat (p. 1599).

**Can we trust the lottery?** The tax data allow a better check than earlier studies had. Parents' income, savings, home ownership and marriage don't predict who got a small class (p. 1607). And the share of children who could be found in the tax records is the same across classrooms, so the groups haven't drifted apart since (pp. 1610–11).

**The results need careful wording.** Small classes raised test scores by 4.8 percentiles and college attendance at 20 by 1.8 points, from a base of 26.4%. They also improved an index of other outcomes, such as retirement saving and home ownership. But there was **no detectable effect on earnings**. The estimate is close to zero, and the range around it runs up to a gain of about 3.4%.

So the honest summary is "we can't tell", not "class size doesn't matter".

### 10.4 Question two: does the classroom as a whole matter?

Most of what makes a class good can't be seen in the data. The authors get at it in two steps.

**Step 1: do classrooms matter at all?** Suppose they didn't. Because children were placed at random, average earnings would then differ across classrooms only by luck. The authors test whether the differences are *bigger* than luck would produce. They are. Being in a class one standard deviation better is worth about 9.6% of earnings. This tells you that something about the room matters, but not what.

**Step 2: are the rooms that raise scores the same ones that raise earnings?** You need some measure of how good a class was. The authors use the test scores of the child's **classmates** at the end of the year. If a room had an excellent teacher, everyone in it will have done well.

*Why leave the child's own score out?* An able child raises the class average and also earns more later. Including them would create a link between "class quality" and earnings even if classrooms did nothing. The leave-out mean removes that.

*What does it capture?* Everything that moves the whole room's scores: the teacher, the classmates, even building work outside the window. It is an all-in measure. It is **not** an estimate of peer effects, although it is built from peers' scores. The authors are emphatic about this (p. 1596), and it is the most common mistake people make with the paper.

*What does it miss?* Anything that helps children but doesn't show up in their classmates' test scores, such as a calm atmosphere or social skills (PS6).

The answer to step 2 is yes. A class one standard deviation better on this measure raises earnings by about 3%. That is smaller than 9.6% because it counts only the part of classroom quality that shows up in scores.

### 10.5 Fade-out and re-emergence

This is the result most worth remembering. Take children who had a kindergarten class one standard deviation better, and follow them:

| Measured by | Effect |
|---|---|
| Test score, end of kindergarten | +6.3 percentiles |
| Test score, grade 1 | +1.5 percentiles |
| Test score, grade 4 onwards | Not significant |
| Earnings predicted from grade 4 scores | Under \$50 a year |
| **Actual** earnings, age 25–27 | **+\$483 a year** |

If you had stopped at grade 4, you would have concluded that a good kindergarten class makes no lasting difference. Then the benefit comes back in adulthood.

**Where was it hiding?** The authors point to **non-cognitive skills**: effort, initiative, not disrupting the class. Teachers rated these in grades 4 and 8. Children from better kindergarten classes still scored higher on them, at ages when their test results were no different. These ratings predict earnings well but barely predict later test scores (pp. 1652–54). So a skill could be learned at five, stay invisible to exams, and pay off at work. The authors call this evidence suggestive, not proof.

**The policy lesson** is uncomfortable for test-based accountability. Later test scores can say "no effect" about a programme that changed lives. End-of-year scores did better as a guide.

### 10.6 Teachers or classmates? PS6's question

A government would like to know which ingredient to buy. The data can't say. Each teacher appears with only one class, so good teachers and good classmates never vary separately.

**What would solve it?** A second year in which teachers are shuffled at random across classes. The same teacher would then be seen with different children. Whatever follows the teacher from class to class is the teacher effect, and what is left is peers and everything else. Later work by Chetty and co-authors (2014) uses several years of data per teacher. It finds that a teacher's value-added shows up quickly and persists (s.21).

**The experience result is a good trap.** Children given a kindergarten teacher with over ten years' experience earned 6.9% more. But experience wasn't given to teachers at random. Those who have lasted ten years may be the ones who are good at it or love it. So the finding supports "this kind of teacher is better", not "more years make a teacher better" (p. 1628). It also vanishes for children who joined in grades 1–3.

Your class notes sum it up as *no clean policy conclusion*. The paper shows that the stakes are large, not what to do about them.

### 10.7 Turning it into money

Present value of extra lifetime earnings, for a class of 20 (pp. 1656–57):

| Improvement | Value | How solid is it? |
|---|---|---|
| Class quality, +1 SD for one year | \$782,000 | Estimated, but not something you can order |
| Class one-third smaller, direct estimate | \$2,057 | Far too imprecise: the range includes large losses and gains |
| Class one-third smaller, predicted from test scores | \$189,000 | Assumes size works like class quality in general |
| Teacher quality, +1 SD for one year | \$107,000–214,000 | Borrowed: uses *other* studies' estimates of teacher effects |

**Slide 20 differs in two places.** It gives \$4–189K for class size and \$170–214K for teachers. The paper has \$2,057 and \$107,000 as the lower ends. Section 16.2 explains.

Read the last column before you quote the middle one. The largest number belongs to something no minister can order, and the ones a minister could act on are predictions. All assume that the percentage gain at 27 lasts for life.

**On costs,** a class one-third smaller needs about **half as many teachers again**, not a third more ($22.6 / 15.1 \approx 1.5$). [own]

### 10.8 Strengths and limits

The strengths are real randomisation, almost no attrition, and outcomes that matter. The limits are just as important:
- Earnings stop at 27, before careers settle. Small-class children went to college more, so gains may come later.
- The sample is one state in the 1980s, with poorer schools over-represented.
- Classes were mixed at random, so they differed little in their pupils. The study has little power to detect peer effects.
- **It may not scale.** California cut class sizes across the whole state from 1996, at over \$1 billion a year, and saw little benefit. One explanation is that it had to hire many underqualified teachers (Gruber p. 328). A trial in 79 schools never faces that problem.

### 10.9 What the slides want you to take away (s.21)

1. **Early classrooms matter, and the effects last.** That strengthens the equity case for giving children equal schools.
2. **Test scores give an incomplete picture.** Gains can fade from scores and still show up in adult life.
3. **We are still learning what makes a class or teacher good.** Experienced teachers do better, and classmates' scores are a good summary of class quality.

### 10.10 Questions

> [!question]- Q48. State STAR's design and its two key assumptions.
> Children and teachers were randomly assigned to classrooms within schools.
> 1. The randomisation worked: parents' characteristics are balanced.
> 2. No difference in who goes missing: 95% matched, evenly across classrooms.

> [!question]- Q49. What does regressing earnings on classmates' scores capture? What does it miss? (PS6)
> - **Captures:** overall class quality. Teacher, peers and anything else that moves the whole class's scores.
> - **Misses:** effects that never show in scores, such as atmosphere and non-cognitive skills.
> - **Isn't:** an estimate of peer effects.

> [!question]- Q50. Why leave out the child's own score?
> Otherwise an able child raises both the class average and their own earnings, which fakes a classroom effect.

> [!question]- Q51. Leaving the child out isn't quite enough. Why, and how do the authors respond?
> An able child may also lift classmates' scores, so the link sneaks back in (reflection bias). But then class quality should predict the child's **grade 8** scores too, and it barely does. The bias is at most \$9 of the \$57 effect (p. 1644).

> [!question]- Q52. Did small classes raise earnings?
> **No detectable effect.** The estimate is +\$4 a year without controls and −\$124 with them. The upper end is +\$535 (3.4%).
>
> They did raise test scores and college attendance. The study is too small to rule out a modest gain, so say "imprecise", not "zero".

> [!question]- Q53. Class quality is worth 9.6% in one place and about 3% in another. Why?
> - **9.6%** is the spread of *all* classroom effects on earnings.
> - **2.9%** is only the part that moves with classmates' test scores, which are a noisy measure.
>
> About one-fifth of the variation in classroom effects comes through test scores (p. 1649).

> [!question]- Q54. Is STAR useful for hiring teachers and forming classes? (PS6)
> Only partly. It shows that the **stakes are large**. It can't say which ingredient to change, because teachers and peers are bundled. Your class notes put it as: no clean policy conclusion.
>
> Repeated data on the same teachers would help. Even then, a good teacher takes a few years to identify.

> [!question]- Q55. STAR found that small classes raise test scores. California cut class sizes statewide and saw little. Explain.
> The trial changed 79 schools. The statewide reform needed thousands of new teachers at once, and many were underqualified. That is a **general equilibrium** effect: the policy changed the quality of teaching as well as the size of the class (Gruber p. 328).

> [!question]- Q56. How does STAR support human capital over signalling? How might a sceptic reply?
> Employers never see your kindergarten class, so a wage effect suggests real skills. **Sceptic:** better classes also raised college attendance, which employers do see. [own]

---

## 11. Case study 2: Income segregation across colleges (Chetty et al. 2020), essential reading

The lecture mentions this work only briefly. It supplies the evidence for section 4.6: who actually benefits from higher education?

### 11.1 The paper on one card

| | |
|---|---|
| **Question** | Does US higher education raise social mobility or cement advantage? |
| **Data** | Nearly all US college students 1999–2013: tax records, plus SAT/ACT scores. Main results for people born 1980–82 |
| **Segregation** | Top-1% children are **77 times** as likely as bottom-fifth children to attend an Ivy-Plus college |
| **Outcomes** | Rich and poor students from the *same* college earn similar amounts |
| **Simulation** | Changing who goes where could cut the rich–poor gap in reaching the top fifth by 15–27% |
| **Key assumption** | 80% of the earnings differences between colleges are causal |

### 11.2 Who goes where

At the twelve "Ivy-Plus" colleges, 14.5% of students come from the richest 1% of families and 3.8% from the poorest fifth. The top 1% alone sends more students than the entire bottom half. At community colleges the picture reverses. Across the system as a whole, colleges are about as segregated by income as the neighbourhoods children grew up in.

**It isn't mainly about fees.** The poorest students pay very little at elite private colleges, because of financial aid. Yet they are *less* likely to be found there than at the top public universities (p. 1587). Whatever keeps them out comes before the bill.

### 11.3 What happens afterwards

Across the country, children of the richest parents end up about 29 percentiles higher in the earnings ranking than children of the poorest. Now compare rich and poor students who went to the **same** college. The gap shrinks to roughly 10 or 11.

So most of the difference in outcomes lies *between* colleges, not within them. If poor students did badly wherever they went, moving them would achieve nothing. Because they do nearly as well as their richer classmates, **which college they attend** looks important.

### 11.4 Which colleges move people up?

A college can help mobility in two ways: by letting poor students in, and by getting them into good jobs. The paper multiplies the two:

$$\text{mobility rate} = \text{share of poor students} \times \text{share of them who reach the top fifth}$$

| | Poor students | Reach top fifth | Mobility rate |
|---|---|---|---|
| Ivy-Plus | 3.8% | 58% | 2.2% |
| Cal State LA | 33.1% | 29.9% | **9.9%** |

Elite colleges do extremely well by the few poor students they admit. Some mid-tier public colleges do fairly well by a great many, and so move a larger share of their students up.

A mobility rate is a **description**. A college may score well because it teaches well, or because it attracts able poor students. The paper is careful to say it can't separate the two here.

### 11.5 What if places were given out differently?

The authors then simulate two rules, holding the number of places at each college fixed.

| Rule | Bottom fifth at Ivy-Plus | Mobility gap closes by |
|---|---|---|
| Today | 3.8% | – |
| **Income-neutral:** same test score, same chance | 4.4% | 15% |
| **Need-affirmative:** 160 SAT points for the poorest, less for the middle | 11.8% | 27% |

**The first rule hardly helps the poorest at the top.** That is surprising until you look at the scores: only 3.7% of students with 1300 or more come from the bottom fifth. The gap opens **long before anyone applies**. The big winners are the middle class, whose share at Ivy-Plus colleges rises from 28% to 38%. The paper calls them the "missing middle".

**The second rule does much more,** because it lets poor students into colleges where people earn more. The boost it needs, 160 points, sounds large. It is about what elite colleges already give the children of alumni (p. 1621).

### 11.6 The weak link

Everything in 11.5 depends on one question. When graduates of a college earn more, how much is **caused** by the college, and how much is who they were already? If it is all selection, moving students changes nothing.

There is no natural experiment for every college in America, so the authors use controls. They compare students with the same test scores, parental income and race. Then they add the set of **colleges each student applied to**. Two people who applied to the same places are likely to have similar ambition and confidence, even if they ended up in different ones. After these controls about 85% of the gap between colleges remains, and they assume 80%.

If the true figure were 50%, the best case would fall from about 27% to about 17%. The conclusion weakens but survives.

**What to criticise:**
- It is still selection on observables. The application set helps, but it can't capture everything.
- Each college's effect is held fixed even when its student body changes completely. That ignores peer effects, which STAR says we can't separate out.
- The number of places is fixed, so for each student who moves up another moves down.

### 11.7 The two papers together

STAR says that classrooms at age five to eight change adult lives. This paper says that by eighteen very few poor children have the scores for the best colleges. Put together, they make the case for spending **early**, where nearly every child attends. Opening up admissions on merit alone helps the middle more than the bottom.

### 11.8 Questions

> [!question]- Q57. College X has 5% poor students and 60% of them reach the top fifth. College Y has 30% and 25%. Which has the higher mobility rate? [practice]
> X: $0.05 \times 0.6 = 3\%$. Y: $0.3 \times 0.25 = 7.5\%$. **Y.**
>
> This describes, it doesn't prove. Y may *add* more, or may attract abler poor students.

> [!question]- Q58. Rich and poor students from the same college earn similar amounts. Why does that matter?
> It means most of the gap lies in **which** college people attend, so changing access could change mobility.

> [!question]- Q59. Why would income-neutral admissions barely raise the share of the poorest at Ivy-Plus colleges?
> Few of them have the scores: 3.7% of those with 1300 or more. The middle class gains most.

> [!question]- Q60. What is the paper's key assumption, and how is it defended?
> That 80% of the earnings differences between colleges are causal. The defence is that controlling for school, demographics and **which colleges students applied to** leaves about 85% of the gap in place.

> [!question]- Q61. What do the two papers say together about *when* to intervene?
> Early. Gaps are already wide by the time of college admissions, and STAR shows that classrooms at age 5 to 8 have effects 20 years later.

---

## 12. Policy applications

*12.1, 12.2, 12.3 and 12.5 are [outside], checked 23 December 2026. 12.4 is from Gruber.*

### 12.1 UK: VAT on private school fees

**What happened.** Private school fees have carried 20% VAT since 1 January 2025. Official forecasts expected fees to rise by about 10%, and 35,000–37,000 fewer private pupils across the UK (6%). In England, mainstream private schools had 566,132 pupils in January 2024 and 523,006 in January 2026, a fall of 7.6%.

**Through this week's model.** The free state place already makes private quality expensive at the margin (section 5.4). VAT raises that price again. The people who move should be those near the switching point, not the keenest. The forecasts imply a price elasticity of about $-0.6$. [own]

**Incidence matters.** The OBR expected about two-thirds of the cost to be passed on in higher fees. The rest falls on schools through smaller budgets and lower surpluses.

**Can you read the effect off the fall in pupils?** No. Births have been falling and pupil numbers are down in all schools, so a before-and-after comparison mixes the tax with demography. How much is due to VAT is disputed.

**The debate.** Supporters stress revenue for state schools and fairness. Critics stress displaced pupils and the cost of teaching them. The model shows what the trade-off is, but the answer depends on how you weigh it.

### 12.2 US: tax credits for scholarships

**What is happening.** From 1 January 2027, federal taxpayers can claim a credit of up to \$1,700 for gifts to organisations that fund school scholarships. States must opt in. By 23 December 2026, 34 states and Washington, D.C. were reported to have done so.

**Through this week's model.** It works like a voucher paid for through the tax system. Families can add their own money, so the indivisibility problem doesn't arise. The questions to ask are the ones from section 6: how many recipients would have gone private anyway, will fees rise, and who pays for it?

### 12.3 England: student loans

**The system.** The undergraduate fee cap is £9,790 for 2026/27. Newer borrowers repay 9% of earnings above £25,000, and any balance is written off after 40 years.

**Through this week's model.** This is aimed at the **credit constraint**, not the spillovers. The state lends where banks won't. Because repayments depend on income, it also insures you against the degree not paying off. And because graduates repay, it softens the objection that university subsidies go to the better-off.

### 12.4 US universities: the wrong tool for the failure? (Gruber p. 327–331)

**The market failure is different at this level.** Most of the return to university goes to the graduate, and the citizenship arguments are weaker. The main problem is **credit**: banks won't lend without collateral. That points to loans.

**The money goes elsewhere.** About 83% of net government spending on US higher education goes to state funding of public colleges. The rest is grants for low-income students and tax breaks. Student loans are large, but on net cost the government little. Gruber questions each of the non-loan tools:
- **State colleges** aim to build the state's workforce, but only about 3 in 10 graduates stay in the long run.
- **Grants** may partly just replace borrowing: crowd-out again.
- **Tax breaks** help better-off families and barely change who attends.

**But loans and grants aren't the same.** A New York law school randomly offered students a loan or a grant worth the same amount. Those given grants were twice as likely to enrol, and more likely to take low-paid public interest jobs. Debt changes what people do afterwards.

**What about competition?** US universities compete nationally and are rated among the world's best. US schools mostly don't compete, and do no better than average. Gruber takes this as *some* evidence for competition. It is only suggestive, because the two sectors differ in many other ways. [own]

### 12.5 Dominican Republic: just tell people

**What was done.** Eighth-grade boys badly underestimated the return to secondary school. At randomly chosen schools they were told the measured returns. Those boys completed 0.20–0.35 more years over the next four (Jensen 2010).

**Through this week's model.** If the problem is wrong beliefs, information attacks it directly and costs little. But J-PAL's summary reports no significant gain among the *poorest* households. For them, knowing that school pays doesn't help if they still can't afford it. Two failures were at work, and one tool fixed only one of them.

**Sources:** [Lords Library on VAT](https://lordslibrary.parliament.uk/independent-schools-vat-and-business-rates/) · [IRS on the tax credit](https://www.irs.gov/government-entities/federal-state-local-governments/federal-scholarship-tax-credit-fstc) · [State opt-ins](https://www.thecentersquare.com/national/article_e4abd546-56c3-4d4a-b0e9-12b96c566d8b.html) · [Commons Library on student support](https://researchbriefings.files.parliament.uk/documents/CBP-10960/CBP-10960.pdf) · [Jensen 2010](https://econpapers.repec.org/RePEc:oup:qjecon:v:125:y:2010:i:2:p:515-548.) · [J-PAL summary](https://www.povertyactionlab.org/print/pdf/node/1727?lang=id) · [Rouse 1998](https://www.nber.org/papers/w5964) · [Louisiana study](https://econpapers.repec.org/RePEc:aea:aejapp:v:10:y:2018:i:1:p:175-206)

### 12.6 Questions

> [!question]- Q62. Use the crowd-out model to predict who leaves private school when VAT is added.
> The price of private quality rises, so the gap between the free place and the private one costs more to bridge. Families **just** willing to pay before are the ones who switch. Those who value quality most stay and pay.

> [!question]- Q63. Private school rolls fell by 7.6% in two years. Is that the effect of VAT?
> Not by itself. Total pupil numbers were falling too. You would want a comparison group with the same demographic trend, and evidence that the two moved in parallel before 2025.

> [!question]- Q64. Which failure do income-contingent student loans fix, and which do they leave?
> They fix the **credit constraint**, and they insure against low earnings. They don't pay you for benefits to others, except through the part that is eventually written off.

> [!question]- Q65. When is information a better tool than a subsidy?
> When the only problem is that people underrate the return. It is cheap and leaves prices alone. It fails when families also can't pay, as the Dominican results for the poorest suggest.

> [!question]- Q66. Why is a loan a better fit for university than for primary school?
> **University:** most of the gain is private, and the main failure is credit. The student decides, and repays out of their own earnings.
>
> **Primary:** spillovers are larger, and a loan would need *parents* to borrow for a benefit that goes to the child. Some won't.

---

## 13. Exam applications

Real past-paper questions, **paraphrased**. Read the original wording before you practise. **The outlines are mine:** the project has no PP410 mark schemes.

### 13.1 Frame for almost any education question

1. **Name the failure** or equity goal.
2. **Draw** $c$ against $e$, with the private line first.
3. **Add the policy** and say what happens to the price of extra quality.
4. **Three types of family:** who moves, and which way?
5. **Skills or signals?** Say which you assume.
6. **Evidence,** and how it was identified.
7. **Equity, cost, and a one-sentence verdict.**

### 13.2 Short questions (10 marks, 18 minutes)

> [!question]- 2024 A1. "Free public schooling always reduces inequality in attainment, so it redistributes effectively." True, false or uncertain?
> **False as stated,** because of "always". There are two claims, so answer both.
>
> **Claim 1: it always reduces inequality.**
> - Draw the diagram with three types.
> - The bottom rises and the upper-middle falls, so *those* two converge.
> - The top stays put, so the gap between top and middle **widens**. In section 5: from 60 vs 30 to 60 vs 20.
> - Other routes to inequality: catchment areas and house prices, private tutoring.
> - Slide 13 makes the case *for* the claim: public schools may raise attainment for those with the least.
>
> **Claim 2: so it redistributes effectively.**
> - It can. If richer families opt out but still pay tax, money flows to those who stay.
> - But at university the better-off use more of it.
> - For pure redistribution, cash or tax may do better. Schooling needs its own reason: opportunity, externalities.
>
> **Verdict:** likely true for primary, doubtful for university, never "always".

> [!question]- 2026 A6. In Spence's model education raises wages without raising productivity. What assumptions does that need, and what does it imply for policy?
> **Assumptions:** the four in Q32. Spend most time on "cheaper for the able", and show it with one line of algebra or diagram D4.
>
> **Mechanism:** able people get the degree, others don't find it worthwhile, employers infer ability, and their beliefs are confirmed.
>
> **Policy:**
> - Support schools, because they make sorting possible. Without it, pooling can drive able people out.
> - Don't necessarily subsidise attendance: no extra output, and the bar rises (s.17).
> - If skills matter too, the case for subsidy returns. The evidence says they do: 7–10% higher wages per year of schooling in quasi-experiments, little effect of the diploma itself, and STAR.
>
> **Verdict:** the more education signals, the weaker the case for subsidising it. In practice it does some of both.

### 13.3 Long question (25 marks, 45 minutes)

> [!question]- 2023 B2. Perceived returns to education
> **(a) Why might a positive OLS coefficient not mean that quality builds human capital?** Spence: able people choose better schools because it is cheaper for them, and employers pay for the signal. State all four assumptions.
>
> **(b) Why might free public schooling be ineffective here?** It adds one point to the budget set. Some families just above $\bar{e}$ switch and get *less* quality, and those far above don't change. It also leaves the mistaken belief untouched.
>
> **(c) Why are vouchers better?** The money follows the child, so the line shifts in parallel and the price of extra quality stays at $p$. With a normal good, nobody chooses less. Add competition as a second reason.
>
> **(d) Why is a price subsidy better still?** The mistake is about the return *per unit*, so the choice is wrong *at the margin*. A voucher only makes families richer. A subsidy equal to the missed return corrects every choice, and it works for everyone because *all* students make the same mistake.
>
> **(e) Why is one student worse off by underestimating, but all possibly better off?** See Q38. Use numbers, and keep the word **could**: it depends on the cost of signalling and the share of able students.
>
> **Watch the switch.** Parts (b) to (d) assume quality is genuinely valuable. Parts (a) and (e) assume it isn't. Say so.

### 13.4 Held back for a timed mock

**January 2025 B1** (government intervention in education, 25 marks, 45 minutes) is deliberately **unanswered here**. The notes in sections 4 to 9 cover everything it needs. Do it by hand, then bring it for marking.

---

## 14. Numbers without a calculator

Calculators aren't allowed, and small numbers make these arguments much clearer. Five routines cover the topic.

| What you want | Do this | Example |
|---|---|---|
| Price of extra quality above a free school | $pe \div (e-\bar{e})$ | Quality 25 against 20: $25 \div 5 = 5$ |
| Budget line with a voucher | Add $p\bar{e}$ to income | $c + e = 100$ becomes $c + e = 120$ |
| Levels that separate types | Wage gap ÷ low type's cost, up to wage gap ÷ high type's cost | $20/5 = 4$ up to $20/2 = 10$ |
| Is a course privately worth it? | Compare $(1-\tau) \times$ gain with the cost | $0.6 \times 14 = 8.4 < 10$: no |
| Mobility rate | Multiply the two shares | $0.33 \times 0.30 \approx 10\%$ |

> [!question]- [practice] A free school has quality 30. The market price is 2. Someone was buying quality 40 privately. What does each extra unit now cost them?
> They pay 80 for 10 extra units: **8 each**, four times the market price.

> [!question]- [practice] In a Spence world the wage gap is 24 and education costs the two types 3 and 8. What is the cheapest separating level, and is it worth it for the able if half of workers are able?
> The cheapest level is $24/8 = 3$ years. It costs the able $3 \times 3 = 9$. Pooled pay is 12 below the top wage, so signalling leaves them **3 better off** than pooling.

---

## 15. Diagrams to draw from memory

> [!question]- D1. Free public school (panel A)
> - **Axes:** $c$ up, $e$ across. Private line from $y$, slope $-p$.
> - **Add** the point $(\bar{e}, y)$, level with the top of the line.
> - **Three tangencies:** left of $\bar{e}$, just right of it, far right.
> - **As on s.8:** a flat line from the axis to that point, then a vertical drop back to the private line.
> - **Key detail:** the middle person's indifference curve must pass *below* the new point, the third person's *above* it.

> [!question]- D2. Voucher (panel B)
> - Flat at $y$ from 0 to $\bar{e}$, then slope $-p$, parallel to the old line.
> - The kink is exactly the free-school point from D1.
> - All three move right. The first person sits on the kink.

> [!question]- D3. Voucher against subsidy (panel C)
> - The subsidy line **pivots** from the same point on the vertical axis and is flatter.
> - It crosses the voucher line: low spenders do better under the voucher, high spenders under the subsidy.

> [!question]- D4. Spence (panel D)
> - **Axes:** wage up, years of education across.
> - **Wage schedule:** a step from $w_L$ to $w_H$ at $\hat{e}$.
> - **Indifference curves slope up:** steep for low ability, flat for high.
> - The low type's curve through $(0, w_L)$ just reaches the corner of the step.

---

## 16. Traps and conflicts between sources

### 16.1 Exam traps

1. Saying free schooling must raise attainment because it is free.
2. Forgetting the third person, who doesn't move.
3. Saying person 2 is worse off.
4. Drawing the voucher line steeper or flatter. It is **parallel**.
5. Comparing vouchers with free schools without mentioning tax.
6. Treating signalling as the same thing as omitted ability.
7. Saying that signalling makes degrees useless.
8. Calling STAR's class quality a peer effect.
9. Reading "not significant" as "no effect".
10. Calling a mobility rate a college's causal effect.

### 16.2 Where the sources disagree

| Point | What was said | What to use |
|---|---|---|
| Class size and earnings | s.20: \$4–189K per class, imprecise. Lecture: up to about \$200,000 | The paper's **direct** estimate is \$2,057 per class and could easily be zero. The slide's \$4 looks like the effect on *yearly earnings per person* (Table V). \$189,000 is a *prediction* (pp. 1656–57) |
| Teacher quality | s.20: \$170–214K for 1 SD | **\$107,000–214,000** (p. 1657). The slide's lower figure looks like swapped digits |
| Do test gains last? | s.19: no. Gruber p. 328: some gains last into middle school | Both agree that they **shrink**. For *class quality*, they are gone by grade 4 |
| Duflo's school-building study | Gruber cites 2004 | **2001**, as on s.18 |
| "Screening" or "signalling" | Gruber: screening. Slides: signalling | Use **signalling** for what workers do. Slide 17 says firms *screen* on it |
| Class quality | Lecture: the quality of the students in the class | Teachers, peers **and** shocks together. PS6 agrees with the paper |
| Extra teachers needed | Lecture: 33% more, said with some doubt | About **50%** more |
| College attendance | The introduction calls the effect significant | Marginal: $p = 0.06$ (p. 1621) |
| Mobility gain | CFSTY abstract: about 25% | That is the fall in the parent–child rank correlation. The gap in reaching the top fifth falls by **26.5%** (p. 1628) |
| PS6 voucher diagram | Old private line starts just under 14,000 | Not to scale. It should pass through $e = 6{,}000$, $c = 10{,}000$ |

---

## 17. Links

- [[PP410_L01_Intro]]: incidence of vouchers and of VAT on fees.
- [[PP410_L02_Externalities-Public-Goods-Internalities]]: positive externalities. The price subsidy is an internality correction.
- [[PP410_L04_Health-Insurance]]: hidden information and unravelling.
- [[PP410_L05_Social-Security]]: crowd-out of private saving.
- [[PP410_L09_Tax-Design]]: the fiscal externality, and ability that the state can't see.
- [[PP419_T5_Regression-Discontinuity]]: peers and schools again. There, as here, "better classmates" comes bundled with other things.
- PP440: budget lines and revealed preference.

**Not covered:** I read the main text of both Chetty papers, not the online appendices. The names of the PP410 notes are placeholders, so change them to match your vault.

---

## 18. Self-test

All [practice]. Write short answers before opening section 19.

**1.** Income is 60 and quality costs 2 a unit. A free school offers quality 10. Ana now buys 12 units privately, Ben buys 25. (a) What price does Ana pay for each unit *above* the free school? And Ben? (b) Who is more likely to switch? (c) Write the budget line with an equivalent voucher.

**2.** Able workers produce 90, others 50. A year of education costs the able 5 and others 8. A quarter of workers are able. (a) Which $\hat{e}$ separate them? (b) Are the able better off signalling at $\hat{e} = 5$ than with everyone paid the average? At $\hat{e} = 7$? (c) The state now pays 3 of each year's cost. What is the new minimum $\hat{e}$?

**3.** A minister says: "STAR found no effect of class size on earnings, so small classes are a waste of money." Give two problems with this and one point in the minister's favour.

**4.** A city gives every state school extra money for each point of improvement in test scores. Predict two responses, and say what you would measure instead.

**5.** A government lets parents pay state schools a fee for a better-quality track inside the same school. Which problem from section 5 does this solve? Which new one does it create?

---

## 19. Self-test answers

> [!success]- 1. The free school
> - **(a)** Ana pays 24 for 2 extra units: **12 each**. Ben pays 50 for 15: about **3.3 each**. The market price is 2.
> - **(b)** **Ana.** She gives up 2 units of quality to gain 24 of consumption. To be certain, check that the free school lies above her indifference curve.
> - **(c)** The voucher is worth $2 \times 10 = 20$, so $c + 2e = 80$ with $c \le 60$.

> [!success]- 2. Spence
> - **(a)** Low types: $90 - 8\hat{e} \le 50$, so $\hat{e} \ge 5$. High types: $90 - 5\hat{e} \ge 50$, so $\hat{e} \le 8$.
> - **(b)** The average wage is $\tfrac14(90) + \tfrac34(50) = 60$. At $\hat{e} = 5$ the able net 65, **better**. At 7 they net 55, **worse**, and so is everyone else.
> - **(c)** Low types now pay 5 a year: $40 / 5 = $ **8 years**. The real cost for each able worker rises from 25 to 40, with no extra output.

> [!success]- 3. The minister
> **Problems (any two):**
> - Not significant isn't zero. The range runs up to about 3.4% of earnings.
> - Earnings were measured only to age 27, and college attendance rose, so gains may come later.
> - Other outcomes improved, such as retirement saving.
>
> **In the minister's favour:** the evidence for an *earnings* gain really is weak, and smaller classes need about 50% more teachers. The \$189,000 figure is a prediction, not a finding.

> [!success]- 4. Paying for scores
> **Responses (any two):** teaching to the test, cheating, attracting strong students and discouraging weak ones.
>
> **Measure instead:** progress adjusted for intake, non-cognitive skills such as effort and behaviour, and later outcomes such as college attendance and earnings. No single measure is safe from gaming.

> [!success]- 5. Paid tracks
> **Solves:** the indivisibility. Families can top up without giving up the free place, so nobody needs to trade down. In budget terms it is a voucher.
>
> **Creates:** sorting by income *inside* the school, with possible harm through weaker classmates, and pressure to let the free track slip. Efficiency improves and equality of opportunity suffers.
