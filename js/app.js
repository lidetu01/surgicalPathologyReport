// Shared application state and report-editor functions.

const fieldIds = [
    "patientName",
    "patientId",
    "age",
    "sex",
    "specimenNumber",
    "reportDate",
    "requestingDoctor",
    "institution",
    "clinicalInformation",
    "specimenType",
    "grossDescription",
    "finalDiagnosis",
    "comments"
];

function toggleSynopticMenu() {
    const menu = document.getElementById("synopticMenu");

    menu.hidden = !menu.hidden;
}


let activeSynopticOrgan = "";

function selectSynoptic() {

    const organ = document.getElementById("synopticOrgan").value;

    if (!organ) return;

    activeSynopticOrgan = organ;

    document.getElementById("synopticMenu").hidden = true;

    const container =
        document.getElementById("synopticFormContainer");

    const content =
        document.getElementById("synopticFormContent");

    container.hidden = false;

    if (organ === "Breast") {
        content.innerHTML = breastSynopticForm();
    }

    else if (organ === "Colon/Rectum") {
        content.innerHTML = colonSynopticForm();
    }

    else if (organ === "Thyroid") {
        content.innerHTML = thyroidSynopticForm();
    }

    updatePreview();
}


// 2. GET THE VALUE OF A FIELD

function getValue(id) {
    return document.getElementById(id).value.trim();
}

// 3. BUILD THE REPORT TEXT

function generateReport() {

    const sections = [];

    sections.push("SURGICAL PATHOLOGY REPORT");
    sections.push("=".repeat(55));

    sections.push(
        "Patient name: " + (getValue("patientName") || "Not entered")
    );

    sections.push(
        "Patient ID: " + (getValue("patientId") || "Not entered")
    );

    sections.push(
        "Age / Sex: " +
        (getValue("age") || "Not entered") + " / " +
        (getValue("sex") || "Not entered")
    );

    sections.push(
        "Specimen number: " +
        (getValue("specimenNumber") || "Not entered")
    );

    sections.push(
        "Report date: " + (getValue("reportDate") || "Not entered")
    );

    sections.push(
        "Requesting clinician: " +
        (getValue("requestingDoctor") || "Not entered")
    );

    sections.push(
        "Institution: " + (getValue("institution") || "Not entered")
    );

    sections.push("\nCLINICAL INFORMATION");
    sections.push(getValue("clinicalInformation") || "Not entered");

    sections.push("\nSPECIMEN");
    sections.push(getValue("specimenType") || "Not entered");

    
sections.push("\nGROSS DESCRIPTION");
sections.push(getValue("grossDescription") || "Not entered");

sections.push("\nMICROSCOPIC DESCRIPTION");

const microscopicText = document
    .getElementById("microscopicDescription")
    .innerText
    .trim();

sections.push(microscopicText || "Not entered");


    sections.push("\nFINAL DIAGNOSIS");
    sections.push(getValue("finalDiagnosis") || "Not entered");

    if (getValue("comments")) {
        sections.push("\nCOMMENTS");
        sections.push(getValue("comments"));
    }

    return sections.join("\n");
}

// 4. UPDATE REPORT VIEW
// Refresh only when the user has opened Report View.

function updatePreview() {
    const reportPanel = document.getElementById("reportViewPanel");

    if (reportPanel && !reportPanel.hidden) {
        updateReportViewContent();
    }
}

function updateReportViewContent() {
    document.getElementById("reportPreview").textContent =
        generateReport();
}

function viewReport() {
    updateReportViewContent();

    const reportPanel = document.getElementById("reportViewPanel");
    reportPanel.hidden = false;
    reportPanel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function closeReportView() {
    document.getElementById("reportViewPanel").hidden = true;
}

function printReport() {
    updateReportViewContent();
    document.getElementById("reportViewPanel").hidden = false;
    window.print();
}



// 6. CLEAR ONE FIELD

function clearField(id) {
    document.getElementById(id).value = "";
    updatePreview();
    showStatus("Section cleared.");
}

// 7. COLLECT DATA FOR SAVING

function collectFormData() {

    const data = {};

    fieldIds.forEach(function(id) {
        data[id] = document.getElementById(id).value;
    });

    data.microscopicHTML =
        document.getElementById("microscopicDescription").innerHTML;

    return data;
}

// 8. SAVE DRAFT IN THIS BROWSER

function saveDraft() {

    const data = collectFormData();

    localStorage.setItem(
        "surgicalPathologyDraft",
        JSON.stringify(data)
    );

    showStatus("Draft saved in this browser.");
}

// 9. LOAD SAVED DRAFT

function loadDraft() {

    const saved = localStorage.getItem(
        "surgicalPathologyDraft"
    );

    if (!saved) {
        showStatus("No saved draft was found.");
        return;
    }

    const data = JSON.parse(saved);

    fieldIds.forEach(function(id) {
        document.getElementById(id).value = data[id] || "";
    });

    document.getElementById("microscopicDescription").innerHTML =
        data.microscopicHTML || "";

    document.getElementById("synopticFormContainer").hidden = true;
    document.getElementById("synopticMenu").hidden = true;
    activeSynopticOrgan = "";

    updatePreview();
    showStatus("Saved draft loaded.");
}

// 10. COPY THE COMPLETE REPORT

async function copyReport() {

    const report = generateReport();

    try {
        await navigator.clipboard.writeText(report);
        showStatus("Complete report copied.");
    } catch (error) {
        showStatus(
            "Copy was not permitted by the browser. " +
            "Try opening this page in Chrome or Edge."
        );
    }
}

// 11. CLEAR THE ENTIRE REPORT

function clearAll() {

    const confirmed = confirm(
        "Are you sure you want to clear all report fields?"
    );

    if (!confirmed) return;

    fieldIds.forEach(function(id) {
        document.getElementById(id).value = "";
    });

    document.getElementById("microscopicDescription").innerHTML = "";
    document.getElementById("synopticFormContainer").hidden = true;
    document.getElementById("synopticMenu").hidden = true;
    activeSynopticOrgan = "";

    updatePreview();
    showStatus("All report fields cleared.");
}

// 12. DISPLAY STATUS MESSAGES

function showStatus(message) {
    document.getElementById("status").textContent = message;
}

// 13. REFRESH REPORT VIEW ONLY IF IT IS OPEN

fieldIds.forEach(function(id) {

    document.getElementById(id).addEventListener(
        "input",
        updatePreview
    );

    document.getElementById(id).addEventListener(
        "change",
        updatePreview
    );

});

document.getElementById("microscopicDescription")
    .addEventListener("input", updatePreview);


// 14. INITIALIZE THE PAGE
// Report View stays closed until the user clicks View report.



// ========================================
// SYNOPTIC FORM: BREAST
// CAP Breast Invasive Resection 4.4.0.0
// ========================================





// BREAST FORM HTML
