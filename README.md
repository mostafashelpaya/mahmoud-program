# Mahmoud's gym program

An 8-week gym program for a fat-loss client training at 4:30 in the morning before work: five days a week, push / pull / legs+abs / upper / lower, in English with Arabic underneath.

`index.html` is the whole site: one file, no build step, no CDN, no external fonts or scripts. Open it directly or serve it from GitHub Pages.

## What it does

- 40 sessions across 8 weeks, one movement per screen, with a set of pictures, cues and a rest timer.
- Weights are logged per set and saved in the browser (`localStorage`, key `mahmoud.gym.v1`), so they are still there next time.
- Tests at the start, week 4 and week 8, with the change between them.
- A "Your day" page that puts the 4:30 session next to the meal times of the client's nutrition plan.

## Editing

The content lives in the `window.__DATA__` object at the top of `index.html`: exercises, days, weeks, tests, coach notes. Everything on the page is drawn from it, so text changes are safe to make by hand.

The source of that data is the same program used for the hosted version, kept with Mostafa's Instinct workspace; the generator rebuilds `index.html` from it.

## Deploying

Push `index.html` to the `main` branch. GitHub Pages serves it from the repository root.
