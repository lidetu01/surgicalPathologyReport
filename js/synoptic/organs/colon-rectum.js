// Colon Rectum synoptic template module.
// Keep organ-specific form fields and report generation in this file.

function generateColonSynoptic() {

    const container =
        document.getElementById("synopticFormContent");

    const lines = [];

    lines.push(
        "Protocol: CAP Colon and Rectum Resection, Version 4.4.0.1" 
        + " |" + 
        " September 2025" + " |"+ " AJCC 8"
    );

    container.querySelectorAll("[data-synoptic]").forEach(field => {

        const value = field.value.trim();

        if (value) {

            const label =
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

function colonSynopticForm() {

    return `
    <h3>Colon and Rectum: Resection</h3>

    <div class="protocol-version">
        CAP Protocol Version 4.4.0.1 |
        September 2025 | AJCC 8
    </div>

    <!-- SPECIMEN -->

    <div class="synoptic-group">
        <h4>1. Specimen</h4>

        ${selectField("Procedure", "crProcedure", [
            "Right hemicolectomy",
            "Transverse colectomy",
            "Left hemicolectomy",
            "Sigmoidectomy",
            "Low anterior resection",
            "Total abdominal colectomy",
            "Abdominoperineal resection",
            "Other",
            "Not specified"
        ])}

        ${textField("Other procedure", "crOtherProcedure")}

        ${selectField("Macroscopic Evaluation of Mesorectum (rectal cancers only)", "mesorectum", [
            "Not applicable",
            "Complete",
            "Near complete",
            "Incomplete",
            "Cannot be determined"
        ])}

        ${textField("Explanation if mesorectum cannot be determined", "mesorectumExplanation")}
    </div>

    <!-- TUMOR SITE -->

    <div class="synoptic-group">
        <h4>2. Tumor Site</h4>

        ${checkboxField("Tumor Site (select all that apply)", "crTumorSite", [
            "Cecum",
            "Ileocecal valve",
            "Ascending colon",
            "Hepatic flexure",
            "Transverse colon",
            "Splenic flexure",
            "Descending colon",
            "Sigmoid colon",
            "Rectosigmoid",
            "Rectum",
            "Colon, NOS"
        ])}

        ${textField("Specify site details / explanation", "crTumorSiteDetails")}

        ${selectField("Rectal Tumor Location", "rectalLocation", [
            "Not applicable",
            "Entirely above anterior peritoneal reflection",
            "Entirely below anterior peritoneal reflection",
            "Straddles anterior peritoneal reflection",
            "Not specified"
        ])}
    </div>

    <!-- TUMOR CHARACTERISTICS -->

    <div class="synoptic-group">
        <h4>3. Tumor Characteristics</h4>

        ${selectField("Histologic Type", "crHistology", [
            "Adenocarcinoma",
            "Mucinous adenocarcinoma",
            "Poorly cohesive carcinoma",
            "Signet-ring cell carcinoma",
            "Medullary carcinoma",
            "Serrated adenocarcinoma",
            "Micropapillary adenocarcinoma",
            "Adenoma-like adenocarcinoma",
            "Adenosquamous carcinoma",
            "Undifferentiated carcinoma, NOS",
            "Carcinoma with sarcomatoid component",
            "Large cell neuroendocrine carcinoma",
            "Small cell neuroendocrine carcinoma",
            "Mixed neuroendocrine-non-neuroendocrine neoplasm (MiNEN)",
            "Other histologic type not listed",
            "Carcinoma, type cannot be determined"
        ])}

        ${textField("Specify other histologic type / MiNEN components", "crOtherHistology")}

        ${textField("Histologic Type Comment (+ optional)", "crHistologyComment")}

        ${selectField("Histologic Grade", "crGrade", [
            "G1, well-differentiated",
            "G2, moderately differentiated",
            "G3, poorly differentiated",
            "G4, undifferentiated",
            "Other",
            "GX, cannot be assessed",
            "Not applicable"
        ])}

        ${textField("Other grade explanation", "crOtherGrade")}

        ${textField("Tumor Size – Greatest dimension (cm)", "crTumorSize")}

        ${textField("Additional tumor dimensions (cm) (+ optional)", "crTumorDimensions")}

        ${textField("Explanation if tumor size cannot be determined", "crSizeExplanation")}

        ${selectField("Multiple Primary Sites", "multiplePrimarySites", [
            "Not applicable (no additional primary sites present)",
            "Present"
        ])}

        ${textField("Specify additional primary site(s)", "additionalPrimarySites")}
    </div>

    <!-- TUMOR EXTENT -->

    <div class="synoptic-group">
        <h4>4. Tumor Extent</h4>

        ${selectField("Tumor Extent", "crTumorExtent", [
            "No invasion (high-grade dysplasia)",
            "Invades lamina propria / muscularis mucosae (intramucosal carcinoma)",
            "Invades submucosa",
            "Invades into muscularis propria",
            "Invades through muscularis propria into the pericolic or perirectal tissue",
            "Invades visceral peritoneum (including tumor continuous with serosal surface through area of inflammation)",
            "Directly invades or adheres to adjacent structure(s)",
            "Cannot be determined",
            "No evidence of primary tumor"
        ])}

        ${textField("Specify adjacent structures involved", "adjacentStructures")}

        <h4>Submucosal Invasion (required only for pT1 tumors)</h4>

        ${selectField("Submucosal Invasion", "submucosalInvasion", [
            "Not applicable (not a pT1 tumor)",
            "Not identified",
            "Present"
        ])}

        ${selectField("Depth of Submucosal Invasion", "submucosalDepth", [
            "Less than 1 mm",
            "Greater than or equal to 1 mm and less than 2 mm",
            "Greater than 2 mm",
            "Cannot be determined"
        ])}

        ${textField("Exact depth of submucosal invasion (mm)", "exactSubmucosalDepth")}

        ${selectField("Extent of Submucosal Invasion", "submucosalExtent", [
            "Tumor invades into upper one third of submucosa",
            "Tumor invades into middle one third of submucosa",
            "Tumor invades into lower one third of submucosa",
            "Cannot be determined"
        ])}

        ${textField("Explanation if depth or extent cannot be determined", "submucosalExplanation")}

        ${selectField("Macroscopic Tumor Perforation", "tumorPerforation", [
            "Not identified",
            "Present",
            "Cannot be determined"
        ])}
    </div>

    <!-- INVASION -->

    <div class="synoptic-group">
        <h4>5. Lymphatic / Vascular and Perineural Invasion</h4>

        ${checkboxField("Lymphatic and/or Vascular Invasion (select all that apply)", "crLvi", [
            "Not identified",
            "Small vessel",
            "Large vessel (venous), intramural",
            "Large vessel (venous), extramural",
            "Present, NOS",
            "Cannot be determined"
        ])}

        ${textField("Specify invasion details", "crLviDetails")}

        ${selectField("Perineural Invasion", "crPni", [
            "Not identified",
            "Present",
            "Cannot be determined"
        ])}
    </div>

    <!-- TUMOR BUDDING -->

    <div class="synoptic-group">
        <h4>6. Tumor Budding</h4>

        ${selectField("Tumor Budding Score", "tumorBudding", [
            "Not applicable",
            "Low (0-4)",
            "Intermediate (5-9)",
            "High (10 or more)",
            "Cannot be determined"
        ])}

        ${textField("Number of Tumor Buds per hotspot field (+ optional)", "numberTumorBuds")}

        <p class="small-note">
            CAP defines the hotspot field area as 0.785 mm².
        </p>
    </div>

    <!-- POLYP -->

    <div class="synoptic-group">
        <h4>7. Type of Polyp in Which Invasive Carcinoma Arose (+ Optional)</h4>

        ${selectField("Type of Polyp", "polypType", [
            "None identified",
            "Tubular adenoma",
            "Villous adenoma",
            "Tubulovillous adenoma",
            "Traditional serrated adenoma",
            "Sessile serrated adenoma / sessile serrated polyp",
            "Hamartomatous polyp",
            "Other"
        ])}

        ${textField("Other polyp type", "otherPolypType")}
    </div>

    <!-- TREATMENT EFFECT -->

    <div class="synoptic-group">
        <h4>8. Treatment Effect</h4>

        ${selectField("Treatment Effect", "crTreatmentEffect", [
            "No known presurgical therapy",
            "Present, with no viable cancer cells (complete response, score 0)",
            "Present, with single cells or rare small groups of cancer cells (near complete response, score 1)",
            "Present, with residual cancer showing evident tumor regression, but more than single cells or rare small groups of cancer cells (partial response, score 2)",
            "Present, NOS",
            "Absent, with extensive residual cancer and no evident tumor regression (poor or no response, score 3)",
            "Cannot be determined"
        ])}
    </div>

    <!-- MARGINS -->

    <div class="synoptic-group">
        <h4>9. Margins</h4>

        ${selectField("Margin Status for Invasive Carcinoma", "crInvasiveMargin", [
            "All margins negative for invasive carcinoma",
            "Invasive carcinoma present at margin",
            "Other",
            "Cannot be determined",
            "Not applicable"
        ])}

        ${checkboxField("Closest Margin(s) to Invasive Carcinoma (+ optional)", "crClosestMargin", [
            "Proximal",
            "Distal",
            "Radial (circumferential)",
            "Mesenteric",
            "Deep",
            "Mucosal",
            "Other"
        ])}

        ${textField("Specify other / mucosal margin", "crOtherMargin")}

        ${textField("Distance to closest margin (cm or mm)", "crMarginDistance")}

        ${textField("Distance to radial / circumferential margin (cm or mm; rectal tumors)", "crRadialDistance")}

        ${textField("Distance to distal margin (cm or mm; rectal tumors)", "crDistalDistance")}

        ${checkboxField("Margin(s) Involved by Invasive Carcinoma", "crInvolvedMargin", [
            "Proximal",
            "Distal",
            "Radial (circumferential)",
            "Mesenteric",
            "Deep",
            "Mucosal",
            "Other"
        ])}

        ${selectField("Margin Status for Non-Invasive Tumor", "crNonInvasiveMargin", [
            "All margins negative for high-grade dysplasia / intramucosal carcinoma and low-grade dysplasia",
            "High-grade dysplasia / intramucosal carcinoma present at margin",
            "Low-grade dysplasia present at margin",
            "Other",
            "Cannot be determined",
            "Not applicable"
        ])}

        ${textField("Specify margin involved by non-invasive tumor", "crNonInvasiveMarginDetails")}

        ${textField("Margin Comment (+ optional)", "crMarginComment")}
    </div>

    <!-- REGIONAL LYMPH NODES -->

    <div class="synoptic-group">
        <h4>10. Regional Lymph Nodes</h4>

        ${selectField("Regional Lymph Node Status", "crNodeStatus", [
            "Not applicable",
            "Regional lymph nodes present",
            "No regional lymph nodes submitted or found",
            "Cannot be determined"
        ])}

        ${textField("Number of lymph nodes examined", "crNodesExamined")}

        ${textField("Number of lymph nodes involved", "crNodesPositive")}

        ${textField("Number of lymph nodes with isolated tumor cells (+ optional)", "crNodesITC")}

        ${selectField("Tumor Deposits", "crTumorDeposits", [
            "Not identified",
            "Present",
            "Cannot be determined"
        ])}

        ${textField("Number of tumor deposits", "crDepositNumber")}
    </div>

    <!-- PATHOLOGIC STAGE -->

    <div class="synoptic-group">
        <h4>11. Pathologic Stage Classification (pTNM, AJCC 8)</h4>

        ${selectField("Modified Classification (select all that apply)", "crModifiedClassification", [
            "Not applicable",
            "y (post-neoadjuvant therapy)",
            "r (recurrence)"
        ])}

        ${selectField("pT Category", "crPT", [
            "pT not assigned (cannot be determined based on available pathological information)",
            "pT0: No evidence of primary tumor",
            "pTis: Carcinoma in situ, intramucosal carcinoma",
            "pT1: Tumor invades the submucosa",
            "pT2: Tumor invades the muscularis propria",
            "pT3: Tumor invades through the muscularis propria into pericolorectal tissues",
            "pT4a: Tumor invades through the visceral peritoneum",
            "pT4b: Tumor directly invades or adheres to adjacent organs or structures",
            "pT4 (subcategory cannot be determined)"
        ])}

        ${selectField("T Suffix (required only if applicable)", "crTSuffix", [
            "Not applicable",
            "(m) Multiple primary synchronous tumors in a single organ"
        ])}

        ${selectField("pN Category", "crPN", [
            "pN not assigned (no nodes submitted or found)",
            "pN not assigned (cannot be determined based on available pathological information)",
            "pN0: No regional lymph node metastasis",
            "pN1a: One regional lymph node is positive",
            "pN1b: Two or three regional lymph nodes are positive",
            "pN1c: No regional lymph nodes are positive, but tumor deposits are present",
            "pN1 (subcategory cannot be determined)",
            "pN2a: Four to six regional lymph nodes are positive",
            "pN2b: Seven or more regional lymph nodes are positive",
            "pN2 (subcategory cannot be assessed)"
        ])}

        ${selectField("pM Category (only if pathologically confirmed)", "crPM", [
            "Not applicable – pM cannot be determined from submitted specimen(s)",
            "pM1a: Metastasis to one site or organ without peritoneal metastasis",
            "pM1b: Metastasis to two or more sites or organs without peritoneal metastasis",
            "pM1c: Peritoneal surface metastasis alone or with other metastases",
            "pM1 (subcategory cannot be determined)"
        ])}
    </div>

    <!-- ADDITIONAL FINDINGS -->

    <div class="synoptic-group">
        <h4>12. Additional Findings (+ Optional)</h4>

        ${checkboxField("Additional Findings", "crAdditionalFindings", [
            "None identified",
            "Adenoma(s)",
            "Ulcerative colitis",
            "Crohn disease",
            "Diverticulosis",
            "Dysplasia arising in inflammatory bowel disease",
            "Other"
        ])}

        ${textField("Specify other additional findings", "crOtherAdditionalFindings")}
    </div>

    <!-- COMMENTS -->

    <div class="synoptic-group">
        <h4>13. Comments</h4>

        ${textField("Comment(s)", "crComments")}
    </div>
    `;
}
