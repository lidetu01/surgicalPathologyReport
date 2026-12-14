
// =========================================
// DRAFT MANAGEMENT MODULE
// Save, load, and collect report data
// =========================================


// 1. COLLECT DATA FOR SAVING

function collectFormData() {

    const data = {};

    fieldIds.forEach(function(id) {
        data[id] = document.getElementById(id).value;
    });

    data.microscopicHTML =
        document.getElementById("microscopicDescription").innerHTML;

    return data;
}


// 2. SAVE DRAFT IN THIS BROWSER

function saveDraft() {

    const data = collectFormData();

    localStorage.setItem(
        "surgicalPathologyDraft",
        JSON.stringify(data)
    );

    showStatus("Draft saved in this browser.");
}


// 3. LOAD SAVED DRAFT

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


// =========================================
// 4. COPY COMPLETE REPORT
// =========================================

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


// CLEAR THE ENTIRE REPORT WHILE PRESERVING INSTITUTION AND REPORT TYPE

function clearAll() {

    const confirmed = confirm(
        "Are you sure you want to clear all report fields?"
    );

    if (!confirmed) return;

    // Clear all fields except these two
    const preserveFields = ["institution", "reportType"];

    fieldIds.forEach(function(id) {

        if (preserveFields.includes(id)) {
            return;
        }

        const field = document.getElementById(id);

        if (field) {
            field.value = "";
        }
    });

    // Explicitly preserve the two selected values
    // Save the selected institution and report type
const institution = document.getElementById("institution");
const reportType = document.getElementById("reportType");

const institutionValue = institution.value;
const reportTypeValue = reportType.value;

    // Clear microscopic description
    document.getElementById("microscopicDescription").innerHTML = "";

    document.getElementById("synopticFormContainer").hidden = true;
    document.getElementById("synopticMenu").hidden = true;

    activeSynopticOrgan = "";

    // Restore the selected institution and report type
institution.value = institutionValue;
reportType.value = reportTypeValue;

updatePreview();

showStatus("All report fields cleared.");
}