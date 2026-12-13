---
title: "Getting started with FortFolio"
nav_title: "Getting started"
description: "Try the demo, create your account, connect market data and run your first screen."
order: 2
permalink: /guide/getting-started/
---

## Just looking? Try the demo

On the sign-in page, **Try the demo** opens a sample portfolio (covered calls on KO, a wheel on VZ, shares of XLP, a put on MSFT) so you can click through every page before signing up. It uses real (delayed) market prices. The demo is private to you, nothing you change is saved, and it doesn't create an account.

## 1. Create your account

Open **[app.getfortfolio.com](https://app.getfortfolio.com)**. During the beta you need an invite code to create an account; [ask for one](https://app.getfortfolio.com/?join=1) and it arrives by email in minutes. Then either:

- click **Continue with Google** (or your site's sign-in provider). The first time, accept the beta terms to create your account. You stay signed in until you sign out, even if you close the browser; or
- choose **Create account**, enter your email and a password of at least 10 characters, and accept the beta terms. Five wrong passwords in a row lock the account for 15 minutes; if you forget your password, use **Forgot your password?** on the sign-in page.


## Finding your way around

Pages are grouped in the sidebar: **Today** and **Plan Builder** at the top; **Research** (Plan Report Card, Put and Call Screeners, Sector Heatmap); **Portfolio** (Trade Tracker, Roll Calculator, Income, Income Planner, Portfolio Risk); **Lab** (Strategy Lab: backtests, the Flywheel lab, the Optimizer, Monte Carlo); and **You** (Automations, Account, Plan & billing, Help, Terms & policies). Each page has its own web address, so you can bookmark the ones you use most.

A **Getting started** checklist on the Today page walks through the four first steps below and ticks each one off as you do it. Hide it whenever you like.

## 2. Connect your market data (recommended)

FortFolio uses **your own** Tradier account for market data, so the data is licensed to you. Tradier market data is free with a Tradier account.

1. Sign in at **web.tradier.com** and open **Settings → API Access**.
2. Copy a token. The **brokerage** token gives real-time data; the **sandbox** token gives 15-minute delayed data and works without a funded account.
3. In FortFolio, open **👤 Account → Connect or change Tradier**, pick the token type, paste it and click **Save and test**.

The token is stored encrypted and only used to read quotes, option chains and price history. Without a token, the beta uses delayed Yahoo Finance data.

## 3. Load your trades

Open the **Trade Tracker** and bring in the positions you already hold. The quickest way is **Import trades from your broker**: it reads the transaction-history CSV from Schwab, Fidelity, tastytrade or Interactive Brokers, shows the trades it found, and adds the ones you keep. You can also enter trades by hand, or upload a CSV in FortFolio's own format (**Download a CSV template** shows the columns and has example rows to copy). Click **Save Trade Log** when done. The Today, Roll Calculator, Income and Portfolio Risk pages all read from this log.

## 4. Your first screen

1. Open the **Cash-Secured Put Screener**.
2. Pick a stock list or type symbols.
3. Choose a scoring mode and a delta range (the defaults are 0.05 to 0.35).
4. Click **Run CSP Screener**. The table and chart show every contract that passed your filters; the star marks the highest score under your scoring mode.

Nothing is traded. You are seeing what the market is paying for the contracts that meet your filters.
