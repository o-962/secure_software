# secure_software_development

A study site for Secure Software Development (PSUT 13434): short lessons, quizzes in the exam's multiple-choice style, a practice mock exam with written answers, flashcards, notes, and a mistakes tracker. Same engine as the Systems Analysis site.

Chapters:

1. Introduction to Software Security
2. SDLC and the Security Development Lifecycle
3. Software Security Maturity Models
4. Application Security Vulnerabilities
5. Core Defense Mechanisms
6. Secure Authentication

## Run it

Plain HTML with React from a CDN, nothing to install. The JSX files compile in the browser, so serve the folder over HTTP (opening `index.html` from disk will not work):

```
python -m http.server 8766
```

Then open http://localhost:8766.

## Structure

- `index.html`: the page, styles, and script tags.
- `components/`: React components in JSX.
- `data/`: course content (`ch1.js` to `ch6.js` lessons, practice sets, final exam, flashcards; `mock.js` practice mock; `patterns.js` "Both / All / None" questions).

## Adding a chapter

Add `data/ch7.js` (same shape as `ch1.js`) and add it to `DATA` in `update_versions.py`. The routes, the top bar, the home page and the flashcard filter all read the chapter list from the data, so nothing else needs editing. Then run:

```
python update_versions.py
```
