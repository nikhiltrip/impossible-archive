# My Portfolio

[Explore my portfolio](https://nikhiltrip.vercel.app/)

I’m Nikhil Tripathi, a computer science student at UCLA. I built this portfolio as an interactive archive of my software projects, research, experience, and interests.

Instead of a conventional page of project cards, I designed a room with a filing cabinet. Each drawer opens a different part of my story.

## Inside my archive

- **Experience:** My work at Visa, the UCLA Stress Lab, and Rivet Industries.
- **Projects:** Milemark, CampusTrendsML, UCLA ATS, PropShop, and my Lorenz equations exploration.
- **About me:** My interests outside software, including running, writing about philosophy, cooking, and weightlifting.
- **Education:** My studies at UCLA and questions I think about at the intersection of philosophy and software engineering.
- **Contact:** My email, GitHub, LinkedIn, and résumé.

I added interactive visual explanations to connect each project with its actual workflow. Visitors can follow a running route, move a sample applicant through review stages, explore topic clusters, compare example odds, and watch a numerical Lorenz attractor.

These visual explanations use illustrative inputs. I do not publish clinical records, participant audio, employer code, or my Garmin account data here.

## How I built it

I used HTML, CSS, and JavaScript, with SVG and Canvas for the visual elements. I built the cabinet and room directly in CSS and hosted the font locally. The site does not need a backend, API keys, or a framework build step.

The files in `dist/` are hand-written source, not generated build output. Edit them directly. When changing `app.js` or the résumé PDF, update the corresponding cache keys in `dist/index.html` and the résumé link in `dist/app.js`.

I included keyboard navigation, direct section links, an Escape shortcut to return to the room, reduced-motion support, and layouts for smaller screens.

## Visitor analytics

`dist/analytics.js` loads Vercel Web Analytics only on `nikhiltrip.vercel.app`. Local previews and preview deployment domains do not send data. The main portfolio and public research summary both load this shared script. It strips query strings and hashes from page/event URLs and does not add visitor identities or record page content.

In the Vercel project dashboard, open **Analytics**, enable **Web Analytics** if needed, then deploy this change. Pageviews, referrers when available, and approximate visitor locations appear there after collection starts; this cannot reconstruct earlier visits or identify an individual Google recruiter or host. A Google referrer can mean Google Search, not a Google employee. Hash-based drawer navigation is not counted as separate pageviews.

Both résumé links emit a `resume_click` custom event with a `placement` of `header` or `contact`, using delegated click handling for the dynamically rendered contact link. Custom events require Vercel Pro or Enterprise; Hobby supports pageview analytics but not this click report. No plan upgrade is performed by this code. A click means a link was activated, not that the PDF was read. Direct PDF visits cannot execute this browser script.

After deployment, visit the portfolio with blocking extensions disabled and check Analytics for the pageview. On an eligible plan, activate each résumé link and check the `resume_click` event and placement property. If the analytics script returns 404, enable Web Analytics and redeploy. A blocked analytics request does not affect navigation or opening the PDF.

## Run my portfolio locally

Serve the `dist` folder with a static web server:

```sh
python3 -m http.server 8010 --directory dist
```

Then open `http://localhost:8010`.

## Project files

- `dist/index.html`: My room, cabinet, and navigation.
- `dist/style.css`: My responsive layouts, room styling, and transitions.
- `dist/app.js`: My portfolio content and navigation logic.
- `dist/visuals.js`: My interactive project and experience illustrations.
- `dist/Nikhil-Tripathi-Resume.pdf`: My résumé.
- `dist/fonts/`: My self-hosted font and its license.
- `vercel.json`: My static deployment configuration.

## Deployment

I host the public portfolio on Vercel and keep the source in this repository. My deployment serves `dist` without a build command. Section URLs use hash navigation, so they do not require rewrite rules.

[Visit my portfolio](https://nikhiltrip.vercel.app/)

## Public research summary

My Stress Lab entry links to `/research/`, a read-only summary using selected real aggregate results. It reuses the private dashboard styling. The published files contain three broad trial-arm summaries and whole-sample findings, with no participant rows, aliases, recordings, transcripts, study file paths, or record exports. My research repository and full dashboard remain private.

The public research overview includes the saved baseline feature-correlation figure. Each point represents a whole-sample association, not a participant. The caption distinguishes bootstrap intervals from multiple-testing correction and keeps the separate adjusted-model results clear.
