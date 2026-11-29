# Product: HauntPlan

## What
A Halloween party planner web app for Kiroween 2026, Costume Contest track.

## Input
- Party size (guests)
- Budget (any currency, user-entered)
- Venue (home / garden / rented hall / office)
- Theme preference (classic spooky / cute / vampire / witch / zombie / ghost)

## Output
- 3 costume outfits, each exactly 4 items (top / bottom / shoes / accessory)
- Party timeline (setup → welcome → games → costume contest → food → closing)
- Decor / music / food checklist
- Budget allocation as percentages of the entered budget

## Rules
- Generic costume styles only. No brands, no shops, no invented prices.
- Local template fallback: the plan is generated in the browser, no model
  call is required.
- New project, started after 2026-10-30. No code reused from other projects.
