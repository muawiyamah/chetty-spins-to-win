> **Numbers to know**
>
> - Elasticity of unemployment to benefits: about **0.5**.
> - Consumption drop at job loss: **0.24 − 0.28$r$**, where $r$ is the replacement rate (benefit ÷ wage).
> - With that elasticity, a **50%** replacement rate is optimal if risk aversion $\gamma$ is **5**.
> - The best rate is **zero** if $\gamma$ is **2**.

## 1. The problem

Unemployment insurance (UI) moves money to people when they value it most, but also makes being unemployed more likely.

## 2. Why government steps in

- **Adverse selection.** Insurers cannot see who is likely to lose their job. At one price, safe workers stay out, the price rises and the market may vanish. Compulsory cover pools everyone.
- **Recessions** hit everyone together, so private insurers cannot spread the risk.
- **Saving is a poor substitute.** Everyone must cut consumption, though most never need the buffer, and buffers are tiny.

**Moral hazard** (weaker effort because of insurance) explains why cover should be limited, not why the state provides it.

## 3. The model

A job seeker chooses search effort. Let $\pi$ be the chance of finding work, $w$ the wage, $\tau$ a tax on the employed and $b$ the benefit. Consumption is $c_e=w-\tau$ in work and $c_u=b$ plus any self-insurance out of work. The budget balances: $\pi\tau=(1-\pi)b$.

If effort could be observed, government would dictate it and give full insurance, $c_u=c_e$. It cannot, so one tool, $b$, must do two jobs: insure and keep incentives.

**The Baily–Chetty condition** gives the best benefit:

$$\gamma\,\frac{\Delta c}{c}\approx\varepsilon$$

- **Left, insurance value:** the extra worth of £1 when unemployed. $\Delta c/c=(c_e-c_u)/c_e$ is **exposure**; $\gamma$, relative risk aversion, is how much people mind it.
- **Right, moral hazard cost:** the extra cost of delivering that £1. $\varepsilon$ is the % rise in the unemployment probability when benefits rise 1%.
- **Left larger:** raise benefits. **Right larger:** cut them.

**Why it is so short.** Effort was already chosen optimally, so a small change in it barely affects the job seeker (the **envelope theorem**). It still costs the government: a **fiscal externality**. The same logic removes saving or a partner's work.

The exact cost is $\varepsilon/\pi$, since each extra claimant also stops paying tax.

## 4. The diagram

![[PP410_L03_Baily-Chetty-diagram.png]]

**MB** (insurance value) and **MC** (moral hazard cost) cross at the best rate, $r^*$. MC is drawn flat for simplicity; there is no good evidence on its slope.

## 5. Evidence

| Paper | Design | Finding | Main weakness |
|---|---|---|---|
| Duration studies (slides; Spinnewijn 2019) | Difference-in-differences: a state raises its maximum benefit | About 0.5; studies range from 0.5 to 1.5 | Needs parallel trends |
| Gruber 1997 | US panel; **simulated instrument** from state benefit rules | Drop 0.24 − 0.28$r$; without UI it would be 22–26%, not 6.8% | Food only; states may change laws as conditions change |
| Chetty 2008 | Lump-sum severance pay and liquidity | About 60% of the longer spells is a **liquidity** effect | A cash payment does not test a change in the reward to working |
| Schmieder et al. | Germany: 12 against 18 months of benefit, by age | Exits spike when benefits run out, and the spike moves with the rule | Local to the age cutoff |
| Nekoei & Weber 2017 | Austria: nine extra weeks from age 40 | Slightly longer spells, higher new wages | Local to the cutoff |
| Kolsrud et al. 2018 | Sweden: benefit cap varying by spell length | Bigger consumption drop later; smaller cost of later benefits | Local recommendation |

**Liquidity** means cash lets someone without savings search properly. It still costs the budget, but a large liquidity effect shows people were badly insured.

## 6. What it means for policy

- **Level.** Solving $\gamma(0.24-0.28r)=\varepsilon$ gives $r^*=(0.24-\varepsilon/\gamma)/0.28$, or zero if that is negative. The answer hinges on $\gamma$, which is assumed. Swedish choices of extra cover suggest about 8.
- **Who gets more.** Apply the condition group by group.
- **Over the spell.** Later benefits also weaken search early on (**anticipation**). Yet savings run out and those left respond less. Swedish evidence says pay the long-term unemployed **more**.
- **Recessions.** Jobs are scarce, so moral hazard costs less; benefits can be more generous.
- **UK.** New Style Jobseeker's Allowance pays a flat £95.55 a week (age 25+) for up to 182 days. A proposed "employment insurance" has no confirmed level: it could be a flat amount [outside; check before quoting].
- **Belgium** ended benefits after two years in 2026; the lecturer reports little rise in exits to work and many moves to other benefits.

## 7. Limits

- The formula covers a **small** change; it cannot price a large reform.
- It assumes people optimise. Over-optimism breaks the envelope step.
- Income tax or moves to other benefits make the cost differ from $\varepsilon$.
- Spending may misstate wellbeing (home cooking).
- It covers insurance, not **redistribution** between people. "The unemployed are undeserving" is about welfare weights, not moral hazard.

## 8. Exam traps

- "Minimise moral hazard." Zero benefits would; it is a cost to trade off.
- "A low replacement rate means poor insurance." Look at the consumption drop.
- "Behaviour drops out." Only from the person's own welfare, not the budget.
- "The formula gives the best level." At today's values it gives only the direction.
- "Longer spells are all waste." Part is liquidity.
- "$\varepsilon=0.5$ means half a percentage point." It is a 0.5% rise per 1% rise in benefits.

**Past papers** (in all four, 2023–2026):

- Short-term against long-term: 2023 A2, 2024 B1 (a–b).
- Envelope logic: 2024 B1 (c).
- Moral hazard cost: 2024 B1 (d), 2025 A2.
- Beyond UI: 2026 A1; pensions, 2025 B2 (b–c).
