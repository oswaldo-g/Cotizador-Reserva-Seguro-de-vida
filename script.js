let grafica = null;

const mortalidad = {
  0:{qx:0.000433,lx:100000,dx:43},
  1:{qx:0.000433,lx:99957,dx:43},
  2:{qx:0.000434,lx:99913,dx:43},
  3:{qx:0.000434,lx:99870,dx:43},
  4:{qx:0.000435,lx:99827,dx:43},
  5:{qx:0.000436,lx:99783,dx:44},
  6:{qx:0.000438,lx:99740,dx:44},
  7:{qx:0.000440,lx:99696,dx:44},
  8:{qx:0.000443,lx:99652,dx:44},
  9:{qx:0.000446,lx:99608,dx:44},
  10:{qx:0.000449,lx:99564,dx:45},
  11:{qx:0.000453,lx:99519,dx:45},
  12:{qx:0.000457,lx:99474,dx:45},
  13:{qx:0.000463,lx:99428,dx:46},
  14:{qx:0.000468,lx:99382,dx:47},
  15:{qx:0.000475,lx:99336,dx:47},
  16:{qx:0.000482,lx:99289,dx:48},
  17:{qx:0.000489,lx:99241,dx:49},
  18:{qx:0.000498,lx:99192,dx:49},
  19:{qx:0.000507,lx:99143,dx:50},
  20:{qx:0.000517,lx:99093,dx:51},
  21:{qx:0.000528,lx:99041,dx:52},
  22:{qx:0.000540,lx:98989,dx:53},
  23:{qx:0.000553,lx:98936,dx:55},
  24:{qx:0.000567,lx:98881,dx:56},
  25:{qx:0.000582,lx:98825,dx:58},
  26:{qx:0.000598,lx:98767,dx:59},
  27:{qx:0.000616,lx:98708,dx:61},
  28:{qx:0.000635,lx:98647,dx:63},
  29:{qx:0.000656,lx:98585,dx:65},
  30:{qx:0.000678,lx:98520,dx:67},
  31:{qx:0.000703,lx:98453,dx:69},
  32:{qx:0.000729,lx:98384,dx:72},
  33:{qx:0.000757,lx:98312,dx:74},
  34:{qx:0.000788,lx:98238,dx:77},
  35:{qx:0.000821,lx:98161,dx:81},
  36:{qx:0.000857,lx:98080,dx:84},
  37:{qx:0.000896,lx:97996,dx:88},
  38:{qx:0.000938,lx:97908,dx:92},
  39:{qx:0.000983,lx:97816,dx:96},
  40:{qx:0.001033,lx:97720,dx:101},
  41:{qx:0.001087,lx:97619,dx:106},
  42:{qx:0.001145,lx:97513,dx:112},
  43:{qx:0.001208,lx:97401,dx:118},
  44:{qx:0.001278,lx:97284,dx:124},
  45:{qx:0.001353,lx:97159,dx:131},
  46:{qx:0.001435,lx:97028,dx:139},
  47:{qx:0.001525,lx:96889,dx:148},
  48:{qx:0.001623,lx:96741,dx:157},
  49:{qx:0.001730,lx:96584,dx:167},
  50:{qx:0.001848,lx:96417,dx:178},
  51:{qx:0.001977,lx:96239,dx:190},
  52:{qx:0.002119,lx:96048,dx:204},
  53:{qx:0.002274,lx:95845,dx:218},
  54:{qx:0.002446,lx:95627,dx:234},
  55:{qx:0.002635,lx:95393,dx:251},
  56:{qx:0.002844,lx:95142,dx:271},
  57:{qx:0.003074,lx:94871,dx:292},
  58:{qx:0.003329,lx:94580,dx:315},
  59:{qx:0.003612,lx:94265,dx:340},
  60:{qx:0.003926,lx:93924,dx:369},
  61:{qx:0.004275,lx:93555,dx:400},
  62:{qx:0.004664,lx:93155,dx:434},
  63:{qx:0.005096,lx:92721,dx:473},
  64:{qx:0.005579,lx:92249,dx:515},
  65:{qx:0.006119,lx:91734,dx:561},
  66:{qx:0.006723,lx:91173,dx:613},
  67:{qx:0.007400,lx:90560,dx:670},
  68:{qx:0.008160,lx:89889,dx:733},
  69:{qx:0.009015,lx:89156,dx:804},
  70:{qx:0.009977,lx:88352,dx:881},
  71:{qx:0.011061,lx:87471,dx:968},
  72:{qx:0.012285,lx:86503,dx:1063},
  73:{qx:0.013668,lx:85441,dx:1168},
  74:{qx:0.015235,lx:84273,dx:1284},
  75:{qx:0.017009,lx:82989,dx:1412},
  76:{qx:0.019024,lx:81577,dx:1552},
  77:{qx:0.021312,lx:80025,dx:1705},
  78:{qx:0.023915,lx:78320,dx:1873},
  79:{qx:0.026879,lx:76447,dx:2055},
  80:{qx:0.030257,lx:74392,dx:2251},
  81:{qx:0.034110,lx:72141,dx:2461},
  82:{qx:0.038509,lx:69680,dx:2683},
  83:{qx:0.043533,lx:66997,dx:2917},
  84:{qx:0.049274,lx:64080,dx:3158},
  85:{qx:0.055833,lx:60923,dx:3402},
  86:{qx:0.063329,lx:57521,dx:3643},
  87:{qx:0.071889,lx:53879,dx:3873},
  88:{qx:0.081660,lx:50005,dx:4083},
  89:{qx:0.092798,lx:45922,dx:4261},
  90:{qx:0.105476,lx:41660,dx:4394},
  91:{qx:0.119875,lx:37266,dx:4467},
  92:{qx:0.136184,lx:32799,dx:4467},
  93:{qx:0.154594,lx:28332,dx:4380},
  94:{qx:0.175291,lx:23952,dx:4199},
  95:{qx:0.198441,lx:19754,dx:3920},
  96:{qx:0.224184,lx:15834,dx:3550},
  97:{qx:0.252613,lx:12284,dx:3103},
  98:{qx:0.283760,lx:9181,dx:2605},
  99:{qx:0.317576,lx:6576,dx:2088},
  100:{qx:0.353919,lx:4487,dx:1588},
  101:{qx:0.392540,lx:2899,dx:1138},
  102:{qx:0.433078,lx:1761,dx:763},
  103:{qx:0.475068,lx:998,dx:474},
  104:{qx:0.517949,lx:524,dx:271},
  105:{qx:0.561099,lx:253,dx:142},
  106:{qx:0.603861,lx:111,dx:67},
  107:{qx:0.645589,lx:44,dx:28},
  108:{qx:0.685682,lx:16,dx:11},
  109:{qx:0.723620,lx:5,dx:4},
  110:{qx:0.758991,lx:1,dx:1}
};

function actualizarAlfa() {
  const admin = Number(document.getElementById("gastosAdmin").value) || 0;
  const adq = Number(document.getElementById("gastosAdq").value) || 0;
  const uti = Number(document.getElementById("utilidades").value) || 0;
  document.getElementById("alfa").value = (admin + adq + uti).toFixed(2);
}

function calcularA(edad, plazo, interes) {
  if (plazo <= 0) return 0;

  const v = 1 / (1 + interes);
  const lxBase = mortalidad[edad].lx;
  let suma = 0;

  for (let k = 0; k < plazo; k++) {
    suma += Math.pow(v, k + 1) * (mortalidad[edad + k].dx / lxBase);
  }

  return suma;
}

function calcularAnualidad(edad, plazo, interes) {
  if (plazo <= 0) return 0;

  const v = 1 / (1 + interes);
  const lxBase = mortalidad[edad].lx;
  let suma = 0;

  for (let k = 0; k < plazo; k++) {
    suma += Math.pow(v, k) * (mortalidad[edad + k].lx / lxBase);
  }

  return suma;
}

function calcularSeguro() {
  actualizarAlfa();

  const edad = Number(document.getElementById("edad").value);
  const sumaAsegurada = Number(document.getElementById("suma").value);
  const interes = Number(document.getElementById("interes").value) / 100;
  const alfa = Number(document.getElementById("alfa").value) / 100;

  if (edad < 18 || edad > 65 || isNaN(edad)) {
    alert("Debes poner una edad dentro del rango de 18 a 65 años.");
    return;
  }

  const n = 5;

  const AInicial = calcularA(edad, n, interes);
  const aInicial = calcularAnualidad(edad, n, interes);

  const pnn = (sumaAsegurada * AInicial) / aInicial;
  const primaTarifa = pnn / (1 - alfa);

  document.getElementById("pnn").textContent = pnn.toFixed(2);
  document.getElementById("tarifa").textContent = primaTarifa.toFixed(2);
  document.getElementById("total").textContent = primaTarifa.toFixed(2);

  const edades = [];
  const tiempos = [];
  const valoresA = [];
  const valoresa = [];
  const reservas = [];

  for (let t = 0; t <= n; t++) {
    const edadActual = edad + t;
    const plazoRestante = n - t;

    const ARestante = calcularA(edadActual, plazoRestante, interes);
    const aRestante = calcularAnualidad(edadActual, plazoRestante, interes);

    let reserva = (sumaAsegurada * ARestante) - (pnn * aRestante);

    if (Math.abs(reserva) < 0.01) reserva = 0;

    edades.push(edadActual);
    tiempos.push(t);
    valoresA.push(ARestante);
    valoresa.push(aRestante);
    reservas.push(reserva);
  }

  llenarTabla(edades, tiempos, valoresA, valoresa, reservas);
  crearGrafica(tiempos, reservas);
}

function llenarTabla(edades, tiempos, valoresA, valoresa, reservas) {
  let html = "";

  for (let i = 0; i < edades.length; i++) {
    html += `
      <tr>
        <td>${edades[i]}</td>
        <td>${tiempos[i]}</td>
        <td>${valoresA[i].toFixed(8)}</td>
        <td>${valoresa[i].toFixed(6)}</td>
        <td>$${reservas[i].toFixed(2)}</td>
      </tr>
    `;
  }

  document.getElementById("tablaReserva").innerHTML = html;
}

function crearGrafica(tiempos, reservas) {
  const ctx = document.getElementById("graficaReserva");

  if (grafica) {
    grafica.destroy();
  }

  grafica = new Chart(ctx, {
    type: "line",
    data: {
      labels: tiempos,
      datasets: [{
        label: "Reserva Matemática",
        data: reservas,
        tension: 0.3,
        fill: false,
        pointRadius: 5
      }]
    },
    options: {
      responsive: true,
      scales: {
        x: {
          title: {
            display: true,
            text: "Año de la póliza (t)"
          }
        },
        y: {
          title: {
            display: true,
            text: "Reserva Matemática ($)"
          }
        }
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("btnCalcular").addEventListener("click", calcularSeguro);

  document.getElementById("gastosAdmin").addEventListener("input", actualizarAlfa);
  document.getElementById("gastosAdq").addEventListener("input", actualizarAlfa);
  document.getElementById("utilidades").addEventListener("input", actualizarAlfa);

  actualizarAlfa();
});