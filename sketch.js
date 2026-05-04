/**
 * Fading Faces — family portrait crossfade driven by system time (2026–2036 UTC).
 * Press "d" to toggle debug: a slider simulates the passage of time.
 */

const START = Date.UTC(2026, 0, 1);
const END = Date.UTC(2036, 0, 1);

let imgOriginal;
let imgFeatureless;
let debugOn = false;
let debugSliderEl;

function preload() {
  imgOriginal = loadImage("assets/portrait-original.png");
  imgFeatureless = loadImage("assets/portrait-featureless.png");
}

function setup() {
  const c = createCanvas(windowWidth, windowHeight);
  c.parent("sketch-container");
  debugSliderEl = document.getElementById("time-debug-slider");
  syncSliderToClock();
}

function progressFromClock() {
  return constrain((Date.now() - START) / (END - START), 0, 1);
}

function progress() {
  if (debugOn && debugSliderEl) {
    return debugSliderEl.valueAsNumber / 1000;
  }
  return progressFromClock();
}

function syncSliderToClock() {
  if (!debugSliderEl) return;
  const t = progressFromClock();
  debugSliderEl.value = String(Math.round(t * 1000));
}

function keyPressed() {
  if (key === "d" || key === "D") {
    debugOn = !debugOn;
    if (debugSliderEl) {
      if (debugOn) {
        syncSliderToClock();
        debugSliderEl.classList.add("visible");
      } else {
        debugSliderEl.classList.remove("visible");
      }
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

/**
 * Letterbox: fit image rect into view preserving aspect ratio, centered.
 */
function fitRect(imgW, imgH, viewW, viewH) {
  const scale = min(viewW / imgW, viewH / imgH);
  const w = imgW * scale;
  const h = imgH * scale;
  const x = (viewW - w) / 2;
  const y = (viewH - h) / 2;
  return { x, y, w, h };
}

function draw() {
  background(0);
  const t = progress();
  const r = fitRect(imgOriginal.width, imgOriginal.height, width, height);

  image(imgOriginal, r.x, r.y, r.w, r.h);
  push();
  tint(255, t * 255);
  image(imgFeatureless, r.x, r.y, r.w, r.h);
  pop();

  if (debugOn) {
    const yearLabel = (2026 + t * 10).toFixed(1);
    push();
    fill(255);
    stroke(0);
    strokeWeight(4);
    textSize(16);
    textAlign(LEFT, TOP);
    text(`${yearLabel} — t=${t.toFixed(3)}`, 12, 12);
    pop();
  }
}
