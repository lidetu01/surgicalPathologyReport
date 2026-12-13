// =========================================
// REPORT PRINT AND PDF MODULE
// =========================================


// 1. OPEN REPORT IN A NEW TAB

function openReportInNewTab(autoPrint = false) {

    // Generate the latest report
    updateReportViewContent();

    const reportHTML =
        document.getElementById("reportPreview").innerHTML;


    // Generate filename from patient information,institution, Report Date

    const institution =
    getPreviewValue("institution") || "Unknown_Institution";

    const institutionFirstWord =
     institution.trim().split(/\s+/)[0];
    
    const patientName =
        getPreviewValue("patientName") || "Unknown_Patient";

    const age =
        getPreviewValue("age") || "Unknown_Age";

    const sex =
        getPreviewValue("sex") || "Unknown_Sex";

    const reportDate =
       getPreviewValue("reportDate") || getTodayISODate();


    const fileLabel = [
        `[${institutionFirstWord}]`,
        patientName,
        age,
        sex,
        reportDate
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

            <link rel="stylesheet" href="css/main.css">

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


            <div id="reportPreview">
                ${reportHTML}
            </div>


            <script>

                // PRINT REPORT

                function printReportPDF() {

                    document.title = ${JSON.stringify(reportTitle)};

                    window.print();

                }


                // DOWNLOAD PDF DIRECTLY

                async function downloadReportPDF() {

                    if (typeof html2pdf === "undefined") {

                        alert(
                            "PDF library could not load. Check your internet connection."
                        );

                        return;
                    }


                    const reportElement =
                                document.querySelector(".report-pages-container");


                    if (!reportElement) {

                        alert("Report pages container not found.");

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


// 2. VIEW REPORT

function viewReport() {
    openReportInNewTab(false);
}


// 3. PRINT REPORT

function printReport() {
    openReportInNewTab(true);
}
