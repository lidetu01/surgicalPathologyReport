// Shared helpers used by all organ-specific CAP synoptic templates.

function selectField(label, name, options) {

    return `
    <div class="synoptic-field">
        <label>${label}</label>
        <select data-synoptic="${name}">
            <option value="">Select response</option>
            ${options.map(option =>
                `<option value="${option}">${option}</option>`
            ).join("")}
        </select>
    </div>`;
}

function textField(label, name) {

    return `
    <div class="synoptic-field">
        <label>${label}</label>
        <input type="text" data-synoptic="${name}">
    </div>`;
}

function checkboxField(label, name, options) {

    return `
    <div class="synoptic-field">
        <label>${label}</label>

        ${options.map(option => `
            <label class="synoptic-option">
                <input type="checkbox"
                       data-synoptic-check="${name}"
                       value="${option}">
                ${option}
            </label>
        `).join("")}
    </div>`;
}


// CREATE SYNOPTIC REPORT TEXT

function insertSynopticReport() {

    let report = "";

    if (activeSynopticOrgan === "Breast") {
        report = generateBreastSynoptic();
    }

    else if (activeSynopticOrgan === "Colon/Rectum") {
        report = generateColonSynoptic();
    }

    else if (activeSynopticOrgan === "Thyroid") {
    report = generateThyroidSynoptic();
}

    else {
        alert("This organ template is not yet available.");
        return;
    }

    if (!report.trim()) {
        alert("Please enter synoptic responses first.");
        return;
    }

    const editor =
        document.getElementById("microscopicDescription");

    // Remove only the previously inserted synoptic block.
    const oldHeading = editor.querySelector(".synoptic-heading");
    const oldContent = editor.querySelector(".synoptic-template-content");

    if (oldHeading) oldHeading.remove();
    if (oldContent) oldContent.remove();

    const heading = document.createElement("div");
    heading.className = "synoptic-heading";
    heading.textContent = "Synoptic Report";

    const content = document.createElement("div");
    content.className = "synoptic-template-content";
    content.textContent = report;

    editor.appendChild(heading);
    editor.appendChild(content);

    closeSynopticForm();
    updatePreview();
}

function closeSynopticForm() {

    document.getElementById("synopticFormContainer").hidden = true;

    document.getElementById("synopticOrgan").value = "";

    activeSynopticOrgan = "";
}



// ========================================
// SYNOPTIC FORM: COLON AND RECTUM
// CAP Version 4.4.0.1
// Posting Date: September 2025
// AJCC 8
// ========================================
