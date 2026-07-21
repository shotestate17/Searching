# Summit & Sage — The Colorado Mountain Getaway Guide

A premium, research-driven interactive travel website built to answer one question for one family near Louisville, Colorado: **where should we spend a 3-night mountain getaway?**

**Open `index.html` in any browser — no build step, no server, no dependencies.** It also works when hosted (e.g., GitHub Pages).

## What's inside

- **10 ranked destinations + 3 fully-researched contenders** (Estes Park, Breckenridge/Frisco and Durango — with the honest reasons they didn't crack the top 10)
- **~250 researched activities** across every category — scenic drives, lakes, waterfalls, hot springs, gondolas, jeep tours, rafting, family hikes, hidden gems, breweries, coffee, bakeries — each with drive time, difficulty, family-friendliness, time needed, cost tier, official website and Google Maps link
- **Interactive tools**: search, filters, sorting, comparison table, favorites (saved on-device), a family voting system (gold/silver/bronze ballots with point tallies and tie handling), a per-town budget estimator, an interactive map plotted from Louisville, and a printable trip summary
- **A 3-night itinerary for every destination**
- **Lodging guidance**: best Airbnb/cabin neighborhoods per town plus real, current boutique hotels, lodges and resorts with booking links
- **Citations throughout** — every destination page lists its sources; the Research page explains the methodology

## The verdict (July 2026)

1. **Salida** · 2. **Ouray** · 3. **Steamboat Springs** · 4. **Crested Butte** · 5. **Buena Vista** · 6. **Grand Lake** · 7. **Glenwood Springs** · 8. **Carbondale & Redstone** · 9. **Telluride** · 10. **Pagosa Springs**

Full reasoning on the Rankings page.

## Notes

- Photos load from Unsplash's CDN; if offline, every image degrades to designed placeholder art.
- Time-sensitive details (the 2026 Gold Mountain Fire near Ouray, RMNP timed entry, Hanging Lake permits, Strawberry Park reservations) are flagged on the relevant pages — always confirm before booking.
- Votes, favorites and budget settings persist in `localStorage` on each device.

## Structure

```
index.html      — shell & navigation
css/style.css   — design system (magazine typography, mobile-first)
js/data.js      — the research dataset (13 destinations, activities, lodging, itineraries, sources)
js/app.js       — SPA logic: router, filters, vote, budget, map, compare, print
```
