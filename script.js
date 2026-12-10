
/* =================================
   1. CESIUM SETUP
================================= */

// Paste your own Cesium ion token between the quotes.
Cesium.Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6IlV4QzYtdHgxaGF0bEFtQjYiLCJqdGkiOiI3MjVkMTc0Yy05Njg3LTQwMWEtYjNiMi00N2E3MWFhOTFmMzciLCJpZCI6NTY2MTIwLCJzdWIiOiJkdWNrX2ZpdmVtIiwiaXNzIjoiaHR0cHM6Ly9hcGkuY2VzaXVtLmNvbSIsImF1ZCI6IlByb2plY3QgRnV0dXJlIEdsb2JlIiwiaWF0IjoxNzk2ODk3NTMxfQ.Z9gSkYgGA_ywW7g1YTvSoKllM3KTS8nSvJhcDndquCI";

const viewer = new Cesium.Viewer("cesiumContainer", {
  terrain: Cesium.Terrain.fromWorldTerrain(),

  animation: false,
  timeline: false,
  baseLayerPicker: false,
  geocoder: false,
  homeButton: true,
  sceneModePicker: false,
  navigationHelpButton: false,
  fullscreenButton: false,
  infoBox: false,
  selectionIndicator: false
});
// Enable globe camera controls
viewer.scene.screenSpaceCameraController.enableZoom = true;
viewer.scene.screenSpaceCameraController.enableRotate = true;
viewer.scene.screenSpaceCameraController.enableTilt = true;
viewer.scene.screenSpaceCameraController.enableLook = true;
// Make the Earth look more realistic.
viewer.scene.globe.enableLighting = true;

// Start with a view of Earth.
viewer.camera.flyTo({
  destination: Cesium.Cartesian3.fromDegrees(
    10,
    25,
    20000000
  ),
  duration: 2
});


/* =================================
   2. GET HTML ELEMENTS
================================= */

const yearSlider = document.getElementById("yearSlider");
const yearDisplay = document.getElementById("yearDisplay");
const eraLabel = document.getElementById("eraLabel");

const infoTitle = document.getElementById("infoTitle");
const infoDescription = document.getElementById("infoDescription");
const disclaimer = document.getElementById("disclaimer");

const backButton = document.getElementById("backButton");
const forwardButton = document.getElementById("forwardButton");
const playButton = document.getElementById("playButton");


/* =================================
   3. YEAR INFORMATION
================================= */

function getYearInformation(year) {

  if (year < 1950) {
    return {
      era: "EARLY 20TH CENTURY",
      title: "A changing world",
      description:
        "Explore the early twentieth century. Cities, transport, " +
        "technology and landscapes were very different from today.",
      note:
        "Historical overview only. This is not a historical satellite image."
    };
  }

  if (year < 2000) {
    return {
      era: "LATE 20TH CENTURY",
      title: "A rapidly changing planet",
      description:
        "The second half of the twentieth century brought major " +
        "changes in urban development, transport, technology and population.",
      note:
        "Historical overview only. This is not a historical satellite image."
    };
  }

  if (year <= 2026) {
    return {
      era: "PRESENT DAY",
      title: "The modern world",
      description:
        "Explore the modern Earth. Cities, infrastructure, " +
        "technology and human activity continue to transform our planet.",
      note:
        "Present-day mode. The globe imagery is provided by Cesium's data services."
    };
  }

  if (year <= 2050) {
    return {
      era: "NEAR FUTURE",
      title: "The next generation",
      description:
        "What might the world look like in the coming decades? " +
        "Climate, technology, energy and urban development could " +
        "reshape how people live.",
      note:
        "Illustrative future scenario. These are possibilities, not predictions."
    };
  }

  return {
    era: "DISTANT FUTURE",
    title: "A possible Earth",
    description:
      "Imagine a planet with different cities, new technologies " +
      "and changing environments. The future depends on decisions " +
      "made by people today.",
    note:
      "Illustrative future scenario. This is not actual future imagery."
  };
}


/* =================================
   4. FUTURE MARKER
================================= */

const futureMarker = viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(
    -74.006,
    40.7128,
    100
  ),

  point: {
    pixelSize: 13,
    color: Cesium.Color.CYAN,
    outlineColor: Cesium.Color.WHITE,
    outlineWidth: 2
  },

  label: {
    text: "Possible future city scenario",
    font: "14px sans-serif",
    fillColor: Cesium.Color.WHITE,
    outlineColor: Cesium.Color.BLACK,
    outlineWidth: 3,
    style: Cesium.LabelStyle.FILL_AND_OUTLINE,
    pixelOffset: new Cesium.Cartesian2(0, -25),
    showBackground: true,
    backgroundColor: Cesium.Color.BLACK.withAlpha(0.7)
  },

  show: false
});


/* =================================
   5. UPDATE THE SELECTED YEAR
================================= */

function updateYear() {

  const year = Number(yearSlider.value);

  // Update the year shown on screen.
  yearDisplay.textContent = year;

  // Get the information for this year.
  const information = getYearInformation(year);

  eraLabel.textContent = information.era;
  infoTitle.textContent = information.title;
  infoDescription.textContent = information.description;
  disclaimer.textContent = information.note;

  // Show the future marker only in future years.
  futureMarker.show = year > 2026;
}


/* =================================
   6. TIMELINE CONTROLS
================================= */

// Dragging the slider updates the year.
yearSlider.addEventListener("input", updateYear);

// Go backwards ten years.
backButton.addEventListener("click", function () {

  yearSlider.value = Math.max(
    1900,
    Number(yearSlider.value) - 10
  );

  updateYear();
});

// Go forwards ten years.
forwardButton.addEventListener("click", function () {

  yearSlider.value = Math.min(
    2100,
    Number(yearSlider.value) + 10
  );

  updateYear();
});


/* =================================
   7. AUTOMATIC TIME TRAVEL
================================= */

let playInterval = null;

playButton.addEventListener("click", function () {

  // If already playing, stop.
  if (playInterval !== null) {

    clearInterval(playInterval);
    playInterval = null;

    playButton.textContent = "▶ PLAY";

    return;
  }

  // Otherwise start moving through time.
  playButton.textContent = "Ⅱ PAUSE";

  playInterval = setInterval(function () {

    let year = Number(yearSlider.value);

    if (year >= 2100) {

      clearInterval(playInterval);
      playInterval = null;

      playButton.textContent = "▶ PLAY";

      return;
    }

    yearSlider.value = year + 1;

    updateYear();

  }, 150);
});


/* =================================
   8. INITIALIZE THE WEBSITE
================================= */

updateYear();
