// Thyroid synoptic template module.
// Keep organ-specific form fields and report generation in this file.

function generateThyroidSynoptic() {

    const container =
        document.getElementById("synopticFormContent");

    const lines = [];

    lines.push(
        "Protocol: CAP Thyroid, Version 4.4.0.0" + " |" + 
        " March 2023" + " |"+ " AJCC-UICC 8"
    );

    
    lines.push("");

    // Dropdown and text fields
    container.querySelectorAll("[data-synoptic]").forEach(field => {

        const value = field.value.trim();

        if (value) {

            const label =
                field.parentElement.querySelector("label")?.textContent ||
                field.dataset.synoptic;

            lines.push("• " + label.trim() + ": " + value);
        }
    });

    // Checkbox fields
    const checkboxGroups = {};

    container.querySelectorAll("[data-synoptic-check]:checked")
        .forEach(field => {

            const name = field.dataset.synopticCheck;

            if (!checkboxGroups[name]) {
                checkboxGroups[name] = [];
            }

            checkboxGroups[name].push(field.value);
        });

    Object.keys(checkboxGroups).forEach(name => {

        lines.push(
            "• " + name + ": " +
            checkboxGroups[name].join(", ")
        );
    });

    return lines.join("\n");
}




// INSERT INTO MICROSCOPIC DESCRIPTION

function thyroidSynopticForm() {
    return `
    <h3>Thyroid CAP Synoptic Report</h3>

    <div class="protocol-version">
        CAP Protocol Version v4.4.0.0 |
        March 2023 | AJCC-UICC 8
    </div>

        <hr>

        <h4>1. Clinical Information (Optional)</h4>

        ${checkboxField("Predisposing Conditions", "thPredisposing", [
            "Radiation exposure",
            "Family history of thyroid cancer",
            "Other"
        ])}
        ${textField("Specify predisposing condition details", "thPredisposingDetails")}
        ${textField("Preoperative biopsy diagnosis and results", "thPreoperativeBiopsy")}
        ${textField("Preoperative serum marker findings", "thPreoperativeMarkers")}
        ${textField("Postoperative serum marker findings", "thPostoperativeMarkers")}
        ${textField("Clinical history", "thClinicalHistory")}

        <hr>
        <h4>2. Specimen</h4>

        ${selectField("Procedure", "thProcedure", [
            "Right partial excision",
            "Left partial excision",
            "Partial excision, other",
            "Right lobectomy",
            "Left lobectomy",
            "Right lobectomy with isthmusectomy (hemithyroidectomy)",
            "Left lobectomy with isthmusectomy (hemithyroidectomy)",
            "Right hemithyroidectomy with partial left lobectomy",
            "Left hemithyroidectomy with partial right lobectomy",
            "Total thyroidectomy",
            "Completion thyroidectomy (reoperative)",
            "Other",
            "Not specified"
        ])}
        ${textField("Specify other procedure, if applicable", "thProcedureOther")}

        <hr>
        <h4>3. Tumor</h4>

        ${selectField("Tumor focality", "thFocality", [
            "Unifocal",
            "Multifocal",
            "Cannot be determined"
        ])}
        ${textField("Explain if focality cannot be determined", "thFocalityExplain")}
        ${textField("Tumor identifier (required only for multiple tumors)", "thTumorIdentifier")}

        ${checkboxField("Tumor site (select all that apply)", "thTumorSite", [
            "Right lobe",
            "Left lobe",
            "Isthmus",
            "Pyramidal lobe",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Specify other tumor site or explanation", "thTumorSiteOther")}

        ${textField("Tumor size — greatest dimension (cm)", "thTumorSize")}
        ${textField("Additional tumor dimensions (cm)", "thTumorAdditionalDimensions")}
        ${textField("Explain if tumor size cannot be determined", "thTumorSizeExplain")}

        <h4>Histologic Tumor Type and Subtype</h4>
        ${selectField("Histologic tumor type / subtype", "thHistology", [
            "Low-risk follicular cell-derived: Thyroid follicular tumor of uncertain malignant potential",
            "Low-risk follicular cell-derived: Thyroid well-differentiated tumor of uncertain malignant potential",
            "Low-risk follicular cell-derived: Hyalinizing trabecular tumor",
            "Low-risk follicular cell-derived: NIFTP",
            "Low-risk follicular cell-derived: Other",

            "Follicular thyroid carcinoma: Minimally invasive",
            "Follicular thyroid carcinoma: Encapsulated angioinvasive",
            "Follicular thyroid carcinoma: Widely invasive",
            "Follicular thyroid carcinoma: Other",

            "Invasive encapsulated follicular variant papillary carcinoma: Minimally invasive",
            "Invasive encapsulated follicular variant papillary carcinoma: Minimally invasive oncocytic variant",
            "Invasive encapsulated follicular variant papillary carcinoma: Encapsulated angioinvasive",
            "Invasive encapsulated follicular variant papillary carcinoma: Encapsulated angioinvasive oncocytic",
            "Invasive encapsulated follicular variant papillary carcinoma: Widely invasive",
            "Invasive encapsulated follicular variant papillary carcinoma: Widely invasive oncocytic",
            "Invasive encapsulated follicular variant papillary carcinoma: Other",

            "Papillary thyroid carcinoma: Classic subtype",
            "Papillary thyroid carcinoma: Encapsulated classic subtype",
            "Papillary thyroid carcinoma: Oncocytic classic subtype",
            "Papillary thyroid carcinoma: Infiltrative follicular subtype",
            "Papillary thyroid carcinoma: Tall cell subtype",
            "Papillary thyroid carcinoma: Hobnail subtype",
            "Papillary thyroid carcinoma: Columnar cell subtype",
            "Papillary thyroid carcinoma: Clear cell subtype",
            "Papillary thyroid carcinoma: Spindle cell subtype",
            "Papillary thyroid carcinoma: Solid subtype",
            "Papillary thyroid carcinoma: Diffuse sclerosing subtype",
            "Papillary thyroid carcinoma with fibromatosis / fasciitis-like / desmoid type stroma",
            "Papillary thyroid carcinoma: Warthin-like subtype",
            "Papillary thyroid carcinoma: Other subtype",

            "Oncocytic carcinoma: Minimally invasive",
            "Oncocytic carcinoma: Encapsulated angioinvasive",
            "Oncocytic carcinoma: Widely invasive",
            "Oncocytic carcinoma: Other",

            "High-grade follicular cell-derived differentiated carcinoma: High-grade follicular thyroid carcinoma",
            "High-grade follicular cell-derived differentiated carcinoma: High-grade invasive encapsulated follicular variant papillary carcinoma",
            "High-grade follicular cell-derived differentiated carcinoma: High-grade papillary thyroid carcinoma",
            "High-grade follicular cell-derived differentiated carcinoma: High-grade oncocytic carcinoma",
            "High-grade follicular cell-derived differentiated carcinoma: NOS",

            "Poorly differentiated thyroid carcinoma: NOS",
            "Poorly differentiated thyroid carcinoma: Oncocytic",
            "Poorly differentiated thyroid carcinoma: Other",

            "Anaplastic follicular cell-derived carcinoma: NOS",
            "Anaplastic follicular cell-derived carcinoma: Focal or minor component without extrathyroidal extension",
            "Anaplastic follicular cell-derived carcinoma: Major component",
            "Anaplastic follicular cell-derived carcinoma: Other",

            "Other malignant follicular cell-derived thyroid neoplasm",

            "C-cell-derived: Medullary thyroid carcinoma",
            "C-cell-derived: Other medullary thyroid carcinoma",

            "Mixed medullary and follicular cell-derived: Mixed medullary and follicular thyroid carcinoma",
            "Mixed medullary and follicular cell-derived: Mixed medullary and follicular variant papillary carcinoma",
            "Mixed medullary and follicular cell-derived: Mixed medullary and papillary thyroid carcinoma",
            "Mixed medullary and follicular cell-derived: Other",

            "Salivary gland-type: Mucoepidermoid carcinoma",
            "Salivary gland-type: Secretory carcinoma",
            "Salivary gland-type: Other",

            "Thymic neoplasm: Thymoma family",
            "Thymic neoplasm: Thymic carcinoma family",
            "Thymic neoplasm: SETTLE",
            "Thymic neoplasm: Other",

            "Uncertain cytogenesis: Cribriform-morular thyroid carcinoma",
            "Uncertain cytogenesis: Sclerosing mucoepidermoid carcinoma with eosinophilia (SMECE)",
            "Uncertain cytogenesis: Other",

            "Embryonal thyroid neoplasm: Thyroblastoma",
            "Other histologic type not listed",
            "Malignant thyroid neoplasm, type cannot be determined"
        ])}
        ${textField("Specify other histologic type or subtype", "thHistologyOther")}
        ${textField("Histology comment", "thHistologyComment")}

        <hr>
        <h4>4. Tumor Proliferative Activity</h4>

        ${selectField("Mitotic rate", "thMitoticRate", [
            "Less than 3 mitoses per 2 mm²",
            "Greater than or equal to 3 but less than 5 mitoses per 2 mm²",
            "Greater than or equal to 5 mitoses per 2 mm²",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Specify mitoses per 2 mm²", "thMitoticCount")}
        ${textField("Specify other mitotic rate", "thMitoticOther")}

        ${selectField("Ki-67 labeling index", "thKi67", [
            "Not applicable",
            "Specify percentage",
            "Pending"
        ])}
        ${textField("Ki-67 labeling index (%)", "thKi67Percent")}
        ${selectField("Ki-67 methodology", "thKi67Method", [
            "Manual count",
            "Automated image analysis",
            "Other"
        ])}
        ${textField("Specify other Ki-67 methodology or pending details", "thKi67Other")}

        <hr>
        <h4>5. Tumor Necrosis and Invasion</h4>

        ${selectField("Tumor necrosis", "thNecrosis", [
            "Not identified",
            "Present",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Specify other tumor necrosis finding", "thNecrosisOther")}

        ${selectField("Angioinvasion (vascular invasion)", "thAngioinvasion", [
            "Not identified",
            "Present, extent specified",
            "Present, extent not specified",
            "Present, extent cannot be specified",
            "Cannot be determined"
        ])}
        ${textField("If present, specify extent and number of vessels involved", "thAngioinvasionExtent")}

        ${selectField("Lymphatic invasion", "thLymphaticInvasion", [
            "Not identified",
            "Present",
            "Cannot be determined"
        ])}

        ${selectField("Perineural invasion (optional)", "thPerineuralInvasion", [
            "Not identified",
            "Present",
            "Cannot be determined"
        ])}

        ${selectField("Extrathyroidal extension", "thETE", [
            "Not identified",
            "Present, microscopic strap muscle invasion only, without clinical/macroscopic evidence",
            "Present, clinical/macroscopic and histologically confirmed: strap muscles only (pT3b)",
            "Present, clinical/macroscopic and histologically confirmed: subcutaneous soft tissue, larynx, trachea, esophagus or recurrent laryngeal nerve (pT4a)",
            "Present, clinical/macroscopic and histologically confirmed: prevertebral fascia or encasing carotid artery/mediastinal vessels (pT4b)",
            "Margins involved, no microscopic ETE and no clinical/macroscopic evidence",
            "Margins involved, no microscopic/macroscopic ETE, but clinical/radiologic evidence present",
            "Margins involved, no microscopic/macroscopic ETE, and clinical/radiologic information unavailable",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Specify or explain extrathyroidal extension", "thETEExplain")}
        ${textField("Tumor comment", "thTumorComment")}

        <hr>
        <h4>6. Margin Status</h4>

        ${selectField("Margin status", "thMarginStatus", [
            "All margins negative for carcinoma",
            "Carcinoma present at margin",
            "Other",
            "Cannot be determined"
        ])}
        ${selectField("Distance from invasive carcinoma to closest margin", "thMarginDistanceType", [
            "Exact distance",
            "At least",
            "Less than 1 mm",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Closest margin distance (mm)", "thMarginDistance")}
        ${textField("Specify involved margin(s)", "thMarginInvolved")}
        ${textField("Specify other margin finding or explanation", "thMarginOther")}
        ${textField("Margin comment", "thMarginComment")}

        <hr>
        <h4>7. Regional Lymph Nodes</h4>

        ${selectField("Regional lymph node status", "thNodeStatus", [
            "Not applicable — no regional lymph nodes submitted or found",
            "Regional lymph nodes present — all negative for tumor",
            "Tumor present in regional lymph node(s)",
            "Other",
            "Cannot be determined"
        ])}

        ${selectField("Number of lymph nodes with tumor", "thPositiveNodesType", [
            "Exact number",
            "At least",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Number of positive lymph nodes", "thPositiveNodes")}
        ${textField("Other number of positive nodes / explanation", "thPositiveNodesOther")}

        ${checkboxField("Nodal levels involved (select all that apply)", "thNodesInvolved", [
            "Level VI — central compartment",
            "Level VII — superior mediastinal",
            "Right lateral level I",
            "Right lateral level II",
            "Right lateral level III",
            "Right lateral level IV",
            "Right lateral level V",
            "Left lateral level I",
            "Left lateral level II",
            "Left lateral level III",
            "Left lateral level IV",
            "Left lateral level V",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Specify other involved nodal level", "thNodesInvolvedOther")}

        ${selectField("Size of largest metastatic deposit", "thMetastaticDepositType", [
            "Exact size",
            "At least",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Largest metastatic deposit size (cm)", "thMetastaticDepositSize")}
        ${textField("Other metastatic deposit size / explanation", "thMetastaticDepositOther")}

        ${selectField("Extranodal extension (ENE)", "thENE", [
            "Not identified",
            "Present",
            "Cannot be determined"
        ])}

        ${selectField("Number of lymph nodes examined", "thNodesExaminedType", [
            "Exact number",
            "At least",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Number of lymph nodes examined", "thNodesExamined")}
        ${textField("Other number of nodes examined / explanation", "thNodesExaminedOther")}

        ${checkboxField("Nodal levels examined (select all that apply)", "thNodesExaminedLevels", [
            "Level VI — central compartment",
            "Level VII — superior mediastinal",
            "Right lateral level I",
            "Right lateral level II",
            "Right lateral level III",
            "Right lateral level IV",
            "Right lateral level V",
            "Left lateral level I",
            "Left lateral level II",
            "Left lateral level III",
            "Left lateral level IV",
            "Left lateral level V",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Specify other examined nodal level", "thNodesExaminedOtherLevel")}
        ${textField("Regional lymph node comment", "thNodeComment")}

        <hr>
        <h4>8. Distant Metastasis</h4>

        ${checkboxField("Distant site(s) involved, if applicable", "thDistantMetastasis", [
            "Not applicable",
            "Lung",
            "Bone",
            "Other",
            "Cannot be determined"
        ])}
        ${textField("Specify distant metastatic sites/details", "thDistantMetastasisDetails")}

        <hr>
        <h4>9. pTNM Classification (AJCC 8th Edition)</h4>

        <p><strong>Important:</strong> Select the applicable category based on the available pathological information. The system does not calculate or assign stage.</p>

        ${selectField("Modified classification", "thModifiedClassification", [
            "Not applicable",
            "y — post-neoadjuvant therapy",
            "r — recurrence"
        ])}

        <h4>pT Category — Malignant Follicular Cell-Derived Tumors</h4>
        ${selectField("Follicular cell-derived pT category", "thPTFollicular", [
            "pT not assigned",
            "pT0 — no evidence of primary tumor",
            "pT1a — tumor ≤1 cm, limited to thyroid",
            "pT1b — tumor >1 cm and ≤2 cm, limited to thyroid",
            "pT1 — subcategory cannot be determined",
            "pT2 — tumor >2 cm and ≤4 cm, limited to thyroid",
            "pT3a — tumor >4 cm, limited to thyroid",
            "pT3b — gross ETE invading only strap muscles",
            "pT3 — subcategory cannot be determined",
            "pT4a — gross ETE into subcutaneous soft tissue, larynx, trachea, esophagus or recurrent laryngeal nerve",
            "pT4b — gross ETE into prevertebral fascia or encasing carotid artery/mediastinal vessels",
            "pT4 — subcategory cannot be determined"
        ])}

        <h4>pT Category — Medullary Thyroid Carcinoma</h4>
        ${selectField("Medullary carcinoma pT category", "thPTMedullary", [
            "pT not assigned",
            "pT0 — no evidence of primary tumor",
            "pT1a — tumor ≤1 cm, limited to thyroid",
            "pT1b — tumor >1 cm and ≤2 cm, limited to thyroid",
            "pT1 — subcategory cannot be determined",
            "pT2 — tumor >2 cm and ≤4 cm, limited to thyroid",
            "pT3a — tumor >4 cm, limited to thyroid",
            "pT3b — any size with gross ETE invading only strap muscles",
            "pT3 — subcategory cannot be determined",
            "pT4a — gross ETE into nearby neck tissues",
            "pT4b — gross ETE into prevertebral fascia or encasing carotid artery/mediastinal vessels",
            "pT4 — subcategory cannot be determined"
        ])}

        ${selectField("T suffix", "thTSuffix", [
            "Not applicable",
            "(m) — multiple primary synchronous tumors in a single organ"
        ])}

        ${selectField("pN category", "thPN", [
            "pN not assigned — no nodes submitted or found",
            "pN not assigned — cannot be determined",
            "pN0a — one or more cytologically or histologically confirmed benign lymph nodes",
            "pN0 — subcategory cannot be determined",
            "pN1a — metastasis to level VI or VII lymph nodes",
            "pN1b — metastasis to lateral neck levels I–V or retropharyngeal lymph nodes",
            "pN1 — subcategory cannot be determined"
        ])}

        ${selectField("pM category (only if pathologically confirmed)", "thPM", [
            "Not applicable — cannot be determined from submitted specimens",
            "pM1 — distant metastasis"
        ])}

        <hr>
        <h4>10. Additional Findings (Optional)</h4>

        ${checkboxField("Additional findings (select all that apply)", "thAdditionalFindings", [
            "None identified",
            "Follicular adenoma",
            "Follicular adenoma with papillary architecture",
            "Oncocytic adenoma",
            "Follicular nodular disease",
            "Diffuse hyperplasia (Graves' disease)",
            "Thyroiditis",
            "Parathyroid gland(s) present",
            "C-cell hyperplasia",
            "Other"
        ])}
        ${textField("Specify thyroiditis type", "thThyroiditisType")}
        ${selectField("Number of parathyroid glands", "thParathyroidNumber", [
            "1",
            "2",
            "3",
            "4",
            "Greater than 4"
        ])}
        ${textField("Specify number if greater than 4", "thParathyroidNumberOther")}

        ${checkboxField("Parathyroid gland location(s)", "thParathyroidLocation", [
            "Left superior",
            "Left inferior",
            "Right superior",
            "Right inferior",
            "Other"
        ])}
        ${textField("Specify other parathyroid location", "thParathyroidLocationOther")}

        ${checkboxField("Parathyroid gland findings", "thParathyroidFindings", [
            "Within normal limits",
            "Hypercellular",
            "Other"
        ])}
        ${textField("Specify other parathyroid finding", "thParathyroidFindingsOther")}
        ${textField("Specify C-cell hyperplasia type and focality", "thCCellHyperplasia")}
        ${textField("Specify other additional findings", "thAdditionalOther")}

        <hr>
        <h4>11. Special Studies and Comments</h4>

        <p>For molecular and other cancer biomarker testing, use the separate CAP Thyroid Biomarker Template. List pending biomarker studies in the comments.</p>

        ${textField("Comments, including pending biomarker studies", "thComments")}

        <hr>
        <p><strong>Reporting reminder:</strong> For medullary thyroid carcinoma, use a separate synoptic report. Ki-67 labeling index is required for medullary thyroid carcinoma and the medullary component of mixed tumors.</p>

        
    `;
}
