---
title: "Options basics: cash-secured puts and covered calls explained"
nav_title: "Options basics"
description: "The five words you need, and how cash-secured puts and covered calls work."
order: 1
permalink: /guide/options-basics/
---

Selling an option means taking a payment today in exchange for a promise you may have to keep later. FortFolio only sells two kinds, and both are backed by cash or shares you already hold, so you can never owe more than you set aside.

## The five words you need

- **Contract:** one option covers 100 shares. A $1.00 option price means $100 per contract.
- **Strike:** the price at which the promise is kept.
- **Expiration and DTE:** the date the promise ends. DTE means days to expiration.
- **Premium:** the payment you receive when you sell. It is yours to keep whatever happens.
- **Assignment:** the buyer uses the option and you keep the promise: you buy the shares (put) or sell them (call).

## Cash-secured put: getting paid to wait for a lower price

You like a stock at $50 but would rather buy it at $45. You sell one $45 put expiring in 30 days for $1.00 and receive $100. Your broker sets aside $4,500 in case you must buy.

| At expiration the stock is | What happens | Your result |
| --- | --- | --- |
| Above $45 | The put expires worthless | You keep $100: 2.2% on $4,500 in 30 days, about 27% a year |
| Below $45 | You are assigned and buy 100 shares at $45 | You own the stock at an effective cost of $44 ($45 minus the $1 premium) |
| Below $44 | Same as above | You are down on paper, but no worse off than if you had bought at $44 |

The $44 is your **breakeven**. The distance from today's price down to breakeven is your **cushion**: here 12%.

## Covered call: getting paid to set a selling price

You own 100 shares at $50. You sell one $55 call expiring in 30 days for $0.80 and receive $80.

- **Stock stays below $55:** the call expires, you keep the $80 and your shares, and you can sell another call.
- **Stock ends above $55:** your shares are "called away" at $55. You keep the $80 plus the $5 a share gain, but you miss any rise above $55.

The cost of a covered call is that missed upside. The risk of owning the stock does not go away.

## Delta: the app's main dial

Delta, shown as a number from 0 to 1, is a rough chance that the option ends in the money. A 0.25 delta put has about a 1 in 4 chance of assignment. Lower delta means a strike farther away, a smaller premium and fewer assignments. Higher delta means more premium and more assignments. FortFolio's default is 0.25 for both puts and calls.

## Days to expiration

Options lose value fastest in their final weeks, which works in the seller's favor. Shorter trades (7 to 30 days) pay more per day but need more attention. Longer trades (45 to 90 days) pay more in total and leave more room to be wrong. The default is 30 days.

## Rolling

Rolling means buying back the option you sold and selling a new one with a later date, often at a better strike, in a single order. Sellers roll to avoid assignment or to collect more premium. A roll is only worth it for a **net credit**: the new option pays more than the old one costs to close.

## Implied volatility

Implied volatility (IV) is the market's estimate of how much the stock will move. High IV means bigger premiums and bigger risk. It usually jumps before earnings reports and falls right after. FortFolio flags trades that span an earnings date.

## Early assignment

Assignment can happen before expiration. It is most likely on a call the day before an ex-dividend date, when the buyer wants the dividend, or on a put that is deep in the money. The app models both and warns you on the Today tab.

## The honest trade-off

Selling options swaps the chance of big gains for steady, smaller ones. In a sharp crash you still own the stock's losses, offset only by the premium. Sell options only on companies you would be comfortable holding through a bad year.
