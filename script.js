const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");
const aboutInput = document.getElementById("about");

const educationFields = document.getElementById("education-fields");
const skillsFields = document.getElementById("skills-fields");
const projectsFields = document.getElementById("projects-fields");
const experienceFields = document.getElementById("experience-fields");

const resumePreview = document.getElementById("resume-preview");
const accentColor = document.getElementById("accent-color");
const fontFamily = document.getElementById("font-family");
const templateSelect = document.getElementById("template");

// To store resume data
let resumeData = {
    name: "",
    email: "",
    phone: "",
    address: "",
    about: "",
    education: [],
    skills: [],
    projects: [],
    experience: []
};

// Function which will be used to escape user input
// string is a class for which if we write new String() then it will create an object of this class
// otherwise it will just return a primitive thing
// ?? returns right hand only when left hand operand is null or undefined otherwise returns left hadn operand
function escapeHTML(value){
    return String(value ?? "").replace(/[&<>"']/g, function(character){
        const characters = {
            "&":"&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }
        return characters[character];
    });
}

// create input fields for education
function addEducationData(data = {}){
    const card = document.createElement("div");

    // create a class for this tag element
    card.classList.add("entry-card");

    card.innerHTML = `
        <h4>Education Details</h4>

        <label>Degree / Qualification</label>
        <input type="text" data-field="degree"
            placeholder="e.g. B.Tech Information Technology"
            value="${escapeHTML(data.degree || "")}">

        <label>School / College</label>
        <input type="text" data-field="college"
            placeholder="Enter institution name"
            value="${escapeHTML(data.college || "")}">

        <label>Year</label>
        <input type="text" data-field="year"
            placeholder="e.g. 2025 - 2029"
            value="${escapeHTML(data.year || "")}">

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    educationFields.appendChild(card);
    updatePreview();
}

// Similarly add to create input fields for skills
function addSkill(data = {}) {

    const card = document.createElement("div");

    card.className = "entry-card";

    card.innerHTML = `
        <label>Skill</label>

        <input type="text" data-field="skill"
            placeholder="e.g. HTML, CSS, Python"
            value="${escapeHTML(data.skill || "")}">

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    skillsFields.appendChild(card);
    updatePreview();
}

// input fields for projects
function addProject(data = {}) {

    const card = document.createElement("div");

    card.className = "entry-card";

    card.innerHTML = `
        <h4>Project Details</h4>

        <label>Project Name</label>
        <input type="text" data-field="projectName"
            placeholder="Enter project name"
            value="${escapeHTML(data.projectName || "")}">

        <label>Description</label>
        <textarea data-field="description"
            placeholder="Describe your project">${escapeHTML(data.description || "")}</textarea>

        <label>Technologies Used</label>
        <input type="text" data-field="technologies"
            placeholder="HTML, CSS, JavaScript"
            value="${escapeHTML(data.technologies || "")}">

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    projectsFields.appendChild(card);
    updatePreview();
}

// input fields for experience
function addExperience(data = {}) {

    const card = document.createElement("div");

    card.className = "entry-card";

    card.innerHTML = `
        <h4>Experience Details</h4>

        <label>Job Title / Position</label>
        <input type="text" data-field="position"
            placeholder="Enter your position"
            value="${escapeHTML(data.position || "")}">

        <label>Company</label>
        <input type="text" data-field="company"
            placeholder="Enter company name"
            value="${escapeHTML(data.company || "")}">

        <label>Duration</label>
        <input type="text" data-field="duration"
            placeholder="e.g. June 2025 - August 2025"
            value="${escapeHTML(data.duration || "")}">

        <label>Description</label>
        <textarea data-field="description"
            placeholder="Describe your responsibilities">${escapeHTML(data.description || "")}</textarea>

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    experienceFields.appendChild(card);
    updatePreview();
}

// Now to read the dynamic form data
function get_entries_from_user(container, fields){
    const cards = container.querySelectorAll(".entry-card");
    // will give list of entry cards references
    return Array.from(cards).map(function(card){
        const entry = {};
        fields.forEach(function(field){
            const input = card.querySelector(`[data-field="${field}"]`);
            entry[field] = input ? input.value.trim() : "";
        });
        return entry;
    });
}


// COLLECT ALL RESUME INFORMATION

function collectData() {
    resumeData.name = nameInput.value.trim();
    resumeData.email = emailInput.value.trim();
    resumeData.phone = phoneInput.value.trim();
    resumeData.address = addressInput.value.trim();
    resumeData.about = aboutInput.value.trim();

    resumeData.education = get_entries_from_user(
        educationFields,
        ["degree", "college", "year"]
    );

    resumeData.skills = get_entries_from_user(
        skillsFields,
        ["skill"]
    );

    resumeData.projects = get_entries_from_user(
        projectsFields,
        ["projectName", "description", "technologies"]
    );

    resumeData.experience = get_entries_from_user(
        experienceFields,
        ["position", "company", "duration", "description"]
    );

}

// UPDATE PERSONAL DETAILS IN PREVIEW

function updatePersonalDetails() {
    document.getElementById("preview-name").textContent =
        resumeData.name || "Your Name";

    document.getElementById("preview-email").textContent =
        resumeData.email || "Email Address";

    document.getElementById("preview-phone").textContent =
        resumeData.phone || "Phone Number";

    document.getElementById("preview-address").textContent =
        resumeData.address || "Address";

    document.getElementById("preview-about").textContent =
        resumeData.about || "Your professional summary will appear here.";

}
// UPDATE EDUCATION PREVIEW
function updateEducation() {
    const preview = document.getElementById("preview-education");

    const entries = resumeData.education.filter(function(item) {
        return item.degree || item.college || item.year;
    });

    if (entries.length === 0) {
        preview.innerHTML =
            '<p class="empty-message">Your education will appear here.</p>';

        return;
    }

    preview.innerHTML = entries.map(function(item) {
        return `
            <div class="resume-entry">

                <h3>${escapeHTML(item.degree)}</h3>

                <p>${escapeHTML(item.college)}</p>

                <p class="entry-date">${escapeHTML(item.year)}</p>

            </div>
        `;

    }).join("");

}

// UPDATE SKILLS PREVIEW

function updateSkills() {

    const preview = document.getElementById("preview-skills");

    const skills = resumeData.skills.filter(function(item) {
        return item.skill.trim() !== "";
    });

    if (skills.length === 0) {

        preview.innerHTML =
            '<li class="empty-message">Your skills will appear here.</li>';

        return;

    }

    preview.innerHTML = skills.map(function(item) {

        return `<li>${escapeHTML(item.skill)}</li>`;

    }).join("");

}


// ==========================================
// 13. UPDATE PROJECTS PREVIEW
// ==========================================

function updateProjects() {

    const preview = document.getElementById("preview-projects");

    const projects = resumeData.projects.filter(function(item) {

        return item.projectName || item.description || item.technologies;

    });

    if (projects.length === 0) {

        preview.innerHTML =
            '<p class="empty-message">Your projects will appear here.</p>';

        return;

    }

    preview.innerHTML = projects.map(function(item) {

        return `
            <div class="resume-entry">

                <h3>${escapeHTML(item.projectName)}</h3>

                <p>${escapeHTML(item.description)}</p>

                <p><strong>Technologies:</strong>
                ${escapeHTML(item.technologies)}</p>

            </div>
        `;

    }).join("");

}

// ==========================================
// 14. UPDATE EXPERIENCE PREVIEW
// ==========================================

function updateExperience() {

    const preview = document.getElementById("preview-experience");

    const experiences = resumeData.experience.filter(function(item) {

        return item.position || item.company || item.duration || item.description;

    });

    if (experiences.length === 0) {

        preview.innerHTML =
            '<p class="empty-message">Your experience will appear here.</p>';

        return;

    }

    preview.innerHTML = experiences.map(function(item) {

        return `
            <div class="resume-entry">

                <h3>${escapeHTML(item.position)}</h3>

                <p>${escapeHTML(item.company)}</p>

                <p class="entry-date">${escapeHTML(item.duration)}</p>

                <p>${escapeHTML(item.description)}</p>

            </div>
        `;

    }).join("");

}

// 15. MAIN PREVIEW UPDATE FUNCTION

function updatePreview() {
    collectData();
    updatePersonalDetails();
    updateEducation();
    updateSkills();
    updateProjects();
    updateExperience();
    saveData();
}

// 16. SAVE DATA USING LOCALSTORAGE

function saveData() {

    localStorage.setItem(
        "resumeData",
        JSON.stringify(resumeData)
    );

    localStorage.setItem(
        "resumeSettings",
        JSON.stringify({
            color: accentColor ? accentColor.value : "#2563eb",
            font: fontFamily.value,
            template: templateSelect.value
        })
    );

}


// ==========================================
// 17. LOAD SAVED DATA
// ==========================================

function loadData() {

    const savedData = localStorage.getItem("resumeData");

    const savedSettings = localStorage.getItem("resumeSettings");


    if (savedData) {

        try {

            const data = JSON.parse(savedData);

            if (data && typeof data === "object" && !Array.isArray(data)) {

                nameInput.value = data.name || "";
                emailInput.value = data.email || "";
                phoneInput.value = data.phone || "";
                addressInput.value = data.address || "";
                aboutInput.value = data.about || "";


                if (Array.isArray(data.education)) {

                    data.education.forEach(function(item) {
                        addEducationData(item);
                    });

                }


                if (Array.isArray(data.skills)) {
                    data.skills.forEach(function(item) {
                        addSkill(item);
                    });

                }

                if (Array.isArray(data.projects)) {
                    data.projects.forEach(function(item) {
                        addProject(item);
                    });

                }
                if (Array.isArray(data.experience)) {

                    data.experience.forEach(function(item) {
                        addExperience(item);
                    });
                }
            }

        } catch (error) {
            console.error("Could not load saved resume data:", error);
        }
    }

    if (savedSettings) {
        try {
            const settings = JSON.parse(savedSettings);
            if (settings && typeof settings === "object") {

                if (accentColor && /^#[0-9a-fA-F]{6}$/.test(settings.color || "")) {
                    accentColor.value = settings.color;
                }

                const validFonts = [
                    "Arial",
                    "Georgia",
                    "'Times New Roman'",
                    "Verdana"
                ];

                if (validFonts.includes(settings.font)) {
                    fontFamily.value = settings.font;
                }

                if (
                    settings.template === "template-one" ||
                    settings.template === "template-two"
                ) {
                    templateSelect.value = settings.template;
                }

            }

        } catch (error) {
            console.error("Could not load resume settings:", error);
        }

    }

    resumePreview.style.setProperty(
        "--accent-color",
        accentColor ? accentColor.value : "#2563eb"
    );

    resumePreview.style.fontFamily = fontFamily.value;

    resumePreview.classList.remove(
        "template-one",
        "template-two"
    );

    resumePreview.classList.add(templateSelect.value);
    updatePreview();
}


// ==========================================
// 18. CHANGE RESUME COLOUR
// ==========================================

if (accentColor) accentColor.addEventListener("input", function() {

    resumePreview.style.setProperty(
        "--accent-color",
        accentColor.value
    );

    saveData();

});


// ==========================================
// 19. CHANGE RESUME FONT
// ==========================================

fontFamily.addEventListener("change", function() {
    resumePreview.style.fontFamily = fontFamily.value;
    saveData();
});


// ==========================================
// 20. CHANGE RESUME TEMPLATE
// ==========================================

templateSelect.addEventListener("change", function() {
    resumePreview.classList.remove("template-one","template-two");
    resumePreview.classList.add(templateSelect.value);
    saveData();
});


// ==========================================
// 21. ADD BUTTON EVENT LISTENERS
// ==========================================

document.getElementById("add-education").addEventListener("click", function() {
    addEducationData();
});

document.getElementById("add-skill").addEventListener("click", function() {
    addSkill();
});

document.getElementById("add-project").addEventListener("click", function() {
    addProject();
});

document.getElementById("add-experience").addEventListener("click", function() {
    addExperience();
});


// ==========================================
// 22. REMOVE ENTRY USING EVENT DELEGATION
// ==========================================

document.querySelectorAll(".form").forEach(function(editor) {

    editor.addEventListener("click", function(event) {

        if (event.target.classList.contains("remove-btn")) {

            const card = event.target.closest(".entry-card");

            if (card) {
                card.remove();
                updatePreview();
            }
        }
    });
});


// ==========================================
// 23. DETECT CHANGES IN FORM INPUTS
// ==========================================

document.querySelectorAll(
    "#name, #email, #phone, #address, #about, " +
    "#education-fields, #skills-fields, " +
    "#projects-fields, #experience-fields"
).forEach(function(element) {
    element.addEventListener("input", function() {
        updatePreview();
    });

});


// ==========================================
// 24. DOWNLOAD RESUME AS PDF
// ==========================================

document.getElementById("download").addEventListener("click", function() {
    window.print();

});

// INITIALIZE THE WEBSITE

// Set default template and appearance
resumePreview.style.setProperty(
    "--accent-color",
    accentColor ? accentColor.value : "#2563eb"
);

resumePreview.style.fontFamily = fontFamily.value;
resumePreview.classList.add(templateSelect.value);


// Load previously saved information
loadData();