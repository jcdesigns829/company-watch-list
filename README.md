# Company Watch List

A tracker of every company Jack applied to, whether they are hiring, and the direct link to the listing. Live site: https://company-watch-list.netlify.app (older copy: https://jcdesigns829.github.io/company-watch-list/)

## Folder map

```
index.html            Page markup only
css/tokens.css        Colors (light and dark), fonts, corner radii. Start here.
css/base.css          Page frame, headings, form fields
css/components.css    Tabs, tiles, table, pills, buttons
css/responsive.css    Phone layout
js/data.js            All companies, roles and links
js/app.js             Filters, tabs, search, theme toggle
data/companies.csv    Same data as a spreadsheet, for InDesign Data Merge
design/style-guide.svg   Colors, type and components as editable artwork
design/ui-mockup.svg     Full desktop page as editable artwork
design/company-watch-list-swatches.ase   Brand swatches (light and dark)
design/tokens.json    Every color and size in one file
```

## Designing in Adobe

1. Open `design/ui-mockup.svg` and `design/style-guide.svg` in Illustrator. Layers are named (header, tabs, tiles, table, pill-hiring and so on). Text is live, so install Archivo, Public Sans and IBM Plex Mono first (all free on Google Fonts).
2. Load the swatches: Window, Swatches, menu, Open Swatch Library, Other Library, then pick the `.ase` file. It also loads in Photoshop and InDesign.
3. Redesign in Illustrator. When you like a color, font or radius, copy the new value into `css/tokens.css`. Changing a variable there restyles the whole site.
4. For posters or printed handouts, use `data/companies.csv` with InDesign's Data Merge.

The HTML does not update from Illustrator automatically. Artwork to code is a manual copy of values, or ask Claude to apply a new design for you.

## Editing the data

Add or change companies in `js/data.js`. Each row is `R(company, type, status, open role, when seen, careers URL, [listing links], your application history, note, needs you)`. Status is one of hiring, watch, evergreen, rolling, check or none. Regenerate `data/companies.csv` after big edits.

The checkbox state saves in your browser only.
