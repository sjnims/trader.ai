# trader.ai

Open-source platform for agentic investment-strategy research and backtesting, with human-approved, rules-based algorithmic trading.

Early scaffold: the trading features are not built yet.

## Risk notice

trader.ai is a software tool, not financial advice. Trading carries risk, and you can lose money. You are responsible for the strategies you approve and for every order placed through your accounts. Use it at your own risk.

## Development

Needs Node 26, pnpm and a local Postgres.

```bash
pnpm install
cp .env.example .env.local     # then fill in the values
createdb trader-ai             # create the database
pnpm exec drizzle-kit migrate  # create the tables
pnpm dev                       # http://localhost:3000
```

Rules for contributors and coding agents are in [AGENTS.md](AGENTS.md).

## License

Licensed under the [Apache License 2.0](LICENSE). The software is provided "as is", without warranties of any kind.
