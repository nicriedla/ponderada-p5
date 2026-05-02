// Replica em p5.js da composicao geometrica do Figma.
// Interacao: clique em um losango para mudar a cor da fileira correspondente.

const CANVAS_W = 593;
const CANVAS_H = 598;
const TILE_W = 143.093;
const TILE_H = 141.143;
const EDGE_BLEED = 0.8;

const palette = {
  magenta: "#ba2a6c",
  vermelho: "#cf1e3a",
  laranja: "#f77942",
  azul: "#357ae9",
  turquesa: "#1d94b8",
  verde: "#59b559",
  branco: "#d9d9d9",
};

const colorCycle = [
  palette.magenta,
  palette.vermelho,
  palette.azul,
  palette.laranja,
  palette.turquesa,
  palette.verde,
];

const tiles = [

  { x: 97.6, y: 4.6, color: palette.magenta, angle: 134.81 },
  { x: 293.6, y: 0.6, color: palette.vermelho, angle: 134.81 },
  { x: 493.6, y: 0.6, color: palette.laranja, angle: 134.81 },

  { x: -2.5, y: 101.8, color: palette.azul, angle: 44.81 },
  { x: 194.9, y: 101.0, color: palette.azul, angle: 44.81 },
  { x: 394.5, y: 100.8, color: palette.azul, angle: 44.81 },
  { x: 594.1, y: 100.5, color: palette.azul, angle: 44.81 },

  { x: 98.4, y: 202.0, color: palette.magenta, angle: 134.81 },
  { x: 294.4, y: 202.0, color: palette.vermelho, angle: 134.81 },
  { x: 494.4, y: 202.0, color: palette.laranja, angle: 134.81 },

  { x: -2.5, y: 300.8, color: palette.turquesa, angle: 44.81 },
  { x: 197.1, y: 300.0, color: palette.turquesa, angle: 44.81 },
  { x: 395.5, y: 299.0, color: palette.turquesa, angle: 44.81 },
  { x: 593.5, y: 299.8, color: palette.turquesa, angle: 44.81 },

  { x: 98.1, y: 401.6, color: palette.magenta, angle: 134.81 },
  { x: 295.8, y: 400.6, color: palette.vermelho, angle: 134.81 },
  { x: 493.8, y: 399.6, color: palette.laranja, angle: 134.81 },

  { x: -2.5, y: 500.8, color: palette.verde, angle: 44.81 },
  { x: 197.1, y: 500.0, color: palette.verde, angle: 44.81 },
  { x: 395.5, y: 499.0, color: palette.verde, angle: 44.81 },
  { x: 593.5, y: 499.8, color: palette.verde, angle: 44.81 },

  { x: 98.2, y: 601.2, color: palette.magenta, angle: 134.81 },
  { x: 297.2, y: 597.2, color: palette.vermelho, angle: 134.81 },
  { x: 496.2, y: 597.2, color: palette.laranja, angle: 134.81 },
];

const colorOffsets = {};

function setup() {
  const canvas = createCanvas(CANVAS_W, CANVAS_H);
  canvas.parent("sketch-container");
  pixelDensity(1);
  rectMode(CENTER);
  noStroke();
}

function draw() {
  background(palette.branco);

  for (const tile of tiles) {
    drawTile(tile);
  }
}

function drawTile(tile) {
  push();
  translate(tile.x, tile.y);
  rotate(radians(tile.angle));
  noStroke();
  fill(getCurrentColor(tile.color));
  rect(0, 0, TILE_W + EDGE_BLEED, TILE_H + EDGE_BLEED);
  pop();
}

function mousePressed() {
  if (!isMouseInsideCanvas()) {
    return;
  }

  for (let i = tiles.length - 1; i >= 0; i -= 1) {
    if (isMouseOverTile(tiles[i])) {
      cycleColorGroup(tiles[i].color);
      return;
    }
  }
}

function isMouseInsideCanvas() {
  return mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height;
}

function isMouseOverTile(tile) {
  const angle = -radians(tile.angle);
  const dx = mouseX - tile.x;
  const dy = mouseY - tile.y;
  const localX = dx * cos(angle) - dy * sin(angle);
  const localY = dx * sin(angle) + dy * cos(angle);

  return abs(localX) <= TILE_W / 2 && abs(localY) <= TILE_H / 2;
}

function cycleColorGroup(originalColor) {
  colorOffsets[originalColor] = ((colorOffsets[originalColor] || 0) + 1) % colorCycle.length;
}

function getCurrentColor(originalColor) {
  const offset = colorOffsets[originalColor] || 0;
  const originalIndex = colorCycle.indexOf(originalColor);
  const nextIndex = (originalIndex + offset) % colorCycle.length;

  return colorCycle[nextIndex];
}
