# Teen Strength Finder Questionnaire

A self-contained, client-side web app for Brain Behaviour Academy's Teen Strength Finder assessment — 60 questions across 6 themes (Academic, Intellectual, Emotional, Social, Life, and Future Readiness Strength), with automatic scoring and a generated analysis report.

## Structure

```
teen-strength-finder/
├── index.html        # Main page (markup + structure)
├── css/
│   └── styles.css    # All styling
├── js/
│   └── script.js     # Question data, scoring logic, analysis report generation
└── README.md
```

## Running locally

No build step or server required — just open `index.html` in a browser.

## Hosting on GitHub Pages

1. Push this folder's contents to a GitHub repository (root, or a `docs/` folder).
2. In the repo settings, go to **Settings → Pages**.
3. Set the source branch (e.g. `main`) and folder (`/` or `/docs`).
4. Your site will be published at `https://<username>.github.io/<repo-name>/`.

## Notes

- All data stays in the browser; nothing is submitted to a server.
- Click **Print / Save Report** on the results screen to export a PDF of the analysis.
- Click **Start New Assessment** to clear answers and begin again.
