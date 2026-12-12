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


// 3. BUILD THE REPORT TEXT

function generateReport() {

    const sections = [];
    sections.push("SURGICAL PATHOLOGY REPORT");
    sections.push("=".repeat(55));

    sections.push(
      getValue("institution")
    );

    sections.push(
        (getValue("reportType") )
    );

    sections.push(
        "Patient name: " + (getValue("patientName"))
    );

    sections.push(
        "Patient ID: " + (getValue("patientId"))
    );

    sections.push(
        "Age / Sex: " +
        (getValue("age") ) + " / " +
        (getValue("sex") )
    );

    sections.push(
        "Specimen number: " +
        (getValue("specimenNumber") )
    );

    sections.push(
        "Report date: " + (getValue("reportDate") )
    );

    sections.push(
        "Requesting clinician: " +
        (getValue("requestingDoctor") )
    );


    sections.push("\nCLINICAL INFORMATION");
    sections.push(getValue("clinicalInformation") );

    sections.push("\nProcedure");
    sections.push(getValue("specimenType") );

    
sections.push("\nGROSS DESCRIPTION");
sections.push(getValue("grossDescription") );

sections.push("\nMICROSCOPIC DESCRIPTION");

const microscopicText = document
    .getElementById("microscopicDescription")
    .innerText
    .trim();

sections.push(microscopicText );

    sections.push("\nFINAL DIAGNOSIS");
    sections.push(getValue("finalDiagnosis") );

    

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


function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function getPreviewValue(id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : "";
}

// AUTOMATIC REPORT DATE

function getTodayISODate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Convert YYYY-MM-DD to DD/MM/YYYY

function formatDateForDisplay(dateValue) {
    if (!dateValue) {
        dateValue = getTodayISODate();
    }

    const [year, month, day] = dateValue.split("-");

    return `${day}/${month}/${year}`;
}


function createReportSection(title, content) {

    return `
        <section class="printed-section">
            <h3>${escapeHTML(title)}</h3>

            <div class="printed-content printed-section-content">
                ${escapeHTML(content).replace(/\r?\n/g, "<br>")}
            </div>

        </section>
    `;
}



function updateReportViewContent() {

    const institution = getPreviewValue("institution");
      const reportType = getPreviewValue("reportType").trim();
      const reportTitleText = reportType
            ? `${reportType.toUpperCase()} REPORT`
            : "PATHOLOGY REPORT";

        const age = getPreviewValue("age");
        const sex = getPreviewValue("sex");

        const ageSex = [age, sex]
            .filter(value => value !== "")
            .join(" / ");

        const clinician = getPreviewValue("requestingDoctor");

        const clinicianInstitution = [
            clinician,
            institution
        ]
            .filter(value => value !== "")
            .join(" / ");

        const patientFields = [
            ["Patient Name", getPreviewValue("patientName")],
            ["Age / Sex", ageSex],
            ["Medical Registration No.", getPreviewValue("patientId")],
            ["Specimen ID / Accession No.", getPreviewValue("specimenNumber")],
            ["Requesting Clinician / Institution", clinicianInstitution],
            ["Report Date", getPreviewValue("reportDate")]
        ];


        const patientHTML = patientFields.map(([label, value]) => `
            <div class="printed-field">
                <strong>${escapeHTML(label)}</strong>
                <span>${escapeHTML(value)}</span>
            </div>
        `).join("");
        
        const diagnosis = getPreviewValue("finalDiagnosis");
        const clinical = getPreviewValue("clinicalInformation");
        const specimen = getPreviewValue("specimenType");
        const gross = getPreviewValue("grossDescription");
        

// Separate final diagnosis and comment for report formatting
const diagnosisLines = diagnosis.split(/\r?\n/);

const commentIndex = diagnosisLines.findIndex(line =>
    /^\s*Comment\s*:/i.test(line)
);

const diagnosisText = commentIndex === -1
    ? diagnosis
    : diagnosisLines.slice(0, commentIndex).join("\n").trim();

const commentText = commentIndex === -1
    ? ""
    : diagnosisLines.slice(commentIndex).join("\n").trim();

const diagnosisHTML =
    escapeHTML(diagnosisText).replace(/\r?\n/g, "<br>") +
    (commentText
        ? `<div class="diagnosis-comment">${escapeHTML(commentText).replace(/\r?\n/g, "<br>")}</div>`
        : "");


const signatureDate = formatDateForDisplay(
        getPreviewValue("reportDate") || getTodayISODate());


    // Preserve the existing microscopic editor formatting,
    // including the inserted CAP synoptic report.
    const microscopicElement =
        document.getElementById("microscopicDescription");

    const microscopicHTML = microscopicElement.innerHTML.trim();

    const reportHTML = `

        <article class="a4-report">

            <header class="printed-header">

                <img
                    src="images/hospital-logo.png"
                    alt="Hospital Logo"
                    class="hospital-logo"
                    onerror="this.style.display='none'"
                >

                <div class="printed-header-text">

                    <h1>${escapeHTML(institution)}</h1>                   

                    <h2 class="report-title">
                        ${escapeHTML(reportTitleText)}
                    </h2>


                </div>

            </header>


            <section class="printed-patient-info">

                <h3> PATIENT AND SPECIMEN INFORMATION </h3>

                <div class="printed-patient-grid">
                    ${patientHTML}
                </div>

            </section>

            
            <section class="printed-diagnosis">

                <h3>FINAL DIAGNOSIS</h3>

                <div class="diagnosis-content">
                    ${diagnosisHTML}
                </div>

            </section>

            ${createReportSection("CLINICAL INFORMATION", clinical)}

            ${createReportSection("Pathology Report Type", specimen)}

            ${createReportSection("GROSS DESCRIPTION", gross)}

            <section class="printed-section">

                <h3>MICROSCOPIC DESCRIPTION</h3>

                <div class="printed-content microscopic-print">
                    ${microscopicHTML}
                </div>

            </section>

            


            <footer class="printed-footer">

                <!-- LEFT: PATHOLOGIST NAME AND CREDENTIALS -->

                <div class="pathologist-details">
                    <p class="reponsible-pathologist">Reporting Pathologist</p>

                        <span class="pathologist-name">
                            <b> Dr. Lidetu Temeche, MD </b>
                        </span>

                        <span class="pathologist-title">
                            Anatomic Pathologist
                        </span>

                </div>


                <!-- RIGHT: SIGNATURE IMAGE AND DATE -->
                <div class="signature-details">

                    <!-- Pathologist signature -->
                    <img
                        src="images/pathologist-signature.png"
                        alt="Pathologist Signature"
                        class="signature-image"
                        onerror="this.style.display='none'"
                    >

                    <div class="signature-date">
                        Date: ${escapeHTML(signatureDate)}
                    </div>

                </div>

                <img
                    src="images/personal-seal.png"
                    class="personal-seal"
                    alt="DRlidetur seal"
                >

            </footer>


            <div class="end-report">
                END OF REPORT
            </div>

        </article>
    `;

    document.getElementById("reportPreview").innerHTML = reportHTML;
}

// =======open repert in new tab===========
function openReportInNewTab(autoPrint = false) {

    // First generate the latest report
    updateReportViewContent();

    // Get the completed report HTML
    const reportHTML =
        document.getElementById("reportPreview").innerHTML;

    // Generate filename from patient information
    const patientName =
        getPreviewValue("patientName") || "Unknown_Patient";

    const age =
        getPreviewValue("age") || "Unknown_Age";

    const sex =
        getPreviewValue("sex") || "Unknown_Sex";

    const fileLabel = [
        patientName,
        age,
        sex
    ]
        .join("_")
        .replace(/[\\/:*?"<>|]+/g, "")
        .replace(/\s+/g, "_")
        .replace(/_+/g, "_")
        .replace(/^_|_$/g, "");

    const reportTitle = fileLabel;

    // Open a new browser tab
    const reportWindow = window.open("", "_blank");

    if (!reportWindow) {
        alert(
            "The report tab was blocked. Please allow pop-ups for this application."
        );
        return;
    }

    // Print automatically only when requested
    reportWindow.onload = function () {
        if (autoPrint) {
            reportWindow.print();
        }
    };

    // Build the new report page
    reportWindow.document.open();

    reportWindow.document.write(`
        <!DOCTYPE html>
        <html lang="en">

        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">

            <title>${escapeHTML(reportTitle)}</title>

            <base href="${window.location.href.replace(/"/g, "&quot;")}">

            <link rel="stylesheet" href="css/styles.css">

            <script 
                src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js">
            <\/script>

            <style>
                body {
                    margin: 0;
                    padding: 20px;
                    background: #e8e8ec;
                }

                .report-tab-toolbar {
                    display: flex;
                    justify-content: center;
                    gap: 10px;
                    padding: 15px;
                    margin: 0 auto 20px;
                    max-width: 900px;
                    background: white;
                    border-radius: 8px;
                }

                .report-tab-toolbar button {
                    padding: 11px 18px;
                }

                @media print {
                    body {
                        padding: 0 !important;
                        background: white !important;
                    }

                    .report-tab-toolbar {
                        display: none !important;
                    }
                }
            </style>
        </head>

        <body>

            <div class="report-tab-toolbar">

                <button class="primary-btn"
                        onclick="printReportPDF()">
                    Print
                </button>

                <button class="secondary-btn"
                        onclick="downloadReportPDF()">
                    Download PDF
                </button>

                <button class="secondary-btn"
                        onclick="window.close()">
                    Close
                </button>

            </div>

            ${reportHTML}

            
            <script>
                // PRINT REPORT
                function printReportPDF() {
                    document.title = ${JSON.stringify(reportTitle)};
                    window.print();
                }

                // DOWNLOAD PDF DIRECTLY
                async function downloadReportPDF() {

                    if (typeof html2pdf === "undefined") {
                        alert("PDF library could not load. Check your internet connection.");
                        return;
                    }

                    const reportElement =
                        document.querySelector(".a4-report");

                    if (!reportElement) {
                        alert("A4 report element not found.");
                        return;
                    }

                    try {
                        await html2pdf()
                            .set({
                                filename: ${JSON.stringify(reportTitle + ".pdf")},
                                margin: 0,
                                image: {
                                    type: "jpeg",
                                    quality: 0.98
                                },
                                html2canvas: {
                                    scale: 2,
                                    useCORS: true,
                                    backgroundColor: "#ffffff"
                                },
                                jsPDF: {
                                    unit: "mm",
                                    format: "a4",
                                    orientation: "portrait"
                                },
                                pagebreak: {
                                    mode: ["css", "legacy"]
                                }
                            })
                            .from(reportElement)
                            .save();

                    } catch (error) {
                        console.error("PDF generation error:", error);
                        alert("PDF generation failed. Please try again.");
                    }
                }
            <\/script>


        </body>
        </html>
    `);

        reportWindow.document.close();
}


    // VIEW REPORT: OPEN IN A NEW TAB
    function viewReport() {
        openReportInNewTab(false);
    }


    // PRINT REPORT: OPEN NEW TAB AND PRINT
    function printReport() {
        openReportInNewTab(true);
    }




//  CLEAR ONE FIELD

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



    // AUTOMATIC REPORT DATE

function getTodayISODate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Convert YYYY-MM-DD to DD/MM/YYYY

function formatDateForDisplay(dateValue) {
    if (!dateValue) {
        dateValue = getTodayISODate();
    }

    const [year, month, day] = dateValue.split("-");

    return `${day}/${month}/${year}`;
}

// 14. INITIALIZE THE PAGE
// Report View stays closed until the user clicks View report.




