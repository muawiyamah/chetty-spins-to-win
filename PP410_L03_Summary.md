## The one line
Benefits should rise until **the insurance value of the last pound equals its moral hazard cost**. Unemployment insurance (UI) was examined in all four papers, 2023–26.

## Why the state insures
- Risk-averse workers want to smooth consumption between work and unemployment.
- **Adverse selection** explains why private markets fail and the state provides it.
- **Moral hazard** explains why cover is limited: more generous benefits mean longer spells.
- With no behavioural response, first best is full insurance: equal consumption in both states.

## Baily–Chetty condition
$$\gamma\,\frac{\Delta c}{c} \approx \varepsilon_{1-\pi,\,b}$$

- **Left, value:** risk aversion $\gamma$ times the consumption drop at job loss.
- **Right, cost:** elasticity of time unemployed with respect to the benefit.
- Left greater than right: raise benefits. Left smaller: cut them.
- Exact versions weight the elasticity by the tax and benefit terms (for example $\varepsilon/\pi$, or $(b+\tau)/b\cdot\varepsilon$).

**Envelope logic.** A worker who optimises gains nothing at the margin from changing search, so behaviour drops out of their own welfare. It still enters the government budget: this is the **fiscal externality**.

**Assumptions:** workers optimise; the budget is the only externality; $\gamma$ is known; the change is small.

**Sufficient statistics vs structural:** the former needs few estimates and is credible but only local; the latter can extrapolate but rests on the model.

## Evidence
**Duration elasticity.** About 0.5 (range roughly 0.5–1.5), from difference-in-differences on changes in maximum benefits. Longer potential duration also lengthens spells: German RD (12 vs 18 months at age 45) shows spikes in exits at exhaustion; in Austria, Nekoei and Weber find longer spells *and* higher re-employment wages.

**Liquidity.** Chetty (2008): about 60% of the duration response is a liquidity effect, not pure moral hazard, which favours more generous benefits.

**Consumption smoothing, Gruber (1997).** PSID 1968–87, 1,604 spells, food consumption, simulated instrument.
- Drop in consumption $= 0.24 - 0.28r$, where $r$ is the replacement rate.
- 10 points more replacement cuts the drop by about 2.8 points. Without UI the drop is 22–26%, against 6.8% on average with it.
- Implied optimum $r^* = (0.24 - \varepsilon/\gamma)/0.28$: $\gamma=2$ gives 0; 4 gives 0.41; 5 gives 0.50; 10 gives 0.68. **The answer hinges on $\gamma$.**
- Threats: policy endogeneity (states set benefits in response to conditions); food is a narrow measure. Placebo on the employed: 0.017.

## Timing and design
- **Profile over the spell:** pay more early or later? Spinnewijn's approach compares groups by duration; only relative $\gamma$ matters. Sweden (Kolsrud et al. 2018): consumption falls further the longer the spell and moral hazard is smaller for later benefits, so pay the long-term unemployed **more**.
- Complications: anticipation (the unemployed search less early in the spell because later benefits are generous), savings running out, selection into long spells.
- **Recessions:** jobs are scarce, so moral hazard costs less and benefits can be more generous.

## Policy facts
- UK new-style JSA: £95.55 a week (25+), up to 182 days; a December 2026 "employment insurance" proposal [outside the lectures: check].
- Belgium: a two-year time limit from 2026 [outside: check].

## The diagram
- Vertical axis: marginal value or cost of moving £1; horizontal: replacement rate $b/w$.
- **MB slopes down** (more generous benefit, smaller consumption drop); **MC is drawn flat**, a simplification with no good evidence on its slope. Optimum where they cross; if MB starts below MC it is zero.
- More responsive searchers push MC up and lower $r^*$; more risk aversion or weaker self-insurance push MB up and raise it.

## Why the formula is short
A small rise in $b$ does three things: moves money to people with higher marginal utility; worsens the budget as effort falls (the **leaky bucket**); and barely changes the worker's own welfare, since she was already optimising. The same envelope logic covers saving, a partner's work or moving in with parents, provided nobody else is affected.
- **Insurance is not redistribution.** Moving money between one person's good and bad states is efficiency; moving it between people is equity. "Undeserving" is a claim about welfare weights; "they respond strongly" is a claim about $\varepsilon$.

## Identification designs
| Design | Variation | Limit |
|---|---|---|
| Difference-in-differences | Change in the maximum benefit | Needs parallel trends |
| Regression discontinuity | Longer benefits above an age cutoff | Local to the cutoff |
| Kink | Slope changes at the benefit cap | Local to the kink |
| Severance pay | Cash with no strings | Not a price change |

- A lump-sum redundancy payment does not reward staying out, so any longer search it causes is liquidity. Both channels cost the budget, so the right side uses the whole elasticity, but large liquidity effects mean people are badly insured.
- **Germany:** exit rates fall from about 12% a month towards 4%, jump at exhaustion (month 12 or 18), and the jump moves with the rule. It falls back afterwards, so only a minority had a job within reach.
- **Austria:** nine extra weeks from age 40 adds a few days out of work but raises new wages, recovering some tax; the standard formula would overstate the cost.

## Differentiating benefits
- Falling profiles are usually justified by **anticipation**. Against that: savings run out, the remaining group responds less, though those who stay may also mind low consumption less.
- If people can choose their group (timing a layoff, adjusting pay) switching adds a cost; it matters more the wider the existing gap.

## Comparing systems
UK lowest of 18 countries (about 0.1 at the average wage), US about 0.3, Sweden 50%, Germany 67% with children, Switzerland 80%. No country fully insures the average worker.

## Beyond unemployment
The same test needs a bad state, a consumption drop and a costly response: pensions (early retirement), disability (claiming), health (over-use). Limits: pensions also move money over a lifetime, illness may change the value of money, and the formula does not deal with who buys cover.

## Exam traps
- Longer spells are not automatically waste: part is liquidity, and some gives better job matches.
- Moral hazard limits insurance; it does not justify public provision. Adverse selection does that.
- Do not count the worker's behavioural response twice: it matters through the budget.
- The consumption drop measures the value of *more* insurance; a small drop may reflect private saving or family support.
- A local estimate cannot price a large reform.

## Answer shape
State the trade-off, write the condition and define both sides, give one estimate for each, say which way it points, then name the assumption most likely to fail.
