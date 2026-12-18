// Shared application state and report-editor functions.

const fieldIds = [
    "institution",
    "reportType",
    "patientName",
    "patientId",
    "age",
    "sex",
    "specimenNumber",
    "reportDate",
    "requestingDoctor",
    "clinicalInformation",
    "specimenType",
    "grossDescription",
    "finalDiagnosis",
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
    const element = document.getElementById(id);

    if (!element) {
        console.warn("Field not found in HTML:", id);
        return "";
    }

    return (element.value || "").trim();
}




// Refresh only when the user has opened Report View.

function updatePreview() {
    const reportPanel = document.getElementById("reportViewPanel");

    if (reportPanel && !reportPanel.hidden) {
        updateReportViewContent();
    }
}






// 12. DISPLAY STATUS MESSAGES

function showStatus(message) {
    document.getElementById("status").textContent = message;
}

// 13. REFRESH REPORT VIEW ONLY IF IT IS OPEN

fieldIds.forEach(function(id) {

    const element = document.getElementById(id);

    if (!element) {
        console.warn("HTML element not found:", id);
        return;
    }

    element.addEventListener("input", updatePreview);
    element.addEventListener("change", updatePreview);

});


document.getElementById("microscopicDescription")
    .addEventListener("input", updatePreview);


    // Paste plain text into Microscopic Description
document.getElementById("microscopicDescription")
    .addEventListener("paste", function(event) {

        event.preventDefault();

        const text = event.clipboardData
            .getData("text/plain");

        const selection = window.getSelection();

        if (!selection.rangeCount) return;

        const range = selection.getRangeAt(0);

        range.deleteContents();

        const lines = text.split(/\r?\n/);
        const fragment = document.createDocumentFragment();

        lines.forEach(function(line, index) {

            if (index > 0) {
                fragment.appendChild(
                    document.createElement("br")
                );
            }

            fragment.appendChild(
                document.createTextNode(line)
            );

        });

        const lastNode = fragment.lastChild;

        range.insertNode(fragment);

        if (lastNode) {
            range.setStartAfter(lastNode);
            range.collapse(true);

            selection.removeAllRanges();
            selection.addRange(range);
        }

        updatePreview();
    });


