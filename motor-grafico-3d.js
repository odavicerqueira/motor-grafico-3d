// dimensões do canvas em pixels
engine.width = 800;
engine.height = 800;

const FOREGROUND = "#FFFFFF";
const BACKGROUND = "#101010";

const FPS = 60;
let angle = 0;

// dimensões do canvas e do viewport
const Cw = engine.width;
const Ch = engine.height;
const Vw = 1;
const Vh = 1;
const d = 1;

const ctx = engine.getContext("2d");

// vértices do cubo centrado na origem
const v = [
  { x: 1, y: 1, z: 1 }, // 0
  { x: -1, y: 1, z: 1 }, // 1
  { x: -1, y: -1, z: 1 }, // 2
  { x: 1, y: -1, z: 1 }, // 3
  { x: 1, y: 1, z: -1 }, // 4
  { x: -1, y: 1, z: -1 }, // 5
  { x: -1, y: -1, z: -1 }, // 6
  { x: 1, y: -1, z: -1 }, // 7
];

// triângulos do cubo
const tri = [
  { v: [0, 1, 2] },
  { v: [0, 2, 3] },
  { v: [4, 0, 3] },
  { v: [4, 3, 7] },
  { v: [5, 4, 7] },
  { v: [5, 7, 6] },
  { v: [1, 5, 6] },
  { v: [1, 6, 2] },
  { v: [4, 5, 1] },
  { v: [4, 1, 0] },
  { v: [2, 6, 7] },
  { v: [2, 7, 3] },
];

// matriz de rotação no
// eixo y
function y_rotation_matrix(angle) {
  // muda de graus pra radianos
  const rad = (Math.PI / 180) * angle;
  const s = Math.sin(rad);
  const c = Math.cos(rad);

  return [
    [c, 0, s, 0],
    [0, 1, 0, 0],
    [-s, 0, c, 0],
    [0, 0, 0, 1],
  ];
}

// multiplicação da matriz de rotação
// com os vértices (nesse caso os vértices
// tem 4 dimensões por conta das coordenadas
// homogêneas, que serão utilizadas
// em versões futuras do motor)
function vertex_matrix_mult(v, r) {
  const result_matrix = [0, 0, 0, 0];
  const vec = [v.x, v.y, v.z, 1];

  for (let i = 0; i < 4; ++i) {
    for (let j = 0; j < 4; ++j) {
      result_matrix[i] += r[i][j] * vec[j];
    }
  }

  return {
    x: result_matrix[0],
    y: result_matrix[1],
    z: result_matrix[2],
  };
}

// função de interpolação linear
function interpolate(i0, d0, i1, d1) {
  if (i0 == i1) {
    return [d0];
  }

  let values = [];
  const a = (d1 - d0) / (i1 - i0);
  let d = d0;

  for (let i = i0; i <= i1; ++i) {
    values.push(d);
    d = d + a;
  }
  return values;
}

// limpa a tela
function clear() {
  ctx.fillStyle = BACKGROUND;
  ctx.fillRect(0, 0, engine.width, engine.height);
}

// plota os pixels
function point(x, y, color = FOREGROUND, size = 1.5) {
  ctx.fillStyle = color;
  const X = Math.round(engine.width / 2 + x);
  const Y = Math.round(engine.height / 2 - y);
  const offset = Math.floor(size / 2);
  ctx.fillRect(X - offset, Y - offset, size, size);
}

// função que desenha linhas sem
// deixar buracos ou falhas
function draw_line(x0, y0, x1, y1) {
  const dx = x1 - x0;
  const dy = y1 - y0;

  if (Math.abs(dx) > Math.abs(dy)) {
    // garante que o x0 é menor que o x1
    if (x0 > x1) {
      [x0, y0, x1, y1] = [x1, y1, x0, y0];
    }

    const ys = interpolate(x0, y0, x1, y1);

    for (let x = x0; x <= x1; ++x) {
      point(x, ys[x - x0]);
    }
  } else {
    // garante que y0 é menor que y1
    if (y0 > y1) {
      [x0, y0, x1, y1] = [x1, y1, x0, y0];
    }

    const xs = interpolate(y0, x0, y1, x1);

    for (let y = y0; y <= y1; ++y) {
      point(xs[y - y0], y);
    }
  }
}

// função que recebe os vértices
// e desenha os triângulos
function draw_triangle(p0, p1, p2) {
  draw_line(p0.x, p0.y, p1.x, p1.y);
  draw_line(p1.x, p1.y, p2.x, p2.y);
  draw_line(p2.x, p2.y, p0.x, p0.y);
}

// transforma coordenadas
// viewport (plano de projeção)
// para pixels no canvas
function viewport_to_canvas(x, y) {
  return {
    x: Math.round((x * Cw) / Vw),
    y: Math.round((y * Ch) / Vh),
  };
}

// projeção do vértices
// no canvas (a função já converte
// usando viewport_to_canvas)
function project_vertex(v) {
  const z = v.z + 9; // afasta da câmera
  return viewport_to_canvas((v.x * d) / z, (v.y * d) / z);
}

function render_triangle(tri, projected) {
  draw_triangle(projected[tri.v[0]], projected[tri.v[1]], projected[tri.v[2]]);
}

// função que renderiza o cubo
// e a rotação
function render_object(v, tri, angle) {
  const projected = [];
  const r = y_rotation_matrix(angle);

  for (let i = 0; i < v.length; ++i) {
    const rotated = vertex_matrix_mult(v[i], r);
    projected.push(project_vertex(rotated));
  }

  for (let i = 0; i < tri.length; ++i) {
    render_triangle(tri[i], projected);
  }
}

// animação
function frame() {
  const dt = 1 / FPS;
  angle += 20 * dt;
  angle %= 360;
  clear();
  render_object(v, tri, angle);
  setTimeout(frame, 1000 / FPS);
}

setTimeout(frame, 1000 / FPS);
