
// =========================================
// REPORT GENERATOR
// Generates the complete plain-text report
// =========================================

function generateReport() {

    const sections = [];

    sections.push("SURGICAL PATHOLOGY REPORT");
    sections.push("=".repeat(55));

    sections.push(getValue("institution"));

    sections.push(getValue("reportType"));

    sections.push(
        "Patient name: " + getValue("patientName")
    );

    sections.push(
        "Patient ID: " + getValue("patientId")
    );

    sections.push(
        "Age / Sex: " +
        getValue("age") + " / " +
        getValue("sex")
    );

    sections.push(
        "Specimen number: " +
        getValue("specimenNumber")
    );

    sections.push(
        "Report date: " +
        getValue("reportDate")
    );

    sections.push(
        "Requesting Clinician / Institution: " +
        getValue("requestingDoctor")
    );

    sections.push("\nFinal Diagnosis");
    sections.push(getValue("finalDiagnosis"));

    sections.push("\nClinical Information");
    sections.push(getValue("clinicalInformation"));

    sections.push("\nProcedure");
    sections.push(getValue("specimenType"));

    sections.push("\nGross Description");
    sections.push(getValue("grossDescription"));

    sections.push("\nMicroscopic Description");

    const microscopicText = document
        .getElementById("microscopicDescription")
        .innerText
        .trim();

    sections.push(microscopicText);

    return sections.join("\n");
}
