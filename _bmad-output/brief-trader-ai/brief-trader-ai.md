---
title: "trader.ai Product Brief"
template: brief
label: "Product Brief"
version: 1.4.0
status: final
created: "2026-12-18"
updated: "2026-12-18"
sources:
  - ../../AGENTS.md
  - ../../README.md
  - https://github.com/OpenByteInc/QuantDinger
  - https://github.com/HKUDS/Vibe-Trading
  - https://github.com/dukesky/allpath-trading-agent
  - https://nexustrade.io/pricing
  - https://arxiv.org/abs/2505.07078
  - https://arxiv.org/abs/2510.02209
---

# trader.ai Product Brief

## Executive summary

trader.ai is a planned open-source tool that lets an individual research an investment strategy with LLM agents, test it against history, and run it by rule. Nothing described here is built yet. The investor states an idea in plain language, or takes one an agent proposes. Agents turn it into readable rules and backtest them, and the strategy paper-trades. Only a strategy the investor approves trades real money, and it runs as fixed rules with no LLM involved.

It exists because an individual who wants to direct their own investments must either hand the decisions to someone else or decide alone with no disciplined process. A close open-source alternative, QuantDinger, already covers the same path. trader.ai's checked difference is that no setting switches off its two safeguards, the approval gate and the ban on LLMs at execution. It also commits to plain language over code, and to treating a backtest as a claim, not proof.

The first version serves one investor who can self-host, trading US stocks and ETFs through Alpaca once per trading day. It has worked when the maintainer runs real money on a strategy they approved and can explain, trader.ai shows plainly when live results leave the expected range, the safeguards have never been broken, and outside contributors have had changes merged. Returns are not a success measure, because trader.ai cannot make a strategy profitable.

## Problem

An individual who wants to direct their own investments has two kinds of option, and neither gives them a process they own. They can hand the decisions to an advisor or fund manager who charges for choosing, a robo-advisor whose model they cannot change, or a closed platform that keeps their strategies and data. Or they can decide alone, trading ad hoc.

In the maintainer's view, access to the US market is no longer the gap: commission-free brokers and fractional shares provide it. The gap is the kind of process a professional desk has: the means to research a strategy, test it against history, and run it by rule. Putting those means in an individual's hands is what trader.ai means by democratizing the market.

## Solution

trader.ai is an open-source web app in which LLM agents help an individual invest as they see fit.

A strategy starts from the investor's own idea in plain language, an agent's proposal, or both. Agents write it as rules in a fixed, readable form: conditions and actions in a set vocabulary. Agents cannot write arbitrary code, so the investor never writes code and can read every rule. A strategy can hold a position for a day or longer.

```mermaid
flowchart LR
  idea["Idea: the investor's or an agent's"] --> rules["Agents research it and write rules"]
  rules --> backtest["Agents backtest the rules"]
  backtest --> paper["Strategy paper-trades"]
  paper --> approve["Investor approves"]
  approve --> live["Rules trade live, no LLM involved"]
```

How a strategy moves from an idea to live trading.

Two safeguards are built in, building on project policy in [AGENTS.md](../../AGENTS.md):

- **Approval gate:** a strategy trades only on Alpaca paper trading until the investor approves it. A forward paper run must come first, and approval covers the exact rules, so any change sends the strategy back to paper.
- **No LLM at execution:** paper and live trading run the same deterministic rules, with no LLM in the execution path.

The investor can stop a live strategy at any time.

Each person runs their own instance, on their own hardware or hosting, and brings their own keys: for the LLM or LLMs they choose, for Alpaca as broker, and for Alpha Vantage and Tiingo as market-data sources. An instance reports no usage back to the project.

trader.ai is a software tool, not financial advice, as its [README](../../README.md) states. The investor is responsible for the strategies they approve and every order placed through their account.

## What makes it different

A search for this brief on 2026-12-18 covered open-source projects, hosted products and published studies, reading READMEs and pricing pages but no source code. Of the four closest alternatives, none combines all of trader.ai's properties, but the gap is narrow.

| Alternative                                                              | Researches and backtests | Approval before live                   | LLM kept out of execution         | Self-hosted, own keys |
| ------------------------------------------------------------------------ | ------------------------ | -------------------------------------- | --------------------------------- | --------------------- |
| [QuantDinger](https://github.com/OpenByteInc/QuantDinger), open source   | Yes                      | None found; live trading on by default | No: optional AI filter on entries | Yes                   |
| [Vibe-Trading](https://github.com/HKUDS/Vibe-Trading), open source       | Yes                      | User-set mandate                       | No: the agent places orders       | Yes                   |
| [AllPath](https://github.com/dukesky/allpath-trading-agent), open source | No                       | Per order                              | Partly: for some rules only       | Yes                   |
| [NexusTrade](https://nexustrade.io/pricing), hosted                      | Yes                      | Review step before live trades         | Not confirmed                     | No                    |
| trader.ai, as planned                                                    | Yes                      | Required, per strategy                 | Yes, always                       | Yes                   |

QuantDinger is the closest, and already runs the same path with Alpaca among its brokers. trader.ai makes three commitments, of which the search compared only the first:

- **Safeguards, not settings:** neither safeguard has a setting that switches it off.
- **Plain language first:** the investor never writes code, and can read every rule.
- **Honest about the evidence:** trader.ai treats a backtest as a claim, not proof. It shows why a backtest may mislead, and gives the investor a forward paper record to judge before approving.

This edge is a stance, not a moat: any of these projects could adopt it.

The evidence argues against overclaiming. [StockBench](https://arxiv.org/abs/2510.02209) found that most LLM agents failed to beat buy-and-hold, and [FINSABER](https://arxiv.org/abs/2505.07078) found that reported LLM advantages shrink over longer periods and more stocks. Both test an LLM that decides trades, which trader.ai keeps out of execution. The search found no study of LLM-researched rules that run deterministically, so trader.ai's approach is unproven, not disproven.

## Who it serves

The first version serves an investor who can self-host: someone who wants control of their own investments and can run a web app with a database and manage API keys. The maintainer is the first, and invests today through a robo-advisor. For this investor, success is real money running on a strategy they approved and can explain.

## Success criteria

The maintainer intends a serious open-source project, not a personal tool. It has worked when all four hold:

- **Control:** the maintainer moves cash out of the robo-advisor, runs it on a strategy they approved, and can explain every order it places.
- **Honest reporting:** trader.ai records the range of results the investor expects at approval, and shows plainly when live results leave it.
- **Safety:** on the maintainer's instance, no unapproved strategy ever places a live order and no LLM sits in a strategy's execution path. The project's own tests check both safeguards.
- **Adoption:** people other than the maintainer have changes merged. Instances report no usage, so this is the visible measure.

Investment returns are not a success criterion. trader.ai aims to make research disciplined and execution faithful; it cannot make a strategy profitable.

## Scope

The first version delivers the whole path in the diagram, for one investor:

- It trades US stocks and ETFs only, through Alpaca.
- A strategy acts once per trading day: it evaluates its rules and places any orders once.
- It shows why a backtest may mislead, and records and reports the investor's expected range.
- One investor runs each instance, with their own Alpaca account.

Outside the first version:

- Intraday trading.
- Options and crypto.
- Brokers other than Alpaca.
- Several investors on one instance.
- Managing a portfolio the investor already holds.
- Sharing strategies between people.
- A service hosted by the project.

Today the repository is an early scaffold with sign-in and a home page, and no trading, research or backtesting feature is built.

## Vision

If the first version works, trader.ai grows in this order:

1. **Wider reach:** more markets and brokers.
2. **Shared strategies:** people publish strategies with the evidence behind them.
3. **Public evidence:** instances can opt in to publish how far live results fell from backtests, starting to build the evidence the search found missing.

The longer aim is that any individual investor can use trader.ai, not only one who can self-host.

## Open questions

The maintainer owns each of these, to revisit when the requirements are written.

- How many outside contributors make adoption real.
- How long a paper run lasts, what the expected range measures and over what period, whether leaving it pauses the strategy, and whether several strategies can run live at once.
- How an investor who cannot self-host would use trader.ai. A hosted service would have the project operating other people's real-money trading.
- Not confirmed by the search: whether QuantDinger's AI writes strategies or only assists, and whether NexusTrade keeps the LLM out of execution.
