// Breast synoptic template module.
// Keep organ-specific form fields and report generation in this file.

function breastSynopticForm() {

    return `
    <h3>Invasive Carcinoma of the Breast: Resection</h3>

    <div class="protocol-version">
        CAP Protocol Version 4.4.0.0 | February 2020
        <br>
        AJCC 8th Edition
    </div>

    <!-- SPECIMEN -->

    <div class="synoptic-group">
        <h4>1. Specimen</h4>

        ${selectField("Procedure", "procedure", [
            "Excision (less than total mastectomy)",
            "Total mastectomy (including nipple-sparing and skin-sparing mastectomy)",
            "Other",
            "Not specified"
        ])}

        ${textField("Other procedure", "procedureOther")}

        ${selectField("Specimen Laterality", "laterality", [
            "Right", "Left", "Not specified"
        ])}

        <p><strong>+ Tumor Site (optional)</strong></p>

        ${checkboxField("Tumor Site", "tumorSite", [
            "Upper outer quadrant",
            "Lower outer quadrant",
            "Upper inner quadrant",
            "Lower inner quadrant",
            "Central",
            "Nipple",
            "Not specified"
        ])}

        ${textField("Clock position", "clockPosition")}
        ${textField("Distance from nipple (cm)", "nippleDistance")}
        ${textField("Other tumor site", "otherTumorSite")}
    </div>

    <!-- TUMOR -->

    <div class="synoptic-group">
        <h4>2. Tumor</h4>

        ${selectField("Tumor Size", "tumorSizeCategory", [
            "Microinvasion only (≤1 mm)",
            "Greatest dimension of largest invasive focus >1 mm",
            "No residual invasive carcinoma",
            "Size of largest invasive focus cannot be determined"
        ])}

        ${textField("Greatest dimension of largest invasive focus (mm)", "tumorSize")}
        ${textField("Additional dimensions (mm)", "tumorAdditionalDimensions")}
        ${textField("Explanation if size cannot be determined", "tumorSizeExplanation")}

        ${selectField("Histologic Type", "histologicType", [
            "No residual invasive carcinoma",
            "Invasive carcinoma of no special type (ductal)",
            "Micro-invasive carcinoma",
            "Invasive lobular carcinoma",
            "Invasive carcinoma with mixed ductal and lobular features",
            "Tubular carcinoma",
            "Invasive cribriform carcinoma",
            "Mucinous carcinoma",
            "Invasive micropapillary carcinoma",
            "Apocrine adenocarcinoma",
            "Metaplastic carcinoma",
            "Encapsulated papillary carcinoma with invasion",
            "Solid papillary carcinoma with invasion",
            "Intraductal papillary adenocarcinoma with invasion",
            "Adenoid cystic carcinoma",
            "Neuroendocrine tumor",
            "Neuroendocrine carcinoma",
            "Invasive carcinoma, type cannot be determined",
            "Other histologic type"
        ])}

        ${textField("Other histologic type / explanation", "otherHistology")}

        <p><strong>Histologic Grade (Nottingham Histologic Score)</strong></p>

        ${selectField("Glandular / Tubular Differentiation", "tubuleScore", [
            "Score 1 (>75%)",
            "Score 2 (10% to 75%)",
            "Score 3 (<10%)",
            "Only microinvasion present (not graded)",
            "No residual invasive carcinoma",
            "Score cannot be determined"
        ])}

        ${selectField("Nuclear Pleomorphism", "nuclearScore", [
            "Score 1",
            "Score 2",
            "Score 3",
            "Only microinvasion present (not graded)",
            "No residual invasive carcinoma",
            "Score cannot be determined"
        ])}

        ${selectField("Mitotic Rate", "mitoticScore", [
            "Score 1", "Score 2", "Score 3",
            "Only microinvasion present (not graded)",
            "No residual invasive carcinoma",
            "Score cannot be determined"
        ])}

        ${selectField("Overall Grade", "overallGrade", [
            "Grade 1 (scores 3, 4, or 5)",
            "Grade 2 (scores 6 or 7)",
            "Grade 3 (scores 8 or 9)",
            "Only microinvasion present (not graded)",
            "No residual invasive carcinoma",
            "Score cannot be determined"
        ])}

        ${selectField("Ductal Carcinoma In Situ (DCIS)", "dcis", [
            "Not identified", "Present", "Cannot be excluded"
        ])}

        ${selectField("Lobular Carcinoma In Situ (LCIS)", "lcis", [
            "Not identified", "Present"
        ])}
    </div>

    <!-- TUMOR EXTENSION -->

    <div class="synoptic-group">
        <h4>3. Tumor Extension</h4>

        <p><strong>Skin</strong></p>

        ${selectField("Skin involvement", "skinInvolvement", [
            "Skin is not present",
            "Skin is present and uninvolved",
            "Invasive carcinoma directly invades dermis or epidermis without skin ulceration",
            "Invasive carcinoma directly invades dermis or epidermis with skin ulceration",
            "Satellite skin foci of invasive carcinoma are present"
        ])}

        <p><strong>Nipple</strong></p>

        ${selectField("Nipple involvement", "nippleInvolvement", [
            "DCIS does not involve nipple epidermis",
            "DCIS involves nipple epidermis (Paget disease of the nipple)"
        ])}

        <p><strong>Skeletal Muscle</strong></p>

        ${selectField("Skeletal muscle", "skeletalMuscle", [
            "No skeletal muscle present",
            "Skeletal muscle present and uninvolved",
            "Skeletal muscle present and involved by carcinoma"
        ])}
    </div>

    <!-- MARGINS -->

    <div class="synoptic-group">
        <h4>4. Margins</h4>

        ${selectField("Margin Status for Invasive Carcinoma", "invasiveMargin", [
            "All margins negative for invasive carcinoma",
            "Invasive carcinoma present at margin"
        ])}

        ${textField("Closest margin to invasive carcinoma", "closestInvasiveMargin")}
        ${textField("Distance to closest margin (mm)", "invasiveMarginDistance")}

        ${selectField("Margin Status for DCIS", "dcisMargin", [
            "Not applicable",
            "All margins negative for DCIS",
            "DCIS present at margin"
        ])}

        ${textField("Closest margin to DCIS", "closestDcisMargin")}
        ${textField("Distance to closest DCIS margin (mm)", "dcisMarginDistance")}
    </div>

    <!-- LYMPH NODES -->

    <div class="synoptic-group">
        <h4>5. Regional Lymph Nodes</h4>

        ${selectField("Regional Lymph Node Status", "nodeStatus", [
            "No lymph nodes submitted or found",
            "Uninvolved by tumor cells",
            "Involved by tumor cells"
        ])}

        ${textField("Total number of lymph nodes examined", "nodesExamined")}
        ${textField("Number of sentinel nodes examined", "sentinelNodes")}
        ${textField("Number with macrometastases", "macroNodes")}
        ${textField("Number with micrometastases", "microNodes")}
        ${textField("Number with isolated tumor cells", "itcNodes")}
        ${textField("Size of largest metastatic deposit (mm)", "largestNodalDeposit")}

        ${selectField("Extranodal Extension", "extranodalExtension", [
            "Not identified", "Present", "Cannot be determined"
        ])}
    </div>

    <!-- TREATMENT EFFECT -->

    <div class="synoptic-group">
        <h4>6. Treatment Effect</h4>

        ${selectField("Treatment Effect in the Breast", "breastTreatmentEffect", [
            "No known presurgical therapy",
            "No definite response to presurgical therapy in invasive carcinoma",
            "Probable or definite response to presurgical therapy in invasive carcinoma",
            "No residual invasive carcinoma is present in the breast after presurgical therapy"
        ])}

        ${selectField("Treatment Effect in the Lymph Nodes", "nodeTreatmentEffect", [
            "Not applicable",
            "No definite response to presurgical therapy in metastatic carcinoma",
            "Probable or definite response to presurgical therapy in metastatic carcinoma",
            "No lymph node metastases; fibrous scarring or histiocytic aggregates possibly related to prior metastases",
            "No lymph node metastases and no fibrous scarring or histiocytic aggregates"
        ])}
    </div>

    <!-- STAGE -->

    <div class="synoptic-group">
        <h4>7. Pathologic Stage Classification (pTNM, AJCC 8th Edition)</h4>

        <p><strong>TNM Descriptors</strong></p>

        ${checkboxField("TNM Descriptors", "tnmDescriptors", [
            "m (multiple foci of invasive carcinoma)",
            "r (recurrent)",
            "y (posttreatment)"
        ])}

        ${textField("Primary Tumor (pT)", "pT")}
        ${textField("Regional Lymph Nodes (pN)", "pN")}
        ${textField("Distant Metastasis (pM, only if pathologically confirmed)", "pM")}
    </div>

    <!-- ADDITIONAL OPTIONAL ITEMS -->

    <div class="synoptic-group">
        <h4>8. Additional Pathologic Findings</h4>

        ${selectField("Lymphovascular Invasion (+ optional)", "lvi", [
            "Not identified", "Present", "Cannot be determined"
        ])}

        ${selectField("Dermal Lymphovascular Invasion (+ optional)", "dermalLvi", [
            "No skin present", "Not identified", "Present", "Cannot be determined"
        ])}

        ${textField("Additional pathologic findings (+ optional)", "additionalFindings")}
        ${textField("Comments (+ optional)", "breastComments")}
    </div>
    `;
}


// FIELD BUILDERS

function generateBreastSynoptic() {

    const container =
        document.getElementById("synopticFormContent");

    const lines = [];

    lines.push(
        "Protocol: CAP Breast Invasive Carcinoma Resection, Version 4.4.0.0"
    );


    container.querySelectorAll("[data-synoptic]").forEach(field => {

        const value = field.value.trim();

        if (value) {
            const label = field.previousElementSibling?.textContent ||
                field.parentElement.querySelector("label")?.textContent ||
                field.dataset.synoptic;

            lines.push("• " + label.trim() + ": " + value);
        }
    });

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
            "• " + name + ": " + checkboxGroups[name].join(", ")
        );
    });

    return lines.join("\n");
}
