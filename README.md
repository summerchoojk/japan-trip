# Japan trip

A small phone-friendly guide for a winter trip to Japan, 23 January to 6 February 2027.
Plain HTML, CSS and JavaScript. No build step. Hosted on GitHub Pages. The site asks search engines not to list it, but this repository is public.

## Where things are

| File | What it is |
|---|---|
| `js/data.js` | All the trip content. Edit this to change the plan. |
| `js/app.js` | Draws the pages from the content. |
| `css/app.css` | The look, light and dark. |
| `sw.js` | Lets the site open without signal. |
| `icons/`, `manifest.webmanifest` | Home screen icon and app name. |

## Try it on a computer

    python -m http.server 8080

Then open http://localhost:8080. Use the "Real date" menu at the top to pretend it is a trip day.

## Changing the plan

`js/data.js` sets `window.TRIP`. Text is plain text only (no HTML). Times are Japan time, `HH:MM`.

- A stop with `fixed: true` shows its time in bold. Other times show with `~` as suggestions.
- A stop with no time can have `slot` (for example "morning").
- `num: false` keeps a stop off the numbered map markers and out of the map framing.
- Stops and `food` can set `q` (the exact Google Maps search, used before anything else) or `noMaps: true` (no map buttons).
- `book`, `check` and `before` entries with no `by` date mean "do this now".
- `planb`: a list of `{h, p, links}` shown as Backup plans.
- `transport` entries can set `depTz` and `arrTz` (for example `"+08:00"` for Singapore). Japan time is assumed.
- `food` entries: `name`, and optionally `area`, `jp`, `what`, `note`, `price`, `hours`, `warn`, `day`, `lat`, `lng`, `url`, `links`.
- `areas` entries can have a `note`, shown on the weather page.

## Privacy

This repository and site are public. Never put booking numbers, passport details, home or rental addresses,
door codes or people's names in it. Ticks, diary notes and "My private details" are stored only in each
phone's browser and are never uploaded.

## Credits

Photos are loaded from Wikimedia Commons, with the author and licence shown beside each one.
Maps: Leaflet (BSD 2-Clause) and OpenStreetMap contributors. Fonts: Outfit, Inter and Noto Sans JP (Google Fonts, OFL).
