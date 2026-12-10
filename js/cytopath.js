/*===== DOM Element =====*/
// Only declare this once to avoid duplicate declaration errors
const diagnosisInput = document.getElementById("finalDiagnosis");

/*===== Bethesda of Thyroid Cytopathology Report =====*/

const BETHESDA_MAP = {
   "thyroid:nondiagnostic": "Category I",
   "thyroid:benign": "Category II",
   "thyroid:atypia of undetermined significance": "Category III",
   "thyroid:follicular neoplasm": "Category IV",
   "thyroid:suspicious for malignancy": "Category V",
   "thyroid:malignant": "Category VI"
  };

  function addBethesdaCategory() {
    const currentInputValue = diagnosisInput.value.trim();
    const lowerValue = currentInputValue.toLowerCase();

  if (BETHESDA_MAP[lowerValue]) {
    const category = BETHESDA_MAP[lowerValue];
    diagnosisInput.value = `${currentInputValue} (Bethesda Thyroid Reporting: ${category})`;
  }
  }

     // Changed to 'blur' so it triggers when the user finishes typing and clicks away
  diagnosisInput.addEventListener("input", addBethesdaCategory);

    /*===== Yokohama Breast Cytopathology Report =====*/

const YOKOHAMA_MAP = {
    "lt breast:inadequate": "Category I",
    "rt breast:inadequate": "Category I",
    "lt breast:benign": "Category II",
    "rt breast:benign": "Category II",
    "lt breast:atypical": "Category III",
    "rt breast:atypical": "Category III",
    "lt breast:suspicious of malignancy": "Category IV",
    "rt breast:suspicious of malignancy": "Category IV",
    "lt breast:malignant": "Category V",
    "rt breast:malignant": "Category V"
  };

  function addYokohmaCategory() {
    const currentInputValue = diagnosisInput.value.trim();
    const lowerValue = currentInputValue.toLowerCase();

  if (YOKOHAMA_MAP[lowerValue]) {
    const category = YOKOHAMA_MAP[lowerValue];
     diagnosisInput.value = `${currentInputValue} (Yokohama Breast Reporting: ${category})`;
  }
  }
  diagnosisInput.addEventListener("input", addYokohmaCategory);

     /*=====milan=======*/

const MILAN_SALIVARY_MAP = {
    "salivary gland:non-diagnostic": "Category I",
    "salivary gland:non-neoplastic": "Category II",
    "salivary gland:atypia of undetermined significance": "Category III",
    "salivary gland:neoplasm":"Category IV",
    "salivary gland:neoplasm:benign": "Category IVA",
    "salivary gland:neoplasm:salivary gland neoplasm of uncertain malignant potential": "Category IVB",
    "salivary gland:suspicious for malignancy": "Category V",
    "salivary gland:malignant": "Category VI"
  };
     
  function addMilanSalivaryCategory() {
    const currentInputValue = diagnosisInput.value.trim();
    const lowerValue = currentInputValue.toLowerCase();

      // Evaluates complete text input and protects against multiple append loops
  if (MILAN_SALIVARY_MAP[lowerValue]) {
    const category = MILAN_SALIVARY_MAP[lowerValue];
    diagnosisInput.value = `${currentInputValue} (Milan S.Gland Reporting: ${category})`;
  }
  }
  diagnosisInput.addEventListener("input", addMilanSalivaryCategory);

     /*======TIS serous fluid Reporing====*/

const TIS_SEROUS_FLUID_MAP = {
    "fluid:nondiagnostic": "Category I",
    "fluid:negative for malignancy": "Category II",
    "fluid:atypia of undetermined significance": "Category III",
    "fluid:suspicious for malignancy": "Category IV",
    "fluid:malignant": "Category V"
  };

  function addTisSerousFluidCategory() {
    const currentInputValue = diagnosisInput.value.trim();
    const lowerValue = currentInputValue.toLowerCase();

  if (TIS_SEROUS_FLUID_MAP[lowerValue]) {
    const category = TIS_SEROUS_FLUID_MAP[lowerValue];
    diagnosisInput.value = `${currentInputValue} (TIS: ${category})`;
  }
  }
  diagnosisInput.addEventListener("input", addTisSerousFluidCategory);





        /*======login and dashboard=========*/
      /*======bypass logn in=========*/
      function bypassLogin() {
    // 1. Hide the login form section
    document.getElementById('loginSection').style.display = 'none';
    
    // 2. Reveal the main dashboard by removing the 'hidden' class
    const dashboard = document.getElementById('mainDashboard');
    dashboard.classList.remove('hidden');
    
    // 3. Make sure the dashboard is explicitly displayed if your CSS hides it
    dashboard.style.display = 'block'; 
}

               // Synoptic report

    document.addEventListener("DOMContentLoaded", () => {
    // Array tracking all elements (both dropdowns and text inputs)
    const inputsToWatch = [
        { id: "Procedure", label: "Procedure" },
        { id: "tumorSite", label: "Tumor Site" },
        { id: "histologicType", label: "Histologic Type" },
        { id: "histologicGrade", label: "Histologic Grade" },
        { id: "tumorSize", label: "Tumor Size" },
        { id: "distanceClosestMargin", label: "Distance from closest margin  in mm" },
        { id: "PositiveInvasiveCarcinoma", label: "Positive  Margin for invasive carcinoma" },
        { id: "regionalLymphNodes", label: "Regional Lymph Nodes" },
        { id: "lymphovascularInvasion", label: "Lymphovascular Invasion" },
        { id: "dermalLymphovascularInvasion", label: "Dermal Lymphovascular Invasion" },
        { id: "pathologicStagingpT", label: "pathologic staging,pT" },
        {id: "pathologicStagingpN", label: "pathologic staging,pN" },
        { id: "microCalcifications", label: "Microcalcifications" }
    ];

    const descriptionTextarea = document.getElementById("microscopicDescription");

    function updateMicroscopicDescription() {
        let summaryLines = [];

        inputsToWatch.forEach(input => {
            const element = document.getElementById(input.id);
            // Check if element exists and has a value entered/selected
            if (element && element.value.trim() !== "") {
                // Generates a clean text bullet point line
                summaryLines.push(`• ${input.label}: ${element.value.trim()}`);
            }
        });

            // Join the array items with line breaks so it displays nicely in the textarea
        descriptionTextarea.value = summaryLines.join("\n");
    }

           // Attach listeners to update the textarea automatically
    inputsToWatch.forEach(input => {
        const element = document.getElementById(input.id);
        if (element) {
               // 'change' captures dropdown picks, 'input' captures active typing for Tumor Size
            element.addEventListener("change", updateMicroscopicDescription);
            element.addEventListener("input", updateMicroscopicDescription);
        }
    });
});