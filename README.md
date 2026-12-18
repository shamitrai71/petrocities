# PetroCities

Fun facts, travel tips and events for the world's oil and port cities, with a radar of the refineries and tank terminals around each one.

**Status:** prototype. Travel tips and events are drafts to be checked before launch.

## How the data is split

- **Public (this repo, deployed on Netlify):** page code, world map, city names and positions, facility counts, travel tips and events.
- **Private (Firestore only):** each city's facilities, operators, capacities, distances and bearings. The page reads one city's document after a Google sign-in. The Firestore security rules (kept outside this repo) refuse anyone not signed in or whose access has been turned off, block listing the collection, and let only the super admin write.
- **Admin:** the super admin sees two extra buttons: **Affiliate settings** (the Travelpayouts marker, saved for everyone) and **Users** (signed-in users, with access on or off).

Facility data is never committed here. `.gitignore` blocks `private/`, `seed-*.html`, `*facilities*.json` and `firestore.rules`, and `tools/build.py` refuses to build if facility fields appear in the public data.

## Files

| Path | What it is |
|---|---|
| `index.html` | The built page (public data only) |
| `template.html` | Page source; public city data goes in at `__DATA__` |
| `data/cities-public.json` | Public city data |
| `firebase-config.js` | Firebase web config (fill in; not secret) |
| `netlify.toml` | Netlify settings (static site, no build step) |
| `tools/build.py` | Rebuilds `index.html` |
| `tools/gen-map.mjs`, `tools/city-xy.mjs` | World map outline and city map positions |

## Rebuild

```
python tools/build.py
```

Map outline: Natural Earth via world-atlas. Facility data: TankBazaar.
