# CIT Exam Practice

Multiple-choice practice for the CIT midterms at Panpacific University:

- **PCK 1** Facilitating Learner-Centered Teaching (Lessons 1–8, scenario drills, assignment cases, recorded-lecture items)
- **PEC 111** The Child and Adolescent Learners (Modules 1–3)
- **PEC 112** Technology for Teaching and Learning 1 (Modules 1–3)

Each set opens with quick notes, gives feedback after every answer, and keeps a "Retry missed" list. Each subject also has a timed mock exam.

## Use it

Open the GitHub Pages site. On a phone, use **Add to Home Screen** to install it. It works offline after the first visit. Progress is saved in the browser on that device.

The display is warm white by default. **Dim** switches to a warm dark theme for night study, and **A+** enlarges the text.

## Edit it

Questions live in `src/data_*.js` as `[stem, [four options], correctIndex, explanation]`. After editing, run:

```sh
./build.sh
```

This rebuilds `index.html` and refreshes the offline cache version in `sw.js`.
