# Econometrics Exam Prep (Fall 2026)

Interactive study site built from the course files in `D:\econometrics`.

## Open it
Double-click `index.html`, or serve the folder and open `http://localhost:<port>/`.
No build step and no install. Math is typeset by KaTeX from a CDN, so formulas need an internet connection; without one they show as raw TeX. Progress (chapters, Course Work ticks, quiz answers, mock exams, flashcards, theme) is stored in the browser's localStorage under `ecmt-progress-v1`.

## Structure
| File | Content |
|---|---|
| `index.html` | Shell (sidebar, search, theme toggle) |
| `assets/app.js` | Router and all views: dashboard, chapters, Course Works, practice, mock exam, flashcards, revision, search, coverage |
| `assets/app.css` | Light/dark design and chart styles |
| `assets/stats.js` | Distribution functions (normal, t, F, χ²), OLS helpers |
| `assets/viz.js` | 25 interactive charts (normal, PMF, PDF/CDF, CLT, OLS, OVB, VIF, t/F tests, WLS…) |
| `assets/content-ch1-5.js`, `content-ch6-10.js` | 10 chapters |
| `assets/content-formula-examples.js` | Step-by-step worked example for each of the 70 formulas |
| `assets/lessons-ch1-3.js`, `lessons-ch4-5.js`, `lessons-ch6-7.js`, `lessons-ch8-10.js` | Step-by-step lessons: 45 topics (idea from zero, analogies, key terms), 135 worked examples (easy / intermediate / exam level, 5 steps each), 405 interactive practice questions (3 beginner + 3 intermediate + 3 exam level per topic), mistakes and tips, and a formula guide for every formula (each symbol, logic, when to use and when not to, how to recognise it, comparison) |
| `assets/viz-guide.js` | "How to read this graph" for all 25 charts (axes, curves, controls, exam use) |
| `assets/content-courseworks.js` | In-class Exercise, Assignment Q1–Q8, Lab Assignment 1 |
| `assets/content-cw-approach.js` | "How to approach it" for each of the 37 course-work tasks, with links to the lesson topics |
| `assets/content-bank.js` | 126 practice questions + extra flashcards |

## Content coverage checklist
| Source file | Where it appears | Status |
|---|---|---|
| Summary of Key Concepts.pdf | Quick revision › Key concepts; dashboard scope panel; key-concept badges on chapters | ✓ |
| ecmt-lec1.pdf | Chapter 1 Introduction | ✓ |
| ecmt-lec2.pdf | Chapter 2 Statistics basics | ✓ |
| ecmt-lec3.pdf | Chapter 3 Probability | ✓ |
| ecmt-lec4.pdf | Chapter 4 Sampling & CLT | ✓ |
| ecmt-lec5.pdf | Chapter 5 Simple regression | ✓ |
| ecmt-lec6.pdf | Chapter 6 MLR estimation | ✓ |
| ecmt-lec7.pdf + ecmt-lec8.pptx (identical slides) | Chapter 7 Functional form | ✓ |
| ecmt-lec9.pdf | Chapter 9 Inference & asymptotics | ✓ |
| ecmt-lec10.pdf | Chapter 10 Heteroskedasticity & WLS | ✓ |
| Assignment.pdf | Course Works › Assignment (Q1–Q8) | ✓ |
| Exercise1.pdf | Course Works › In-class Exercise | ✓ |
| Excel_Instruction_1_to stu.xlsx | Course Works › Lab Assignment 1 (Sheets 1–4), charts | ✓ |
| Lab Assignment Submission Requirements.docx | Lab Assignment 1 › requirements | ✓ |
| Group Assignment List-zhang.xlsx | Lab schedule only; names/IDs excluded | ◐ by design |
| Group Assignment List：2026-2027-1-ECON2010E-002.xlsx | Lab schedule only; names/IDs excluded | ◐ by design |

Missing from the uploads: the dummy-variables lecture (Chapter 8 is supplementary, based on the textbook) and the specification/data-issues lecture. The full list of contradictions and possible slide errors is on the site's **Coverage & source notes** page.
