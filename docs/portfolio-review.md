# Portfolio refresh — design review

## Hiring-manager audit

| Previous experience | Proposed improvement |
| --- | --- |
| Generic introduction and large decorative illustration | Clear positioning as a UX/UI designer with gaming and information-design interests |
| Projects buried in image-only presentations | Readable case-study pages with role, focus, decisions, outcomes and original documentation |
| No featured gaming project specific to Wowhead | Independent Wowhead Reimagined interaction wireframe and clickable demonstration |
| Long biography and external résumé | Focused About page, accessible web résumé and downloadable PDF |
| Unclear mobile navigation and inconsistent scale | Compact navigation, visible current-page and keyboard focus states, responsive cards and text |
| External font request during production build | Licensed, locally packaged Lato and EB Garamond |

## Header accessibility follow-up

Original inactive navigation (#9f9f9f against #fff7ef): 2.50:1, below WCAG 2.2 AA 4.5:1 for regular text. The refreshed navigation now uses #3c4c48 on #f9f7f0 (8.45:1, above the AAA text-contrast threshold). The active link uses #15594e (7.62:1) and an underline so its state is not expressed by color alone. Secondary body text is 7.60:1. The mobile menu and secondary action now use #78867e for their borders (3.56:1 against the page). The role label is 12px, and Escape returns focus to the menu button. The visible focus outline has 4.47:1 contrast on paper. These are targeted header checks, not a full WCAG conformance certification.

## Research and attribution

Wowhead Reimagined is an AI-assisted independent concept informed by Joey's personal player experience. It is not commissioned or endorsed by Wowhead; no internal analytics, validated user research, or measured performance improvement is claimed. Prototype data is simulated. Proposed testing should evaluate task completion, time, wrong-version selection, and discoverability with representative players.

Existing project originals are preserved; the text summaries are intended to help reviewers quickly locate the original evidence. The site-hosted grayscale wireframe is the featured version. The earlier visual explorations are retained separately rather than linked as though they were the same artifact.

## Portfolio-screening follow-up

- Joey confirmed the public contact email and Justice / Limited Too employment dates (2007–2013). Both the web résumé and its selectable-text, one-page PDF use the confirmed dates and address.
- The featured Wowhead project now uses the approved grayscale wireframe. Its case study separates personal player observations, design hypotheses, implementation checks and planned user validation. The old visual-design Figma link has been removed so the reviewer sees the intended version.
- Every project has a readable case-study page. Section screenshots open at full resolution; the original case-study JPEGs are preserved. The website-hosted Wowhead prototype does not need a Figma account.
- The existing non-Wowhead Figma, Harp Google Docs and LinkedIn URLs are supplemental external links. Public guest access could not be independently verified; the owner should verify their sharing settings using a signed-out browser. The local case studies remain useful without those services.
- The review branch is not published. Joey explicitly requested that the changes remain a pull request for the site owner to review. After an authorized merge, inspect GitHub Actions and verify the public domain, résumé download and full-size original images.
