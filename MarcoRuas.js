let bandeiraAzul;
let bandeiraBege;
let bandeirinhas = [];

function preload() {
  bandeiraAzul = loadImage("bandeira_azul.svg");
  bandeiraBege = loadImage("bandeira_bege.svg");
}

function setup() {
  createCanvas(400, 530);
  pixelDensity(2);

  bandeirinhas = [
    { img: bandeiraAzul, x: -24, y: 14, w: 138, h: 138 },
    { img: bandeiraBege, x: 208, y: 14, w: 128, h: 128 },
    { img: bandeiraBege, x: 62, y: 138, w: 128, h: 128 },
    { img: bandeiraAzul, x: 286, y: 138, w: 136, h: 136 },
    { img: bandeiraAzul, x: -24, y: 282, w: 138, h: 138 },
    { img: bandeiraBege, x: 208, y: 282, w: 128, h: 128 },
    { img: bandeiraBege, x: 62, y: 392, w: 128, h: 128 },
    { img: bandeiraAzul, x: 286, y: 392, w: 136, h: 136 },
  ];
}

function draw() {
  randomSeed(17);
  background(153, 61, 36);

  pintaFundoVermelho();

  let mouseEmCima = false;

  for (const bandeirinha of bandeirinhas) {
    const estaEmCima = mouseSobreBandeira(bandeirinha);
    desenhaBandeira(bandeirinha, estaEmCima);
    mouseEmCima = mouseEmCima || estaEmCima;
  }

  cursor(mouseEmCima ? HAND : ARROW);

  texturaDePintura();
  bordasQueimadas();
}

function desenhaBandeira(bandeirinha, estaEmCima) {
  const escala = estaEmCima ? 1.35 : 1;
  const centroX = bandeirinha.x + bandeirinha.w / 2;
  const centroY = bandeirinha.y + bandeirinha.h / 2;

  push();
  drawingContext.shadowColor = "rgba(66, 28, 19, 0.24)";
  drawingContext.shadowBlur = 3;
  drawingContext.shadowOffsetX = 1;
  drawingContext.shadowOffsetY = 1;
  imageMode(CENTER);
  translate(centroX, centroY);
  scale(escala);
  image(bandeirinha.img, 0, 0, bandeirinha.w, bandeirinha.h);
  pop();
}

function mouseSobreBandeira(bandeirinha) {
  return (
    mouseX >= bandeirinha.x &&
    mouseX <= bandeirinha.x + bandeirinha.w &&
    mouseY >= bandeirinha.y &&
    mouseY <= bandeirinha.y + bandeirinha.h
  );
}

function pintaFundoVermelho() {
  noStroke();
  fill(177, 69, 38, 92);
  rect(135, 0, 68, height);
  rect(356, 0, 48, height);

  fill(128, 48, 30, 58);
  rect(0, 0, 52, height);
  rect(214, 0, 36, height);
}

function texturaDePintura() {
  push();
  blendMode(MULTIPLY);

  for (let i = 0; i < 7600; i++) {
    const x = random(width);
    const y = random(height);
    const tamanho = random(0.35, 1.2);
    const tom = random() > 0.45 ? 82 : 210;
    fill(tom, tom, tom, random(7, 20));
    noStroke();
    circle(x, y, tamanho);
  }

  strokeWeight(1);
  for (let i = 0; i < 920; i++) {
    const x = random(-20, width + 20);
    const y = random(height);
    const comprimento = random(9, 32);
    stroke(82, 50, 39, random(10, 25));
    line(x, y, x + comprimento, y + random(-1.5, 1.5));
  }

  pop();

  push();
  blendMode(SCREEN);
  strokeWeight(1);
  for (let i = 0; i < 480; i++) {
    const x = random(width);
    const y = random(height);
    stroke(230, 197, 139, random(8, 24));
    line(x, y, x + random(5, 23), y + random(-2, 2));
  }
  pop();
}

function bordasQueimadas() {
  noFill();
  strokeWeight(12);
  stroke(75, 35, 25, 52);
  rect(0, 0, width, height);
}
