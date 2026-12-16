# Sandhra Royston's portfolio

My personal website: https://sandhraroyston.github.io

It is plain HTML, CSS and JavaScript, with nothing to build or install. GitHub Pages serves it from this repository.

## Change the theme or the animation

Open `index.html` and find this line near the top:

```html
<html lang="en" data-theme="my-terminal" data-animation="desk">
```

Replace the word in quotes with a name from the tables below. Use the name exactly as written, then commit and push.

### Themes (`data-theme`)

| Name | Look |
|---|---|
| `my-terminal` | Dark grey with green |
| `catppuccin` | Dark blue-grey with soft pink |
| `tokyo-night` | Dark navy with purple |
| `dracula` | Dark slate with purple and pink |
| `charcoal-and-coral` | Charcoal grid with coral |
| `deep-forest` | Dark green with light green and yellow |
| `cocoa-and-rose` | White page, brown sections, rose |
| `burgundy-and-sage` | White page, burgundy sections, sage green |
| `lavender-and-aubergine` | White page, lavender sections, dark purple |

### Animations (`data-animation`)

| Name | What it shows beside the career journey |
|---|---|
| `desk` | A person at a desk. The screen changes with each chapter and ends with a neural network writing a sentence |
| `terminal` | A terminal that types a command for each chapter |

## Try a change on your computer first

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in a browser. Press Ctrl+C in the terminal to stop it.

## Files

| File | What it holds |
|---|---|
| `index.html` | All the text, the project stories and the CV |
| `styles.css` | Layout and the nine themes |
| `script.js` | Animations and the panels that open over the page |
| `sandhra.jpg` | Photo |
| `Sandhra_Royston_CV.pdf` | CV download |
| `fonts/` | Fonts used by the site |
