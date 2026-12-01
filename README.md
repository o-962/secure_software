# secure_software_development

A study site for Secure Software Development (PSUT 13434): short lessons, quizzes in the exam's multiple-choice style, a practice mock exam with written answers, flashcards, notes, and a mistakes tracker. Same engine as the Systems Analysis site.

Chapters:

1. Introduction to Software Security

## Run it

Plain HTML with React from a CDN, nothing to install. The JSX files compile in the browser, so serve the folder over HTTP (opening `index.html` from disk will not work):

```
python -m http.server 8766
```

Then open http://localhost:8766.

## Structure

- `index.html`: the page, styles, and script tags.
- `components/`: React components in JSX.
- `data/`: course content (`ch1.js` lessons, practice sets, final exam, flashcards; `mock.js` practice mock; `patterns.js` "Both / All / None" questions).

## Adding a chapter

Add `data/ch2.js` (same shape as `ch1.js`), add it to `DATA` in `update_versions.py`, add `'ch2'` to `ROUTES` and the nav links in `components/App.jsx`, then run:

```
python update_versions.py
```
