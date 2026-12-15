# Rebuild this portfolio from scratch

Build your own copy of this website, one feature at a time. You will write the HTML, arrange the colored panels with CSS, add the interactions in JavaScript, and publish a Jekyll blog alongside the homepage.

This tutorial follows the site at commit [`96d2b0e`](https://github.com/GAchuzia/portfolio/tree/96d2b0e66f875702d79bdc20e6296449718ea3d1), with the responsive Mondrian blog, shared fonts, and balanced homepage typography. It assumes you can create files and run terminal commands. You do not need React, a database, or a JavaScript build tool.

Work in a separate directory. Keep this repository open as a reference, but try each exercise before reading the finished implementation. The short examples teach individual parts; they are not a replacement for every rule in the finished stylesheets.

## What you will build

The site has two visual systems:

- The homepage uses colored rectangles, black gaps, condensed headings, and monospaced body text. On desktop, About, Projects, and Experience scroll independently. On mobile, the page scrolls as one document.
- The blog uses a continuous paper column with Mondrian artwork in the outer margins. It shares the homepage's fonts and has an explicit Light/Dark toggle. Post titles are plain text and match between the list and article pages. A **Read post** link opens each article.

The homepage also includes color and title shuffling, quotes, three small games, and a keyboard Easter egg. The README contains a separate animated GIF; it does not run the website's JavaScript.

Use this learning order:

1. [Set up a blank site](#step-1-set-up-a-blank-site)
2. [Write the homepage structure](#step-2-write-the-homepage-structure)
3. [Define colors and typography](#step-3-define-colors-and-typography)
4. [Build the desktop grid](#step-4-build-the-desktop-grid)
5. [Make panels scroll independently](#step-5-make-panels-scroll-independently)
6. [Adapt the layout for mobile](#step-6-adapt-the-layout-for-mobile)
7. [Add color and title shuffling](#step-7-add-color-and-title-shuffling)
8. [Add hover effects and the name wave](#step-8-add-hover-effects-and-the-name-wave)
9. [Load and rotate quotes](#step-9-load-and-rotate-quotes)
10. [Build the game switcher and games](#step-10-build-the-game-switcher-and-games)
11. [Add the keyboard Easter egg](#step-11-add-the-keyboard-easter-egg)
12. [Build the Jekyll blog](#step-12-build-the-jekyll-blog)
13. [Style the blog and its theme toggle](#step-13-style-the-blog-and-its-theme-toggle)
14. [Add metadata and a missing-page screen](#step-14-add-metadata-and-a-missing-page-screen)
15. [Create the animated README banner](#step-15-create-the-animated-readme-banner)
16. [Verify and publish the site](#step-16-verify-and-publish-the-site)

## Prerequisites

Install these tools as you reach the relevant stage:

| Tool | Used for | Resource |
| --- | --- | --- |
| A text editor and a modern browser | All stages; browser developer tools let you inspect layout and errors | [MDN developer tools](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools) |
| Git | Saving milestones and publishing your repository | [Git installation](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) |
| Python 3 | A local file server for the homepage exercises | [Python downloads](https://www.python.org/downloads/) |
| Ruby and Bundler | Building the blog locally | [Jekyll installation](https://jekyllrb.com/docs/installation/) |
| Node.js and Playwright | Optional automated screenshots for the GIF | [Node.js downloads](https://nodejs.org/en/download), [Playwright library](https://playwright.dev/docs/library) |
| ImageMagick 7 | Turning banner screenshots into a GIF | [ImageMagick downloads](https://imagemagick.org/script/download.php) |
| A GitHub account | Hosting and releases | [GitHub Pages introduction](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) |

If HTML, CSS, or JavaScript is unfamiliar, use the relevant parts of [MDN's web development course](https://developer.mozilla.org/en-US/docs/Learn_web_development) alongside the exercises. Start with HTML structure, then the CSS box model, then DOM events.

## Step 1: Set up a blank site

Create a workspace that is separate from the reference repository:

```bash
mkdir portfolio-rebuild
cd portfolio-rebuild
git init
mkdir css js assets
```

Create `index.html` with this starting page:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Grant Achuzia</title>
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <h1>Grant Achuzia</h1>
  <p>My portfolio rebuild</p>
</body>
</html>
```

Create an empty `css/styles.css`. From your workspace root, start the server:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. Keep the terminal running and use another terminal for Git commands. Press Control+C in the server terminal to stop it.

Use HTTP instead of opening `index.html` as a `file://` URL. The quote and word features use `fetch()`, which needs an appropriate origin to load local data reliably.

Checkpoint: the heading appears, and the browser's Network panel shows a successful request for `css/styles.css`. The blog does not exist yet.

Read: [HTML document structure](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax) and [the CSS box model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model).

## Step 2: Write the homepage structure

Start with content and meaningful elements before arranging the panels. Replace the contents of `<body>` with these containers:

```html
<div class="portfolio">
  <div class="grid">
    <div class="cell hero"><h1>Grant Achuzia</h1></div>
    <section class="cell about"><h2>About</h2></section>
    <div class="cell projects"><h2>Projects</h2></div>
    <section class="cell experience"><h2>Experience</h2></section>
    <div class="social-col">
      <a class="social-link blog" href="/blog/">Blog</a>
      <a class="social-link resume"
         href="assets/Resume_GrantAchuzia.pdf">Resume</a>
      <div class="social-icons"></div>
    </div>
  </div>
  <div class="footer"><div id="quote" class="quote"></div></div>
</div>
```

Then fill the sections in this order:

1. Add the About paragraphs. Use `<p>` for paragraphs and `<a>` for real destinations.
2. Add a `<ul class="project-list">` with one `<li>` per project. Put its technology stack in a separate paragraph.
3. Add a `<ul class="exp-list">` with company, role, date, and description elements. Group the two Lumentum internships under one company heading.
4. Add GitHub, LinkedIn, and email links. The finished site uses inline SVG icons with `aria-label` on each link and `aria-hidden="true"` on each SVG.
5. Add the games later, after the layout works.

An action belongs in a `<button>` and navigation belongs in an `<a>`. The name becomes a button because it changes the page rather than navigating elsewhere.

Give each section heading an ID and connect its section with `aria-labelledby`. Keep one top-level heading for the name. Do not build text headings out of screenshots.

Reference: [`index.html`](index.html). Preserve its nested `.projects-main` and `.fun-panel` structure when you reach the scrolling and game stages.

Checkpoint: disable CSS in developer tools. You should still understand the content order and follow every navigation link that has a destination.

Read: [HTML sections and headings](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements), [buttons](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button), and [SVG](https://developer.mozilla.org/en-US/docs/Web/SVG).

## Step 3: Define colors and typography

Use CSS custom properties so each panel can share the same color vocabulary. Start `css/styles.css` with a reset and the palette:

```css
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
:root {
  --yellow: #ffc72c;
  --red: #cc1f35;
  --blue: #1b4f9c;
  --black: #191605;
  --white: #ffffff;
  --gap: 5px;
  --bebas: "Bebas Neue", sans-serif;
  --mono: "Space Mono", monospace;
}
```

Load [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue) and [Space Mono](https://fonts.google.com/specimen/Space+Mono) through the stylesheet link in the reference page's `<head>`. Bebas Neue supplies the condensed headings. Space Mono supplies the homepage body text.

Try a fixed body size first. Once the layout works, reproduce the responsive size variables from [`css/styles.css`](css/styles.css):

```css
:root {
  --cell-px: clamp(1rem, 2.25vw, 2.25rem);
  --cell-py: clamp(0.85rem, 1.8vh, 2rem);
  --text-size: max(0.68rem, min(1.2vw, 2vh));
  --title-size: max(1.3rem, min(3.25vw, 5.5vh));
  --link-min: clamp(40px, 5.5vh, 72px);
  --link-row: max(var(--link-min), 14.6vh);
}
.body-text {
  font: var(--text-size)/1.65 var(--mono);
}
```

Understand each unit before copying the formula:

- `rem` scales relative to the root font size.
- `vw` is a percentage of viewport width; `vh` is a percentage of viewport height.
- `min()` selects the smaller value; `max()` selects the larger one.
- `clamp(minimum, preferred, maximum)` bounds a fluid value.

The body size variable is shared by About, Projects, and Experience. Company names use `1.3em`, descriptions use the shared body size, and the role/date row uses `0.8em`. These relative sizes keep the hierarchy consistent as the body grows. Experience text uses regular weight. Project stacks are smaller than their descriptions.

Group each role and date in `.entry-meta`:

```html
<p class="entry-meta">
  <span class="entry-role">Software Engineering Intern</span>
  <span class="entry-date">· SEP – DEC 2026</span>
</p>
```

Center the row with Flexbox, allow the role to wrap, and keep the date together:

```css
.entry-meta {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.75rem;
  font-size: 0.8em;
  line-height: 1.5;
  letter-spacing: 0.03em;
}
.entry-role { min-width: 0; }
.entry-date { flex-shrink: 0; white-space: nowrap; }
```

Projects use `0.75rem 0 0.9rem` entry padding. Experience uses `1rem 0 1.25rem`, with `1rem` between internships at the same company. Keep the existing heading-to-content gaps when adjusting entry spacing. Neither list adds dividers.

Give panels defaults that can later be overridden:

```css
.hero {
  background: var(--bg, var(--yellow));
  color: var(--fg, var(--black));
}
```

`--bg` and `--fg` are optional per-panel values. Without them, the browser uses the fallback palette colors. Later JavaScript will set those variables without rewriting the stylesheet.

Checkpoint: inspect a panel's computed styles. Change `--yellow` in developer tools and confirm every use of that variable updates.

Read: [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties) and [`clamp()`](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp).

## Step 4: Build the desktop grid

Use the page background as the black lines between colored panels. Give the outer page `5px` padding and the grid a `5px` gap.

The desktop arrangement is:

```text
+-------------------+-------------------+----------------+
|                 Name                  |                |
+-------------------+-------------------+     About      |
|                   |                   |                |
|     Projects      |    Experience     +----------------+
|                   |                   |      Blog      |
|                   |                   +----------------+
|                   |                   |     Resume     |
+-------------------+                   +----------------+
|       Games       |                   |    Contacts    |
+-------------------+-------------------+----------------+
|                         Quote                          |
+--------------------------------------------------------+
```

This diagram shows nesting, not exact row heights. Games share the Projects column but sit outside its scrollable list.

Use the reference grid tracks and placements:

```css
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 0.72fr;
  grid-template-rows:
    auto var(--link-row) minmax(0, 1fr)
    repeat(3, var(--link-row));
  gap: var(--gap);
  min-height: 0;
  flex: 1;
}
.hero { grid-column: 1 / 3; grid-row: 1; }
.about { grid-column: 3; grid-row: 1 / 4; }
.projects { grid-column: 1; grid-row: 2 / 7; }
.experience { grid-column: 2; grid-row: 2 / 7; }
.social-col { grid-column: 3; grid-row: 4 / 7; }
```

CSS grid line numbers describe boundaries. `1 / 3` spans the first and second columns. `minmax(0, 1fr)` lets the flexible row shrink below its content's natural minimum.

Make `.portfolio` a vertical flex container and `.grid` its growing child. Keep `.footer` outside `.grid`, with `flex-shrink: 0`. On desktop, the reference bounds the whole portfolio with:

```css
@media (min-width: 701px) {
  .portfolio {
    height: max(780px, calc(100dvh - 2 * var(--gap)));
  }
}
```

`dvh` follows the dynamic viewport height. The `780px` floor protects space for the content and games. A shorter browser window can therefore scroll the outer page too; this is not an unconditional one-screen layout.

The contact column uses `grid-template-rows: subgrid` so Blog, Resume, and Contacts align with their parent grid's rows. Use the browser's Grid overlay to see the shared lines.

Checkpoint: add temporary placeholder paragraphs and resize a desktop window. The name spans two columns, About stays on the right, and the footer spans the full page.

Read: [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout), [subgrid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid), and [Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox).

## Step 5: Make panels scroll independently

A scrollable region needs a bounded size. Adding `overflow-y: auto` alone does not constrain a panel whose parents keep growing with its content.

Wrap the About content with this pattern:

```html
<section class="cell about" aria-labelledby="about-title">
  <h2 class="cell-header" id="about-title">About</h2>
  <div class="panel-scroll" role="region"
       aria-labelledby="about-title" tabindex="0">
    <div class="about-copy">
      <p class="body-text">Your About text</p>
    </div>
  </div>
  <p class="scroll-cue" aria-hidden="true">More ↓</p>
</section>
```

Apply the same structure to Experience. In Projects, put the heading, scroll region, and cue inside `.projects-main`. Put `.fun-panel` after `.projects-main` as a sibling. That keeps the game visible while the project list scrolls.

Use the following core rules alongside the desktop height from Step 4:

```css
.about, .experience, .projects, .projects-main {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.projects-main { flex: 1; overflow: hidden; }
.panel-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  scrollbar-gutter: stable both-edges;
}
.cell-header, .scroll-cue, .fun-panel { flex-shrink: 0; }
```

Grid and flex items often have an automatic minimum size based on content. `min-height: 0` permits the nested containers to shrink, leaving overflow for `.panel-scroll` to handle.

`tabindex="0"` makes each region keyboard-focusable. Give it a visible focus outline so a keyboard user knows which panel will scroll.

Create `js/panel-scroll.js` to show the cue only when content remains below:

```js
(function () {
  document.querySelectorAll('.panel-scroll').forEach(function (panel) {
    var cue = panel.nextElementSibling;
    function updateCue() {
      var bottom = panel.scrollTop + panel.clientHeight;
      cue.style.visibility = bottom >= panel.scrollHeight - 2
        ? 'hidden' : 'visible';
    }
    panel.addEventListener('scroll', updateCue);
    new ResizeObserver(updateCue).observe(panel);
    document.fonts.ready.then(updateCue);
  });
})();
```

Load it with `<script src="js/panel-scroll.js" defer></script>`. The observer handles panel size changes, and `document.fonts.ready` handles the first font-dependent measurement. The two-pixel tolerance avoids a cue that remains visible because of fractional layout values.

The cue must immediately follow its scroll region because the code uses `nextElementSibling`. Match that structure in all three panels.

Checkpoint: add enough text to overflow. Scroll each panel to its end and confirm **More ↓** disappears. Tab into it and use the arrow keys. Confirm the heading and game do not scroll away.

Read: [`overflow`](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow), [`ResizeObserver`](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver), and [`scrollHeight`](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollHeight).

## Step 6: Adapt the layout for mobile

At `700px` and below, remove the desktop grid and inner scrolling. The content should read in DOM order without requiring a visitor to scroll inside narrow panels.

Start with these overrides, then match the remaining mobile rules in [`css/styles.css`](css/styles.css):

```css
@media (max-width: 700px) {
  .grid { display: flex; flex-direction: column; flex: 0 1 auto; }
  .hero, .about, .projects, .experience, .social-col {
    grid-column: auto;
    grid-row: auto;
    width: 100%;
    overflow: visible;
  }
  .panel-scroll { overflow: visible; scrollbar-gutter: auto; }
  .scroll-cue { display: none; }
  .projects, .projects-main { display: block; overflow: visible; }
  .social-col { display: flex; flex-direction: column; }
}
```

Adjust the body and heading variables within the same media query. Restore normal content sizing where desktop minimums interfere. In the reference, the game receives extra top spacing and the social links have a `58px` minimum height.

Test `320px`, `390px`, `700px`, `701px`, and a wider desktop. The `700px`/`701px` pair catches rules that accidentally leave a gap between layout modes.

The Pi input uses at least `1rem` on coarse-pointer devices. At the usual root size, that is `16px`; it helps avoid mobile browsers zooming into a small text field.

Checkpoint: on a phone-sized viewport, scroll from the name to the quote using the page scrollbar. No panel should trap the text in a separate scroll area.

Read: [media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries) and [responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design).

## Step 7: Add color and title shuffling

Keep the color rules in JavaScript as a list of approved background, foreground, and accent combinations. Do not choose each color independently; that can produce unreadable text.

Convert the name to a button and give it an accessible name:

```html
<h1>
  <button class="name-shuffle" type="button"
          title="Shuffle colors" aria-label="Grant Achuzia">
    Grant Achuzia
  </button>
</h1>
<div class="tagline">ENGINEER · DESIGNER · HACKER</div>
```

Before implementing the full picker, make one click change one panel:

```js
var button = document.querySelector('.name-shuffle');
var hero = document.querySelector('.hero');
button.addEventListener('click', function () {
  hero.style.setProperty('--bg', 'var(--blue)');
  hero.style.setProperty('--fg', 'var(--white)');
  hero.style.setProperty('--accent', 'var(--yellow)');
});
```

Then replace that exercise with the algorithm in [`js/colors.js`](js/colors.js):

1. Define `PAIRS`, the allowed background/text/accent triples.
2. Collect the nine panel elements in `SECTIONS`. Their order matters.
3. Define `NEIGHBORS` as pairs of section indexes. These include panels that touch in desktop or mobile layouts.
4. For each section, keep only choices whose backgrounds differ from already assigned neighbors.
5. Restrict the game panel to backgrounds supported by its correct/wrong digit colors.
6. Pick a remaining choice at random. If a section has no choices, restart the assignment.
7. Apply the CSS variables to every section.

Sketch the index-to-panel mapping on paper before implementing `NEIGHBORS`. This is a small constraint problem: a choice must satisfy rules, not merely look random.

For the subtitle, select three distinct titles from the title pool. Join them with ` · `, and retry if the result equals the current subtitle or exceeds 34 characters. The length limit keeps it from wrapping on narrow screens.

Tic-tac-toe also needs separate empty, X, O, and winning-square colors. The source shuffles four board colors and pairs each with its own text color.

The homepage stores `portfolio_visited_v1` in `localStorage`:

- A first visit uses the default palette.
- A later page load shuffles again.
- Clicking the name shuffles the colors and titles, and requests another quote once that feature has loaded.

It does not save the exact homepage palette between visits. The blog's explicit saved theme is a separate feature.

Checkpoint: use a fresh browser context to see the defaults, reload to see a shuffle, and click the name repeatedly. Check text contrast as well as neighboring backgrounds.

Read: [`addEventListener()`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener), [`localStorage`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage), and [WCAG contrast requirements](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

## Step 8: Add hover effects and the name wave

Keep motion in `css/interactions.css` so you can inspect the layout without it. Load that stylesheet after `css/styles.css`.

For a hover bounce, animate a transform instead of margins or padding:

```css
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  35% { transform: translateY(-7px); }
  65% { transform: translateY(-3px); }
}
.about a,
.project-list li a,
.footer .quote a { display: inline-block; }
.about a:hover,
.project-list li a:hover,
.footer .quote a:hover { animation: bounce 0.5s ease-out; }
@media (prefers-reduced-motion: reduce) {
  .about a:hover,
  .project-list li a:hover,
  .footer .quote a:hover { animation: none; }
}
```

Inline text needs a suitable box, such as `inline-block`, for the transform to apply as intended. Transforms move the drawn element without pushing neighboring content around.

For the name wave:

1. Wrap each letter in `<span class="name-letter">` inside the button. Leave a space between the two names.
2. Set each span's `--i` custom property to its position in the list.
3. Add `.name-wave` to the button after four seconds.
4. Use `calc(var(--i) * 0.05s)` as each letter's animation delay.
5. Remove the class after `1500ms` so a later wave can restart.
6. Schedule another wave after a random four-to-five-second delay.

The timer skips the wave when the document is hidden or the visitor prefers reduced motion. See `bounceNow()` in [`js/colors.js`](js/colors.js).

About links, project links, and linked footer quotes share the bounce and disable it under reduced motion. The homepage's handling is still partial: other hover effects and transitions remain. For your rebuild, check every effect you introduce. A timer check does not cover CSS `:hover` rules.

Checkpoint: confirm letters move independently. In developer tools, emulate `prefers-reduced-motion: reduce` and verify your reduced-motion rules. Test keyboard focus separately from hover.

Read: [CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations), [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), and [`document.hidden`](https://developer.mozilla.org/en-US/docs/Web/API/Document/hidden).

## Step 9: Load and rotate quotes

Store content separately from the rendering code. [`assets/quotes.txt`](assets/quotes.txt) has one quote per line, with an optional destination after ` | `.

Create a small practice file with this format:

```text
A short quote.
A quote with a source. | https://example.com/
```

Fetch the file, split it into nonempty lines, and display the first line with `textContent`. Once that works, implement the behavior in [`js/quotes.js`](js/quotes.js):

- Show the first quote on a visitor's first visit.
- Shuffle an array of indexes, then remove one index for each selection.
- Refill the index array when it is empty. Avoid starting a refilled round with the previous round's last quote.
- Save the bag and last selection as JSON under `portfolio_quote_state_v1`.
- Expose `window.nextQuote` after the data loads so the name button can request another quote.

This index list is sometimes called a shuffle bag. Unlike independent random choices, it covers every entry in a round. The initial, specially selected quote is separate from the first bag, so do not infer that it is excluded from that bag.

When a quote includes an HTTP or HTTPS URL, create an anchor element with `document.createElement('a')`. Set its text with `textContent`, not by inserting the file's contents as HTML.

Checkpoint: reload several times and click the name. Confirm quote links work. Temporarily rename the data file and check that a failed request does not break the rest of the page.

Read: [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch), [`textContent`](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent), and [`JSON.parse()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse).

## Step 10: Build the game switcher and games

Implement each game separately, then connect them with a switcher. Keeping the panels in the DOM lets them retain their state when hidden.

### Switch between game panels

Use buttons with `data-game` values and matching panels with `data-game-panel` values:

```html
<div class="game-picks" role="group" aria-label="Pick a game">
  <button type="button" class="game-pick"
          data-game="pi" aria-pressed="true">Pi</button>
  <button type="button" class="game-pick"
          data-game="tic-tac-toe" aria-pressed="false">Tic-Tac-Toe</button>
  <button type="button" class="game-pick"
          data-game="word" aria-pressed="false">Word</button>
</div>
<div data-game-panel="pi">Pi controls go here</div>
<div data-game-panel="tic-tac-toe" hidden>Board goes here</div>
<div data-game-panel="word" hidden>Word controls go here</div>
```

On a click, update each button's `aria-pressed` and each panel's `hidden` property. Match [`js/game-picker.js`](js/game-picker.js). Do not add a CSS rule that forces hidden panels to display.

Checkpoint: keyboard users can activate all three buttons, and only the selected panel is visible.

### Validate Pi digits

The Pi game teaches string comparisons, input events, state, and resetting a form control.

Build it in this order:

1. Add the input, status, digit display, fact, and retry elements using the IDs in [`index.html`](index.html).
2. Store the expected digits after `3.` as a string. Do not use a JavaScript floating-point number for a long decimal sequence.
3. Keep an `index` for the number of correct digits and a `gameOver` boolean.
4. On `input`, remove nondigits from the value used for comparison. Handle pasted text, not only one keypress at a time.
5. Compare each unprocessed digit with the corresponding expected digit.
6. Append a span for the digit. Briefly color a correct digit; on a wrong digit, stop the game and disable the input.
7. Save the best score under `portfolio_pi_best_v1`, show a random fact, and reveal **Try Again**.
8. Reset the state and return focus to the input when the visitor retries.

The source also handles deleting digits and clearing the input before the game ends. The stored digit string is finite; it is not an arbitrary-precision Pi calculator.

Reference: [`js/pi-game.js`](js/pi-game.js). The visible `3.` prefix comes from `.pi-digits::before` in CSS.

Checkpoint: enter `14159`, delete two digits, then continue. Enter a wrong digit and retry. Paste multiple digits to verify the loop does not assume one character per event.

### Build tic-tac-toe

Represent the board as nine strings: `''`, `'X'`, or `'O'`. Keep the board array as the game state and the nine buttons as its visual representation.

Implement these functions in order:

1. `mark(index, player)`: update the array, button text, color class, and accessible label.
2. `freeCells()`: return the indexes of empty squares.
3. `winningLine(player)`: test the eight possible rows, columns, and diagonals.
4. `finishingMove(player)`: find a line containing two of that player's marks and one empty square.
5. `myMove()`: win if possible, otherwise block X, otherwise take the center, otherwise choose a free square randomly.
6. `play(index)`: reject occupied squares or clicks after game over, place X, check the result, then schedule O's move.
7. `reset()`: clear the board and restore the initial message and button labels.

The reference waits `400ms` before O moves and ignores new moves during that delay. This is a deliberately beatable opponent, not a minimax solver.

Reference: [`js/tic-tac-toe.js`](js/tic-tac-toe.js). The board uses a three-column CSS grid, square buttons through `aspect-ratio: 1`, and black gaps.

Checkpoint: verify a win, a loss, a draw, an occupied-square click, and a rapid second click while O is thinking. Confirm **Play Again** resets the game.

### Select a word for the day

The word feature teaches deterministic selection: the same date and word list produce the same entry without saving it.

The data format is `word | part of speech | definition`. Keep the Wiktionary attribution and license when reusing [`assets/words.txt`](assets/words.txt).

Reproduce the selection in [`js/word-of-the-day.js`](js/word-of-the-day.js):

```js
var now = new Date();
var day = Date.UTC(
  now.getFullYear(), now.getMonth(), now.getDate()
) / 86400000;
var selected = lines[(day * 7919) % lines.length];
var parts = selected.split(' | ');
```

The date components come from the visitor's local calendar. `Date.UTC` turns those components into a day number without daylight-saving hours changing the calculation.

Multiplication spreads adjacent days across the list. A full nonrepeating cycle requires the multiplier and list length to be coprime; do not treat every prime multiplier as a universal guarantee.

Show the word and part of speech first. **Show Meaning** reveals the definition and source link, then focuses the revealed container. Set `--letters` from the word length so the container-based font formula can shrink long words.

The code selects the word when the script loads. A tab left open past midnight does not automatically refresh it.

Checkpoint: reloading on the same date keeps the word. Revealing its meaning exposes the Wiktionary link and attribution. Use a long practice word to check text fitting.

Read: [`data-*` attributes](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Solve_HTML_problems/Use_data_attributes), [the `hidden` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden), and [`Date.UTC()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/UTC).

## Step 11: Add the keyboard Easter egg

The footer can display a quote containing the sequence Up, Up, Down, Down, Left, Right, Left, Right, B, A. The keyboard listener is active only while that quote is displayed.

Study [`js/konami.js`](js/konami.js) and build the recognition separately from its visual effect:

1. Keep an array containing the ten expected keys.
2. On `keydown`, normalize the key to lowercase and retain only the most recent ten keys.
3. Compare suffixes of that recent history with prefixes of the expected sequence. This retains partial progress after an unexpected key.
4. Wrap the corresponding words in the displayed quote with spans.
5. Light the words as the visitor types the sequence.
6. On completion, reset progress and trigger the color effect.

For an initial implementation, trigger a single `window.shuffleColors()` call. The reference's full effect instead performs ten changes at `200ms` intervals, with one shuffle for reduced motion.

Do not assume the source comment proves flashing-safety compliance. Counting color changes is not a complete flash-threshold analysis. Keep the one-shuffle version while learning; reproducing the rapid effect needs a separate accessibility assessment.

Checkpoint: an incomplete sequence lights only the matching words, a completed sequence triggers the effect, and other quotes leave the feature inactive.

Read: [`KeyboardEvent.key`](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key) and [WCAG guidance on flashes](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html).

## Step 12: Build the Jekyll blog

Jekyll runs before a page reaches the browser. It combines layouts with Markdown posts and writes ordinary HTML. The homepage has no YAML front matter, so Jekyll copies it without applying the blog layout.

The source relationships are:

```text
_config.yml                         Site settings and post defaults
blog/index.html                     Loop over posts
_posts/YYYY-MM-DD-title.md          Markdown and post metadata
_layouts/post.html                  Article content and back link
_layouts/blog.html                  Shared document, navbar, and footer
                         |
                    Jekyll build
                         |
_site/blog/index.html               Generated list
_site/blog/title/index.html         Generated article
_site/feed.xml                      Generated feed
```

### Set up a local Jekyll environment

Follow the [Jekyll installation instructions for your operating system](https://jekyllrb.com/docs/installation/). The GitHub Pages build uses Jekyll 3.x; the baseline site was also checked locally with Jekyll `3.10.0` and `jekyll-feed` `0.17.0`.

In your learning directory, create a `Gemfile` for the local environment:

```ruby
source "https://rubygems.org"
gem "jekyll", "~> 3.10.0"
gem "jekyll-feed", "~> 0.17.0"
gem "webrick", "~> 1.9"
```

This is a learning setup file, not a file present in the reference snapshot. Use a Ruby version supported by your chosen gems. If you use a newer Ruby and see missing standard-library gem errors, follow the installation guidance rather than changing the site's templates to compensate.

Install Bundler if needed, then resolve the gems:

```bash
gem install bundler
bundle install
```

Add generated output to a `.gitignore` in your learning repository:

```gitignore
_site/
.sass-cache/
.jekyll-cache/
.jekyll-metadata
.bundle/
node_modules/
```

### Configure posts and feed generation

Create `_layouts`, `_posts`, and `blog` directories. Reproduce [`_config.yml`](_config.yml), substituting your own site URL if you publish a different site:

```yaml
title: Grant Achuzia
author: Grant Achuzia
url: https://gachuzia.com
timezone: America/Toronto
plugins:
  - jekyll-feed
defaults:
  - scope:
      type: posts
    values:
      layout: post
      permalink: /blog/:title/
```

Create a practice post named `_posts/2020-01-01-first-post.md`. The past date avoids Jekyll hiding it as a future post:

```markdown
---
title: My first post
date: 2020-01-01 12:00 -0500
description: A short introduction
---

This is my first paragraph.

This is my second paragraph.
```

Front matter is the YAML block between `---` lines. Jekyll uses it as page metadata. The reference site's actual post is [`Write Like Nobody's Reading`](_posts/2026-12-10-write-like-nobodys-reading.md); use its content when you compare the finished result.

### Write the layouts and post list

Create `_layouts/blog.html` as a complete HTML document. Add the theme button and navbar from the reference layout, a `<main id="main">` containing `{{ content }}`, and an empty `.site-footer` element.

Add `{% feed_meta %}` to the head so readers can discover the feed. Load only the blog stylesheet on these pages. Loading the homepage stylesheet would bring its global flex layout and sizing into the reading view.

Load the same Google Fonts stylesheet and preconnects used by the homepage. The blog uses Space Mono for body text, navigation, and dates, with Bebas Neue for headings. Share the font request rather than importing the homepage's layout rules.

Create `_layouts/post.html` with front matter specifying `layout: blog`. Inside it, add:

- A date with a machine-readable `datetime`
- A title rendered through `{{ page.title | escape }}`
- An optional description
- A `.prose` container for `{{ content }}`
- An underlined **Back to all posts** link to `/blog/`

The two `{{ content }}` placements have different jobs. The post layout receives the rendered Markdown; the outer blog layout receives the resulting article markup.

For `blog/index.html`, use `layout: blog` in front matter and loop over `site.posts`. This shortened loop demonstrates the navigation rule:

```liquid
{% for post in site.posts %}
  <article class="post-entry">
    <h3>{{ post.title | escape }}</h3>
    <p>{{ post.description | escape }}</p>
    <a class="read-link" href="{{ post.url }}">Read post →</a>
  </article>
{% endfor %}
```

Add dates, hidden headings, and the optional-description condition from [`blog/index.html`](blog/index.html). Keep the title outside an anchor. Do not make the entire article card clickable.

Use `escape` for titles and descriptions that belong in plain text. Do not escape the rendered article's `{{ content }}`; that would display HTML tags as text.

### Run the generated site

Stop the Python server if you no longer need it, then run:

```bash
bundle exec jekyll serve --host 127.0.0.1 --port 4000
```

Open `http://127.0.0.1:4000/blog/`. The Python server cannot interpret Liquid tags or generate `/feed.xml`; it is only for the earlier static exercises.

Jekyll omits future-dated posts by default. To preview an intentionally future-dated post, use `bundle exec jekyll serve --future` locally. Do not change a real publication date merely to make a local preview appear.

Checkpoint: the list opens the practice article through **Read post**, the back link returns to the list, and `/feed.xml` contains the post. Liquid syntax must not appear in the browser.

Read: [Jekyll's step-by-step tutorial](https://jekyllrb.com/docs/step-by-step/01-setup/), [layouts](https://jekyllrb.com/docs/layouts/), [posts](https://jekyllrb.com/docs/posts/), [Liquid](https://shopify.github.io/liquid/), and [jekyll-feed](https://github.com/jekyll/jekyll-feed).

## Step 13: Style the blog and its theme toggle

Build the reading layout independently in `css/blog.css`. The header, content, and footer sit inside one continuous paper column. The Mondrian artwork fills the space on either side.

### Build the full-height reading sheet

Use these settings from the reference:

| Element | Setting |
| --- | --- |
| Paper sheet | `min(874px, calc(100vw - 48px))`, centered |
| Sheet padding | `0 clamp(24px, 6.53vw, 94px)` |
| Sheet edges | `3px` borders and a soft shadow |
| Main, navbar, footer line | `width: 100%`, `max-width: 680px` |
| Mobile sheet | `calc(100vw - 24px)` at `700px` and below |
| Mobile sheet padding | `0 22px` |

Start the sheet with these rules. Add the theme variables in the next section:

```css
* { box-sizing: border-box; }
:root { --sheet-width: min(874px, calc(100vw - 48px)); }
.site-shell {
  width: var(--sheet-width);
  max-width: 874px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 0 clamp(24px, 6.53vw, 94px);
  background: var(--paper);
  border-left: 3px solid var(--page-edge);
  border-right: 3px solid var(--page-edge);
  box-shadow: 0 0 28px var(--page-shadow);
  display: flex;
  flex-direction: column;
}
```

At a wide desktop size, `874 - 188 - 6` leaves `680px` for reading. The padding shrinks with the viewport before the mobile override takes over.

Give `main` `flex: 1`, but no fixed height or inner scrollbar. Short pages place the footer near the viewport bottom; long post lists push it below their final entry. Let `.site-header` wrap so larger navigation text can move below the brand.

The footer is only a horizontal line. There is no text below it, separate article card, or decorative bar above **Back to all posts**.

### Define Light and Dark variables

Define the accent palette, then the light theme's surfaces and text:

```css
:root {
  color-scheme: light;
  --yellow: #ffc72c;
  --red: #cc1f35;
  --blue: #1b4f9c;
  --canvas: #eeede9;
  --paper: #fff;
  --ink: #191605;
  --muted: #65645d;
  --rule: #deddd6;
  --link: #1b4f9c;
  --page-edge: #191919;
  --page-shadow: rgba(0, 0, 0, 0.1);
}
```

Override the surface and text variables when the root has `data-theme="dark"`:

```css
:root[data-theme="dark"] {
  color-scheme: dark;
  --canvas: #202020;
  --paper: #141414;
  --ink: #f2f2f2;
  --muted: #b0b0b0;
  --rule: #393939;
  --link: #ffc72c;
  --page-edge: #090909;
  --page-shadow: rgba(0, 0, 0, 0.35);
}
```

Use `--canvas` for the body background and `--paper` for the sheet. Dark mode uses neutral charcoal and gray around the red, yellow, and blue artwork. The toggle's three colored bars are an icon, not three available themes. The blog has only Light and Dark.

### Fill the outer margins with Mondrian artwork

Create two SVG files, one per side. Each uses a `100 × 100` coordinate system. For `assets/blog-mondrian-left.svg`, draw three colored blocks and the black divisions:

```svg
<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 100 100" preserveAspectRatio="none">
  <path d="M0 18H46V45H0Z" fill="#cc1f35"/>
  <path d="M46 79H100V100H46Z" fill="#ffc72c"/>
  <path d="M46 0H100V18H46Z" fill="#1b4f9c"/>
  <path d="M46 0V100M0 18H100M0 45H100M0 79H100"
        stroke="#090909" stroke-width="4"
        vector-effect="non-scaling-stroke" fill="none"/>
</svg>
```

The first path moves to `(0, 18)`, draws right to `46`, down to `45`, and back left before closing. `H` and `V` draw horizontal and vertical segments. The SVG has no background fill, so the theme's canvas shows through its uncolored areas.

For `assets/blog-mondrian-right.svg`, reproduce the paths in the [right-hand artwork](assets/blog-mondrian-right.svg). Its main vertical division is at `48`, with horizontal divisions at `11`, `31`, `68`, and `90`. It has a yellow upper-left block, blue middle-right block, and red lower-left block.

Give each side its own margin-sized layer:

```css
body { margin: 0; background: var(--canvas); isolation: isolate; }
body::before,
body::after {
  content: '';
  position: fixed;
  top: 0;
  bottom: 0;
  width: calc((100vw - var(--sheet-width)) / 2);
  background-repeat: no-repeat;
  background-size: 100% 100%;
  pointer-events: none;
  z-index: -1;
}
body::before {
  left: 0;
  background-image: url('/assets/blog-mondrian-left.svg');
}
body::after {
  right: 0;
  background-image: url('/assets/blog-mondrian-right.svg');
}
```

`preserveAspectRatio="none"` stretches each composition to its margin's dimensions. `non-scaling-stroke` keeps the divisions at `4px`. Sizing the two layers independently lets their lines reach the sheet even on ultrawide screens. `pointer-events: none` keeps this decoration from intercepting clicks.

At `700px` and below, leave a `12px` strip on each side and reduce the sheet padding:

```css
@media (max-width: 700px) {
  :root { --sheet-width: calc(100vw - 24px); }
  .site-shell { padding: 0 22px; }
}
```

Inside that media query, replace the SVG backgrounds with vertical color bands:

```css
body::before {
  background-image: linear-gradient(to bottom,
    var(--blue) 18%, var(--page-edge) 18% 18.5%,
    var(--red) 18.5% 45%, var(--page-edge) 45% 45.5%,
    var(--canvas) 45.5% 79%, var(--page-edge) 79% 79.5%,
    var(--yellow) 79.5%);
}
body::after {
  background-image: linear-gradient(to bottom,
    var(--yellow) 11%, var(--page-edge) 11% 11.5%,
    var(--canvas) 11.5% 31%, var(--page-edge) 31% 31.5%,
    var(--blue) 31.5% 68%, var(--page-edge) 68% 68.5%,
    var(--red) 68.5%);
}
```

These narrow strips preserve the color without using much reading space. Keep the gradients inside the mobile media query. Outside it, they replace the desktop artwork too.

### Size text for navigation and reading

Use Space Mono for general text and Bebas Neue for headings. Set navigation, dates, and article-end links from one fluid base:

```css
:root {
  --blog-text-size: clamp(1.0625rem, calc(0.75rem + 0.5vw), 1.5rem);
}
body { font: var(--blog-text-size) 'Space Mono', monospace; }
.eyebrow { font: 1em/1.6 'Space Mono', monospace; }
.article-end,
.read-link { font: 1em/1.5 'Space Mono', monospace; }
```

At the default `16px` root size, this base ranges from `17px` to `24px`. Navigation inherits it. Use `1em` in metadata and link font declarations so an old fixed size does not override the shared scale.

Use one rule for list and article titles:

```css
.article-header h1,
.post-entry h3 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2.2em;
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: -0.035em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.deck,
.post-entry > p:not(.eyebrow) {
  font-size: 0.8em;
  line-height: 1.6;
  color: var(--muted);
}
```

The same post title now has the same size on both pages at a given viewport width. Descriptions stay smaller and muted. Keep the title outside a link on the list page.

Article paragraphs use a separate, smaller scale:

```css
.prose {
  font-size: clamp(1rem, calc(0.875rem + 0.25vw), 1.125rem);
  max-width: 68ch;
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.prose h2 { font-size: 1.8em; }
.prose h3 { font-size: 1.5em; }
@media (max-width: 700px) {
  .prose { line-height: 1.75; }
}
```

This gives article text a `16px` to `18px` range at the default root size. `ch` measures the width of the font's zero character. With Space Mono, the width cap limits a full line to roughly 68 characters. The enclosing `680px` column can make it shorter.

At the checked desktop sizes, lines fit roughly 60 to 68 characters. Phones fit fewer because the available width shrinks while the text stays at least `16px`. Treat this as a reading target, not an exact word count or a reason to shrink phone text further. Zoom and font fallback can change the result.

### Restore the selected theme before rendering

Read [`js/blog-colors.js`](js/blog-colors.js). Despite its filename, it now manages the two reading themes rather than shuffling blog tiles.

Implement it in two phases:

1. At script load, read `blog_theme_v1`, validate it against `['light', 'dark']`, and set `document.documentElement.dataset.theme`. Default to Light if storage is missing, invalid, or unavailable.
2. On `DOMContentLoaded`, attach the button listener. Advance to the next theme, update the root attribute, save the selection, and update the accessible label.

Load this script synchronously in the document head, as the reference does. The first phase runs before body rendering so the saved dark theme does not have to wait for the full page to initialize.

Keep the visible tooltip exactly **Shuffle themes**. The `aria-label` supplies more detail, such as `Light theme. Switch to dark theme`. Native buttons already support Enter and Space; do not add duplicate key handlers.

### Animate only the intended elements

The bars bounce in sequence after four seconds, then every four to five seconds. Use `0s`, `0.1s`, and `0.2s` delays on the individual spans. Skip the timer effect in a hidden document or under reduced motion.

Other blog links bounce on hover. The brand explicitly opts out, and post titles have no link or bounce. The reduced-motion media query disables both link and icon animations.

Checkpoint: select Dark, open a post, reload, and go back. The theme should persist. Test Enter and Space on the button. Compare the same title on both pages and check a long list and article from `320px` to `3840px`. The sheet must stay continuous, with no horizontal overflow or artwork gaps beside it.

Reference: [`css/blog.css`](css/blog.css), [`_layouts/blog.html`](_layouts/blog.html), and [`js/blog-colors.js`](js/blog-colors.js).

Read: [SVG paths](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Paths), [CSS length units](https://developer.mozilla.org/en-US/docs/Web/CSS/length), [`DOMContentLoaded`](https://developer.mozilla.org/en-US/docs/Web/API/Document/DOMContentLoaded_event), [`dataset`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset), and [`color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme).

## Step 14: Add metadata and a missing-page screen

Use the reference homepage's `<head>` as a checklist rather than copying a personal domain into an unrelated site.

Set these values for your published destination:

- A page title and description
- A favicon and Apple touch icon
- Open Graph title, description, URL, image, image dimensions, and image alternative text
- A Twitter card type
- The alternate feed link

The homepage uses [`assets/Artwork.png`](assets/Artwork.png) for the icon and [`assets/preview.png`](assets/preview.png) for sharing. These are separate from the animated README banner.

Recreate [`404.html`](404.html) with a large yellow 404 panel, a blue explanation panel, and a red home link. It uses root-relative stylesheet and navigation URLs because a missing address can be nested several levels deep.

A local Python server does not automatically reproduce GitHub Pages' custom 404 behavior. Inspect `/404.html` directly during the static exercises, then test an invented missing path after deployment.

Checkpoint: inspect the page head, load the resume PDF, and open `/404.html`. The home link should work even when the missing URL was nested.

Read: [Open Graph metadata](https://ogp.me/) and [GitHub Pages custom 404 pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

## Step 15: Create the animated README banner

The GIF is a rendered asset with a fixed sequence. GitHub does not run the color-shuffling script inside the README.

The reference [`assets/portfolio-banner.gif`](assets/portfolio-banner.gif) has eight distinct frames at `1600 × 246px`. Each frame lasts `0.65 seconds`, and the sequence loops indefinitely.

### Render one banner frame

In a separate scratch directory, make `banner.html` with the name and subtitle. Load Bebas Neue with the same Google Fonts link used earlier. Add this compact rendering stylesheet:

```css
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1600px; height: 246px; overflow: hidden; }
body { background: #191605; padding: 3px; }
.hero {
  height: 100%; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 24px;
  background: #ffc72c; color: #191605;
}
h1 {
  font: 700 180px/0.92 "Bebas Neue", sans-serif;
  letter-spacing: 0.02em; white-space: nowrap;
}
p {
  font: 400 26px/1 "Bebas Neue", sans-serif;
  letter-spacing: 0.2em; white-space: nowrap;
}
```

Use `<div class="hero"><h1>GRANT ACHUZIA</h1><p>BUILDER · HACKER · ENGINEER</p></div>` in the body. Open it in a browser and check that the font has loaded before capturing it.

Create the eight variants with these values. The color names refer to the homepage palette:

| Frame | Background | Text | Subtitle |
| --- | --- | --- | --- |
| 0 | Yellow | Black | BUILDER · HACKER · ENGINEER |
| 1 | Red | White | DEVELOPER · DESIGNER · TINKERER |
| 2 | Blue | Yellow | ENGINEER · DEBUGGER · BOOKWORM |
| 3 | Black | White | WRITER · BUILDER · HACKER |
| 4 | White | Blue | DESIGNER · ENGINEER · DEVELOPER |
| 5 | Blue | White | TINKERER · BOOKWORM · BUILDER |
| 6 | Black | Yellow | HACKER · WRITER · DEBUGGER |
| 7 | White | Red | DEVELOPER · BUILDER · ENGINEER |

Capture equal-sized PNGs named `frame-0.png` through `frame-7.png`. Do not resize each frame independently, or the name will shift during playback.

### Optional: automate frame capture

For repeatable screenshots, install Playwright in that scratch directory:

```bash
npm init -y
npm install --save-dev playwright
npx playwright install chromium
```

A CommonJS script named `capture.cjs` can load the local HTML and capture a frame:

```js
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1600, height: 246 }
    });
    const url = pathToFileURL(path.resolve('banner.html')).href;
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: 'frame-0.png' });
  } finally {
    await browser.close();
  }
})();
```

Run `node capture.cjs`. For all eight frames, extend the script with an array from the table and a loop. In each iteration, use `page.evaluate()` to update `.hero`'s background, text color, and subtitle, then capture the numbered frame.

Check for failed font requests in the browser. Waiting for `document.fonts.ready` waits for loading to finish; it does not prove the requested font succeeded.

### Assemble the GIF and link it

From the directory containing the eight PNGs, run ImageMagick:

```bash
magick -delay 65 \
  frame-0.png frame-1.png frame-2.png frame-3.png \
  frame-4.png frame-5.png frame-6.png frame-7.png \
  -loop 0 -layers Optimize portfolio-banner.gif
```

GIF delays use hundredths of a second, so `65` means `0.65 seconds`. `-loop 0` repeats indefinitely; layer optimization reduces redundant image data.

Verify the frame count and timing:

```bash
magick identify -format 'frame=%s delay=%T\n' portfolio-banner.gif
```

You should see eight lines, with `delay=65` on each. Copy the GIF to `assets/portfolio-banner.gif` in your learning repository.

The README is a linked image, with useful alternative text:

```markdown
[![Grant Achuzia. Rotating portfolio colors and titles.](assets/portfolio-banner.gif)](https://gachuzia.com/)
```

Checkpoint: open the GIF in a browser and watch a full loop. The name stays in place, the subtitles change, and the README link opens the portfolio. A GIF cannot use the website's reduced-motion media query; consider a static alternative if you adapt this for other readers.

Read: [Playwright screenshots](https://playwright.dev/docs/screenshots) and [ImageMagick animation options](https://imagemagick.org/script/command-line-options.php#delay).

## Step 16: Verify and publish the site

Run the whole site through Jekyll before publishing, even if you used Python during the homepage exercises:

```bash
bundle exec jekyll build
bundle exec jekyll serve --host 127.0.0.1 --port 4000
```

The first command should generate the site without Liquid or layout errors. Use the browser Console for JavaScript errors and Network for missing assets. The baseline repository has no committed automated test suite, so the manual checks below matter.

### Check behavior at each size

Use a desktop viewport, a short desktop window, and widths of `701px`, `700px`, `390px`, and `320px`. Check the blog at `1440px`, `2400px`, and `3840px` too. A narrow preview cannot reveal artwork that stops short on an ultrawide screen.

- Read About, Projects, and Experience to their ends. Check their headings and **More ↓** cues.
- Reach every control using Tab and activate buttons with the keyboard.
- Shuffle colors repeatedly. Verify text, game marks, and links remain legible.
- Play Pi through a wrong answer and retry. Switch games without losing their state.
- Complete a tic-tac-toe game and restart it. Reveal the word and follow its source link.
- Open a post using **Read post**. Confirm clicking its list title does nothing and both pages use the same title size.
- Check that the blog header, reading content, and footer align inside one full-height sheet. Check that the side artwork reaches its edges.
- Inspect article text at phone and desktop widths. It should use the `16px` to `18px` scale at the default root size, with a `68ch` width cap.
- Switch between Light and Dark, navigate, and reload. The saved theme should remain selected. Dark mode should use neutral charcoal rather than olive.
- In your learning copy only, add enough practice posts to exceed one screen. The footer must follow the list rather than cover it.
- Check `/feed.xml`, `/404.html`, the resume PDF, and the banner image.
- Emulate reduced motion and test the rules you added for it.
- Zoom the page and check that content remains reachable without clipped text.

Remove practice posts before publishing if they are only layout fixtures. Keep the real post dates and content intact.

If Node.js is installed, syntax-check the browser scripts without executing them:

```bash
for file in js/*.js; do node --check "$file" || break; done
git diff --check
```

Syntax checks do not prove game logic, layout, or accessibility. They catch a different class of mistakes.

### Refresh cached assets

When you change a stylesheet, bump its query-string cache label in the HTML that loads it. The reference uses `css/styles.css?v=27` and `css/interactions.css?v=18` on the homepage, and `/css/blog.css?v=7` in `_layouts/blog.html`.

A label such as `v=7` changes the requested URL so browsers fetch the edited stylesheet. It does not create seven CSS files or change the site's release tag. Check the generated HTML and the deployed request in Network. A hard reload on your own browser does not refresh another visitor's cache.

### Publish through GitHub Pages

The reference repository publishes from `main` at the repository root, using GitHub Pages' branch-based Jekyll build. Its release workflow is separate.

Before publishing a learning copy, replace personal URLs, metadata, and assets as appropriate. The source snapshot has no top-level license granting general reuse; this tutorial does not add one. Keep third-party attribution and check the relevant permissions before redistributing content or artwork.

Create your own GitHub repository, then connect it from the workspace. Set `REPOSITORY_URL` to that repository's HTTPS or SSH URL:

```bash
git add .
git commit -m "Build the portfolio"
git branch -M main
REPOSITORY_URL=https://github.com/OWNER/REPOSITORY.git
git remote add origin "$REPOSITORY_URL"
git push -u origin main
```

In the repository's **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**. Wait for the Pages build and deployment to finish before checking the published address.

The source uses root-relative URLs such as `/blog/` and `/css/blog.css`. These assume the site lives at a domain root. If you publish at `OWNER.github.io/REPOSITORY/`, set an appropriate Jekyll `baseurl` and update URL construction throughout the site. Setting `baseurl` alone does not rewrite hard-coded links in the plain homepage.

For the closest match, publish at a user-site root or a custom domain. Only add `CNAME` after you control and configure that domain. Do not copy `gachuzia.com` into a different repository's domain settings.

Follow [GitHub's custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages) for the required DNS records, verification, and HTTPS settings. A `CNAME` file by itself does not configure DNS.

### Understand version tags and releases

The reference [release workflow](.github/workflows/release.yml) runs when a version tag such as `v3.7.0` is pushed. It creates `website.zip` from the source files and attaches it to a GitHub release.

It does not build the Jekyll blog or deploy the website. The archive includes layouts and Markdown sources, not a prebuilt replacement for `_site/`.

When you are ready to release your own finished commit, choose a version tag that does not already exist:

```bash
git status
git tag v1.0.0
git push origin v1.0.0
```

Use `v1.0.0` only for your learning repository if it is unused. Do not recreate or move an existing release tag. If you copy the release workflow, read its action versions and permissions before enabling it.

Checkpoint: the Pages deployment serves your homepage, blog, and feed. Separately, the tag-triggered release contains `website.zip`. Confirm both results instead of treating one as proof of the other.

Read: [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [Git tags](https://git-scm.com/book/en/v2/Git-Basics-Tagging), and [GitHub Actions events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows).

## Troubleshoot your rebuild

Use the smallest check that distinguishes a layout issue from a build or loading issue:

| Symptom | Check |
| --- | --- |
| Panel grows instead of scrolling | Inspect the bounded desktop height, `minmax(0, 1fr)`, and `min-height: 0` through the nested flex containers. |
| Heading or game scrolls out of view | Confirm it is outside `.panel-scroll`; the game belongs after `.projects-main`. |
| Quotes or words are empty | Check the request URL and response in Network. Serve over HTTP, not `file://`. |
| Blog shows Liquid tags | Use Jekyll rather than Python's file server. Check that the page has front matter. |
| Post is missing | Check its filename, front matter, date, and timezone. Use `--future` only when previewing a future post intentionally. |
| Dark theme appears only after a flash of white | Check that the theme restoration script is in the head and not deferred. |
| Blog artwork stops before the reading sheet | Size each side layer to half the viewport width minus half the sheet width. Check the two SVG URLs in Network. |
| Blog title changes size between list and article | Keep `.post-entry h3` and `.article-header h1` in the same font-size rule. Check for later overrides. |
| Switching games shows multiple panels | Check `hidden`, matching data attributes, and CSS rules that override hidden display. |
| Banner uses a wide fallback font | Check the font request and screenshot timing before encoding the GIF. |
| Changed CSS or data looks old | Hard-reload with cache disabled. The reference uses `?v=` query strings that must change when cached assets change. |
| Assets fail only on the published copy | Check root-relative links, the hosting subpath, and filename capitalization. |
| Missing URL shows an unstyled 404 | Use root-relative asset URLs for the root-hosted site, then test an actual missing path on Pages. |

## Practice without the reference

After completing the tutorial, rebuild one feature from memory in another scratch page. Explain the state and event flow before writing code.

Try these exercises:

- Add content until only one panel overflows, then explain why the other cues stay hidden.
- Draw the neighbor graph and predict which color choices a section can still use.
- Replace the tic-tac-toe random move with another documented strategy, keeping the board rendering unchanged.
- Add three temporary posts and verify the list without adding a second navigation path through their titles.
- Recreate one GIF frame from its dimensions and typography settings, then compare it with the committed asset.

Return to the source only after checking your own result. The goal is to understand which element owns the layout, which variable owns the state, and which event changes it.
