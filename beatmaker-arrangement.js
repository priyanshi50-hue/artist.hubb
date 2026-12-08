/* ============================================
   BEAT SPACE — ARRANGEMENT EDITOR
   Rebuilt version
   Movable clips + resizing + track reordering
   + precise positioning + arrangement playback
============================================ */

(() => {
    "use strict";

    /* ---------- CONFIGURATION ---------- */

    const STEPS_PER_BAR = 16;
    const INITIAL_BARS = 8;
    const DEFAULT_CLIP_LENGTH = 16;
    const STEP_WIDTH = 14;

    let zoom = STEP_WIDTH;

    let dragState = null;
    let trackReorderState = null;

    let arrangementTimer = null;
    let arrangementNextTime = 0;
    let arrangementStep = 0;
    let arrangementGeneration = 0;

    let selectedClipId = null;
    let nextClipId = 1;

    /* ---------- STYLES ---------- */

    const style = document.createElement("style");

    style.textContent = `
        .timeline-wrapper {
            overflow: hidden;
        }

        .timeline-ruler {
            position: relative;
            min-width: 100%;
            height: 38px;
            display: flex;
            margin-left: 210px;
            overflow: visible;
            will-change: transform;
        }

        .timeline-top {
            overflow: hidden;
        }

        .track-area {
            overflow: auto;
            position: relative;
        }

        .track-row {
            min-width: max-content;
            display: flex;
        }

        .track-info {
            position: sticky;
            left: 0;
            z-index: 5;
            flex: 0 0 210px;
            background: #17151b;
            cursor: grab;
            user-select: none;
        }

        .track-info:active {
            cursor: grabbing;
        }

        .track-lane {
            position: relative;
            flex: 0 0 auto;
            min-width: 100%;
            height: 75px;
            background-color: #17151b;

            background-image:
                repeating-linear-gradient(
                    to right,
                    rgba(255,255,255,.10) 0,
                    rgba(255,255,255,.10) 1px,
                    transparent 1px,
                    transparent var(--step-width)
                ),
                repeating-linear-gradient(
                    to right,
                    rgba(255,255,255,.16) 0,
                    rgba(255,255,255,.16) 1px,
                    transparent 1px,
                    transparent calc(var(--step-width) * 4)
                );
        }

        .track-clip {
            position: absolute;
            top: 12px;
            height: 50px;
            min-width: 14px;
            border-radius: 5px;
            opacity: .88;
            cursor: grab;
            box-sizing: border-box;
            border: 1px solid rgba(255,255,255,.25);
            display: flex;
            align-items: center;
            overflow: hidden;
            user-select: none;
            touch-action: none;
        }

        .track-clip:hover {
            opacity: 1;
            filter: brightness(1.12);
        }

        .track-clip.selected {
            outline: 2px solid white;
            outline-offset: 2px;
            z-index: 3;
        }

        .track-clip-label {
            font-size: 10px;
            font-weight: 700;
            color: #17151b;
            padding: 0 9px;
            white-space: nowrap;
            pointer-events: none;
            overflow: hidden;
        }

        .clip-handle {
            position: absolute;
            top: 0;
            width: 8px;
            height: 100%;
            background: rgba(0,0,0,.25);
            cursor: ew-resize;
            z-index: 2;
        }

        .clip-handle.left {
            left: 0;
        }

        .clip-handle.right {
            right: 0;
        }

        .arrangement-toolbar {
            display: flex;
            align-items: center;
            gap: 9px;
            padding: 9px 12px;
            background: #17151b;
            border-bottom: 1px solid #302a35;
        }

        .arrangement-toolbar button,
        .clip-editor button {
            background: #29232f;
            color: #eee;
            border: 1px solid #494052;
            border-radius: 5px;
            padding: 6px 11px;
            cursor: pointer;
        }

        .arrangement-toolbar button:hover,
        .clip-editor button:hover {
            background: #45354e;
        }

        .arrangement-toolbar span {
            color: #aaa;
            font-size: 12px;
        }

        .clip-editor {
            padding: 15px;
            display: grid;
            grid-template-columns: repeat(2, minmax(120px, 1fr));
            gap: 12px;
        }

        .clip-editor label {
            display: flex;
            flex-direction: column;
            gap: 6px;
            color: #aaa;
            font-size: 11px;
        }

        .clip-editor input {
            background: #211d26;
            border: 1px solid #494052;
            color: white;
            border-radius: 5px;
            padding: 9px;
            width: 100%;
            box-sizing: border-box;
        }

        .clip-editor .clip-actions {
            grid-column: 1 / -1;
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
        }

        .clip-editor .clip-position {
            grid-column: 1 / -1;
            color: #aaa;
            font-size: 11px;
        }

        .track-playhead {
            position: absolute;
            top: 0;
            bottom: 0;
            width: 2px;
            background: #ff5d77;
            z-index: 10;
            pointer-events: none;
            box-shadow: 0 0 8px #ff5d77;
        }

        .track-row.reordering {
            opacity: .55;
        }

        @media (max-width: 700px) {
            .clip-editor {
                grid-template-columns: 1fr;
            }
        }
    `;

    document.head.appendChild(style);

    /* ---------- DOM REFERENCES ---------- */

    const trackArea = document.getElementById("trackArea");
    const emptyState = document.getElementById("emptyState");
    const editorContent = document.getElementById("editorContent");
    const editorTitle = document.getElementById("editorTitle");
    const editorSubtitle = document.getElementById("editorSubtitle");
    const statusText = document.getElementById("statusText");

    if (!trackArea) {
        console.error("Beat Space: trackArea was not found.");
        return;
    }

    /* ---------- IDENTIFIERS ---------- */

    function makeId() {
        return "clip-" + nextClipId++;
    }

    /* ---------- CLIP DATA ---------- */

    function ensureClipData() {
        tracks.forEach(track => {
            if (!Array.isArray(track.clips)) {
                track.clips = [];
            }

            track.clips.forEach(clip => {
                if (!clip.id) {
                    clip.id = makeId();
                }

                if (!Number.isFinite(clip.startStep)) {
                    const oldLeft = Number(clip.left) || 0;

                    clip.startStep = Math.max(
                        0,
                        Math.round(
                            oldLeft / 100 *
                            INITIAL_BARS *
                            STEPS_PER_BAR
                        )
                    );
                }

                if (!Number.isFinite(clip.lengthSteps)) {
                    const oldWidth = Number(clip.width);

                    clip.lengthSteps = Number.isFinite(oldWidth)
                        ? Math.max(
                            1,
                            Math.round(
                                oldWidth / 100 *
                                INITIAL_BARS *
                                STEPS_PER_BAR
                            )
                        )
                        : DEFAULT_CLIP_LENGTH;
                }
            });
        });
    }

    function getTrack(id) {
        return tracks.find(
            track => String(track.id) === String(id)
        );
    }

    function getClip(id) {
        for (const track of tracks) {
            const clip = track.clips.find(
                item => item.id === id
            );

            if (clip) {
                return { track, clip };
            }
        }

        return null;
    }

    function getTotalSteps() {
        let end = INITIAL_BARS * STEPS_PER_BAR;

        tracks.forEach(track => {
            track.clips.forEach(clip => {
                end = Math.max(
                    end,
                    clip.startStep + clip.lengthSteps
                );
            });
        });

        return end;
    }

    /* ---------- TIMELINE WIDTH ---------- */

    function updateTimelineWidth() {
        const totalWidth = getTotalSteps() * zoom;

        document.documentElement.style.setProperty(
            "--step-width",
            zoom + "px"
        );

        document.querySelectorAll(".track-lane").forEach(lane => {
            lane.style.width = totalWidth + "px";
            lane.style.minWidth = totalWidth + "px";
        });

        const ruler = document.querySelector(".timeline-ruler");

        if (ruler) {
            ruler.style.width = totalWidth + "px";
        }
    }

    function getStepFromPointer(event, lane) {
        const rect = lane.getBoundingClientRect();

        const position =
            event.clientX - rect.left + trackArea.scrollLeft;

        return Math.max(
            0,
            Math.round(position / zoom)
        );
    }

    /* ---------- CLIP CREATION ---------- */

    function addClip(
        track,
        startStep = 0,
        length = DEFAULT_CLIP_LENGTH
    ) {
        const clip = {
            id: makeId(),
            startStep: Math.max(0, startStep),
            lengthSteps: Math.max(1, length)
        };

        track.clips.push(clip);

        selectedTrackId = track.id;
        selectedClipId = clip.id;

        renderTracks();
        renderClipEditor(track, clip);
    }

    /* ---------- TRACK CREATION ---------- */

    window.addTrack = function(instrument, variant) {
        const track = {
            id: nextTrackId++,
            name: variant,
            instrument: instrument.name,
            category: instrument.category,
            tier: instrument.tier,
            color: trackColors[
                tracks.length % trackColors.length
            ],
            muted: false,
            solo: false,
            clips: []
        };

        tracks.push(track);

        addClip(track, 0, DEFAULT_CLIP_LENGTH);

        renderTracks();
        renderEditor(track);
        updateProjectInfo();

        closeLibrary();
    };

    /* ---------- TRACK RENDERING ---------- */

    window.renderTracks = function() {
        ensureClipData();

        emptyState.style.display =
            tracks.length === 0 ? "flex" : "none";

        trackArea.querySelectorAll(".track-row").forEach(
            row => row.remove()
        );

        tracks.forEach(track => {
            const row = document.createElement("div");

            row.className = "track-row";
            row.dataset.trackId = track.id;

            /* TRACK INFORMATION */

            const info = document.createElement("div");

            info.className = "track-info";
            info.draggable = false;
            info.title = "Drag to reorder instrument";
            info.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;

    if (event.target.closest(".track-controls")) return;

    trackReorderState = {
        trackId: track.id,
        startX: event.clientX,
        startY: event.clientY,
        dragging: false,
        pointerId: event.pointerId
    };

    info.setPointerCapture(event.pointerId);
});
info.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    if (event.target.closest(".track-controls")) return;

    trackReorderState = {
        trackId: track.id,
        startX: event.clientX,
        startY: event.clientY,
        dragging: false
    };
});
            /* TRACK LABELS AND CONTROLS */

            info.innerHTML = `
                <div class="track-color"
                    style="background:${escapeHTML(track.color)}">
                </div>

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
            `;

            /* TRACK LANE */

            const lane = document.createElement("div");

            lane.className = "track-lane";
            lane.dataset.id = track.id;

            /* RENDER CLIPS */

            track.clips.forEach(clip => {
                const element = document.createElement("div");

                element.className = "track-clip";

                if (clip.id === selectedClipId) {
                    element.classList.add("selected");
                }

                element.dataset.clipId = clip.id;

                element.style.left =
                    clip.startStep * zoom + "px";

                element.style.width =
                    clip.lengthSteps * zoom + "px";

                element.style.background = track.color;

                element.innerHTML = `
                    <span class="clip-handle left"></span>

                    <span class="track-clip-label">
                        ${escapeHTML(track.name)}
                    </span>

                    <span class="clip-handle right"></span>
                `;

                /* CLIP SELECTION AND DRAG START */

                element.addEventListener("pointerdown", event => {
                    if (event.button !== 0) return;

                    event.preventDefault();
                    event.stopPropagation();

                    const handle = event.target.closest(
                        ".clip-handle"
                    );

                    selectedClipId = clip.id;
                    selectedTrackId = track.id;

                    dragState = {
                        clipId: clip.id,
                        startX: event.clientX,
                        originalStart: clip.startStep,
                        originalLength: clip.lengthSteps,

                        mode: handle
                            ? handle.classList.contains("left")
                                ? "left"
                                : "right"
                            : "move"
                    };

                    element.setPointerCapture(event.pointerId);

                    renderClipEditor(track, clip);
                });

                /* DOUBLE-CLICK CLIP */

                element.addEventListener("dblclick", event => {
                    event.stopPropagation();

                    selectedClipId = clip.id;
                    selectedTrackId = track.id;

                    renderClipEditor(track, clip);
                    renderTracks();
                });

                lane.appendChild(element);
            });

            /* DOUBLE-CLICK EMPTY LANE TO ADD CLIP */

            lane.addEventListener("dblclick", event => {
                if (event.target.closest(".track-clip")) return;

                const step = getStepFromPointer(event, lane);

                addClip(track, step, DEFAULT_CLIP_LENGTH);
            });

            /* TRACK CONTROLS */

            const controls = info.querySelectorAll(
                ".track-controls button"
            );

            controls[0].addEventListener("click", event => {
                event.stopPropagation();

                track.muted = !track.muted;

                controls[0].style.color =
                    track.muted ? "#fb7185" : "";

                statusText.textContent = track.muted
                    ? "TRACK MUTED"
                    : "TRACK UNMUTED";
            });

            controls[1].addEventListener("click", event => {
                event.stopPropagation();

                track.solo = !track.solo;

                controls[1].style.color =
                    track.solo ? "#4ade80" : "";

                statusText.textContent = track.solo
                    ? "TRACK SOLO"
                    : "SOLO DISABLED";
            });

            controls[2].addEventListener("click", event => {
                event.stopPropagation();

                window.duplicateTrack(track);
            });

            controls[3].addEventListener("click", event => {
                event.stopPropagation();

                window.removeTrack(track.id);
            });

            /* SELECT TRACK */

            info.addEventListener("click", event => {
                if (event.target.closest(".track-controls")) return;

                selectedTrackId = track.id;

                renderEditor(track);
            });

            /* ASSEMBLE ROW */

            row.appendChild(info);
            row.appendChild(lane);

            trackArea.appendChild(row);
        });

        updateTimelineWidth();
        updateRuler();
        addPlayhead();
    };
        /* ============================================
       DRAG AND RESIZE CLIPS
    ============================================ */

    document.addEventListener("pointermove", event => {

        /* CLIP MOVEMENT AND RESIZING */

        if (dragState) {
            const result = getClip(dragState.clipId);

            if (result) {
                const clip = result.clip;

                const deltaSteps = Math.round(
                    (event.clientX - dragState.startX) / zoom
                );

                if (dragState.mode === "move") {

                    clip.startStep = Math.max(
                        0,
                        dragState.originalStart + deltaSteps
                    );

                } else if (dragState.mode === "left") {

                    const originalEnd =
                        dragState.originalStart +
                        dragState.originalLength;

                    const newStart = Math.max(
                        0,
                        Math.min(
                            originalEnd - 1,
                            dragState.originalStart + deltaSteps
                        )
                    );

                    clip.startStep = newStart;
                    clip.lengthSteps = originalEnd - newStart;

                } else if (dragState.mode === "right") {

                    clip.lengthSteps = Math.max(
                        1,
                        dragState.originalLength + deltaSteps
                    );
                }

                const element = trackArea.querySelector(
                    `[data-clip-id="${dragState.clipId}"]`
                );

                if (element) {
                    element.style.left =
                        clip.startStep * zoom + "px";

                    element.style.width =
                        clip.lengthSteps * zoom + "px";
                }
            }
        }

       

    });


    document.addEventListener("pointerup", event => {

        /* FINISH CLIP DRAG */

        if (dragState) {
            const selected = getClip(selectedClipId);

            dragState = null;

            renderTracks();

            if (selected) {
                renderClipEditor(
                    selected.track,
                    selected.clip
                );
            }
        }
/* FINISH TRACK REORDER */

if (trackReorderState) {
    const state = trackReorderState;
    trackReorderState = null;

    if (!state.dragging) return;

    const target = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest(".track-row");

    if (!target) return;

    const targetId = target.dataset.trackId;

    const fromIndex = tracks.findIndex(
        item => String(item.id) === String(state.trackId)
    );

    const targetIndex = tracks.findIndex(
        item => String(item.id) === String(targetId)
    );

    if (fromIndex === -1 || targetIndex === -1) return;

    if (fromIndex === targetIndex) return;

    const [movedTrack] = tracks.splice(fromIndex, 1);

    tracks.splice(targetIndex, 0, movedTrack);

    renderTracks();
    updateProjectInfo();

    statusText.textContent = "INSTRUMENT ORDER UPDATED";
}
        /* FINISH TRACK REORDER */

        if (trackReorderState) {
            const state = trackReorderState;

            trackReorderState = null;

            if (!state.dragging) return;

            const target = document
                .elementFromPoint(event.clientX, event.clientY)
                ?.closest(".track-row");

            if (!target) return;

            const targetId = target.dataset.trackId;

            if (String(targetId) === String(state.trackId)) {
                return;
            }

            const fromIndex = tracks.findIndex(
                item => String(item.id) === String(state.trackId)
            );

            if (fromIndex === -1) return;

            const targetRow = target.getBoundingClientRect();

            const insertAfter =
                event.clientY >
                targetRow.top + targetRow.height / 2;

            const [movedTrack] = tracks.splice(fromIndex, 1);

            let targetIndex = tracks.findIndex(
                item => String(item.id) === String(targetId)
            );

            if (targetIndex === -1) return;

            if (insertAfter) {
                targetIndex++;
            }

            tracks.splice(targetIndex, 0, movedTrack);

            renderTracks();
            updateProjectInfo();

            statusText.textContent =
                "INSTRUMENT ORDER UPDATED";
        }

    });


    document.addEventListener("pointercancel", () => {

        if (dragState) {
            dragState = null;
            renderTracks();
        }

        trackReorderState = null;

    });


    /* ============================================
       TRACK REORDER POINTER START
    ============================================ */

    document.addEventListener("pointerdown", event => {

        const info = event.target.closest(".track-info");

        if (!info) return;

        if (event.button !== 0) return;

        if (event.target.closest(".track-controls")) return;

        const row = info.closest(".track-row");

        if (!row) return;

        trackReorderState = {
            trackId: row.dataset.trackId,
            startX: event.clientX,
            startY: event.clientY,
            dragging: false
        };

    });


    /* ============================================
       CLIP EDITOR
    ============================================ */

    function renderClipEditor(track, clip) {

        editorTitle.textContent =
            track.name + " — Clip";

        editorSubtitle.textContent =
            track.instrument + " · Arrangement";

        const start = clip.startStep;

        const end =
            clip.startStep + clip.lengthSteps;

        const startBar =
            Math.floor(start / 16) + 1;

        const startBeat =
            Math.floor((start % 16) / 4) + 1;

        const startSubdivision =
            (start % 4) + 1;

        const endBar =
            Math.floor((end - 1) / 16) + 1;

        const endBeat =
            Math.floor(((end - 1) % 16) / 4) + 1;

        const endSubdivision =
            ((end - 1) % 4) + 1;


        editorContent.innerHTML = `
            <div class="clip-editor">

                <label>
                    Start step

                    <input
                        id="clipStart"
                        type="number"
                        min="0"
                        step="1"
                        value="${start}"
                    >
                </label>

                <label>
                    End step

                    <input
                        id="clipEnd"
                        type="number"
                        min="1"
                        step="1"
                        value="${end}"
                    >
                </label>

                <div class="clip-position">

                    Start: Bar ${startBar},
                    Beat ${startBeat},
                    16th ${startSubdivision}

                    <br>

                    End: Bar ${endBar},
                    Beat ${endBeat},
                    16th ${endSubdivision}

                    <br><br>

                    End step is exclusive:
                    playback stops at that point.

                </div>

                <div class="clip-actions">

                    <button id="applyClipPosition">
                        Apply positions
                    </button>

                    <button id="duplicateClip">
                        Duplicate clip
                    </button>

                    <button id="deleteClip">
                        Delete clip
                    </button>

                </div>

            </div>
        `;


        /* APPLY POSITION */

        document
            .getElementById("applyClipPosition")
            .addEventListener("click", () => {

                const newStart = Math.max(
                    0,
                    Math.floor(
                        Number(
                            document.getElementById("clipStart").value
                        )
                    )
                );

                const newEnd = Math.max(
                    newStart + 1,
                    Math.floor(
                        Number(
                            document.getElementById("clipEnd").value
                        )
                    )
                );

                clip.startStep = newStart;

                clip.lengthSteps =
                    newEnd - newStart;

                renderTracks();

                renderClipEditor(track, clip);

            });


        /* DUPLICATE CLIP */

        document
            .getElementById("duplicateClip")
            .addEventListener("click", () => {

                const copy = {
                    id: makeId(),

                    startStep:
                        clip.startStep + clip.lengthSteps,

                    lengthSteps: clip.lengthSteps
                };

                track.clips.push(copy);

                selectedClipId = copy.id;

                renderTracks();

                renderClipEditor(track, copy);

            });


        /* DELETE CLIP */

        document
            .getElementById("deleteClip")
            .addEventListener("click", () => {

                track.clips = track.clips.filter(
                    item => item.id !== clip.id
                );

                selectedClipId = null;

                renderTracks();

                renderEditor(track);

            });

    }
        /* ============================================
       TRACK DUPLICATION
    ============================================ */

    window.duplicateTrack = function(track) {

        const copy = {
            ...track,

            id: nextTrackId++,

            name: track.name + " Copy",

            muted: false,
            solo: false,

            clips: track.clips.map(clip => ({
                ...clip,
                id: makeId()
            })),

            color: trackColors[
                tracks.length % trackColors.length
            ]
        };

        const index = tracks.findIndex(
            item => item.id === track.id
        );

        tracks.splice(index + 1, 0, copy);

        selectedTrackId = copy.id;

        renderTracks();
        renderEditor(copy);
        updateProjectInfo();

    };


    /* ============================================
       TRACK REMOVAL
    ============================================ */

    window.removeTrack = function(id) {

        tracks = tracks.filter(
            track => track.id !== id
        );

        selectedClipId = null;

        selectedTrackId = tracks.length
            ? tracks[0].id
            : null;

        renderTracks();
        updateProjectInfo();

        const selected = getTrack(selectedTrackId);

        if (selected) {
            renderEditor(selected);
        } else {
            resetEditor();
        }

    };


    /* ============================================
       TIMELINE RULER
    ============================================ */

    function updateRuler() {

        const ruler = document.querySelector(
            ".timeline-ruler"
        );

        if (!ruler) return;

        ruler.innerHTML = "";

        const bars = Math.max(
            INITIAL_BARS,
            Math.ceil(
                getTotalSteps() / STEPS_PER_BAR
            )
        );

        ruler.style.width =
            bars * STEPS_PER_BAR * zoom + "px";


        for (let bar = 1; bar <= bars; bar++) {

            const label = document.createElement("div");

            label.textContent = "BAR " + bar;

            label.style.cssText = `
                flex: 0 0 ${STEPS_PER_BAR * zoom}px;
                height: 38px;
                box-sizing: border-box;
                padding: 10px;
                border-left: 1px solid #51475a;
                color: #aaa;
                font-size: 10px;
                letter-spacing: 1px;
            `;

            ruler.appendChild(label);

        }

    }


    /* ============================================
       ZOOM TOOLBAR
    ============================================ */

    function createToolbar() {

        const wrapper = document.querySelector(
            ".timeline-wrapper"
        );

        if (
            !wrapper ||
            document.getElementById("arrangementToolbar")
        ) {
            return;
        }

        const toolbar = document.createElement("div");

        toolbar.className = "arrangement-toolbar";

        toolbar.id = "arrangementToolbar";

        toolbar.innerHTML = `
            <button id="zoomOut">−</button>

            <span id="zoomLabel">100%</span>

            <button id="zoomIn">+</button>

            <span>
                Double-click an empty lane to create a clip.
            </span>
        `;

        wrapper.prepend(toolbar);


        document.getElementById("zoomIn").onclick = () => {

            zoom = Math.min(28, zoom + 2);

            updateTimelineWidth();
            renderTracks();
            updateZoomLabel();

        };


        document.getElementById("zoomOut").onclick = () => {

            zoom = Math.max(6, zoom - 2);

            updateTimelineWidth();
            renderTracks();
            updateZoomLabel();

        };

    }


    function updateZoomLabel() {

        const label = document.getElementById(
            "zoomLabel"
        );

        if (label) {

            label.textContent =
                Math.round(zoom / STEP_WIDTH * 100) + "%";

        }

    }


    /* ============================================
       PLAYHEAD
    ============================================ */

    function addPlayhead() {

        document
            .querySelectorAll(".track-playhead")
            .forEach(element => element.remove());

        const playhead = document.createElement("div");

        playhead.className = "track-playhead";

        playhead.id = "arrangementPlayhead";

        playhead.style.left =
            arrangementStep * zoom + "px";

        const firstLane = trackArea.querySelector(
            ".track-lane"
        );

        if (firstLane) {
            firstLane.appendChild(playhead);
        }

    }


    function updatePlayhead() {

        const position = arrangementStep * zoom;

        document
            .querySelectorAll(".track-playhead")
            .forEach(element => {

                element.style.left = position + "px";

            });

    }


    /* ============================================
       CLIP-AWARE PLAYBACK
    ============================================ */

    const originalPlayInstrument = window.playInstrument;


    window.playInstrument = function(track, time, step) {

        const name = (
            track.instrument + " " + track.name
        ).toLowerCase();


        if (name.includes("drum kit")) {

            playDrumKitStep(track, time, step);

            return;

        }


        if (
            name.includes("cajon") ||
            name.includes("djembe") ||
            name.includes("conga") ||
            name.includes("bongo") ||
            name.includes("dhol") ||
            name.includes("tabla") ||
            name.includes("pakhawaj") ||
            name.includes("mridangam") ||
            name.includes("ghatam") ||
            name.includes("kanjira") ||
            name.includes("darbuka")
        ) {

            if (step % 4 === 0) {

                tomSound(
                    time,
                    100 + (track.id % 4) * 25
                );

            }

            if (step % 4 === 2) {

                tomSound(time, 220);

            }

            return;

        }


        if (typeof originalPlayInstrument === "function") {

            originalPlayInstrument(track, time, step);

        }

    };


    /* ============================================
       ARRANGEMENT SCHEDULER
    ============================================ */

    function arrangementScheduleStep(
        globalStep,
        time,
        generation
    ) {

        if (generation !== arrangementGeneration) {
            return;
        }

        const audibleTracks = getAudibleTracks();

        audibleTracks.forEach(track => {

            track.clips.forEach(clip => {

                const clipEnd =
                    clip.startStep + clip.lengthSteps;

                if (
                    globalStep >= clip.startStep &&
                    globalStep < clipEnd
                ) {

                    const localStep =
                        (globalStep - clip.startStep) %
                        STEPS_PER_BAR;

                    window.playInstrument(
                        track,
                        time,
                        localStep
                    );

                }

            });

        });

    }


    function arrangementScheduler() {

        if (!playing) return;

        const ctx = getAudioContext();

        const bpm = Math.max(
            40,
            Math.min(
                300,
                Number(bpmInput.value) || 120
            )
        );

        const stepDuration = 60 / bpm / 4;


        while (
            arrangementNextTime <
            ctx.currentTime + 0.12
        ) {

            arrangementScheduleStep(
                arrangementStep,
                arrangementNextTime,
                arrangementGeneration
            );

            arrangementNextTime += stepDuration;

            arrangementStep++;

            if (arrangementStep >= getTotalSteps()) {

                arrangementStep = 0;

            }

        }

        updatePlayhead();

    }


    /* ============================================
       START PLAYBACK
    ============================================ */

    async function arrangementStart() {

        if (playing) return;

        if (!tracks.length) {

            statusText.textContent = "ADD A TRACK FIRST";

            return;

        }

        const ctx = getAudioContext();

        await ctx.resume();

        arrangementGeneration++;

        arrangementStep = 0;

        arrangementNextTime =
            ctx.currentTime + 0.08;

        playing = true;

        statusText.textContent =
            "PLAYING ARRANGEMENT";

        arrangementScheduler();

        arrangementTimer = setInterval(
            arrangementScheduler,
            25
        );

    }


    /* ============================================
       STOP PLAYBACK
    ============================================ */

    function arrangementStop() {

        playing = false;

        arrangementGeneration++;

        if (arrangementTimer !== null) {

            clearInterval(arrangementTimer);

            arrangementTimer = null;

        }

        stopAllSounds();

        arrangementStep = 0;

        updatePlayhead();

        statusText.textContent = "READY";

    }


    window.startPlayback = arrangementStart;

    window.stopPlayback = arrangementStop;


    /* ============================================
       PLAY / STOP BUTTONS
    ============================================ */

    ["playBtn", "stopBtn"].forEach(id => {

        const oldButton = document.getElementById(id);

        if (!oldButton) return;

        const newButton = oldButton.cloneNode(true);

        oldButton.replaceWith(newButton);

        newButton.addEventListener(
            "click",
            id === "playBtn"
                ? arrangementStart
                : arrangementStop
        );

    });


    /* ============================================
       RULER SCROLL SYNCHRONIZATION
    ============================================ */

    trackArea.addEventListener("scroll", () => {

        const ruler = document.querySelector(
            ".timeline-ruler"
        );

        if (ruler) {

            ruler.style.transform =
                `translateX(-${trackArea.scrollLeft}px)`;

        }

    });


    /* ============================================
       SAVE / LOAD COMPATIBILITY
    ============================================ */

    const originalLoadProject = window.loadProject;


    window.loadProject = function() {

        arrangementStop();

        if (typeof originalLoadProject === "function") {

            originalLoadProject();

        }

        ensureClipData();

        renderTracks();

    };

// ============================================
// PROJECT STATE BRIDGE
// ============================================

window.getArrangementProjectState = function () {

    return {
        zoom,
        nextClipId,
        selectedClipId
    };

};


window.setArrangementProjectState = function (state = {}) {

    // Stop any active arrangement playback.
    arrangementStop();

    zoom = Number.isFinite(Number(state.zoom))
        ? Math.max(6, Math.min(28, Number(state.zoom)))
        : STEP_WIDTH;

    nextClipId = Number.isFinite(Number(state.nextClipId))
        ? Math.max(1, Number(state.nextClipId))
        : 1;

    selectedClipId = state.selectedClipId ?? null;

    arrangementStep = 0;

    ensureClipData();

    updateTimelineWidth();

    updateRuler();

    updateZoomLabel();

    renderTracks();

};
    /* ============================================
       INITIALIZATION
    ============================================ */

    ensureClipData();

    createToolbar();

    renderTracks();

    updateZoomLabel();


    console.log(
        "Beat Space arrangement editor initialized."
    );

})();
