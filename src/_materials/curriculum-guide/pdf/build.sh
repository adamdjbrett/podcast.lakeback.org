#!/bin/sh
# Build the curriculum guide PDF from the markdown.
#   sh src/_materials/curriculum-guide/pdf/build.sh
# Needs: pandoc, uv (it fetches WeasyPrint), and Pango from Homebrew.
# Output: src/_materials/curriculum-guide/healing-the-sacred-curriculum-guide.pdf, a tagged PDF/UA-1 file
# with bookmarks from the headings and metadata from the values below.
# The cover carries the Knowledge Commons Works DOI from src/_data/guideCitation.js (the deposited PDF has
# the same cover); exiftool, when installed, also writes it to the XMP.
set -eu
cd "$(dirname "$0")"

SRC=../healing-the-sacred-curriculum-guide.md
OUT=../healing-the-sacred-curriculum-guide.pdf
TODAY=$(date +%Y-%m-%d)
DOI=$(sed -n "s/^ *doi: '\([^']*\)'.*/\1/p" ../../../_data/guideCitation.js)
TMP=../.build-with-doi.md
trap 'rm -f "$TMP" ../curriculum-guide.build.html' EXIT

# The DOI paragraph goes last on the cover, just before the first horizontal rule.
awk -v doi="$DOI" 'doi != "" && !done && /^---$/ && NR > 1 {
  print "<p style=\"font: 700 11.5pt var(--font-ui); background: var(--sheet); border-left: 3pt solid var(--lake); padding: 0.08in 0.16in; margin-top: 0.3in;\">DOI <a href=\"https://doi.org/" doi "\">https://doi.org/" doi "</a></p>\n"
  done = 1 } { print }' "$SRC" > "$TMP"

pandoc "$TMP" -f gfm -t html5 --wrap=none \
  --template template.html --lua-filter layout.lua \
  -M lang=en-US \
  -M pagetitle="Healing the Sacred: Restoring Onondaga Lake through Story, Ceremony, and Public Scholarship. Curriculum Guide" \
  -M author-meta="Adam DJ Brett" -M author-meta="Betty Hill (Lyons)" \
  -M description="A teaching companion to the Healing the Sacred podcast from the American Indian Law Alliance: series details, and for each of the eleven episodes a description, discussion questions, and resources." \
  -M keywords="Onondaga Lake, Onondaga Nation, Haudenosaunee, Great Law of Peace, land rights, Doctrine of Christian Discovery, Two Row Wampum, curriculum guide, podcast" \
  -M created="$TODAY" -M modified="$TODAY" \
  -o ../curriculum-guide.build.html

# The HTML sits beside the markdown so "assets/..." image paths resolve.
uvx --python 3.13 weasyprint ../curriculum-guide.build.html "$OUT" --pdf-variant pdf/ua-1 --dpi 300
if [ -n "$DOI" ] && command -v exiftool >/dev/null; then
  exiftool -q -overwrite_original "-XMP-dc:Identifier=https://doi.org/$DOI" "$OUT"
fi
echo "Wrote $OUT"
