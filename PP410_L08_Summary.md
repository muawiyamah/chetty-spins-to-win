## The one line
The elasticity of taxable income (ETI) summarises every response to a tax rate, but it is a sufficient statistic only when shifted income is not taxed elsewhere and there are no other externalities.

## Definition and channels
$$\varepsilon = \frac{dz/z}{d(1-\tau)/(1-\tau)}$$
Four channels: labour supply, capital responses, avoidance, evasion (**real** vs **reporting**).

## Efficiency and optimal rates
- $dDWL = -dB = \frac{\tau}{1-\tau}\,\varepsilon\,z\,d\tau$ (envelope theorem: only the fiscal loss counts).
- Revenue-maximising flat rate: $\tau^* = \frac{1}{1+\varepsilon}$.
- Top rate: $\tau^* = \frac{1}{1+\alpha\varepsilon}$, where $\alpha = z/(z-\bar z)$. Lower $\alpha$ means a thicker tail: UK about 2, US 1.8–2 (Lecture 9 slides; Saez–Slemrod–Giertz and Diamond–Saez use 1.5), Scandinavia 3.5.
- With social weight $g$ on top earners: $\tau^* = \frac{1-g}{1-g+\alpha\varepsilon}$.
- UK: 45% above £125,140; about 54% combined before VAT.

## When ETI is not sufficient
Income shifting to another taxed base or year; externalities; evasion fines; non-optimising behaviour.
- With shifting to a base taxed at $t$, share $s$: $dR = dM\left[1-\frac{\tau - st}{1-\tau}\,\varepsilon\alpha\right]$, so revenue lost is smaller.
- **Slemrod's hierarchy:** timing responds most, then avoidance, then real behaviour.

## Estimating it: four problems
1. The tax rate depends on income (reverse causality).
2. Rising inequality: biases estimates up for a cut, down for a rise.
3. Mean reversion: biases down for a cut, up for a rise.
4. Retiming income.

## Methods and evidence
**Top income shares:** assumes the share would otherwise have stayed constant. US TRA86 gives about 1.36; on a longer series 1.71 without a trend, falling to 0.82, 0.74 and 0.58 with trends. 1993: +0.45 becomes −0.39 once retiming is removed.

**Feldstein (1995):** panel 1985 and 1988; ETI 1–3 (1.10 and 3.05). Only 57 top taxpayers; needs parallel trends and equal elasticities across groups.

**Kleven and Schultz (2014), Denmark:** instrument with the mechanical tax change. Labour income 0.214 (1987); across all reforms 0.05 wage earners, 0.10 self-employed; capital larger; −0.19 without controlling for income.

**Bunching:** at a **kink**, $\frac{dz^*}{z^*} \approx \varepsilon\,\frac{dt}{1-t}$; **notches** give a dominated region. Assumes a smooth counterfactual.
- **Chetty et al. (2011):** search costs and hours constraints damp individual responses; bigger, widely shared kinks move more. Bunching 0.24 for self-employed vs 0.01 for wage earners.

**Consensus:** about 0.1–0.4.

## Policy implication
- The ETI is not a fixed number: it depends on the tax base and enforcement.
- **Gruber and Saez:** 0.57 for taxable income vs 0.17 for broad income, so the revenue-maximising rate moves from 54% to 80%.
- So: cut the rate **or** fix the base.
- UK rates: dividends 39.35%, capital gains 24%, corporation tax 25%; savings and property to 49% from April 2027; 60% effective band at £100k. [Outside-lecture figures: check.]

## ETI versus labour supply elasticity
The ETI is at least as large, since it includes labour plus everything else. So a lower ETI in Denmark than the UK need not mean Danes' labour supply is less elastic.

## Is the UK near the peak?
| ETI | $\tau^*$ at $\alpha=2$ | Reading |
|---|---|---|
| 0.5 (US-like) | 50% | About at the peak |
| 0.2 (Danish-like) | about 70% | Well below it |
Compare the **total** wedge, not the 45% income tax rate alone. The conclusion turns on one uncertain number, so identification matters.

- The Laffer rate is a **ceiling**: it puts no weight on taxpayers. Above it a cut helps them and raises revenue, so the rate is Pareto inefficient.
- Reagan: 70% to 50% could have raised money at ETI 0.5; 50% to 28% is much harder to defend.

## More on failures of sufficiency
Shifting to another base or year, external benefits (charity) and fines all mean the ETI **overstates** the cost; non-optimisers can go either way. The result also assumes no income effects, otherwise use the compensated elasticity.

## Which design to trust
| Design | Fails when |
|---|---|
| Top shares, one reform | Inequality trending or reform anticipated |
| Top shares with trends | Results depend on the trend chosen |
| DiD by income group | Rich on a different path |
| DiD at the same income | Few reforms allow it |
| Bunching | People cannot fine-tune income |

- **Basic tension:** big reforms overcome frictions but hit the rich as a group, leaving no good control.
- **Micro vs macro:** small changes on a few can understate the long-run response of a whole system.
- Why Denmark is lower: better identification **and** broad bases with third-party reporting; the authors cannot separate them.

## Cut the rate, or cut the ETI?
Close loopholes, align rates across income types, improve reporting and audits. If the response is avoidance this usually wins and can be fairer; if real, the rate matters more. Enforcement has costs and some reliefs serve a purpose. With the system fixed, the type of response does not matter to revenue; when it can be redesigned, it does.

## Exam traps
- Reported income falling does not mean less work.
- Laffer rate is revenue-maximising, not welfare-maximising unless $g=0$.
- A high elasticity from avoidance argues for base broadening, not only a lower rate.
- Bunching gives a local, compensated-type estimate, possibly attenuated by frictions.

## Answer shape
Define ETI, write the formula, say which channel dominates, give a method and its bias, then choose rate or base.

*A 25-mark question every year: 2023 A5, A6, B3; 2024 A4, B3; 2025 A4, B3; 2026 A3, B1.*
