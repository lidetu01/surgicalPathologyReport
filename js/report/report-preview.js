
// =========================================
// REPORT PREVIEW
// Builds the formatted A4 pathology report
// =========================================


// 1. ESCAPE HTML

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// 2. GET PREVIEW FIELD VALUE

function getPreviewValue(id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : "";
}


// 3. AUTOMATIC REPORT DATE

function getTodayISODate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}




// Convert Gregorian date to Ethiopian DD/MM/YYYY

function formatDateForDisplay(dateValue) {

    if (!dateValue) {
        dateValue = getTodayISODate();
    }

    const [year, month, day] = dateValue.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    const parts = new Intl.DateTimeFormat(
        "en-US-u-ca-ethiopic-nu-latn",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    ).formatToParts(date);

    const dayET = parts.find(p => p.type === "day").value;
    const monthET = parts.find(p => p.type === "month").value;
    const yearET = parts.find(p => p.type === "year").value;

    return `${dayET}/${monthET}/${yearET}`;
}



// =========================================
// 4. REPORT PAGE CREATION
// =========================================

function createReportPage() {

    const page = document.createElement("article");
    page.className = "report-page";

    const content = document.createElement("div");
    content.className = "report-page-content";

    const footer = document.createElement("div");
    footer.className = "report-page-footer";

    page.appendChild(content);
    page.appendChild(footer);

    return {
        page: page,
        content: content,
        footer: footer
    };
}


// =========================================
// 5. CREATE REPORT PAGE FOOTER
// =========================================

function createReportFooter(isFirstPage, signatureDate) {

    const footer = document.createElement("div");

    footer.className = isFirstPage
        ? "printed-footer"
        : "printed-footer continuation-footer";

    footer.innerHTML = `

        <div class="pathologist-details">

            <p class="reponsible-pathologist">
                Reported By
            </p>

            <span class="pathologist-name">
                Dr. Lidetu Temeche, MD
            </span>

            <span class="pathologist-title">
                Anatomic Pathologist
            </span>

        </div>


        <div class="seal-container">

            <img
                src="images/personal-seal.png"
                class="personal-seal"
                alt=""
                onerror="this.style.display='none'"
            >

        </div>


        <div class="signature-details">

            ${isFirstPage ? `
                <img
                    src="../../images/pathologist-signature.jpg"
                    alt="Pathologist Signature"
                    class="signature-image"
                    onerror="this.style.display='none'"
                >
            ` : ""}

            <div class="signature-date">
                Date: ${escapeHTML(signatureDate)}
            </div>

        </div>

    `;

    return footer;
}


// =========================================
// 6. CREATE PAGE BOTTOM INFORMATION
// =========================================

function createPageBottom(pageNumber, totalPages, isLastPage) {

    const bottom = document.createElement("div");

    bottom.className = "report-page-bottom";

    bottom.innerHTML = `

        ${!isLastPage ? `
            <div class="continued-notice">
                Continued on next page ...
            </div>
        ` : `
            <div class="report-end-marker">
                END OF REPORT
            </div>
        `}

        <div class="report-page-number">
            Page ${pageNumber} of ${totalPages}
        </div>

    `;

    return bottom;
}



// =========================================
// 7. CREATE AND APPEND A REPORT PAGE
// =========================================


function appendReportPage(
    reportContainer,
    isFirstPage,
    signatureDate
) {

    // Create the page structure
    const pageParts = createReportPage();


    // Create the pathologist footer
    const footer = createReportFooter(
        isFirstPage,
        signatureDate
    );

    pageParts.footer.appendChild(footer);


    // Reserve space for page number and continuation notice
    const pageBottom = document.createElement("div");

    pageBottom.className = "report-page-bottom";

    // Keep this area available during content measurement
    pageBottom.innerHTML = `
        <div class="continued-notice">
            Continued on next page ...
        </div>

        <div class="report-page-number">
            Page 00 of 00
        </div>
    `;

    pageParts.footer.appendChild(pageBottom);


    // Add the page to the report container
    reportContainer.appendChild(pageParts.page);


    return pageParts;
}



// =========================================
// 8. CHECK AVAILABLE PAGE SPACE
// =========================================



function hasAvailablePageSpace(pageContent, element) {

    // Find the complete report page
    const originalPage = pageContent.closest(".report-page");

    if (!originalPage) {
        console.error("Report page not found.");
        return false;
    }

    // Create a temporary copy of the page
    const testPage = originalPage.cloneNode(true);

    // Find the content area in the temporary page
    const testContent =
        testPage.querySelector(".report-page-content");

    if (!testContent) {
        console.error("Report page content area not found.");
        return false;
    }

    // Add the proposed content to the temporary page
    testContent.appendChild(element.cloneNode(true));

    // Create an invisible measurement container
    const measurementArea = document.createElement("div");

    measurementArea.style.position = "absolute";
    measurementArea.style.left = "-10000px";
    measurementArea.style.top = "0";
    measurementArea.style.visibility = "hidden";

    // visible  diagnosis code
    measurementArea.style.width = "210mm";

    measurementArea.appendChild(testPage);

    // Temporarily attach it to the document
    document.body.appendChild(measurementArea);

    // diagnostic code code to minimize epty page on first page
    console.log("PAGE HEIGHT:", testPage.clientHeight);
    console.log("CONTENT HEIGHT:", testContent.clientHeight);
    console.log("CONTENT USED:", testContent.scrollHeight);
    console.log(
            "FOOTER HEIGHT:",
            testPage.querySelector(".report-page-footer").offsetHeight
        );

        console.log(
            "PAGE CONTENT BOTTOM:",
            testContent.getBoundingClientRect().bottom
        );

        console.log(
            "FOOTER TOP:",
            testPage.querySelector(".report-page-footer")
                .getBoundingClientRect().top
        );

    // Check whether the content fits (not diagnostic code)
    const fits =
        testContent.scrollHeight <= testContent.clientHeight;

    // Remove the temporary measurement container
    document.body.removeChild(measurementArea);

    return fits;
}




// =========================================
// 12. SPLIT LONG CONTENT INTO SMALLER BLOCKS
// =========================================





function splitContentIntoBlocks(element) {

    const blocks = [];

    // Check whether this is a Microscopic Description section
    const microscopicContent =
        element.querySelector(".microscopic-print");

    if (microscopicContent) {

        const sectionHeading =
            element.querySelector(".printed-section > h3");

        const nodes = Array.from(
            microscopicContent.childNodes
        ).filter(node => {

            return !(
                node.nodeType === Node.TEXT_NODE &&
                !node.textContent.trim()
            );

        });

        let pendingHeading = null;
        let firstBlock = true;

        nodes.forEach(function(node) {

            // Detect the Synoptic Report heading
            if (
                node.nodeType === Node.ELEMENT_NODE &&
                node.classList.contains("synoptic-heading")
            ) {

                pendingHeading = node.cloneNode(true);

                return;
            }

            // Split CAP synoptic content line by line
            if (
                node.nodeType === Node.ELEMENT_NODE &&
                node.classList.contains("synoptic-template-content")
            ) {

                const lines = node.textContent
                    .split(/\r?\n/)
                    .filter(line => line.trim() !== "");

                lines.forEach(function(line, index) {

                    const block =
                        createReportContentElement("");

                    // Keep Microscopic Description heading
                    // at the beginning of the first block
                    if (firstBlock && sectionHeading) {

                        block.appendChild(
                            sectionHeading.cloneNode(true)
                        );

                    }

                    // Keep Synoptic Report heading
                    // with the first CAP field
                    if (index === 0 && pendingHeading) {

                        block.appendChild(pendingHeading);

                        pendingHeading = null;
                    }

                    const lineElement =
                        document.createElement("div");

                    lineElement.className = "synoptic-template-content";

                    lineElement.textContent = line;

                    block.appendChild(lineElement);

                    blocks.push(block);

                    firstBlock = false;

                });

                return;
            }
            


// ==========================================
// HEMATOPATHOLOGY TEMPLATE HANDLING
// ==========================================

if (
    node.nodeType === Node.ELEMENT_NODE &&
    node.classList.contains("hema-template-block")
) {

    const hemaRows = Array.from(node.children);

    hemaRows.forEach(function(row, index) {

        const block =
            createReportContentElement("");

        // Keep Microscopic Description heading
        // with the first hematopathology row.
        if (firstBlock && index === 0 && sectionHeading) {

            block.appendChild(
                sectionHeading.cloneNode(true)
            );

        }

        // Preserve non-row headings.
        if (
            row.classList.contains("hema-heading") ||
            row.classList.contains("hema-marrow-heading")
        ) {

            block.appendChild(row.cloneNode(true));

        } else {

            const label = row.querySelector("strong");

            // Create a normal-weight description container.
            const description =
                document.createElement("span");

            description.className = "hema-report-text";

            // Collect editable content and text outside it.
            row.childNodes.forEach(function(child) {

                if (
                    child.nodeType === Node.TEXT_NODE
                ) {

                    description.appendChild(
                        document.createTextNode(child.textContent)
                    );

                } else if (
                    child.nodeType === Node.ELEMENT_NODE &&
                    child.classList.contains("hema-inline-entry")
                ) {

                    description.appendChild(
                        document.createTextNode(
                            child.innerText || child.textContent
                        )
                    );

                } else if (
                    child.nodeType === Node.ELEMENT_NODE &&
                    !child.matches("strong")
                ) {

                    description.appendChild(
                        child.cloneNode(true)
                    );

                }

            });

            // Reconstruct the report row.
            const reportRow =
                document.createElement("div");

            reportRow.className = "hema-inline-row";

            if (label) {

                reportRow.appendChild(
                    label.cloneNode(true)
                );

                reportRow.appendChild(
                    document.createTextNode(" ")
                );

            }

            reportRow.appendChild(description);

            block.appendChild(reportRow);

        }

        blocks.push(block);

        firstBlock = false;

    });

    return;
}


            // Preserve other microscopic content
            const block =
                createReportContentElement("");

            if (firstBlock && sectionHeading) {

                block.appendChild(
                    sectionHeading.cloneNode(true)
                );

            }

            if (pendingHeading) {

                block.appendChild(pendingHeading);

                pendingHeading = null;
            }

            if (node.nodeType === Node.TEXT_NODE) {

                block.appendChild(
                    document.createTextNode(node.textContent)
                );

            } else {

                block.appendChild(node.cloneNode(true));

            }

            blocks.push(block);

            firstBlock = false;

        });

        // Preserve a pending heading if no content follows
        if (pendingHeading) {

            const block =
                createReportContentElement("");

            if (firstBlock && sectionHeading) {

                block.appendChild(
                    sectionHeading.cloneNode(true)
                );

            }

            block.appendChild(pendingHeading);

            blocks.push(block);
        }

        return blocks;
    }

    // For other report sections, keep the whole section
    return [element.cloneNode(true)];
}







// =========================================
// 9. ADD CONTENT TO REPORT PAGES
// =========================================


function addContentToReportPages(
    element,
    currentPage,
    reportContainer,
    signatureDate
) {

    // Check whether the complete section fits
    if (hasAvailablePageSpace(currentPage.content, element)) {

        currentPage.content.appendChild(element);

        return currentPage;
    }


    // Split the section into smaller blocks
    const blocks = splitContentIntoBlocks(element);


    // Place each block individually
    blocks.forEach(function(block) {

        // Check whether this block fits on the current page
        if (!hasAvailablePageSpace(currentPage.content, block)) {

            // Create a continuation page
            currentPage = appendReportPage(
                reportContainer,
                false,
                signatureDate
            );

        }

        // Add the block to the current page
        currentPage.content.appendChild(block);

    });


    return currentPage;
}




// =========================================
// 10. CREATE REPORT CONTENT ELEMENTS
// =========================================


function createReportContentElement(html) {

    const element = document.createElement("div");

    element.className = "report-content-block";

    element.innerHTML = html.trim();

    return element;
}



 // =========================================
 // 11. CREATE FIRST-PAGE HEADER
 // =========================================

function createFirstPageHeader(
    institution,
    reportTitleText,
    patientHTML
) {

    const header = document.createElement("div");

    header.className = "first-page-header";

     // Dynamic logo selection
    
        let hospitalLogo = "";
        if (institution === "ሮሃ የቆዳና አባላዘር እና አእምሮ ስፔሻሊቲ ክሊኒክ") {
            hospitalLogo = "images/roha-hospital.png";
        }
        else if (institution === "ደብረ ብርሃን ዩኒቨርሲቲ | ሐኪም ግዛው ሆስፒታል") {
            hospitalLogo = "images/DBU-hospital.png";
        }

    header.innerHTML = `



        <header class="printed-header">

           

            <img
                src="${hospitalLogo}"
                alt="Hospital Logo"
                class="hospital-logo"
                onerror="this.style.display='none'"
            >

            <div class="printed-header-text">

                <h1>${escapeHTML(institution)}</h1>

                <h2 class="department-title">
                    ${institution === "ደብረ ብርሃን ዩኒቨርሲቲ | ሐኪም ግዛው ሆስፒታል"
                        ? "ፓቶሎጂ ዲፓርትመንት"
                        : "ፓቶሎጂ ምርመራ"}
                </h2>

                <h3 class="report-title">
                    ${escapeHTML(reportTitleText)}
                </h3>

            </div>

        </header>

        <hr class="printed-divider" >

        <section class="printed-patient-info">

            <h3>Patient and Specimen Information</h3>

            <div class="printed-patient-grid">
                ${patientHTML}
            </div>

        </section>

    `;

    return header;
}


// =========================================
// 12. CREATE REPORT-BODY ELEMENTS
// =========================================

function createReportBodyElements(
    diagnosisHTML,
    clinical,
    specimen,
    gross,
    microscopicHTML
) {

    const elements = [];

    // 1. FINAL DIAGNOSIS
    const diagnosisSection = createReportContentElement(`

        <section class="printed-diagnosis">

            <h3>Final Diagnosis</h3>

            <div class="diagnosis-content">
                ${diagnosisHTML || "Not entered"}
            </div>

        </section>

    `);

    elements.push(diagnosisSection);


    // 2. CLINICAL INFORMATION
    elements.push(
        createReportContentElement(
            createReportSection(
                "Clinical Information",
                clinical
            )
        )
    );


    // 3. PROCEDURE
    elements.push(
        createReportContentElement(
            createReportSection(
                "Procedure",
                specimen
            )
        )
    );


    // 4. GROSS DESCRIPTION
    elements.push(
        createReportContentElement(
            createReportSection(
                "Gross Description",
                gross
            )
        )
    );


    // 5. MICROSCOPIC DESCRIPTION
    const microscopicSection = createReportContentElement(`

        <section class="printed-section">

            <h3 class="microscopic-report-heading">
                Microscopic Description
            </h3>

            <div class="printed-content microscopic-print">
                ${microscopicHTML || "Not entered"}
            </div>

        </section>

    `);

    elements.push(microscopicSection);


    return elements;
}

// 5. CREATE GENERAL REPORT SECTIONS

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


// 6. BUILD THE COMPLETE REPORT PREVIEW


function updateReportViewContent() {

    // =========================================
    // 1. REPORT HEADER INFORMATION
    // =========================================

    const institution = getPreviewValue("institution");

    const reportType = getPreviewValue("reportType").trim();

    const reportTitleText = reportType
    ? `${reportType.toLowerCase().replace(/\b\w/g, char => char.toUpperCase())} Report`
    : "Pathology Report";


    // =========================================
    // 2. PATIENT INFORMATION
    // =========================================

    const age = getPreviewValue("age");
    const sex = getPreviewValue("sex");

    const ageSex = [age, sex]
        .filter(value => value !== "")
        .join(" / ");

    const clinicianInstitution =
    getPreviewValue("requestingDoctor");


    const patientFields = [
        ["Patient Name", getPreviewValue("patientName")],
        ["Age / Sex", ageSex],
        ["Medical Registration No.", getPreviewValue("patientId")],
        ["Specimen ID / Accession No.", getPreviewValue("specimenNumber")],
        ["Requesting Clinician / Institution", clinicianInstitution],
        ["Report Date", getPreviewValue("reportDateDisplay")]
    ];


    const patientHTML = patientFields.map(([label, value]) => `
        <div class="printed-field">
            <strong>${escapeHTML(label)}</strong>
            <span>${escapeHTML(value)}</span>
        </div>
    `).join("");


    // =========================================
    // 3. REPORT SECTION VALUES
    // =========================================

    const diagnosis = getPreviewValue("finalDiagnosis");
    const clinical = getPreviewValue("clinicalInformation");
    const specimen = getPreviewValue("specimenType");
    const gross = getPreviewValue("grossDescription");


    // =========================================
    // 4. SEPARATE DIAGNOSIS AND COMMENT
    // =========================================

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


    // =========================================
    // 5. SIGNATURE DATE
    // =========================================

    const signatureDate = formatDateForDisplay(
        getPreviewValue("reportDate") || getTodayISODate()
    );


    // =========================================
    // 6. PRESERVE MICROSCOPIC EDITOR HTML
    // =========================================

    const microscopicElement =
        document.getElementById("microscopicDescription");

    const microscopicHTML =
        microscopicElement.innerHTML.trim();


    // =========================================
    // 7. CREATE REPORT CONTAINER
    // =========================================

    const reportContainer = document.createElement("div");

    reportContainer.className = "report-pages-container";


    // =========================================
    // 8. CREATE FIRST REPORT PAGE
    // =========================================

    let currentPage = appendReportPage(
        reportContainer,
        true,
        signatureDate
    );


    // =========================================
    // 9. ADD FIRST-PAGE HEADER
    // =========================================

    const firstPageHeader = createFirstPageHeader(
        institution,
        reportTitleText,
        patientHTML
    );

    currentPage.content.appendChild(firstPageHeader);


    // =========================================
    // 10. PREPARE REPORT BODY
    // =========================================

    const reportBodyElements = createReportBodyElements(
        diagnosisHTML,
        clinical,
        specimen,
        gross,
        microscopicHTML
    );


    // =========================================
    // 11. ADD CONTENT AND CREATE NEW PAGES
    // =========================================

    reportBodyElements.forEach(function(element) {

        currentPage = addContentToReportPages(
            element,
            currentPage,
            reportContainer,
            signatureDate
        );

    });


    // =========================================
    // 12. ADD PAGE NUMBERS AND PAGE MARKERS
    // =========================================

    
    // =========================================
    // 12. UPDATE PAGE NUMBERS AND PAGE MARKERS
    // =========================================

    const pages = Array.from(
        reportContainer.querySelectorAll(".report-page")
    );

    const totalPages = pages.length;

    pages.forEach(function(page, index) {

        const isLastPage = index === totalPages - 1;

        const pageBottom = createPageBottom(
            index + 1,
            totalPages,
            isLastPage
        );

        const existingPageBottom =
            page.querySelector(".report-page-bottom");

        if (existingPageBottom) {

            existingPageBottom.replaceWith(pageBottom);

        }

    });



    // =========================================
    // 13. DISPLAY GENERATED REPORT
    // =========================================

    const preview = document.getElementById("reportPreview");

    preview.innerHTML = "";

    preview.appendChild(reportContainer);

}

