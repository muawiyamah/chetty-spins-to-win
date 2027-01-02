> **Numbers to know**
>
> - The elasticity of taxable income (ETI) is about **0.1 to 0.4**.
> - US top shares: the estimate falls from **1.71 to 0.58** with time trends.
> - US high earners: **0.57** for taxable income, **0.17** for broad income (before deductions).
> - UK Pareto parameter $\alpha$ (section 3): about **2**.

## 1. The problem

A higher tax rate can shrink reported income through much more than hours of work, by an amount that is hard to measure.

## 2. Why the response matters

- Every pound leaving the tax base loses revenue.
- Under conditions (section 7), that lost revenue is also the efficiency cost, so one number, the ETI, is a **sufficient statistic**.
- It also fixes the revenue peak.

## 3. The model

Let $z$ be reported taxable income, $\tau$ the marginal tax rate and $1-\tau$ the **net-of-tax rate**: what you keep from one more pound. With $d$ meaning "a small change in", the ETI, $\varepsilon$, is

$$\varepsilon=\frac{dz/z}{d(1-\tau)/(1-\tau)}$$

That is the percentage change in income over the percentage change in what people keep. It sums four channels: labour and capital responses (mostly **real**), avoidance and evasion (**reporting**). So it is at least as large as the labour supply elasticity.

**Trade-off.** A rise of $d\tau$ brings a **mechanical** gain, $dM=z\,d\tau$: extra tax on income still reported. It also brings a **behavioural** loss, $dB=\tau\,dz$, which is negative because income falls.

- Taxpayers lose only $dM$: they were already at their best choice, so changing behaviour slightly costs them almost nothing (**envelope theorem**).
- The Treasury gains $dM+dB$.
- The difference is the extra deadweight loss (DWL):

$$dDWL=-dB=\frac{\tau}{1-\tau}\,\varepsilon\,z\,d\tau$$

It is zero at a zero rate and rises with the rate, ETI and income.

**Top rate.** Let $\bar z$ be the top-bracket threshold and $z$ now the average income of people above it. The **Pareto parameter** $\alpha=z/(z-\bar z)$ measures how thin the top is: a high $\alpha$ means few very high incomes. The mechanical gain applies only to income above $\bar z$, but the response applies to all of $z$. Revenue peaks where gain equals loss, at the **Laffer rate** $\tau^*$:

$$\tau^*=\frac{1}{1+\alpha\varepsilon}$$

For a flat tax, $\alpha=1$.

## 4. The diagrams

![[PP410_L08_ETI-diagrams.png]]

![[PP410_L08_Laffer-diagram.png]]

## 5. Evidence

**Threats.** Income sets the tax rate, so studies use reforms. Rising inequality and **mean reversion** (an unusually good year fading) bias the ETI in opposite directions:

- **Top-rate cut:** inequality up, mean reversion down.
- **Top-rate rise:** inequality down, mean reversion up.

**Retiming** income towards the low-tax year usually inflates short-run estimates.

**Top-share estimator.** With $s_0$ and $s_1$ the top group's share of income before and after, $\tau_0$ and $\tau_1$ its tax rates, and $\ln$ the natural log:

$$\varepsilon=\frac{\ln s_1-\ln s_0}{\ln(1-\tau_1)-\ln(1-\tau_0)}$$

It assumes the share would otherwise have stayed constant.

| Paper | Design | Finding | Main weakness |
|---|---|---|---|
| Top shares (Saez et al. 2012) | US top 1%, 1960–2006 | 1986 reform: 1.36. Series: 1.71, or 0.58 with trends. 1993 rise: 0.45, or −0.39 over a wider window | Rising inequality; arbitrary trend; retiming |
| Feldstein 1995 | Difference-in-differences, same taxpayers, 1985 and 1988 | 1 to 3 | 57 people in top group; mean reversion; needs equal elasticities |
| Gruber & Saez 2002 | US panel, instrumental variables | 0.57 at the top, 0.11–0.18 lower down | Sensitive to controls for starting income |
| Kleven & Schultz 2014 | Denmark: tax change at unchanged income as instrument | Labour: 0.21 (1987), 0.05–0.10 (all reforms). Capital higher | One country with strong enforcement |
| Chetty et al. 2011 | Denmark: **bunching** (pile-up at a tax threshold) | Implied elasticity 0.01 for wage earners, 0.24 for self-employed | Frictions; self-employed partly evasion |

## 6. What it means for policy

The ETI also depends on the tax base and enforcement, so facing a high one, government can:

1. **Cut the rate**, which suits real responses.
2. **Cut the ETI**: broaden the base, align rates across income types, improve reporting and audits. Usually better against avoidance, and can be fairer, but enforcement costs money and some reliefs serve a purpose.

With $\alpha=1.5$, an ETI of 0.17 instead of 0.57 raises $\tau^*$ from 54% to 80%.

**UK.** With $\alpha=2$, an ETI of 0.5 gives $\tau^*=50\%$; 0.2 gives about 70%. Compare the **total** tax on an extra pound, not just the 45% income tax: about 54% with National Insurance, before VAT [own, outside]. Dividends (39.35%), capital gains (24%) and corporation tax (25%) leave room to relabel income [outside; check before quoting].

## 7. Limits

- The ETI **overstates** the cost if income shifts to another taxed base or year, the response has external benefits (charity) or evaders pay fines. If people don't optimise, the error can go either way.
- The formulas ignore income effects.
- The Laffer rate maximises **revenue**, not welfare. With social weight $g$ on top earners' extra pound, the optimal rate, $(1-g)/(1-g+\alpha\varepsilon)$, is lower whenever $g>0$.
- Big reforms get noticed but lack clean controls; small quirks give controls but may be ignored.

## 8. Exam traps

- "The ETI is the labour supply elasticity." So a lower Danish ETI need not mean Danes' labour supply responds less.
- "The mechanical effect is deadweight loss." It is a transfer to government.
- "Rising inequality always biases the ETI up." Not for a tax rise.
- "A high $\alpha$ means a thick tail." It means a thin one.
- "The Laffer rate is the optimal rate." Only with zero weight on those taxed.
- "A high ETI means cut the rate." Or fix the base.

**Past papers** (a 25-mark question every year):

- Estimation: 2023 A6, 2024 A4, 2025 B3, 2026 B1.
- Denmark versus UK: 2023 A5.
- Deadweight loss: 2023 B3, 2026 A3.
- Laffer rate: 2023 B3, 2024 B3, 2025 A4, 2026 B1.
- Avoidance: 2024 B3, 2026 B1.
