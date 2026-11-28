// 1200x630 Open Graph card: 1pt = 1px. Inputs (sys.inputs): kicker, title, line, series, org.
// Colours are the site's lake palette (variables.css) and the ochre of the cover lettering.
#let lake = rgb("#0f2a30")
#let paper = rgb("#e3f0f1")
#let quiet = rgb("#a9cdd0")
#let ochre = rgb("#d49838")
#let input(key) = sys.inputs.at(key, default: "")

#set page(width: 1200pt, height: 630pt, margin: 0pt, fill: lake)
#set text(font: "Atkinson Hyperlegible", fill: paper, lang: "en", hyphenate: true)

#grid(
  columns: (630pt, 1fr),
  image("cover.jpg", width: 630pt, height: 630pt),
  block(width: 100%, height: 630pt, inset: (x: 52pt, top: 54pt, bottom: 44pt), layout(panel => {
    set par(leading: 0.62em)
    let gap = 30pt
    let kicker = text(size: 30pt, weight: "bold", fill: ochre, input("kicker"))
    let footer = {
      set text(hyphenate: false)
      let byline = input("line")
      if byline != "" { text(size: 27pt, fill: quiet, byline); v(18pt) }
      line(length: 100%, stroke: 3pt + ochre)
      v(4pt)
      text(size: 28pt, weight: "bold", input("series"))
      linebreak()
      text(size: 23pt, fill: quiet, input("org"))
    }
    let height(body) = measure(width: panel.width, body).height
    let room = panel.height - height(kicker) - height(footer) - 2 * gap
    // the largest size at which the whole title fits (no hyphens, no word wider than the panel),
    // so a long title shrinks instead of overflowing
    let title(size, body) = text(font: "Red Hat Display", weight: 900, size: size * 1pt, hyphenate: false, body)
    let fits(size) = height(title(size, input("title"))) <= room and input("title").split(" ").all(word => measure(title(size, word)).width <= panel.width)
    let size = none
    for candidate in range(84, 27, step: -2) {
      if size == none and fits(candidate) { size = candidate }
    }
    stack(
      spacing: gap,
      kicker,
      block(width: 100%, height: room, clip: true, title(if size == none { 28 } else { size }, input("title"))),
      footer,
    )
  })),
)
