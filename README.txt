# Surgical Pathology Report Editor — Modular Version

This version separates the original single HTML file into smaller files so new organs can be added without making one huge file.

## Folder structure

```text
pathology_report_system_modular/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── app.js
    └── synoptic/
        ├── synoptic-common.js
        └── organs/
            ├── breast.js
            ├── colon-rectum.js
            └── thyroid.js
```

## What belongs where?

- **index.html** — page structure and report form fields.
- **css/styles.css** — all visual design and layout.
- **js/app.js** — shared application behavior: report generation, Report View, saving/loading drafts, printing, and organ selection.
- **js/synoptic/synoptic-common.js** — reusable field builders and insertion of the Synoptic Report inside Microscopic Description.
- **js/synoptic/organs/** — one JavaScript file per organ. Each file contains that organ's form and its report-generation function.

## How to open

1. Extract the ZIP file to a normal folder on your Windows computer.
2. Keep the folders and files together. Do not move `index.html` away from `css` or `js`.
3. Double-click `index.html` to open it in Chrome or Edge.
4. Test patient fields, Gross Description, Microscopic Description, all three synoptic templates, View Report, Save Draft, Load Draft, Copy, and Print.

## How we will add a new organ later

For example, to add Kidney:

1. Create `js/synoptic/organs/kidney.js`.
2. Put `kidneySynopticForm()` and `generateKidneySynoptic()` in that file.
3. Add a Kidney option to the organ dropdown in `index.html`.
4. Add a Kidney condition to `selectSynoptic()` in `js/app.js`.
5. Add a Kidney condition to `insertSynopticReport()` in `js/synoptic/synoptic-common.js`.
6. Add `<script defer src="js/synoptic/organs/kidney.js"></script>` in `index.html`, after the shared scripts.

We will use the same pattern for Ovary, Uterus, Prostate, Lung, Stomach, and other organs.

## Important

- This is a structural refactor of the existing working prototype. The existing organ fields and report-generation logic are carried over; this does not certify the templates as CAP-compliant.
- Script files are loaded in order using `defer`. Keep this order unless we intentionally change the architecture.
- Make a backup before editing. Test each new organ template before using it in clinical reporting.
