const instruments = [
    {
        name: "Drum Kits",
        category: "Drums & Percussion",
        tier: "foundational",
        description: "Classic drum machines and acoustic drum kits for rhythm and groove.",
        variants: ["808 Kit", "909 Kit", "Acoustic Drum Kit", "Vintage Drum Kit", "Trap Kit", "Boom Bap Kit"]
    },
    {
        name: "Claps & Shakers",
        category: "Drums & Percussion",
        tier: "foundational",
        description: "Claps, snaps, shakers and subtle rhythm layers.",
        variants: ["Hand Clap", "Finger Snap", "Shaker", "Tambourine", "Woodblocks"]
    },
    {
        name: "Piano",
        category: "Keys",
        tier: "foundational",
        description: "Traditional piano tones and modern keyboard textures.",
        variants: ["Grand Piano", "Upright Piano", "Electric Piano", "Rhodes", "Synth Piano"]
    },
    {
        name: "Bass",
        category: "Bass",
        tier: "foundational",
        description: "Low-frequency foundations for your composition.",
        variants: ["Bass Guitar", "Synth Bass", "808 Bass", "Electric Bass", "Upright Bass"]
    },
    {
        name: "Guitar",
        category: "Strings",
        tier: "foundational",
        description: "Acoustic and electric guitar textures.",
        variants: ["Acoustic Guitar", "Electric Guitar", "Clean Guitar", "Muted Guitar", "Ambient Guitar"]
    },
    {
        name: "Cajon",
        category: "Percussion",
        tier: "foundational",
        description: "Box percussion with bass and slap tones.",
        variants: ["Bass Hit", "Slap", "Ghost Hit"]
    },
    {
        name: "Djembe",
        category: "Percussion",
        tier: "foundational",
        description: "West African hand drum.",
        variants: ["Bass Tone", "Open Tone", "Slap Tone"]
    },
    {
        name: "Congas & Bongos",
        category: "Percussion",
        tier: "foundational",
        description: "Hand percussion for rhythmic patterns.",
        variants: ["Low Conga", "High Conga", "Bongo", "Open Slap"]
    },
    {
        name: "Indian Percussion",
        category: "Percussion",
        tier: "foundational",
        description: "Traditional Indian rhythm instruments.",
        variants: ["Manjira", "Kartal", "Ghungroo", "Damru"]
    },
    {
        name: "Kalimba",
        category: "World Instruments",
        tier: "foundational",
        description: "Bright plucked African thumb-piano tones.",
        variants: ["Soft Kalimba", "Bright Kalimba", "Mbira"]
    },
    {
        name: "Pan Flute",
        category: "World Instruments",
        tier: "foundational",
        description: "Breathy flute textures.",
        variants: ["Andean Pan Flute", "Soft Pan Flute", "Airy Flute"]
    },
    {
        name: "Dholak",
        category: "Percussion",
        tier: "intermediate",
        description: "Traditional double-headed Indian drum.",
        variants: ["Bass", "Treble", "Muted", "Open"]
    },
    {
        name: "Dhol",
        category: "Percussion",
        tier: "intermediate",
        description: "Punjabi folk percussion.",
        variants: ["Heavy Dhol", "Folk Dhol", "Modern Dhol"]
    },
    {
        name: "Harmonium",
        category: "Keys",
        tier: "intermediate",
        description: "Traditional Indian reed keyboard.",
        variants: ["Classic Harmonium", "Warm Harmonium", "Drone"]
    },
    {
        name: "Bansuri",
        category: "World Instruments",
        tier: "intermediate",
        description: "Indian bamboo flute.",
        variants: ["Soft Bansuri", "Classical Bansuri", "Breathy Bansuri"]
    },
    {
        name: "Tumbi",
        category: "Strings",
        tier: "intermediate",
        description: "Punjabi single-string folk instrument.",
        variants: ["Classic Tumbi", "Bright Tumbi", "Processed Tumbi"]
    },
    {
        name: "Algoze",
        category: "World Instruments",
        tier: "intermediate",
        description: "Traditional Punjabi double flute.",
        variants: ["Algoze", "Soft Algoze"]
    },
    {
        name: "Pakhawaj",
        category: "Percussion",
        tier: "intermediate",
        description: "Classical Indian barrel drum.",
        variants: ["Bass", "Open", "Muted"]
    },
    {
        name: "Talking Drum",
        category: "Percussion",
        tier: "intermediate",
        description: "Pitch-responsive West African drum.",
        variants: ["Low", "Mid", "High"]
    },
    {
        name: "Timbales & Guiro",
        category: "Percussion",
        tier: "intermediate",
        description: "Latin percussion.",
        variants: ["Timbales", "Guiro", "Cowbell"]
    },
    {
        name: "Steelpan",
        category: "World Instruments",
        tier: "intermediate",
        description: "Caribbean melodic percussion.",
        variants: ["Steelpan", "Soft Steelpan", "Bright Steelpan"]
    },
    {
        name: "Taiko",
        category: "Percussion",
        tier: "intermediate",
        description: "Japanese ensemble drums.",
        variants: ["Low Taiko", "High Taiko", "Ensemble Taiko"]
    },
    {
        name: "Koto",
        category: "Strings",
        tier: "intermediate",
        description: "Japanese plucked string instrument.",
        variants: ["Classic Koto", "Soft Koto", "Modern Koto"]
    },
    {
        name: "Shakuhachi",
        category: "World Instruments",
        tier: "intermediate",
        description: "Japanese bamboo flute.",
        variants: ["Soft Shakuhachi", "Traditional", "Breathy"]
    },
    {
        name: "Erhu",
        category: "Strings",
        tier: "intermediate",
        description: "Chinese bowed string instrument.",
        variants: ["Traditional Erhu", "Soft Erhu", "Expressive Erhu"]
    },
    {
        name: "Oud",
        category: "Strings",
        tier: "intermediate",
        description: "Middle Eastern plucked strings.",
        variants: ["Traditional Oud", "Warm Oud", "Modern Oud"]
    },
    {
        name: "Darbuka",
        category: "Percussion",
        tier: "intermediate",
        description: "Middle Eastern hand percussion.",
        variants: ["Doumbek", "Darbuka Bass", "Darbuka Slap"]
    },
    {
        name: "Brass",
        category: "Orchestral",
        tier: "intermediate",
        description: "Brass instrument textures.",
        variants: ["Trumpet", "Trombone", "Saxophone", "Brass Ensemble"]
    },
    {
        name: "Orchestral Strings",
        category: "Orchestral",
        tier: "intermediate",
        description: "Cinematic and classical string textures.",
        variants: ["Violin", "Cello", "Pizzicato", "String Ensemble"]
    },
    {
        name: "Tabla",
        category: "Percussion",
        tier: "advanced",
        description: "Indian classical percussion.",
        variants: ["Dayan", "Bayan", "Tabla Ensemble"]
    },
    {
        name: "Mridangam",
        category: "Percussion",
        tier: "advanced",
        description: "South Indian classical drum.",
        variants: ["Bass", "Treble", "Muted"]
    },
    {
        name: "Ghatam",
        category: "Percussion",
        tier: "advanced",
        description: "South Indian clay percussion.",
        variants: ["Classic Ghatam", "Muted", "Resonant"]
    },
    {
        name: "Kanjira",
        category: "Percussion",
        tier: "advanced",
        description: "South Indian frame drum.",
        variants: ["Open", "Muted", "Slap"]
    },
    {
        name: "Sitar",
        category: "Strings",
        tier: "advanced",
        description: "Indian classical plucked string instrument.",
        variants: ["Classic Sitar", "Soft Sitar", "Processed Sitar"]
    },
    {
        name: "Sarangi",
        category: "Strings",
        tier: "advanced",
        description: "Expressive bowed Indian string instrument.",
        variants: ["Classic Sarangi", "Soft Sarangi"]
    },
    {
        name: "Sarod",
        category: "Strings",
        tier: "advanced",
        description: "Indian classical fretless string instrument.",
        variants: ["Classic Sarod", "Warm Sarod"]
    },
    {
        name: "Santoor",
        category: "Strings",
        tier: "advanced",
        description: "Hammered string instrument.",
        variants: ["Classic Santoor", "Soft Santoor", "Ambient Santoor"]
    },
    {
        name: "Veena",
        category: "Strings",
        tier: "advanced",
        description: "Traditional Indian string instrument.",
        variants: ["Classic Veena", "Warm Veena"]
    },
    {
        name: "Shehnai",
        category: "World Instruments",
        tier: "advanced",
        description: "Indian reed instrument.",
        variants: ["Classic Shehnai", "Soft Shehnai"]
    },
    {
        name: "Kora",
        category: "Strings",
        tier: "advanced",
        description: "West African harp-lute.",
        variants: ["Classic Kora", "Soft Kora"]
    },
    {
        name: "Qanun",
        category: "Strings",
        tier: "advanced",
        description: "Middle Eastern plucked strings.",
        variants: ["Classic Qanun", "Soft Qanun"]
    },
    {
        name: "Ney",
        category: "World Instruments",
        tier: "advanced",
        description: "Middle Eastern end-blown flute.",
        variants: ["Classic Ney", "Breathy Ney"]
    },
    {
        name: "Handpan",
        category: "Percussion",
        tier: "advanced",
        description: "Resonant melodic percussion.",
        variants: ["Classic Handpan", "Soft Handpan", "Ambient Handpan"]
    },
    {
        name: "Synthesizer",
        category: "Synths",
        tier: "advanced",
        description: "Electronic sound generation.",
        variants: ["Analog Synth", "FM Synth", "Lead Synth", "Pad Synth", "Sub Synth"]
    },
    {
        name: "Sampler",
        category: "Sampling",
        tier: "advanced",
        description: "Sample-based sound manipulation.",
        variants: ["Classic Sampler", "MPC Style", "Chopped Sampler"]
    },
    {
        name: "Modular Synth",
        category: "Synths",
        tier: "experimental",
        description: "Modular synthesis sound design.",
        variants: ["Modular Drone", "Modular Lead", "Modular Bass"]
    },
    {
        name: "Granular Synth",
        category: "Synths",
        tier: "experimental",
        description: "Granular sound manipulation.",
        variants: ["Granular Pad", "Granular Texture", "Granular Vocal"]
    },
    {
        name: "Wavetable Synth",
        category: "Synths",
        tier: "experimental",
        description: "Wavetable sound design.",
        variants: ["Wavetable Lead", "Wavetable Pad", "Vector Synth"]
    },
    {
        name: "Theremin",
        category: "Experimental",
        tier: "experimental",
        description: "Expressive electronic instrument.",
        variants: ["Classic Theremin", "Soft Theremin"]
    },
    {
        name: "Gamelan",
        category: "World Instruments",
        tier: "experimental",
        description: "Indonesian ensemble instruments.",
        variants: ["Gamelan Bells", "Gamelan Ensemble"]
    },
    {
        name: "Jaltarang",
        category: "World Instruments",
        tier: "experimental",
        description: "Melodic water-bowl percussion.",
        variants: ["Classic Jaltarang", "Soft Jaltarang"]
    },
    {
        name: "Rudra Veena",
        category: "Strings",
        tier: "experimental",
        description: "Deep traditional Indian string instrument.",
        variants: ["Classic Rudra Veena", "Drone Rudra Veena"]
    }
];

const trackColors = [
    "#a78bfa",
    "#67e8f9",
    "#4ade80",
    "#fb7185",
    "#fbbf24",
    "#60a5fa",
    "#f472b6",
    "#c084fc"
];

let tracks = [];
let selectedTrackId = null;
let selectedInstrument = null;
let selectedTier = "all";
let playing = false;
let nextTrackId = 1;

const trackArea = document.getElementById("trackArea");
const emptyState = document.getElementById("emptyState");
const trackCount = document.getElementById("trackCount");
const editorContent = document.getElementById("editorContent");
const editorTitle = document.getElementById("editorTitle");
const editorSubtitle = document.getElementById("editorSubtitle");
const libraryModal = document.getElementById("libraryModal");
const instrumentList = document.getElementById("instrumentList");
const instrumentDetails = document.getElementById("instrumentDetails");
const instrumentSearch = document.getElementById("instrumentSearch");
const bpmInput = document.getElementById("bpm");
const timeSignature = document.getElementById("timeSignature");
const statusText = document.getElementById("statusText");

const tempoDisplay = document.getElementById("tempoDisplay");
const signatureDisplay = document.getElementById("signatureDisplay");

// Initialise audio state before any playback functions are called.
let audioContext = null;
let activePreview = null;
let playbackTimer = null;
function openLibrary() {
    libraryModal.classList.add("open");
    renderInstrumentList();
}

function closeLibrary() {
    libraryModal.classList.remove("open");
}

document.getElementById("addTrackBtn").addEventListener("click", openLibrary);
document.getElementById("emptyAddTrackBtn").addEventListener("click", openLibrary);
document.getElementById("openLibraryBtn").addEventListener("click", openLibrary);
document.getElementById("closeLibraryBtn").addEventListener("click", closeLibrary);

libraryModal.addEventListener("click", function(event) {
    if (event.target === libraryModal) {
        closeLibrary();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeLibrary();
    }
});

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        selectedTier = button.dataset.tier;
        renderInstrumentList();
    });
});

instrumentSearch.addEventListener("input", renderInstrumentList);

function renderInstrumentList() {
    const search = instrumentSearch.value.trim().toLowerCase();

    const filtered = instruments.filter(instrument => {
        const tierMatch = selectedTier === "all" || instrument.tier === selectedTier;

        const searchMatch =
            instrument.name.toLowerCase().includes(search) ||
            instrument.category.toLowerCase().includes(search) ||
            instrument.variants.some(variant => variant.toLowerCase().includes(search));

        return tierMatch && searchMatch;
    });

    instrumentList.innerHTML = "";

    if (filtered.length === 0) {
        instrumentList.innerHTML = '<div class="library-no-results">No instruments found.</div>';
        return;
    }

    filtered.forEach(instrument => {
        const card = document.createElement("div");
        card.className = "instrument-card";

        if (selectedInstrument && selectedInstrument.name === instrument.name) {
            card.classList.add("active");
        }

        card.innerHTML = `
            <div>
                <h4>${instrument.name}</h4>
                <p>${instrument.category} · ${instrument.tier}</p>
            </div>
            <button type="button">EXPLORE</button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            selectedInstrument = instrument;
            renderInstrumentList();
            renderInstrumentDetails(instrument);
        });

        card.addEventListener("click", function(event) {
            if (event.target.tagName !== "BUTTON") {
                selectedInstrument = instrument;
                renderInstrumentList();
                renderInstrumentDetails(instrument);
            }
        });

        instrumentList.appendChild(card);
    });
}

function renderInstrumentDetails(instrument) {
    instrumentDetails.innerHTML = `
        <div class="instrument-detail-content">
            <h2>${escapeHTML(instrument.name)}</h2>
            <p>${escapeHTML(instrument.description)}</p>

            <div class="variant-list">
                ${instrument.variants.map(variant => `
                    <div class="variant-item">
                        <span>${escapeHTML(variant)}</span>
                        <div class="variant-actions">
                            <button type="button" class="preview-variant">▶</button>
                            <button type="button" class="add-variant">ADD</button>
                        </div>
                    </div>
                `).join("")}
            </div>
        </div>
    `;

    instrumentDetails.querySelectorAll(".add-variant").forEach((button, index) => {
        button.addEventListener("click", () => {
            addTrack(instrument, instrument.variants[index]);
        });
    });

    instrumentDetails.querySelectorAll(".preview-variant").forEach((button, index) => {
        button.addEventListener("click", () => {
            previewInstrumentSound(instrument.variants[index]);

            statusText.textContent =
                "PREVIEWING: " + instrument.variants[index].toUpperCase();
        });
    });
}

function addTrack(instrument, variant) {
    const track = {
        id: nextTrackId++,
        name: variant,
        instrument: instrument.name,
        category: instrument.category,
        tier: instrument.tier,
        color: trackColors[(tracks.length) % trackColors.length],
        muted: false,
        solo: false,
        clips: []
    };

    tracks.push(track);
    selectedTrackId = track.id;

    renderTracks();
    renderEditor(track);
    updateProjectInfo();

    closeLibrary();
}

function renderTracks() {
    emptyState.style.display = tracks.length === 0 ? "flex" : "none";

    trackArea.querySelectorAll(".track-row").forEach(row => row.remove());

    tracks.forEach((track, index) => {
        const row = document.createElement("div");
        row.className = "track-row";

        const selected = track.id === selectedTrackId;

        row.innerHTML = `
            <div class="track-info">
                <div class="track-color" style="background:${track.color}"></div>

                <div class="track-info-main">
                    <h4>${escapeHTML(track.name)}</h4>
                    <p>${escapeHTML(track.instrument)}</p>
                </div>

                <div class="track-controls">
                    <button type="button" title="Mute">M</button>
                    <button type="button" title="Solo">S</button>
                    <button type="button" title="Duplicate">D</button>
                    <button type="button" title="Remove">×</button>
                </div>
            </div>

            <div class="track-lane ${selected ? "selected" : ""}" data-id="${track.id}">
                ${track.clips.map(clip => `
                    <div class="track-clip" style="background:${track.color}; left:${clip.left}%; width:${clip.width}%;"></div>
                `).join("")}
            </div>
        `;

        const controls = row.querySelectorAll(".track-controls button");

        controls[0].addEventListener("click", event => {
            event.stopPropagation();
            track.muted = !track.muted;
            controls[0].style.color = track.muted ? "#fb7185" : "";
        });

        controls[1].addEventListener("click", event => {
            event.stopPropagation();
            track.solo = !track.solo;
            controls[1].style.color = track.solo ? "#4ade80" : "";
        });

        controls[2].addEventListener("click", event => {
            event.stopPropagation();
            duplicateTrack(track);
        });

        controls[3].addEventListener("click", event => {
            event.stopPropagation();
            removeTrack(track.id);
        });

        row.querySelector(".track-lane").addEventListener("click", () => {
            selectedTrackId = track.id;
            renderTracks();
            renderEditor(track);
        });

        row.querySelector(".track-info").addEventListener("click", event => {
            if (!event.target.closest(".track-controls")) {
                selectedTrackId = track.id;
                renderTracks();
                renderEditor(track);
            }
        });

        trackArea.appendChild(row);
    });
}

function duplicateTrack(track) {
    const copy = {
        ...track,
        id: nextTrackId++,
        name: track.name + " Copy",
        clips: JSON.parse(JSON.stringify(track.clips)),
        muted: false,
        solo: false,
        color: trackColors[(tracks.length) % trackColors.length]
    };

    const index = tracks.findIndex(t => t.id === track.id);
    tracks.splice(index + 1, 0, copy);

    selectedTrackId = copy.id;

    renderTracks();
    renderEditor(copy);
    updateProjectInfo();
}

function removeTrack(id) {
    tracks = tracks.filter(track => track.id !== id);

    selectedTrackId = tracks.length > 0 ? tracks[tracks.length - 1].id : null;

    renderTracks();
    updateProjectInfo();

    const selected = tracks.find(track => track.id === selectedTrackId);

    if (selected) {
        renderEditor(selected);
    } else {
        resetEditor();
    }
}

function renderEditor(track) {
    editorTitle.textContent = track.name;
    editorSubtitle.textContent = `${track.instrument} · ${track.category}`;

    editorContent.innerHTML = `
        <div class="editor-placeholder">
            <div>♫</div>
            <p>Audio and note editing tools will be added to this track in later stages.</p>
        </div>
    `;
}

function resetEditor() {
    editorTitle.textContent = "Track Editor";
    editorSubtitle.textContent = "Select a track to edit.";

    editorContent.innerHTML = `
        <div class="editor-placeholder">
            <div>⌘</div>
            <p>Your selected track's editor will appear here.</p>
        </div>
    `;
}

function updateProjectInfo() {
    trackCount.textContent = tracks.length;
    tempoDisplay.textContent = bpmInput.value + " BPM";
    signatureDisplay.textContent = timeSignature.value;
}

bpmInput.addEventListener("input", updateProjectInfo);
timeSignature.addEventListener("change", updateProjectInfo);

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// ============================================
// BEAT SPACE — MULTI PROJECT MANAGEMENT
// ============================================

let currentProjectId = null;

const PROJECTS_STORAGE_KEY = "beatmakerProjects";
const CURRENT_PROJECT_KEY = "beatmakerCurrentProjectId";
const LEGACY_PROJECT_KEY = "beatmakerProject";

const projectNameInput = document.getElementById("projectName");


// --------------------------------------------
// PROJECT STORAGE
// --------------------------------------------

function generateProjectId() {
    if (window.crypto && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return "project-" + Date.now() + "-" +
        Math.random().toString(36).slice(2, 9);
}


function getSavedProjects() {
    try {
        const saved = localStorage.getItem(PROJECTS_STORAGE_KEY);

        if (saved) {
            const projects = JSON.parse(saved);

            if (Array.isArray(projects)) {
                return projects;
            }
        }

    } catch (error) {
        console.error("Project storage error:", error);
    }

    // Migrate the old single-project format.
    try {
        const legacy = localStorage.getItem(LEGACY_PROJECT_KEY);

        if (legacy) {
            const oldProject = JSON.parse(legacy);

            const migratedProject = {
                ...oldProject,
                id: generateProjectId(),
                savedAt: new Date().toISOString()
            };

            localStorage.setItem(
                PROJECTS_STORAGE_KEY,
                JSON.stringify([migratedProject])
            );

            return [migratedProject];
        }

    } catch (error) {
        console.error("Legacy project migration failed:", error);
    }

    return [];
}


function storeProjects(projects) {
    localStorage.setItem(
        PROJECTS_STORAGE_KEY,
        JSON.stringify(projects)
    );
}


function getArrangementState() {
    if (typeof window.getArrangementProjectState === "function") {
        return window.getArrangementProjectState();
    }

    return {};
}


function createProjectSnapshot() {
    return {
        id: currentProjectId,
        name: projectNameInput.value.trim() || "Untitled Project",
        bpm: bpmInput.value,
        timeSignature: timeSignature.value,

        tracks: JSON.parse(JSON.stringify(tracks)),

        nextTrackId,

        selectedTrackId,

        arrangementState: getArrangementState(),

        savedAt: new Date().toISOString()
    };
}


// --------------------------------------------
// SAVE PROJECT
// --------------------------------------------

document.getElementById("saveProjectBtn")
    .addEventListener("click", saveProject);


function saveProject() {

    const projects = getSavedProjects();

    const project = createProjectSnapshot();

    if (currentProjectId) {

        const existingIndex = projects.findIndex(
            item => item.id === currentProjectId
        );

        if (existingIndex !== -1) {

            projects[existingIndex] = {
                ...projects[existingIndex],
                ...project
            };

        } else {

            currentProjectId = generateProjectId();
            project.id = currentProjectId;

            projects.push(project);
        }

    } else {

        currentProjectId = generateProjectId();

        project.id = currentProjectId;

        projects.push(project);
    }

    storeProjects(projects);

    localStorage.setItem(
        CURRENT_PROJECT_KEY,
        currentProjectId
    );

    statusText.textContent = "PROJECT SAVED";
}


// --------------------------------------------
// PROJECT PICKER MODAL
// --------------------------------------------

function createProjectPicker() {

    if (document.getElementById("projectPickerModal")) {
        return;
    }

    const modal = document.createElement("div");

    modal.id = "projectPickerModal";

    modal.innerHTML = `
        <div class="project-picker-panel">

            <div class="project-picker-header">
                <div>
                    <h2>YOUR PROJECTS</h2>
                    <p>Select a project to continue working.</p>
                </div>

                <button id="closeProjectPicker">×</button>
            </div>

            <div id="projectPickerList"></div>

        </div>
    `;

    const style = document.createElement("style");

    style.textContent = `
        #projectPickerModal {
            position: fixed;
            inset: 0;
            z-index: 10000;
            background: rgba(0,0,0,.78);
            backdrop-filter: blur(10px);
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }

        .project-picker-panel {
            width: min(520px, 100%);
            max-height: 75vh;
            overflow-y: auto;
            background: #111116;
            border: 1px solid #303039;
            border-radius: 16px;
            padding: 24px;
            color: #fff;
        }

        .project-picker-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 15px;
            margin-bottom: 22px;
        }

        .project-picker-header h2 {
            font-size: 17px;
            letter-spacing: 2px;
            margin: 0 0 7px;
        }

        .project-picker-header p {
            color: #92929e;
            font-size: 12px;
            margin: 0;
        }

        #closeProjectPicker {
            background: none;
            border: none;
            color: white;
            font-size: 26px;
            cursor: pointer;
        }

        .project-picker-item {
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            padding: 16px;
            margin-bottom: 10px;
            border: 1px solid #303039;
            border-radius: 10px;
            background: #19191f;
            color: white;
            text-align: left;
            cursor: pointer;
            transition: .2s;
        }

        .project-picker-item:hover {
            border-color: #fb7185;
            background: #222129;
        }

        .project-picker-item strong {
            display: block;
            font-size: 14px;
            margin-bottom: 5px;
        }

        .project-picker-item small {
            color: #92929e;
            font-size: 11px;
        }

        .project-picker-empty {
            padding: 35px 15px;
            text-align: center;
            color: #92929e;
            font-size: 13px;
        }

        .project-picker-current {
            color: #fb7185;
            font-size: 10px;
            letter-spacing: 1px;
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(modal);

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeProjectPicker();
        }
    });

    document.getElementById("closeProjectPicker")
        .addEventListener("click", closeProjectPicker);
}


function openProjectPicker() {

    createProjectPicker();

    const modal = document.getElementById("projectPickerModal");
    const list = document.getElementById("projectPickerList");

    const projects = getSavedProjects();

    list.innerHTML = "";

    if (projects.length === 0) {

        const empty = document.createElement("div");

        empty.className = "project-picker-empty";
        empty.textContent = "No saved projects yet. Create a beat and save it first.";

        list.appendChild(empty);

    } else {

        projects
            .slice()
            .sort((a, b) =>
                new Date(b.savedAt || 0) -
                new Date(a.savedAt || 0)
            )
            .forEach(project => {

                const button = document.createElement("button");

                button.className = "project-picker-item";

                const details = document.createElement("div");

                const title = document.createElement("strong");
                title.textContent = project.name || "Untitled Project";

                const date = document.createElement("small");

                const savedDate = project.savedAt
                    ? new Date(project.savedAt).toLocaleString()
                    : "Previously saved";

                date.textContent =
                    `${project.tracks?.length || 0} tracks · ${savedDate}`;

                details.appendChild(title);
                details.appendChild(date);

                button.appendChild(details);

                if (project.id === currentProjectId) {

                    const current = document.createElement("span");

                    current.className = "project-picker-current";
                    current.textContent = "CURRENT";

                    button.appendChild(current);
                }

                button.addEventListener("click", () => {
                    loadProjectById(project.id);
                });

                list.appendChild(button);
            });
    }

    modal.style.display = "flex";
}


function closeProjectPicker() {

    const modal = document.getElementById("projectPickerModal");

    if (modal) {
        modal.style.display = "none";
    }
}


// --------------------------------------------
// LOAD PROJECT
// --------------------------------------------

document.getElementById("loadProjectBtn")
    .addEventListener("click", openProjectPicker);


function loadProjectById(projectId) {

    const projects = getSavedProjects();

    const project = projects.find(
        item => item.id === projectId
    );

    if (!project) {
        statusText.textContent = "PROJECT NOT FOUND";
        return;
    }

    try {

        if (typeof window.stopPlayback === "function") {
            window.stopPlayback();
        }

        tracks = JSON.parse(
            JSON.stringify(project.tracks || [])
        );

        nextTrackId = project.nextTrackId || 1;

        currentProjectId = project.id;

        projectNameInput.value =
            project.name || "Untitled Project";

        bpmInput.value = project.bpm || 120;

        timeSignature.value =
            project.timeSignature || "4/4";

        selectedTrackId =
            tracks.some(t => t.id === project.selectedTrackId)
                ? project.selectedTrackId
                : (tracks.length ? tracks[0].id : null);

        localStorage.setItem(
            CURRENT_PROJECT_KEY,
            currentProjectId
        );

        // Restore arrangement editor state.
        if (typeof window.setArrangementProjectState === "function") {

            window.setArrangementProjectState(
                project.arrangementState || {}
            );

        }

        renderTracks();

        updateProjectInfo();

        const selectedTrack = tracks.find(
            track => track.id === selectedTrackId
        );

        if (selectedTrack) {
            renderEditor(selectedTrack);
        } else {
            resetEditor();
        }

        closeProjectPicker();

        statusText.textContent = "PROJECT LOADED";

    } catch (error) {

        console.error("Project loading failed:", error);

        statusText.textContent = "LOAD ERROR";
    }
}


// --------------------------------------------
// NEW FILE
// --------------------------------------------

document.getElementById("newProjectBtn")
    .addEventListener("click", createNewProject);


function createNewProject() {

    if (typeof window.stopPlayback === "function") {
        window.stopPlayback();
    }

    tracks = [];

    nextTrackId = 1;

    selectedTrackId = null;

    currentProjectId = null;

    projectNameInput.value = "Untitled Project";

    bpmInput.value = 120;

    timeSignature.value = "4/4";

    if (typeof window.setArrangementProjectState === "function") {
        window.setArrangementProjectState({
            zoom: 14,
            nextClipId: 1,
            selectedClipId: null
        });
    }

    renderTracks();

    resetEditor();

    updateProjectInfo();

    localStorage.removeItem(CURRENT_PROJECT_KEY);

    statusText.textContent = "NEW PROJECT CREATED";
}


// --------------------------------------------
// EXPORT PROJECT
// --------------------------------------------

document.getElementById("exportBtn")
    .addEventListener("click", exportProjectFile);


function exportProjectFile() {

    const project = createProjectSnapshot();

    const blob = new Blob(
        [JSON.stringify(project, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    const safeName = (project.name || "beatmaker-project")
        .replace(/[<>:"/\\|?*]/g, "-");

    link.download = safeName + ".json";

    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    statusText.textContent = "PROJECT FILE EXPORTED";
}
function exportProjectFile() {
    const project = {
        name: document.getElementById("projectName").value,
        bpm: bpmInput.value,
        timeSignature: timeSignature.value,
        tracks,
        nextTrackId
    };

    const blob = new Blob(
        [JSON.stringify(project, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = (project.name || "beatmaker-project") + ".json";
    link.click();

    URL.revokeObjectURL(url);
    statusText.textContent = "PROJECT FILE EXPORTED";
}
// ============================================
// BEAT SPACE — MULTI-TRACK AUDIO ENGINE
// ============================================

let activeNodes = new Set();
let schedulerTimer = null;
let nextStepTime = 0;
let currentStep = 0;
let playbackGeneration = 0;

const STEPS_PER_BAR = 16;
const LOOKAHEAD = 0.12;
const SCHEDULER_INTERVAL = 25;


// --------------------------------------------
// AUDIO CONTEXT
// --------------------------------------------

function getAudioContext() {
    if (!audioContext) {
        audioContext = new (
            window.AudioContext ||
            window.webkitAudioContext
        )();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    return audioContext;
}

// ============================================
// SHARED MASTER AUDIO BUS
// ============================================

let beatMasterBus = null;

function getBeatMasterBus() {
    const ctx = getAudioContext();

    if (!beatMasterBus) {
        beatMasterBus = ctx.createGain();
        beatMasterBus.gain.value = 1;
        beatMasterBus.connect(ctx.destination);
    }

    return beatMasterBus;
}
// --------------------------------------------
// NODE MANAGEMENT
// --------------------------------------------

function registerNode(node) {
    activeNodes.add(node);

    node.onended = () => {
        activeNodes.delete(node);
    };

    return node;
}


function stopAllSounds() {
    activeNodes.forEach(node => {
        try {
            node.stop();
        } catch (error) {}
    });

    activeNodes.clear();
}


// --------------------------------------------
// OSCILLATOR SOUND
// --------------------------------------------

function synthNote(
    frequency,
    time,
    duration,
    waveform = "triangle",
    volume = 0.12,
    filterFrequency = 5000
) {
    const ctx = getAudioContext();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = waveform;
    osc.frequency.setValueAtTime(frequency, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(filterFrequency, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(
        volume,
        time + 0.015
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        time + duration
    );

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(getBeatMasterBus());

    registerNode(osc);

    osc.start(time);
    osc.stop(time + duration + 0.03);
}


// --------------------------------------------
// NOISE GENERATOR
// --------------------------------------------

function noiseSound(time, duration, volume, frequency) {
    const ctx = getAudioContext();

    const length = Math.max(
        1,
        Math.floor(ctx.sampleRate * duration)
    );

    const buffer = ctx.createBuffer(
        1,
        length,
        ctx.sampleRate
    );

    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    source.buffer = buffer;

    filter.type = "highpass";
    filter.frequency.setValueAtTime(frequency, time);

    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        time + duration
    );

    source.connect(filter);
    filter.connect(gain);
    gain.connect(getBeatMasterBus());

    registerNode(source);

    source.start(time);
    source.stop(time + duration);
}


// ============================================
// DRUM ENGINE — INDIVIDUAL SOUND PROFILES
// ============================================

function drumNoise(time, duration, volume, filterType, frequency) {
    const ctx = getAudioContext();

    const buffer = ctx.createBuffer(
        1,
        Math.floor(ctx.sampleRate * duration),
        ctx.sampleRate
    );

    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    source.buffer = buffer;

    filter.type = filterType;
    filter.frequency.setValueAtTime(frequency, time);

    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        time + duration
    );

    source.connect(filter);
    filter.connect(gain);
    gain.connect(getBeatMasterBus());

    registerNode(source);

    source.start(time);
    source.stop(time + duration);
}


// 808 — deep electronic kick
function kick808(time) {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(130, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.35);

    gain.gain.setValueAtTime(0.9, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.65);

    osc.connect(gain);
    gain.connect(getBeatMasterBus());

    registerNode(osc);

    osc.start(time);
    osc.stop(time + 0.7);
}


// 909 — punchy electronic kick
function kick909(time) {
    kickSound(time, 48);
    drumNoise(time, 0.025, 0.12, "highpass", 2500);
}


// Acoustic-style kick
function acousticKick(time) {
    kickSound(time, 55);
    drumNoise(time, 0.045, 0.09, "lowpass", 500);
}


// 808 snare
function snare808(time) {
    drumNoise(time, 0.17, 0.28, "bandpass", 1800);
    synthNote(185, time, 0.12, "triangle", 0.12, 900);
}


// 909 snare
function snare909(time) {
    drumNoise(time, 0.22, 0.4, "highpass", 1400);
    synthNote(200, time, 0.09, "triangle", 0.18, 1200);
}


// Acoustic-style snare
function acousticSnare(time) {
    drumNoise(time, 0.24, 0.32, "bandpass", 2200);
    synthNote(160, time, 0.13, "triangle", 0.2, 900);
}


// Hi-hats
function closedHat(time) {
    drumNoise(time, 0.045, 0.16, "highpass", 7500);
}

function openHat(time) {
    drumNoise(time, 0.3, 0.15, "highpass", 6500);
}


// Clap
function drumClap(time) {
    drumNoise(time, 0.12, 0.25, "bandpass", 1800);
    drumNoise(time + 0.018, 0.1, 0.2, "bandpass", 2400);
    drumNoise(time + 0.035, 0.09, 0.16, "bandpass", 3000);
}


// General kick retained for other instruments
function kickSound(time, pitch = 45) {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(140, time);
    osc.frequency.exponentialRampToValueAtTime(pitch, time + 0.16);

    gain.gain.setValueAtTime(0.75, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.28);

    osc.connect(gain);
    gain.connect(getBeatMasterBus());

    registerNode(osc);

    osc.start(time);
    osc.stop(time + 0.3);
}


// General snare
function snareSound(time) {
    drumNoise(time, 0.19, 0.35, "highpass", 1100);
    synthNote(180, time, 0.12, "triangle", 0.16, 1000);
}


// General hi-hat
function hatSound(time) {
    closedHat(time);
}


// Tom
function tomSound(time, frequency = 120) {
    synthNote(time ? frequency : 120, time, 0.22, "sine", 0.35, 1000);
}


// ============================================
// DRUM KIT VARIATIONS
// ============================================

function playDrumKitStep(track, time, step) {

    const kit = track.name.toLowerCase();

    let kick = kick808;
    let snare = snare808;
    let hat = closedHat;

    if (kit.includes("909")) {
        kick = kick909;
        snare = snare909;
    }

    else if (kit.includes("acoustic")) {
        kick = acousticKick;
        snare = acousticSnare;
    }

    else if (kit.includes("vintage")) {
        kick = acousticKick;
        snare = acousticSnare;
    }

    else if (kit.includes("boom bap")) {
        kick = acousticKick;
        snare = acousticSnare;
    }

    else if (kit.includes("trap")) {
        kick = kick808;
        snare = snare808;
    }

    // One-bar repeating rhythm
    if (step === 0 || step === 8) {
        kick(time);
    }

    if (step === 4 || step === 12) {
        snare(time);
    }

    if (step % 2 === 0) {
        hat(time);
    }

    if (kit.includes("trap") && step === 14) {
        openHat(time);
    }

    if (kit.includes("boom bap") && step === 10) {
        drumClap(time);
    }
}

// ============================================
// BEAT SPACE — INSTRUMENT IDENTITY ENGINE
// ============================================

const instrumentProfiles = {

    // KEYS
    "grand piano":       ["keys", "triangle", 1.00, 4200, 0.45],
    "upright piano":     ["keys", "triangle", 0.85, 2600, 0.32],
    "electric piano":    ["keys", "sine", 0.80, 3200, 0.55],
    "rhodes":            ["keys", "sine", 0.90, 2200, 0.65],
    "synth piano":       ["keys", "square", 0.65, 3500, 0.35],
    "classic harmonium": ["reed", "sawtooth", 0.65, 1800, 0.8],
    "warm harmonium":    ["reed", "triangle", 0.75, 1300, 1.0],
    "drone":             ["drone", "sawtooth", 0.45, 900, 2.0],

    // GUITARS
    "acoustic guitar":  ["plucked", "triangle", 0.85, 3000, 0.22],
    "electric guitar":  ["plucked", "sawtooth", 0.65, 2400, 0.4],
    "clean guitar":     ["plucked", "sine", 0.8, 3500, 0.3],
    "muted guitar":     ["plucked", "triangle", 0.55, 1500, 0.12],
    "ambient guitar":   ["ambient", "sine", 0.45, 1800, 1.4],

    // BASS
    "bass guitar":      ["bass", "triangle", 0.85, 500, 0.35],
    "synth bass":       ["bass", "sawtooth", 0.8, 650, 0.3],
    "808 bass":         ["bass", "sine", 1.0, 250, 0.65],
    "electric bass":    ["bass", "square", 0.75, 550, 0.3],
    "upright bass":     ["bass", "triangle", 0.7, 800, 0.45],

    // FLUTES
    "soft bansuri":       ["flute", "sine", 0.55, 1300, 0.8],
    "classical bansuri":  ["flute", "sine", 0.75, 2200, 0.65],
    "breathy bansuri":    ["flute", "triangle", 0.5, 1000, 0.9],
    "andean pan flute":   ["flute", "sine", 0.7, 1700, 0.5],
    "soft pan flute":     ["flute", "sine", 0.5, 1100, 0.9],
    "airy flute":         ["flute", "triangle", 0.55, 1500, 0.7],
    "soft shakuhachi":    ["flute", "sine", 0.45, 900, 1.0],
    "traditional":        ["flute", "triangle", 0.7, 1800, 0.6],
    "breathy":            ["flute", "sine", 0.4, 850, 1.1],

    // INDIAN STRINGS
    "classic sitar":       ["plucked", "sawtooth", 0.65, 2400, 0.55],
    "soft sitar":          ["plucked", "triangle", 0.55, 1700, 0.8],
    "processed sitar":     ["synth", "sawtooth", 0.7, 3000, 0.45],
    "classic sarod":       ["plucked", "triangle", 0.75, 1900, 0.35],
    "warm sarod":          ["plucked", "sine", 0.65, 1300, 0.55],
    "classic veena":       ["plucked", "triangle", 0.8, 2100, 0.5],
    "warm veena":          ["plucked", "sine", 0.6, 1400, 0.75],
    "classic sarangi":     ["strings", "sawtooth", 0.5, 1200, 1.0],
    "soft sarangi":        ["strings", "triangle", 0.4, 900, 1.2],
    "classic santoor":     ["plucked", "sine", 0.8, 4000, 0.2],
    "soft santoor":        ["plucked", "triangle", 0.55, 2400, 0.4],
    "ambient santoor":     ["ambient", "sine", 0.4, 1800, 1.5],

    // SYNTHS
    "analog synth":       ["synth", "sawtooth", 0.7, 3000, 0.4],
    "fm synth":           ["synth", "sine", 0.8, 4500, 0.25],
    "lead synth":         ["synth", "square", 0.75, 3500, 0.3],
    "pad synth":          ["ambient", "sawtooth", 0.35, 1600, 2.0],
    "sub synth":          ["bass", "sine", 0.9, 300, 0.6],
    "modular drone":      ["drone", "sawtooth", 0.4, 1200, 2.5],
    "modular lead":       ["synth", "square", 0.8, 4000, 0.25],
    "modular bass":       ["bass", "sawtooth", 0.8, 500, 0.35],
    "wavetable lead":     ["synth", "sawtooth", 0.85, 5000, 0.2],
    "wavetable pad":      ["ambient", "triangle", 0.4, 1800, 1.8],
    "vector synth":       ["synth", "triangle", 0.7, 3200, 0.6],

    // EXPERIMENTAL
    "classic theremin":   ["flute", "sine", 0.7, 2500, 1.1],
    "soft theremin":      ["ambient", "sine", 0.4, 1400, 1.5],
    "granular pad":       ["ambient", "triangle", 0.35, 1800, 2.0],
    "granular texture":   ["ambient", "sawtooth", 0.3, 2400, 1.6],
    "granular vocal":     ["ambient", "sine", 0.4, 2000, 1.3]
};


// Unique deterministic variation for unlisted instruments.
function profileHash(name) {
    let hash = 0;

    for (let i = 0; i < name.length; i++) {
        hash = (hash * 31 + name.charCodeAt(i)) | 0;
    }

    return Math.abs(hash);
}


function getInstrumentProfile(track) {
    const name = track.name.toLowerCase().trim();

    if (instrumentProfiles[name]) {
        const p = instrumentProfiles[name];

        return {
            family: p[0],
            waveform: p[1],
            volume: p[2],
            filter: p[3],
            duration: p[4]
        };
    }

    const hash = profileHash(name);

    const families = [
        "plucked",
        "flute",
        "strings",
        "reed",
        "keys",
        "synth"
    ];

    const waveforms = [
        "sine",
        "triangle",
        "sawtooth",
        "square"
    ];

    return {
        family: families[hash % families.length],
        waveform: waveforms[(hash >> 2) % waveforms.length],
        volume: 0.45 + (hash % 40) / 100,
        filter: 900 + (hash % 3500),
        duration: 0.2 + (hash % 100) / 100
    };
}


// --------------------------------------------
// INDIVIDUAL INSTRUMENT PLAYBACK
// --------------------------------------------

function playInstrument(track, time, step) {

    const profile = getInstrumentProfile(track);

    const notes = [
        261.63,
        293.66,
        329.63,
        392.00,
        440.00,
        493.88,
        523.25,
        392.00
    ];

    const note = notes[
        (step + track.id) % notes.length
    ];

    const frequency = note * (
        profile.family === "bass" ? 0.25 :
        profile.family === "flute" ? 2 :
        1
    );

    switch (profile.family) {

        case "bass":
            if (step % 4 === 0 || step % 4 === 2) {
                synthNote(
                    frequency,
                    time,
                    profile.duration,
                    profile.waveform,
                    profile.volume * 0.25,
                    profile.filter
                );
            }
            break;

        case "keys":
        case "plucked":
            if (step % 4 === 0 || step % 4 === 2) {
                synthNote(
                    frequency,
                    time,
                    profile.duration,
                    profile.waveform,
                    profile.volume * 0.16,
                    profile.filter
                );
            }
            break;

        case "flute":
        case "reed":
            if (step % 4 === 0) {
                synthNote(
                    frequency,
                    time,
                    profile.duration,
                    profile.waveform,
                    profile.volume * 0.12,
                    profile.filter
                );
            }
            break;

        case "strings":
            if (step % 8 === 0) {
                synthNote(
                    frequency,
                    time,
                    profile.duration,
                    profile.waveform,
                    profile.volume * 0.10,
                    profile.filter
                );
            }
            break;

        case "ambient":
        case "drone":
            if (step === 0) {
                synthNote(
                    frequency,
                    time,
                    profile.duration,
                    profile.waveform,
                    profile.volume * 0.10,
                    profile.filter
                );
            }
            break;

        case "synth":
            if (step % 2 === 0) {
                synthNote(
                    frequency,
                    time,
                    profile.duration,
                    profile.waveform,
                    profile.volume * 0.12,
                    profile.filter
                );
            }
            break;
    }
}


// --------------------------------------------
// INSTRUMENT FAMILY DETECTION
// --------------------------------------------

function getInstrumentFamily(track) {
    return getInstrumentProfile(track).family;
}
// --------------------------------------------
// INSTRUMENT PREVIEWS
// --------------------------------------------

function playInstrument(track, time, step) {
    const family = getInstrumentFamily(track);

    const notes = [
        261.63,
        293.66,
        329.63,
        392.00,
        440.00,
        392.00,
        329.63,
        293.66
    ];

    const note = notes[
        (step + track.id) % notes.length
    ];

    switch (family) {

case "drums":
    playDrumKitStep(track, time, step);
    break;
        case "percussion":
            if (step % 4 === 0) {
                clapSound(time);
            }

            if (step % 2 === 0) {
                hatSound(time);
            }
            break;


        case "handdrums":
            if (step % 4 === 0) {
                tomSound(time, 100 + (track.id % 4) * 25);
            }

            if (step % 4 === 2) {
                tomSound(time, 220);
            }
            break;


        case "bass":
            if (step % 4 === 0 || step % 4 === 2) {
                synthNote(
                    65 + (track.id % 4) * 12,
                    time,
                    0.28,
                    "sawtooth",
                    0.18,
                    450
                );
            }
            break;


        case "keys":
            if (step % 4 === 0) {
                synthNote(
                    note,
                    time,
                    0.45,
                    "triangle",
                    0.13,
                    3500
                );

                synthNote(
                    note * 2,
                    time,
                    0.35,
                    "sine",
                    0.035,
                    5000
                );
            }
            break;


        case "plucked":
            if (step % 4 === 0 || step % 4 === 2) {
                synthNote(
                    note * 1.5,
                    time,
                    0.24,
                    "triangle",
                    0.15,
                    2800
                );
            }
            break;


        case "flute":
            if (step % 4 === 0) {
                synthNote(
                    note * 2,
                    time,
                    0.38,
                    "sine",
                    0.11,
                    1800
                );
            }
            break;


        case "strings":
            if (step % 8 === 0) {
                synthNote(
                    note,
                    time,
                    0.75,
                    "sawtooth",
                    0.055,
                    1200
                );
            }
            break;


        case "reed":
            if (step % 4 === 0) {
                synthNote(
                    note,
                    time,
                    0.4,
                    "square",
                    0.07,
                    2200
                );
            }
            break;


        case "synth":
            if (step % 2 === 0) {
                synthNote(
                    note,
                    time,
                    0.3,
                    "sawtooth",
                    0.075,
                    3000
                );
            }
            break;
    }
}


// --------------------------------------------
// PREVIEW BUTTON ENGINE
// --------------------------------------------

function previewInstrumentSound(instrumentName = "") {
    stopPlayback();

    const temporaryTrack = {
        id: 1,
        name: instrumentName,
        instrument: instrumentName
    };

    const ctx = getAudioContext();

    playInstrument(
        temporaryTrack,
        ctx.currentTime + 0.03,
        0
    );

    statusText.textContent =
        "PREVIEWING: " + instrumentName.toUpperCase();
}


// --------------------------------------------
// TRACK FILTERING
// --------------------------------------------

function getAudibleTracks() {
    const soloTracks = tracks.filter(
        track => track.solo
    );

    if (soloTracks.length > 0) {
        return soloTracks.filter(
            track => !track.muted
        );
    }

    return tracks.filter(
        track => !track.muted
    );
}


// --------------------------------------------
// PLAYBACK SCHEDULER
// --------------------------------------------

function scheduleStep(step, time, generation) {
    if (generation !== playbackGeneration) return;

    const audibleTracks = getAudibleTracks();

    audibleTracks.forEach(track => {
        playInstrument(track, time, step);
    });
}


function scheduler() {
    if (!playing) return;

    const ctx = getAudioContext();

    const bpm = Math.max(
        40,
        Math.min(300, Number(bpmInput.value) || 120)
    );

    const stepDuration = 60 / bpm / 4;

    while (
        nextStepTime <
        ctx.currentTime + LOOKAHEAD
    ) {
        scheduleStep(
            currentStep,
            nextStepTime,
            playbackGeneration
        );

        nextStepTime += stepDuration;

        currentStep = (
            currentStep + 1
        ) % STEPS_PER_BAR;
    }
}


// --------------------------------------------
// START PLAYBACK
// --------------------------------------------

async function startPlayback() {
    if (playing) return;

    if (tracks.length === 0) {
        statusText.textContent = "ADD A TRACK FIRST";
        return;
    }

    const ctx = getAudioContext();

    await ctx.resume();

    playbackGeneration++;

    currentStep = 0;
    nextStepTime = ctx.currentTime + 0.08;

    playing = true;

    statusText.textContent = "PLAYING";

    scheduler();

    schedulerTimer = setInterval(
        scheduler,
        SCHEDULER_INTERVAL
    );
}


// --------------------------------------------
// STOP PLAYBACK
// --------------------------------------------

function stopPlayback() {
    playing = false;

    playbackGeneration++;

    if (schedulerTimer !== null) {
        clearInterval(schedulerTimer);
        schedulerTimer = null;
    }

    stopAllSounds();

    statusText.textContent = "READY";
}


// --------------------------------------------
// PLAY / STOP BUTTONS
// --------------------------------------------

document.getElementById("playBtn")
    .addEventListener("click", startPlayback);

document.getElementById("stopBtn")
    .addEventListener("click", stopPlayback);


// --------------------------------------------
// INITIALISE
// --------------------------------------------

updateProjectInfo();
renderTracks();
// ============================================
// BEAT SPACE → PRODUCTION STUDIO AUDIO EXPORT
// ============================================

window.getBeatTracks = () => tracks;
window.getBeatBpm = () => Number(bpmInput.value) || 120;
window.getBeatProjectName = () =>
    document.getElementById("projectName")?.value || "Beat Space Beat";


(function initBeatAudioExporter() {

    const topActions = document.querySelector(".top-actions");

    if (!topActions) {
        console.error("Beat Space toolbar not found.");
        return;
    }

    if (document.getElementById("exportBeatAudioBtn")) return;

    const button = document.createElement("button");

    button.id = "exportBeatAudioBtn";
    button.className = "top-btn";
    button.textContent = "EXPORT BEAT AUDIO";

    topActions.appendChild(button);

    function openAudioDatabase() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(
                "ishantProductionAudioDB",
                1
            );

            request.onupgradeneeded = () => {
                const db = request.result;

                if (!db.objectStoreNames.contains("audio")) {
                    db.createObjectStore("audio");
                }
            };

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    button.addEventListener("click", async () => {

        if (!window.MediaRecorder) {
            alert("Audio recording is not supported in this browser.");
            return;
        }

        if (
            typeof window.startPlayback !== "function" ||
            typeof window.stopPlayback !== "function"
        ) {
            alert("Arrangement engine has not loaded. Refresh Beat Space.");
            return;
        }

        const beatTracks = window.getBeatTracks();

        if (!beatTracks || !beatTracks.length) {
            alert("Add instruments to your beat first.");
            return;
        }

        const bpm = window.getBeatBpm();

        const lastStep = Math.max(
            64,
            ...beatTracks.flatMap(track =>
                (track.clips || []).map(clip =>
                    Number(clip.startStep || 0) +
                    Number(clip.lengthSteps || 0)
                )
            )
        );

        const duration = (lastStep * 60 / bpm / 4) + 0.5;

        const originalText = button.textContent;

        button.disabled = true;
        button.textContent = "RECORDING...";

        let recorder;
        let captureDestination;

        try {

            const ctx = getAudioContext();

            await ctx.resume();

            const master = getBeatMasterBus();

            captureDestination = ctx.createMediaStreamDestination();

            master.connect(captureDestination);

            const mimeType =
                MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
                    ? "audio/webm;codecs=opus"
                    : "audio/webm";

            recorder = new MediaRecorder(
                captureDestination.stream,
                { mimeType }
            );

            const chunks = [];

            recorder.ondataavailable = event => {
                if (event.data && event.data.size > 0) {
                    chunks.push(event.data);
                }
            };

            const finished = new Promise((resolve, reject) => {
                recorder.onstop = () => resolve();
                recorder.onerror = event => reject(event.error);
            });

            recorder.start(250);

            await window.startPlayback();

            await new Promise(resolve =>
                setTimeout(resolve, duration * 1000)
            );

            window.stopPlayback();

            if (recorder.state !== "inactive") {
                recorder.stop();
            }

            await finished;

            const blob = new Blob(chunks, {
                type: mimeType
            });

            if (!blob.size) {
                throw new Error("The recording was empty.");
            }

            const db = await openAudioDatabase();

            const audioId =
                "beat_audio_" +
                Date.now() +
                "_" +
                Math.random().toString(36).slice(2, 7);

            await new Promise((resolve, reject) => {

                const tx = db.transaction("audio", "readwrite");

                tx.objectStore("audio").put(blob, audioId);

                tx.oncomplete = resolve;
                tx.onerror = () => reject(tx.error);

            });

            const metadata = {
                id: audioId,
                name: window.getBeatProjectName(),
                mimeType,
                bpm,
                createdAt: new Date().toISOString()
            };

            localStorage.setItem(
                "ishantBeatAudioLatest",
                JSON.stringify(metadata)
            );

            const downloadUrl = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = downloadUrl;
            link.download =
                window.getBeatProjectName().replace(/[^\w-]+/g, "_") +
                ".webm";

            link.click();

            setTimeout(() => URL.revokeObjectURL(downloadUrl), 3000);

            db.close();

            button.textContent = "AUDIO EXPORTED";

            alert(
                "Beat audio exported successfully.\n\n" +
                "Now open Production Studio and connect this Beat Space project."
            );

        } catch (error) {

            console.error("Beat audio export failed:", error);

            if (recorder && recorder.state !== "inactive") {
                recorder.stop();
            }

            if (typeof window.stopPlayback === "function") {
                window.stopPlayback();
            }

            alert("Audio export failed: " + error.message);

        } finally {

            if (captureDestination) {
                try {
                    getBeatMasterBus().disconnect(captureDestination);
                } catch (error) {}
            }

            button.disabled = false;

            if (button.textContent !== "AUDIO EXPORTED") {
                button.textContent = originalText;
            }
        }

    });

})();
