---
title: "The Today page: alerts for your open options"
nav_title: "The Today page"
description: "Your positions checked against your own alert rules, and a routine that works for many traders."
order: 3
permalink: /guide/today/
---

The Today page marks your open options to current prices and checks every position against **your alert rules**. Each row states what is happening and which of your rules matched. It does not tell you what to do.

<div class="guide-shot">{% include app-shot.html shot="today" alt="The Today page in FortFolio, showing alerts for the demo portfolio" %}</div>

| Level | Meaning | Examples |
| --- | --- | --- |
| 🔴 Urgent | Time-sensitive | An in-the-money option expiring within your "soon" window; an in- or near-the-money call with an ex-dividend date before expiration and time value below the dividend |
| 🟡 Heads-up | Worth a look | An option in the money with time left; the stock within your "near" distance of the strike and expiring soon; earnings before expiration |
| 🔵 FYI | Information | Premium captured above your threshold; an option out of the money with 2 days left; shares without a covered call; today's move meets the trigger in your saved settings |

Open **⚙️ My alert rules** to switch checks on or off and set the thresholds: what counts as near the strike, how many days counts as soon, the premium-captured level, and the earnings window used with triggers. Your rules are saved to your account.

## A routine that works for many traders

- **Daily:** look at the Today page, and record any trades in the Trade Tracker the same day.
- **Weekly:** the Income page (premium by month and symbol) and Portfolio Risk (cash needed if every put is assigned, concentration, and a stress test you choose).
- **Monthly or quarterly:** re-test your settings in the Flywheel lab and Monte Carlo (both covered in the full guide in the app (**Help** in the sidebar)), click **Calibrate** so the model's option prices track the real quotes you have saved, and look at Forward tracking to see how the screener's top-scored contracts actually did.
