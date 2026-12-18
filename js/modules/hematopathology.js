
// ========================================
// HEMATOPATHOLOGY TEMPLATE MODULE
// ========================================


// ========================================
// 1. HEMA MENU TOGGLE
// ========================================

function toggleHemaMenu() {

    const menu = document.getElementById("hemaMenu");

    menu.hidden = !menu.hidden;
}


function closeHemaMenu() {

    const menu = document.getElementById("hemaMenu");

    menu.hidden = true;

    document.getElementById("bloodSmearCheck").checked = false;

    document.getElementById("boneMarrowCheck").checked = false;
}


// ========================================
// 2. PERIPHERAL BLOOD SMEAR TEMPLATE
// ========================================


function createBloodSmearTemplate() {

    return `
    <div class="hema-template-block blood-smear-template">

        <div class="hema-heading">
            Peripheral Morphology
        </div>

        <div class="hema-inline-row">
            <strong>RBC:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Describe red blood cell morphology..."></span>
        </div>

        <div class="hema-inline-row">
            <strong>WBC:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Describe white blood cell morphology..."></span>
        </div>


            <div class="hema-differential-row">

                <strong>Differentials:</strong>

                <span class="hema-diff-item">
                    Neutrophils:
                    <span class="hema-percentage"
                        contenteditable="true"> %,</span>
                </span>

                <span class="hema-diff-item">
                    Lymphocytes:
                    <span class="hema-percentage"
                        contenteditable="true"> %,</span>
                </span>

                <span class="hema-diff-item">
                    Monocytes:
                    <span class="hema-percentage"
                        contenteditable="true"> %,</span>
                </span>

                <span class="hema-diff-item">
                    Eosinophils:
                    <span class="hema-percentage"
                        contenteditable="true"> %,</span>
                </span>

                <span class="hema-diff-item">
                    Basophils:
                    <span class="hema-percentage"
                        contenteditable="true"> %</span>
                        
                </span>

            </div>


        <div class="hema-inline-row">
            <strong>Platelets:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Describe platelet number and morphology..."></span>
        </div>

        <div class="hema-inline-row">
            <strong>Blasts:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Describe blasts and percentage, if present..."></span>
        </div>

    </div>
    `;
}



// ========================================
// 3. BONE MARROW ASPIRATION TEMPLATE
// ========================================


function createBoneMarrowTemplate() {

    return `
    <div class="hema-template-block bone-marrow-template">

        <div class="hema-marrow-heading">
            BONE MARROW ASPIRATION
        </div>

        <div class="hema-inline-row">
            <strong>Marrow Yield &amp; Cellularity:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Describe aspirate yield, particles, spicules and cellularity..."></span>
        </div>

        <div class="hema-inline-row">
            <strong>Megakaryopoiesis:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Describe number, maturation and morphology..."></span>
        </div>

        <div class="hema-inline-row">
            <strong>Granulopoiesis:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Describe proportion, maturation and morphology..."></span>
        </div>

        <div class="hema-inline-row">
            <strong>Erythropoiesis:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Describe proportion, maturation and morphology..."></span>
        </div>

        <div class="hema-inline-row">
            <strong>M:E Ratio:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Enter ratio"></span>
        </div>

        <div class="hema-inline-row">
            <strong>Blasts:</strong>
            <span class="hema-inline-entry"
                  contenteditable="true"
                  data-placeholder="Enter percentage and morphology..."></span>
        </div>

    </div>
    `;
}


// ========================================
// 4. INSERT SELECTED HEMA TEMPLATES
// ========================================

function insertHemaTemplate() {

    const editor = document.getElementById("microscopicDescription");

    const bloodSmear =
        document.getElementById("bloodSmearCheck").checked;

    const boneMarrow =
        document.getElementById("boneMarrowCheck").checked;

    if (!bloodSmear && !boneMarrow) {

        alert("Please select at least one hematopathology template.");

        return;
    }

    // Insert blood smear only if not already present.

    if (
        bloodSmear &&
        !editor.querySelector(".blood-smear-template")
    ) {

        editor.insertAdjacentHTML(
            "beforeend",
            createBloodSmearTemplate()
        );
    }

    // Insert bone marrow only if not already present.

    if (
        boneMarrow &&
        !editor.querySelector(".bone-marrow-template")
    ) {

        editor.insertAdjacentHTML(
            "beforeend",
            createBoneMarrowTemplate()
        );
    }

    // Notify existing PRS editor listeners.

    editor.dispatchEvent(
        new Event("input", { bubbles: true })
    );

    // Close selection menu.

    closeHemaMenu();

    // Return focus to microscopic editor.

    editor.focus();
}


// ========================================
// 5. EXPOSE FUNCTIONS TO HTML BUTTONS
// ========================================

window.toggleHemaMenu = toggleHemaMenu;
window.closeHemaMenu = closeHemaMenu;
window.insertHemaTemplate = insertHemaTemplate;
