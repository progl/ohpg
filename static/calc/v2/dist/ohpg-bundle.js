var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// app/calc/static/calc/v2/js/model/core/microSaltTypes.js
function getSaltType(element, typeId) {
  const types = MICRO_SALT_TYPES[element];
  if (!types) return null;
  return types.find((t2) => t2.id === typeId) || null;
}
function getDefaultSaltType(element) {
  const types = MICRO_SALT_TYPES[element];
  return types ? types[0] : null;
}
function createEmptySource(element, typeId = null) {
  const saltType = typeId ? getSaltType(element, typeId) : getDefaultSaltType(element);
  if (!saltType) {
    console.warn(`\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442: ${element}`);
    return null;
  }
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    type: saltType.id,
    percent: saltType.defaultPercent,
    grams: 0,
    gl: 10,
    // Концентрация маточного раствора г/л
    tara: 1e3,
    // Объём тары мл
    price: 0
    // Цена за кг
  };
}
var MICRO_SALT_TYPES, MAX_SOURCES_PER_ELEMENT, MICRO_ELEMENTS, MICRO_ELEMENT_NAMES;
var init_microSaltTypes = __esm({
  "app/calc/static/calc/v2/js/model/core/microSaltTypes.js"() {
    MICRO_SALT_TYPES = {
      fe: [
        { id: "edta", name: "Fe-EDTA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430 EDTA", defaultPercent: 13, formula: "C\u2081\u2080H\u2081\u2082FeN\u2082NaO\u2088" },
        { id: "dtpa", name: "Fe-DTPA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430 DTPA", defaultPercent: 11, formula: "C\u2081\u2084H\u2081\u2088FeN\u2083O\u2081\u2080" },
        { id: "eddha", name: "Fe-EDDHA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430 EDDHA", defaultPercent: 6, formula: "C\u2081\u2088H\u2081\u2086FeN\u2082O\u2086" },
        { id: "sulfate", name: "FeSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430", defaultPercent: 20, formula: "FeSO\u2084\xB77H\u2082O" },
        { id: "gluconate", name: "Fe-\u0433\u043B\u044E\u043A\u043E\u043D\u0430\u0442", fullName: "\u0413\u043B\u044E\u043A\u043E\u043D\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430", defaultPercent: 12, formula: "C\u2081\u2082H\u2082\u2082FeO\u2081\u2084" }
      ],
      mn: [
        { id: "sulfate", name: "MnSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0430\u0440\u0433\u0430\u043D\u0446\u0430", defaultPercent: 32, formula: "MnSO\u2084\xB7H\u2082O" },
        { id: "edta", name: "Mn-EDTA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u043C\u0430\u0440\u0433\u0430\u043D\u0446\u0430 EDTA", defaultPercent: 13, formula: "C\u2081\u2080H\u2081\u2082MnN\u2082NaO\u2088" },
        { id: "chloride", name: "MnCl\u2082", fullName: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043C\u0430\u0440\u0433\u0430\u043D\u0446\u0430", defaultPercent: 28, formula: "MnCl\u2082\xB74H\u2082O" }
      ],
      b: [
        { id: "boric_acid", name: "H\u2083BO\u2083", fullName: "\u0411\u043E\u0440\u043D\u0430\u044F \u043A\u0438\u0441\u043B\u043E\u0442\u0430", defaultPercent: 17, formula: "H\u2083BO\u2083" },
        { id: "borax", name: "Na\u2082B\u2084O\u2087", fullName: "\u0411\u0443\u0440\u0430 (\u0442\u0435\u0442\u0440\u0430\u0431\u043E\u0440\u0430\u0442 \u043D\u0430\u0442\u0440\u0438\u044F)", defaultPercent: 11, formula: "Na\u2082B\u2084O\u2087\xB710H\u2082O" },
        { id: "solubor", name: "\u0421\u043E\u043B\u044E\u0431\u043E\u0440", fullName: "\u0421\u043E\u043B\u044E\u0431\u043E\u0440", defaultPercent: 20, formula: "Na\u2082B\u2088O\u2081\u2083\xB74H\u2082O" }
      ],
      zn: [
        { id: "sulfate", name: "ZnSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u0446\u0438\u043D\u043A\u0430", defaultPercent: 23, formula: "ZnSO\u2084\xB77H\u2082O" },
        { id: "edta", name: "Zn-EDTA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u0446\u0438\u043D\u043A\u0430 EDTA", defaultPercent: 15, formula: "C\u2081\u2080H\u2081\u2082N\u2082NaO\u2088Zn" },
        { id: "chloride", name: "ZnCl\u2082", fullName: "\u0425\u043B\u043E\u0440\u0438\u0434 \u0446\u0438\u043D\u043A\u0430", defaultPercent: 48, formula: "ZnCl\u2082" },
        { id: "oxide", name: "ZnO", fullName: "\u041E\u043A\u0441\u0438\u0434 \u0446\u0438\u043D\u043A\u0430", defaultPercent: 80, formula: "ZnO" }
      ],
      cu: [
        { id: "sulfate", name: "CuSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0435\u0434\u0438", defaultPercent: 25, formula: "CuSO\u2084\xB75H\u2082O" },
        { id: "edta", name: "Cu-EDTA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u043C\u0435\u0434\u0438 EDTA", defaultPercent: 15, formula: "C\u2081\u2080H\u2081\u2082CuN\u2082NaO\u2088" },
        { id: "chloride", name: "CuCl\u2082", fullName: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043C\u0435\u0434\u0438", defaultPercent: 37, formula: "CuCl\u2082\xB72H\u2082O" }
      ],
      mo: [
        { id: "sodium", name: "Na\u2082MoO\u2084", fullName: "\u041C\u043E\u043B\u0438\u0431\u0434\u0430\u0442 \u043D\u0430\u0442\u0440\u0438\u044F", defaultPercent: 39, formula: "Na\u2082MoO\u2084\xB72H\u2082O" },
        { id: "ammonium", name: "(NH\u2084)\u2086Mo\u2087O\u2082\u2084", fullName: "\u041C\u043E\u043B\u0438\u0431\u0434\u0430\u0442 \u0430\u043C\u043C\u043E\u043D\u0438\u044F", defaultPercent: 54, formula: "(NH\u2084)\u2086Mo\u2087O\u2082\u2084\xB74H\u2082O" }
      ],
      co: [
        { id: "sulfate", name: "CoSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043A\u043E\u0431\u0430\u043B\u044C\u0442\u0430", defaultPercent: 21, formula: "CoSO\u2084\xB77H\u2082O" },
        { id: "chloride", name: "CoCl\u2082", fullName: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043A\u043E\u0431\u0430\u043B\u044C\u0442\u0430", defaultPercent: 25, formula: "CoCl\u2082\xB76H\u2082O" },
        { id: "nitrate", name: "Co(NO\u2083)\u2082", fullName: "\u041D\u0438\u0442\u0440\u0430\u0442 \u043A\u043E\u0431\u0430\u043B\u044C\u0442\u0430", defaultPercent: 20, formula: "Co(NO\u2083)\u2082\xB76H\u2082O" }
      ],
      si: [
        { id: "potassium", name: "K\u2082SiO\u2083", fullName: "\u0421\u0438\u043B\u0438\u043A\u0430\u0442 \u043A\u0430\u043B\u0438\u044F", defaultPercent: 18, formula: "K\u2082SiO\u2083" },
        { id: "sodium", name: "Na\u2082SiO\u2083", fullName: "\u041C\u0435\u0442\u0430\u0441\u0438\u043B\u0438\u043A\u0430\u0442 \u043D\u0430\u0442\u0440\u0438\u044F", defaultPercent: 23, formula: "Na\u2082SiO\u2083\xB79H\u2082O" }
      ]
    };
    MAX_SOURCES_PER_ELEMENT = 5;
    MICRO_ELEMENTS = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
    MICRO_ELEMENT_NAMES = {
      fe: { symbol: "Fe", name: "\u0416\u0435\u043B\u0435\u0437\u043E", color: "#dc2626" },
      mn: { symbol: "Mn", name: "\u041C\u0430\u0440\u0433\u0430\u043D\u0435\u0446", color: "#7c3aed" },
      b: { symbol: "B", name: "\u0411\u043E\u0440", color: "#059669" },
      zn: { symbol: "Zn", name: "\u0426\u0438\u043D\u043A", color: "#0284c7" },
      cu: { symbol: "Cu", name: "\u041C\u0435\u0434\u044C", color: "#ea580c" },
      mo: { symbol: "Mo", name: "\u041C\u043E\u043B\u0438\u0431\u0434\u0435\u043D", color: "#4f46e5" },
      co: { symbol: "Co", name: "\u041A\u043E\u0431\u0430\u043B\u044C\u0442", color: "#db2777" },
      si: { symbol: "Si", name: "\u041A\u0440\u0435\u043C\u043D\u0438\u0439", color: "#64748b" }
    };
  }
});

// app/calc/static/calc/v2/js/model/core/utils.js
function safeNum(value, defaultValue = 0) {
  const num = Number(value);
  return isFinite(num) ? num : defaultValue;
}
function safeMul(a, b) {
  return safeNum(a) * safeNum(b);
}
function safeDiv(a, b, defaultValue = 0) {
  const numA = safeNum(a);
  const numB = safeNum(b);
  return numB !== 0 ? numA / numB : defaultValue;
}
function round(value, decimals = 2) {
  const multiplier = Math.pow(10, decimals);
  return Math.round(safeNum(value) * multiplier) / multiplier;
}
function calcEffectiveConcentration(gl, tara, baseTara = 1e3) {
  const concentration = gl || 100;
  const currentTara = tara || baseTara;
  return concentration * (baseTara / currentTara);
}
function calcDensity(gl, purity, divisor, base, k1, k2) {
  if (purity === 0) return 0;
  const kmol = gl / (divisor / purity);
  return base + k1 * kmol + k2 * Math.pow(kmol, 2);
}
var init_utils = __esm({
  "app/calc/static/calc/v2/js/model/core/utils.js"() {
  }
});

// app/calc/static/calc/v2/js/model/calculations/microSources.js
function initMicroSources() {
  const sources = {};
  for (const element of MICRO_ELEMENTS) {
    sources[element] = [];
  }
  return sources;
}
function migrateOldFieldsToSources(model) {
  const sources = initMicroSources();
  if (model.gfe > 0) {
    sources.fe.push({
      id: "fe-edta-1",
      type: "edta",
      percent: model.dfe || 13,
      grams: model.gfe || 0,
      gl: model.gl_fe || 10,
      tara: model.tara_fe || 1e3,
      price: model.p_fe || 0
    });
  }
  if (model.gfe_2 > 0) {
    sources.fe.push({
      id: "fe-dtpa-1",
      type: "dtpa",
      percent: model.dfe_2 || 11,
      grams: model.gfe_2 || 0,
      gl: model.gl_fe_2 || 10,
      tara: model.tara_fe_2 || 1e3,
      price: model.p_fe_2 || 0
    });
  }
  if (model.gfe_3 > 0) {
    sources.fe.push({
      id: "fe-eddha-1",
      type: "eddha",
      percent: model.dfe_3 || 6,
      grams: model.gfe_3 || 0,
      gl: model.gl_fe_3 || 10,
      tara: model.tara_fe_3 || 1e3,
      price: model.p_fe_3 || 0
    });
  }
  if (sources.fe.length === 0) {
    sources.fe.push(createEmptySource("fe", "edta"));
  }
  if (model.gmn > 0 || model.dmn > 0) {
    sources.mn.push({
      id: "mn-sulfate-1",
      type: "sulfate",
      percent: model.dmn || 32,
      grams: model.gmn || 0,
      gl: model.gl_mn || 10,
      tara: model.tara_mn || 1e3,
      price: model.p_mn || 0
    });
  } else {
    sources.mn.push(createEmptySource("mn", "sulfate"));
  }
  if (model.gb > 0 || model.db > 0) {
    sources.b.push({
      id: "b-boric-1",
      type: "boric_acid",
      percent: model.db || 17,
      grams: model.gb || 0,
      gl: model.gl_b || 10,
      tara: model.tara_b || 1e3,
      price: model.p_b || 0
    });
  } else {
    sources.b.push(createEmptySource("b", "boric_acid"));
  }
  if (model.gzn > 0 || model.dzn > 0) {
    sources.zn.push({
      id: "zn-sulfate-1",
      type: "sulfate",
      percent: model.dzn || 23,
      grams: model.gzn || 0,
      gl: model.gl_zn || 10,
      tara: model.tara_zn || 1e3,
      price: model.p_zn || 0
    });
  } else {
    sources.zn.push(createEmptySource("zn", "sulfate"));
  }
  if (model.gcu > 0 || model.dcu > 0) {
    sources.cu.push({
      id: "cu-sulfate-1",
      type: "sulfate",
      percent: model.dcu || 25,
      grams: model.gcu || 0,
      gl: model.gl_cu || 10,
      tara: model.tara_cu || 1e3,
      price: model.p_cu || 0
    });
  } else {
    sources.cu.push(createEmptySource("cu", "sulfate"));
  }
  if (model.gmo > 0 || model.dmo > 0) {
    sources.mo.push({
      id: "mo-sodium-1",
      type: "sodium",
      percent: model.dmo || 39,
      grams: model.gmo || 0,
      gl: model.gl_mo || 10,
      tara: model.tara_mo || 1e3,
      price: model.p_mo || 0
    });
  } else {
    sources.mo.push(createEmptySource("mo", "sodium"));
  }
  if (model.gco > 0 || model.dco > 0) {
    sources.co.push({
      id: "co-sulfate-1",
      type: "sulfate",
      percent: model.dco || 21,
      grams: model.gco || 0,
      gl: model.gl_co || 10,
      tara: model.tara_co || 1e3,
      price: model.p_co || 0
    });
  } else {
    sources.co.push(createEmptySource("co", "sulfate"));
  }
  if (model.gsi > 0 || model.dsi > 0) {
    sources.si.push({
      id: "si-potassium-1",
      type: "potassium",
      percent: model.dsi || 18,
      grams: model.gsi || 0,
      gl: model.gl_si || 10,
      tara: model.tara_si || 1e3,
      price: model.p_si || 0
    });
  } else {
    sources.si.push(createEmptySource("si", "potassium"));
  }
  return sources;
}
function calcTotalMicroMass(sources) {
  let total = 0;
  for (const element of MICRO_ELEMENTS) {
    for (const source of sources[element] || []) {
      total += source.grams || 0;
    }
  }
  return total;
}
function syncSourcesToOldFields(model, sources) {
  const feSources = sources.fe || [];
  model.gfe = feSources[0]?.grams || 0;
  model.dfe = feSources[0]?.percent || 13;
  model.gfe_2 = feSources[1]?.grams || 0;
  model.dfe_2 = feSources[1]?.percent || 11;
  model.gfe_3 = feSources[2]?.grams || 0;
  model.dfe_3 = feSources[2]?.percent || 6;
  const mnSrc = sources.mn?.[0];
  model.gmn = mnSrc?.grams || 0;
  model.dmn = mnSrc?.percent || 32;
  const bSrc = sources.b?.[0];
  model.gb = bSrc?.grams || 0;
  model.db = bSrc?.percent || 17;
  const znSrc = sources.zn?.[0];
  model.gzn = znSrc?.grams || 0;
  model.dzn = znSrc?.percent || 23;
  const cuSrc = sources.cu?.[0];
  model.gcu = cuSrc?.grams || 0;
  model.dcu = cuSrc?.percent || 25;
  const moSrc = sources.mo?.[0];
  model.gmo = moSrc?.grams || 0;
  model.dmo = moSrc?.percent || 39;
  const coSrc = sources.co?.[0];
  model.gco = coSrc?.grams || 0;
  model.dco = coSrc?.percent || 21;
  const siSrc = sources.si?.[0];
  model.gsi = siSrc?.grams || 0;
  model.dsi = siSrc?.percent || 18;
}
var init_microSources = __esm({
  "app/calc/static/calc/v2/js/model/calculations/microSources.js"() {
    init_microSaltTypes();
  }
});

// app/calc/static/calc/v2/js/model/core/microSaltTypes.js?v=1736521800
function getSaltType2(element, typeId) {
  const types = MICRO_SALT_TYPES2[element];
  if (!types) return null;
  return types.find((t2) => t2.id === typeId) || null;
}
var MICRO_SALT_TYPES2, MICRO_ELEMENTS2;
var init_microSaltTypes2 = __esm({
  "app/calc/static/calc/v2/js/model/core/microSaltTypes.js?v=1736521800"() {
    MICRO_SALT_TYPES2 = {
      fe: [
        { id: "edta", name: "Fe-EDTA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430 EDTA", defaultPercent: 13, formula: "C\u2081\u2080H\u2081\u2082FeN\u2082NaO\u2088" },
        { id: "dtpa", name: "Fe-DTPA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430 DTPA", defaultPercent: 11, formula: "C\u2081\u2084H\u2081\u2088FeN\u2083O\u2081\u2080" },
        { id: "eddha", name: "Fe-EDDHA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430 EDDHA", defaultPercent: 6, formula: "C\u2081\u2088H\u2081\u2086FeN\u2082O\u2086" },
        { id: "sulfate", name: "FeSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430", defaultPercent: 20, formula: "FeSO\u2084\xB77H\u2082O" },
        { id: "gluconate", name: "Fe-\u0433\u043B\u044E\u043A\u043E\u043D\u0430\u0442", fullName: "\u0413\u043B\u044E\u043A\u043E\u043D\u0430\u0442 \u0436\u0435\u043B\u0435\u0437\u0430", defaultPercent: 12, formula: "C\u2081\u2082H\u2082\u2082FeO\u2081\u2084" }
      ],
      mn: [
        { id: "sulfate", name: "MnSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0430\u0440\u0433\u0430\u043D\u0446\u0430", defaultPercent: 32, formula: "MnSO\u2084\xB7H\u2082O" },
        { id: "edta", name: "Mn-EDTA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u043C\u0430\u0440\u0433\u0430\u043D\u0446\u0430 EDTA", defaultPercent: 13, formula: "C\u2081\u2080H\u2081\u2082MnN\u2082NaO\u2088" },
        { id: "chloride", name: "MnCl\u2082", fullName: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043C\u0430\u0440\u0433\u0430\u043D\u0446\u0430", defaultPercent: 28, formula: "MnCl\u2082\xB74H\u2082O" }
      ],
      b: [
        { id: "boric_acid", name: "H\u2083BO\u2083", fullName: "\u0411\u043E\u0440\u043D\u0430\u044F \u043A\u0438\u0441\u043B\u043E\u0442\u0430", defaultPercent: 17, formula: "H\u2083BO\u2083" },
        { id: "borax", name: "Na\u2082B\u2084O\u2087", fullName: "\u0411\u0443\u0440\u0430 (\u0442\u0435\u0442\u0440\u0430\u0431\u043E\u0440\u0430\u0442 \u043D\u0430\u0442\u0440\u0438\u044F)", defaultPercent: 11, formula: "Na\u2082B\u2084O\u2087\xB710H\u2082O" },
        { id: "solubor", name: "\u0421\u043E\u043B\u044E\u0431\u043E\u0440", fullName: "\u0421\u043E\u043B\u044E\u0431\u043E\u0440", defaultPercent: 20, formula: "Na\u2082B\u2088O\u2081\u2083\xB74H\u2082O" }
      ],
      zn: [
        { id: "sulfate", name: "ZnSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u0446\u0438\u043D\u043A\u0430", defaultPercent: 23, formula: "ZnSO\u2084\xB77H\u2082O" },
        { id: "edta", name: "Zn-EDTA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u0446\u0438\u043D\u043A\u0430 EDTA", defaultPercent: 15, formula: "C\u2081\u2080H\u2081\u2082N\u2082NaO\u2088Zn" },
        { id: "chloride", name: "ZnCl\u2082", fullName: "\u0425\u043B\u043E\u0440\u0438\u0434 \u0446\u0438\u043D\u043A\u0430", defaultPercent: 48, formula: "ZnCl\u2082" },
        { id: "oxide", name: "ZnO", fullName: "\u041E\u043A\u0441\u0438\u0434 \u0446\u0438\u043D\u043A\u0430", defaultPercent: 80, formula: "ZnO" }
      ],
      cu: [
        { id: "sulfate", name: "CuSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0435\u0434\u0438", defaultPercent: 25, formula: "CuSO\u2084\xB75H\u2082O" },
        { id: "edta", name: "Cu-EDTA", fullName: "\u0425\u0435\u043B\u0430\u0442 \u043C\u0435\u0434\u0438 EDTA", defaultPercent: 15, formula: "C\u2081\u2080H\u2081\u2082CuN\u2082NaO\u2088" },
        { id: "chloride", name: "CuCl\u2082", fullName: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043C\u0435\u0434\u0438", defaultPercent: 37, formula: "CuCl\u2082\xB72H\u2082O" }
      ],
      mo: [
        { id: "sodium", name: "Na\u2082MoO\u2084", fullName: "\u041C\u043E\u043B\u0438\u0431\u0434\u0430\u0442 \u043D\u0430\u0442\u0440\u0438\u044F", defaultPercent: 39, formula: "Na\u2082MoO\u2084\xB72H\u2082O" },
        { id: "ammonium", name: "(NH\u2084)\u2086Mo\u2087O\u2082\u2084", fullName: "\u041C\u043E\u043B\u0438\u0431\u0434\u0430\u0442 \u0430\u043C\u043C\u043E\u043D\u0438\u044F", defaultPercent: 54, formula: "(NH\u2084)\u2086Mo\u2087O\u2082\u2084\xB74H\u2082O" }
      ],
      co: [
        { id: "sulfate", name: "CoSO\u2084", fullName: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043A\u043E\u0431\u0430\u043B\u044C\u0442\u0430", defaultPercent: 21, formula: "CoSO\u2084\xB77H\u2082O" },
        { id: "chloride", name: "CoCl\u2082", fullName: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043A\u043E\u0431\u0430\u043B\u044C\u0442\u0430", defaultPercent: 25, formula: "CoCl\u2082\xB76H\u2082O" },
        { id: "nitrate", name: "Co(NO\u2083)\u2082", fullName: "\u041D\u0438\u0442\u0440\u0430\u0442 \u043A\u043E\u0431\u0430\u043B\u044C\u0442\u0430", defaultPercent: 20, formula: "Co(NO\u2083)\u2082\xB76H\u2082O" }
      ],
      si: [
        { id: "potassium", name: "K\u2082SiO\u2083", fullName: "\u0421\u0438\u043B\u0438\u043A\u0430\u0442 \u043A\u0430\u043B\u0438\u044F", defaultPercent: 18, formula: "K\u2082SiO\u2083" },
        { id: "sodium", name: "Na\u2082SiO\u2083", fullName: "\u041C\u0435\u0442\u0430\u0441\u0438\u043B\u0438\u043A\u0430\u0442 \u043D\u0430\u0442\u0440\u0438\u044F", defaultPercent: 23, formula: "Na\u2082SiO\u2083\xB79H\u2082O" }
      ]
    };
    MICRO_ELEMENTS2 = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
  }
});

// app/calc/static/calc/v2/js/utils/logger.js
var LOG_LEVELS, LOG_CATEGORIES, Logger, logger;
var init_logger = __esm({
  "app/calc/static/calc/v2/js/utils/logger.js"() {
    LOG_LEVELS = {
      DEBUG: 0,
      INFO: 1,
      WARN: 2,
      ERROR: 3,
      NONE: 99
    };
    LOG_CATEGORIES = {
      INIT: "INIT",
      MODEL: "MODEL",
      VIEW: "VIEW",
      API: "API",
      STORAGE: "STORAGE",
      CALC: "CALC",
      USER: "USER"
    };
    Logger = class {
      constructor() {
        this.level = this.loadLogLevel();
        this.categories = this.loadLogCategories();
        this.maxHistorySize = 100;
        this.history = [];
        this.timers = /* @__PURE__ */ new Map();
        console.info("[Logger] \u0418\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D", {
          level: this.getLevelName(this.level),
          categories: Array.from(this.categories),
          historySize: this.maxHistorySize
        });
      }
      /**
       * Загрузить уровень логирования из localStorage
       */
      loadLogLevel() {
        const saved = localStorage.getItem("hpg_log_level");
        if (saved && LOG_LEVELS[saved] !== void 0) {
          return LOG_LEVELS[saved];
        }
        return LOG_LEVELS.INFO;
      }
      /**
       * Загрузить категории из localStorage
       */
      loadLogCategories() {
        const saved = localStorage.getItem("hpg_log_categories");
        if (saved) {
          try {
            return new Set(JSON.parse(saved));
          } catch (e) {
            console.warn("[Logger] \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0439:", e);
          }
        }
        return new Set(Object.values(LOG_CATEGORIES));
      }
      /**
       * Установить уровень логирования
       * @param {string} level - Название уровня (DEBUG, INFO, WARN, ERROR, NONE)
       */
      setLevel(level) {
        const levelName = level.toUpperCase();
        if (LOG_LEVELS[levelName] !== void 0) {
          this.level = LOG_LEVELS[levelName];
          localStorage.setItem("hpg_log_level", levelName);
          console.info("[Logger] \u0423\u0440\u043E\u0432\u0435\u043D\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D:", levelName);
        } else {
          console.error("[Logger] \u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C:", level);
        }
      }
      /**
       * Включить/выключить категорию
       * @param {string} category - Категория
       * @param {boolean} enabled - Включить или выключить
       */
      setCategory(category, enabled) {
        if (enabled) {
          this.categories.add(category);
        } else {
          this.categories.delete(category);
        }
        localStorage.setItem("hpg_log_categories", JSON.stringify(Array.from(this.categories)));
        console.info("[Logger] \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F", category, enabled ? "\u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430" : "\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430");
      }
      /**
       * Включить все категории
       */
      enableAllCategories() {
        this.categories = new Set(Object.values(LOG_CATEGORIES));
        localStorage.setItem("hpg_log_categories", JSON.stringify(Array.from(this.categories)));
        console.info("[Logger] \u0412\u0441\u0435 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B");
      }
      /**
       * Проверить можно ли логировать
       */
      canLog(level, category) {
        if (this.level > level) return false;
        if (!this.categories.has(category)) return false;
        return true;
      }
      /**
       * Получить название уровня
       */
      getLevelName(level) {
        return Object.keys(LOG_LEVELS).find((key) => LOG_LEVELS[key] === level) || "UNKNOWN";
      }
      /**
       * Форматировать лог
       */
      formatLog(level, category, message, data) {
        const timestamp = (/* @__PURE__ */ new Date()).toISOString().substr(11, 12);
        const levelName = this.getLevelName(level).padEnd(5);
        const categoryName = category.padEnd(7);
        return {
          timestamp,
          level: levelName,
          category: categoryName,
          message,
          data
        };
      }
      /**
       * Добавить в историю
       */
      addToHistory(logEntry) {
        this.history.push(logEntry);
        if (this.history.length > this.maxHistorySize) {
          this.history.shift();
        }
      }
      /**
       * DEBUG лог
       */
      debug(category, message, data = null) {
        if (!this.canLog(LOG_LEVELS.DEBUG, category)) return;
        const entry = this.formatLog(LOG_LEVELS.DEBUG, category, message, data);
        this.addToHistory(entry);
        console.debug(
          `%c[${entry.timestamp}] [${entry.level}] [${entry.category}]%c ${message}`,
          "color: #6b7280; font-weight: normal",
          "color: inherit",
          data || ""
        );
      }
      /**
       * INFO лог
       */
      info(category, message, data = null) {
        if (!this.canLog(LOG_LEVELS.INFO, category)) return;
        const entry = this.formatLog(LOG_LEVELS.INFO, category, message, data);
        this.addToHistory(entry);
        console.info(
          `%c[${entry.timestamp}] [${entry.level}] [${entry.category}]%c ${message}`,
          "color: #3b82f6; font-weight: bold",
          "color: inherit",
          data || ""
        );
      }
      /**
       * WARN лог
       */
      warn(category, message, data = null) {
        if (!this.canLog(LOG_LEVELS.WARN, category)) return;
        const entry = this.formatLog(LOG_LEVELS.WARN, category, message, data);
        this.addToHistory(entry);
        console.warn(
          `%c[${entry.timestamp}] [${entry.level}] [${entry.category}]%c ${message}`,
          "color: #f59e0b; font-weight: bold",
          "color: inherit",
          data || ""
        );
      }
      /**
       * ERROR лог
       */
      error(category, message, error = null) {
        if (!this.canLog(LOG_LEVELS.ERROR, category)) return;
        const entry = this.formatLog(LOG_LEVELS.ERROR, category, message, error);
        this.addToHistory(entry);
        console.error(
          `%c[${entry.timestamp}] [${entry.level}] [${entry.category}]%c ${message}`,
          "color: #ef4444; font-weight: bold",
          "color: inherit",
          error || ""
        );
      }
      /**
       * Группированный лог
       */
      group(category, title, collapsed = false) {
        if (!this.canLog(LOG_LEVELS.INFO, category)) return;
        if (collapsed) {
          console.groupCollapsed(`[${category}] ${title}`);
        } else {
          console.group(`[${category}] ${title}`);
        }
      }
      /**
       * Закрыть группу
       */
      groupEnd() {
        console.groupEnd();
      }
      /**
       * Начать замер времени
       */
      time(label) {
        this.timers.set(label, performance.now());
      }
      /**
       * Закончить замер времени
       */
      timeEnd(label, category = LOG_CATEGORIES.CALC) {
        if (!this.timers.has(label)) {
          this.warn(category, `\u0422\u0430\u0439\u043C\u0435\u0440 "${label}" \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D`);
          return;
        }
        const duration = performance.now() - this.timers.get(label);
        this.timers.delete(label);
        this.info(category, `\u23F1\uFE0F ${label}: ${duration.toFixed(2)}ms`);
        return duration;
      }
      /**
       * Получить историю логов
       */
      getHistory(count = 50) {
        return this.history.slice(-count);
      }
      /**
       * Экспортировать историю логов
       */
      exportHistory() {
        const data = {
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          level: this.getLevelName(this.level),
          categories: Array.from(this.categories),
          history: this.history
        };
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `hpg-logs-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        this.info(LOG_CATEGORIES.USER, "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043B\u043E\u0433\u043E\u0432 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0430");
      }
      /**
       * Очистить историю
       */
      clearHistory() {
        this.history = [];
        console.clear();
        this.info(LOG_CATEGORIES.USER, "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043B\u043E\u0433\u043E\u0432 \u043E\u0447\u0438\u0449\u0435\u043D\u0430");
      }
      /**
       * Вывести справку
       */
      help() {
        console.info(`
\u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557
\u2551              HPG Logger v2 - \u0421\u043F\u0440\u0430\u0432\u043A\u0430                       \u2551
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255D

\u{1F527} \u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0443\u0440\u043E\u0432\u043D\u044F \u043B\u043E\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F:
  logger.setLevel('DEBUG')   - \u0412\u0441\u0435 \u043B\u043E\u0433\u0438
  logger.setLevel('INFO')    - INFO, WARN, ERROR
  logger.setLevel('WARN')    - WARN, ERROR
  logger.setLevel('ERROR')   - \u0422\u043E\u043B\u044C\u043A\u043E ERROR
  logger.setLevel('NONE')    - \u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043B\u043E\u0433\u0438

\u{1F4C2} \u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F\u043C\u0438:
  logger.setCategory('MODEL', true)   - \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044E
  logger.setCategory('API', false)    - \u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044E
  logger.enableAllCategories()        - \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0441\u0435

\u{1F4DD} \u041B\u043E\u0433\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435:
  logger.debug('MODEL', '\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435', data)
  logger.info('API', '\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435', data)
  logger.warn('CALC', '\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435', data)
  logger.error('STORAGE', '\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435', error)

\u23F1\uFE0F \u0417\u0430\u043C\u0435\u0440 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438:
  logger.time('recalc')
  ... \u043A\u043E\u0434 ...
  logger.timeEnd('recalc')

\u{1F4CA} \u0418\u0441\u0442\u043E\u0440\u0438\u044F:
  logger.getHistory(50)      - \u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 50 \u0437\u0430\u043F\u0438\u0441\u0435\u0439
  logger.exportHistory()     - \u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432 JSON
  logger.clearHistory()      - \u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E

\u{1F3AF} \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438:
  INIT    - \u0418\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F
  MODEL   - \u041C\u043E\u0434\u0435\u043B\u044C / \u0420\u0430\u0441\u0447\u0435\u0442\u044B
  VIEW    - \u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435
  API     - API \u0437\u0430\u043F\u0440\u043E\u0441\u044B
  STORAGE - \u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 / localStorage
  CALC    - \u0412\u044B\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F
  USER    - \u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F

\u0422\u0435\u043A\u0443\u0449\u0438\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438:
  \u0423\u0440\u043E\u0432\u0435\u043D\u044C: ${this.getLevelName(this.level)}
  \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438: ${Array.from(this.categories).join(", ")}
        `);
      }
    };
    logger = new Logger();
    if (typeof window !== "undefined") {
      window.logger = logger;
    }
  }
});

// app/calc/static/calc/v2/js/model/core/constants.js
var MOLAR_MASSES, CALC_MODES, SALT_GRAMMS, SALT_COMPOSITIONS, MACRO_SALT_TYPES, MICRO_FIELDS, NITROGEN_FORMS, ALL_NUTRIENT_FIELDS;
var init_constants = __esm({
  "app/calc/static/calc/v2/js/model/core/constants.js"() {
    MOLAR_MASSES = {
      N: 14.0067,
      NO3: 62.0049,
      NH4: 18.0385,
      P: 30.973762,
      K: 39.0983,
      Ca: 40.078,
      Mg: 24.305,
      S: 32.065,
      Cl: 35.453,
      H: 1.008,
      Fe: 55.845,
      Mn: 54.938045,
      B: 10.811,
      Zn: 65.38,
      Cu: 63.546,
      Mo: 95.96,
      Co: 58.933195,
      Si: 28.0855
    };
    CALC_MODES = {
      MACRO: {
        K: "K",
        // Расчет через калий (с K2SO4)
        Mg: "Mg",
        // Расчет через магний (с Mg(NO3)2)
        HYBRID: "Hybrid"
        // Гибридный режим (использует обе соли одновременно)
      },
      MICRO: {
        SALTS: "u",
        // Расчет через отдельные соли
        COMPLEX: "b"
        // Расчет через микрокомплекс
      }
    };
    SALT_GRAMMS = [
      "cano3",
      "kno3",
      "nh4no3",
      "mgso4",
      "kh2po4",
      "k2so4",
      "mgno3",
      "cacl2"
    ];
    SALT_COMPOSITIONS = {
      // Ca(NO3)2·4H2O - Кальциевая селитра 4-водная
      // M = 236.15 г/моль
      cano3: {
        molar_mass: 236.15,
        ca: 16.97,
        // 40.078 / 236.15 * 100
        no3: 11.87,
        // 2 * 14.0067 / 236.15 * 100 (NO3-N, азот в нитратной форме)
        n: 11.87,
        // Общий азот = NO3-N (нет NH4)
        nh4: 0.7
        // Типичная примесь аммония в техническом продукте
      },
      // KNO3 - Калиевая селитра
      // M = 101.10 г/моль
      kno3: {
        molar_mass: 101.1,
        k: 38.67,
        // 39.0983 / 101.10 * 100
        no3: 13.86,
        // 14.0067 / 101.10 * 100 (NO3-N)
        n: 13.86
      },
      // NH4NO3 - Аммиачная селитра
      // M = 80.04 г/моль
      nh4no3: {
        molar_mass: 80.04,
        nh4: 17.5,
        // 14.0067 / 80.04 * 100 (NH4-N)
        no3: 17.5,
        // 14.0067 / 80.04 * 100 (NO3-N)
        n: 35
        // Общий азот = NH4-N + NO3-N
      },
      // MgSO4·7H2O - Сульфат магния 7-водный (эпсомит)
      // M = 246.47 г/моль
      mgso4: {
        molar_mass: 246.47,
        mg: 9.86,
        // 24.305 / 246.47 * 100
        s: 13.01
        // 32.065 / 246.47 * 100
      },
      // KH2PO4 - Монофосфат калия
      // M = 136.09 г/моль
      kh2po4: {
        molar_mass: 136.09,
        k: 28.73,
        // 39.0983 / 136.09 * 100
        p: 22.76
        // 30.973762 / 136.09 * 100
      },
      // K2SO4 - Сульфат калия
      // M = 174.26 г/моль
      k2so4: {
        molar_mass: 174.26,
        k: 44.87,
        // 2 * 39.0983 / 174.26 * 100
        s: 18.4
        // 32.065 / 174.26 * 100
      },
      // Mg(NO3)2·6H2O - Магниевая селитра 6-водная
      // M = 256.41 г/моль
      mgno3: {
        molar_mass: 256.41,
        mg: 9.48,
        // 24.305 / 256.41 * 100
        no3: 10.93,
        // 2 * 14.0067 / 256.41 * 100 (NO3-N)
        n: 10.93
      },
      // CaCl2·2H2O - Хлорид кальция 2-водный
      // M = 147.01 г/моль
      cacl2: {
        molar_mass: 147.01,
        ca: 27.26,
        // 40.078 / 147.01 * 100
        cl: 48.23
        // 2 * 35.453 / 147.01 * 100
      }
    };
    MACRO_SALT_TYPES = {
      cano3: [
        {
          id: "4h2o",
          label: "\u041A\u0430\u043B\u044C\u0446. \u0441\u0435\u043B\u0438\u0442\u0440\u0430 4-\u0432\u043E\u0434\u043D\u0430\u044F",
          formula: "Ca(NO\u2083)\u2082\xB74H\u2082O",
          ca: 16.97,
          no3: 11.87,
          n: 11.87,
          nh4: 0.7,
          model_fields: { cano3_ca: "ca", cano3_no3: "no3", cano3_n: "n" }
        },
        {
          id: "anhyd",
          label: "\u041A\u0430\u043B\u044C\u0446. \u0441\u0435\u043B\u0438\u0442\u0440\u0430 \u0431\u0435\u0437\u0432\u043E\u0434\u043D\u0430\u044F",
          formula: "Ca(NO\u2083)\u2082",
          ca: 24.42,
          no3: 17.08,
          n: 17.08,
          nh4: 0,
          model_fields: { cano3_ca: "ca", cano3_no3: "no3", cano3_n: "n" }
        },
        {
          id: "yara",
          label: "\u041A\u0430\u043B\u044C\u0446. \u0441\u0435\u043B\u0438\u0442\u0440\u0430 (\u042F\u0440\u0430)",
          formula: "Ca(NO\u2083)\u2082\xB74H\u2082O",
          ca: 16.97,
          no3: 11.87,
          n: 11.87,
          nh4: 0.7,
          model_fields: { cano3_ca: "ca", cano3_no3: "no3", cano3_n: "n" }
        },
        {
          id: "fertika",
          label: "\u041A\u0430\u043B\u044C\u0446. \u0441\u0435\u043B\u0438\u0442\u0440\u0430 (\u0424\u0435\u0440\u0442\u0438\u043A\u0430)",
          formula: "Ca(NO\u2083)\u2082\xB74H\u2082O",
          ca: 22.87,
          no3: 16.8,
          n: 16.8,
          nh4: 0.2,
          model_fields: { cano3_ca: "ca", cano3_no3: "no3", cano3_n: "n" }
        }
      ],
      kno3: [
        {
          id: "std",
          label: "\u041A\u0430\u043B\u0438\u0435\u0432\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430",
          formula: "KNO\u2083",
          k: 38.67,
          no3: 13.86,
          n: 13.86,
          model_fields: { kno3_k: "k", kno3_no3: "no3", kno3_n: "n" }
        },
        {
          id: "yara",
          label: "\u041A\u0430\u043B\u0438\u0435\u0432\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430 (\u042F\u0440\u0430)",
          formula: "KNO\u2083",
          k: 38.35,
          no3: 13.7,
          n: 13.7,
          model_fields: { kno3_k: "k", kno3_no3: "no3", kno3_n: "n" }
        },
        {
          id: "tech",
          label: "\u041A\u0430\u043B\u0438\u0435\u0432\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430 \u0442\u0435\u0445\u043D.",
          formula: "KNO\u2083",
          k: 38,
          no3: 13.6,
          n: 13.6,
          model_fields: { kno3_k: "k", kno3_no3: "no3", kno3_n: "n" }
        }
      ],
      nh4no3: [
        {
          id: "std",
          label: "\u0410\u043C\u043C\u0438\u0430\u0447\u043D\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430",
          formula: "NH\u2084NO\u2083",
          nh4: 17.5,
          no3: 17.5,
          n: 35,
          model_fields: { nh4no3_nh4: "nh4", nh4no3_no3: "no3", nh4no3_n: "n" }
        },
        {
          id: "gran",
          label: "\u0410\u043C\u043C\u0438\u0430\u0447\u043D\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430 \u0433\u0440\u0430\u043D.",
          formula: "NH\u2084NO\u2083",
          nh4: 17.5,
          no3: 17.5,
          n: 35,
          model_fields: { nh4no3_nh4: "nh4", nh4no3_no3: "no3", nh4no3_n: "n" }
        }
      ],
      mgso4: [
        {
          id: "7h2o",
          label: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0430\u0433\u043D\u0438\u044F 7-\u0432\u043E\u0434\u043D.",
          formula: "MgSO\u2084\xB77H\u2082O",
          mg: 9.86,
          s: 13.01,
          model_fields: { mgso4_mg: "mg", mgso4_s: "s" }
        },
        {
          id: "7h2o_alt",
          label: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0430\u0433\u043D\u0438\u044F (\u0430\u043B\u044C\u0442.)",
          formula: "MgSO\u2084\xB77H\u2082O",
          mg: 9.65,
          s: 13.01,
          model_fields: { mgso4_mg: "mg", mgso4_s: "s" }
        },
        {
          id: "1h2o",
          label: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0430\u0433\u043D\u0438\u044F 1-\u0432\u043E\u0434\u043D.",
          formula: "MgSO\u2084\xB7H\u2082O",
          mg: 17.57,
          s: 23.17,
          model_fields: { mgso4_mg: "mg", mgso4_s: "s" }
        },
        {
          id: "anhyd",
          label: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0430\u0433\u043D\u0438\u044F \u0431\u0435\u0437\u0432\u043E\u0434\u043D.",
          formula: "MgSO\u2084",
          mg: 20.19,
          s: 26.64,
          model_fields: { mgso4_mg: "mg", mgso4_s: "s" }
        },
        {
          id: "eng",
          label: "\u0410\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0430\u044F \u0441\u043E\u043B\u044C",
          formula: "MgSO\u2084\xB77H\u2082O",
          mg: 9.8,
          s: 13,
          model_fields: { mgso4_mg: "mg", mgso4_s: "s" }
        }
      ],
      kh2po4: [
        {
          id: "std",
          label: "\u041C\u043E\u043D\u043E\u0444\u043E\u0441\u0444\u0430\u0442 \u043A\u0430\u043B\u0438\u044F",
          formula: "KH\u2082PO\u2084",
          k: 28.73,
          p: 22.76,
          model_fields: { kh2po4_k: "k", kh2po4_p: "p" }
        },
        {
          id: "yara",
          label: "\u041C\u043E\u043D\u043E\u0444\u043E\u0441\u0444\u0430\u0442 \u043A\u0430\u043B\u0438\u044F (\u042F\u0440\u0430)",
          formula: "KH\u2082PO\u2084",
          k: 28.73,
          p: 22.76,
          model_fields: { kh2po4_k: "k", kh2po4_p: "p" }
        },
        {
          id: "buysk",
          label: "\u041C\u043E\u043D\u043E\u0444\u043E\u0441\u0444\u0430\u0442 \u043A\u0430\u043B\u0438\u044F (\u0411\u0443\u0439\u0441\u043A\u0438\u0435)",
          formula: "KH\u2082PO\u2084",
          k: 28.7,
          p: 22.7,
          model_fields: { kh2po4_k: "k", kh2po4_p: "p" }
        }
      ],
      k2so4: [
        {
          id: "std",
          label: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043A\u0430\u043B\u0438\u044F",
          formula: "K\u2082SO\u2084",
          k: 44.87,
          s: 18.4,
          model_fields: { k2so4_k: "k", k2so4_s: "s" }
        },
        {
          id: "yara",
          label: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043A\u0430\u043B\u0438\u044F (\u042F\u0440\u0430)",
          formula: "K\u2082SO\u2084",
          k: 44.87,
          s: 18.4,
          model_fields: { k2so4_k: "k", k2so4_s: "s" }
        },
        {
          id: "tech",
          label: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043A\u0430\u043B\u0438\u044F \u0442\u0435\u0445\u043D.",
          formula: "K\u2082SO\u2084",
          k: 43.9,
          s: 18,
          model_fields: { k2so4_k: "k", k2so4_s: "s" }
        }
      ],
      mgno3: [
        {
          id: "6h2o",
          label: "\u041C\u0430\u0433\u043D\u0438\u0435\u0432\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430 6-\u0432\u043E\u0434\u043D.",
          formula: "Mg(NO\u2083)\u2082\xB76H\u2082O",
          mg: 9.48,
          no3: 10.93,
          n: 10.93,
          model_fields: { mgno3_mg: "mg", mgno3_no3: "no3", mgno3_n: "n" }
        },
        {
          id: "yara",
          label: "\u041C\u0430\u0433\u043D\u0438\u0435\u0432\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430 (\u042F\u0440\u0430)",
          formula: "Mg(NO\u2083)\u2082\xB76H\u2082O",
          mg: 9.48,
          no3: 10.93,
          n: 10.93,
          model_fields: { mgno3_mg: "mg", mgno3_no3: "no3", mgno3_n: "n" }
        },
        {
          id: "anhyd",
          label: "\u041C\u0430\u0433\u043D\u0438\u0435\u0432\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430 \u0431\u0435\u0437\u0432\u043E\u0434\u043D.",
          formula: "Mg(NO\u2083)\u2082",
          mg: 16.39,
          no3: 18.9,
          n: 18.9,
          model_fields: { mgno3_mg: "mg", mgno3_no3: "no3", mgno3_n: "n" }
        }
      ],
      cacl2: [
        {
          id: "2h2o",
          label: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043A\u0430\u043B\u044C\u0446\u0438\u044F 2-\u0432\u043E\u0434\u043D.",
          formula: "CaCl\u2082\xB72H\u2082O",
          ca: 27.26,
          cl: 48.23,
          model_fields: { cacl2_ca: "ca", cacl2_cl: "cl" }
        },
        {
          id: "6h2o",
          label: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043A\u0430\u043B\u044C\u0446\u0438\u044F 6-\u0432\u043E\u0434\u043D.",
          formula: "CaCl\u2082\xB76H\u2082O",
          ca: 18.29,
          cl: 32.36,
          model_fields: { cacl2_ca: "ca", cacl2_cl: "cl" }
        },
        {
          id: "anhyd",
          label: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043A\u0430\u043B\u044C\u0446\u0438\u044F \u0431\u0435\u0437\u0432\u043E\u0434\u043D.",
          formula: "CaCl\u2082",
          ca: 36.12,
          cl: 63.88,
          model_fields: { cacl2_ca: "ca", cacl2_cl: "cl" }
        }
      ]
    };
    MICRO_FIELDS = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
    NITROGEN_FORMS = ["no3", "nh4", "nh2"];
    ALL_NUTRIENT_FIELDS = [...NITROGEN_FORMS, "p", "k", "ca", "mg", "s", "cl", ...MICRO_FIELDS];
  }
});

// app/calc/static/calc/v2/js/model/core/eventEmitter.js
var EventEmitter;
var init_eventEmitter = __esm({
  "app/calc/static/calc/v2/js/model/core/eventEmitter.js"() {
    init_logger();
    EventEmitter = class {
      constructor() {
        this._listeners = [];
        this._updateCounter = 0;
      }
      /**
       * Подписаться на изменения
       * @param {Function} callback - Колбэк, вызываемый при изменении
       * @returns {Function} Функция для отписки
       */
      onChange(callback) {
        if (typeof callback !== "function") {
          logger.warn(LOG_CATEGORIES.INIT, "onChange: callback \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0444\u0443\u043D\u043A\u0446\u0438\u0435\u0439");
          return () => {
          };
        }
        this._listeners.push(callback);
        logger.debug(LOG_CATEGORIES.INIT, `\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0441\u043B\u0443\u0448\u0430\u0442\u0435\u043B\u044C (\u0432\u0441\u0435\u0433\u043E: ${this._listeners.length})`);
        return () => {
          const index = this._listeners.indexOf(callback);
          if (index > -1) {
            this._listeners.splice(index, 1);
            logger.debug(LOG_CATEGORIES.INIT, `\u0423\u0434\u0430\u043B\u0435\u043D \u0441\u043B\u0443\u0448\u0430\u0442\u0435\u043B\u044C (\u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C: ${this._listeners.length})`);
          }
        };
      }
      /**
       * Уведомить всех слушателей об изменении
       */
      notify() {
        this._updateCounter++;
        logger.debug(LOG_CATEGORIES.CALC, `\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 ${this._listeners.length} \u0441\u043B\u0443\u0448\u0430\u0442\u0435\u043B\u0435\u0439 (update #${this._updateCounter})`);
        this._listeners.forEach((callback, index) => {
          try {
            callback();
          } catch (error) {
            logger.error(LOG_CATEGORIES.CALC, `\u041E\u0448\u0438\u0431\u043A\u0430 \u0432 \u0441\u043B\u0443\u0448\u0430\u0442\u0435\u043B\u0435 #${index}:`, error);
          }
        });
      }
      /**
       * Получить количество слушателей
       * @returns {number}
       */
      getListenersCount() {
        return this._listeners.length;
      }
      /**
       * Очистить всех слушателей
       */
      clearListeners() {
        const count = this._listeners.length;
        this._listeners = [];
        logger.info(LOG_CATEGORIES.INIT, `\u041E\u0447\u0438\u0449\u0435\u043D\u043E ${count} \u0441\u043B\u0443\u0448\u0430\u0442\u0435\u043B\u0435\u0439`);
      }
    };
  }
});

// app/calc/static/calc/v2/js/model/core/fields.js
function initializeFields(target, config, safeNum2) {
  for (const [field, defaultValue] of Object.entries(MODEL_FIELDS)) {
    if (MICRO_PERCENTS.includes(field)) {
      const val = config[field];
      target[field] = val === void 0 || val === null || val === 0 ? defaultValue : safeNum2(val, defaultValue);
    } else {
      target[field] = safeNum2(config[field], defaultValue);
    }
  }
  let calc_mode = config.calc_mode || SPECIAL_FIELDS.calc_mode;
  if (calc_mode === "k") calc_mode = "K";
  if (calc_mode === "mg") calc_mode = "Mg";
  target.calc_mode = calc_mode;
  target.micro_calc_mode = config.micro_calc_mode || SPECIAL_FIELDS.micro_calc_mode;
  target.pk = config.pk || SPECIAL_FIELDS.pk;
  target.profile_name = config.profile_name || SPECIAL_FIELDS.profile_name;
  target.system_type = config.system_type || SPECIAL_FIELDS.system_type;
  target.substrate = config.substrate || SPECIAL_FIELDS.substrate;
  target.notes = config.notes || SPECIAL_FIELDS.notes;
  target.timestamp = config.timestamp || SPECIAL_FIELDS.timestamp;
  target.concentrate_id = config.concentrate_id || SPECIAL_FIELDS.concentrate_id;
  target.concentrate_name = config.concentrate_name || SPECIAL_FIELDS.concentrate_name;
  target.mixer_id = config.mixer_id || SPECIAL_FIELDS.mixer_id;
  target.m_cano3 = config.m_cano3 || SPECIAL_FIELDS.m_cano3;
  target.m_kno3 = config.m_kno3 || SPECIAL_FIELDS.m_kno3;
  target.m_nh4no3 = config.m_nh4no3 || SPECIAL_FIELDS.m_nh4no3;
  target.m_mgno3 = config.m_mgno3 || SPECIAL_FIELDS.m_mgno3;
  target.m_mgso4 = config.m_mgso4 || SPECIAL_FIELDS.m_mgso4;
  target.m_k2so4 = config.m_k2so4 || SPECIAL_FIELDS.m_k2so4;
  target.m_kh2po4 = config.m_kh2po4 || SPECIAL_FIELDS.m_kh2po4;
  target.m_cacl2 = config.m_cacl2 || SPECIAL_FIELDS.m_cacl2;
  target.m_cmplx = config.m_cmplx || SPECIAL_FIELDS.m_cmplx;
  if (config.micro_sources && typeof config.micro_sources === "object") {
    target.micro_sources = JSON.parse(JSON.stringify(config.micro_sources));
  } else {
    target.micro_sources = migrateOldFieldsToSources(target);
  }
}
var MODEL_FIELDS, SPECIAL_FIELDS, MICRO_PERCENTS;
var init_fields = __esm({
  "app/calc/static/calc/v2/js/model/core/fields.js"() {
    init_constants();
    init_microSources();
    MODEL_FIELDS = {
      // Основные параметры
      ec: 0,
      ppm: 0,
      litres: 1,
      micro_litres: 1e3,
      // Макроэлементы (PPM)
      n: 0,
      no3: 0,
      nh4: 0,
      nh4_nh3_ratio: 0,
      p: 0,
      k: 0,
      ca: 0,
      mg: 0,
      s: 0,
      cl: 0,
      // Соотношения элементов
      ratio_k_n: 0,
      ratio_k_ca: 0,
      ratio_k_mg: 0,
      ratio_ca_mg: 0,
      ratio_no3_nh4: 0,
      // Баланс ионов (мэкв/л)
      cation_sum: 0,
      anion_sum: 0,
      // Микроэлементы (PPM)
      fe: 0,
      mn: 0,
      b: 0,
      zn: 0,
      cu: 0,
      mo: 0,
      co: 0,
      si: 0,
      // Граммы солей (на 10 литров)
      g_cano3: 0,
      g_kno3: 0,
      g_nh4no3: 0,
      g_mgso4: 0,
      g_kh2po4: 0,
      g_k2so4: 0,
      g_mgno3: 0,
      g_cacl2: 0,
      // Флаги использования солей (для блокировки в расчёте)
      use_k2so4: true,
      use_mgno3: true,
      // Граммы микросолей (на micro_litres)
      gfe: 0,
      // Fe-EDTA
      gfe_2: 0,
      // Fe-DTPA
      gfe_3: 0,
      // Fe-EDDHA
      gmn: 0,
      // Mn
      gb: 0,
      // B (борная кислота)
      gzn: 0,
      // Zn
      gcu: 0,
      // Cu
      gmo: 0,
      // Mo
      gco: 0,
      // Co
      gsi: 0,
      // Si
      gmsum: 0,
      // Общая масса микроэлементов
      // Проценты элементов в солях (из SALT_COMPOSITIONS для единообразия)
      cano3_ca: SALT_COMPOSITIONS.cano3.ca,
      // Ca(NO3)2·4H2O
      cano3_no3: SALT_COMPOSITIONS.cano3.no3,
      // Ca(NO3)2·4H2O (NO3-N)
      cano3_nh4: SALT_COMPOSITIONS.cano3.nh4,
      // Ca(NO3)2·4H2O (примесь NH4)
      cano3_n: SALT_COMPOSITIONS.cano3.n,
      // Ca(NO3)2·4H2O (общий N)
      kno3_k: SALT_COMPOSITIONS.kno3.k,
      // KNO3
      kno3_no3: SALT_COMPOSITIONS.kno3.no3,
      // KNO3 (NO3-N)
      kno3_n: SALT_COMPOSITIONS.kno3.n,
      // KNO3 (общий N)
      nh4no3_nh4: SALT_COMPOSITIONS.nh4no3.nh4,
      // NH4NO3 (NH4-N)
      nh4no3_no3: SALT_COMPOSITIONS.nh4no3.no3,
      // NH4NO3 (NO3-N)
      nh4no3_n: SALT_COMPOSITIONS.nh4no3.n,
      // NH4NO3 (общий N)
      mgso4_mg: SALT_COMPOSITIONS.mgso4.mg,
      // MgSO4·7H2O
      mgso4_s: SALT_COMPOSITIONS.mgso4.s,
      // MgSO4·7H2O
      kh2po4_k: SALT_COMPOSITIONS.kh2po4.k,
      // KH2PO4
      kh2po4_p: SALT_COMPOSITIONS.kh2po4.p,
      // KH2PO4
      k2so4_k: SALT_COMPOSITIONS.k2so4.k,
      // K2SO4
      k2so4_s: SALT_COMPOSITIONS.k2so4.s,
      // K2SO4
      mgno3_mg: SALT_COMPOSITIONS.mgno3.mg,
      // Mg(NO3)2·6H2O
      mgno3_no3: SALT_COMPOSITIONS.mgno3.no3,
      // Mg(NO3)2·6H2O (NO3-N)
      mgno3_n: SALT_COMPOSITIONS.mgno3.n,
      // Mg(NO3)2·6H2O (общий N)
      cacl2_ca: SALT_COMPOSITIONS.cacl2.ca,
      // CaCl2·2H2O
      cacl2_cl: SALT_COMPOSITIONS.cacl2.cl,
      // CaCl2·2H2O
      // Проценты микроэлементов в солях
      dfe: 13,
      // Fe-EDTA (~13% Fe)
      dfe_2: 11,
      // Fe-DTPA (~11% Fe)
      dfe_3: 6,
      // Fe-EDDHA (~6% Fe)
      dmn: 13,
      db: 17,
      dzn: 22,
      dcu: 25,
      dmo: 39,
      dco: 20,
      dsi: 23,
      // Проценты элементов в микрокомплексе
      complex_fe: 0,
      complex_mn: 0,
      complex_b: 0,
      complex_zn: 0,
      complex_cu: 0,
      complex_mo: 0,
      complex_co: 0,
      complex_si: 0,
      // Граммы микрокомплекса
      g_micro_complex: 0,
      // Концентрация в г/л (gl_*)
      gl_cano3: 600,
      gl_kno3: 250,
      gl_nh4no3: 100,
      gl_mgno3: 500,
      gl_mgso4: 200,
      gl_k2so4: 100,
      gl_kh2po4: 150,
      gl_cacl2: 100,
      gl_cmplx: 10,
      gl_fe: 10,
      gl_fe_2: 10,
      gl_fe_3: 10,
      gl_mn: 10,
      gl_b: 10,
      gl_zn: 10,
      gl_cu: 10,
      gl_mo: 10,
      gl_co: 10,
      gl_si: 10,
      // Плотность растворов г/мл (gml_*)
      gml_cano3: 1.2845,
      gml_kno3: 1,
      gml_nh4no3: 1,
      gml_mgno3: 1,
      gml_mgso4: 1,
      gml_k2so4: 1,
      gml_kh2po4: 1,
      gml_cacl2: 1,
      gml_cmplx: 1,
      gml_fe: 1,
      gml_fe_2: 1,
      gml_fe_3: 1,
      gml_mn: 1,
      gml_b: 1,
      gml_zn: 1,
      gml_cu: 1,
      gml_mo: 1,
      gml_co: 1,
      gml_si: 1,
      // Объёмы концентратов мл (ml_*)
      ml_cano3: 0,
      ml_kno3: 0,
      ml_nh4no3: 0,
      ml_mgno3: 0,
      ml_mgso4: 0,
      ml_k2so4: 0,
      ml_kh2po4: 0,
      ml_cacl2: 0,
      ml_cmplx: 0,
      ml_fe: 0,
      ml_fe_2: 0,
      ml_fe_3: 0,
      ml_mn: 0,
      ml_b: 0,
      ml_zn: 0,
      ml_cu: 0,
      ml_mo: 0,
      ml_co: 0,
      ml_si: 0,
      // Граммы концентратов (gg_*)
      gg_cano3: 0,
      gg_kno3: 0,
      gg_nh4no3: 0,
      gg_mgno3: 0,
      gg_mgso4: 0,
      gg_k2so4: 0,
      gg_kh2po4: 0,
      gg_cacl2: 0,
      gg_cmplx: 0,
      gg_fe: 0,
      gg_fe_2: 0,
      gg_fe_3: 0,
      gg_mn: 0,
      gg_b: 0,
      gg_zn: 0,
      gg_cu: 0,
      gg_mo: 0,
      gg_co: 0,
      gg_si: 0,
      // Цены солей (₽/кг) - ввод пользователя
      p_cano3: 0,
      p_kno3: 0,
      p_nh4no3: 0,
      p_mgno3: 0,
      p_mgso4: 0,
      p_k2so4: 0,
      p_kh2po4: 0,
      p_cacl2: 0,
      p_fe: 0,
      p_mn: 0,
      p_b: 0,
      p_zn: 0,
      p_cu: 0,
      p_mo: 0,
      p_co: 0,
      p_si: 0,
      p_cmplx: 0,
      // Итоговые суммы
      total_macro_grams: 0,
      total_macro_price: 0,
      total_micro_grams: 0,
      total_micro_price: 0,
      // Рассчитанные цены (граммы * цена/кг / 1000)
      calc_p_cano3: 0,
      calc_p_kno3: 0,
      calc_p_nh4no3: 0,
      calc_p_mgno3: 0,
      calc_p_mgso4: 0,
      calc_p_k2so4: 0,
      calc_p_kh2po4: 0,
      calc_p_cacl2: 0,
      calc_p_fe: 0,
      calc_p_mn: 0,
      calc_p_b: 0,
      calc_p_zn: 0,
      calc_p_cu: 0,
      calc_p_mo: 0,
      calc_p_co: 0,
      calc_p_si: 0,
      calc_p_cmplx: 0,
      // Концентраты
      mono_concentrate_v: 1e3,
      mono_concentrate_v_micro: 1e3,
      // Объемы тары концентратов (мл)
      taml: 1e3,
      // Тара концентрата А (нитраты)
      tbml: 1e3,
      // Тара концентрата Б (сульфаты+фосфаты)
      v3: 1e3,
      // Тара концентрата В (микроэлементы)
      // Фикс режим концентратов (всегда фиксированы по умолчанию)
      conc_fix_ab: true,
      // А/Б всегда фиксированы
      conc_fix_micro: true,
      // Микро всегда фиксированы
      conc_ab_volume: 100,
      // Дефолт 100л для А/Б
      conc_micro_volume: 1e3,
      // Дефолт 1000л для микро
      conc_target_litres_a: 100,
      // Целевые литры для А (100л)
      conc_target_litres_b: 100,
      // Целевые литры для Б (100л)
      conc_target_litres_micro: 1e3,
      // Целевые литры для микро (1000л)
      // Индивидуальные тары для моноконцентратов макросолей (мл)
      tara_cano3: 1e3,
      tara_kno3: 1e3,
      tara_nh4no3: 1e3,
      tara_mgso4: 1e3,
      tara_kh2po4: 1e3,
      tara_k2so4: 1e3,
      tara_mgno3: 1e3,
      tara_cacl2: 1e3,
      // Индивидуальные тары для моноконцентратов микросолей (мл)
      tara_fe: 1e3,
      tara_fe_2: 1e3,
      tara_fe_3: 1e3,
      tara_mn: 1e3,
      tara_b: 1e3,
      tara_zn: 1e3,
      tara_cu: 1e3,
      tara_mo: 1e3,
      tara_co: 1e3,
      tara_si: 1e3,
      tara_cmplx: 1e3,
      // ========================================
      // ВОДА И КИСЛОТЫ
      // ========================================
      // Вода
      water_ppm: 0,
      // Общий PPM воды
      water_ca_percent: 0,
      // Ca в процентах
      water_cao_percent: 0,
      // CaO в процентах
      water_mg_percent: 0,
      // Mg в процентах
      water_mgo_percent: 0,
      // MgO в процентах
      water_s_percent: 0,
      // S в процентах
      water_so3_percent: 0,
      // SO3 в процентах
      water_fe_percent: 0,
      // Fe в процентах
      water_fe2o3_percent: 0,
      // Fe2O3 в процентах
      water_k_percent: 0,
      // K в процентах
      water_k2o_percent: 0,
      // K2O в процентах
      water_p_percent: 0,
      // P в процентах
      water_p2o5_percent: 0,
      // P2O5 в процентах
      // Вычисляемые PPM из воды
      water_ca_ppm: 0,
      water_mg_ppm: 0,
      water_s_ppm: 0,
      water_fe_ppm: 0,
      water_k_ppm: 0,
      water_p_ppm: 0,
      // Азотная кислота (HNO3)
      hno3_concentration: 35,
      // Концентрация HNO3 (%)
      hno3_grams: 0,
      // Граммы HNO3
      hno3_n_ppm: 0,
      // Вычисляемый PPM азота из HNO3
      // Фосфорная кислота (H3PO4)
      h3po4_concentration: 85,
      // Концентрация H3PO4 (%)
      h3po4_grams: 0,
      // Граммы H3PO4
      h3po4_p_ppm: 0,
      // Вычисляемый PPM фосфора из H3PO4
      // Серная кислота (H2SO4)
      h2so4_concentration: 98,
      // Концентрация H2SO4 (%)
      h2so4_grams: 0,
      // Граммы H2SO4
      h2so4_s_ppm: 0,
      // Вычисляемый PPM серы из H2SO4
      // Баланс мэкв/л от кислот
      h_from_acids_meq: 0,
      // Вычисляемый вклад H+ от кислот в баланс катионов (мэкв/л)
      // ========================================
      // КОРРЕКТОР РАСТВОРА
      // ========================================
      // Базовый раствор (_0)
      n_0: 0,
      no3_0: 0,
      nh4_0: 0,
      p_0: 0,
      k_0: 0,
      ca_0: 0,
      mg_0: 0,
      s_0: 0,
      cl_0: 0,
      ec_0: 0,
      v_0: 0,
      // Текущий раствор (_1)
      n_1: 0,
      no3_1: 0,
      nh4_1: 0,
      p_1: 0,
      k_1: 0,
      ca_1: 0,
      mg_1: 0,
      s_1: 0,
      cl_1: 0,
      ec_1: 0,
      v_1: 0,
      // Целевой раствор (_2)
      n_2: 0,
      no3_2: 0,
      nh4_2: 0,
      p_2: 0,
      k_2: 0,
      ca_2: 0,
      mg_2: 0,
      s_2: 0,
      cl_2: 0,
      ec_2: 0,
      v_2: 0,
      // Корректирующий раствор (_k)
      n_k: 0,
      no3_k: 0,
      nh4_k: 0,
      p_k: 0,
      k_k: 0,
      ca_k: 0,
      mg_k: 0,
      s_k: 0,
      cl_k: 0,
      ec_k: 0,
      v_k: 0
    };
    SPECIAL_FIELDS = {
      calc_mode: CALC_MODES.MACRO.HYBRID,
      micro_calc_mode: CALC_MODES.MICRO.SALTS,
      pk: null,
      // Метаданные профиля
      profile_name: "",
      system_type: "hydro",
      substrate: "hydro",
      // 'hydro' | 'coco' | 'rockwool'
      notes: "",
      timestamp: null,
      // Привязка концентрата
      concentrate_id: null,
      concentrate_name: "",
      // Миксер - маппинг помп на соли
      mixer_id: null,
      m_cano3: null,
      m_kno3: null,
      m_nh4no3: null,
      m_mgno3: null,
      m_mgso4: null,
      m_k2so4: null,
      m_kh2po4: null,
      m_cacl2: null,
      m_cmplx: null
    };
    MICRO_PERCENTS = ["dfe", "dfe_2", "dfe_3", "dmn", "db", "dzn", "dcu", "dmo", "dco", "dsi"];
  }
});

// app/calc/static/calc/v2/js/model/calculations/macro.js
function calc_gml_cano3(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_cano3, model.tara_cano3);
  return calcDensity(gl_effective, model.cano3_ca || SALT_COMPOSITIONS.cano3.ca, 24.4247, 0.999, 732e-6, -113e-9);
}
function calc_gml_kno3(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_kno3, model.tara_kno3);
  return calcDensity(gl_effective, model.kno3_k || SALT_COMPOSITIONS.kno3.k, 38.6717, 0.998, 62e-5, -114e-9);
}
function calc_gml_nh4no3(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_nh4no3, model.tara_nh4no3);
  return calcDensity(gl_effective, model.nh4no3_no3 || SALT_COMPOSITIONS.nh4no3.no3, SALT_COMPOSITIONS.nh4no3.n / 2, 0.999, 397e-6, -422e-10);
}
function calc_gml_mgno3(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_mgno3, model.tara_mgno3);
  return calcDensity(gl_effective, model.mgno3_mg || SALT_COMPOSITIONS.mgno3.mg, 16.3874, 0.998, 736e-6, -121e-9);
}
function calc_gml_cacl2(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_cacl2, model.tara_cacl2);
  return calcDensity(gl_effective, model.cacl2_ca || SALT_COMPOSITIONS.cacl2.ca, 36.1115, 0.999, 794e-6, -151e-9);
}
function calc_gml_mgso4(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_mgso4, model.tara_mgso4);
  return calcDensity(gl_effective, model.mgso4_mg || SALT_COMPOSITIONS.mgso4.mg, 20.1923, 0.999, 97e-5, -268e-9);
}
function calc_gml_kh2po4(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_kh2po4, model.tara_kh2po4);
  return calcDensity(gl_effective, model.kh2po4_k || SALT_COMPOSITIONS.kh2po4.k, 28.7307, 0.998, 716e-6, -399e-9);
}
function calc_gml_k2so4(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_k2so4, model.tara_k2so4);
  return calcDensity(gl_effective, model.k2so4_k || SALT_COMPOSITIONS.k2so4.k, 44.8737, 0.998, 814e-6, -39e-8);
}
var init_macro = __esm({
  "app/calc/static/calc/v2/js/model/calculations/macro.js"() {
    init_constants();
    init_utils();
  }
});

// app/calc/static/calc/v2/js/model/calculations/universalBalanced.js
function calcBalancedUniversal(ppm, litres = 10, salts = {}, acids = {}, water = {}, options = {}) {
  const use_k2so4 = options.use_k2so4 !== false;
  const use_mgno3 = options.use_mgno3 !== false;
  const use_nh4no3 = options.use_nh4no3 !== false;
  const use_cacl2 = options.use_cacl2 !== false;
  const coef = 0.1 * litres;
  const no3_from_acid = acids.no3_from_hno3 || 0;
  const p_from_acid = acids.p_from_h3po4 || 0;
  const no3_for_salts = ppm.no3 - no3_from_acid;
  const p_for_salts = Math.max(0, ppm.p - p_from_acid);
  const ppmCorrected = {
    ...ppm,
    no3: no3_for_salts,
    // NO3 для солей (может быть < 0!)
    p: p_for_salts
    // P для солей
  };
  const defaults = {
    cacl2_ca: 27.26,
    // 40.078 / 147.01 * 100
    cacl2_cl: 48.23,
    // 70.906 / 147.01 * 100
    kh2po4_p: 22.76,
    kh2po4_k: 28.73,
    cano3_ca: 16.97,
    // Ca(NO3)2·4H2O: 40.078 / 236.15 * 100
    cano3_no3: 11.87,
    // Ca(NO3)2·4H2O: 14.0067 * 2 / 236.15 * 100
    nh4no3_nh4: 17.5,
    nh4no3_no3: 17.5,
    kno3_k: 38.67,
    kno3_no3: 13.86,
    k2so4_k: 44.87,
    k2so4_s: 18.4,
    mgso4_mg: 9.86,
    mgso4_s: 13.01,
    mgno3_mg: 9.48,
    // Mg(NO3)2·6H2O: 24.305 / 256.41 * 100
    mgno3_no3: 10.93
    // Mg(NO3)2·6H2O: 14.0067 * 2 / 256.41 * 100
  };
  const pct = {};
  for (const key of Object.keys(defaults)) {
    pct[key] = salts[key] > 0 ? salts[key] : defaults[key];
  }
  const EQ_CA = 20.04;
  const EQ_MG = 12.15;
  const EQ_K = 39.1;
  const EQ_NH4 = 14.007;
  const EQ_NO3 = 14.007;
  const EQ_P = 30.974;
  const EQ_CL = 35.45;
  const EQ_S = 16.03;
  const ca_meq = ppm.ca / EQ_CA;
  const mg_meq = ppm.mg / EQ_MG;
  const k_meq = ppm.k / EQ_K;
  const nh4_meq = ppm.nh4 / EQ_NH4;
  const cations_meq = ca_meq + mg_meq + k_meq + nh4_meq;
  const no3_meq = ppm.no3 / EQ_NO3;
  const p_meq = ppm.p / EQ_P;
  const cl_meq = (ppm.cl || 0) / EQ_CL;
  const anions_meq = no3_meq + p_meq + cl_meq;
  const s_meq = cations_meq - anions_meq;
  const s_balanced = s_meq * EQ_S;
  if (s_balanced < 0) {
    console.warn(`\u26A0\uFE0F S \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0441\u044F \u043E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C (${s_balanced.toFixed(2)} PPM) - \u0430\u043D\u0438\u043E\u043D\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435 \u0447\u0435\u043C \u043A\u0430\u0442\u0438\u043E\u043D\u043E\u0432!`);
  }
  let no3_left = ppmCorrected.no3 * coef;
  let k_left = ppm.k * coef;
  let ca_left = ppm.ca * coef;
  let g_cacl2 = 0;
  if (use_cacl2 && ppm.cl && ppm.cl > 0) {
    g_cacl2 = ppm.cl * coef / pct.cacl2_cl;
    const ca_from_cacl2 = g_cacl2 * pct.cacl2_ca;
    ca_left -= ca_from_cacl2;
  }
  let g_cano3 = 0;
  if (ca_left > 0) {
    g_cano3 = ca_left / pct.cano3_ca;
    const no3_from_cano3 = g_cano3 * pct.cano3_no3;
    no3_left -= no3_from_cano3;
  }
  let g_kh2po4 = 0;
  if (ppmCorrected.p > 0) {
    g_kh2po4 = ppmCorrected.p * coef / pct.kh2po4_p;
    const k_from_kh2po4 = g_kh2po4 * pct.kh2po4_k;
    k_left -= k_from_kh2po4;
  } else if (ppmCorrected.p <= 0 && ppm.p > 0) {
  }
  let g_nh4no3 = 0;
  if (use_nh4no3 && ppm.nh4 > 0) {
    g_nh4no3 = ppm.nh4 * coef / pct.nh4no3_nh4;
    const no3_from_nh4no3 = g_nh4no3 * pct.nh4no3_no3;
    no3_left -= no3_from_nh4no3;
  }
  let g_kno3 = 0;
  if (Math.abs(no3_left) > 0.01) {
    g_kno3 = no3_left / pct.kno3_no3;
    const k_from_kno3 = g_kno3 * pct.kno3_k;
    k_left -= k_from_kno3;
    if (no3_left < 0) {
    } else {
    }
  } else {
  }
  const s_from_acid = acids.s_from_h2so4 || 0;
  const s_from_water = water?.s || 0;
  let s_target_from_salts = s_balanced;
  if (s_balanced < 0) {
  }
  const s_needed_from_salts = Math.max(0, s_target_from_salts - s_from_acid - s_from_water);
  let g_k2so4 = 0;
  let s_from_k2so4_potential = 0;
  if (!use_k2so4) {
  } else if (k_left > 0) {
    g_k2so4 = k_left / pct.k2so4_k;
    s_from_k2so4_potential = g_k2so4 * pct.k2so4_s / coef;
  } else if (k_left < -0.1) {
    console.warn(`
6\uFE0F\u20E3 K2SO4: K \u0434\u0435\u0444\u0438\u0446\u0438\u0442 ${k_left.toFixed(2)}`);
  }
  let g_mgso4 = 0;
  let g_mgno3 = 0;
  if (ppm.mg > 0) {
    const g_mgso4_full = ppm.mg * coef / pct.mgso4_mg;
    const s_from_mgso4_full = g_mgso4_full * pct.mgso4_s / coef;
    const s_needed_from_mgso4 = Math.max(0, s_needed_from_salts - s_from_k2so4_potential);
    if (!use_mgno3) {
      g_mgso4 = g_mgso4_full;
    } else if (s_from_mgso4_full > s_needed_from_mgso4 + 0.1 && s_needed_from_mgso4 >= 0) {
      g_mgso4 = s_needed_from_mgso4 * coef / pct.mgso4_s;
      const mg_from_mgso4 = g_mgso4 * pct.mgso4_mg / coef;
      const mg_deficit = ppm.mg - mg_from_mgso4;
      if (mg_deficit > 0.1) {
        g_mgno3 = mg_deficit * coef / pct.mgno3_mg;
        const no3_from_mgno3 = g_mgno3 * pct.mgno3_no3 / coef;
        const kno3_reduction = no3_from_mgno3 * coef / pct.kno3_no3;
        if (g_kno3 >= kno3_reduction) {
          g_kno3 -= kno3_reduction;
          if (use_k2so4) {
            const k_freed = kno3_reduction * pct.kno3_k;
            const k2so4_addition = k_freed / pct.k2so4_k;
            const _s_from_k2so4_addition = k2so4_addition * pct.k2so4_s / coef;
            g_k2so4 += k2so4_addition;
          } else {
          }
        }
      }
    } else {
      g_mgso4 = g_mgso4_full;
    }
  }
  if (g_mgno3 === 0) {
  }
  const s_from_mgso4 = g_mgso4 * pct.mgso4_s / coef;
  const s_from_k2so4 = g_k2so4 * pct.k2so4_s / coef;
  const s_from_salts = s_from_mgso4 + s_from_k2so4;
  let s_from_salts_corrected = s_from_salts;
  if (use_k2so4 && s_balanced > 0 && s_from_salts < s_balanced - 0.5 && g_kno3 > 0) {
    const s_deficit = s_balanced - s_from_salts;
    const k2so4_needed = s_deficit * coef / pct.k2so4_s;
    const k_needed = k2so4_needed * pct.k2so4_k;
    const kno3_reduction = k_needed / pct.kno3_k;
    const kno3_actual_reduction = Math.min(kno3_reduction, g_kno3);
    const k_actual = kno3_actual_reduction * pct.kno3_k;
    const k2so4_actual_addition = k_actual / pct.k2so4_k;
    const _s_actual_addition = k2so4_actual_addition * pct.k2so4_s / coef;
    g_kno3 -= kno3_actual_reduction;
    g_k2so4 += k2so4_actual_addition;
    const no3_lost = kno3_actual_reduction * pct.kno3_no3 / coef;
    const mgno3_for_no3 = no3_lost * coef / pct.mgno3_no3;
    const mg_from_mgno3 = mgno3_for_no3 * pct.mgno3_mg / coef;
    if (mg_from_mgno3 > 0 && g_mgso4 > 0) {
      const mgso4_reduction = mg_from_mgno3 * coef / pct.mgso4_mg;
      const mgso4_actual_reduction = Math.min(mgso4_reduction, g_mgso4);
      const mg_freed = mgso4_actual_reduction * pct.mgso4_mg / coef;
      if (mgso4_actual_reduction > 0.01) {
        g_mgso4 -= mgso4_actual_reduction;
        const mgno3_addition = mg_freed * coef / pct.mgno3_mg;
        g_mgno3 += mgno3_addition;
      }
    }
    const s_from_mgso4_new = g_mgso4 * pct.mgso4_s / coef;
    const s_from_k2so4_new = g_k2so4 * pct.k2so4_s / coef;
    s_from_salts_corrected = s_from_mgso4_new + s_from_k2so4_new;
  }
  const s_total = s_from_salts_corrected + s_from_acid + s_from_water;
  const result = {
    g_cano3,
    // может быть < 0
    g_kno3,
    // может быть < 0
    g_nh4no3,
    g_mgso4,
    g_kh2po4,
    g_k2so4,
    g_mgno3,
    g_cacl2,
    s_calculated: s_balanced,
    s_from_salts: s_from_salts_corrected,
    s_from_acid,
    s_from_water,
    s_total,
    mode: "universal_balanced"
  };
  return result;
}
var init_universalBalanced = __esm({
  "app/calc/static/calc/v2/js/model/calculations/universalBalanced.js"() {
  }
});

// app/calc/static/calc/v2/js/model/calculations/ecScaling.js
function saveBaseValues(model) {
  model._baseEC = model.ec;
  model._baseSalts = {
    g_cano3: model.g_cano3,
    g_kno3: model.g_kno3,
    g_nh4no3: model.g_nh4no3,
    g_mgso4: model.g_mgso4,
    g_kh2po4: model.g_kh2po4,
    g_k2so4: model.g_k2so4,
    g_mgno3: model.g_mgno3,
    g_cacl2: model.g_cacl2
  };
  model._basePPM = {
    n: model.n,
    no3: model.no3,
    nh4: model.nh4,
    p: model.p,
    k: model.k,
    ca: model.ca,
    mg: model.mg,
    s: model.s,
    cl: model.cl
  };
}
function scaleSaltsByEC(model, newEC, calcEC2) {
  if (!model._baseEC || !model._baseSalts) {
    const trueEC = calcEC2();
    model._baseEC = trueEC;
    model._baseSalts = {
      g_cano3: model.g_cano3,
      g_kno3: model.g_kno3,
      g_nh4no3: model.g_nh4no3,
      g_mgso4: model.g_mgso4,
      g_kh2po4: model.g_kh2po4,
      g_k2so4: model.g_k2so4,
      g_mgno3: model.g_mgno3,
      g_cacl2: model.g_cacl2
    };
  }
  if (!model._baseEC || model._baseEC === 0) {
    console.warn("[EC Scaling] baseEC = 0, \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F");
    return false;
  }
  const scale = newEC / model._baseEC;
  model.g_cano3 = model._baseSalts.g_cano3 * scale;
  model.g_kno3 = model._baseSalts.g_kno3 * scale;
  model.g_nh4no3 = model._baseSalts.g_nh4no3 * scale;
  model.g_mgso4 = model._baseSalts.g_mgso4 * scale;
  model.g_kh2po4 = model._baseSalts.g_kh2po4 * scale;
  model.g_k2so4 = model._baseSalts.g_k2so4 * scale;
  model.g_mgno3 = model._baseSalts.g_mgno3 * scale;
  model.g_cacl2 = model._baseSalts.g_cacl2 * scale;
  model.ec = newEC;
  return scale;
}
function isECChange(field) {
  return field === "ec";
}
var init_ecScaling = __esm({
  "app/calc/static/calc/v2/js/model/calculations/ecScaling.js"() {
  }
});

// app/calc/static/calc/v2/js/model/calculations/micro.js?v=20260129-v7
function calc_grams_for_1000L(ppm, percent, micro_litres = 1e3) {
  if (!ppm || !percent) return 0;
  return ppm * micro_litres / percent / 10;
}
function scale_grams_to_volume(grams_1000, litres) {
  return grams_1000 * litres / 1e3;
}
function calc_fe(model) {
  const fe = model.fe || 0;
  const dfe = model.dfe || 0;
  const dfe_2 = model.dfe_2 || 0;
  const dfe_3 = model.dfe_3 || 0;
  const micro_litres = model.micro_litres || 1e3;
  const litres = model.litres || 1;
  const feSources = model.micro_sources?.fe || [];
  const current_gfe = feSources[0]?.grams ?? model.gfe ?? 0;
  const current_gfe_2 = feSources[1]?.grams ?? model.gfe_2 ?? 0;
  const current_gfe_3 = feSources[2]?.grams ?? model.gfe_3 ?? 0;
  const current_ppm = calc_ppm_from_grams2(current_gfe, dfe, micro_litres, litres) + calc_ppm_from_grams2(current_gfe_2, dfe_2, micro_litres, litres) + calc_ppm_from_grams2(current_gfe_3, dfe_3, micro_litres, litres);
  const hasMultipleSources = (current_gfe > 0 ? 1 : 0) + (current_gfe_2 > 0 ? 1 : 0) + (current_gfe_3 > 0 ? 1 : 0) > 1;
  if (hasMultipleSources && current_ppm > 0 && fe > 0) {
    const scale = fe / current_ppm;
    return {
      gfe: current_gfe > 0 ? current_gfe * scale : 0,
      gfe_2: current_gfe_2 > 0 ? current_gfe_2 * scale : 0,
      gfe_3: current_gfe_3 > 0 ? current_gfe_3 * scale : 0
    };
  }
  let gfe = 0, gfe_2 = 0, gfe_3 = 0;
  if (dfe > 0) {
    const gfe_1000 = calc_grams_for_1000L(fe, dfe, micro_litres);
    gfe = scale_grams_to_volume(gfe_1000, litres);
  } else if (dfe_2 > 0) {
    const gfe_2_1000 = calc_grams_for_1000L(fe, dfe_2, micro_litres);
    gfe_2 = scale_grams_to_volume(gfe_2_1000, litres);
  } else if (dfe_3 > 0) {
    const gfe_3_1000 = calc_grams_for_1000L(fe, dfe_3, micro_litres);
    gfe_3 = scale_grams_to_volume(gfe_3_1000, litres);
  }
  return { gfe, gfe_2, gfe_3 };
}
function calc_mn(model) {
  const dmn = model.dmn || 0;
  if (dmn === 0) return 0;
  const g_1000 = calc_grams_for_1000L(model.mn || 0, dmn, model.micro_litres || 1e3);
  return scale_grams_to_volume(g_1000, model.litres || 1);
}
function calc_b(model) {
  const db = model.db || 0;
  if (db === 0) return 0;
  const g_1000 = calc_grams_for_1000L(model.b || 0, db, model.micro_litres || 1e3);
  return scale_grams_to_volume(g_1000, model.litres || 1);
}
function calc_zn(model) {
  const dzn = model.dzn || 0;
  if (dzn === 0) return 0;
  const g_1000 = calc_grams_for_1000L(model.zn || 0, dzn, model.micro_litres || 1e3);
  return scale_grams_to_volume(g_1000, model.litres || 1);
}
function calc_cu(model) {
  const dcu = model.dcu || 0;
  if (dcu === 0) return 0;
  const g_1000 = calc_grams_for_1000L(model.cu || 0, dcu, model.micro_litres || 1e3);
  return scale_grams_to_volume(g_1000, model.litres || 1);
}
function calc_mo(model) {
  const dmo = model.dmo || 0;
  if (dmo === 0) return 0;
  const g_1000 = calc_grams_for_1000L(model.mo || 0, dmo, model.micro_litres || 1e3);
  return scale_grams_to_volume(g_1000, model.litres || 1);
}
function calc_co(model) {
  const dco = model.dco || 0;
  if (dco === 0) return 0;
  const g_1000 = calc_grams_for_1000L(model.co || 0, dco, model.micro_litres || 1e3);
  return scale_grams_to_volume(g_1000, model.litres || 1);
}
function calc_si(model) {
  const dsi = model.dsi || 0;
  if (dsi === 0) return 0;
  const g_1000 = calc_grams_for_1000L(model.si || 0, dsi, model.micro_litres || 1e3);
  return scale_grams_to_volume(g_1000, model.litres || 1);
}
function calc_micro_salts(model) {
  console.log("[calc_micro_salts v6] model.litres =", model.litres, "model.micro_litres =", model.micro_litres);
  const fe_result = calc_fe(model);
  console.log("[calc_micro_salts v6] fe_result =", fe_result);
  return {
    gfe: fe_result.gfe,
    gfe_2: fe_result.gfe_2,
    gfe_3: fe_result.gfe_3,
    gmn: calc_mn(model),
    gb: calc_b(model),
    gzn: calc_zn(model),
    gcu: calc_cu(model),
    gmo: calc_mo(model),
    gco: calc_co(model),
    gsi: calc_si(model)
  };
}
function calc_micro_total_mass(model, grams) {
  const mode = model.micro_calc_mode || "u";
  const litres = model.litres || 1;
  const saltsTotal = (grams.gfe || 0) + (grams.gfe_2 || 0) + (grams.gfe_3 || 0) + (grams.gmn || 0) + (grams.gb || 0) + (grams.gzn || 0) + (grams.gcu || 0) + (grams.gmo || 0) + (grams.gco || 0) + (grams.gsi || 0);
  const complexTotal = (model.g_micro_complex || 0) * litres;
  console.log("[calc_micro_total_mass] mode=", mode, "saltsTotal=", saltsTotal, "complexTotal=", complexTotal, "litres=", litres);
  if (mode === "b") {
    return complexTotal;
  } else if (mode === "ub") {
    const total = saltsTotal + complexTotal;
    console.log("[calc_micro_total_mass] mode=ub, result=", total);
    return total;
  } else {
    return saltsTotal;
  }
}
function calc_ppm_from_grams2(grams, percent, micro_litres = 1e3, litres = 1) {
  if (percent === 0 || micro_litres === 0 || litres === 0) return 0;
  return grams * percent * 1e4 / micro_litres / litres;
}
function calc_gml_fe(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_fe || 10, model.tara_fe);
  return calcDensity(gl_effective, model.dfe || 13, 7.692, 0.999, 5e-4, -1e-7);
}
function calc_gml_fe_2(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_fe_2 || 10, model.tara_fe_2);
  return calcDensity(gl_effective, model.dfe_2 || 11, 9.091, 0.999, 5e-4, -1e-7);
}
function calc_gml_fe_3(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_fe_3 || 10, model.tara_fe_3);
  return calcDensity(gl_effective, model.dfe_3 || 6, 16.667, 0.999, 5e-4, -1e-7);
}
function calc_gml_mn(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_mn || 10, model.tara_mn);
  return calcDensity(gl_effective, model.dmn || 13, 1.689, 0.999, 6e-4, -1e-7);
}
function calc_gml_b(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_b || 10, model.tara_b);
  return calcDensity(gl_effective, model.db || 17, 0.622, 0.999, 3e-4, -5e-8);
}
function calc_gml_zn(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_zn || 10, model.tara_zn);
  return calcDensity(gl_effective, model.dzn || 22, 2.878, 0.999, 7e-4, -1e-7);
}
function calc_gml_cu(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_cu || 10, model.tara_cu);
  return calcDensity(gl_effective, model.dcu || 25, 2.491, 0.999, 8e-4, -1e-7);
}
function calc_gml_mo(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_mo || 10, model.tara_mo);
  return calcDensity(gl_effective, model.dmo || 39, 1.209, 0.999, 5e-4, -1e-7);
}
function calc_gml_co(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_co || 10, model.tara_co);
  return calcDensity(gl_effective, model.dco || 20, 2.809, 0.999, 6e-4, -1e-7);
}
function calc_gml_si(model) {
  const gl_effective = calcEffectiveConcentration(model.gl_si || 10, model.tara_si);
  return calcDensity(gl_effective, model.dsi || 23, 6, 0.999, 4e-4, -8e-8);
}
function calc_gml_cmplx(_model) {
  return 1;
}
function calc_micro_ml(model) {
  const _litres = model.litres || 1;
  const result = {
    ml_fe: 0,
    ml_fe_2: 0,
    ml_fe_3: 0,
    ml_mn: 0,
    ml_b: 0,
    ml_zn: 0,
    ml_cu: 0,
    ml_mo: 0,
    ml_co: 0,
    ml_si: 0
  };
  if (model.gfe > 0 && model.gl_fe > 0) {
    const tara = model.tara_fe || 1e3;
    result.ml_fe = model.gfe / model.gl_fe * tara;
  }
  if (model.gfe_2 > 0 && model.gl_fe_2 > 0) {
    const tara = model.tara_fe_2 || 1e3;
    result.ml_fe_2 = model.gfe_2 / model.gl_fe_2 * tara;
  }
  if (model.gfe_3 > 0 && model.gl_fe_3 > 0) {
    const tara = model.tara_fe_3 || 1e3;
    result.ml_fe_3 = model.gfe_3 / model.gl_fe_3 * tara;
  }
  if (model.gmn > 0 && model.gl_mn > 0) {
    const tara = model.tara_mn || 1e3;
    result.ml_mn = model.gmn / model.gl_mn * tara;
  }
  if (model.gb > 0 && model.gl_b > 0) {
    const tara = model.tara_b || 1e3;
    result.ml_b = model.gb / model.gl_b * tara;
  }
  if (model.gzn > 0 && model.gl_zn > 0) {
    const tara = model.tara_zn || 1e3;
    result.ml_zn = model.gzn / model.gl_zn * tara;
  }
  if (model.gcu > 0 && model.gl_cu > 0) {
    const tara = model.tara_cu || 1e3;
    result.ml_cu = model.gcu / model.gl_cu * tara;
  }
  if (model.gmo > 0 && model.gl_mo > 0) {
    const tara = model.tara_mo || 1e3;
    result.ml_mo = model.gmo / model.gl_mo * tara;
  }
  if (model.gco > 0 && model.gl_co > 0) {
    const tara = model.tara_co || 1e3;
    result.ml_co = model.gco / model.gl_co * tara;
  }
  if (model.gsi > 0 && model.gl_si > 0) {
    const tara = model.tara_si || 1e3;
    result.ml_si = model.gsi / model.gl_si * tara;
  }
  return result;
}
function calc_micro_gg(model, ml, gml) {
  return {
    gg_fe: ml.ml_fe ? gml.gml_fe * ml.ml_fe : 0,
    gg_fe_2: ml.ml_fe_2 ? gml.gml_fe_2 * ml.ml_fe_2 : 0,
    gg_fe_3: ml.ml_fe_3 ? gml.gml_fe_3 * ml.ml_fe_3 : 0,
    gg_mn: ml.ml_mn ? gml.gml_mn * ml.ml_mn : 0,
    gg_b: ml.ml_b ? gml.gml_b * ml.ml_b : 0,
    gg_zn: ml.ml_zn ? gml.gml_zn * ml.ml_zn : 0,
    gg_cu: ml.ml_cu ? gml.gml_cu * ml.ml_cu : 0,
    gg_mo: ml.ml_mo ? gml.gml_mo * ml.ml_mo : 0,
    gg_co: ml.ml_co ? gml.gml_co * ml.ml_co : 0,
    gg_si: ml.ml_si ? gml.gml_si * ml.ml_si : 0
  };
}
function convertSaltsToComplex(model) {
  const gfe = model.gfe || 0;
  const gfe_2 = model.gfe_2 || 0;
  const gfe_3 = model.gfe_3 || 0;
  const gmn = model.gmn || 0;
  const gb = model.gb || 0;
  const gzn = model.gzn || 0;
  const gcu = model.gcu || 0;
  const gmo = model.gmo || 0;
  const gco = model.gco || 0;
  const gsi = model.gsi || 0;
  const dfe = model.dfe || 13;
  const dfe_2 = model.dfe_2 || 11;
  const dfe_3 = model.dfe_3 || 6;
  const dmn = model.dmn || 13;
  const db = model.db || 17;
  const dzn = model.dzn || 22;
  const dcu = model.dcu || 25;
  const dmo = model.dmo || 39;
  const dco = model.dco || 20;
  const dsi = model.dsi || 23;
  const g_micro_complex = gfe + gfe_2 + gfe_3 + gmn + gb + gzn + gcu + gmo + gco + gsi;
  if (g_micro_complex === 0) {
    return {
      g_micro_complex: 0,
      complex_fe: 0,
      complex_mn: 0,
      complex_b: 0,
      complex_zn: 0,
      complex_cu: 0,
      complex_mo: 0,
      complex_co: 0,
      complex_si: 0
    };
  }
  const fe_mass = gfe * dfe / 100 + gfe_2 * dfe_2 / 100 + gfe_3 * dfe_3 / 100;
  const mn_mass = gmn * dmn / 100;
  const b_mass = gb * db / 100;
  const zn_mass = gzn * dzn / 100;
  const cu_mass = gcu * dcu / 100;
  const mo_mass = gmo * dmo / 100;
  const co_mass = gco * dco / 100;
  const si_mass = gsi * dsi / 100;
  return {
    g_micro_complex,
    complex_fe: fe_mass / g_micro_complex * 100,
    complex_mn: mn_mass / g_micro_complex * 100,
    complex_b: b_mass / g_micro_complex * 100,
    complex_zn: zn_mass / g_micro_complex * 100,
    complex_cu: cu_mass / g_micro_complex * 100,
    complex_mo: mo_mass / g_micro_complex * 100,
    complex_co: co_mass / g_micro_complex * 100,
    complex_si: si_mass / g_micro_complex * 100
  };
}
function convertComplexToSalts(model) {
  const g_complex = model.g_micro_complex || 0;
  if (g_complex === 0) {
    return {
      gfe: 0,
      gfe_2: 0,
      gfe_3: 0,
      gmn: 0,
      gb: 0,
      gzn: 0,
      gcu: 0,
      gmo: 0,
      gco: 0,
      gsi: 0
    };
  }
  const complex_fe = model.complex_fe || 0;
  const complex_mn = model.complex_mn || 0;
  const complex_b = model.complex_b || 0;
  const complex_zn = model.complex_zn || 0;
  const complex_cu = model.complex_cu || 0;
  const complex_mo = model.complex_mo || 0;
  const complex_co = model.complex_co || 0;
  const complex_si = model.complex_si || 0;
  const dfe = model.dfe || 13;
  const dmn = model.dmn || 13;
  const db = model.db || 17;
  const dzn = model.dzn || 22;
  const dcu = model.dcu || 25;
  const dmo = model.dmo || 39;
  const dco = model.dco || 20;
  const dsi = model.dsi || 23;
  const fe_mass = g_complex * complex_fe / 100;
  const mn_mass = g_complex * complex_mn / 100;
  const b_mass = g_complex * complex_b / 100;
  const zn_mass = g_complex * complex_zn / 100;
  const cu_mass = g_complex * complex_cu / 100;
  const mo_mass = g_complex * complex_mo / 100;
  const co_mass = g_complex * complex_co / 100;
  const si_mass = g_complex * complex_si / 100;
  return {
    gfe: dfe > 0 ? fe_mass / (dfe / 100) : 0,
    gfe_2: 0,
    // Не используем DTPA
    gfe_3: 0,
    // Не используем EDDHA
    gmn: dmn > 0 ? mn_mass / (dmn / 100) : 0,
    gb: db > 0 ? b_mass / (db / 100) : 0,
    gzn: dzn > 0 ? zn_mass / (dzn / 100) : 0,
    gcu: dcu > 0 ? cu_mass / (dcu / 100) : 0,
    gmo: dmo > 0 ? mo_mass / (dmo / 100) : 0,
    gco: dco > 0 ? co_mass / (dco / 100) : 0,
    gsi: dsi > 0 ? si_mass / (dsi / 100) : 0
  };
}
var init_micro = __esm({
  "app/calc/static/calc/v2/js/model/calculations/micro.js?v=20260129-v7"() {
    init_utils();
  }
});

// app/calc/static/calc/v2/js/model/calculations/ec.js
function calcPPM(model) {
  const sum = safeNum(model.n) + safeNum(model.p) + safeNum(model.k) + safeNum(model.ca) + safeNum(model.mg) + safeNum(model.s) + safeNum(model.cl);
  return round(sum, 0);
}
function calcEC(model) {
  if (Math.abs(model.nh4) < 0.01 && Math.abs(model.ca) < 0.01 && Math.abs(model.mg) < 0.01 && Math.abs(model.k) < 0.01) {
    return 0;
  }
  const N = MOLAR_MASSES.N;
  const Ca = MOLAR_MASSES.Ca;
  const Mg = MOLAR_MASSES.Mg;
  const K = MOLAR_MASSES.K;
  const a = model.nh4 * Ca * Mg * K;
  const b = model.ca * N * Mg * K;
  const c = model.mg * N * Ca * K;
  const d = model.k * N * Ca * Mg;
  const e = N * Ca * Mg * K;
  const f = N * Ca * Mg * K;
  if (f === 0) return 0;
  const ec = 0.095 * (a + 2 * b + 2 * c + d + 2 * e) / f;
  return round(ec, 2);
}
function calc_ca(model, overrides = {}) {
  const MM = {
    N: 14.0067,
    P: 30.973762,
    K: 39.0983,
    Ca: 40.078,
    Mg: 24.305,
    S: 32.065,
    Cl: 35.453
  };
  const nh4 = overrides.nh4 !== void 0 ? overrides.nh4 : model.nh4;
  const p = overrides.p !== void 0 ? overrides.p : model.p;
  const mg = overrides.mg !== void 0 ? overrides.mg : model.mg;
  const k = overrides.k !== void 0 ? overrides.k : model.k;
  const no3 = overrides.no3 !== void 0 ? overrides.no3 : model.no3;
  const s = overrides.s !== void 0 ? overrides.s : model.s;
  const cl = overrides.cl !== void 0 ? overrides.cl : model.cl;
  const b = nh4 * MM.P * MM.Mg * MM.K * MM.S * MM.Cl;
  const c = p * MM.N * MM.Mg * MM.K * MM.S * MM.Cl;
  const d = mg * MM.N * MM.P * MM.K * MM.S * MM.Cl;
  const e = k * MM.N * MM.P * MM.Mg * MM.S * MM.Cl;
  const f = no3 * MM.P * MM.Mg * MM.K * MM.S * MM.Cl;
  const g = s * MM.N * MM.P * MM.Mg * MM.K * MM.Cl;
  const h = cl * MM.N * MM.P * MM.Mg * MM.K * MM.S;
  const i = MM.N * MM.P * MM.Mg * MM.K * MM.S * MM.Cl;
  if (i === 0) return 0;
  const ans = -MM.Ca * (b - c + 2 * d + e - f - 2 * g - h) / (2 * i);
  return ans;
}
function calc_s(model, overrides = {}) {
  const MM = {
    N: 14.0067,
    P: 30.973762,
    K: 39.0983,
    Ca: 40.078,
    Mg: 24.305,
    S: 32.065,
    Cl: 35.453
  };
  const nh4 = overrides.nh4 !== void 0 ? overrides.nh4 : model.nh4;
  const ca = overrides.ca !== void 0 ? overrides.ca : model.ca;
  const mg = overrides.mg !== void 0 ? overrides.mg : model.mg;
  const k = overrides.k !== void 0 ? overrides.k : model.k;
  const no3 = overrides.no3 !== void 0 ? overrides.no3 : model.no3;
  const p = overrides.p !== void 0 ? overrides.p : model.p;
  const cl = overrides.cl !== void 0 ? overrides.cl : model.cl;
  const a = nh4 * MM.Ca * MM.Mg * MM.K * MM.P * MM.Cl;
  const b = 2 * ca * MM.N * MM.Mg * MM.K * MM.P * MM.Cl;
  const c = 2 * mg * MM.N * MM.Ca * MM.K * MM.P * MM.Cl;
  const d = k * MM.N * MM.Ca * MM.Mg * MM.P * MM.Cl;
  const e = no3 * MM.Ca * MM.Mg * MM.K * MM.P * MM.Cl;
  const f = p * MM.N * MM.Ca * MM.Mg * MM.K * MM.Cl;
  const g = cl * MM.N * MM.Ca * MM.Mg * MM.K * MM.P;
  const h = 2 * MM.N * MM.Ca * MM.Mg * MM.K * MM.P * MM.Cl;
  if (h === 0) return 0;
  const total = -MM.S * (-a - b - c - d + e + f + g) / h;
  return total;
}
function k_n(k, n) {
  return safeDiv(k, n, 0);
}
function k_ca(k, ca) {
  return safeDiv(k, ca, 0);
}
function k_mg(k, mg) {
  return safeDiv(k, mg, 0);
}
function calc_ec_to_val(model, ratio_k_n = null, ratio_k_ca = null, ratio_k_mg = null, ec = null, _p = null, _cl = null, k = null, ca = null, n = null, mg = null) {
  logger.debug(LOG_CATEGORIES.CALC, "calc_ec_to_val() \u043D\u0430\u0447\u0430\u043B\u043E");
  if (ec === null) ec = model.ec;
  if (k === null) k = model.k;
  if (ca === null) ca = model.ca;
  if (n === null) n = model.n;
  if (mg === null) mg = model.mg;
  const m = MOLAR_MASSES;
  if (!ratio_k_mg) ratio_k_mg = k_mg(k, mg);
  if (!ratio_k_ca) ratio_k_ca = k_ca(k, ca);
  if (!ratio_k_n) ratio_k_n = k_n(k, n);
  const denominator = ratio_k_ca * ratio_k_n + ratio_k_mg * ratio_k_n + ratio_k_mg * ratio_k_ca + ratio_k_mg * ratio_k_ca * ratio_k_n;
  if (denominator === 0) {
    logger.warn(LOG_CATEGORIES.CALC, "calc_ec_to_val(): \u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 \u043D\u043E\u043B\u044C \u0432 denominator");
    return;
  }
  const r_n = ratio_k_mg * ratio_k_ca / denominator;
  const r_k = ratio_k_n * ratio_k_mg * ratio_k_ca / denominator;
  const r_ca = ratio_k_mg * ratio_k_n / denominator;
  const r_mg = ratio_k_ca * ratio_k_n / denominator;
  const r_nh4 = r_n * model.nh4_nh3_ratio / (1 + model.nh4_nh3_ratio);
  const r_numerator = 0.1052631578947368 * m.N * m.Ca * m.Mg * m.K * (100 * ec - 19);
  const r_denominator = r_nh4 * m.Ca * m.Mg * m.K + 2 * r_ca * m.N * m.Mg * m.K + 2 * r_mg * m.N * m.Ca * m.K + r_k * m.N * m.Ca * m.Mg;
  if (r_denominator === 0) {
    logger.warn(LOG_CATEGORIES.CALC, "calc_ec_to_val(): \u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 \u043D\u043E\u043B\u044C \u0432 r_denominator");
    return;
  }
  const r = r_numerator / r_denominator;
  const new_n = r_n * r;
  const new_k = r_k * r;
  const new_ca = r_ca * r;
  const new_mg = r_mg * r;
  const new_nh4 = r_nh4 * r;
  const new_no3 = new_n - new_nh4;
  const tempModel = { ...model, n: new_n, k: new_k, ca: new_ca, mg: new_mg, nh4: new_nh4, no3: new_no3 };
  const new_s = calc_s(tempModel);
  logger.info(LOG_CATEGORIES.CALC, "calc_ec_to_val(): \u043D\u043E\u0432\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F", {
    n: `${model.n} \u2192 ${new_n}`,
    k: `${model.k} \u2192 ${new_k}`,
    ca: `${model.ca} \u2192 ${new_ca}`,
    mg: `${model.mg} \u2192 ${new_mg}`,
    nh4: `${model.nh4} \u2192 ${new_nh4}`,
    no3: `${model.no3} \u2192 ${new_no3}`,
    s: `${model.s} \u2192 ${new_s}`
  });
  model.n = round(new_n, 2);
  model.k = round(new_k, 2);
  model.ca = round(new_ca, 2);
  model.mg = round(new_mg, 2);
  model.nh4 = round(new_nh4, 2);
  model.no3 = round(new_no3, 2);
  model.s = round(new_s, 2);
  logger.debug(LOG_CATEGORIES.CALC, "calc_ec_to_val() \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D");
}
function calcECIon(model) {
  const IONS = {
    no3: { mm: 14.007, z: 1, lam: 71.42, r: 0.3 },
    h2po4: { mm: 30.974, z: 1, lam: 33, r: 0.4 },
    so4: { mm: 32.06, z: 2, lam: 79.8, r: 0.4 },
    nh4: { mm: 14.007, z: 1, lam: 73.5, r: 0.25 },
    k: { mm: 39.098, z: 1, lam: 73.5, r: 0.3 },
    ca: { mm: 40.078, z: 2, lam: 119, r: 0.6 },
    mg: { mm: 24.305, z: 2, lam: 106.12, r: 0.8 },
    fe: { mm: 55.845, z: 2, lam: 108, r: 0.6 },
    cl: { mm: 35.453, z: 1, lam: 76.35, r: 0.3 }
  };
  const C = {
    no3: (safeNum(model.no3) + safeNum(model.hno3_no3_ppm)) / IONS.no3.mm / 1e3,
    h2po4: (safeNum(model.p) + safeNum(model.h3po4_p_ppm)) / IONS.h2po4.mm / 1e3,
    so4: (safeNum(model.s) + safeNum(model.h2so4_s_ppm)) / IONS.so4.mm / 1e3,
    nh4: safeNum(model.nh4) / IONS.nh4.mm / 1e3,
    k: safeNum(model.k) / IONS.k.mm / 1e3,
    ca: safeNum(model.ca) / IONS.ca.mm / 1e3,
    mg: safeNum(model.mg) / IONS.mg.mm / 1e3,
    fe: safeNum(model.fe) / IONS.fe.mm / 1e3,
    cl: safeNum(model.cl) / IONS.cl.mm / 1e3
  };
  const I = 0.5 * Object.entries(IONS).reduce((sum, [ion, p]) => sum + C[ion] * p.z * p.z, 0);
  if (I < 1e-9) return 0;
  const sqrtI = Math.sqrt(I);
  const A = 0.5091;
  const B = 0.328;
  let ecSum = 0;
  for (const [ion, p] of Object.entries(IONS)) {
    const logGamma = -A * p.z * p.z * sqrtI / (1 + B * p.r * sqrtI);
    const gamma = Math.pow(10, logGamma);
    ecSum += p.lam * p.z * gamma * C[ion];
  }
  return round(ecSum, 2);
}
function calcIonActivity(model) {
  const IONS = {
    no3: { mm: 14.007, z: 1, r: 0.3 },
    h2po4: { mm: 30.974, z: 1, r: 0.4 },
    so4: { mm: 32.06, z: 2, r: 0.4 },
    nh4: { mm: 14.007, z: 1, r: 0.25 },
    k: { mm: 39.098, z: 1, r: 0.3 },
    ca: { mm: 40.078, z: 2, r: 0.6 },
    mg: { mm: 24.305, z: 2, r: 0.8 },
    fe: { mm: 55.845, z: 2, r: 0.6 },
    cl: { mm: 35.453, z: 1, r: 0.3 }
  };
  const C = {
    no3: (safeNum(model.no3) + safeNum(model.hno3_no3_ppm)) / IONS.no3.mm / 1e3,
    h2po4: (safeNum(model.p) + safeNum(model.h3po4_p_ppm)) / IONS.h2po4.mm / 1e3,
    so4: (safeNum(model.s) + safeNum(model.h2so4_s_ppm)) / IONS.so4.mm / 1e3,
    nh4: safeNum(model.nh4) / IONS.nh4.mm / 1e3,
    k: safeNum(model.k) / IONS.k.mm / 1e3,
    ca: safeNum(model.ca) / IONS.ca.mm / 1e3,
    mg: safeNum(model.mg) / IONS.mg.mm / 1e3,
    fe: safeNum(model.fe) / IONS.fe.mm / 1e3,
    cl: safeNum(model.cl) / IONS.cl.mm / 1e3
  };
  const I = 0.5 * Object.entries(IONS).reduce((sum, [ion, p]) => sum + C[ion] * p.z * p.z, 0);
  const defaultResult = { ca_gamma: 1, mg_gamma: 1, ca_active: safeNum(model.ca), mg_active: safeNum(model.mg) };
  if (I < 1e-9) return defaultResult;
  const sqrtI = Math.sqrt(I);
  const A = 0.5091;
  const B = 0.328;
  const logGammaCa = -A * 4 * sqrtI / (1 + B * IONS.ca.r * sqrtI);
  const logGammaMg = -A * 4 * sqrtI / (1 + B * IONS.mg.r * sqrtI);
  const gammaCa = round(Math.pow(10, logGammaCa), 3);
  const gammaMg = round(Math.pow(10, logGammaMg), 3);
  return {
    ca_gamma: gammaCa,
    mg_gamma: gammaMg,
    ca_active: round(gammaCa * safeNum(model.ca), 1),
    mg_active: round(gammaMg * safeNum(model.mg), 1)
  };
}
function calcOsmoticPressure(model) {
  const ec = model.ec || 0;
  const value = Math.round(ec * 0.36 * 100) / 100;
  const level = OSMOTIC_LEVELS.find((l) => value < l.max) || OSMOTIC_LEVELS.at(-1);
  return { value, key: level.key, label: level.label, color: level.color };
}
function calcPH(model) {
  const no3 = safeNum(model.no3) + safeNum(model.hno3_no3_ppm);
  const nh4 = safeNum(model.nh4);
  const totalN = no3 + nh4;
  if (totalN < 0.1) return 0;
  const nh4Frac = nh4 / totalN;
  const hAcids = safeNum(model.h_from_acids_meq);
  const ph = 6.5 - 2 * nh4Frac - 0.4 * hAcids;
  return round(ph, 1);
}
var OSMOTIC_LEVELS;
var init_ec = __esm({
  "app/calc/static/calc/v2/js/model/calculations/ec.js"() {
    init_constants();
    init_utils();
    init_logger();
    OSMOTIC_LEVELS = [
      { max: 0.5, key: "low", label: "\u2193 \u041D\u0438\u0437\u043A\u043E\u0435", color: "blue" },
      { max: 0.9, key: "normal", label: "\u2713 \u041D\u043E\u0440\u043C\u0430", color: "green" },
      { max: 1.3, key: "caution", label: "\u25CB \u0414\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E", color: "teal" },
      { max: 1.8, key: "stress", label: "\u26A0 \u0421\u0442\u0440\u0435\u0441\u0441", color: "yellow" },
      { max: 2.5, key: "severe", label: "\u26A0\u26A0 \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0441\u0442\u0440\u0435\u0441\u0441", color: "orange" },
      { max: Infinity, key: "critical", label: "\u2717 \u041A\u0440\u0438\u0442\u0438\u0447\u043D\u043E", color: "red" }
    ];
  }
});

// app/calc/static/calc/v2/js/model/calculations/waterAcids.js
function calcHNO3_N_PPM(grams, concentration, litres) {
  if (!grams || !concentration || !litres) {
    return 0;
  }
  const pureAcidMass = grams * (concentration / 100);
  const nitrogenMass = pureAcidMass * ACID_COMPOSITIONS.HNO3.N;
  return nitrogenMass / litres * 1e3;
}
function calcHNO3_NO3_PPM(grams, concentration, litres) {
  if (!grams || !concentration || !litres) {
    return 0;
  }
  const pureAcidMass = grams * (concentration / 100);
  const nitrateNitrogenMass = pureAcidMass * ACID_COMPOSITIONS.HNO3.N;
  return nitrateNitrogenMass / litres * 1e3;
}
function calcH3PO4_P_PPM(grams, concentration, litres) {
  if (!grams || !concentration || !litres) return 0;
  const pureAcidMass = grams * (concentration / 100);
  const phosphorusMass = pureAcidMass * ACID_COMPOSITIONS.H3PO4.P;
  return phosphorusMass / litres * 1e3;
}
function calcH2SO4_S_PPM(grams, concentration, litres) {
  if (!grams || !concentration || !litres) return 0;
  const pureAcidMass = grams * (concentration / 100);
  const sulfurMass = pureAcidMass * ACID_COMPOSITIONS.H2SO4.S;
  return sulfurMass / litres * 1e3;
}
function oxideToElement(oxidePercent, oxideType) {
  if (!oxidePercent || !oxideType) return 0;
  const ratio = OXIDE_TO_ELEMENT_RATIOS[`${oxideType}_to_${oxideType.replace(/[0-9]/g, "").replace("O", "")}`];
  if (!ratio) return 0;
  return oxidePercent * ratio;
}
function resetBaseValues(model) {
  if (!model) return;
}
function calcElementPPMFromWater(elementPercent, waterPPM) {
  if (!elementPercent || !waterPPM) return 0;
  return elementPercent / 100 * waterPPM;
}
function calcAcidsPPMOnly(model) {
  if (!model) {
    return { n_from_hno3: 0, no3_from_hno3: 0, p_from_h3po4: 0, s_from_h2so4: 0 };
  }
  const litres = model.litres || 100;
  const n_from_hno3 = calcHNO3_N_PPM(
    model.hno3_grams || 0,
    model.hno3_concentration || 35,
    litres
  );
  const no3_from_hno3 = calcHNO3_NO3_PPM(
    model.hno3_grams || 0,
    model.hno3_concentration || 35,
    litres
  );
  const p_from_h3po4 = calcH3PO4_P_PPM(
    model.h3po4_grams || 0,
    model.h3po4_concentration || 85,
    litres
  );
  const s_from_h2so4 = calcH2SO4_S_PPM(
    model.h2so4_grams || 0,
    model.h2so4_concentration || 98,
    litres
  );
  model.hno3_n_ppm = n_from_hno3;
  model.hno3_no3_ppm = no3_from_hno3;
  model.h3po4_p_ppm = p_from_h3po4;
  model.h2so4_s_ppm = s_from_h2so4;
  model.acid_ec = calcECIon({
    no3: 0,
    p: 0,
    s: 0,
    nh4: 0,
    k: 0,
    ca: 0,
    mg: 0,
    fe: 0,
    cl: 0,
    hno3_no3_ppm: no3_from_hno3,
    h3po4_p_ppm: p_from_h3po4,
    h2so4_s_ppm: s_from_h2so4
  });
  return {
    n_from_hno3,
    no3_from_hno3,
    p_from_h3po4,
    s_from_h2so4
  };
}
function calcWaterPPMOnly(model) {
  if (!model) {
    return { ca: 0, mg: 0, s: 0, k: 0, p: 0, fe: 0 };
  }
  const waterPPM = model.water_ppm || 0;
  const ca = calcElementPPMFromWater(
    model.water_ca_percent || oxideToElement(model.water_cao_percent, "CaO"),
    waterPPM
  );
  const mg = calcElementPPMFromWater(
    model.water_mg_percent || oxideToElement(model.water_mgo_percent, "MgO"),
    waterPPM
  );
  const s = calcElementPPMFromWater(
    model.water_s_percent || oxideToElement(model.water_so3_percent, "SO3"),
    waterPPM
  );
  const k = calcElementPPMFromWater(
    model.water_k_percent || oxideToElement(model.water_k2o_percent, "K2O"),
    waterPPM
  );
  const p = calcElementPPMFromWater(
    model.water_p_percent || oxideToElement(model.water_p2o5_percent, "P2O5"),
    waterPPM
  );
  const fe = calcElementPPMFromWater(
    model.water_fe_percent || oxideToElement(model.water_fe2o3_percent, "Fe2O3"),
    waterPPM
  );
  model.water_ca_ppm = ca;
  model.water_mg_ppm = mg;
  model.water_s_ppm = s;
  model.water_k_ppm = k;
  model.water_p_ppm = p;
  model.water_fe_ppm = fe;
  return { ca, mg, s, k, p, fe };
}
function applyWaterAcidsCalculations(model) {
  if (!model) return;
  if (model._isApplyingWaterAcids) {
    return;
  }
  model._isApplyingWaterAcids = true;
  try {
    const _acids = calcAcidsPPMOnly(model);
    model.water_ca_ppm = model.water_ca_percent || 0;
    model.water_mg_ppm = model.water_mg_percent || 0;
    model.water_s_ppm = model.water_s_percent || 0;
    model.water_fe_ppm = model.water_fe_percent || 0;
    model.water_k_ppm = model.water_k_percent || 0;
    model.water_p_ppm = model.water_p_percent || 0;
    const round2 = (val) => Math.round(val * 100) / 100;
    const h_from_hno3 = model.hno3_n_ppm / 14.007 * 1;
    const h_from_h2so4 = model.h2so4_s_ppm / 32.06 * 2;
    const h_from_h3po4 = model.h3po4_p_ppm / 30.974 * 1;
    model.h_from_acids_meq = round2(h_from_hno3 + h_from_h2so4 + h_from_h3po4);
  } finally {
    model._isApplyingWaterAcids = false;
  }
}
var OXIDE_TO_ELEMENT_RATIOS, ACID_COMPOSITIONS;
var init_waterAcids = __esm({
  "app/calc/static/calc/v2/js/model/calculations/waterAcids.js"() {
    init_ec();
    OXIDE_TO_ELEMENT_RATIOS = {
      // CaO -> Ca: 40.078 / 56.077 = 0.7147
      CaO_to_Ca: 40.078 / 56.077,
      // MgO -> Mg: 24.305 / 40.304 = 0.6030
      MgO_to_Mg: 24.305 / 40.304,
      // SO3 -> S: 32.065 / 80.064 = 0.4005
      SO3_to_S: 32.065 / 80.064,
      // Fe2O3 -> Fe: (2 * 55.845) / 159.688 = 0.6994
      Fe2O3_to_Fe: 2 * 55.845 / 159.688,
      // K2O -> K: (2 * 39.098) / 94.196 = 0.8301
      K2O_to_K: 2 * 39.098 / 94.196,
      // P2O5 -> P: (2 * 30.974) / 141.945 = 0.4364
      P2O5_to_P: 2 * 30.974 / 141.945
    };
    ACID_COMPOSITIONS = {
      HNO3: {
        N: 0.2223
        // 14.007 / 63.012 = 22.23% азота (= NO3-N в калькуляторе)
      },
      H3PO4: {
        P: 0.3161
        // 30.974 / 97.994 = 31.61% фосфора
      },
      H2SO4: {
        S: 0.3269
        // 32.065 / 98.079 = 32.69% серы
      }
    };
  }
});

// app/calc/static/calc/v2/js/model/calculations/microSources.js?v=20260316-v3
function addSource(sources, element, typeId = null) {
  if (!sources[element]) {
    console.error(`\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442: ${element}`);
    return null;
  }
  if (sources[element].length >= MAX_SOURCES_PER_ELEMENT) {
    console.warn(`\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442 \u043B\u0438\u043C\u0438\u0442 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432 \u0434\u043B\u044F ${element}: ${MAX_SOURCES_PER_ELEMENT}`);
    return null;
  }
  const newSource = createEmptySource(element, typeId);
  if (newSource) {
    sources[element].push(newSource);
  }
  return newSource;
}
function removeSource(sources, element, sourceId) {
  if (!sources[element]) return false;
  if (sources[element].length <= 1) {
    console.warn(`\u041D\u0435\u043B\u044C\u0437\u044F \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A ${element}`);
    return false;
  }
  const index = sources[element].findIndex((s) => s.id === sourceId);
  if (index === -1) return false;
  sources[element].splice(index, 1);
  return true;
}
function updateSource(sources, element, sourceId, updates) {
  if (!sources[element]) return false;
  const source = sources[element].find((s) => s.id === sourceId);
  if (!source) return false;
  if (updates.type !== void 0) {
    const saltType = getSaltType(element, updates.type);
    if (saltType) {
      source.type = updates.type;
      if (updates.percent === void 0) {
        source.percent = saltType.defaultPercent;
      }
    }
  }
  if (updates.percent !== void 0) {
    source.percent = Math.max(0, Math.min(100, updates.percent));
  }
  if (updates.grams !== void 0) {
    source.grams = Math.max(0, updates.grams);
  }
  if (updates.gl !== void 0) {
    source.gl = Math.max(1, updates.gl);
  }
  if (updates.price !== void 0) {
    source.price = Math.max(0, updates.price);
  }
  if (updates.tara !== void 0) {
    source.tara = Math.max(100, updates.tara);
  }
  return true;
}
var init_microSources2 = __esm({
  "app/calc/static/calc/v2/js/model/calculations/microSources.js?v=20260316-v3"() {
    init_microSaltTypes();
  }
});

// app/calc/static/calc/v2/js/model/calculations/microCalculator.js
function calcPPMFromGrams(grams, percent, microLitres = 1e3, litres = 1) {
  if (!grams || !percent || !microLitres || !litres) return 0;
  return grams * percent * 1e4 / microLitres / litres;
}
function calcGramsFromPPM(ppm, percent, microLitres = 1e3, litres = 1) {
  if (!ppm || !percent) return 0;
  return ppm * microLitres * litres / percent / 1e4;
}
function calcPPMFromSources(element, sources, { microLitres = 1e3, litres = 1 } = {}) {
  if (!sources || !Array.isArray(sources) || sources.length === 0) return 0;
  let totalPPM = 0;
  for (const source of sources) {
    if (source.grams > 0 && source.percent > 0) {
      totalPPM += calcPPMFromGrams(source.grams, source.percent, microLitres, litres);
    }
  }
  return totalPPM;
}
function scaleSourcesForPPM(element, targetPPM, sources, { microLitres = 1e3, litres = 1 } = {}) {
  const newSources = sources.map((s) => ({ ...s }));
  if (!targetPPM || targetPPM <= 0) {
    for (const source of newSources) {
      source.grams = 0;
    }
    return newSources;
  }
  const currentPPM = calcPPMFromSources(element, newSources, { microLitres, litres });
  if (currentPPM > 0) {
    const scale = targetPPM / currentPPM;
    for (const source of newSources) {
      if (source.grams > 0) {
        source.grams = source.grams * scale;
      }
    }
    return newSources;
  }
  const firstWithPercent = newSources.find((s) => s.percent > 0);
  if (firstWithPercent) {
    firstWithPercent.grams = calcGramsFromPPM(targetPPM, firstWithPercent.percent, microLitres, litres);
  }
  return newSources;
}
function calcAllPPMFromSources(microSources, { microLitres = 1e3, litres = 1 } = {}, complexData = null) {
  const result = {};
  for (const element of MICRO_ELEMENTS) {
    let ppm = calcPPMFromSources(element, microSources[element] || [], { microLitres, litres });
    if (complexData && complexData.grams > 0) {
      const complexPercent = complexData[element] || 0;
      if (complexPercent > 0) {
        ppm += calcPPMFromGrams(complexData.grams, complexPercent, microLitres, litres);
      }
    }
    result[element] = ppm;
  }
  return result;
}
function calcTotalMass(microSources) {
  let total = 0;
  for (const element of MICRO_ELEMENTS) {
    const sources = microSources[element] || [];
    for (const source of sources) {
      total += source.grams || 0;
    }
  }
  return total;
}
function isGramsField(field) {
  const mapping = LEGACY_FIELD_MAP[field];
  return mapping?.field === "grams";
}
function isPercentField(field) {
  const mapping = LEGACY_FIELD_MAP[field];
  return mapping?.field === "percent";
}
function isPPMField(field) {
  return MICRO_ELEMENTS.includes(field);
}
var LEGACY_FIELD_MAP;
var init_microCalculator = __esm({
  "app/calc/static/calc/v2/js/model/calculations/microCalculator.js"() {
    init_microSaltTypes();
    LEGACY_FIELD_MAP = {
      // Граммы Fe (3 источника)
      gfe: { element: "fe", index: 0, field: "grams" },
      gfe_2: { element: "fe", index: 1, field: "grams" },
      gfe_3: { element: "fe", index: 2, field: "grams" },
      // Проценты Fe
      dfe: { element: "fe", index: 0, field: "percent", default: 13 },
      dfe_2: { element: "fe", index: 1, field: "percent", default: 11 },
      dfe_3: { element: "fe", index: 2, field: "percent", default: 6 },
      // Остальные элементы (1 источник)
      gmn: { element: "mn", index: 0, field: "grams" },
      dmn: { element: "mn", index: 0, field: "percent", default: 32 },
      gb: { element: "b", index: 0, field: "grams" },
      db: { element: "b", index: 0, field: "percent", default: 17 },
      gzn: { element: "zn", index: 0, field: "grams" },
      dzn: { element: "zn", index: 0, field: "percent", default: 23 },
      gcu: { element: "cu", index: 0, field: "grams" },
      dcu: { element: "cu", index: 0, field: "percent", default: 25 },
      gmo: { element: "mo", index: 0, field: "grams" },
      dmo: { element: "mo", index: 0, field: "percent", default: 39 },
      gco: { element: "co", index: 0, field: "grams" },
      dco: { element: "co", index: 0, field: "percent", default: 21 },
      gsi: { element: "si", index: 0, field: "grams" },
      dsi: { element: "si", index: 0, field: "percent", default: 18 }
    };
  }
});

// app/calc/static/calc/v2/js/model/SimpleCalculatorModel.js?v=1736521800
var SimpleCalculatorModel;
var init_SimpleCalculatorModel = __esm({
  "app/calc/static/calc/v2/js/model/SimpleCalculatorModel.js?v=1736521800"() {
    init_logger();
    init_constants();
    init_utils();
    init_eventEmitter();
    init_fields();
    init_macro();
    init_universalBalanced();
    init_ecScaling();
    init_micro();
    init_ec();
    init_waterAcids();
    init_microSources2();
    init_microSaltTypes2();
    init_microCalculator();
    window.__SIMPLECALCMODEL_VERSION__ = "20260316-V12-microRefactor";
    console.log("SimpleCalculatorModel \u0417\u0410\u0413\u0420\u0423\u0416\u0415\u041D, \u0432\u0435\u0440\u0441\u0438\u044F:", window.__SIMPLECALCMODEL_VERSION__);
    SimpleCalculatorModel = class _SimpleCalculatorModel {
      constructor(config = {}) {
        logger.info(LOG_CATEGORIES.INIT, "\u0418\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F SimpleCalculatorModel", config);
        initializeFields(this, config, safeNum);
        this._setupMicroAccessors();
        this._emitter = new EventEmitter();
        this._isRecalculating = false;
        if (this.litres && this.litres !== 1 && this.litres > 0) {
          const normScale = 1 / this.litres;
          const MACRO_G_FIELDS = ["g_cano3", "g_kno3", "g_nh4no3", "g_mgso4", "g_kh2po4", "g_k2so4", "g_mgno3", "g_cacl2", "hno3_grams", "h3po4_grams", "h2so4_grams"];
          for (const f of MACRO_G_FIELDS) {
            if (this[f]) this[f] = safeNum(this[f] * normScale);
          }
          if (this.micro_sources && typeof this.micro_sources === "object") {
            for (const el of Object.keys(this.micro_sources)) {
              const sources = this.micro_sources[el];
              if (Array.isArray(sources)) {
                for (const src of sources) {
                  if (src && src.grams) src.grams = safeNum(src.grams * normScale);
                }
              }
            }
          }
          logger.info(LOG_CATEGORIES.INIT, `constructor: \u043D\u043E\u0440\u043C\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u0433\u0440\u0430\u043C\u043C\u043E\u0432 \u043A 1 \u043B\u0438\u0442\u0440\u0443 (\u0431\u044B\u043B\u043E ${this.litres} \u043B)`);
          this.litres = 1;
        }
        this._prevLitres = this.litres || 1;
        this._migrateOldMicroData();
        this._forceRecalcMicroGrams();
        logger.info(LOG_CATEGORIES.INIT, "SimpleCalculatorModel \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0430", {
          ec: this.ec,
          ppm: this.ppm,
          litres: this.litres,
          calc_mode: this.calc_mode,
          micro_calc_mode: this.micro_calc_mode
        });
      }
      // ========================================
      // УТИЛИТЫ (делегируют вызовы модулю utils)
      // ========================================
      /**
       * Безопасное преобразование в число
       * @private
       */
      _safeNum(value, defaultValue = 0) {
        return safeNum(value, defaultValue);
      }
      /**
       * Безопасное умножение
       * @private
       */
      _safeMul(a, b) {
        return safeMul(a, b);
      }
      /**
       * Безопасное деление
       * @private
       */
      _safeDiv(a, b, defaultValue = 0) {
        return safeDiv(a, b, defaultValue);
      }
      /**
       * Округление до заданного количества знаков
       * @private
       */
      _round(value, decimals = 2) {
        return round(value, decimals);
      }
      /**
       * Сохранить базовые значения солей и EC для масштабирования
       * Вызывается после расчёта солей из PPM
       * Обёртка для модуля ecScaling.js
       * @private
       */
      _saveBaseSalts() {
        saveBaseValues(this);
      }
      /**
       * Установить геттеры/сеттеры для legacy полей микроэлементов
       *
       * РЕФАКТОРИНГ: Теперь gfe, dfe, gfe_2, dfe_2, ... работают через micro_sources.
       * Это единственный источник правды для граммов и процентов.
       *
       * @private
       */
      _setupMicroAccessors() {
        const self = this;
        const createAccessor = (fieldName, element, index, fieldType, defaultValue) => {
          delete self[fieldName];
          Object.defineProperty(self, fieldName, {
            get() {
              if (!this.micro_sources?.[element]?.[index]) {
                return fieldType === "percent" ? defaultValue : 0;
              }
              const value = this.micro_sources[element][index][fieldType];
              if (fieldType === "percent" && (value === void 0 || value === 0)) {
                return defaultValue;
              }
              return value || 0;
            },
            set(value) {
              if (!this.micro_sources) return;
              if (!this.micro_sources[element]) {
                this.micro_sources[element] = [];
              }
              if (this.micro_sources[element].length <= index) {
                if (fieldType === "grams" && (!value || value <= 0)) {
                  return;
                }
                if (fieldType === "percent" && (!value || value === defaultValue)) {
                  return;
                }
                while (this.micro_sources[element].length <= index) {
                  const defaultType = getSaltType2(element, null);
                  this.micro_sources[element].push({
                    id: `${element}-${this.micro_sources[element].length}-${Date.now()}`,
                    type: defaultType?.id || "default",
                    percent: defaultType?.defaultPercent || 10,
                    grams: 0,
                    gl: 10,
                    tara: 1e3,
                    price: 0
                  });
                }
              }
              if (fieldType === "grams") {
                this.micro_sources[element][index].grams = Math.max(0, value);
              } else if (fieldType === "percent") {
                this.micro_sources[element][index].percent = Math.max(0, Math.min(100, value));
              }
            },
            enumerable: true,
            configurable: true
          });
        };
        for (const [fieldName, mapping] of Object.entries(LEGACY_FIELD_MAP)) {
          const { element, index, field: fieldType } = mapping;
          const defaultValue = mapping.default || 0;
          createAccessor(fieldName, element, index, fieldType, defaultValue);
        }
        logger.debug(LOG_CATEGORIES.INIT, "Micro accessors \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B", Object.keys(LEGACY_FIELD_MAP));
      }
      // ========================================
      // EVENT EMITTER МЕТОДЫ (делегируют вызовы EventEmitter)
      // ========================================
      /**
       * Подписаться на изменения модели
       * @param {Function} callback - Колбэк, вызываемый при изменении модели
       * @returns {Function} Функция для отписки
       */
      onChange(callback) {
        return this._emitter.onChange(callback);
      }
      /**
       * Уведомить всех слушателей об изменении модели
       * @private
       */
      _notify() {
        return this._emitter.notify();
      }
      // ========================================
      // МЕТОДЫ УСТАНОВКИ ЗНАЧЕНИЙ
      // ========================================
      /**
       * Установить PPM и пересчитать EC
       * @param {number} value - Значение PPM
       * @param {number} factor - Коэффициент конвертации (по умолчанию 0.5)
       */
      setPPM(value, factor = 0.5) {
        logger.debug(LOG_CATEGORIES.CALC, `setPPM(${value}, factor=${factor})`);
        this.ppm = this._safeNum(value);
        this.ec = this._round(this.ppm / (1e3 * factor), 2);
        logger.info(LOG_CATEGORIES.CALC, `PPM \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D: ${this.ppm} -> EC: ${this.ec}`);
      }
      /**
       * Установить EC и пересчитать элементы (вызывает recalc)
       * @param {number} value - Значение EC
       */
      setEC(value) {
        logger.debug(LOG_CATEGORIES.CALC, `setEC(${value}) \u2192 \u0432\u044B\u0437\u043E\u0432 recalc('ec', ${value})`);
        this.recalc("ec", value);
      }
      /**
       * Установить соотношение NH4/NO3
       * @param {number} ratio - Процент NH4 (0-100)
       */
      setNH4NO3Ratio(ratio) {
        logger.debug(LOG_CATEGORIES.CALC, `setNH4NO3Ratio(${ratio})`);
        const percent = this._safeNum(ratio);
        if (percent < 0 || percent > 100) {
          logger.warn(LOG_CATEGORIES.CALC, `\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 NH4/NO3: ${percent}%`);
          return;
        }
        if (this.n > 0) {
          this.nh4 = this._round(this.n * percent / 100, 2);
          this.no3 = this._round(this.n - this.nh4, 2);
          logger.info(LOG_CATEGORIES.CALC, `NH4/NO3 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E: ${this.nh4}/${this.no3} (${percent}%)`);
        }
      }
      /**
       * Установить соотношение K/Ca
       * @param {number} ratio - Соотношение K:Ca
       */
      setKCaRatio(ratio) {
        logger.debug(LOG_CATEGORIES.CALC, `setKCaRatio(${ratio})`);
        const r = this._safeNum(ratio);
        if (r <= 0) {
          logger.warn(LOG_CATEGORIES.CALC, `\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 K/Ca: ${r}`);
          return;
        }
        if (this.ca > 0) {
          this.k = this._round(this.ca * r, 2);
          logger.info(LOG_CATEGORIES.CALC, `K/Ca \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E: K=${this.k} Ca=${this.ca} (${r}:1)`);
        }
      }
      /**
       * Установить соотношение K/Mg
       * @param {number} ratio - Соотношение K:Mg
       */
      setKMgRatio(ratio) {
        logger.debug(LOG_CATEGORIES.CALC, `setKMgRatio(${ratio})`);
        const r = this._safeNum(ratio);
        if (r <= 0) {
          logger.warn(LOG_CATEGORIES.CALC, `\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 K/Mg: ${r}`);
          return;
        }
        if (this.mg > 0) {
          this.k = this._round(this.mg * r, 2);
          logger.info(LOG_CATEGORIES.CALC, `K/Mg \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E: K=${this.k} Mg=${this.mg} (${r}:1)`);
        }
      }
      // ========================================
      // ОСНОВНОЙ МЕТОД ПЕРЕСЧЕТА
      // ========================================
      /**
       * Пересчитать профиль при изменении поля
       * @param {string} field - Имя изменённого поля
       * @param {*} value - Новое значение
       */
      recalc(field, value) {
        if (this._isRecalculating) {
          logger.warn(LOG_CATEGORIES.CALC, `recalc(${field}) \u043F\u0440\u0435\u0440\u0432\u0430\u043D: \u0443\u0436\u0435 \u0438\u0434\u0435\u0442 \u043F\u0435\u0440\u0435\u0441\u0447\u0435\u0442`);
          return;
        }
        if (this._isApplyingWaterAcids) {
          logger.warn(LOG_CATEGORIES.CALC, `recalc(${field}) \u043F\u0440\u0435\u0440\u0432\u0430\u043D: \u0438\u0434\u0435\u0442 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0432\u043E\u0434\u044B/\u043A\u0438\u0441\u043B\u043E\u0442`);
          return;
        }
        if (this._isCalculatingSalts) {
          const isBlockedElementChange = field === "n" || field === "no3" || field === "p";
          const saltName = field && field.startsWith("g_") ? field.substring(2) : null;
          const isSaltGramChange = saltName && SALT_GRAMMS.includes(saltName);
          if (isBlockedElementChange || isSaltGramChange) {
            logger.debug(LOG_CATEGORIES.CALC, `recalc(${field}) \u043F\u0440\u0435\u0440\u0432\u0430\u043D: \u0438\u0434\u0435\u0442 \u0440\u0430\u0441\u0447\u0435\u0442 \u0441\u043E\u043B\u0435\u0439`);
            return;
          }
          if (field === "s") {
            this._isCalculatingSalts = false;
          }
        }
        this._isRecalculating = true;
        logger.time("recalc");
        logger.group(LOG_CATEGORIES.CALC, `recalc(${field}, ${value})`, true);
        try {
          if (field && (typeof value === "number" || typeof value === "string")) {
            if (field === "calc_mode") {
              this[field] = value;
            } else {
              this[field] = this._safeNum(value);
            }
            logger.debug(LOG_CATEGORIES.CALC, `\u041F\u043E\u043B\u0435 ${field} \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E: ${this[field]}`);
          } else if (field && typeof value === "boolean") {
            this[field] = value;
            logger.debug(LOG_CATEGORIES.CALC, `\u0411\u0443\u043B\u0435\u0432\u043E \u043F\u043E\u043B\u0435 ${field} \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E: ${value}`);
          }
          if (field === "k" && this._saved_k !== void 0) {
            this._saved_k = void 0;
          }
          if (field === "mg" && this._saved_mg !== void 0) {
            this._saved_mg = void 0;
          }
          this._calcMacro(field, value);
          this._calcMicro(field, value);
          if (field !== "ec") {
            if (field !== void 0 && field !== "litres") {
              this.ec = this.calcEC();
            }
            this._saveBaseSalts();
            this._basePPM = null;
          }
          this.ppm = this.calcPPM();
          this._recalcConcentrates();
          applyWaterAcidsCalculations(this);
          this._calcTotals();
          this._calcRatios();
          this._calcIonBalance();
          this.ec_ion = calcECIon(this);
          this.ph_calc = calcPH(this);
          const osmotic = calcOsmoticPressure(this);
          this.osmotic_pressure = osmotic.value;
          this.osmotic_key = osmotic.key;
          this.osmotic_label = osmotic.label;
          this.osmotic_color = osmotic.color;
          const activity = calcIonActivity(this);
          this.ca_gamma = activity.ca_gamma;
          this.mg_gamma = activity.mg_gamma;
          this.ca_active = activity.ca_active;
          this.mg_active = activity.mg_active;
          logger.info(LOG_CATEGORIES.CALC, `\u041F\u0435\u0440\u0435\u0441\u0447\u0435\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D: EC=${this.ec.toFixed(2)}, PPM=${this.ppm.toFixed(0)}`);
          this._notify();
        } catch (error) {
          logger.error(LOG_CATEGORIES.CALC, `\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0435\u0440\u0435\u0441\u0447\u0435\u0442\u0430 \u0434\u043B\u044F \u043F\u043E\u043B\u044F ${field}`, error);
        } finally {
          this._isRecalculating = false;
          logger.groupEnd();
          logger.timeEnd("recalc", LOG_CATEGORIES.CALC);
        }
      }
      /**
       * Внутренний метод расчета макроэлементов
       * @private
       */
      _calcMacro(field, value) {
        logger.debug(LOG_CATEGORIES.CALC, `_calcMacro(${field})`);
        const isWaterAcidField = field && (field.startsWith("water_") || field.includes("hno3") || field.includes("h3po4") || field.includes("h2so4"));
        const isNonResetField = isWaterAcidField || field && field.startsWith("p_");
        if (!isNonResetField) {
          resetBaseValues(this);
          logger.debug(LOG_CATEGORIES.CALC, `\u0411\u0430\u0437\u043E\u0432\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u044B \u0434\u043B\u044F \u043F\u043E\u043B\u044F ${field}`);
        } else {
          logger.debug(LOG_CATEGORIES.CALC, `\u0411\u0430\u0437\u043E\u0432\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u041D\u0415 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u044B (\u0438\u0437\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0435 \u0432\u043E\u0434\u044B/\u043A\u0438\u0441\u043B\u043E\u0442): ${field}`);
        }
        const percentFields = [
          "mgno3_mg",
          "mgno3_no3",
          "mgno3_n",
          "cacl2_ca",
          "cacl2_cl",
          "cano3_ca",
          "cano3_no3",
          "cano3_n",
          "cano3_nh4",
          "kno3_k",
          "kno3_no3",
          "kno3_n",
          "mgso4_mg",
          "mgso4_s",
          "kh2po4_k",
          "kh2po4_p",
          "k2so4_k",
          "k2so4_s",
          "nh4no3_nh4",
          "nh4no3_no3",
          "nh4no3_n"
        ];
        const fixed = [];
        for (const f of percentFields) {
          const val = this[f];
          if (val > 0 && val < 0.01) {
            fixed.push({ field: f, was: val, now: 0 });
            this[f] = 0;
          }
        }
        if (fixed.length > 0) {
          logger.warn(LOG_CATEGORIES.CALC, "\u0418\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u044B \u0430\u043D\u043E\u043C\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u044B (<0.01% \u2192 0)", fixed);
        }
        if (isECChange(field)) {
          logger.info(LOG_CATEGORIES.CALC, "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 EC \u2192 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u043E\u043B\u0435\u0439 (\u043C\u043E\u0434\u0443\u043B\u044C ecScaling)");
          if (!this._basePPM) {
            this._basePPM = {
              n: this.n,
              no3: this.no3,
              nh4: this.nh4,
              p: this.p,
              k: this.k,
              ca: this.ca,
              mg: this.mg,
              s: this.s,
              cl: this.cl
            };
          }
          const scale = scaleSaltsByEC(this, this.ec, () => this.calcEC());
          if (scale) {
            const basePPM = this._basePPM;
            if (basePPM) {
              for (const el of ["n", "no3", "nh4", "p", "k", "ca", "mg", "s", "cl"]) {
                if (typeof basePPM[el] === "number") {
                  this[el] = basePPM[el] * scale;
                }
              }
            }
            this._gPerL = null;
            this._recalcConcentrates();
            this._calcTotals();
            this._notify();
            logger.info(LOG_CATEGORIES.CALC, "\u041C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u043E\u043B\u0435\u0439 \u043F\u043E EC \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E");
          }
          return;
        }
        const saltName = field && field.startsWith("g_") ? field.substring(2) : null;
        const isSaltChange = saltName && SALT_GRAMMS.includes(saltName);
        if (isSaltChange) {
          logger.info(LOG_CATEGORIES.CALC, `\u041E\u0431\u0440\u0430\u0442\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0435\u0442 \u0434\u043B\u044F \u0441\u043E\u043B\u0438: ${saltName}`);
          logger.info(LOG_CATEGORIES.CALC, `\u041F\u0440\u043E\u0446\u0435\u043D\u0442\u043D\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435:`, {
            cano3_ca: this.cano3_ca,
            cano3_no3: this.cano3_no3,
            kno3_k: this.kno3_k,
            kno3_no3: this.kno3_no3,
            mgso4_mg: this.mgso4_mg,
            kh2po4_p: this.kh2po4_p
          });
          logger.info(LOG_CATEGORIES.CALC, `\u0413\u0440\u0430\u043C\u043C\u044B \u0441\u043E\u043B\u0435\u0439:`, {
            g_cano3: this.g_cano3,
            g_kno3: this.g_kno3,
            g_mgso4: this.g_mgso4,
            g_kh2po4: this.g_kh2po4
          });
          let n_no3 = 0;
          let n_nh4 = 0;
          let n_n = 0;
          let n_p = 0;
          let n_k = 0;
          let n_ca = 0;
          let n_mg = 0;
          let n_cl = 0;
          const litres = this.litres;
          n_no3 = (this.g_cano3 * this.cano3_no3 + this.g_nh4no3 * this.nh4no3_no3 + this.g_kno3 * this.kno3_no3 + this.g_mgno3 * this.mgno3_no3) / (0.1 * litres);
          n_nh4 = (this.g_cano3 * this.cano3_nh4 + this.g_nh4no3 * this.nh4no3_nh4) / (0.1 * litres);
          n_n = n_no3 + n_nh4;
          n_p = this.g_kh2po4 * this.kh2po4_p / (0.1 * litres);
          n_k = (this.g_kno3 * this.kno3_k + this.g_kh2po4 * this.kh2po4_k + this.g_k2so4 * this.k2so4_k) / (0.1 * litres);
          n_ca = (this.g_cano3 * this.cano3_ca + this.g_cacl2 * this.cacl2_ca) / (0.1 * litres);
          n_mg = (this.g_mgso4 * this.mgso4_mg + this.g_mgno3 * this.mgno3_mg) / (0.1 * litres);
          n_cl = this.g_cacl2 * this.cacl2_cl / (0.1 * litres);
          const acids = calcAcidsPPMOnly(this);
          this.no3 = this._round(n_no3 + acids.n_from_hno3, 2);
          this.nh4 = this._round(n_nh4, 2);
          this.n = this._round(n_n + acids.n_from_hno3, 2);
          this.p = this._round(n_p + acids.p_from_h3po4, 2);
          this.k = this._round(n_k, 2);
          this.ca = this._round(n_ca, 2);
          this.mg = this._round(n_mg, 2);
          this.cl = this._round(n_cl, 2);
          const total_no3 = n_no3 + acids.n_from_hno3;
          if (total_no3 !== 0) {
            this.nh4_nh3_ratio = this._round(n_nh4 / total_no3, 3);
          } else {
            this.nh4_nh3_ratio = 0;
          }
          if (saltName === "mgso4" || saltName === "k2so4") {
            const s_from_mgso4 = this.g_mgso4 * this.mgso4_s / (0.1 * litres);
            const s_from_k2so4 = this.g_k2so4 * this.k2so4_s / (0.1 * litres);
            this.s = this._round(s_from_mgso4 + s_from_k2so4 + acids.s_from_h2so4, 2);
          }
          logger.info(LOG_CATEGORIES.CALC, `\u041E\u0431\u0440\u0430\u0442\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0435\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D:`, {
            no3: this.no3,
            nh4: this.nh4,
            n: this.n,
            p: this.p,
            k: this.k,
            ca: this.ca,
            mg: this.mg,
            cl: this.cl,
            s: this.s
          });
          this._gPerL = null;
          this._recalcConcentrates();
          this._calcTotals();
          return;
        }
        if (field === "no3") {
          this.n = this._safeNum(this.nh4) + this._safeNum(this.no3);
        } else if (field === "nh4") {
          this.n = this._safeNum(this.nh4) + this._safeNum(this.no3);
        } else if (field === "n") {
          const ratio = this.getNH4NO3Ratio();
          if (ratio > 0) {
            this.no3 = this._round(this.n / (1 + ratio / 100), 2);
            this.nh4 = this._round(this.n - this.no3, 2);
          } else {
            this.no3 = this.n;
            this.nh4 = 0;
          }
        }
        const SALT_PERCENTAGE_FIELDS = [
          "cano3_ca",
          "cano3_no3",
          "cano3_nh4",
          "cano3_cao",
          "kno3_k",
          "kno3_no3",
          "nh4no3_nh4",
          "nh4no3_no3",
          "mgso4_mg",
          "mgso4_s",
          "kh2po4_k",
          "kh2po4_p",
          "k2so4_k",
          "k2so4_s",
          "mgno3_mg",
          "mgno3_no3",
          "cacl2_ca",
          "cacl2_cl"
        ];
        const isSaltPercentageChange = field && SALT_PERCENTAGE_FIELDS.includes(field);
        const isAcidConcentrationWithNoGrams = field === "hno3_concentration" && !this.hno3_grams || field === "h3po4_concentration" && !this.h3po4_grams || field === "h2so4_concentration" && !this.h2so4_grams;
        const _isWaterField = field && field.startsWith("water_");
        const isComplexField = field && (field === "g_micro_complex" || field.startsWith("complex_"));
        const isLitresChange = field === "litres";
        const hasInitialMacroGrams = false;
        if (isLitresChange && this._prevLitres && this._prevLitres > 0) {
          const scale = this.litres / this._prevLitres;
          logger.info(LOG_CATEGORIES.CALC, `\u041C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0433\u0440\u0430\u043C\u043C\u043E\u0432 \u043C\u0430\u043A\u0440\u043E: ${this._prevLitres} \u2192 ${this.litres} (\xD7${scale.toFixed(3)})`);
          this.g_cano3 = this._round((this.g_cano3 || 0) * scale, 3);
          this.g_kno3 = this._round((this.g_kno3 || 0) * scale, 3);
          this.g_nh4no3 = this._round((this.g_nh4no3 || 0) * scale, 3);
          this.g_mgso4 = this._round((this.g_mgso4 || 0) * scale, 3);
          this.g_kh2po4 = this._round((this.g_kh2po4 || 0) * scale, 3);
          this.g_k2so4 = this._round((this.g_k2so4 || 0) * scale, 3);
          this.g_mgno3 = this._round((this.g_mgno3 || 0) * scale, 3);
          this.g_cacl2 = this._round((this.g_cacl2 || 0) * scale, 3);
          if (this.hno3_grams) this.hno3_grams = this._round(this.hno3_grams * scale, 3);
          if (this.h3po4_grams) this.h3po4_grams = this._round(this.h3po4_grams * scale, 3);
          if (this.h2so4_grams) this.h2so4_grams = this._round(this.h2so4_grams * scale, 3);
          this._prevLitres = this.litres;
          this._recalcConcentrates();
          this._calcTotals();
          return;
        }
        if (field !== "litres") {
          this._prevLitres = this.litres;
        }
        const shouldRecalcSalts = !isSaltChange && !isSaltPercentageChange && !isComplexField && !isLitresChange && (field === void 0 || field !== "mono_concentrate_v" && field !== "mono_concentrate_v_micro") && !isAcidConcentrationWithNoGrams && !hasInitialMacroGrams;
        if (hasInitialMacroGrams) {
          logger.info(LOG_CATEGORIES.CALC, "\u041F\u0440\u043E\u043F\u0443\u0441\u043A \u043F\u0435\u0440\u0435\u0441\u0447\u0451\u0442\u0430 \u043C\u0430\u043A\u0440\u043E - \u0433\u0440\u0430\u043C\u043C\u044B \u0443\u0436\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B", {
            g_cano3: this.g_cano3,
            g_kno3: this.g_kno3,
            g_mgso4: this.g_mgso4
          });
        }
        if (isAcidConcentrationWithNoGrams) {
          logger.debug(LOG_CATEGORIES.CALC, `\u041F\u0440\u043E\u043F\u0443\u0441\u043A \u043F\u0435\u0440\u0435\u0441\u0447\u0451\u0442\u0430: ${field} \u0438\u0437\u043C\u0435\u043D\u0451\u043D, \u043D\u043E \u0433\u0440\u0430\u043C\u043C\u043E\u0432 = 0`);
        }
        if (shouldRecalcSalts) {
          logger.debug(LOG_CATEGORIES.CALC, `\u041F\u0440\u044F\u043C\u043E\u0439 \u0440\u0430\u0441\u0447\u0435\u0442: \u043F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u043C \u0433\u0440\u0430\u043C\u043C\u044B \u0441\u043E\u043B\u0435\u0439 \u0434\u043B\u044F \u043F\u043E\u043B\u044F ${field}`);
          const acidFieldChanged = field && (field.includes("hno3") || field.includes("h3po4") || field.includes("h2so4"));
          const hadNoAcid = !this._preAcidSalts;
          const hasAcidNow = this.hno3_grams > 0 || this.h3po4_grams > 0 || this.h2so4_grams > 0;
          if (acidFieldChanged && hadNoAcid && hasAcidNow) {
            this._preAcidSalts = {
              g_cano3: this.g_cano3,
              g_kno3: this.g_kno3,
              g_nh4no3: this.g_nh4no3,
              g_mgso4: this.g_mgso4,
              g_kh2po4: this.g_kh2po4,
              g_k2so4: this.g_k2so4,
              g_mgno3: this.g_mgno3,
              g_cacl2: this.g_cacl2
            };
            logger.info(LOG_CATEGORIES.CALC, "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0435 \u0433\u0440\u0430\u043C\u043C\u044B \u0441\u043E\u043B\u0435\u0439 \u0434\u043B\u044F \u043E\u0442\u043A\u0430\u0442\u0430 \u043A\u0438\u0441\u043B\u043E\u0442");
          }
          const acids = calcAcidsPPMOnly(this);
          const water = calcWaterPPMOnly(this);
          const n_target = this.n;
          const no3_target = this.no3;
          const nh4_target = this.nh4;
          const p_target = this.p;
          const s_target = this._saved_s_k2so4 !== void 0 ? this._saved_s_k2so4 : this.s;
          const ca_target = this.ca;
          const mg_target = this._saved_mg !== void 0 ? this._saved_mg : this.mg;
          const k_target = this._saved_k !== void 0 ? this._saved_k : this.k;
          const noAcidNow = !hasAcidNow;
          if (acidFieldChanged && this._preAcidSalts && noAcidNow) {
            logger.info(LOG_CATEGORIES.CALC, "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u043C \u0433\u0440\u0430\u043C\u043C\u044B \u0441\u043E\u043B\u0435\u0439 - \u043A\u0438\u0441\u043B\u043E\u0442\u044B \u0443\u0434\u0430\u043B\u0435\u043D\u044B");
            this.g_cano3 = this._preAcidSalts.g_cano3;
            this.g_kno3 = this._preAcidSalts.g_kno3;
            this.g_nh4no3 = this._preAcidSalts.g_nh4no3;
            this.g_mgso4 = this._preAcidSalts.g_mgso4;
            this.g_kh2po4 = this._preAcidSalts.g_kh2po4;
            this.g_k2so4 = this._preAcidSalts.g_k2so4;
            this.g_mgno3 = this._preAcidSalts.g_mgno3;
            this.g_cacl2 = this._preAcidSalts.g_cacl2;
            this._preAcidSalts = null;
            this._isCalculatingSalts = false;
            return;
          }
          this._isCalculatingSalts = true;
          if (acids.p_from_h3po4 > 0) {
            this.s = this._round(calc_s(this, { p: p_target }), 2);
          }
          if (acids.s_from_h2so4 > 0) {
            this.ca = this._round(calc_ca(this, { s: s_target }), 2);
          }
          this.n = Math.max(0, n_target - acids.n_from_hno3);
          this.no3 = Math.max(0, no3_target - acids.no3_from_hno3);
          this.p = Math.max(0, p_target - acids.p_from_h3po4 - water.p);
          this.s = Math.max(0, s_target - acids.s_from_h2so4 - water.s);
          this.ca = Math.max(0, ca_target - water.ca);
          this.mg = Math.max(0, mg_target - water.mg);
          this.k = Math.max(0, k_target - water.k);
          logger.info(LOG_CATEGORIES.CALC, `\u0426\u0435\u043B\u0435\u0432\u044B\u0435: N=${n_target}, NO3=${no3_target}, NH4=${nh4_target}, P=${p_target}, K=${k_target}, Ca=${ca_target}, Mg=${mg_target}, S=${s_target}`);
          logger.info(LOG_CATEGORIES.CALC, `\u041A\u0438\u0441\u043B\u043E\u0442\u044B: N=${acids.n_from_hno3}, NO3=${acids.no3_from_hno3}, P=${acids.p_from_h3po4}, S=${acids.s_from_h2so4}`);
          logger.info(LOG_CATEGORIES.CALC, `\u0412\u043E\u0434\u0430: Ca=${water.ca}, Mg=${water.mg}, S=${water.s}, K=${water.k}, P=${water.p}`);
          logger.info(LOG_CATEGORIES.CALC, `\u0414\u043B\u044F \u0441\u043E\u043B\u0435\u0439: N=${this.n}, NO3=${this.no3}, NH4=${this.nh4}, P=${this.p}, K=${this.k}, Ca=${this.ca}, Mg=${this.mg}, S=${this.s}`);
          if (acids.n_from_hno3 > n_target || acids.no3_from_hno3 > no3_target) {
            logger.warn(LOG_CATEGORIES.CALC, "\u26A0\uFE0F \u0412\u041D\u0418\u041C\u0410\u041D\u0418\u0415: HNO3 \u0434\u0430\u0451\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 \u0447\u0435\u043C \u0446\u0435\u043B\u0435\u0432\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F!");
            logger.warn(LOG_CATEGORIES.CALC, `HNO3 \u0434\u0430\u0451\u0442 NO3=${acids.no3_from_hno3.toFixed(2)} PPM, \u0430 \u043D\u0443\u0436\u043D\u043E ${no3_target} PPM`);
            console.warn("\u26A0\uFE0F \u0421\u041B\u0418\u0428\u041A\u041E\u041C \u041C\u041D\u041E\u0413\u041E HNO3! \u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u0433\u0440\u0430\u043C\u043C\u044B \u043A\u0438\u0441\u043B\u043E\u0442\u044B.");
          }
          if (acids.p_from_h3po4 > p_target) {
            logger.warn(LOG_CATEGORIES.CALC, "\u26A0\uFE0F \u0412\u041D\u0418\u041C\u0410\u041D\u0418\u0415: H3PO4 \u0434\u0430\u0451\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 P \u0447\u0435\u043C \u043D\u0443\u0436\u043D\u043E!");
            console.warn("\u26A0\uFE0F \u0421\u041B\u0418\u0428\u041A\u041E\u041C \u041C\u041D\u041E\u0413\u041E H3PO4! \u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u0433\u0440\u0430\u043C\u043C\u044B \u043A\u0438\u0441\u043B\u043E\u0442\u044B.");
          }
          if (acids.s_from_h2so4 > s_target) {
            logger.warn(LOG_CATEGORIES.CALC, "\u26A0\uFE0F \u0412\u041D\u0418\u041C\u0410\u041D\u0418\u0415: H2SO4 \u0434\u0430\u0451\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 S \u0447\u0435\u043C \u043D\u0443\u0436\u043D\u043E!");
            console.warn("\u26A0\uFE0F \u0421\u041B\u0418\u0428\u041A\u041E\u041C \u041C\u041D\u041E\u0413\u041E H2SO4! \u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u0433\u0440\u0430\u043C\u043C\u044B \u043A\u0438\u0441\u043B\u043E\u0442\u044B.");
          }
          const old_g_kno3 = this.g_kno3;
          const old_g_k2so4 = this.g_k2so4;
          const old_g_mgno3 = this.g_mgno3;
          if (field === "s" && this.mgso4_s > 0) {
            const ratio = this.mgso4_mg / this.mgso4_s;
            this.mg = this.s * ratio;
          }
          const ppm = {
            no3: this.no3,
            nh4: this.nh4,
            p: this.p,
            k: this.k,
            ca: this.ca,
            mg: this.mg,
            cl: this.cl || 0
          };
          const salts = {
            cacl2_ca: this.cacl2_ca,
            cacl2_cl: this.cacl2_cl,
            kh2po4_p: this.kh2po4_p,
            kh2po4_k: this.kh2po4_k,
            cano3_ca: this.cano3_ca,
            cano3_no3: this.cano3_no3,
            nh4no3_nh4: this.nh4no3_nh4,
            nh4no3_no3: this.nh4no3_no3,
            kno3_k: this.kno3_k,
            kno3_no3: this.kno3_no3,
            k2so4_k: this.k2so4_k,
            k2so4_s: this.k2so4_s,
            mgso4_mg: this.mgso4_mg,
            mgso4_s: this.mgso4_s,
            mgno3_mg: this.mgno3_mg,
            mgno3_no3: this.mgno3_no3
          };
          const options = {
            use_k2so4: this.use_k2so4 !== false && this.use_k2so4 !== 0,
            use_mgno3: this.use_mgno3 !== false && this.use_mgno3 !== 0,
            use_nh4no3: this.use_nh4no3 !== false && this.use_nh4no3 !== 0,
            use_cacl2: this.use_cacl2 !== false && this.use_cacl2 !== 0
          };
          const solution = calcBalancedUniversal(ppm, this.litres, salts, acids, water, options);
          if (solution) {
            const _sL = this.litres || 1;
            this._gPerL = {
              g_cano3: solution.g_cano3 / _sL,
              g_kno3: solution.g_kno3 / _sL,
              g_nh4no3: solution.g_nh4no3 / _sL,
              g_mgso4: solution.g_mgso4 / _sL,
              g_kh2po4: solution.g_kh2po4 / _sL,
              g_k2so4: solution.g_k2so4 / _sL,
              g_mgno3: solution.g_mgno3 / _sL,
              g_cacl2: solution.g_cacl2 / _sL
            };
            this.g_cano3 = this._round(solution.g_cano3, 3);
            this.g_kno3 = this._round(solution.g_kno3, 3);
            this.g_nh4no3 = this._round(solution.g_nh4no3, 3);
            this.g_mgso4 = this._round(solution.g_mgso4, 3);
            this.g_kh2po4 = this._round(solution.g_kh2po4, 3);
            this.g_k2so4 = this._round(solution.g_k2so4, 3);
            this.g_mgno3 = this._round(solution.g_mgno3, 3);
            this.g_cacl2 = this._round(solution.g_cacl2, 3);
            const coef = 0.1 * this.litres;
            if (!options.use_k2so4) {
              if (this._saved_k === void 0) {
                this._saved_k = k_target;
                this._saved_s_k2so4 = s_target;
              }
              if (field !== "k") {
                const k_from_kno3 = this.g_kno3 * this.kno3_k / coef;
                const k_from_kh2po4 = this.g_kh2po4 * this.kh2po4_k / coef;
                const k_from_water = water.k || 0;
                const k_actual = k_from_kno3 + k_from_kh2po4 + k_from_water;
                this.k = this._round(k_actual, 2);
              }
              if (field !== "s") {
                const s_from_mgso4 = this.g_mgso4 * this.mgso4_s / coef;
                const s_from_water = water.s || 0;
                const s_from_acid = acids.s_from_h2so4 || 0;
                const s_actual = s_from_mgso4 + s_from_water + s_from_acid;
                this.s = this._round(s_actual, 2);
              }
            } else if (this._saved_k !== void 0) {
              this.k = this._saved_k;
              if (this._saved_s_k2so4 !== void 0) {
                this.s = this._saved_s_k2so4;
                this._saved_s_k2so4 = void 0;
              }
              this._saved_k = void 0;
              this._k_just_restored = true;
            }
            if (!options.use_mgno3) {
              if (this._saved_mg === void 0) {
                this._saved_mg = mg_target;
                this._saved_no3_mgno3 = no3_target;
              }
              if (field !== "mg") {
                const mg_from_mgso4 = this.g_mgso4 * this.mgso4_mg / coef;
                const mg_from_water = water.mg || 0;
                const mg_actual = mg_from_mgso4 + mg_from_water;
                this.mg = this._round(mg_actual, 2);
              }
              if (field !== "no3" && field !== "n") {
                const no3_from_cano3 = this.g_cano3 * this.cano3_no3 / coef;
                const no3_from_kno3 = this.g_kno3 * this.kno3_no3 / coef;
                const no3_from_nh4no3 = this.g_nh4no3 * this.nh4no3_no3 / coef;
                const no3_from_acid = acids.no3_from_hno3 || 0;
                const no3_actual = no3_from_cano3 + no3_from_kno3 + no3_from_nh4no3 + no3_from_acid;
                this.no3 = this._round(no3_actual, 2);
                this.n = this._round(this.no3 + this.nh4, 2);
              }
            } else if (this._saved_mg !== void 0) {
              this.mg = this._saved_mg;
              if (this._saved_no3_mgno3 !== void 0) {
                this.no3 = this._saved_no3_mgno3;
                this.n = this._round(this.no3 + this.nh4, 2);
                this._saved_no3_mgno3 = void 0;
              }
              this._saved_mg = void 0;
              this._mg_just_restored = true;
            }
            if (!options.use_nh4no3) {
              if (this._saved_nh4 === void 0) {
                this._saved_nh4 = nh4_target;
              }
              if (field !== "nh4" && field !== "n") {
                this.nh4 = 0;
                this.n = this._round(this.no3, 2);
              }
            } else if (this._saved_nh4 !== void 0) {
              this.nh4 = this._saved_nh4;
              this.n = this._round(this.no3 + this.nh4, 2);
              this._saved_nh4 = void 0;
            }
            if (!options.use_cacl2) {
              if (this._saved_cl === void 0) {
                this._saved_cl = this.cl || 0;
              }
              if (field !== "cl") {
                this.cl = 0;
              }
            } else if (this._saved_cl !== void 0) {
              this.cl = this._saved_cl;
              this._saved_cl = void 0;
            }
            const _s_balanced = solution.s_calculated;
            const s_from_salts = solution.s_from_salts;
            const s_before = this.s;
            if (field !== "s" && options.use_k2so4) {
              this.s = this._round(s_from_salts + acids.s_from_h2so4 + water.s, 2);
            } else if (field === "s") {
              logger.info(LOG_CATEGORIES.CALC, `S \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u043C: ${this.s} PPM`);
            } else {
              logger.info(LOG_CATEGORIES.CALC, `S \u0438\u0437 MgSO4 (K2SO4 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D): ${this.s} PPM`);
            }
            logger.info(LOG_CATEGORIES.CALC, `\u{1F504} S \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D: ${s_before} \u2192 ${this.s} PPM (\u0441\u043E\u043B\u0438=${s_from_salts.toFixed(1)}, H2SO4=${acids.s_from_h2so4.toFixed(1)}, \u0432\u043E\u0434\u0430=${water.s.toFixed(1)})`);
            const K_ca = 1 / 20.04, K_mg = 1 / 12.15, K_k = 1 / 39.1, K_nh4 = 1 / 14.007;
            const K_no3 = 1 / 14.007, K_p = 1 / 30.974, K_s = 2 / 32.06, K_cl = 1 / 35.45;
            const cations = this.ca * K_ca + this.mg * K_mg + this.k * K_k + this.nh4 * K_nh4;
            const anions = this.no3 * K_no3 + this.p * K_p + this.s * K_s + (this.cl || 0) * K_cl;
            const balance = cations - anions;
            this.sum_cations = cations;
            this.sum_anions = anions;
            logger.info(LOG_CATEGORIES.CALC, `\u2696\uFE0F \u0418\u043E\u043D\u043D\u044B\u0439 \u0431\u0430\u043B\u0430\u043D\u0441: \u2295${cations.toFixed(2)} \u2296${anions.toFixed(2)} \u0394${balance.toFixed(4)} \u043C\u044D\u043A\u0432/\u043B`);
            if (typeof document !== "undefined") {
              if (!options.use_k2so4) {
                const kInput = document.querySelector('[data-field="k"]');
                if (kInput) {
                  kInput.value = this.k.toFixed(2);
                  logger.info(LOG_CATEGORIES.CALC, `DOM: K input \u2192 ${this.k.toFixed(2)} (K2SO4 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D)`);
                }
                const sInputK2so4 = document.querySelector('[data-field="s"]');
                if (sInputK2so4) {
                  sInputK2so4.value = this.s.toFixed(2);
                  logger.info(LOG_CATEGORIES.CALC, `DOM: S input \u2192 ${this.s.toFixed(2)} (K2SO4 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D)`);
                }
              }
              if (!options.use_mgno3) {
                const mgInput = document.querySelector('[data-field="mg"]');
                if (mgInput) {
                  mgInput.value = this.mg.toFixed(2);
                  logger.info(LOG_CATEGORIES.CALC, `DOM: Mg input \u2192 ${this.mg.toFixed(2)} (MgNO3 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D)`);
                }
              }
              if (!options.use_nh4no3) {
                const nh4Input = document.querySelector('[data-field="nh4"]');
                if (nh4Input) nh4Input.value = "0";
                const nInput = document.querySelector('[data-field="n"]');
                if (nInput) nInput.value = this.n.toFixed(2);
              }
              if (!options.use_cacl2) {
                const clInput = document.querySelector('[data-field="cl"]');
                if (clInput) clInput.value = "0";
              }
              const sInput = document.querySelector('[data-field="s"]');
              if (sInput) {
                sInput.value = this.s.toFixed(2);
                logger.info(LOG_CATEGORIES.CALC, `DOM: S input \u2192 ${this.s.toFixed(2)}`);
              }
              const catEl = document.getElementById("dom_sum_cations");
              if (catEl) catEl.textContent = cations.toFixed(2);
              const anEl = document.getElementById("dom_sum_anions");
              if (anEl) anEl.textContent = anions.toFixed(2);
              logger.info(LOG_CATEGORIES.CALC, `DOM: \u0411\u0430\u043B\u0430\u043D\u0441 \u2192 \u2295${cations.toFixed(2)} \u2296${anions.toFixed(2)}`);
            }
            logger.info(LOG_CATEGORIES.CALC, `\u2705 \u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0451\u0442: \u0412\u0421\u0415 \u0441\u043E\u043B\u0438, S=${s_from_salts.toFixed(1)} PPM, \u0431\u0430\u043B\u0430\u043D\u0441=${balance.toFixed(4)}`);
          } else {
            logger.error(LOG_CATEGORIES.CALC, "\u274C \u0420\u0410\u0421\u0427\u0401\u0422 \u041D\u0415 \u0412\u0415\u0420\u041D\u0423\u041B \u0420\u0415\u0417\u0423\u041B\u042C\u0422\u0410\u0422!");
          }
          const coef_restore = 0.1 * this.litres;
          this.n = n_target;
          this.no3 = no3_target;
          this.p = p_target;
          if (options.use_k2so4 && this._saved_k === void 0 && !this._k_just_restored) {
            const k_from_kno3 = this.g_kno3 * this.kno3_k / coef_restore;
            const k_from_kh2po4 = this.g_kh2po4 * this.kh2po4_k / coef_restore;
            const k_from_k2so4 = this.g_k2so4 * this.k2so4_k / coef_restore;
            const k_from_water = water.k || 0;
            const k_actual = k_from_kno3 + k_from_kh2po4 + k_from_k2so4 + k_from_water;
            this.k = this._round(k_actual, 2);
          }
          this._k_just_restored = false;
          this.ca = ca_target;
          if (options.use_mgno3 && this._saved_mg === void 0 && !this._mg_just_restored) {
            const mg_from_mgso4 = this.g_mgso4 * this.mgso4_mg / coef_restore;
            const mg_from_mgno3 = this.g_mgno3 * this.mgno3_mg / coef_restore;
            const mg_from_water = water.mg || 0;
            this.mg = this._round(mg_from_mgso4 + mg_from_mgno3 + mg_from_water, 2);
          }
          this._mg_just_restored = false;
          if (isWaterAcidField) {
            this.s = s_target;
            logger.info(LOG_CATEGORIES.CALC, `\u2705 \u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0412\u0421\u0415 \u0446\u0435\u043B\u0435\u0432\u044B\u0435 PPM (\u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0432\u043E\u0434\u044B/\u043A\u0438\u0441\u043B\u043E\u0442): N=${n_target}, P=${p_target}, K=${k_target}, Ca=${ca_target}, Mg=${mg_target}, S=${s_target}`);
          } else {
            logger.info(LOG_CATEGORIES.CALC, `\u2705 \u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0446\u0435\u043B\u0435\u0432\u044B\u0435 PPM: N=${n_target}, P=${p_target}, K=${k_target}, Ca=${ca_target}, Mg=${mg_target}`);
          }
          this._isCalculatingSalts = false;
          this._recalcConcentrates();
          logger.info(LOG_CATEGORIES.CALC, `\u041F\u0440\u044F\u043C\u043E\u0439 \u0440\u0430\u0441\u0447\u0435\u0442: \u0433\u0440\u0430\u043C\u043C\u044B \u0441\u043E\u043B\u0435\u0439 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u044B`, {
            field,
            g_cano3: this.g_cano3,
            g_kno3: `${old_g_kno3} \u2192 ${this.g_kno3}`,
            g_mgso4: this.g_mgso4,
            g_kh2po4: this.g_kh2po4,
            g_k2so4: `${old_g_k2so4} \u2192 ${this.g_k2so4}`,
            g_mgno3: `${old_g_mgno3} \u2192 ${this.g_mgno3}`
          });
          if (this.no3 > 0) {
            this.nh4_nh3_ratio = this._round(this.nh4 / this.no3, 3);
          } else {
            this.nh4_nh3_ratio = 0;
          }
          if (isSaltPercentageChange || field === "calc_mode") {
            if (field === "calc_mode") {
              logger.info(LOG_CATEGORIES.CALC, `\u0420\u0435\u0436\u0438\u043C \u0438\u0437\u043C\u0435\u043D\u0451\u043D \u043D\u0430 ${value}, \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u043C \u043E\u0431\u0440\u0430\u0442\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0451\u0442 PPM \u0438\u0437 \u043D\u043E\u0432\u044B\u0445 \u0433\u0440\u0430\u043C\u043C\u043E\u0432`);
            } else {
              logger.info(LOG_CATEGORIES.CALC, `\u041F\u0440\u043E\u0446\u0435\u043D\u0442 \u0441\u043E\u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0451\u043D (${field}), \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u043C \u043E\u0431\u0440\u0430\u0442\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0451\u0442 PPM`);
            }
            const litres = this.litres;
            const no3_from_salts = (this.g_cano3 * (this.cano3_no3 / 100) + this.g_nh4no3 * (this.nh4no3_no3 / 100) + this.g_kno3 * (this.kno3_no3 / 100) + this.g_mgno3 * (this.mgno3_no3 / 100)) / (0.1 * litres);
            const nh4_from_salts = (this.g_cano3 * (this.cano3_nh4 / 100) + this.g_nh4no3 * (this.nh4no3_nh4 / 100)) / (0.1 * litres);
            const n_from_salts = (this.g_cano3 * (this.cano3_n / 100) + this.g_kno3 * (this.kno3_n / 100) + this.g_nh4no3 * (this.nh4no3_n / 100) + this.g_mgno3 * (this.mgno3_n / 100)) / (0.1 * litres);
            const p_from_salts = this.g_kh2po4 * (this.kh2po4_p / 100) / (0.1 * litres);
            const s_from_salts = (this.g_mgso4 * (this.mgso4_s / 100) + this.g_k2so4 * (this.k2so4_s / 100)) / (0.1 * litres);
            const acids2 = calcAcidsPPMOnly(this);
            this.no3 = this._round(no3_from_salts + acids2.no3_from_hno3, 2);
            this.nh4 = this._round(nh4_from_salts, 2);
            this.n = this._round(n_from_salts + acids2.n_from_hno3, 2);
            this.p = this._round(p_from_salts + acids2.p_from_h3po4, 2);
            this.k = this._round((this.g_kno3 * (this.kno3_k / 100) + this.g_kh2po4 * (this.kh2po4_k / 100) + this.g_k2so4 * (this.k2so4_k / 100)) / (0.1 * litres), 2);
            this.ca = this._round((this.g_cano3 * (this.cano3_ca / 100) + this.g_cacl2 * (this.cacl2_ca / 100)) / (0.1 * litres), 2);
            this.mg = this._round((this.g_mgso4 * (this.mgso4_mg / 100) + this.g_mgno3 * (this.mgno3_mg / 100)) / (0.1 * litres), 2);
            this.cl = this._round(this.g_cacl2 * (this.cacl2_cl / 100) / (0.1 * litres), 2);
            this.s = this._round(s_from_salts + acids2.s_from_h2so4, 2);
            logger.info(LOG_CATEGORIES.CALC, `\u041E\u0431\u0440\u0430\u0442\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0451\u0442 PPM \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D (\u0441\u043E\u043B\u0438 + \u043A\u0438\u0441\u043B\u043E\u0442\u044B):`, {
              no3: this.no3,
              nh4: this.nh4,
              n: this.n,
              p: this.p,
              k: this.k,
              ca: this.ca,
              mg: this.mg,
              cl: this.cl,
              s: this.s
            });
          }
        } else if (isSaltPercentageChange) {
          logger.info(LOG_CATEGORIES.CALC, `\u041F\u0440\u043E\u0446\u0435\u043D\u0442 \u0441\u043E\u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0451\u043D (${field}), \u043F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u043C PPM \u0438\u0437 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0433\u0440\u0430\u043C\u043C\u043E\u0432`);
          const litres = this.litres;
          const coef = 0.1 * litres;
          const no3_from_salts = (this.g_cano3 * this.cano3_no3 + this.g_nh4no3 * this.nh4no3_no3 + this.g_kno3 * this.kno3_no3 + this.g_mgno3 * this.mgno3_no3) / coef;
          const nh4_from_salts = (this.g_cano3 * this.cano3_nh4 + this.g_nh4no3 * this.nh4no3_nh4) / coef;
          const acids = calcAcidsPPMOnly(this);
          this.no3 = this._round(no3_from_salts + acids.no3_from_hno3, 2);
          this.nh4 = this._round(nh4_from_salts, 2);
          this.n = this._round(this.no3 + this.nh4, 2);
          this.p = this._round(
            this.g_kh2po4 * this.kh2po4_p / coef + acids.p_from_h3po4,
            2
          );
          this.k = this._round((this.g_kno3 * this.kno3_k + this.g_kh2po4 * this.kh2po4_k + this.g_k2so4 * this.k2so4_k) / coef, 2);
          this.ca = this._round((this.g_cano3 * this.cano3_ca + this.g_cacl2 * this.cacl2_ca) / coef, 2);
          this.mg = this._round((this.g_mgso4 * this.mgso4_mg + this.g_mgno3 * this.mgno3_mg) / coef, 2);
          this.cl = this._round(this.g_cacl2 * this.cacl2_cl / coef, 2);
          this.s = this._round((this.g_mgso4 * this.mgso4_s + this.g_k2so4 * this.k2so4_s) / coef + acids.s_from_h2so4, 2);
          logger.info(LOG_CATEGORIES.CALC, `\u041E\u0431\u0440\u0430\u0442\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0451\u0442 PPM \u0438\u0437 \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u043E\u0432 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D:`, {
            no3: this.no3,
            nh4: this.nh4,
            n: this.n,
            p: this.p,
            k: this.k,
            ca: this.ca,
            mg: this.mg,
            cl: this.cl,
            s: this.s
          });
          this._recalcConcentrates();
          this._calcTotals();
        } else if (field === "mono_concentrate_v" || field === "mono_concentrate_v_micro") {
          logger.debug(LOG_CATEGORIES.CALC, `\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 ${field}: \u043F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u043C \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u044B`);
          this._recalcConcentrates();
        }
      }
      /**
       * Внутренний метод расчета микроэлементов
       *
       * РЕФАКТОРИНГ: Упрощённая логика с единственным источником правды (micro_sources)
       *
       * Две ветки:
       * 1. Граммы/проценты изменились → пересчитать PPM
       * 2. PPM изменился → пропорционально масштабировать все источники
       *
       * @private
       */
      _calcMicro(field, value) {
        logger.debug(LOG_CATEGORIES.CALC, `_calcMicro(${field}, ${value})`);
        const microElements = MICRO_ELEMENTS2;
        const params = { microLitres: this.micro_litres || 1e3, litres: this.litres || 1 };
        const isGrams = field && isGramsField(field);
        const isPercent = field && isPercentField(field);
        const isPPM = field && isPPMField(field);
        const isComplexChange = field && (field === "g_micro_complex" || field.startsWith("complex_"));
        const isLitresChange = field === "litres" || field === "micro_litres";
        const isInitialization = !field;
        if (isGrams || isPercent || isComplexChange) {
          this._updatePPMFromSources(params);
          this._updateTotalMass();
          return;
        }
        if (isPPM) {
          const element = field;
          const targetPPM = this[element] || 0;
          const mode = this.micro_calc_mode || "u";
          if (mode === "b") {
            const grams = this.g_micro_complex || 0;
            if (grams > 0) {
              const newPct = targetPPM * params.microLitres * params.litres / grams / 1e4;
              this[`complex_${element}`] = this._round(newPct, 2);
            }
            this._updatePPMFromSources(params);
            this._updateTotalMass();
            return;
          }
          const sources = this.micro_sources?.[element] || [];
          if (sources.length > 0) {
            const scaled = scaleSourcesForPPM(element, targetPPM, sources, params);
            this.micro_sources[element] = scaled;
          }
          this._updateTotalMass();
          return;
        }
        if (isInitialization || isLitresChange) {
          if (this._hasMicroSourcesWithGrams()) {
            logger.debug(LOG_CATEGORIES.CALC, "\u0418\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u043C\u0438 \u0433\u0440\u0430\u043C\u043C\u0430\u043C\u0438");
            this._updatePPMFromSources(params);
            this._updateTotalMass();
            return;
          }
          for (const element of microElements) {
            const targetPPM = this[element] || 0;
            const sources = this.micro_sources?.[element] || [];
            if (sources.length > 0 && targetPPM > 0) {
              const scaled = scaleSourcesForPPM(element, targetPPM, sources, params);
              this.micro_sources[element] = scaled;
            }
          }
          this._updateTotalMass();
          logger.info(LOG_CATEGORIES.CALC, `\u0420\u0430\u0441\u0447\u0451\u0442 \u043C\u0438\u043A\u0440\u043E\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D`, {
            fe: this.fe,
            gfe: this.gfe,
            gmsum: this.gmsum
          });
        }
      }
      /**
       * Обновить PPM всех микроэлементов из micro_sources
       * @private
       */
      _updatePPMFromSources(params = null) {
        if (!params) {
          params = { microLitres: this.micro_litres || 1e3, litres: this.litres || 1 };
        }
        const complexData = this.micro_calc_mode !== "u" ? {
          grams: this.g_micro_complex || 0,
          fe: this.complex_fe || 0,
          mn: this.complex_mn || 0,
          b: this.complex_b || 0,
          zn: this.complex_zn || 0,
          cu: this.complex_cu || 0,
          mo: this.complex_mo || 0,
          co: this.complex_co || 0,
          si: this.complex_si || 0
        } : null;
        const mode = this.micro_calc_mode || "u";
        let ppm;
        if (mode === "b") {
          ppm = calcAllPPMFromSources(
            { fe: [], mn: [], b: [], zn: [], cu: [], mo: [], co: [], si: [] },
            params,
            complexData
          );
        } else if (mode === "ub") {
          ppm = calcAllPPMFromSources(this.micro_sources, params, complexData);
        } else {
          ppm = calcAllPPMFromSources(this.micro_sources, params, null);
        }
        this.fe = this._round(ppm.fe || 0, 2);
        this.mn = this._round(ppm.mn || 0, 2);
        this.b = this._round(ppm.b || 0, 2);
        this.zn = this._round(ppm.zn || 0, 2);
        this.cu = this._round(ppm.cu || 0, 2);
        this.mo = this._round(ppm.mo || 0, 2);
        this.co = this._round(ppm.co || 0, 2);
        this.si = this._round(ppm.si || 0, 2);
      }
      /**
       * Обновить общую массу микроэлементов
       * Учитывает режим: 'u' (соли), 'b' (комплекс), 'ub' (оба)
       * @private
       */
      _updateTotalMass() {
        const mode = this.micro_calc_mode || "u";
        const litres = this.litres || 1;
        const saltsTotal = calcTotalMass(this.micro_sources);
        const complexTotal = (this.g_micro_complex || 0) * litres;
        if (mode === "b") {
          this.gmsum = this._round(complexTotal, 3);
        } else if (mode === "ub") {
          this.gmsum = this._round(saltsTotal + complexTotal, 3);
        } else {
          this.gmsum = this._round(saltsTotal, 3);
        }
      }
      /**
       * Пересчитать концентраты (ml_* и gg_* поля)
       * @private
       */
      _recalcConcentrates() {
        logger.debug(LOG_CATEGORIES.CALC, "_recalcConcentrates() \u043D\u0430\u0447\u0430\u043B\u043E");
        const litres = this.litres || 1;
        const scale_micro = (this.conc_micro_volume || 1e3) / litres;
        this.gml_cano3 = this._round(calc_gml_cano3(this), 3);
        this.gml_kno3 = this._round(calc_gml_kno3(this), 3);
        this.gml_nh4no3 = this._round(calc_gml_nh4no3(this), 3);
        this.gml_mgno3 = this._round(calc_gml_mgno3(this), 3);
        this.gml_cacl2 = this._round(calc_gml_cacl2(this), 3);
        this.gml_mgso4 = this._round(calc_gml_mgso4(this), 3);
        this.gml_kh2po4 = this._round(calc_gml_kh2po4(this), 3);
        this.gml_k2so4 = this._round(calc_gml_k2so4(this), 3);
        if (!this._gPerL) {
          this._gPerL = {
            g_cano3: (this.g_cano3 || 0) / litres,
            g_kno3: (this.g_kno3 || 0) / litres,
            g_nh4no3: (this.g_nh4no3 || 0) / litres,
            g_mgso4: (this.g_mgso4 || 0) / litres,
            g_kh2po4: (this.g_kh2po4 || 0) / litres,
            g_k2so4: (this.g_k2so4 || 0) / litres,
            g_mgno3: (this.g_mgno3 || 0) / litres,
            g_cacl2: (this.g_cacl2 || 0) / litres
          };
        }
        const gpl = this._gPerL;
        const conc_a_L = this.conc_target_litres_a || litres;
        const conc_b_L = this.conc_target_litres_b || litres;
        this.conc_g_cano3 = this._round(gpl.g_cano3 * conc_a_L, 2);
        this.conc_g_kno3 = this._round(gpl.g_kno3 * conc_a_L, 2);
        this.conc_g_nh4no3 = this._round(gpl.g_nh4no3 * conc_a_L, 2);
        this.conc_g_mgno3 = this._round(gpl.g_mgno3 * conc_a_L, 2);
        this.conc_g_mgso4 = this._round(gpl.g_mgso4 * conc_b_L, 2);
        this.conc_g_kh2po4 = this._round(gpl.g_kh2po4 * conc_b_L, 2);
        this.conc_g_k2so4 = this._round(gpl.g_k2so4 * conc_b_L, 2);
        this.conc_g_cacl2 = this._round(gpl.g_cacl2 * conc_b_L, 2);
        this.conc_g_micro_complex = this._round((this.g_micro_complex || 0) * litres * scale_micro, 3);
        this.ml_cano3 = this._round(this.g_cano3 / this.gl_cano3 * (this.tara_cano3 || 1e3), 2);
        this.ml_kno3 = this._round(this.g_kno3 / this.gl_kno3 * (this.tara_kno3 || 1e3), 2);
        this.ml_nh4no3 = this._round(this.g_nh4no3 / this.gl_nh4no3 * (this.tara_nh4no3 || 1e3), 2);
        this.ml_mgno3 = this._round(this.g_mgno3 / this.gl_mgno3 * (this.tara_mgno3 || 1e3), 2);
        this.ml_mgso4 = this._round(this.g_mgso4 / this.gl_mgso4 * (this.tara_mgso4 || 1e3), 2);
        this.ml_kh2po4 = this._round(this.g_kh2po4 / this.gl_kh2po4 * (this.tara_kh2po4 || 1e3), 2);
        this.ml_k2so4 = this._round(this.g_k2so4 / this.gl_k2so4 * (this.tara_k2so4 || 1e3), 2);
        this.ml_cacl2 = this._round(this.g_cacl2 / this.gl_cacl2 * (this.tara_cacl2 || 1e3), 2);
        this.gg_cano3 = this._round(this.gml_cano3 * this.ml_cano3, 2);
        this.gg_kno3 = this._round(this.gml_kno3 * this.ml_kno3, 2);
        this.gg_nh4no3 = this._round(this.gml_nh4no3 * this.ml_nh4no3, 2);
        this.gg_mgno3 = this._round(this.gml_mgno3 * this.ml_mgno3, 2);
        this.gg_mgso4 = this._round(this.gml_mgso4 * this.ml_mgso4, 2);
        this.gg_kh2po4 = this._round(this.gml_kh2po4 * this.ml_kh2po4, 2);
        this.gg_k2so4 = this._round(this.gml_k2so4 * this.ml_k2so4, 2);
        this.gg_cacl2 = this._round(this.gml_cacl2 * this.ml_cacl2, 2);
        const _cml = (gPerL, gl, tara, target_L) => gPerL / (gl || 1) * (tara || 1e3) * target_L;
        const _cgg = (gml, gPerL, gl, tara, target_L) => gml * _cml(gPerL, gl, tara, target_L);
        this.conc_ml_cano3 = this._round(_cml(gpl.g_cano3, this.gl_cano3, this.tara_cano3, conc_a_L), 2);
        this.conc_ml_kno3 = this._round(_cml(gpl.g_kno3, this.gl_kno3, this.tara_kno3, conc_a_L), 2);
        this.conc_ml_nh4no3 = this._round(_cml(gpl.g_nh4no3, this.gl_nh4no3, this.tara_nh4no3, conc_a_L), 2);
        this.conc_ml_mgno3 = this._round(_cml(gpl.g_mgno3, this.gl_mgno3, this.tara_mgno3, conc_a_L), 2);
        this.conc_ml_cacl2 = this._round(_cml(gpl.g_cacl2, this.gl_cacl2, this.tara_cacl2, conc_b_L), 2);
        this.conc_ml_mgso4 = this._round(_cml(gpl.g_mgso4, this.gl_mgso4, this.tara_mgso4, conc_b_L), 2);
        this.conc_ml_kh2po4 = this._round(_cml(gpl.g_kh2po4, this.gl_kh2po4, this.tara_kh2po4, conc_b_L), 2);
        this.conc_ml_k2so4 = this._round(_cml(gpl.g_k2so4, this.gl_k2so4, this.tara_k2so4, conc_b_L), 2);
        this.conc_gg_cano3 = this._round(_cgg(this.gml_cano3, gpl.g_cano3, this.gl_cano3, this.tara_cano3, conc_a_L), 2);
        this.conc_gg_kno3 = this._round(_cgg(this.gml_kno3, gpl.g_kno3, this.gl_kno3, this.tara_kno3, conc_a_L), 2);
        this.conc_gg_nh4no3 = this._round(_cgg(this.gml_nh4no3, gpl.g_nh4no3, this.gl_nh4no3, this.tara_nh4no3, conc_a_L), 2);
        this.conc_gg_mgno3 = this._round(_cgg(this.gml_mgno3, gpl.g_mgno3, this.gl_mgno3, this.tara_mgno3, conc_a_L), 2);
        this.conc_gg_cacl2 = this._round(_cgg(this.gml_cacl2, gpl.g_cacl2, this.gl_cacl2, this.tara_cacl2, conc_b_L), 2);
        this.conc_gg_mgso4 = this._round(_cgg(this.gml_mgso4, gpl.g_mgso4, this.gl_mgso4, this.tara_mgso4, conc_b_L), 2);
        this.conc_gg_kh2po4 = this._round(_cgg(this.gml_kh2po4, gpl.g_kh2po4, this.gl_kh2po4, this.tara_kh2po4, conc_b_L), 2);
        this.conc_gg_k2so4 = this._round(_cgg(this.gml_k2so4, gpl.g_k2so4, this.gl_k2so4, this.tara_k2so4, conc_b_L), 2);
        this.gml_fe = this._round(this.calc_gml_fe(), 3);
        this.gml_fe_2 = this._round(this.calc_gml_fe_2(), 3);
        this.gml_fe_3 = this._round(this.calc_gml_fe_3(), 3);
        this.gml_mn = this._round(this.calc_gml_mn(), 3);
        this.gml_b = this._round(this.calc_gml_b(), 3);
        this.gml_zn = this._round(this.calc_gml_zn(), 3);
        this.gml_cu = this._round(this.calc_gml_cu(), 3);
        this.gml_mo = this._round(this.calc_gml_mo(), 3);
        this.gml_co = this._round(this.calc_gml_co(), 3);
        this.gml_si = this._round(this.calc_gml_si(), 3);
        this.gml_cmplx = this._round(this.calc_gml_cmplx(), 3);
        this.ml_fe = this.gl_fe > 0 ? this._round(this.gfe / this.gl_fe * (this.tara_fe || 1e3), 2) : 0;
        this.ml_fe_2 = this.gl_fe_2 > 0 ? this._round(this.gfe_2 / this.gl_fe_2 * (this.tara_fe_2 || 1e3), 2) : 0;
        this.ml_fe_3 = this.gl_fe_3 > 0 ? this._round(this.gfe_3 / this.gl_fe_3 * (this.tara_fe_3 || 1e3), 2) : 0;
        this.ml_mn = this.gl_mn > 0 ? this._round(this.gmn / this.gl_mn * (this.tara_mn || 1e3), 2) : 0;
        this.ml_b = this.gl_b > 0 ? this._round(this.gb / this.gl_b * (this.tara_b || 1e3), 2) : 0;
        this.ml_zn = this.gl_zn > 0 ? this._round(this.gzn / this.gl_zn * (this.tara_zn || 1e3), 2) : 0;
        this.ml_cu = this.gl_cu > 0 ? this._round(this.gcu / this.gl_cu * (this.tara_cu || 1e3), 2) : 0;
        this.ml_mo = this.gl_mo > 0 ? this._round(this.gmo / this.gl_mo * (this.tara_mo || 1e3), 2) : 0;
        this.ml_co = this.gl_co > 0 ? this._round(this.gco / this.gl_co * (this.tara_co || 1e3), 2) : 0;
        this.ml_si = this.gl_si > 0 ? this._round(this.gsi / this.gl_si * (this.tara_si || 1e3), 2) : 0;
        if (this.g_micro_complex > 0 && this.gl_cmplx > 0) {
          const tara = this.tara_cmplx || 1e3;
          this.ml_cmplx = this._round(this.g_micro_complex / this.gl_cmplx * tara, 2);
        } else {
          this.ml_cmplx = 0;
        }
        this.gg_fe = this._round(this.gml_fe * this.ml_fe, 2);
        this.gg_fe_2 = this._round(this.gml_fe_2 * this.ml_fe_2, 2);
        this.gg_fe_3 = this._round(this.gml_fe_3 * this.ml_fe_3, 2);
        this.gg_mn = this._round(this.gml_mn * this.ml_mn, 2);
        this.gg_b = this._round(this.gml_b * this.ml_b, 2);
        this.gg_zn = this._round(this.gml_zn * this.ml_zn, 2);
        this.gg_cu = this._round(this.gml_cu * this.ml_cu, 2);
        this.gg_mo = this._round(this.gml_mo * this.ml_mo, 2);
        this.gg_co = this._round(this.gml_co * this.ml_co, 2);
        this.gg_si = this._round(this.gml_si * this.ml_si, 2);
        this.gg_cmplx = this._round(this.gml_cmplx * this.ml_cmplx, 2);
        const _v3 = this.v3 || 0;
        if (_v3 > 0) {
          const _targetB = this.conc_target_litres_b || litres;
          const _targetMicro = this.conc_micro_volume || 1e3;
          this.conc_ml_micro_complex = this._round(_v3 * _targetB / _targetMicro, 2);
          this.conc_gg_micro_complex = this._round((this.gml_cmplx || 1) * this.conc_ml_micro_complex, 2);
        } else {
          this.conc_ml_micro_complex = 0;
          this.conc_gg_micro_complex = 0;
        }
        logger.debug(LOG_CATEGORIES.CALC, "_recalcConcentrates() \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D", {
          ml_cano3: this.ml_cano3,
          gg_cano3: this.gg_cano3,
          ml_kno3: this.ml_kno3,
          gg_kno3: this.gg_kno3
        });
      }
      /**
       * Рассчитать итоговые суммы (граммы и цены макро/микроэлементов)
       * @private
       */
      _calcTotals() {
        logger.debug(LOG_CATEGORIES.CALC, "_calcTotals() \u043D\u0430\u0447\u0430\u043B\u043E");
        this.total_macro_grams = this._safeNum(this.g_cano3) + this._safeNum(this.g_kno3) + this._safeNum(this.g_nh4no3) + this._safeNum(this.g_mgso4) + this._safeNum(this.g_kh2po4) + this._safeNum(this.g_k2so4) + this._safeNum(this.g_mgno3) + this._safeNum(this.g_cacl2);
        const microMode = this.micro_calc_mode || "u";
        const saltsGrams = this._safeNum(this.gfe) + this._safeNum(this.gfe_2) + this._safeNum(this.gfe_3) + this._safeNum(this.gmn) + this._safeNum(this.gb) + this._safeNum(this.gzn) + this._safeNum(this.gcu) + this._safeNum(this.gmo) + this._safeNum(this.gco) + this._safeNum(this.gsi);
        const complexGrams = this._safeNum(this.g_micro_complex);
        if (microMode === "b") {
          this.total_micro_grams = complexGrams;
        } else if (microMode === "ub") {
          this.total_micro_grams = saltsGrams + complexGrams;
        } else {
          this.total_micro_grams = saltsGrams;
        }
        this.calc_p_cano3 = this._round(this._safeNum(this.g_cano3) * this._safeNum(this.p_cano3), 2);
        this.calc_p_kno3 = this._round(this._safeNum(this.g_kno3) * this._safeNum(this.p_kno3), 2);
        this.calc_p_nh4no3 = this._round(this._safeNum(this.g_nh4no3) * this._safeNum(this.p_nh4no3), 2);
        this.calc_p_mgso4 = this._round(this._safeNum(this.g_mgso4) * this._safeNum(this.p_mgso4), 2);
        this.calc_p_kh2po4 = this._round(this._safeNum(this.g_kh2po4) * this._safeNum(this.p_kh2po4), 2);
        this.calc_p_k2so4 = this._round(this._safeNum(this.g_k2so4) * this._safeNum(this.p_k2so4), 2);
        this.calc_p_mgno3 = this._round(this._safeNum(this.g_mgno3) * this._safeNum(this.p_mgno3), 2);
        this.calc_p_cacl2 = this._round(this._safeNum(this.g_cacl2) * this._safeNum(this.p_cacl2), 2);
        this.calc_p_fe = this._round(this._safeNum(this.gfe) * this._safeNum(this.p_fe), 2);
        this.calc_p_mn = this._round(this._safeNum(this.gmn) * this._safeNum(this.p_mn), 2);
        this.calc_p_b = this._round(this._safeNum(this.gb) * this._safeNum(this.p_b), 2);
        this.calc_p_zn = this._round(this._safeNum(this.gzn) * this._safeNum(this.p_zn), 2);
        this.calc_p_cu = this._round(this._safeNum(this.gcu) * this._safeNum(this.p_cu), 2);
        this.calc_p_mo = this._round(this._safeNum(this.gmo) * this._safeNum(this.p_mo), 2);
        this.calc_p_co = this._round(this._safeNum(this.gco) * this._safeNum(this.p_co), 2);
        this.calc_p_si = this._round(this._safeNum(this.gsi) * this._safeNum(this.p_si), 2);
        this.calc_p_cmplx = this._round(this._safeNum(this.g_micro_complex) * this._safeNum(this.litres) * this._safeNum(this.p_cmplx), 2);
        this.total_macro_price = this._round(
          this._safeNum(this.calc_p_cano3) + this._safeNum(this.calc_p_kno3) + this._safeNum(this.calc_p_nh4no3) + this._safeNum(this.calc_p_mgso4) + this._safeNum(this.calc_p_kh2po4) + this._safeNum(this.calc_p_k2so4) + this._safeNum(this.calc_p_mgno3) + this._safeNum(this.calc_p_cacl2),
          2
        );
        const saltsPrice = this._safeNum(this.calc_p_fe) + this._safeNum(this.calc_p_mn) + this._safeNum(this.calc_p_b) + this._safeNum(this.calc_p_zn) + this._safeNum(this.calc_p_cu) + this._safeNum(this.calc_p_mo) + this._safeNum(this.calc_p_co) + this._safeNum(this.calc_p_si);
        const complexPrice = this._safeNum(this.calc_p_cmplx);
        if (microMode === "b") {
          this.total_micro_price = this._round(complexPrice, 2);
        } else if (microMode === "ub") {
          this.total_micro_price = this._round(saltsPrice + complexPrice, 2);
        } else {
          this.total_micro_price = this._round(saltsPrice, 2);
        }
        this.sum_cations = this._safeNum(this.k) / 39.098 * 1 + // K+ (валентность +1)
        this._safeNum(this.ca) / 40.078 * 2 + // Ca2+ (валентность +2)
        this._safeNum(this.mg) / 24.305 * 2 + // Mg2+ (валентность +2)
        this._safeNum(this.nh4) / 14.007 * 1 + // NH4+ (валентность +1, по N)
        this._safeNum(this.h_from_acids_meq);
        this.sum_anions = (this._safeNum(this.no3) + this._safeNum(this.hno3_no3_ppm)) / 14.007 * 1 + // NO3- от солей + HNO3
        (this._safeNum(this.p) + this._safeNum(this.h3po4_p_ppm)) / 30.974 * 1 + // H2PO4- от солей + H3PO4
        (this._safeNum(this.s) + this._safeNum(this.h2so4_s_ppm)) / 32.06 * 2 + // SO42- от солей + H2SO4
        this._safeNum(this.cl) / 35.45 * 1;
        logger.debug(LOG_CATEGORIES.CALC, "_calcTotals() \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D", {
          total_macro_grams: this.total_macro_grams,
          total_micro_grams: this.total_micro_grams,
          total_macro_price: this.total_macro_price,
          total_micro_price: this.total_micro_price,
          sum_cations: this.sum_cations,
          sum_anions: this.sum_anions
        });
        if (typeof document !== "undefined") {
          const catEl = document.getElementById("dom_sum_cations");
          if (catEl) catEl.textContent = this.sum_cations.toFixed(2);
          const anEl = document.getElementById("dom_sum_anions");
          if (anEl) anEl.textContent = this.sum_anions.toFixed(2);
        }
      }
      /**
       * Рассчитать соотношения элементов
       * @private
       */
      _calcRatios() {
        this.ratio_k_n = this.n > 0 ? this._round(this.k / this.n, 2) : 0;
        this.ratio_k_ca = this.ca > 0 ? this._round(this.k / this.ca, 2) : 0;
        this.ratio_k_mg = this.mg > 0 ? this._round(this.k / this.mg, 2) : 0;
        this.ratio_ca_mg = this.mg > 0 ? this._round(this.ca / this.mg, 2) : 0;
        this.ratio_no3_nh4 = this.nh4 > 0 ? this._round(this.no3 / this.nh4, 1) : 0;
      }
      /**
       * Рассчитать баланс ионов
       * @private
       */
      _calcIonBalance() {
        this.cation_sum = this._round(this.sum_cations || 0, 2);
        this.anion_sum = this._round(this.sum_anions || 0, 2);
      }
      /**
       * Рассчитать PPM (сумма всех элементов)
       * @returns {number} PPM
       */
      calcPPM() {
        return calcPPM(this);
      }
      /**
       * Рассчитать EC на основе элементов
       * @returns {number} EC (mS/cm)
       */
      calcEC() {
        return calcEC(this);
      }
      // ========================================
      // МЕТОДЫ РАСЧЕТА ПЕРВИЧНЫХ ЭЛЕМЕНТОВ
      // ========================================
      /**
       * Рассчитать Ca (кальций) из других элементов
       * Портировано из Python calc_ca()
       * @returns {number} PPM кальция
       */
      calc_ca() {
        return calc_ca(this);
      }
      /**
       * Рассчитать S (серу) из других элементов
       * Портировано из Python calc_s()
       * @returns {number} PPM серы
       */
      calc_s() {
        return calc_s(this);
      }
      /**
       * Автоматический пересчет процентов элементов в солях
       * При изменении процента одного элемента пересчитывается процент второго
       * Портировано из calc_hpg.js строки 3002-3070
       * @param {string} fieldName - Имя изменённого поля
       */
      updateSaltComposition(fieldName) {
        logger.debug(LOG_CATEGORIES.CALC, `updateSaltComposition(${fieldName})`);
        const m = MOLAR_MASSES;
        switch (fieldName) {
          // ========================================
          // Ca(NO3)2
          // ========================================
          case "cano3_ca":
          case "cano3_nh4": {
            this.cano3_no3 = (2 * this.cano3_ca * m.N + this.cano3_nh4 * m.Ca) / m.Ca;
            if (fieldName === "cano3_nh4") {
              this.cano3_ca = -m.Ca * (this.cano3_nh4 - this.cano3_no3) / (2 * m.N);
            }
            logger.debug(LOG_CATEGORIES.CALC, `Ca(NO3)2: ca=${this.cano3_ca}, no3=${this.cano3_no3}, nh4=${this.cano3_nh4}`);
            break;
          }
          case "cano3_no3":
            this.cano3_ca = -m.Ca * (this.cano3_nh4 - this.cano3_no3) / (2 * m.N);
            logger.debug(LOG_CATEGORIES.CALC, `Ca(NO3)2: no3=${this.cano3_no3} \u2192 ca=${this.cano3_ca}`);
            break;
          // ========================================
          // KNO3
          // ========================================
          case "kno3_k":
            this.kno3_no3 = this.kno3_k * m.N / m.K;
            logger.debug(LOG_CATEGORIES.CALC, `KNO3: k=${this.kno3_k} \u2192 no3=${this.kno3_no3}`);
            break;
          case "kno3_no3":
            this.kno3_k = this.kno3_no3 * m.K / m.N;
            logger.debug(LOG_CATEGORIES.CALC, `KNO3: no3=${this.kno3_no3} \u2192 k=${this.kno3_k}`);
            break;
          // ========================================
          // NH4NO3
          // ========================================
          case "nh4no3_no3":
            this.nh4no3_nh4 = this.nh4no3_no3;
            logger.debug(LOG_CATEGORIES.CALC, `NH4NO3: no3=${this.nh4no3_no3} \u2192 nh4=${this.nh4no3_nh4}`);
            break;
          case "nh4no3_nh4":
            this.nh4no3_no3 = this.nh4no3_nh4;
            logger.debug(LOG_CATEGORIES.CALC, `NH4NO3: nh4=${this.nh4no3_nh4} \u2192 no3=${this.nh4no3_no3}`);
            break;
          // ========================================
          // MgSO4
          // ========================================
          case "mgso4_mg":
            this.mgso4_s = this.mgso4_mg * m.S / m.Mg;
            logger.debug(LOG_CATEGORIES.CALC, `MgSO4: mg=${this.mgso4_mg} \u2192 s=${this.mgso4_s}`);
            break;
          case "mgso4_s":
            this.mgso4_mg = this.mgso4_s * m.Mg / m.S;
            logger.debug(LOG_CATEGORIES.CALC, `MgSO4: s=${this.mgso4_s} \u2192 mg=${this.mgso4_mg}`);
            break;
          // ========================================
          // KH2PO4
          // ========================================
          case "kh2po4_k":
            this.kh2po4_p = this.kh2po4_k * m.P / m.K;
            logger.debug(LOG_CATEGORIES.CALC, `KH2PO4: k=${this.kh2po4_k} \u2192 p=${this.kh2po4_p}`);
            break;
          case "kh2po4_p":
            this.kh2po4_k = this.kh2po4_p * m.K / m.P;
            logger.debug(LOG_CATEGORIES.CALC, `KH2PO4: p=${this.kh2po4_p} \u2192 k=${this.kh2po4_k}`);
            break;
          // ========================================
          // K2SO4
          // ========================================
          case "k2so4_k":
            this.k2so4_s = this.k2so4_k * m.S / (2 * m.K);
            logger.debug(LOG_CATEGORIES.CALC, `K2SO4: k=${this.k2so4_k} \u2192 s=${this.k2so4_s}`);
            break;
          case "k2so4_s":
            this.k2so4_k = this.k2so4_s * 2 * m.K / m.S;
            logger.debug(LOG_CATEGORIES.CALC, `K2SO4: s=${this.k2so4_s} \u2192 k=${this.k2so4_k}`);
            break;
          // ========================================
          // Mg(NO3)2
          // ========================================
          case "mgno3_mg":
            this.mgno3_no3 = 2 * this.mgno3_mg * m.N / m.Mg;
            logger.debug(LOG_CATEGORIES.CALC, `Mg(NO3)2: mg=${this.mgno3_mg} \u2192 no3=${this.mgno3_no3}`);
            break;
          case "mgno3_no3":
            this.mgno3_mg = 0.5 * (this.mgno3_no3 / m.N) * m.Mg;
            logger.debug(LOG_CATEGORIES.CALC, `Mg(NO3)2: no3=${this.mgno3_no3} \u2192 mg=${this.mgno3_mg}`);
            break;
          // ========================================
          // CaCl2
          // ========================================
          case "cacl2_cl":
            this.cacl2_ca = 0.5 * (this.cacl2_cl / m.Cl) * m.Ca;
            logger.debug(LOG_CATEGORIES.CALC, `CaCl2: cl=${this.cacl2_cl} \u2192 ca=${this.cacl2_ca}`);
            break;
          case "cacl2_ca":
            this.cacl2_cl = 2 * this.cacl2_ca / m.Ca * m.Cl;
            logger.debug(LOG_CATEGORIES.CALC, `CaCl2: ca=${this.cacl2_ca} \u2192 cl=${this.cacl2_cl}`);
            break;
          default:
            return false;
        }
        logger.info(LOG_CATEGORIES.CALC, `\u041F\u0435\u0440\u0435\u0441\u0447\u0451\u0442 \u0441\u043E\u0441\u0442\u0430\u0432\u0430 \u0441\u043E\u043B\u0438 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D \u0434\u043B\u044F ${fieldName}`);
        return true;
      }
      /**
       * Рассчитать все элементы из EC, сохраняя соотношения
       * Портировано из Python PlantProfile.calc_ec_to_val()
       * @param {number|null} k_n - Соотношение K:N (необязательно)
       * @param {number|null} k_ca - Соотношение K:Ca (необязательно)
       * @param {number|null} k_mg - Соотношение K:Mg (необязательно)
       * @param {number|null} ec - EC (необязательно, по умолчанию this.ec)
       * @param {number|null} p - P (необязательно, по умолчанию this.p)
       * @param {number|null} cl - Cl (необязательно, по умолчанию this.cl)
       * @param {number|null} k - K (необязательно, по умолчанию this.k)
       * @param {number|null} ca - Ca (необязательно, по умолчанию this.ca)
       * @param {number|null} n - N (необязательно, по умолчанию this.n)
       * @param {number|null} mg - Mg (необязательно, по умолчанию this.mg)
       */
      calc_ec_to_val(k_n2 = null, k_ca2 = null, k_mg2 = null, ec = null, p = null, cl = null, k = null, ca = null, n = null, mg = null) {
        calc_ec_to_val(this, k_n2, k_ca2, k_mg2, ec, p, cl, k, ca, n, mg);
      }
      // ========================================
      // МЕТОДЫ РАСЧЕТА ГРАММОВ СОЛЕЙ
      // ========================================
      // ========================================
      // МЕТОДЫ РАСЧЕТА ГРАММОВ СОЛЕЙ (используют модули)
      // ========================================
      /**
       * Рассчитать граммы Ca(NO3)2 на 10 литров
       * @returns {number} Граммы Ca(NO3)2
       */
      // СТАРЫЕ МЕТОДЫ calc_cano3(), calc_kno3()... УДАЛЕНЫ
      // Теперь используется только новый солвер solveMacroSalts()
      // ========================================
      // РАСЧЁТЫ МИКРОЭЛЕМЕНТОВ (граммы солей/хелатов)
      // ========================================
      /**
       * Рассчитать граммы Fe (железо) с учётом 3 типов хелатов
       * @returns {Object} { gfe, gfe_2, gfe_3 }
       */
      calc_fe() {
        return calc_fe(this);
      }
      /**
       * Рассчитать граммы Mn (марганец)
       * @returns {number} Граммы Mn
       */
      calc_mn() {
        return calc_mn(this);
      }
      /**
       * Рассчитать граммы B (бор)
       * @returns {number} Граммы B
       */
      calc_b() {
        return calc_b(this);
      }
      /**
       * Рассчитать граммы Zn (цинк)
       * @returns {number} Граммы Zn
       */
      calc_zn() {
        return calc_zn(this);
      }
      /**
       * Рассчитать граммы Cu (медь)
       * @returns {number} Граммы Cu
       */
      calc_cu() {
        return calc_cu(this);
      }
      /**
       * Рассчитать граммы Mo (молибден)
       * @returns {number} Граммы Mo
       */
      calc_mo() {
        return calc_mo(this);
      }
      /**
       * Рассчитать граммы Co (кобальт)
       * @returns {number} Граммы Co
       */
      calc_co() {
        return calc_co(this);
      }
      /**
       * Рассчитать граммы Si (кремний)
       * @returns {number} Граммы Si
       */
      calc_si() {
        return calc_si(this);
      }
      /**
       * Рассчитать все микроэлементы в режиме 'u' (salts)
       * @returns {Object} Объект с граммами всех микроэлементов
       */
      calc_micro_salts() {
        return calc_micro_salts(this);
      }
      /**
       * Рассчитать общую массу микроэлементов
       * @param {Object} grams - Объект с граммами микроэлементов
       * @returns {number} Общая масса
       */
      calc_micro_total_mass(grams) {
        return calc_micro_total_mass(this, grams);
      }
      // ========================================
      // ПЛОТНОСТИ РАСТВОРОВ МИКРОЭЛЕМЕНТОВ
      // ========================================
      calc_gml_fe() {
        return calc_gml_fe(this);
      }
      calc_gml_fe_2() {
        return calc_gml_fe_2(this);
      }
      calc_gml_fe_3() {
        return calc_gml_fe_3(this);
      }
      calc_gml_mn() {
        return calc_gml_mn(this);
      }
      calc_gml_b() {
        return calc_gml_b(this);
      }
      calc_gml_zn() {
        return calc_gml_zn(this);
      }
      calc_gml_cu() {
        return calc_gml_cu(this);
      }
      calc_gml_mo() {
        return calc_gml_mo(this);
      }
      calc_gml_co() {
        return calc_gml_co(this);
      }
      calc_gml_si() {
        return calc_gml_si(this);
      }
      calc_gml_cmplx() {
        return calc_gml_cmplx(this);
      }
      // ========================================
      // МОНОКОНЦЕНТРАТЫ МИКРОЭЛЕМЕНТОВ
      // ========================================
      /**
       * Рассчитать миллилитры концентратов микроэлементов
       * @returns {Object} {ml_fe, ml_mn, ...}
       */
      calc_micro_ml() {
        return calc_micro_ml(this);
      }
      /**
       * Рассчитать граммы для приготовления моноконцентратов микроэлементов
       * @param {Object} ml - Объект с мл концентратов
       * @param {Object} gml - Объект с плотностями
       * @returns {Object} {gg_fe, gg_mn, ...}
       */
      calc_micro_gg(ml, gml) {
        return calc_micro_gg(this, ml, gml);
      }
      // ========================================
      // КОНВЕРТАЦИЯ СОЛИ ↔ КОМПЛЕКС
      // ========================================
      /**
       * Конвертировать соли микроэлементов в комплекс
       * Суммирует все граммы солей в g_micro_complex
       * Рассчитывает проценты элементов в комплексе из массовых долей
       * @returns {Object} { g_micro_complex, complex_fe, complex_mn, ... }
       */
      convertSaltsToComplex() {
        const result = convertSaltsToComplex(this);
        this.g_micro_complex = this._round(result.g_micro_complex, 3);
        this.complex_fe = this._round(result.complex_fe, 2);
        this.complex_mn = this._round(result.complex_mn, 2);
        this.complex_b = this._round(result.complex_b, 2);
        this.complex_zn = this._round(result.complex_zn, 2);
        this.complex_cu = this._round(result.complex_cu, 2);
        this.complex_mo = this._round(result.complex_mo, 2);
        this.complex_co = this._round(result.complex_co, 2);
        this.complex_si = this._round(result.complex_si, 2);
        this.gfe = 0;
        this.gfe_2 = 0;
        this.gfe_3 = 0;
        this.gmn = 0;
        this.gb = 0;
        this.gzn = 0;
        this.gcu = 0;
        this.gmo = 0;
        this.gco = 0;
        this.gsi = 0;
        logger.info(LOG_CATEGORIES.CALC, "\u0421\u043E\u043B\u0438 \u043A\u043E\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0432 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0441", result);
        this._recalcConcentrates();
        return result;
      }
      /**
       * Конвертировать комплекс обратно в соли
       * Из g_micro_complex и процентов элементов рассчитывает граммы каждой соли
       * @returns {Object} { gfe, gmn, gb, ... }
       */
      convertComplexToSalts() {
        const result = convertComplexToSalts(this);
        this.gfe = this._round(result.gfe, 3);
        this.gfe_2 = 0;
        this.gfe_3 = 0;
        this.gmn = this._round(result.gmn, 3);
        this.gb = this._round(result.gb, 3);
        this.gzn = this._round(result.gzn, 3);
        this.gcu = this._round(result.gcu, 3);
        this.gmo = this._round(result.gmo, 3);
        this.gco = this._round(result.gco, 3);
        this.gsi = this._round(result.gsi, 3);
        this.g_micro_complex = 0;
        logger.info(LOG_CATEGORIES.CALC, "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u043A\u043E\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D \u0432 \u0441\u043E\u043B\u0438", result);
        this._recalcConcentrates();
        return result;
      }
      // ========================================
      // МНОЖЕСТВЕННЫЕ ИСТОЧНИКИ МИКРОЭЛЕМЕНТОВ
      // ========================================
      /**
       * Добавить источник микроэлемента
       * @param {string} element - Элемент (fe, mn, b, ...)
       * @param {string} typeId - ID типа соли (опционально)
       * @returns {Object|null} Новый источник или null если лимит
       */
      addMicroSource(element, typeId = null) {
        const newSource = addSource(this.micro_sources, element, typeId);
        if (newSource) {
          logger.info(LOG_CATEGORIES.CALC, `\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A ${element}:`, newSource);
          this._recalcConcentrates();
        }
        return newSource;
      }
      /**
       * Удалить источник микроэлемента
       * @param {string} element - Элемент
       * @param {string} sourceId - ID источника
       * @returns {boolean} Успех
       */
      removeMicroSource(element, sourceId) {
        const success = removeSource(this.micro_sources, element, sourceId);
        if (success) {
          logger.info(LOG_CATEGORIES.CALC, `\u0423\u0434\u0430\u043B\u0451\u043D \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A ${element}: ${sourceId}`);
          this._updatePPMFromSources();
          this._updateTotalMass();
          this._recalcConcentrates();
        }
        return success;
      }
      /**
       * Обновить источник микроэлемента
       * @param {string} element - Элемент
       * @param {string} sourceId - ID источника
       * @param {Object} updates - { type?, percent?, grams? }
       * @returns {boolean} Успех
       */
      updateMicroSource(element, sourceId, updates) {
        const success = updateSource(this.micro_sources, element, sourceId, updates);
        if (success) {
          logger.debug(LOG_CATEGORIES.CALC, `\u041E\u0431\u043D\u043E\u0432\u043B\u0451\u043D \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A ${element}:${sourceId}`, updates);
          this._updatePPMFromSources();
          this._updateTotalMass();
          this._recalcConcentrates();
        }
        return success;
      }
      /**
       * Получить источники элемента
       * @param {string} element - Элемент
       * @returns {Array} Массив источников
       */
      getMicroSources(element) {
        return this.micro_sources?.[element] || [];
      }
      /**
       * Получить все типы солей для элемента
       * @param {string} element - Элемент
       * @returns {Array} Массив типов
       */
      getMicroSaltTypes(element) {
        return MICRO_SALT_TYPES2[element] || [];
      }
      /**
       * Миграция старых данных микроэлементов
       * Если PPM нереально большие (>100), сбрасываем на дефолты
       * @private
       */
      _migrateOldMicroData() {
        const MAX_REASONABLE_PPM = {
          fe: 50,
          // обычно 2-5
          mn: 10,
          // обычно 0.5-2
          b: 10,
          // обычно 0.3-1
          zn: 5,
          // обычно 0.1-0.5
          cu: 2,
          // обычно 0.05-0.1
          mo: 2,
          // обычно 0.05-0.1
          co: 1,
          // обычно 0-0.05
          si: 50
          // обычно 0-10
        };
        const DEFAULT_PPM = {
          fe: 3,
          mn: 0.5,
          b: 0.3,
          zn: 0.15,
          cu: 0.05,
          mo: 0.05,
          co: 0,
          si: 0
        };
        let migrated = false;
        for (const [elem, maxPpm] of Object.entries(MAX_REASONABLE_PPM)) {
          if (this[elem] > maxPpm) {
            logger.warn(
              LOG_CATEGORIES.CALC,
              `\u041C\u0438\u0433\u0440\u0430\u0446\u0438\u044F: ${elem} PPM=${this[elem]} > ${maxPpm}, \u0441\u0431\u0440\u043E\u0441 \u043D\u0430 ${DEFAULT_PPM[elem]}`
            );
            this[elem] = DEFAULT_PPM[elem];
            migrated = true;
          }
        }
        if (migrated) {
          logger.info(LOG_CATEGORIES.CALC, "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430 \u043C\u0438\u0433\u0440\u0430\u0446\u0438\u044F \u0441\u0442\u0430\u0440\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445 \u043C\u0438\u043A\u0440\u043E");
        }
      }
      /**
       * Принудительный пересчёт граммов микро из PPM при загрузке
       * Вызывается в конструкторе для исправления старых данных
       * @private
       */
      _forceRecalcMicroGrams() {
        const params = { microLitres: this.micro_litres || 1e3, litres: this.litres || 1 };
        if (this._hasMicroSourcesWithGrams()) {
          logger.info(LOG_CATEGORIES.CALC, "\u041F\u0440\u043E\u043F\u0443\u0441\u043A \u043F\u0435\u0440\u0435\u0441\u0447\u0451\u0442\u0430 \u043C\u0438\u043A\u0440\u043E - micro_sources \u0443\u0436\u0435 \u0438\u043C\u0435\u0435\u0442 \u0433\u0440\u0430\u043C\u043C\u044B");
          return;
        }
        logger.info(LOG_CATEGORIES.CALC, "\u041F\u0440\u0438\u043D\u0443\u0434\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0441\u0447\u0451\u0442 \u043C\u0438\u043A\u0440\u043E \u0438\u0437 PPM", {
          fe: this.fe,
          mn: this.mn,
          litres: this.litres
        });
        for (const element of MICRO_ELEMENTS2) {
          const targetPPM = this[element] || 0;
          const sources = this.micro_sources?.[element] || [];
          if (sources.length > 0 && targetPPM > 0) {
            const scaled = scaleSourcesForPPM(element, targetPPM, sources, params);
            this.micro_sources[element] = scaled;
          }
        }
        this._updateTotalMass();
        logger.info(LOG_CATEGORIES.CALC, "\u041C\u0438\u043A\u0440\u043E \u043F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u0430\u043D\u044B:", {
          gfe: this.gfe,
          gmn: this.gmn,
          gb: this.gb,
          gmsum: this.gmsum
        });
      }
      /**
       * Проверить есть ли в micro_sources ненулевые граммы
       * @private
       * @returns {boolean}
       */
      _hasMicroSourcesWithGrams() {
        if (!this.micro_sources) return false;
        for (const element of Object.keys(this.micro_sources)) {
          const sources = this.micro_sources[element];
          if (Array.isArray(sources)) {
            for (const src of sources) {
              if (src.grams && src.grams > 0) {
                return true;
              }
            }
          }
        }
        return false;
      }
      /**
       * Проверяет есть ли сохранённые граммы макро-солей
       * Используется при инициализации чтобы НЕ пересчитывать солвером
       * @private
       * @returns {boolean}
       */
      _hasMacroSavedGrams() {
        return this.g_cano3 > 0 || this.g_kno3 > 0 || this.g_nh4no3 > 0 || this.g_mgso4 > 0 || this.g_kh2po4 > 0 || this.g_k2so4 > 0 || this.g_mgno3 > 0 || this.g_cacl2 > 0;
      }
      // ========================================
      // ВЫЧИСЛЯЕМЫЕ СВОЙСТВА
      // ========================================
      /**
       * Получить соотношение NH4/NO3 в процентах
       * @returns {number} Процент NH4
       */
      getNH4NO3Ratio() {
        if (this.n === 0) return 0;
        return this._round(this.nh4 / this.n * 100, 1);
      }
      /**
       * Получить соотношение K/Ca
       * @returns {number} Соотношение K:Ca
       */
      getKCaRatio() {
        return this._safeDiv(this.k, this.ca, 0);
      }
      /**
       * Получить соотношение K/Mg
       * @returns {number} Соотношение K:Mg
       */
      getKMgRatio() {
        return this._safeDiv(this.k, this.mg, 0);
      }
      /**
       * Получить соотношение K/N (с параметрами)
       * Аналог Python PlantProfile.k_n()
       * @param {number} k - Калий (необязательно, по умолчанию this.k)
       * @param {number} n - Азот (необязательно, по умолчанию this.n)
       * @returns {number} Соотношение K/N
       */
      k_n(k = null, n = null) {
        if (k === null) k = this.k;
        if (n === null) n = this.n;
        return this._safeDiv(k, n, 0);
      }
      /**
       * Получить соотношение K/Ca (с параметрами)
       * Аналог Python PlantProfile.k_ca()
       * @param {number} k - Калий (необязательно, по умолчанию this.k)
       * @param {number} ca - Кальций (необязательно, по умолчанию this.ca)
       * @returns {number} Соотношение K/Ca
       */
      k_ca(k = null, ca = null) {
        if (k === null) k = this.k;
        if (ca === null) ca = this.ca;
        return this._safeDiv(k, ca, 0);
      }
      /**
       * Получить соотношение K/Mg (с параметрами)
       * Аналог Python PlantProfile.k_mg()
       * @param {number} k - Калий (необязательно, по умолчанию this.k)
       * @param {number} mg - Магний (необязательно, по умолчанию this.mg)
       * @returns {number} Соотношение K/Mg
       */
      k_mg(k = null, mg = null) {
        if (k === null) k = this.k;
        if (mg === null) mg = this.mg;
        return this._safeDiv(k, mg, 0);
      }
      // ========================================
      // СЕРИАЛИЗАЦИЯ
      // ========================================
      /**
       * Сериализовать модель в JSON
       * @returns {Object} Объект со всеми полями модели
       */
      toJSON() {
        logger.debug(LOG_CATEGORIES.STORAGE, "\u0421\u0435\u0440\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u043C\u043E\u0434\u0435\u043B\u0438 \u0432 JSON");
        const data = {
          // Метаданные
          pk: this.pk,
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          profile_name: this.profile_name,
          system_type: this.system_type,
          substrate: this.substrate,
          notes: this.notes,
          // Основные параметры
          ec: this.ec,
          ppm: this.ppm,
          litres: this.litres,
          micro_litres: this.micro_litres,
          // Макроэлементы
          n: this.n,
          no3: this.no3,
          nh4: this.nh4,
          p: this.p,
          k: this.k,
          ca: this.ca,
          mg: this.mg,
          s: this.s,
          cl: this.cl,
          // Микроэлементы
          fe: this.fe,
          mn: this.mn,
          b: this.b,
          zn: this.zn,
          cu: this.cu,
          mo: this.mo,
          co: this.co,
          si: this.si,
          // Проценты элементов в солях
          dfe: this.dfe,
          dmn: this.dmn,
          db: this.db,
          dzn: this.dzn,
          dcu: this.dcu,
          dmo: this.dmo,
          dco: this.dco,
          dsi: this.dsi,
          // Проценты элементов в комплексе
          complex_fe: this.complex_fe,
          complex_mn: this.complex_mn,
          complex_b: this.complex_b,
          complex_zn: this.complex_zn,
          complex_cu: this.complex_cu,
          complex_mo: this.complex_mo,
          complex_co: this.complex_co,
          complex_si: this.complex_si,
          // Граммы комплекса
          g_micro_complex: this.g_micro_complex,
          // Граммы макро солей
          g_cano3: this.g_cano3,
          g_kno3: this.g_kno3,
          g_nh4no3: this.g_nh4no3,
          g_mgso4: this.g_mgso4,
          g_kh2po4: this.g_kh2po4,
          g_k2so4: this.g_k2so4,
          g_mgno3: this.g_mgno3,
          g_cacl2: this.g_cacl2,
          // Режимы расчета
          calc_mode: this.calc_mode,
          micro_calc_mode: this.micro_calc_mode,
          // Флаги блокировки солей
          use_k2so4: this.use_k2so4,
          use_mgno3: this.use_mgno3,
          use_nh4no3: this.use_nh4no3,
          use_cacl2: this.use_cacl2,
          // Концентраты
          mono_concentrate_v: this.mono_concentrate_v,
          mono_concentrate_v_micro: this.mono_concentrate_v_micro,
          // Тары концентратов
          taml: this.taml,
          tbml: this.tbml,
          v3: this.v3,
          tara_cano3: this.tara_cano3,
          tara_kno3: this.tara_kno3,
          tara_nh4no3: this.tara_nh4no3,
          tara_mgno3: this.tara_mgno3,
          tara_mgso4: this.tara_mgso4,
          tara_kh2po4: this.tara_kh2po4,
          tara_k2so4: this.tara_k2so4,
          tara_cacl2: this.tara_cacl2,
          tara_fe: this.tara_fe,
          tara_fe_2: this.tara_fe_2,
          tara_fe_3: this.tara_fe_3,
          tara_mn: this.tara_mn,
          tara_b: this.tara_b,
          tara_zn: this.tara_zn,
          tara_cu: this.tara_cu,
          tara_mo: this.tara_mo,
          tara_co: this.tara_co,
          tara_si: this.tara_si,
          tara_cmplx: this.tara_cmplx,
          // Концентрация г/л
          gl_cano3: this.gl_cano3,
          gl_kno3: this.gl_kno3,
          gl_nh4no3: this.gl_nh4no3,
          gl_mgno3: this.gl_mgno3,
          gl_mgso4: this.gl_mgso4,
          gl_kh2po4: this.gl_kh2po4,
          gl_k2so4: this.gl_k2so4,
          gl_cacl2: this.gl_cacl2,
          gl_fe: this.gl_fe,
          gl_fe_2: this.gl_fe_2,
          gl_fe_3: this.gl_fe_3,
          gl_mn: this.gl_mn,
          gl_b: this.gl_b,
          gl_zn: this.gl_zn,
          gl_cu: this.gl_cu,
          gl_mo: this.gl_mo,
          gl_co: this.gl_co,
          gl_si: this.gl_si,
          gl_cmplx: this.gl_cmplx,
          // Плотность г/мл
          gml_cano3: this.gml_cano3,
          gml_kno3: this.gml_kno3,
          gml_nh4no3: this.gml_nh4no3,
          gml_mgno3: this.gml_mgno3,
          gml_mgso4: this.gml_mgso4,
          gml_kh2po4: this.gml_kh2po4,
          gml_k2so4: this.gml_k2so4,
          gml_cacl2: this.gml_cacl2,
          gml_fe: this.gml_fe,
          gml_fe_2: this.gml_fe_2,
          gml_fe_3: this.gml_fe_3,
          gml_mn: this.gml_mn,
          gml_b: this.gml_b,
          gml_zn: this.gml_zn,
          gml_cu: this.gml_cu,
          gml_mo: this.gml_mo,
          gml_co: this.gml_co,
          gml_si: this.gml_si,
          gml_cmplx: this.gml_cmplx,
          // Цены солей (₽/кг)
          p_cano3: this.p_cano3,
          p_kno3: this.p_kno3,
          p_nh4no3: this.p_nh4no3,
          p_mgno3: this.p_mgno3,
          p_mgso4: this.p_mgso4,
          p_kh2po4: this.p_kh2po4,
          p_k2so4: this.p_k2so4,
          p_cacl2: this.p_cacl2,
          p_fe: this.p_fe,
          p_mn: this.p_mn,
          p_b: this.p_b,
          p_zn: this.p_zn,
          p_cu: this.p_cu,
          p_mo: this.p_mo,
          p_co: this.p_co,
          p_si: this.p_si,
          p_cmplx: this.p_cmplx,
          // Миксер
          mixer_id: this.mixer_id,
          m_cano3: this.m_cano3,
          m_kno3: this.m_kno3,
          m_nh4no3: this.m_nh4no3,
          m_mgno3: this.m_mgno3,
          m_mgso4: this.m_mgso4,
          m_kh2po4: this.m_kh2po4,
          m_k2so4: this.m_k2so4,
          m_cacl2: this.m_cacl2,
          m_cmplx: this.m_cmplx,
          // Проценты состава макросолей (кастомные)
          cano3_ca: this.cano3_ca,
          cano3_no3: this.cano3_no3,
          cano3_nh4: this.cano3_nh4,
          cano3_n: this.cano3_n,
          kno3_k: this.kno3_k,
          kno3_no3: this.kno3_no3,
          kno3_n: this.kno3_n,
          nh4no3_nh4: this.nh4no3_nh4,
          nh4no3_no3: this.nh4no3_no3,
          nh4no3_n: this.nh4no3_n,
          mgso4_mg: this.mgso4_mg,
          mgso4_s: this.mgso4_s,
          kh2po4_k: this.kh2po4_k,
          kh2po4_p: this.kh2po4_p,
          k2so4_k: this.k2so4_k,
          k2so4_s: this.k2so4_s,
          mgno3_mg: this.mgno3_mg,
          mgno3_no3: this.mgno3_no3,
          mgno3_n: this.mgno3_n,
          cacl2_ca: this.cacl2_ca,
          cacl2_cl: this.cacl2_cl,
          // Проценты Fe в хелатах (DTPA, EDDHA)
          dfe_2: this.dfe_2,
          dfe_3: this.dfe_3,
          // Вода - входные параметры
          water_ppm: this.water_ppm,
          water_ca_percent: this.water_ca_percent,
          water_cao_percent: this.water_cao_percent,
          water_mg_percent: this.water_mg_percent,
          water_mgo_percent: this.water_mgo_percent,
          water_s_percent: this.water_s_percent,
          water_so3_percent: this.water_so3_percent,
          water_fe_percent: this.water_fe_percent,
          water_fe2o3_percent: this.water_fe2o3_percent,
          water_k_percent: this.water_k_percent,
          water_k2o_percent: this.water_k2o_percent,
          water_p_percent: this.water_p_percent,
          water_p2o5_percent: this.water_p2o5_percent,
          // Кислоты - входные параметры
          hno3_concentration: this.hno3_concentration,
          hno3_grams: this.hno3_grams,
          h3po4_concentration: this.h3po4_concentration,
          h3po4_grams: this.h3po4_grams,
          h2so4_concentration: this.h2so4_concentration,
          h2so4_grams: this.h2so4_grams,
          // Корректор раствора - базовый раствор
          n_0: this.n_0,
          no3_0: this.no3_0,
          nh4_0: this.nh4_0,
          p_0: this.p_0,
          k_0: this.k_0,
          ca_0: this.ca_0,
          mg_0: this.mg_0,
          s_0: this.s_0,
          cl_0: this.cl_0,
          ec_0: this.ec_0,
          v_0: this.v_0,
          // Корректор раствора - текущий раствор
          n_1: this.n_1,
          no3_1: this.no3_1,
          nh4_1: this.nh4_1,
          p_1: this.p_1,
          k_1: this.k_1,
          ca_1: this.ca_1,
          mg_1: this.mg_1,
          s_1: this.s_1,
          cl_1: this.cl_1,
          ec_1: this.ec_1,
          v_1: this.v_1,
          // Корректор раствора - целевой раствор
          n_2: this.n_2,
          no3_2: this.no3_2,
          nh4_2: this.nh4_2,
          p_2: this.p_2,
          k_2: this.k_2,
          ca_2: this.ca_2,
          mg_2: this.mg_2,
          s_2: this.s_2,
          cl_2: this.cl_2,
          ec_2: this.ec_2,
          v_2: this.v_2,
          // Множественные источники микроэлементов (новая структура)
          micro_sources: this.micro_sources ? JSON.parse(JSON.stringify(this.micro_sources)) : null,
          // Привязка концентрата
          concentrate_id: this.concentrate_id,
          concentrate_name: this.concentrate_name,
          // Фикс режим концентратов
          conc_fix_ab: this.conc_fix_ab,
          conc_fix_micro: this.conc_fix_micro,
          conc_target_litres_a: this.conc_target_litres_a,
          conc_target_litres_b: this.conc_target_litres_b,
          conc_target_litres_micro: this.conc_target_litres_micro
        };
        logger.debug(LOG_CATEGORIES.STORAGE, "\u041C\u043E\u0434\u0435\u043B\u044C \u0441\u0435\u0440\u0438\u0430\u043B\u0438\u0437\u043E\u0432\u0430\u043D\u0430", { fieldsCount: Object.keys(data).length });
        return data;
      }
      /**
       * Загрузить данные из JSON
       * @param {Object} data - Объект с данными
       */
      fromJSON(data) {
        logger.debug(LOG_CATEGORIES.STORAGE, "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u0437 JSON", data);
        if (!data || typeof data !== "object") {
          logger.warn(LOG_CATEGORIES.STORAGE, "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0434\u043B\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438");
          return;
        }
        for (const key in data) {
          if (data.hasOwnProperty(key) && this.hasOwnProperty(key)) {
            if (typeof this[key] === "number") {
              this[key] = this._safeNum(data[key]);
            } else if (typeof this[key] === "string") {
              this[key] = String(data[key]);
            } else {
              this[key] = data[key];
            }
          }
        }
        if (this.litres && this.litres !== 1 && this.litres > 0) {
          const normScale = 1 / this.litres;
          const MACRO_G_FIELDS = ["g_cano3", "g_kno3", "g_nh4no3", "g_mgso4", "g_kh2po4", "g_k2so4", "g_mgno3", "g_cacl2", "hno3_grams", "h3po4_grams", "h2so4_grams"];
          for (const f of MACRO_G_FIELDS) {
            if (this[f]) this[f] = this._round(this[f] * normScale, 4);
          }
          if (this.micro_sources && typeof this.micro_sources === "object") {
            for (const el of Object.keys(this.micro_sources)) {
              const sources = this.micro_sources[el];
              if (Array.isArray(sources)) {
                for (const src of sources) {
                  if (src && src.grams) src.grams = this._round(src.grams * normScale, 6);
                }
              }
            }
          }
          logger.info(LOG_CATEGORIES.STORAGE, `fromJSON: \u043D\u043E\u0440\u043C\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u0433\u0440\u0430\u043C\u043C\u043E\u0432 \u043A 1 \u043B\u0438\u0442\u0440\u0443 (\u0431\u044B\u043B\u043E ${this.litres} \u043B)`);
          this.litres = 1;
        }
        const params = { microLitres: this.micro_litres || 1e3, litres: this.litres || 1 };
        if (this._hasMicroSourcesWithGrams()) {
          logger.debug(LOG_CATEGORIES.STORAGE, "fromJSON: micro_sources \u0438\u043C\u0435\u0435\u0442 \u0433\u0440\u0430\u043C\u043C\u044B");
        } else {
          for (const element of MICRO_ELEMENTS2) {
            const targetPPM = this[element] || 0;
            const sources = this.micro_sources?.[element] || [];
            if (sources.length > 0 && targetPPM > 0) {
              const scaled = scaleSourcesForPPM(element, targetPPM, sources, params);
              this.micro_sources[element] = scaled;
            }
          }
          logger.debug(LOG_CATEGORIES.STORAGE, "fromJSON: \u043F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u0430\u043D\u044B \u0433\u0440\u0430\u043C\u043C\u044B \u0438\u0437 PPM", { fe: this.fe, gfe: this.gfe });
        }
        this._updateTotalMass();
        this._prevLitres = this.litres;
        this._gPerL = null;
        logger.info(LOG_CATEGORIES.STORAGE, "\u041C\u043E\u0434\u0435\u043B\u044C \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u0430 \u0438\u0437 JSON");
      }
      /**
       * Создать копию модели
       * @returns {SimpleCalculatorModel} Новый экземпляр модели
       */
      clone() {
        logger.debug(LOG_CATEGORIES.MODEL, "\u041A\u043B\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043C\u043E\u0434\u0435\u043B\u0438");
        return new _SimpleCalculatorModel(this.toJSON());
      }
      /**
       * Экспортировать данные для сохранения (алиас для toJSON)
       * @returns {Object} Объект со всеми полями модели
       */
      exportData() {
        return this.toJSON();
      }
      /**
       * Экспортировать только изменённые поля (компактный формат для shortlinks)
       * Сохраняет только поля, отличающиеся от дефолтных значений
       * @param {number} tolerance - допуск для сравнения чисел (по умолчанию 0.0001)
       * @returns {Object} Компактный объект с изменёнными полями
       */
      toCompactJSON(tolerance = 1e-4) {
        logger.debug(LOG_CATEGORIES.STORAGE, "\u0421\u0435\u0440\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u043C\u043E\u0434\u0435\u043B\u0438 \u0432 \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 JSON");
        const compact = {};
        compact.timestamp = (/* @__PURE__ */ new Date()).toISOString();
        if (this.pk) compact.pk = this.pk;
        for (const [field, defaultValue] of Object.entries(MODEL_FIELDS)) {
          const currentValue = this[field];
          if (currentValue === void 0) continue;
          if (typeof currentValue === "number" && typeof defaultValue === "number") {
            if (Math.abs(currentValue - defaultValue) > tolerance) {
              compact[field] = currentValue;
            }
          } else if (currentValue !== defaultValue) {
            compact[field] = currentValue;
          }
        }
        const extraFields = [
          "calc_mode",
          "micro_calc_mode",
          "micro_sources",
          "v3",
          "profile_name",
          // Граммы макро солей - критичны для восстановления
          "g_cano3",
          "g_kno3",
          "g_nh4no3",
          "g_mgso4",
          "g_kh2po4",
          "g_k2so4",
          "g_mgno3",
          "g_cacl2",
          // Проценты солей - всегда сохраняем
          "cano3_ca",
          "cano3_no3",
          "cano3_nh4",
          "kno3_k",
          "kno3_no3",
          "nh4no3_nh4",
          "nh4no3_no3",
          "mgso4_mg",
          "mgso4_s",
          "kh2po4_k",
          "kh2po4_p",
          "k2so4_k",
          "k2so4_s",
          "mgno3_mg",
          "mgno3_no3",
          "cacl2_ca",
          "cacl2_cl"
        ];
        for (const field of extraFields) {
          if (this[field] !== void 0 && compact[field] === void 0) {
            compact[field] = this[field];
          }
        }
        logger.debug(
          LOG_CATEGORIES.STORAGE,
          `\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 JSON: ${Object.keys(compact).length} \u043F\u043E\u043B\u0435\u0439 (\u0431\u044B\u043B\u043E \u0431\u044B ~207)`
        );
        return compact;
      }
      // ========================================
      // ОТЛАДКА
      // ========================================
      /**
       * Получить статистику модели
       * @returns {Object} Объект со статистикой
       */
      getStats() {
        return {
          pk: this.pk,
          ec: this.ec,
          ppm: this.ppm,
          litres: this.litres,
          calc_mode: this.calc_mode,
          micro_calc_mode: this.micro_calc_mode,
          macroElements: {
            n: this.n,
            p: this.p,
            k: this.k,
            ca: this.ca,
            mg: this.mg,
            s: this.s
          },
          ratios: {
            nh4_no3: this.getNH4NO3Ratio(),
            k_ca: this.getKCaRatio(),
            k_mg: this.getKMgRatio()
          }
        };
      }
      /**
       * Вывести статистику в консоль
       */
      printStats() {
        console.group("\u{1F4CA} SimpleCalculatorModel Stats");
        console.table(this.getStats());
        console.groupEnd();
      }
    };
  }
});

// app/calc/static/calc/v2/js/tooltips.js
var TOOLTIPS;
var init_tooltips = __esm({
  "app/calc/static/calc/v2/js/tooltips.js"() {
    TOOLTIPS = {
      // ===============================
      // КАТИОНЫ И АНИОНЫ
      // ===============================
      cations: `\u2295 \u041A\u0410\u0422\u0418\u041E\u041D\u042B (\u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u044B\u0435 \u0438\u043E\u043D\u044B)
\u0421\u0443\u043C\u043C\u0430: K\u207A + Ca\xB2\u207A + Mg\xB2\u207A + NH\u2084\u207A
\u0418\u0437\u043C\u0435\u0440\u044F\u0435\u0442\u0441\u044F \u0432 \u043C\u044D\u043A\u0432/\u043B (\u043C\u0438\u043B\u043B\u0438\u044D\u043A\u0432\u0438\u0432\u0430\u043B\u0435\u043D\u0442\u0430\u0445 \u043D\u0430 \u043B\u0438\u0442\u0440)

\u0411\u0430\u043B\u0430\u043D\u0441 \u043A\u0430\u0442\u0438\u043E\u043D\u043E\u0432/\u0430\u043D\u0438\u043E\u043D\u043E\u0432:
\u2022 \u0418\u0434\u0435\u0430\u043B\u044C\u043D\u043E: \u2295 \u2248 \u2296 (\u0440\u0430\u0437\u043D\u0438\u0446\u0430 < 1 \u043C\u044D\u043A\u0432/\u043B)
\u2022 \u0414\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E: \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u0434\u043E 2-3 \u043C\u044D\u043A\u0432/\u043B
\u2022 \u0418\u0437\u0431\u044B\u0442\u043E\u043A \u043A\u0430\u0442\u0438\u043E\u043D\u043E\u0432 (\u2295 > \u2296) \u2192 \u0440\u0430\u0441\u0442\u0432\u043E\u0440 \u0449\u0435\u043B\u043E\u0447\u043D\u043E\u0439 (pH \u2191)
\u2022 \u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u043A \u043A\u0430\u0442\u0438\u043E\u043D\u043E\u0432 (\u2295 < \u2296) \u2192 \u0440\u0430\u0441\u0442\u0432\u043E\u0440 \u043A\u0438\u0441\u043B\u044B\u0439 (pH \u2193)`,
      anions: `\u2296 \u0410\u041D\u0418\u041E\u041D\u042B (\u043E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u044B\u0435 \u0438\u043E\u043D\u044B)
\u0421\u0443\u043C\u043C\u0430: NO\u2083\u207B + H\u2082PO\u2084\u207B + SO\u2084\xB2\u207B + Cl\u207B
\u0418\u0437\u043C\u0435\u0440\u044F\u0435\u0442\u0441\u044F \u0432 \u043C\u044D\u043A\u0432/\u043B (\u043C\u0438\u043B\u043B\u0438\u044D\u043A\u0432\u0438\u0432\u0430\u043B\u0435\u043D\u0442\u0430\u0445 \u043D\u0430 \u043B\u0438\u0442\u0440)

\u0411\u0430\u043B\u0430\u043D\u0441 \u043A\u0430\u0442\u0438\u043E\u043D\u043E\u0432/\u0430\u043D\u0438\u043E\u043D\u043E\u0432:
\u2022 \u0418\u0434\u0435\u0430\u043B\u044C\u043D\u043E: \u2295 \u2248 \u2296 (\u0440\u0430\u0437\u043D\u0438\u0446\u0430 < 1 \u043C\u044D\u043A\u0432/\u043B)
\u2022 \u0414\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E: \u0440\u0430\u0437\u043D\u0438\u0446\u0430 \u0434\u043E 2-3 \u043C\u044D\u043A\u0432/\u043B
\u2022 \u0418\u0437\u0431\u044B\u0442\u043E\u043A \u0430\u043D\u0438\u043E\u043D\u043E\u0432 (\u2296 > \u2295) \u2192 \u0440\u0430\u0441\u0442\u0432\u043E\u0440 \u043A\u0438\u0441\u043B\u044B\u0439 (pH \u2193)
\u2022 \u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u043A \u0430\u043D\u0438\u043E\u043D\u043E\u0432 (\u2296 < \u2295) \u2192 \u0440\u0430\u0441\u0442\u0432\u043E\u0440 \u0449\u0435\u043B\u043E\u0447\u043D\u043E\u0439 (pH \u2191)`,
      // ===============================
      // МАКРОЭЛЕМЕНТЫ
      // ===============================
      elements: {
        n: `N \u2014 \u041E\u0411\u0429\u0418\u0419 \u0410\u0417\u041E\u0422 (\u0441\u0443\u043C\u043C\u0430 \u0432\u0441\u0435\u0445 \u0444\u043E\u0440\u043C \u0430\u0437\u043E\u0442\u0430)
N = NO\u2083 + NH\u2084
\u2022 NO\u2083 (\u043D\u0438\u0442\u0440\u0430\u0442\u043D\u044B\u0439 \u0430\u0437\u043E\u0442) \u2014 \u043E\u0441\u043D\u043E\u0432\u043D\u0430\u044F \u0444\u043E\u0440\u043C\u0430, \u0431\u044B\u0441\u0442\u0440\u043E \u0443\u0441\u0432\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F
\u2022 NH\u2084 (\u0430\u043C\u043C\u043E\u043D\u0438\u0439\u043D\u044B\u0439 \u0430\u0437\u043E\u0442) \u2014 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0444\u043E\u0440\u043C\u0430, \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 pH
\u041E\u0431\u044B\u0447\u043D\u043E: 70-90% NO\u2083, 10-30% NH\u2084`,
        no3: `NO\u2083 \u2014 \u041D\u0418\u0422\u0420\u0410\u0422 (\u043D\u0438\u0442\u0440\u0430\u0442\u043D\u044B\u0439 \u0430\u0437\u043E\u0442)
\u041E\u0441\u043D\u043E\u0432\u043D\u0430\u044F \u0444\u043E\u0440\u043C\u0430 \u0430\u0437\u043E\u0442\u0430 \u0434\u043B\u044F \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u0439
\u0411\u044B\u0441\u0442\u0440\u043E \u0443\u0441\u0432\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F, \u043D\u0435 \u0437\u0430\u043A\u0438\u0441\u043B\u044F\u0435\u0442 \u0440\u0430\u0441\u0442\u0432\u043E\u0440
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438: Ca(NO\u2083)\u2082, KNO\u2083, Mg(NO\u2083)\u2082, NH\u2084NO\u2083`,
        nh4: `NH\u2084 \u2014 \u0410\u041C\u041C\u041E\u041D\u0418\u0419 (\u0430\u043C\u043C\u043E\u043D\u0438\u0439\u043D\u044B\u0439 \u0430\u0437\u043E\u0442)
\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0444\u043E\u0440\u043C\u0430 \u0430\u0437\u043E\u0442\u0430
\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u043E \u0443\u0441\u0432\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F, \u0437\u0430\u043A\u0438\u0441\u043B\u044F\u0435\u0442 \u0440\u0430\u0441\u0442\u0432\u043E\u0440
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 10-30% \u043E\u0442 \u043E\u0431\u0449\u0435\u0433\u043E \u0430\u0437\u043E\u0442\u0430
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: NH\u2084NO\u2083`,
        p: `P \u2014 \u0424\u041E\u0421\u0424\u041E\u0420
\u042D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u0431\u043C\u0435\u043D, \u043A\u043E\u0440\u043D\u0435\u0432\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430
\u0412\u0430\u0436\u0435\u043D \u043D\u0430 \u0432\u0441\u0435\u0445 \u0441\u0442\u0430\u0434\u0438\u044F\u0445 \u0440\u043E\u0441\u0442\u0430
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438: KH\u2082PO\u2084 (\u043C\u043E\u043D\u043E\u0444\u043E\u0441\u0444\u0430\u0442 \u043A\u0430\u043B\u0438\u044F)
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 30-60 PPM`,
        k: `K \u2014 \u041A\u0410\u041B\u0418\u0419 (\u043A\u0430\u0442\u0438\u043E\u043D K\u207A)
\u0424\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437, \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 \u0432\u0435\u0449\u0435\u0441\u0442\u0432, \u0438\u043C\u043C\u0443\u043D\u0438\u0442\u0435\u0442
\u041E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0432\u0430\u0436\u0435\u043D \u043F\u0440\u0438 \u0446\u0432\u0435\u0442\u0435\u043D\u0438\u0438/\u043F\u043B\u043E\u0434\u043E\u043D\u043E\u0448\u0435\u043D\u0438\u0438
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438: KNO\u2083, KH\u2082PO\u2084, K\u2082SO\u2084
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 150-350 PPM`,
        ca: `Ca \u2014 \u041A\u0410\u041B\u042C\u0426\u0418\u0419 (\u043A\u0430\u0442\u0438\u043E\u043D Ca\xB2\u207A)
\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u043A\u043B\u0435\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u0442\u0435\u043D\u043E\u043A, \u043A\u043E\u0440\u043D\u0438
\u041F\u0440\u0435\u0434\u043E\u0442\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u0435\u0440\u0448\u0438\u043D\u043D\u0443\u044E \u0433\u043D\u0438\u043B\u044C
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438: Ca(NO\u2083)\u2082, CaCl\u2082
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 100-200 PPM`,
        mg: `Mg \u2014 \u041C\u0410\u0413\u041D\u0418\u0419 (\u043A\u0430\u0442\u0438\u043E\u043D Mg\xB2\u207A)
\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u0430\u0442\u043E\u043C \u0445\u043B\u043E\u0440\u043E\u0444\u0438\u043B\u043B\u0430
\u0424\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437, \u0444\u0435\u0440\u043C\u0435\u043D\u0442\u044B
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438: MgSO\u2084, Mg(NO\u2083)\u2082
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 30-70 PPM`,
        s: `S \u2014 \u0421\u0415\u0420\u0410 (\u0432 \u0444\u043E\u0440\u043C\u0435 SO\u2084\xB2\u207B)
\u0421\u0438\u043D\u0442\u0435\u0437 \u0431\u0435\u043B\u043A\u043E\u0432, \u0430\u043C\u0438\u043D\u043E\u043A\u0438\u0441\u043B\u043E\u0442\u044B
\u0412\u0445\u043E\u0434\u0438\u0442 \u0432 \u0441\u043E\u0441\u0442\u0430\u0432 \u0432\u0438\u0442\u0430\u043C\u0438\u043D\u043E\u0432
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438: MgSO\u2084, K\u2082SO\u2084
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 30-70 PPM`,
        cl: `Cl \u2014 \u0425\u041B\u041E\u0420 (\u0430\u043D\u0438\u043E\u043D Cl\u207B)
\u0424\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437, \u043E\u0441\u043C\u043E\u0440\u0435\u0433\u0443\u043B\u044F\u0446\u0438\u044F
\u041D\u0443\u0436\u0435\u043D \u0432 \u043C\u0430\u043B\u044B\u0445 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u0430\u0445
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: CaCl\u2082
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 0-50 PPM`
      },
      // ===============================
      // МИКРОЭЛЕМЕНТЫ
      // ===============================
      microelements: {
        fe: `Fe \u2014 \u0416\u0415\u041B\u0415\u0417\u041E
\u0425\u043B\u043E\u0440\u043E\u0444\u0438\u043B\u043B, \u0444\u0435\u0440\u043C\u0435\u043D\u0442\u044B, \u0434\u044B\u0445\u0430\u043D\u0438\u0435
\u0414\u0435\u0444\u0438\u0446\u0438\u0442: \u0445\u043B\u043E\u0440\u043E\u0437 \u043C\u043E\u043B\u043E\u0434\u044B\u0445 \u043B\u0438\u0441\u0442\u044C\u0435\u0432 (\u0436\u0435\u043B\u0442\u0435\u044E\u0442 \u043C\u0435\u0436\u0434\u0443 \u0436\u0438\u043B\u043A\u0430\u043C\u0438)
\u0425\u0435\u043B\u0430\u0442\u044B: EDTA (pH 3-6.5), DTPA (pH 3-7.5), EDDHA (pH 3-10)
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 1-3 PPM`,
        mn: `Mn \u2014 \u041C\u0410\u0420\u0413\u0410\u041D\u0415\u0426
\u0424\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437, \u0430\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u044F \u0444\u0435\u0440\u043C\u0435\u043D\u0442\u043E\u0432
\u0414\u0435\u0444\u0438\u0446\u0438\u0442: \u0445\u043B\u043E\u0440\u043E\u0437 \u043C\u0435\u0436\u0434\u0443 \u0436\u0438\u043B\u043A\u0430\u043C\u0438 \u0441\u0442\u0430\u0440\u044B\u0445 \u043B\u0438\u0441\u0442\u044C\u0435\u0432
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: MnSO\u2084 (\u0441\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0430\u0440\u0433\u0430\u043D\u0446\u0430)
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 0.3-0.8 PPM`,
        b: `B \u2014 \u0411\u041E\u0420
\u0414\u0435\u043B\u0435\u043D\u0438\u0435 \u043A\u043B\u0435\u0442\u043E\u043A, \u0446\u0432\u0435\u0442\u0435\u043D\u0438\u0435, \u043E\u043F\u044B\u043B\u0435\u043D\u0438\u0435
\u0414\u0435\u0444\u0438\u0446\u0438\u0442: \u0434\u0435\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u0442\u043E\u0447\u043A\u0438 \u0440\u043E\u0441\u0442\u0430, \u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435 \u0446\u0432\u0435\u0442\u043A\u043E\u0432
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: H\u2083BO\u2083 (\u0431\u043E\u0440\u043D\u0430\u044F \u043A\u0438\u0441\u043B\u043E\u0442\u0430)
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 0.3-0.5 PPM`,
        zn: `Zn \u2014 \u0426\u0418\u041D\u041A
\u0421\u0438\u043D\u0442\u0435\u0437 \u0430\u0443\u043A\u0441\u0438\u043D\u043E\u0432 (\u0433\u043E\u0440\u043C\u043E\u043D\u044B \u0440\u043E\u0441\u0442\u0430)
\u0414\u0435\u0444\u0438\u0446\u0438\u0442: \u043C\u0435\u043B\u043A\u0438\u0435 \u043B\u0438\u0441\u0442\u044C\u044F, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u043C\u0435\u0436\u0434\u043E\u0443\u0437\u043B\u0438\u044F
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: ZnSO\u2084 (\u0441\u0443\u043B\u044C\u0444\u0430\u0442 \u0446\u0438\u043D\u043A\u0430)
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 0.1-0.3 PPM`,
        cu: `Cu \u2014 \u041C\u0415\u0414\u042C
\u0424\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437, \u0434\u044B\u0445\u0430\u043D\u0438\u0435, \u0441\u0438\u043D\u0442\u0435\u0437 \u0431\u0435\u043B\u043A\u043E\u0432
\u0414\u0435\u0444\u0438\u0446\u0438\u0442: \u0443\u0432\u044F\u0434\u0430\u043D\u0438\u0435 \u043C\u043E\u043B\u043E\u0434\u044B\u0445 \u043B\u0438\u0441\u0442\u044C\u0435\u0432, \u043D\u0435\u043A\u0440\u043E\u0437 \u043A\u043E\u043D\u0447\u0438\u043A\u043E\u0432
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: CuSO\u2084 (\u0441\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0435\u0434\u0438)
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 0.05-0.15 PPM`,
        mo: `Mo \u2014 \u041C\u041E\u041B\u0418\u0411\u0414\u0415\u041D
\u0424\u0438\u043A\u0441\u0430\u0446\u0438\u044F \u0430\u0437\u043E\u0442\u0430, \u043C\u0435\u0442\u0430\u0431\u043E\u043B\u0438\u0437\u043C \u043D\u0438\u0442\u0440\u0430\u0442\u043E\u0432
\u0414\u0435\u0444\u0438\u0446\u0438\u0442: \u043F\u043E\u0436\u0435\u043B\u0442\u0435\u043D\u0438\u0435 \u0441\u0442\u0430\u0440\u044B\u0445 \u043B\u0438\u0441\u0442\u044C\u0435\u0432
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: Na\u2082MoO\u2084 (\u043C\u043E\u043B\u0438\u0431\u0434\u0430\u0442 \u043D\u0430\u0442\u0440\u0438\u044F)
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 0.03-0.05 PPM`,
        co: `Co \u2014 \u041A\u041E\u0411\u0410\u041B\u042C\u0422
\u0424\u0438\u043A\u0441\u0430\u0446\u0438\u044F \u0430\u0437\u043E\u0442\u0430 (\u0434\u043B\u044F \u0431\u0430\u043A\u0442\u0435\u0440\u0438\u0439)
\u041D\u0443\u0436\u0435\u043D \u0432 \u043C\u0430\u043B\u044B\u0445 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u0430\u0445
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: CoSO\u2084 (\u0441\u0443\u043B\u044C\u0444\u0430\u0442 \u043A\u043E\u0431\u0430\u043B\u044C\u0442\u0430)
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 0.001-0.01 PPM`,
        si: `Si \u2014 \u041A\u0420\u0415\u041C\u041D\u0418\u0419
\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u0442\u043A\u0430\u043D\u0435\u0439, \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C \u043A \u0431\u043E\u043B\u0435\u0437\u043D\u044F\u043C
\u041D\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u0435\u043D, \u043D\u043E \u043F\u043E\u043B\u0435\u0437\u0435\u043D \u0434\u043B\u044F \u043C\u043D\u043E\u0433\u0438\u0445 \u043A\u0443\u043B\u044C\u0442\u0443\u0440
\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: K\u2082SiO\u2083 (\u0441\u0438\u043B\u0438\u043A\u0430\u0442 \u043A\u0430\u043B\u0438\u044F)
\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: 10-50 PPM`
      },
      // ===============================
      // СООТНОШЕНИЯ ЭЛЕМЕНТОВ
      // ===============================
      ratios: {
        header: `\u0421\u041E\u041E\u0422\u041D\u041E\u0428\u0415\u041D\u0418\u042F \u042D\u041B\u0415\u041C\u0415\u041D\u0422\u041E\u0412
\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0431\u0430\u043B\u0430\u043D\u0441 \u043F\u0438\u0442\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0432\u0435\u0449\u0435\u0441\u0442\u0432
\u041F\u043E\u043C\u043E\u0433\u0430\u044E\u0442 \u043E\u043F\u0442\u0438\u043C\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0444\u043E\u0440\u043C\u0443\u043B\u0443 \u043F\u043E\u0434 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u0443`,
        n_p: `N:P \u2014 \u0410\u0437\u043E\u0442 \u043A \u0424\u043E\u0441\u0444\u043E\u0440\u0443
\u0412\u0435\u0433\u0435\u0442\u0430\u0446\u0438\u044F: 3:1 - 5:1 (\u0431\u043E\u043B\u044C\u0448\u0435 \u0430\u0437\u043E\u0442\u0430)
\u0426\u0432\u0435\u0442\u0435\u043D\u0438\u0435: 2:1 - 3:1 (\u0431\u043E\u043B\u044C\u0448\u0435 \u0444\u043E\u0441\u0444\u043E\u0440\u0430)
\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u043E: 3:1 - 4:1`,
        n_k: `N:K \u2014 \u0410\u0437\u043E\u0442 \u043A \u041A\u0430\u043B\u0438\u044E
\u0412\u0435\u0433\u0435\u0442\u0430\u0446\u0438\u044F: 1:1 - 1.5:1 (\u0431\u043E\u043B\u044C\u0448\u0435 \u0430\u0437\u043E\u0442\u0430)
\u0426\u0432\u0435\u0442\u0435\u043D\u0438\u0435/\u043F\u043B\u043E\u0434\u043E\u043D\u043E\u0448\u0435\u043D\u0438\u0435: 0.5:1 - 0.8:1 (\u0431\u043E\u043B\u044C\u0448\u0435 \u043A\u0430\u043B\u0438\u044F)
\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u043E: 1:1`,
        n_ca: `N:Ca \u2014 \u0410\u0437\u043E\u0442 \u043A \u041A\u0430\u043B\u044C\u0446\u0438\u044E
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 3:1 - 5:1
\u0411\u043E\u043B\u044C\u0448\u0435 \u043A\u0430\u043B\u044C\u0446\u0438\u044F \u043F\u0440\u0435\u0434\u043E\u0442\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0432\u0435\u0440\u0448\u0438\u043D\u043D\u0443\u044E \u0433\u043D\u0438\u043B\u044C
\u041C\u0435\u043D\u044C\u0448\u0435 \u043A\u0430\u043B\u044C\u0446\u0438\u044F \u0441\u0442\u0438\u043C\u0443\u043B\u0438\u0440\u0443\u0435\u0442 \u0440\u043E\u0441\u0442`,
        n_mg: `N:Mg \u2014 \u0410\u0437\u043E\u0442 \u043A \u041C\u0430\u0433\u043D\u0438\u044E
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 5:1 - 10:1
\u0414\u0435\u0444\u0438\u0446\u0438\u0442 Mg \u043F\u0440\u0438 \u0438\u0437\u0431\u044B\u0442\u043A\u0435 N: \u0445\u043B\u043E\u0440\u043E\u0437
\u0411\u0430\u043B\u0430\u043D\u0441 \u0432\u0430\u0436\u0435\u043D \u0434\u043B\u044F \u0444\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437\u0430`,
        n_s: `N:S \u2014 \u0410\u0437\u043E\u0442 \u043A \u0421\u0435\u0440\u0435
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 5:1 - 15:1
S \u0432\u0445\u043E\u0434\u0438\u0442 \u0432 \u0441\u043E\u0441\u0442\u0430\u0432 \u0431\u0435\u043B\u043A\u043E\u0432
\u0411\u0430\u043B\u0430\u043D\u0441 N:S \u0432\u0430\u0436\u0435\u043D \u0434\u043B\u044F \u0441\u0438\u043D\u0442\u0435\u0437\u0430 \u0430\u043C\u0438\u043D\u043E\u043A\u0438\u0441\u043B\u043E\u0442`,
        p_k: `P:K \u2014 \u0424\u043E\u0441\u0444\u043E\u0440 \u043A \u041A\u0430\u043B\u0438\u044E
\u0412\u0435\u0433\u0435\u0442\u0430\u0446\u0438\u044F: 1:3 - 1:5
\u0426\u0432\u0435\u0442\u0435\u043D\u0438\u0435: 1:2 - 1:3 (\u0431\u043E\u043B\u044C\u0448\u0435 \u0444\u043E\u0441\u0444\u043E\u0440\u0430)
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 1:3 - 1:4`,
        p_ca: `P:Ca \u2014 \u0424\u043E\u0441\u0444\u043E\u0440 \u043A \u041A\u0430\u043B\u044C\u0446\u0438\u044E
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 1:2 - 1:4
\u0418\u0437\u0431\u044B\u0442\u043E\u043A P \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 \u0443\u0441\u0432\u043E\u0435\u043D\u0438\u0435 Ca
\u0418\u0437\u0431\u044B\u0442\u043E\u043A Ca \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 \u0443\u0441\u0432\u043E\u0435\u043D\u0438\u0435 P`,
        p_mg: `P:Mg \u2014 \u0424\u043E\u0441\u0444\u043E\u0440 \u043A \u041C\u0430\u0433\u043D\u0438\u044E
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 1:1 - 1:2
\u0411\u0430\u043B\u0430\u043D\u0441 \u0432\u0430\u0436\u0435\u043D \u0434\u043B\u044F \u044D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043E\u0431\u043C\u0435\u043D\u0430`,
        p_s: `P:S \u2014 \u0424\u043E\u0441\u0444\u043E\u0440 \u043A \u0421\u0435\u0440\u0435
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 1:1 - 1:1.5
\u041E\u0431\u0430 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0432\u0430\u0436\u043D\u044B \u0434\u043B\u044F \u043C\u0435\u0442\u0430\u0431\u043E\u043B\u0438\u0437\u043C\u0430`,
        k_ca: `K:Ca \u2014 \u041A\u0430\u043B\u0438\u0439 \u043A \u041A\u0430\u043B\u044C\u0446\u0438\u044E
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 1:0.5 - 2:1
\u0418\u0437\u0431\u044B\u0442\u043E\u043A K \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 \u0443\u0441\u0432\u043E\u0435\u043D\u0438\u0435 Ca (\u0438 \u043D\u0430\u043E\u0431\u043E\u0440\u043E\u0442)
\u0412\u0430\u0436\u043D\u0435\u0439\u0448\u0435\u0435 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u043F\u0440\u043E\u0444\u0438\u043B\u0430\u043A\u0442\u0438\u043A\u0438 \u0431\u043E\u043B\u0435\u0437\u043D\u0435\u0439`,
        k_mg: `K:Mg \u2014 \u041A\u0430\u043B\u0438\u0439 \u043A \u041C\u0430\u0433\u043D\u0438\u044E
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 3:1 - 7:1
\u0418\u0437\u0431\u044B\u0442\u043E\u043A K \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 \u0443\u0441\u0432\u043E\u0435\u043D\u0438\u0435 Mg
\u0414\u0435\u0444\u0438\u0446\u0438\u0442 Mg \u043F\u0440\u0438 \u0438\u0437\u0431\u044B\u0442\u043A\u0435 K: \u0445\u043B\u043E\u0440\u043E\u0437`,
        k_s: `K:S \u2014 \u041A\u0430\u043B\u0438\u0439 \u043A \u0421\u0435\u0440\u0435
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 3:1 - 7:1
\u041E\u0431\u0430 \u0432\u0430\u0436\u043D\u044B \u0434\u043B\u044F \u0444\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437\u0430 \u0438 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 \u0432\u0435\u0449\u0435\u0441\u0442\u0432`,
        ca_mg: `Ca:Mg \u2014 \u041A\u0430\u043B\u044C\u0446\u0438\u0439 \u043A \u041C\u0430\u0433\u043D\u0438\u044E
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 2:1 - 4:1
\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435: 3:1
\u0411\u0430\u043B\u0430\u043D\u0441 \u0432\u0430\u0436\u0435\u043D \u0434\u043B\u044F \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u044B \u0438 \u0444\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437\u0430`,
        ca_s: `Ca:S \u2014 \u041A\u0430\u043B\u044C\u0446\u0438\u0439 \u043A \u0421\u0435\u0440\u0435
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 2:1 - 4:1
\u041E\u0431\u0430 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0438\u0437 \u0433\u0438\u043F\u0441\u0430 (CaSO\u2084)`,
        mg_s: `Mg:S \u2014 \u041C\u0430\u0433\u043D\u0438\u0439 \u043A \u0421\u0435\u0440\u0435
\u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E: 1:1 - 1:1.5
\u041E\u0431\u0430 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u0438\u0437 MgSO\u2084 (\u0441\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0430\u0433\u043D\u0438\u044F)
\u041E\u0431\u044B\u0447\u043D\u043E \u0432\u043D\u043E\u0441\u044F\u0442\u0441\u044F \u0432\u043C\u0435\u0441\u0442\u0435`
      },
      // ===============================
      // ТАБЛИЦЫ СОЛЕЙ
      // ===============================
      salts: {
        composition: `\u0421\u043E\u0441\u0442\u0430\u0432 \u0441\u043E\u043B\u0438 (%)
\u041F\u0440\u043E\u0446\u0435\u043D\u0442\u043D\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0432 \u0441\u043E\u043B\u0438
\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: Ca(NO\u2083)\u2082 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 19% Ca \u0438 14.4% N`,
        grams_dry: `\u0413\u0440\u0430\u043C\u043C\u044B \u0441\u0443\u0445\u043E\u0439 \u0441\u043E\u043B\u0438
\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0441\u0443\u0445\u043E\u0433\u043E \u0432\u0435\u0449\u0435\u0441\u0442\u0432\u0430 \u0434\u043B\u044F \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0435\u043D\u0438\u044F
\u041D\u0430 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0439 \u043E\u0431\u044A\u0435\u043C \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0430 (\u043B\u0438\u0442\u0440\u044B)`,
        grams_solution: `\u0413\u0440\u0430\u043C\u043C\u044B \u043D\u0430 \u0440\u0430\u0441\u0442\u0432\u043E\u0440 (\u0413\u0440)
\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0441\u043E\u043B\u0438 \u0434\u043B\u044F \u043F\u0440\u0438\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0447\u0435\u0433\u043E \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0430
\u0423\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442 \u043E\u0431\u044A\u0435\u043C \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0430`,
        ml_solution: `\u041C\u0438\u043B\u043B\u0438\u043B\u0438\u0442\u0440\u044B \u043D\u0430 \u0440\u0430\u0441\u0442\u0432\u043E\u0440 (\u041C\u043B)
\u041E\u0431\u044A\u0435\u043C \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u0430 \u0434\u043B\u044F \u0440\u0430\u0431\u043E\u0447\u0435\u0433\u043E \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0430
\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E \u0444\u043E\u0440\u043C\u0443\u043B\u0435: \u043C\u043B = \u0433 / (\u0433/\u043B) * \u0442\u0430\u0440\u0430`,
        concentration: `\u041A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0446\u0438\u044F (\u0413\u0440/\u043B)
\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0433\u0440\u0430\u043C\u043C\u043E\u0432 \u0441\u043E\u043B\u0438 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0435\u043D\u043E \u0432 1 \u043B\u0438\u0442\u0440\u0435 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u0430
\u041E\u0431\u044B\u0447\u043D\u043E: 50-150 \u0433/\u043B (5-15%)`,
        density: `\u041F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C (\u0433/\u043C\u043B)
\u041F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0430 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u0430
\u0417\u0430\u0432\u0438\u0441\u0438\u0442 \u043E\u0442 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0446\u0438\u0438 \u0438 \u0442\u0430\u0440\u044B
\u0427\u0435\u043C \u0432\u044B\u0448\u0435 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0446\u0438\u044F \u2192 \u0442\u0435\u043C \u0432\u044B\u0448\u0435 \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C`,
        tara: `\u0422\u0430\u0440\u0430 (\u043C\u043B)
\u041E\u0431\u044A\u0435\u043C \u0435\u043C\u043A\u043E\u0441\u0442\u0438 \u0434\u043B\u044F \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u0430
\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: 1000 \u043C\u043B (1 \u043B\u0438\u0442\u0440)

\u041C\u0435\u043D\u044C\u0448\u0435 \u0442\u0430\u0440\u0430 \u2192 \u0432\u044B\u0448\u0435 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0446\u0438\u044F \u2192 \u0432\u044B\u0448\u0435 \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C
\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: 500 \u043C\u043B \u0442\u0430\u0440\u0430 = \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0446\u0438\u044F \xD7 2`,
        price: `\u0426\u0435\u043D\u0430
\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0441\u043E\u043B\u0438 \u0434\u043B\u044F \u0434\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0430
\u0412 \u0440\u0443\u0431\u043B\u044F\u0445 \u0437\u0430 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u043C\u043C\u043E\u0432`
      }
    };
  }
});

// app/calc/static/calc/v2/js/model/SimpleCalculatorModelFactory.v2.js?v=1736521800
function createSimpleCalculatorModel(config = {}) {
  logger.info(LOG_CATEGORIES.INIT, "Factory: \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043C\u043E\u0434\u0435\u043B\u0438", config);
  const tempInstance = new SimpleCalculatorModel(config);
  tempInstance._calcTotals();
  logger.debug(LOG_CATEGORIES.INIT, "Initial _calcTotals() \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D", {
    sum_cations: tempInstance.sum_cations,
    sum_anions: tempInstance.sum_anions
  });
  const reactiveFields = [
    // Основные параметры
    "ec",
    "ppm",
    "litres",
    "micro_litres",
    // Макроэлементы (PPM)
    "n",
    "no3",
    "nh4",
    "nh4_nh3_ratio",
    "p",
    "k",
    "ca",
    "mg",
    "s",
    "cl",
    // Соотношения элементов (редактируемые)
    "ratio_k_n",
    "ratio_k_ca",
    "ratio_k_mg",
    "ratio_ca_mg",
    "ratio_no3_nh4",
    // Микроэлементы (PPM)
    "fe",
    "mn",
    "b",
    "zn",
    "cu",
    "mo",
    "co",
    "si",
    // Граммы солей
    "g_cano3",
    "g_kno3",
    "g_nh4no3",
    "g_mgso4",
    "g_kh2po4",
    "g_k2so4",
    "g_mgno3",
    "g_cacl2",
    // Граммы микроэлементов (правильные имена без подчеркивания)
    "gfe",
    "gfe_2",
    "gfe_3",
    "gmn",
    "gb",
    "gzn",
    "gcu",
    "gmo",
    "gco",
    "gsi",
    // Проценты в солях (макро)
    "cano3_ca",
    "cano3_no3",
    "cano3_nh4",
    "cano3_n",
    "kno3_k",
    "kno3_no3",
    "kno3_n",
    "nh4no3_nh4",
    "nh4no3_no3",
    "nh4no3_n",
    "mgso4_mg",
    "mgso4_s",
    "kh2po4_k",
    "kh2po4_p",
    "k2so4_k",
    "k2so4_s",
    "mgno3_mg",
    "mgno3_no3",
    "mgno3_n",
    "cacl2_ca",
    "cacl2_cl",
    // Проценты микроэлементов
    "dfe",
    "dfe_2",
    "dfe_3",
    "dmn",
    "db",
    "dzn",
    "dcu",
    "dmo",
    "dco",
    "dsi",
    // Проценты в комплексе
    "complex_fe",
    "complex_mn",
    "complex_b",
    "complex_zn",
    "complex_cu",
    "complex_mo",
    "complex_co",
    "complex_si",
    // Граммы комплекса
    "g_micro_complex",
    // Режимы
    "calc_mode",
    "micro_calc_mode",
    // Концентраты
    "mono_concentrate_v",
    "mono_concentrate_v_micro",
    // Объемы тары концентратов
    "taml",
    "tbml",
    "v3",
    // Целевые литры для концентратов (фикс режим)
    "conc_target_litres_a",
    "conc_target_litres_b",
    "conc_target_litres_micro",
    // Флаги фикс режима (для сохранения состояния галочек)
    "conc_fix_ab",
    "conc_fix_micro",
    // Масштабированные граммы для концентратов (для отображения)
    "conc_g_cano3",
    "conc_g_kno3",
    "conc_g_nh4no3",
    "conc_g_mgno3",
    "conc_g_mgso4",
    "conc_g_kh2po4",
    "conc_g_k2so4",
    "conc_g_cacl2",
    // Масштабированные объёмы моноконцентратов для А/Б батча (ml_* × scale)
    "conc_ml_cano3",
    "conc_ml_kno3",
    "conc_ml_nh4no3",
    "conc_ml_mgno3",
    "conc_ml_mgso4",
    "conc_ml_kh2po4",
    "conc_ml_k2so4",
    "conc_ml_cacl2",
    // Масштабированные граммы раствора (gg_* × scale, включает плотность)
    "conc_gg_cano3",
    "conc_gg_kno3",
    "conc_gg_nh4no3",
    "conc_gg_mgno3",
    "conc_gg_mgso4",
    "conc_gg_kh2po4",
    "conc_gg_k2so4",
    "conc_gg_cacl2",
    // Комплекс микро для бака Б (масштабировано под targetB / targetMicro)
    "conc_ml_micro_complex",
    "conc_gg_micro_complex",
    "conc_gfe",
    "conc_gfe_2",
    "conc_gfe_3",
    "conc_gmn",
    "conc_gb",
    "conc_gzn",
    "conc_gcu",
    "conc_gmo",
    "conc_gco",
    "conc_gsi",
    "conc_g_micro_complex",
    // Индивидуальные тары для моноконцентратов макросолей (мл)
    "tara_cano3",
    "tara_kno3",
    "tara_nh4no3",
    "tara_mgso4",
    "tara_kh2po4",
    "tara_k2so4",
    "tara_mgno3",
    "tara_cacl2",
    // Индивидуальные тары для моноконцентратов микросолей (мл)
    "tara_fe",
    "tara_fe_2",
    "tara_fe_3",
    "tara_mn",
    "tara_b",
    "tara_zn",
    "tara_cu",
    "tara_mo",
    "tara_co",
    "tara_si",
    "tara_cmplx",
    // Поля концентратов (из calc_hpg.js)
    // Объёмы концентратов (ml)
    "ml_cano3",
    "ml_kno3",
    "ml_nh4no3",
    "ml_mgno3",
    "ml_cacl2",
    "ml_mgso4",
    "ml_kh2po4",
    "ml_k2so4",
    "ml_fe",
    "ml_fe_2",
    "ml_fe_3",
    "ml_mn",
    "ml_b",
    "ml_zn",
    "ml_cu",
    "ml_mo",
    "ml_co",
    "ml_si",
    "ml_cmplx",
    // Граммы концентратов (gg)
    "gg_cano3",
    "gg_kno3",
    "gg_nh4no3",
    "gg_mgno3",
    "gg_cacl2",
    "gg_mgso4",
    "gg_kh2po4",
    "gg_k2so4",
    "gg_fe",
    "gg_fe_2",
    "gg_fe_3",
    "gg_mn",
    "gg_b",
    "gg_zn",
    "gg_cu",
    "gg_mo",
    "gg_co",
    "gg_si",
    "gg_cmplx",
    // Граммы на литр (gl)
    "gl_cano3",
    "gl_kno3",
    "gl_nh4no3",
    "gl_mgno3",
    "gl_cacl2",
    "gl_mgso4",
    "gl_kh2po4",
    "gl_k2so4",
    "gl_fe",
    "gl_fe_2",
    "gl_fe_3",
    "gl_mn",
    "gl_b",
    "gl_zn",
    "gl_cu",
    "gl_mo",
    "gl_co",
    "gl_si",
    "gl_cmplx",
    // Плотность растворов (gml)
    "gml_cano3",
    "gml_kno3",
    "gml_nh4no3",
    "gml_mgno3",
    "gml_cacl2",
    "gml_mgso4",
    "gml_kh2po4",
    "gml_k2so4",
    "gml_fe",
    "gml_fe_2",
    "gml_fe_3",
    "gml_mn",
    "gml_b",
    "gml_zn",
    "gml_cu",
    "gml_mo",
    "gml_co",
    "gml_si",
    "gml_cmplx",
    // Цены за кг солей (входные данные)
    "p_cano3",
    "p_kno3",
    "p_nh4no3",
    "p_mgno3",
    "p_cacl2",
    "p_mgso4",
    "p_kh2po4",
    "p_k2so4",
    "p_fe",
    "p_fe_2",
    "p_fe_3",
    "p_mn",
    "p_b",
    "p_zn",
    "p_cu",
    "p_mo",
    "p_co",
    "p_si",
    "p_cmplx",
    // Рассчитанные цены (calc_p)
    "calc_p_cano3",
    "calc_p_kno3",
    "calc_p_nh4no3",
    "calc_p_mgno3",
    "calc_p_cacl2",
    "calc_p_mgso4",
    "calc_p_kh2po4",
    "calc_p_k2so4",
    "calc_p_fe",
    "calc_p_mn",
    "calc_p_b",
    "calc_p_zn",
    "calc_p_cu",
    "calc_p_mo",
    "calc_p_co",
    "calc_p_si",
    "calc_p_cmplx",
    // Итоговые суммы
    "total_macro_price",
    "total_micro_price",
    "total_macro_grams",
    "total_micro_grams",
    "sum_cations",
    "sum_anions",
    // Сумма катионов и анионов (мэкв/л) - внутренние
    "cation_sum",
    "anion_sum",
    // Баланс ионов для DOM (data-field)
    // ========================================
    // ВОДА И КИСЛОТЫ
    // ========================================
    // Вода
    "water_ppm",
    "water_ca_percent",
    "water_cao_percent",
    "water_mg_percent",
    "water_mgo_percent",
    "water_s_percent",
    "water_so3_percent",
    "water_fe_percent",
    "water_fe2o3_percent",
    "water_k_percent",
    "water_k2o_percent",
    "water_p_percent",
    "water_p2o5_percent",
    // Вычисляемые PPM из воды
    "water_ca_ppm",
    "water_mg_ppm",
    "water_s_ppm",
    "water_fe_ppm",
    "water_k_ppm",
    "water_p_ppm",
    // Кислоты
    "hno3_concentration",
    "hno3_grams",
    "hno3_n_ppm",
    "hno3_no3_ppm",
    "h3po4_concentration",
    "h3po4_grams",
    "h3po4_p_ppm",
    "h2so4_concentration",
    "h2so4_grams",
    "h2so4_s_ppm",
    "h_from_acids_meq",
    // H+ от кислот для баланса мэкв/л
    // Базовые значения из солей (внутренние)
    "_base_no3_from_salts",
    "_base_nh4_from_salts",
    "_base_p_from_salts",
    "_base_s_from_salts",
    "_base_ca_from_salts",
    "_base_mg_from_salts",
    "_base_k_from_salts",
    "_base_fe_from_salts",
    "price_common",
    "macro_price_common",
    "micro_price_common",
    "gmsum",
    // Метаданные
    "pk",
    "profile_name",
    "system_type",
    "substrate",
    "notes",
    "timestamp",
    // Привязка концентрата
    "concentrate_id",
    "concentrate_name",
    // Миксер - маппинг помп на соли
    "mixer_id",
    "m_cano3",
    "m_kno3",
    "m_nh4no3",
    "m_mgno3",
    "m_mgso4",
    "m_k2so4",
    "m_kh2po4",
    "m_cacl2",
    "m_cmplx",
    // Расчётный EC (Дебай–Хюккель), pH, осмотическое давление, ионная активность
    "ec_ion",
    "ph_calc",
    "osmotic_pressure",
    "osmotic_key",
    "osmotic_label",
    "osmotic_color",
    "ca_gamma",
    "mg_gamma",
    "ca_active",
    "mg_active",
    // Event Emitter
    "_listeners",
    "_updateCounter",
    // ========================================
    // КОРРЕКТОР РАСТВОРА
    // ========================================
    // Исходный раствор (_0)
    "n_0",
    "no3_0",
    "nh4_0",
    "p_0",
    "k_0",
    "ca_0",
    "mg_0",
    "s_0",
    "cl_0",
    "ec_0",
    "v_0",
    // Текущий раствор (_1)
    "n_1",
    "no3_1",
    "nh4_1",
    "p_1",
    "k_1",
    "ca_1",
    "mg_1",
    "s_1",
    "cl_1",
    "ec_1",
    "v_1",
    // Целевой раствор (_2)
    "n_2",
    "no3_2",
    "nh4_2",
    "p_2",
    "k_2",
    "ca_2",
    "mg_2",
    "s_2",
    "cl_2",
    "ec_2",
    "v_2",
    // Корректирующий раствор (_k)
    "n_k",
    "no3_k",
    "nh4_k",
    "p_k",
    "k_k",
    "ca_k",
    "mg_k",
    "s_k",
    "cl_k",
    "ec_k",
    "v_k"
  ];
  const model = {};
  reactiveFields.forEach((field) => {
    model[field] = tempInstance[field];
  });
  if (tempInstance.micro_sources) {
    model.micro_sources = JSON.parse(JSON.stringify(tempInstance.micro_sources));
  }
  const proto = Object.getPrototypeOf(tempInstance);
  const methodNames = Object.getOwnPropertyNames(proto).filter((name) => name !== "constructor" && typeof tempInstance[name] === "function");
  methodNames.forEach((methodName) => {
    if (methodName === "recalc") {
      return;
    }
    const originalMethod = tempInstance[methodName].bind(tempInstance);
    model[methodName] = function(...args) {
      reactiveFields.forEach((field) => {
        tempInstance[field] = model[field];
      });
      if (model.micro_sources) {
        tempInstance.micro_sources = JSON.parse(JSON.stringify(model.micro_sources));
      }
      const result = originalMethod(...args);
      reactiveFields.forEach((field) => {
        model[field] = tempInstance[field];
      });
      if (tempInstance.micro_sources) {
        model.micro_sources = JSON.parse(JSON.stringify(tempInstance.micro_sources));
      }
      return result;
    };
  });
  model.recalc = function(field, value) {
    logger.debug(LOG_CATEGORIES.CALC, `recalc(${field}, ${value})`);
    const target = model._proxy || model;
    reactiveFields.forEach((f) => {
      tempInstance[f] = model[f];
    });
    tempInstance._preAcidSalts = model._preAcidSalts;
    if (model.micro_sources) {
      tempInstance.micro_sources = JSON.parse(JSON.stringify(model.micro_sources));
    }
    if (field && typeof value !== "undefined") {
      if (field === "s") {
        tempInstance._previousS = tempInstance.s;
      }
      tempInstance[field] = value;
      const valuesBefore = {};
      if (field.includes("cano3")) {
        valuesBefore.cano3_ca = tempInstance.cano3_ca;
        valuesBefore.cano3_no3 = tempInstance.cano3_no3;
        valuesBefore.cano3_nh4 = tempInstance.cano3_nh4;
      }
      const saltCompositionUpdated = tempInstance.updateSaltComposition(field);
      if (saltCompositionUpdated) {
        logger.info(LOG_CATEGORIES.CALC, `\u0421\u043E\u0441\u0442\u0430\u0432 \u0441\u043E\u043B\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D \u0434\u043B\u044F ${field}, \u043F\u0435\u0440\u0435\u0441\u0447\u0451\u0442 \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u043E\u0432 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D`);
      }
    }
    tempInstance.recalc(field, value);
    model._updateCounter = (model._updateCounter || 0) + 1;
    const updates = {};
    reactiveFields.forEach((f) => {
      if (tempInstance[f] !== target[f]) {
        updates[f] = tempInstance[f];
      }
    });
    Object.assign(target, updates);
    target._preAcidSalts = tempInstance._preAcidSalts;
    if (tempInstance.micro_sources) {
      target.micro_sources = JSON.parse(JSON.stringify(tempInstance.micro_sources));
    }
    model._updateDOM();
    if (model._listeners && model._listeners.length > 0) {
      model._listeners.forEach((callback) => {
        try {
          callback({ field, value, updateCounter: model._updateCounter });
        } catch (error) {
          logger.error(LOG_CATEGORIES.CALC, "\u041E\u0448\u0438\u0431\u043A\u0430 \u0432 onChange callback", error);
        }
      });
    }
    logger.debug(LOG_CATEGORIES.CALC, "recalc() \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D, \u043F\u043E\u043B\u044F \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0432 proxy");
  };
  model.onChange = function(callback) {
    if (!model._listeners) {
      model._listeners = [];
    }
    model._listeners.push(callback);
    return () => {
      const index = model._listeners.indexOf(callback);
      if (index > -1) {
        model._listeners.splice(index, 1);
      }
    };
  };
  model._setProxy = function(proxy, triggerCallback) {
    model._proxy = proxy;
    model._triggerCallback = triggerCallback;
  };
  model._updateDOM = function() {
    const target = model._proxy || model;
    document.querySelectorAll("input[data-field]").forEach((el) => {
      if (el.dataset.autoUnit === "grams") return;
      const field = el.dataset.field;
      if (target[field] !== void 0 && target[field] !== null) {
        const newValue = target[field];
        if (el.value != newValue) {
          el.value = newValue;
        }
      }
    });
    document.querySelectorAll("[data-field]:not(input)").forEach((el) => {
      const field = el.dataset.field;
      if (target[field] !== void 0 && target[field] !== null) {
        let newValue = target[field];
        const precision = el.dataset.precision;
        if (precision !== void 0 && typeof newValue === "number") {
          newValue = newValue.toFixed(parseInt(precision, 10));
        }
        if (el.textContent != newValue) {
          el.textContent = newValue;
        }
      }
    });
    window.dispatchEvent(new CustomEvent("hpg-updated", {
      detail: { updateCounter: model._updateCounter }
    }));
  };
  model._tempInstance = tempInstance;
  model.tooltips = TOOLTIPS;
  logger.info(LOG_CATEGORIES.INIT, "Factory: \u043C\u043E\u0434\u0435\u043B\u044C \u0441\u043E\u0437\u0434\u0430\u043D\u0430", {
    pk: model.pk,
    fieldsCount: reactiveFields.length,
    methodsCount: methodNames.length
  });
  return model;
}
var init_SimpleCalculatorModelFactory_v2 = __esm({
  "app/calc/static/calc/v2/js/model/SimpleCalculatorModelFactory.v2.js?v=1736521800"() {
    init_SimpleCalculatorModel();
    init_logger();
    init_tooltips();
  }
});

// app/calc/static/calc/v2/js/model/SimpleCalculatorFacade.js?v=1736521800
var SimpleCalculatorFacade_exports = {};
__export(SimpleCalculatorFacade_exports, {
  createSimpleCalculator: () => createSimpleCalculator,
  default: () => SimpleCalculatorFacade_default,
  initializeGlobalCalculator: () => initializeGlobalCalculator
});
function createSimpleCalculator(config = {}) {
  logger.info(LOG_CATEGORIES.INIT, "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 SimpleCalculator \u0447\u0435\u0440\u0435\u0437 \u0444\u0430\u0441\u0430\u0434", config);
  const model = createSimpleCalculatorModel(config);
  const calculator = model;
  const classInstance = calculator._tempInstance || calculator;
  Object.assign(calculator, {
    toSrJSON: () => {
      logger.debug(LOG_CATEGORIES.STORAGE, "toSrJSON \u0432\u044B\u0437\u0432\u0430\u043D");
      const data = classInstance.toJSON();
      for (const key in calculator) {
        if (data.hasOwnProperty(key) || key.startsWith("_") || typeof calculator[key] === "function" || typeof calculator[key] === "object") {
          continue;
        }
        if (typeof calculator[key] === "number" || typeof calculator[key] === "string") {
          data[key] = calculator[key];
        }
      }
      return data;
    },
    recalcConcentrates: () => {
      classInstance._recalcConcentrates();
    },
    loadFromHist: (data) => {
      logger.debug(LOG_CATEGORIES.STORAGE, "loadFromHist \u0432\u044B\u0437\u0432\u0430\u043D", data);
      if (!data || typeof data !== "object") {
        logger.warn(LOG_CATEGORIES.STORAGE, "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0434\u043B\u044F loadFromHist");
        return;
      }
      classInstance.fromJSON(data);
      for (const key in data) {
        if (!classInstance.hasOwnProperty(key) && !key.startsWith("_")) {
          if (typeof data[key] === "number" || typeof data[key] === "string") {
            calculator[key] = data[key];
          }
        }
      }
      logger.info(LOG_CATEGORIES.STORAGE, "\u0414\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B \u0438\u0437 \u0438\u0441\u0442\u043E\u0440\u0438\u0438");
    }
  });
  logger.info(LOG_CATEGORIES.INIT, "SimpleCalculator \u0444\u0430\u0441\u0430\u0434 \u0441\u043E\u0437\u0434\u0430\u043D", {
    pk: model.pk,
    fieldsCount: Object.keys(calculator).length,
    modelFieldsCount: Object.keys(model).length
  });
  return calculator;
}
function initializeGlobalCalculator(config = {}) {
  if (typeof window === "undefined") {
    logger.warn(LOG_CATEGORIES.INIT, "window \u043D\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D, \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E\u0439 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438");
    return null;
  }
  const calculator = createSimpleCalculator(config);
  window.calculator = calculator;
  window.calc = calculator;
  logger.info(LOG_CATEGORIES.INIT, "SimpleCalculator \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E", {
    pk: calculator.pk
  });
  return calculator;
}
var SimpleCalculatorFacade_default;
var init_SimpleCalculatorFacade = __esm({
  "app/calc/static/calc/v2/js/model/SimpleCalculatorFacade.js?v=1736521800"() {
    init_SimpleCalculatorModelFactory_v2();
    init_logger();
    SimpleCalculatorFacade_default = {
      createSimpleCalculator,
      initializeGlobalCalculator
    };
  }
});

// app/calc/static/calc/v2/js/i18n.js
var currentLocale = "ru";
var translations = {
  ru: {},
  en: {}
};
function setLocale(locale) {
  if (translations[locale]) {
    currentLocale = locale;
  } else {
    console.warn(`[i18n] Unknown locale: ${locale}, falling back to 'ru'`);
    currentLocale = "ru";
  }
}
function getLocale() {
  return currentLocale;
}
function t(key, params = {}) {
  const dict = translations[currentLocale] || translations.ru;
  let text = dict[key];
  if (text === void 0) {
    text = translations.ru[key];
  }
  if (text === void 0) {
    console.warn(`[i18n] Missing translation for key: ${key}`);
    return key;
  }
  if (params && typeof text === "string") {
    Object.keys(params).forEach((param) => {
      text = text.replace(new RegExp(`\\{${param}\\}`, "g"), params[param]);
    });
  }
  return text;
}
function initI18n(locale = "ru") {
  setLocale(locale);
  console.log(`[i18n] Initialized with locale: ${currentLocale}`);
}
function registerTranslations(locale, dict) {
  translations[locale] = { ...translations[locale], ...dict };
}
translations.ru = {
  // Common
  "loading": "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430...",
  "error": "\u041E\u0448\u0438\u0431\u043A\u0430",
  "error_loading": "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438",
  "error_network": "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0442\u0438",
  "error_saving": "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F",
  "error_deleting": "\u041E\u0448\u0438\u0431\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F",
  "save": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
  "cancel": "\u041E\u0442\u043C\u0435\u043D\u0430",
  "delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
  "edit": "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  "create": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C",
  "close": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
  "yes": "\u0414\u0430",
  "no": "\u041D\u0435\u0442",
  "or": "\u0438\u043B\u0438",
  "saving": "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435...",
  "saved": "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
  "copied": "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
  "confirm_delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C?",
  "no_data": "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445",
  "records": "\u0437\u0430\u043F\u0438\u0441\u0435\u0439",
  // Concentrates
  "concentrates_title": "\u041C\u043E\u0438 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u044B (\u0433/\u043B)",
  "concentrates_none": "\u041D\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u043E\u0432.",
  "concentrates_none_hint": '\u041D\u0430\u0436\u043C\u0438\u0442\u0435 "\u041D\u043E\u0432\u044B\u0439" \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0437\u0434\u0430\u0442\u044C.',
  "concentrates_new": "\u041D\u043E\u0432\u044B\u0439",
  "concentrates_apply": "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043A \u043F\u0440\u043E\u0444\u0438\u043B\u044E",
  "concentrates_applied": '\u041A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442 "{name}" \u043F\u0440\u0438\u043C\u0435\u043D\u0451\u043D',
  "concentrates_updated": "\u041A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D",
  "concentrates_created": "\u041A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442 \u0441\u043E\u0437\u0434\u0430\u043D",
  "concentrates_deleted": "\u041A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442 \u0443\u0434\u0430\u043B\u0451\u043D",
  "concentrates_confirm_delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442?",
  "concentrates_no_name": "\u0411\u0435\u0437 \u0438\u043C\u0435\u043D\u0438",
  "calculator_not_loaded": "\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D",
  "calculator_short": "\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440",
  // Publications
  "publications_none": "\u041D\u0435\u0442 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0439",
  "publications_confirm_delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u044E?",
  "publications_created": "\u041F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u044F \u0441\u043E\u0437\u0434\u0430\u043D\u0430!",
  "publications_error_create": "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438",
  "publications_status_approved": "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043E",
  "publications_status_rejected": "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E",
  "publications_status_pending": "\u041D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u0438",
  "publications_status_draft": "\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A",
  "photos_max": "\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 4 \u0444\u043E\u0442\u043E. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0443\u0434\u0443\u0442 \u043F\u0440\u043E\u0438\u0433\u043D\u043E\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u044B.",
  // Share / Links
  "share_my_links": "\u041C\u043E\u0438 \u0441\u0441\u044B\u043B\u043A\u0438",
  "share_create": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443",
  "share_temp": "\u0412\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430",
  "share_permanent": "\u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430",
  "share_will_save": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u0432\u0430\u0448\u0435\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u0435",
  "share_auth_required": "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F",
  "share_no_links": "\u0423 \u0432\u0430\u0441 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u0441\u0441\u044B\u043B\u043E\u043A",
  "share_link_copied": "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",
  "share_error_create": "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u0441\u0441\u044B\u043B\u043A\u0438",
  "share_lzstring_missing": "LZString \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D",
  "share_profile_title": "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043F\u0440\u043E\u0444\u0438\u043B\u0435\u043C",
  "share_link_title_label": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u0441\u044B\u043B\u043A\u0438 (\u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E):",
  "share_link_title_placeholder": "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u0422\u043E\u043C\u0430\u0442\u044B \u0432\u0435\u0433\u0430",
  "share_short": "\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430",
  "share_short_hint": "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 7 \u0434\u043D\u0435\u0439",
  "share_full_url": "\u041F\u043E\u043B\u043D\u044B\u0439 URL",
  "share_full_url_hint": "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430, \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440\u0430",
  "share_exchange_string": "\u0421\u0442\u0440\u043E\u043A\u0430 \u043E\u0431\u043C\u0435\u043D\u0430",
  "share_exchange_string_hint": "\u0422\u0435\u043A\u0441\u0442: N=150 P=30 K=210...",
  "share_exchange_copied": "\u0421\u0442\u0440\u043E\u043A\u0430 \u043E\u0431\u043C\u0435\u043D\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",
  "share_result_ready": "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442:",
  "share_created": "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0430",
  "share_link_prefix": "\u0421\u0441\u044B\u043B\u043A\u0430 ",
  "share_confirm_delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u0443 \u0441\u0441\u044B\u043B\u043A\u0443?",
  "share_deleted": "\u0421\u0441\u044B\u043B\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0430",
  // Journal
  "journal_entry": "\u0417\u0430\u043F\u0438\u0441\u044C \u0436\u0443\u0440\u043D\u0430\u043B\u0430",
  "journal_entries": "\u0437\u0430\u043F\u0438\u0441\u0435\u0439",
  "journal_no_snapshot": "\u043D\u0435\u0442 \u0441\u043D\u0438\u043C\u043A\u0430",
  "journal_has_snapshot": "\u0415\u0441\u0442\u044C \u0441\u043D\u0438\u043C\u043E\u043A \u043F\u0440\u043E\u0444\u0438\u043B\u044F",
  "journal_published": "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D",
  "journal_show_all": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u043B\u044F \u0432\u0441\u0435\u0445",
  "journal_hide": "\u0421\u043A\u0440\u044B\u0442\u044C",
  "journal_moderation_pending": "\u0416\u0443\u0440\u043D\u0430\u043B \u043D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u0438. \u041F\u043E\u0441\u043B\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u044F \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0431\u0443\u0434\u0435\u0442 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u043E!",
  "journal_moderated": "\u0416\u0443\u0440\u043D\u0430\u043B \u043F\u0440\u043E\u0448\u0451\u043B \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u044E. \u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u043E.",
  "journal_type_observation": "\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435",
  "journal_type_solution_change": "\u0417\u0430\u043C\u0435\u043D\u0430 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0430",
  "journal_type_watering": "\u041F\u043E\u043B\u0438\u0432",
  "journal_type_problem": "\u041F\u0440\u043E\u0431\u043B\u0435\u043C\u0430",
  "journal_type_harvest": "\u0423\u0440\u043E\u0436\u0430\u0439",
  "journal_type_other": "\u0414\u0440\u0443\u0433\u043E\u0435",
  "journal_enter_text": "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0437\u0430\u043F\u0438\u0441\u0438",
  "journal_cannot_delete_moderated": "\u041D\u0435\u043B\u044C\u0437\u044F \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C \u0438\u0437 \u043C\u043E\u0434\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0433\u043E \u0436\u0443\u0440\u043D\u0430\u043B\u0430",
  "journal_cannot_delete_public": "\u041D\u0435\u043B\u044C\u0437\u044F \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C \u0438\u0437 \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0436\u0443\u0440\u043D\u0430\u043B\u0430",
  "journal_confirm_delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?",
  "journal_snapshot_not_found": "\u0421\u043D\u0438\u043C\u043E\u043A \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D",
  "journal_confirm_load": "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u0438\u0437 \u044D\u0442\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438?",
  "journal_status_moderated": "\u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D (\u043C\u043E\u0434\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D)",
  "journal_status_pending": "\u043E\u0436\u0438\u0434\u0430\u0435\u0442 \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u0438",
  "journal_status_private": "\u043F\u0440\u0438\u0432\u0430\u0442\u043D\u044B\u0439",
  "journal_save_first": "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440",
  "journal_empty": "\u0416\u0443\u0440\u043D\u0430\u043B \u043F\u0443\u0441\u0442. \u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043F\u0435\u0440\u0432\u0443\u044E \u0437\u0430\u043F\u0438\u0441\u044C!",
  "journal_no_entries_filter": "\u041D\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043F\u043E \u0444\u0438\u043B\u044C\u0442\u0440\u0443",
  "journal_load_profile": "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C",
  // Presets
  "preset_boost_warning": "\u043C\u043E\u0434\u0438\u0444\u0438\u0446\u0438\u0440\u0443\u0435\u0442 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C, \u043D\u0435 \u0437\u0430\u043C\u0435\u043D\u044F\u044F \u0435\u0433\u043E \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E.",
  "preset_boost_mode": "\u0411\u0443\u0441\u0442-\u0440\u0435\u0436\u0438\u043C:",
  "preset_ca_boost": "Ca-\u0431\u0443\u0441\u0442 (BER)",
  "preset_ca_boost_desc": "Ca +20%, \u043F\u0440\u043E\u0444\u0438\u043B\u0430\u043A\u0442\u0438\u043A\u0430 \u0433\u043D\u0438\u043B\u0438",
  "preset_ca_boost_activated": "Ca-\u0431\u0443\u0441\u0442 (+20%) \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D. \u0421\u043B\u0435\u0434\u0438\u0442\u0435 \u0437\u0430 K:Ca \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435\u043C.",
  "preset_k_boost": "K-\u0431\u0443\u0441\u0442 (\u043D\u0430\u043B\u0438\u0432)",
  "preset_k_boost_desc": "K +20%, max 5-7 \u0434\u043D\u0435\u0439",
  "preset_k_boost_activated": "K-\u0431\u0443\u0441\u0442 (+20%) \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D. \u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 5-7 \u0434\u043D\u0435\u0439!",
  "preset_p_boost": "P-\u0431\u0443\u0441\u0442 (\u0437\u0430\u0432\u044F\u0437\u044C)",
  "preset_p_boost_desc": "P=40, max 3-5 \u0434\u043D\u0435\u0439!",
  "preset_p_boost_activated": "P-\u0431\u0443\u0441\u0442 \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D. \u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 3-5 \u0434\u043D\u0435\u0439! \u041F\u043E\u0441\u043B\u0435 \u0432\u0435\u0440\u043D\u0438\u0442\u0435\u0441\u044C \u043A \u0431\u0430\u0437\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0444\u0438\u043B\u044E.",
  "preset_b_boost_activated": "B-\u0431\u0443\u0441\u0442 (\u0417\u0430\u0432\u044F\u0437\u044C) \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D. \u0411\u043E\u0440 1.0 ppm (\u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442 0.3\u20130.5). \u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 3-5 \u0434\u043D\u0435\u0439! \u041F\u043E\u0441\u043B\u0435 \u0432\u0435\u0440\u043D\u0438\u0442\u0435\u0441\u044C \u043A \u0431\u0430\u0437\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0444\u0438\u043B\u044E.",
  "preset_mg_boost_activated": "Mg-\u0431\u0443\u0441\u0442 (+25%) \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D. \u0421\u043B\u0435\u0434\u0438\u0442\u0435 \u0437\u0430 Ca:Mg \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435\u043C.",
  "preset_fe_boost_activated": "Fe-\u0431\u0443\u0441\u0442 (+50%) \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D. \u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 7 \u0434\u043D\u0435\u0439! \u041A\u043E\u043D\u0442\u0440\u043E\u043B\u0438\u0440\u0443\u0439\u0442\u0435 pH (6.0\u20136.5).",
  "preset_btn_boost": "\u0411\u0443\u0441\u0442",
  "preset_btn_select": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C",
  "preset_boost_activated": "\u0411\u0443\u0441\u0442-\u0440\u0435\u0436\u0438\u043C \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D",
  "preset_hydro_name": "\u0413\u0438\u0434\u0440\u043E\u043F\u043E\u043D\u0438\u043A\u0430",
  "preset_hydro_desc": "DWC, NFT, \u0430\u044D\u0440\u043E\u043F\u043E\u043D\u0438\u043A\u0430. \u041A\u043E\u0440\u043D\u0438 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u0432 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0435 - \u0432\u044B\u0441\u043E\u043A\u0430\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432.",
  "preset_coco_name": "\u041A\u043E\u043A\u043E\u0441",
  "preset_coco_desc": "\u041A\u043E\u043A\u043E\u0441\u043E\u0432\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442 \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 Ca, Mg, K. \u0422\u0440\u0435\u0431\u0443\u0435\u0442 +20-30% Ca/Mg.",
  "preset_rockwool_name": "\u041C\u0438\u043D\u0432\u0430\u0442\u0430",
  "preset_rockwool_desc": "\u0418\u043D\u0435\u0440\u0442\u043D\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442 \u0441 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0431\u0443\u0444\u0435\u0440\u043D\u043E\u0441\u0442\u044C\u044E. \u041F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F.",
  "preset_boost_name": "\u0411\u0443\u0441\u0442-\u0440\u0435\u0436\u0438\u043C\u044B",
  "preset_boost_desc": "\u041A\u0440\u0430\u0442\u043A\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043C\u043E\u0434\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438 \u0442\u0435\u043A\u0443\u0449\u0435\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F. \u041D\u0415 \u0437\u0430\u043C\u0435\u043D\u044F\u044E\u0442 \u0431\u0430\u0437\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C!",
  "preset_phase_start": "\u0421\u0442\u0430\u0440\u0442 / \u0440\u0430\u0441\u0441\u0430\u0434\u0430",
  "preset_phase_veg": "\u0412\u0435\u0433\u0435\u0442\u0430\u0446\u0438\u044F",
  "preset_phase_bloom": "\u0426\u0432\u0435\u0442\u0435\u043D\u0438\u0435 / \u043F\u043B\u043E\u0434",
  "preset_phase_start_hydro_desc": "\u041D\u0438\u0437\u043A\u0438\u0439 EC \u0434\u043B\u044F \u043C\u043E\u043B\u043E\u0434\u044B\u0445 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u0439",
  "preset_phase_veg_hydro_desc": "\u041F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u044B\u0439 N \u0434\u043B\u044F \u0437\u0435\u043B\u0451\u043D\u043E\u0439 \u043C\u0430\u0441\u0441\u044B",
  "preset_phase_bloom_hydro_desc": "\u0412\u044B\u0441\u043E\u043A\u0438\u0439 K \u0434\u043B\u044F \u043F\u043B\u043E\u0434\u043E\u043D\u043E\u0448\u0435\u043D\u0438\u044F",
  "preset_phase_start_coco_desc": "\u041F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u044B\u0439 Ca \u0434\u043B\u044F \u0431\u0443\u0444\u0435\u0440\u0438\u0437\u0430\u0446\u0438\u0438",
  "preset_phase_veg_coco_desc": "+Ca/Mg \u0434\u043B\u044F \u043A\u043E\u043C\u043F\u0435\u043D\u0441\u0430\u0446\u0438\u0438 \u041A\u041A\u041E",
  "preset_phase_bloom_coco_desc": "\u0423\u0441\u0438\u043B\u0435\u043D\u043D\u044B\u0439 Ca \u043F\u0440\u0438 \u0432\u044B\u0441\u043E\u043A\u043E\u043C K",
  "preset_phase_start_rockwool_desc": "\u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0441\u0442\u0430\u0440\u0442",
  "preset_phase_veg_rockwool_desc": "\u0421\u0431\u0430\u043B\u0430\u043D\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0440\u043E\u0441\u0442",
  "preset_phase_bloom_rockwool_desc": "\u041E\u043F\u0442\u0438\u043C\u0443\u043C \u0434\u043B\u044F \u043F\u043B\u043E\u0434\u043E\u043D\u043E\u0448\u0435\u043D\u0438\u044F",
  // Crop profiles (Nouryon/SQM/YARA 2020)
  "preset_crops_header": "\u2500\u2500 \u041A\u0443\u043B\u044C\u0442\u0443\u0440\u044B (Nouryon/SQM/YARA 2020) \u2500\u2500",
  "preset_crop_tomato": "\u0422\u043E\u043C\u0430\u0442",
  "preset_crop_tomato_desc": "EC 4.0 \xB7 \u0438\u043D\u0435\u0440\u0442\u043D\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442",
  "preset_crop_cucumber": "\u041E\u0433\u0443\u0440\u0435\u0446",
  "preset_crop_cucumber_desc": "EC 3.0 \xB7 \u0438\u043D\u0435\u0440\u0442\u043D\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442",
  "preset_crop_pepper": "\u041F\u0435\u0440\u0435\u0446",
  "preset_crop_pepper_desc": "EC 2.2 \xB7 \u0438\u043D\u0435\u0440\u0442\u043D\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442",
  "preset_crop_melon": "\u0414\u044B\u043D\u044F",
  "preset_crop_melon_desc": "EC 3.0 \xB7 \u0438\u043D\u0435\u0440\u0442\u043D\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442",
  "preset_crop_eggplant": "\u0411\u0430\u043A\u043B\u0430\u0436\u0430\u043D",
  "preset_crop_eggplant_desc": "EC 3.0 \xB7 \u0438\u043D\u0435\u0440\u0442\u043D\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442",
  "preset_crop_strawberry": "\u041A\u043B\u0443\u0431\u043D\u0438\u043A\u0430",
  "preset_crop_strawberry_desc": "EC 2.0 \xB7 \u0438\u043D\u0435\u0440\u0442\u043D\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442",
  "preset_crop_lettuce": "\u0421\u0430\u043B\u0430\u0442",
  "preset_crop_lettuce_desc": "EC 2.5 \xB7 \u0432\u043E\u0434\u043D\u0430\u044F \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u0430",
  "preset_crop_herbs": "\u0417\u0435\u043B\u0435\u043D\u044C",
  "preset_crop_herbs_desc": "EC 3.0 \xB7 \u0432\u043E\u0434\u043D\u0430\u044F \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u0430",
  // Classic recipes
  // Источник: DOI 10.5772/intechopen.101604
  "preset_classic_name": "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0435",
  "preset_classic_desc": "12 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0445 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u043E\u0432 \u0438\u0437 \u043D\u0430\u0443\u0447\u043D\u043E\u0439 \u043B\u0438\u0442\u0435\u0440\u0430\u0442\u0443\u0440\u044B (1860-1979). \u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u044B \u0431\u043E\u0442\u0430\u043D\u0438\u043A\u0430\u043C\u0438 \u0434\u043B\u044F \u0438\u0437\u0443\u0447\u0435\u043D\u0438\u044F \u0444\u0438\u0437\u0438\u043E\u043B\u043E\u0433\u0438\u0438 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u0439. \u0421\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F K/Mg/Ca \u0438 N/S/P \u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0432\u043E \u0432\u0441\u0435\u0445 \u0444\u043E\u0440\u043C\u0443\u043B\u0430\u0445 \u0437\u0430 100+ \u043B\u0435\u0442 \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0439. \u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 (\u043F\u043E\u0441\u043B\u0435 1940) \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 \u0445\u0435\u043B\u0430\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043C\u0438\u043A\u0440\u043E. Hoagland, Steiner, Cooper \u2014 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u044E\u0442\u0441\u044F \u043A\u0430\u043A \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0435 \u0442\u043E\u0447\u043A\u0438.",
  "preset_knop": "Knop",
  "preset_knop_desc": "\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0446\u0435\u043F\u0442 \u0433\u0438\u0434\u0440\u043E\u043F\u043E\u043D\u0438\u043A\u0438. \u041E\u0447\u0435\u043D\u044C \u0432\u044B\u0441\u043E\u043A\u0438\u0439 Fe (37 ppm)!",
  "preset_penningsfeld_na": "Penningsfeld N.Africa",
  "preset_penningsfeld_na_desc": "\u0414\u043B\u044F \u0421\u0435\u0432\u0435\u0440\u043D\u043E\u0439 \u0410\u0444\u0440\u0438\u043A\u0438. \u041D\u0438\u0437\u043A\u0438\u0439 N (82 ppm).",
  "preset_penningsfeld_carnations": "Penningsfeld Carnations",
  "preset_penningsfeld_carnations_desc": "\u0414\u043B\u044F \u0433\u0432\u043E\u0437\u0434\u0438\u043A. \u0412\u044B\u0441\u043E\u043A\u0438\u0439 B (1.19 ppm).",
  "preset_gravel_japan": "Gravel Culture Japan",
  "preset_gravel_japan_desc": "\u042F\u043F\u043E\u043D\u0438\u044F. \u0412\u044B\u0441\u043E\u043A\u0438\u0439 N (246 ppm), \u0431\u0435\u0437 \u043C\u0438\u043A\u0440\u043E!",
  "preset_hoagland": "Arnon & Hoagland",
  "preset_hoagland_desc": "1940 \u0433. \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 \u0433\u0438\u0434\u0440\u043E\u043F\u043E\u043D\u0438\u043A\u0438. N=210, Ca=200 ppm.",
  "preset_hoagland_usa": "Hoagland USA",
  "preset_hoagland_usa_desc": "Dennis R. Hoagland. \u0412\u044B\u0441\u043E\u043A\u0438\u0439 NH4 (28 ppm).",
  "preset_shive_robbins": "Shive & Robbins",
  "preset_shive_robbins_desc": "1942 \u0433. \u041D\u0438\u0437\u043A\u0438\u0439 K (90 ppm), \u0432\u044B\u0441\u043E\u043A\u0438\u0439 S (97 ppm).",
  "preset_hacskalyo": "Hacskalyo",
  "preset_hacskalyo_desc": "1961 \u0433. \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 N (112 ppm), Fe=5 ppm.",
  "preset_steiner": "Steiner",
  "preset_steiner_desc": "1961 \u0433. \u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B\u0439. S=112 ppm.",
  "preset_cooper": "Cooper",
  "preset_cooper_desc": "1979 \u0433. \u0414\u043B\u044F NFT. K=302, Mn=2 ppm.",
  "preset_research_centre": "Research Centre",
  "preset_research_centre_desc": "Soil-less culture. \u041E\u0447\u0435\u043D\u044C \u0432\u044B\u0441\u043E\u043A\u0438\u0439 K (430 ppm)!",
  "preset_naaldwijk": "Naaldwijk Cucumber",
  "preset_naaldwijk_desc": "\u0414\u043B\u044F \u043E\u0433\u0443\u0440\u0446\u043E\u0432. N=242, K=313 ppm.",
  "preset_hewitt": "Hewitt",
  "preset_hewitt_desc": "1966 \u0433. \u0421\u0431\u0430\u043B\u0430\u043D\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439. \u0423\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F.",
  // Profile
  "profile_saved": "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D",
  "profile_save_error": "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0444\u0438\u043B\u044F",
  "profile_reset": "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C",
  "profile_reset_confirm": "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u043D\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438?",
  "profile_reset_all_confirm": "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0441\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043A \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u043C\u0443 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u043C\u0443 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044E?",
  "profile_restored": "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D",
  "profile_restore_failed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C",
  "profile_load_from_journal": "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u0438\u0437 \u044D\u0442\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438 \u0436\u0443\u0440\u043D\u0430\u043B\u0430?",
  "profile_entry_not_found": "\u0417\u0430\u043F\u0438\u0441\u044C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430",
  "profile_no_snapshot": "\u042D\u0442\u0430 \u0437\u0430\u043F\u0438\u0441\u044C \u043D\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0441\u043D\u0438\u043C\u043E\u043A \u043F\u0440\u043E\u0444\u0438\u043B\u044F",
  "profile_restored_from_journal": "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0438\u0437 \u0437\u0430\u043F\u0438\u0441\u0438 \u0436\u0443\u0440\u043D\u0430\u043B\u0430",
  "profile_save_title": "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C",
  "profile_fill_settings": "\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044F",
  "profile_fill_settings_short": "\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u0440\u043E\u0444\u0438\u043B\u044F",
  "profile_enter_name": "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044F",
  "profile_enter_notes": "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044F",
  "profile_notes_min": "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 (\u043C\u0438\u043D\u0438\u043C\u0443\u043C 10 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)",
  "profile_nothing_found": "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",
  "profile_no_journal_entries": "\u041D\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0432 \u0436\u0443\u0440\u043D\u0430\u043B\u0435",
  "profile_entries_moderation": "{count} \u0437\u0430\u043F\u0438\u0441\u0435\u0439 (\u043D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u0438)",
  // Templates
  "template_saved": "\u0428\u0430\u0431\u043B\u043E\u043D \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D",
  "template_deleted": "\u0428\u0430\u0431\u043B\u043E\u043D \u0443\u0434\u0430\u043B\u0451\u043D",
  "template_loaded": "\u0428\u0430\u0431\u043B\u043E\u043D \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D",
  "template_no_name": "\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F",
  "template_confirm_delete": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D?",
  "template_enter_name": "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0448\u0430\u0431\u043B\u043E\u043D\u0430",
  "template_model_not_found": "\u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430",
  "template_not_found": "\u0428\u0430\u0431\u043B\u043E\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D",
  "template_select_fields": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0433\u0440\u0443\u043F\u043F\u0443 \u043F\u043E\u043B\u0435\u0439",
  "template_not_found_empty": "\u0428\u0430\u0431\u043B\u043E\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0438\u043B\u0438 \u043F\u0443\u0441\u0442",
  "template_profile_created": "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0441\u043E\u0437\u0434\u0430\u043D! ID: {id}",
  "template_new_profile_name": "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043D\u043E\u0432\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u043D\u0430 ponics:",
  // UI
  "ui_water": "\u0412\u043E\u0434\u0430",
  "ui_acids": "\u041A\u0438\u0441\u043B\u043E\u0442\u044B",
  "ui_no_salts": "\u041D\u0435\u0442 \u0441\u043E\u043B\u0435\u0439",
  "ui_salts_mode": "\u0441\u043E\u043B\u0438",
  "ui_complex_mode": "\u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0441",
  "ui_tank_a": "\u0411\u0430\u043A \u0410",
  "ui_tank_b": "\u0411\u0430\u043A \u0411",
  "ui_tank_v": "\u0411\u0430\u043A \u0412",
  "ui_tanks_hint": "\u0410/\u0411 \u043D\u0430 100\u043B, \u0412 \u043D\u0430 1000\u043B",
  "ui_history_cleared": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u0447\u0438\u0449\u0435\u043D\u0430",
  "ui_copy_history": "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E",
  "ui_history_copied": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",
  "ui_check_ratios": "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F",
  "ui_hide": "\u0421\u043A\u0440\u044B\u0442\u044C \u25B2",
  "ui_details": "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u25BC",
  "ui_matrix_hide": "\u041C\u0430\u0442\u0440\u0438\u0446\u0430 \u25B2",
  "ui_matrix_show": "\u041C\u0430\u0442\u0440\u0438\u0446\u0430 \u25BC",
  "ui_sum": "\u0421\u0443\u043C\u043C\u0430",
  "ui_balance": "\u0411\u0430\u043B\u0430\u043D\u0441",
  // Units
  "unit_ppm": "PPM",
  "unit_mmol": "\u043C\u043C\u043E\u043B\u044C",
  "unit_meq": "\u043C\u044D\u043A\u0432",
  "unit_ppb": "ppb",
  "unit_umol": "\xB5\u043C\u043E\u043B\u044C",
  // Antagonisms
  "antagonism_low_norm": "{ratio} = {value} (\u043D\u0438\u0437\u043A\u043E\u0435, \u043D\u043E\u0440\u043C\u0430 {min}-{max})",
  "antagonism_high_norm": "{ratio} = {value} (\u0432\u044B\u0441\u043E\u043A\u043E\u0435, \u043D\u043E\u0440\u043C\u0430 {min}-{max})",
  "antagonism_low_min": "{ratio} = {value} (\u043D\u0438\u0437\u043A\u043E\u0435, \u043C\u0438\u043D\u0438\u043C\u0443\u043C {min})",
  "antagonism_high_max": "{ratio} = {value} (\u0432\u044B\u0441\u043E\u043A\u043E\u0435, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C {max})",
  "antagonism_p_critical": "P = {value} ppm - \u043A\u0440\u0438\u0442\u0438\u0447\u043D\u043E! \u0411\u043B\u043E\u043A Ca/Mg/Fe",
  "antagonism_p_high": "P = {value} ppm - \u0432\u044B\u0441\u043E\u043A\u0438\u0439, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 3-5 \u0434\u043D\u0435\u0439",
  "antagonism_p_elevated": "P = {value} ppm - \u043F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u044B\u0439, \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C 7-10 \u0434\u043D\u0435\u0439",
  // Calculator
  "calc_using_corrected_ppm": "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u043C \u0441\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 PPM (\u0437\u0430 \u0432\u044B\u0447\u0435\u0442\u043E\u043C \u043A\u0438\u0441\u043B\u043E\u0442)",
  "calc_ca_mg_compensation": "+Ca/Mg \u0434\u043B\u044F \u043A\u043E\u043C\u043F\u0435\u043D\u0441\u0430\u0446\u0438\u0438 \u041A\u041A\u041E",
  "calc_finished": "\u0417\u0410\u0412\u0415\u0420\u0428\u0415\u041D, \u0444\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F:",
  "calc_ppm_from_micro": "PPM \u0438\u0437 micro_sources:",
  // Substrates
  "substrate_hydro": "\u0413\u0438\u0434\u0440\u043E",
  "substrate_dwc": "DWC, NFT, \u0430\u044D\u0440\u043E\u043F\u043E\u043D\u0438\u043A\u0430. \u041A\u043E\u0440\u043D\u0438 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u0432 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0435 - \u0432\u044B\u0441\u043E\u043A\u0430\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432.",
  "substrate_coco": "\u041A\u043E\u043A\u043E\u0441\u043E\u0432\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442. \u0411\u0443\u0444\u0435\u0440\u0438\u0437\u0430\u0446\u0438\u044F Ca/Mg, \u0447\u0430\u0441\u0442\u044B\u0439 \u043F\u043E\u043B\u0438\u0432.",
  "substrate_rockwool": "\u041C\u0438\u043D\u0432\u0430\u0442\u0430. \u0418\u043D\u0435\u0440\u0442\u043D\u044B\u0439 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442 \u0441 \u043C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0439 \u0431\u0443\u0444\u0435\u0440\u0438\u0437\u0430\u0446\u0438\u0435\u0439.",
  "substrate_soil": "\u041F\u043E\u0447\u0432\u0430/\u0442\u043E\u0440\u0444. \u041D\u0438\u0437\u043A\u0430\u044F \u0447\u0430\u0441\u0442\u043E\u0442\u0430 \u043F\u043E\u043B\u0438\u0432\u0430, \u043E\u0440\u0433\u0430\u043D\u0438\u043A\u0430.",
  // Micro sources
  "micro_fe_gluconate": "Fe-\u0433\u043B\u044E\u043A\u043E\u043D\u0430\u0442",
  "micro_fe_edta": "Fe-\u042D\u0414\u0422\u0410",
  "micro_fe_dtpa": "Fe-\u0414\u0422\u041F\u0410",
  "micro_complex": "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u043C\u0438\u043A\u0440\u043E",
  // Errors and warnings
  "warning_ratio_exceeded": "\u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u043E \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435",
  "warning_ec_high": "\u0412\u044B\u0441\u043E\u043A\u0430\u044F EC",
  "warning_antagonism": "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u044B\u0439 \u0430\u043D\u0442\u0430\u0433\u043E\u043D\u0438\u0437\u043C",
  // Mixer
  "mixer_make": "\u041F\u0440\u0438\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C",
  "mixer_test": "\u0422\u0435\u0441\u0442",
  "mixer_pumps": "\u041D\u0430\u0441\u043E\u0441\u044B",
  "mixer_pump_mapping": "\u041F\u0440\u0438\u0432\u044F\u0437\u043A\u0430 \u043D\u0430\u0441\u043E\u0441\u043E\u0432",
  // Fertilizer calculator
  "fert_mode_table": "\u0422\u0430\u0431\u043B\u0438\u0446\u0430",
  "fert_mode_vertical": "\u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E",
  "fert_mode_cards": "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
  "fert_no_fertilizers": "\u041D\u0435\u0442 \u0443\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0439 \u0432 \u0440\u0435\u0446\u0435\u043F\u0442\u0435",
  "fert_select_fertilizer": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0443\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 \u0432\u044B\u0448\u0435",
  "fert_fertilizer": "\u0423\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435",
  "fert_grams": "\u0413\u0440\u0430\u043C\u043C\u044B:",
  "fert_profile_balance": "\u0411\u0430\u043B\u0430\u043D\u0441 \u043F\u0440\u043E\u0444\u0438\u043B\u044F:",
  "fert_macro": "\u041C\u0430\u043A\u0440\u043E:",
  "fert_micro": "\u041C\u0438\u043A\u0440\u043E:",
  "fert_microelements": "\u041C\u0438\u043A\u0440\u043E\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B",
  "fert_switch_ppm": "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043D\u0430 ppm",
  "fert_switch_mmol": "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043D\u0430 \u043C\u043C\u043E\u043B\u044C",
  "fert_hide_matrix": "\u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0442\u0440\u0438\u0446\u0443",
  "fert_show_matrix": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u0430\u0442\u0440\u0438\u0446\u0443",
  "fert_shown": "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E:",
  "fert_selected": "\u0412\u044B\u0431\u0440\u0430\u043D\u043E:",
  "fert_select_at_least_one": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u0443\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435",
  "fert_already_added": "\u0423\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435 \u0443\u0436\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E",
  "fert_favorites": "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u044B\u0435",
  "fert_my": "\u041C\u043E\u0438",
  "fert_add_to_favorites": "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
  "fert_remove_from_favorites": "\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E",
  "fert_calculator": "\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440",
  "fert_items": "\u0443\u0434\u043E\u0431\u0440.",
  "fert_not_found": "\u0423\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0438\u043B\u0438 \u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u043E\u0448\u043B\u043E \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u044E",
  // Debug/Dev
  "debug_model_created": "\u043C\u043E\u0434\u0435\u043B\u044C \u0441\u043E\u0437\u0434\u0430\u043D\u0430",
  "debug_creating_model": "\u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043C\u043E\u0434\u0435\u043B\u0438",
  "debug_initial_calc": "Initial _calcTotals() \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D",
  "debug_set_global": "SimpleCalculator \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E",
  // Diagnostics - Groups
  "diag_group_cations": "\u041A\u0430\u0442\u0438\u043E\u043D\u044B",
  "diag_group_nitrogen": "\u0410\u0437\u043E\u0442",
  "diag_group_phosphorus": "P / S",
  "diag_group_micro": "\u041C\u0438\u043A\u0440\u043E",
  // Diagnostics - Ratio Labels
  "diag_ratio_k_n": "\u041A\u0430\u043B\u0438\u0439 : \u0410\u0437\u043E\u0442",
  "diag_ratio_k_ca": "\u041A\u0430\u043B\u0438\u0439 : \u041A\u0430\u043B\u044C\u0446\u0438\u0439",
  "diag_ratio_ca_mg": "\u041A\u0430\u043B\u044C\u0446\u0438\u0439 : \u041C\u0430\u0433\u043D\u0438\u0439",
  "diag_ratio_k_mg": "\u041A\u0430\u043B\u0438\u0439 : \u041C\u0430\u0433\u043D\u0438\u0439",
  "diag_ratio_no3_nh4": "\u041D\u0438\u0442\u0440\u0430\u0442 : \u0410\u043C\u043C\u043E\u043D\u0438\u0439",
  "diag_ratio_n_k": "\u0410\u0437\u043E\u0442 : \u041A\u0430\u043B\u0438\u0439",
  "diag_ratio_n_ca": "\u0410\u0437\u043E\u0442 : \u041A\u0430\u043B\u044C\u0446\u0438\u0439",
  "diag_ratio_n_p": "\u0410\u0437\u043E\u0442 : \u0424\u043E\u0441\u0444\u043E\u0440",
  "diag_ratio_ca_p": "\u041A\u0430\u043B\u044C\u0446\u0438\u0439 : \u0424\u043E\u0441\u0444\u043E\u0440",
  "diag_ratio_n_s": "\u0410\u0437\u043E\u0442 : \u0421\u0435\u0440\u0430",
  "diag_ratio_fe_mn": "\u0416\u0435\u043B\u0435\u0437\u043E : \u041C\u0430\u0440\u0433\u0430\u043D\u0435\u0446",
  "diag_ratio_fe_zn": "\u0416\u0435\u043B\u0435\u0437\u043E : \u0426\u0438\u043D\u043A",
  "diag_ratio_mn_zn": "\u041C\u0430\u0440\u0433\u0430\u043D\u0435\u0446 : \u0426\u0438\u043D\u043A",
  "diag_ratio_zn_cu": "\u0426\u0438\u043D\u043A : \u041C\u0435\u0434\u044C",
  // Diagnostics - Warnings (cations)
  "diag_warn_k_n_low": "\u2193K \u2014 \u043C\u043D\u043E\u0433\u043E \u0430\u0437\u043E\u0442\u0430, \u0432\u0435\u0433\u0435\u0442\u0430\u0446\u0438\u044F \u0437\u0430\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442\u0441\u044F",
  "diag_warn_k_n_high": "\u2191K \u2014 \u0443\u0441\u043A\u043E\u0440\u0438\u0442 \u043F\u043B\u043E\u0434\u043E\u043D\u043E\u0448\u0435\u043D\u0438\u0435",
  "diag_warn_k_ca_low": "\u2191K \u0438\u043B\u0438 \u2193Ca \u2014 \u0441\u043B\u0430\u0431\u044B\u0439 \u043E\u0441\u043C\u043E\u0441, \u0432\u044F\u043B\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F",
  "diag_warn_k_ca_high": "\u2193K \u0438\u043B\u0438 \u2191Ca \u2014 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 Ca \u0438 Mg",
  "diag_warn_ca_mg_low": "\u2191Ca \u0438\u043B\u0438 \u2193Mg \u2014 \u0441\u043B\u0430\u0431\u044B\u0435 \u0441\u0442\u0435\u043D\u043A\u0438 \u043A\u043B\u0435\u0442\u043E\u043A",
  "diag_warn_ca_mg_high": "\u2191Mg \u0438\u043B\u0438 \u2193Ca \u2014 Mg-\u0445\u043B\u043E\u0440\u043E\u0437 \u043C\u0435\u0436\u0434\u0443 \u0436\u0438\u043B\u043A\u0430\u043C\u0438",
  "diag_warn_k_mg_low": "\u2191K \u0438\u043B\u0438 \u2193Mg \u2014 \u0441\u043B\u0430\u0431\u044B\u0439 \u0442\u0443\u0440\u0433\u043E\u0440",
  "diag_warn_k_mg_high": "\u2191Mg \u0438\u043B\u0438 \u2193K \u2014 Mg-\u0445\u043B\u043E\u0440\u043E\u0437 \u043C\u0435\u0436\u0434\u0443 \u0436\u0438\u043B\u043A\u0430\u043C\u0438",
  // Diagnostics - Warnings (nitrogen)
  "diag_warn_no3_nh4_low": "\u2193NH4 \u2014 \u0442\u043E\u043A\u0441\u0438\u0447\u043D\u043E\u0441\u0442\u044C \u043A\u043E\u0440\u043D\u0435\u0439, \u0440\u043E\u0441\u0442 pH",
  "diag_warn_no3_nh4_high": "\u2191NH4 \u2014 \u0443\u0441\u043A\u043E\u0440\u0438\u0442 \u0441\u0442\u0430\u0440\u0442 \u0440\u043E\u0441\u0442\u0430",
  "diag_warn_n_k_low": "\u2191N \u0438\u043B\u0438 \u2193K \u2014 K \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 Mg",
  "diag_warn_n_k_high": "\u2193N \u0438\u043B\u0438 \u2191K \u2014 \u0432\u0435\u0433\u0435\u0442\u0430\u0446\u0438\u044F \u0431\u0435\u0437 \u043F\u043B\u043E\u0434\u043E\u0432",
  "diag_warn_n_ca_low": "\u2191N \u0438\u043B\u0438 \u2193Ca \u2014 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0439 \u0440\u043E\u0441\u0442",
  "diag_warn_n_ca_high": "\u2193N \u0438\u043B\u0438 \u2191Ca \u2014 \u043C\u044F\u0433\u043A\u0438\u0435 \u0442\u043A\u0430\u043D\u0438, \u0433\u043D\u0438\u043B\u0438",
  // Diagnostics - Warnings (phosphorus)
  "diag_warn_n_p_low": "\u2193P \u2014 \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 Zn, Fe, Cu",
  "diag_warn_n_p_high": "\u2191P \u2014 \u0441\u043B\u0430\u0431\u043E\u0435 \u0446\u0432\u0435\u0442\u0435\u043D\u0438\u0435 \u0438 \u0437\u0430\u0432\u044F\u0437\u044C",
  "diag_warn_ca_p_low": "\u2191Ca \u0438\u043B\u0438 \u2193P \u2014 \u0440\u0438\u0441\u043A \u043E\u0441\u0430\u0434\u043A\u0430 Ca-\u0444\u043E\u0441\u0444\u0430\u0442\u043E\u0432",
  "diag_warn_ca_p_high": "\u2191P \u2014 \u0434\u0435\u0444\u0438\u0446\u0438\u0442 \u0444\u043E\u0441\u0444\u043E\u0440\u0430",
  "diag_warn_n_s_low": "\u2193S \u2014 \u0438\u0437\u0431\u044B\u0442\u043E\u043A \u0441\u0435\u0440\u044B \u0443\u0433\u043D\u0435\u0442\u0430\u0435\u0442",
  "diag_warn_n_s_high": "\u2191S \u2014 \u043D\u0443\u0436\u043D\u0430 \u0434\u043B\u044F \u0441\u0438\u043D\u0442\u0435\u0437\u0430 \u0431\u0435\u043B\u043A\u0430",
  // Diagnostics - Warnings (micro)
  "diag_warn_fe_mn_low": "\u2191Fe \u0438\u043B\u0438 \u2193Mn \u2014 Mn \u0442\u043E\u043A\u0441\u0438\u0447\u0435\u043D!",
  "diag_warn_fe_mn_high": "\u2191Mn \u2014 \u043F\u044F\u0442\u043D\u0430 \u043D\u0430 \u043B\u0438\u0441\u0442\u044C\u044F\u0445",
  "diag_warn_fe_zn_low": "\u2191Fe \u2014 Zn \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u0435\u0442 \u0436\u0435\u043B\u0435\u0437\u043E, \u0445\u043B\u043E\u0440\u043E\u0437",
  "diag_warn_fe_zn_high": "\u2191Zn \u2014 \u0434\u0435\u0444\u0438\u0446\u0438\u0442 \u0446\u0438\u043D\u043A\u0430",
  "diag_warn_mn_zn_low": "\u2191Mn \u0438\u043B\u0438 \u2193Zn \u2014 \u0438\u0437\u0431\u044B\u0442\u043E\u043A Zn, \u0445\u043B\u043E\u0440\u043E\u0437",
  "diag_warn_mn_zn_high": "\u2191Zn \u0438\u043B\u0438 \u2193Mn \u2014 \u0442\u043E\u043A\u0441\u0438\u0447\u043D\u043E\u0441\u0442\u044C Mn",
  "diag_warn_zn_cu_low": "\u2191Zn \u0438\u043B\u0438 \u2193Cu \u2014 Cu \u0442\u043E\u043A\u0441\u0438\u0447\u043D\u0430!",
  "diag_warn_zn_cu_high": "\u2191Cu \u2014 \u0434\u0435\u0444\u0438\u0446\u0438\u0442 \u043C\u0435\u0434\u0438",
  // Diagnostics - UI
  "diag_no_data": "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u0430\u043D\u0430\u043B\u0438\u0437\u0430",
  "diag_recommended": "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u0435\u043C\u043E",
  "diag_recommendations": "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438",
  "diag_click_to_edit": "\u041A\u043B\u0438\u043A \u0434\u043B\u044F \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",
  "diag_status_good": "\u0412 \u043D\u043E\u0440\u043C\u0435",
  "diag_status_warning": "\u041D\u0430 \u0433\u0440\u0430\u043D\u0438\u0446\u0435",
  "diag_status_danger": "\u0412\u044B\u0445\u043E\u0434 \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u044B",
  "diag_status_critical": "\u041A\u0440\u0438\u0442\u0438\u0447\u043D\u043E"
};
translations.en = {
  // Common
  "loading": "Loading...",
  "error": "Error",
  "error_loading": "Loading error",
  "error_network": "Network error",
  "error_saving": "Saving error",
  "error_deleting": "Deleting error",
  "save": "Save",
  "cancel": "Cancel",
  "delete": "Delete",
  "edit": "Edit",
  "create": "Create",
  "close": "Close",
  "yes": "Yes",
  "no": "No",
  "or": "or",
  "saving": "Saving...",
  "saved": "Saved",
  "copied": "Copied",
  "confirm_delete": "Delete?",
  "no_data": "No data",
  "records": "records",
  // Concentrates
  "concentrates_title": "My Concentrates (g/L)",
  "concentrates_none": "No saved concentrates.",
  "concentrates_none_hint": 'Click "New" to create one.',
  "concentrates_new": "New",
  "concentrates_apply": "Apply to profile",
  "concentrates_applied": 'Concentrate "{name}" applied',
  "concentrates_updated": "Concentrate updated",
  "concentrates_created": "Concentrate created",
  "concentrates_deleted": "Concentrate deleted",
  "concentrates_confirm_delete": "Delete this concentrate?",
  "concentrates_no_name": "No name",
  "calculator_not_loaded": "Calculator not loaded",
  "calculator_short": "Calculator",
  // Publications
  "publications_none": "No publications",
  "publications_confirm_delete": "Delete publication?",
  "publications_created": "Publication created!",
  "publications_error_create": "Error creating publication",
  "publications_status_approved": "Published",
  "publications_status_rejected": "Rejected",
  "publications_status_pending": "Pending moderation",
  "publications_status_draft": "Draft",
  "photos_max": "Maximum 4 photos. Others will be ignored.",
  // Share / Links
  "share_my_links": "My Links",
  "share_create": "Create link",
  "share_temp": "Temporary link",
  "share_permanent": "Permanent link",
  "share_will_save": "Will save to your profile",
  "share_auth_required": "Authorization required",
  "share_no_links": "You have no saved links yet",
  "share_link_copied": "Link copied",
  "share_error_create": "Error creating link",
  "share_lzstring_missing": "LZString not loaded",
  "share_profile_title": "Share profile",
  "share_link_title_label": "Link title (optional):",
  "share_link_title_placeholder": "E.g.: Tomatoes vega",
  "share_short": "Short link",
  "share_short_hint": "Valid for 7 days",
  "share_full_url": "Full URL",
  "share_full_url_hint": "Long link, no server required",
  "share_exchange_string": "Exchange string",
  "share_exchange_string_hint": "Text: N=150 P=30 K=210...",
  "share_exchange_copied": "Exchange string copied",
  "share_result_ready": "Result:",
  "share_created": "Link created",
  "share_link_prefix": "Link ",
  "share_confirm_delete": "Delete this link?",
  "share_deleted": "Link deleted",
  // Journal
  "journal_entry": "Journal entry",
  "journal_entries": "entries",
  "journal_no_snapshot": "no snapshot",
  "journal_has_snapshot": "Has profile snapshot",
  "journal_published": "Published",
  "journal_show_all": "Make public",
  "journal_hide": "Hide",
  "journal_moderation_pending": "Journal is under moderation. After approval, editing will be disabled!",
  "journal_moderated": "Journal passed moderation. Editing and deletion are disabled.",
  "journal_type_observation": "Observation",
  "journal_type_solution_change": "Solution change",
  "journal_type_watering": "Watering",
  "journal_type_problem": "Problem",
  "journal_type_harvest": "Harvest",
  "journal_type_other": "Other",
  "journal_enter_text": "Enter entry text",
  "journal_cannot_delete_moderated": "Cannot delete entry from moderated journal",
  "journal_cannot_delete_public": "Cannot delete entry from public journal",
  "journal_confirm_delete": "Delete entry?",
  "journal_snapshot_not_found": "Profile snapshot not found",
  "journal_confirm_load": "Load profile from this entry?",
  "journal_status_moderated": "published (moderated)",
  "journal_status_pending": "pending moderation",
  "journal_status_private": "private",
  "journal_save_first": "First save profile to server",
  "journal_empty": "Journal is empty. Add your first entry!",
  "journal_no_entries_filter": "No entries match filter",
  "journal_load_profile": "Load profile",
  // Presets
  "preset_boost_warning": "modifies current profile without replacing it completely.",
  "preset_boost_mode": "Boost mode:",
  "preset_ca_boost": "Ca-boost (BER)",
  "preset_ca_boost_desc": "Ca +20%, rot prevention",
  "preset_ca_boost_activated": "Ca-boost (+20%) activated. Watch K:Ca ratio.",
  "preset_k_boost": "K-boost (ripening)",
  "preset_k_boost_desc": "K +20%, max 5-7 days",
  "preset_k_boost_activated": "K-boost (+20%) activated. Maximum 5-7 days!",
  "preset_p_boost": "P-boost (flowering)",
  "preset_p_boost_desc": "P=40, max 3-5 days!",
  "preset_p_boost_activated": "P-boost activated. Maximum 3-5 days! Return to base profile after.",
  "preset_b_boost_activated": "B-boost (Fruit set) activated. Boron 1.0 ppm (standard 0.3\u20130.5). Maximum 3-5 days! Return to base profile after.",
  "preset_mg_boost_activated": "Mg-boost (+25%) activated. Watch Ca:Mg ratio.",
  "preset_fe_boost_activated": "Fe-boost (+50%) activated. Maximum 7 days! Monitor pH (6.0\u20136.5).",
  "preset_btn_boost": "Boost",
  "preset_btn_select": "Select",
  "preset_boost_activated": "Boost mode activated",
  "preset_hydro_name": "Hydroponics",
  "preset_hydro_desc": "DWC, NFT, aeroponics. Roots directly in solution - high nutrient availability.",
  "preset_coco_name": "Coco coir",
  "preset_coco_desc": "Coco substrate retains Ca, Mg, K. Requires +20-30% Ca/Mg.",
  "preset_rockwool_name": "Rockwool",
  "preset_rockwool_desc": "Inert substrate with minimal buffering. Intermediate values.",
  "preset_boost_name": "Boost modes",
  "preset_boost_desc": "Short-term modifications to current profile. Do NOT replace base profile!",
  "preset_phase_start": "Start / seedling",
  "preset_phase_veg": "Vegetative",
  "preset_phase_bloom": "Flowering / fruit",
  "preset_phase_start_hydro_desc": "Low EC for young plants",
  "preset_phase_veg_hydro_desc": "Increased N for green mass",
  "preset_phase_bloom_hydro_desc": "High K for fruiting",
  "preset_phase_start_coco_desc": "Increased Ca for buffering",
  "preset_phase_veg_coco_desc": "+Ca/Mg for CEC compensation",
  "preset_phase_bloom_coco_desc": "Enhanced Ca with high K",
  "preset_phase_start_rockwool_desc": "Moderate start",
  "preset_phase_veg_rockwool_desc": "Balanced growth",
  "preset_phase_bloom_rockwool_desc": "Optimum for fruiting",
  // Crop profiles (Nouryon/SQM/YARA 2020)
  "preset_crops_header": "\u2500\u2500 Crops (Nouryon/SQM/YARA 2020) \u2500\u2500",
  "preset_crop_tomato": "Tomato",
  "preset_crop_tomato_desc": "EC 4.0 \xB7 inert substrate",
  "preset_crop_cucumber": "Cucumber",
  "preset_crop_cucumber_desc": "EC 3.0 \xB7 inert substrate",
  "preset_crop_pepper": "Sweet pepper",
  "preset_crop_pepper_desc": "EC 2.2 \xB7 inert substrate",
  "preset_crop_melon": "Melon",
  "preset_crop_melon_desc": "EC 3.0 \xB7 inert substrate",
  "preset_crop_eggplant": "Eggplant",
  "preset_crop_eggplant_desc": "EC 3.0 \xB7 inert substrate",
  "preset_crop_strawberry": "Strawberry",
  "preset_crop_strawberry_desc": "EC 2.0 \xB7 inert substrate",
  "preset_crop_lettuce": "Lettuce",
  "preset_crop_lettuce_desc": "EC 2.5 \xB7 water culture",
  "preset_crop_herbs": "Herbs",
  "preset_crop_herbs_desc": "EC 3.0 \xB7 water culture",
  // Classic recipes
  // Source: DOI 10.5772/intechopen.101604
  "preset_classic_name": "Classic",
  "preset_classic_desc": "12 standard solutions from scientific literature (1860-1979). Developed by botanists for plant physiology research. K/Mg/Ca and N/S/P ratios converge across all formulas over 100+ years. Modern ones (post-1940) use chelated micro. Hoagland, Steiner, Cooper \u2014 recommended starting points.",
  "preset_knop": "Knop",
  "preset_knop_desc": "First hydroponics recipe. Very high Fe (37 ppm)!",
  "preset_penningsfeld_na": "Penningsfeld N.Africa",
  "preset_penningsfeld_na_desc": "For North Africa. Low N (82 ppm).",
  "preset_penningsfeld_carnations": "Penningsfeld Carnations",
  "preset_penningsfeld_carnations_desc": "For carnations. High B (1.19 ppm).",
  "preset_gravel_japan": "Gravel Culture Japan",
  "preset_gravel_japan_desc": "Japan. High N (246 ppm), no micro!",
  "preset_hoagland": "Arnon & Hoagland",
  "preset_hoagland_desc": "1940. Classic hydroponics. N=210, Ca=200 ppm.",
  "preset_hoagland_usa": "Hoagland USA",
  "preset_hoagland_usa_desc": "Dennis R. Hoagland. High NH4 (28 ppm).",
  "preset_shive_robbins": "Shive & Robbins",
  "preset_shive_robbins_desc": "1942. Low K (90 ppm), high S (97 ppm).",
  "preset_hacskalyo": "Hacskalyo",
  "preset_hacskalyo_desc": "1961. Moderate N (112 ppm), Fe=5 ppm.",
  "preset_steiner": "Steiner",
  "preset_steiner_desc": "1961. Universal. S=112 ppm.",
  "preset_cooper": "Cooper",
  "preset_cooper_desc": "1979. For NFT. K=302, Mn=2 ppm.",
  "preset_research_centre": "Research Centre",
  "preset_research_centre_desc": "Soil-less culture. Very high K (430 ppm)!",
  "preset_naaldwijk": "Naaldwijk Cucumber",
  "preset_naaldwijk_desc": "For cucumbers. N=242, K=313 ppm.",
  "preset_hewitt": "Hewitt",
  "preset_hewitt_desc": "1966. Balanced. Moderate values.",
  // Profile
  "profile_saved": "Profile saved",
  "profile_save_error": "Error saving profile",
  "profile_reset": "Reset profile",
  "profile_reset_confirm": "Reset profile to server version?",
  "profile_reset_all_confirm": "Reset all changes to last saved state?",
  "profile_restored": "Profile restored",
  "profile_restore_failed": "Failed to restore profile",
  "profile_load_from_journal": "Load profile state from this journal entry?",
  "profile_entry_not_found": "Entry not found",
  "profile_no_snapshot": "This entry does not contain a profile snapshot",
  "profile_restored_from_journal": "Profile restored from journal entry",
  "profile_save_title": "Save profile",
  "profile_fill_settings": "Fill in profile name and description",
  "profile_fill_settings_short": "Fill in profile settings",
  "profile_enter_name": "Enter profile name",
  "profile_enter_notes": "Add a brief description",
  "profile_notes_min": "Add a brief description (minimum 10 characters)",
  "profile_nothing_found": "Nothing found",
  "profile_no_journal_entries": "No journal entries",
  "profile_entries_moderation": "{count} entries (pending moderation)",
  // Templates
  "template_saved": "Template saved",
  "template_deleted": "Template deleted",
  "template_loaded": "Template loaded",
  "template_no_name": "No name",
  "template_confirm_delete": "Delete template?",
  "template_enter_name": "Enter template name",
  "template_model_not_found": "Model not found",
  "template_not_found": "Template not found",
  "template_select_fields": "Select at least one field group",
  "template_not_found_empty": "Template not found or empty",
  "template_profile_created": "Profile created! ID: {id}",
  "template_new_profile_name": "Name for new ponics profile:",
  // UI
  "ui_water": "Water",
  "ui_acids": "Acids",
  "ui_no_salts": "No salts",
  "ui_salts_mode": "salts",
  "ui_complex_mode": "complex",
  "ui_tank_a": "Tank A",
  "ui_tank_b": "Tank B",
  "ui_tank_v": "Tank V",
  "ui_tanks_hint": "A/B for 100L, V for 1000L",
  "ui_history_cleared": "History cleared",
  "ui_copy_history": "Copy history",
  "ui_history_copied": "History copied",
  "ui_check_ratios": "Check ratios",
  "ui_hide": "Hide \u25B2",
  "ui_details": "Details \u25BC",
  "ui_matrix_hide": "Matrix \u25B2",
  "ui_matrix_show": "Matrix \u25BC",
  "ui_sum": "Total",
  "ui_balance": "Balance",
  // Units
  "unit_ppm": "PPM",
  "unit_mmol": "mmol",
  "unit_meq": "meq",
  "unit_ppb": "ppb",
  "unit_umol": "\xB5mol",
  // Antagonisms
  "antagonism_low_norm": "{ratio} = {value} (low, norm {min}-{max})",
  "antagonism_high_norm": "{ratio} = {value} (high, norm {min}-{max})",
  "antagonism_low_min": "{ratio} = {value} (low, minimum {min})",
  "antagonism_high_max": "{ratio} = {value} (high, maximum {max})",
  "antagonism_p_critical": "P = {value} ppm - critical! Ca/Mg/Fe block",
  "antagonism_p_high": "P = {value} ppm - high, max 3-5 days",
  "antagonism_p_elevated": "P = {value} ppm - elevated, 7-10 days max",
  // Calculator
  "calc_using_corrected_ppm": "Using corrected PPM (minus acids)",
  "calc_ca_mg_compensation": "+Ca/Mg for CEC compensation",
  "calc_finished": "FINISHED, final values:",
  "calc_ppm_from_micro": "PPM from micro_sources:",
  // Substrates
  "substrate_hydro": "Hydro",
  "substrate_dwc": "DWC, NFT, aeroponics. Roots directly in solution - high nutrient availability.",
  "substrate_coco": "Coco coir substrate. Ca/Mg buffering, frequent watering.",
  "substrate_rockwool": "Rockwool. Inert substrate with minimal buffering.",
  "substrate_soil": "Soil/peat. Low watering frequency, organics.",
  // Micro sources
  "micro_fe_gluconate": "Fe-gluconate",
  "micro_fe_edta": "Fe-EDTA",
  "micro_fe_dtpa": "Fe-DTPA",
  "micro_complex": "Micro complex",
  // Errors and warnings
  "warning_ratio_exceeded": "Ratio exceeded",
  "warning_ec_high": "High EC",
  "warning_antagonism": "Possible antagonism",
  // Mixer
  "mixer_make": "Make",
  "mixer_test": "Test",
  "mixer_pumps": "Pumps",
  "mixer_pump_mapping": "Pump mapping",
  // Fertilizer calculator
  "fert_mode_table": "Table",
  "fert_mode_vertical": "Vertical",
  "fert_mode_cards": "Cards",
  "fert_no_fertilizers": "No fertilizers in recipe",
  "fert_select_fertilizer": "Select a fertilizer from the list above",
  "fert_fertilizer": "Fertilizer",
  "fert_grams": "Grams:",
  "fert_profile_balance": "Profile balance:",
  "fert_macro": "Macro:",
  "fert_micro": "Micro:",
  "fert_microelements": "Microelements",
  "fert_switch_ppm": "Switch to ppm",
  "fert_switch_mmol": "Switch to mmol",
  "fert_hide_matrix": "Hide matrix",
  "fert_show_matrix": "Show matrix",
  "fert_shown": "Shown:",
  "fert_selected": "Selected:",
  "fert_select_at_least_one": "Select at least one fertilizer",
  "fert_already_added": "Fertilizer already added",
  "fert_calculator": "Calculator",
  "fert_items": "fert.",
  "fert_not_found": "Fertilizer not found or not yet moderated",
  // Debug/Dev
  "debug_model_created": "model created",
  "debug_creating_model": "creating model",
  "debug_initial_calc": "Initial _calcTotals() done",
  "debug_set_global": "SimpleCalculator set globally",
  // Diagnostics - Groups
  "diag_group_cations": "Cations",
  "diag_group_nitrogen": "Nitrogen",
  "diag_group_phosphorus": "P / S",
  "diag_group_micro": "Micro",
  // Diagnostics - Ratio Labels
  "diag_ratio_k_n": "Potassium : Nitrogen",
  "diag_ratio_k_ca": "Potassium : Calcium",
  "diag_ratio_ca_mg": "Calcium : Magnesium",
  "diag_ratio_k_mg": "Potassium : Magnesium",
  "diag_ratio_no3_nh4": "Nitrate : Ammonium",
  "diag_ratio_n_k": "Nitrogen : Potassium",
  "diag_ratio_n_ca": "Nitrogen : Calcium",
  "diag_ratio_n_p": "Nitrogen : Phosphorus",
  "diag_ratio_ca_p": "Calcium : Phosphorus",
  "diag_ratio_n_s": "Nitrogen : Sulfur",
  "diag_ratio_fe_mn": "Iron : Manganese",
  "diag_ratio_fe_zn": "Iron : Zinc",
  "diag_ratio_mn_zn": "Manganese : Zinc",
  "diag_ratio_zn_cu": "Zinc : Copper",
  // Diagnostics - Warnings (cations)
  "diag_warn_k_n_low": "\u2193K \u2014 too much nitrogen, delayed flowering",
  "diag_warn_k_n_high": "\u2191K \u2014 accelerates fruiting",
  "diag_warn_k_ca_low": "\u2191K or \u2193Ca \u2014 weak osmosis, wilted leaves",
  "diag_warn_k_ca_high": "\u2193K or \u2191Ca \u2014 Ca and Mg blockage",
  "diag_warn_ca_mg_low": "\u2191Ca or \u2193Mg \u2014 weak cell walls",
  "diag_warn_ca_mg_high": "\u2191Mg or \u2193Ca \u2014 Mg chlorosis between veins",
  "diag_warn_k_mg_low": "\u2191K or \u2193Mg \u2014 weak turgor",
  "diag_warn_k_mg_high": "\u2191Mg or \u2193K \u2014 Mg chlorosis between veins",
  // Diagnostics - Warnings (nitrogen)
  "diag_warn_no3_nh4_low": "\u2193NH4 \u2014 root toxicity, pH rise",
  "diag_warn_no3_nh4_high": "\u2191NH4 \u2014 accelerates early growth",
  "diag_warn_n_k_low": "\u2191N or \u2193K \u2014 K blocks Mg",
  "diag_warn_n_k_high": "\u2193N or \u2191K \u2014 vegetation without fruit",
  "diag_warn_n_ca_low": "\u2191N or \u2193Ca \u2014 slow growth",
  "diag_warn_n_ca_high": "\u2193N or \u2191Ca \u2014 soft tissues, rot",
  // Diagnostics - Warnings (phosphorus)
  "diag_warn_n_p_low": "\u2193P \u2014 blocks Zn, Fe, Cu",
  "diag_warn_n_p_high": "\u2191P \u2014 weak flowering and fruit set",
  "diag_warn_ca_p_low": "\u2191Ca or \u2193P \u2014 Ca-phosphate precipitation risk",
  "diag_warn_ca_p_high": "\u2191P \u2014 phosphorus deficiency",
  "diag_warn_n_s_low": "\u2193S \u2014 excess sulfur suppresses",
  "diag_warn_n_s_high": "\u2191S \u2014 needed for protein synthesis",
  // Diagnostics - Warnings (micro)
  "diag_warn_fe_mn_low": "\u2191Fe or \u2193Mn \u2014 Mn is toxic!",
  "diag_warn_fe_mn_high": "\u2191Mn \u2014 leaf spots",
  "diag_warn_fe_zn_low": "\u2191Fe \u2014 Zn blocks iron, chlorosis",
  "diag_warn_fe_zn_high": "\u2191Zn \u2014 zinc deficiency",
  "diag_warn_mn_zn_low": "\u2191Mn or \u2193Zn \u2014 excess Zn, chlorosis",
  "diag_warn_mn_zn_high": "\u2191Zn or \u2193Mn \u2014 Mn toxicity",
  "diag_warn_zn_cu_low": "\u2191Zn or \u2193Cu \u2014 Cu is toxic!",
  "diag_warn_zn_cu_high": "\u2191Cu \u2014 copper deficiency",
  // Diagnostics - UI
  "diag_no_data": "No data for analysis",
  "diag_recommended": "Recommended",
  "diag_recommendations": "Recommendations",
  "diag_click_to_edit": "Click to edit",
  "diag_status_good": "Normal",
  "diag_status_warning": "Borderline",
  "diag_status_danger": "Out of range",
  "diag_status_critical": "Critical"
};
if (typeof window !== "undefined") {
  window.i18n = { t, setLocale, getLocale, initI18n, registerTranslations };
  window.t = t;
}

// app/calc/static/calc/v2/js/ui/MicroSourcesRenderer.js
init_microSaltTypes();
var MicroSourcesRenderer = class {
  /**
   * @param {Object} options
   * @param {HTMLElement} options.container - Контейнер для рендеринга (tbody)
   * @param {Object} options.model - Модель калькулятора
   * @param {Function} options.onUpdate - Колбэк при обновлении
   */
  constructor(options) {
    this.container = options.container;
    this.model = options.model;
    this.onUpdate = options.onUpdate || (() => {
    });
    this._bindEvents();
  }
  /**
   * Привязать события делегированием
   */
  _bindEvents() {
    if (!this.container) return;
    this.container.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;
      const element = btn.dataset.element;
      const sourceId = btn.dataset.sourceId;
      if (action === "add-source") {
        this._handleAddSource(element);
      } else if (action === "remove-source") {
        this._handleRemoveSource(element, sourceId);
      }
    });
    this.container.addEventListener("change", (e) => {
      const select = e.target.closest("[data-source-type]");
      if (!select) return;
      const element = select.dataset.element;
      const sourceId = select.dataset.sourceId;
      const newType = select.value;
      this._handleTypeChange(element, sourceId, newType);
    });
    this.container.addEventListener("input", (e) => {
      const input = e.target.closest("[data-source-field]");
      if (!input) return;
      const element = input.dataset.element;
      const sourceId = input.dataset.sourceId;
      const field = input.dataset.sourceField;
      let value = parseFloat(input.value) || 0;
      if (field === "grams" && input.dataset.gramsUnit === "mg") {
        value = value / 1e3;
      }
      if (field === "grams") {
        this._handleFieldChange(
          element,
          sourceId,
          field,
          value,
          /* skipOnUpdate */
          true
        );
      } else {
        this._handleFieldChange(element, sourceId, field, value);
      }
    });
    this.container.addEventListener("change", (e) => {
      const input = e.target.closest('[data-source-field="grams"]');
      if (!input) return;
      this.onUpdate();
    });
  }
  /**
   * Полный перерендер таблицы
   */
  render() {
    if (!this.container) {
      console.warn("[MicroSourcesRenderer] Container \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
      return;
    }
    if (!this.model?.micro_sources) {
      console.warn("[MicroSourcesRenderer] micro_sources \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0432 \u043C\u043E\u0434\u0435\u043B\u0438", this.model);
      return;
    }
    console.log("[MicroSourcesRenderer] render() micro_sources:", this.model.micro_sources);
    const elements = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
    let html = "";
    for (const element of elements) {
      html += this._renderElement(element);
    }
    this.container.innerHTML = html;
  }
  /**
   * Рендер одного элемента (все его источники)
   */
  _renderElement(element) {
    const sources = this.model.micro_sources?.[element] || [];
    const info = MICRO_ELEMENT_NAMES[element];
    const saltTypes = MICRO_SALT_TYPES[element] || [];
    const canAdd = sources.length < MAX_SOURCES_PER_ELEMENT;
    let html = "";
    sources.forEach((source, index) => {
      const isFirst = index === 0;
      const canRemove = sources.length > 1;
      const rowspan = isFirst ? sources.length : 0;
      html += this._renderSourceRow(element, source, {
        isFirst,
        rowspan,
        canRemove,
        canAdd: isFirst && canAdd,
        saltTypes,
        info,
        sourceIndex: index
      });
    });
    return html;
  }
  /**
   * Рендер строки источника
   */
  _renderSourceRow(element, source, options) {
    const { isFirst, rowspan, canRemove, canAdd, saltTypes, info } = options;
    const saltType = saltTypes.find((t2) => t2.id === source.type);
    const _saltName = saltType?.name || source.type;
    const gl = source.gl || 10;
    const tara = source.tara || 1e3;
    const ml = gl > 0 ? source.grams / gl * tara : 0;
    const gml = 1 + gl / 1e3;
    const gg = gml * ml;
    const price = source.price || 0;
    const cost = source.grams * price / 1e3;
    const selectHtml = this._buildTypeSelect(element, source.id, source.type, saltTypes);
    const addBtn = canAdd ? `<button type="button" class="micro-btn micro-btn-add" data-action="add-source" data-element="${element}" title="\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A">+</button>` : "";
    const removeBtn = canRemove ? `<button type="button" class="micro-btn micro-btn-remove" data-action="remove-source" data-element="${element}" data-source-id="${source.id}" title="\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A">&times;</button>` : "";
    const elementCell = isFirst ? `<td rowspan="${rowspan}" style="padding: 6px; font-weight: 600; background: ${info.color}10; border-left: 3px solid ${info.color};">
                 <div style="display: flex; align-items: center; gap: 4px;">
                   <span style="color: ${info.color};">${info.symbol}</span>
                   ${addBtn}
                 </div>
               </td>` : "";
    return `
            <tr data-element="${element}" data-source-id="${source.id}" class="micro-source-row">
                ${elementCell}
                <td style="padding: 4px;">
                    ${selectHtml}
                </td>
                <td style="padding: 4px; text-align: center;">
                    <input type="number"
                           data-source-field="percent"
                           data-element="${element}"
                           data-source-id="${source.id}"
                           value="${source.percent}"
                           step="0.1"
                           style="width: 50px; text-align: center;">
                    <span style="font-size: 10px; color: #6b7280;">%</span>
                </td>
                <td style="padding: 4px; text-align: center; white-space: nowrap;">
                    <input type="number"
                           data-source-field="grams"
                           data-element="${element}"
                           data-source-id="${source.id}"
                           data-grams-unit="${source.grams < 1 ? "mg" : "g"}"
                           value="${source.grams < 1 ? (source.grams * 1e3).toFixed(2) : source.grams.toFixed(3)}"
                           step="${source.grams < 1 ? "0.1" : "0.001"}"
                           style="width: 58px; text-align: center;">
                    <span style="font-size:10px; color:#6b7280;">${source.grams < 1 ? "\u043C\u0433" : "\u0433"}</span>
                </td>
                <td class="col-micro-na-rr" style="padding: 4px; text-align: center;">
                    <span class="computed-value">${this._formatGg(gg)}</span>
                </td>
                <td class="col-micro-ml-add" style="padding: 4px; text-align: center;">
                    <span class="computed-value">${ml.toFixed(1)}</span>
                </td>
                <td class="col-micro-mono" style="padding: 4px; text-align: center;">
                    <input type="number"
                           data-source-field="tara"
                           data-element="${element}"
                           data-source-id="${source.id}"
                           value="${tara}"
                           step="100"
                           style="width: 50px; text-align: center;">
                </td>
                <td class="col-micro-mono" style="padding: 4px; text-align: center;">
                    <input type="number"
                           data-source-field="gl"
                           data-element="${element}"
                           data-source-id="${source.id}"
                           value="${gl}"
                           step="1"
                           style="width: 45px; text-align: center;">
                </td>
                <td class="col-micro-mono" style="padding: 4px; text-align: center;">
                    <span class="computed-value">${gml.toFixed(3)}</span>
                </td>
                <td class="col-micro-price" style="padding: 4px; text-align: center;">
                    <input type="number"
                           data-source-field="price"
                           data-element="${element}"
                           data-source-id="${source.id}"
                           value="${price}"
                           step="1"
                           style="width: 45px; text-align: center;">
                </td>
                <td class="col-micro-price" style="padding: 4px; text-align: center;">
                    <span class="computed-value">${cost.toFixed(2)}</span>
                </td>
                <td style="padding: 4px; text-align: center;">
                    ${removeBtn}
                </td>
            </tr>
        `;
  }
  /**
   * Строим select для выбора типа соли
   */
  _buildTypeSelect(element, sourceId, currentType, saltTypes) {
    let options = saltTypes.map((st) => {
      const selected = st.id === currentType ? "selected" : "";
      return `<option value="${st.id}" ${selected}>${st.name}</option>`;
    }).join("");
    return `
            <select data-source-type
                    data-element="${element}"
                    data-source-id="${sourceId}"
                    style="width: 100%; padding: 2px; font-size: 12px;">
                ${options}
            </select>
        `;
  }
  /**
   * Обработчик добавления источника
   */
  _handleAddSource(element) {
    const newSource = this.model.addMicroSource(element);
    if (newSource) {
      this.render();
      this.onUpdate();
    }
  }
  /**
   * Обработчик удаления источника
   */
  _handleRemoveSource(element, sourceId) {
    if (this.model.removeMicroSource(element, sourceId)) {
      this.render();
      this.onUpdate();
    }
  }
  /**
   * Обработчик смены типа соли
   */
  _handleTypeChange(element, sourceId, newType) {
    if (this.model.updateMicroSource(element, sourceId, { type: newType })) {
      this.render();
      this.onUpdate();
    }
  }
  /**
   * Обработчик изменения поля (percent, grams, gl, price)
   * @param {boolean} skipOnUpdate — не вызывать onUpdate (используется при input-событии для grams)
   */
  _handleFieldChange(element, sourceId, field, value, skipOnUpdate = false) {
    const updates = {};
    updates[field] = value;
    if (this.model.updateMicroSource(element, sourceId, updates)) {
      this._updateComputedValues(element, sourceId);
      if (skipOnUpdate) {
      } else if (field !== "gl" && field !== "price" && field !== "tara") {
        this.onUpdate();
      } else if (field === "price") {
        this._updateTotalPrice();
      }
    }
  }
  /**
   * Обновить итоговую сумму цен микроэлементов
   */
  _updateTotalPrice() {
    let totalPrice = 0;
    const elements = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
    for (const el of elements) {
      const sources = this.model.micro_sources?.[el] || [];
      for (const source of sources) {
        const cost = source.grams * (source.price || 0) / 1e3;
        totalPrice += cost;
      }
    }
    this.model.total_micro_price = totalPrice;
    const spans = document.querySelectorAll('[data-field="total_micro_price"]');
    spans.forEach((span) => {
      span.textContent = totalPrice.toFixed(2);
    });
  }
  /**
   * Обновить вычисляемые значения в строке (gg, ml, gml, cost)
   */
  _updateComputedValues(element, sourceId) {
    const row = this.container.querySelector(`tr[data-element="${element}"][data-source-id="${sourceId}"]`);
    if (!row) return;
    const source = this.model.micro_sources?.[element]?.find((s) => s.id === sourceId);
    if (!source) return;
    const gl = source.gl || 10;
    const tara = source.tara || 1e3;
    const ml = gl > 0 ? source.grams / gl * tara : 0;
    const gml = 1 + gl / 1e3;
    const gg = gml * ml;
    const price = source.price || 0;
    const cost = source.grams * price / 1e3;
    const computedSpans = row.querySelectorAll(".computed-value");
    if (computedSpans[0]) computedSpans[0].textContent = this._formatGg(gg);
    if (computedSpans[1]) computedSpans[1].textContent = ml.toFixed(1);
    if (computedSpans[2]) computedSpans[2].textContent = gml.toFixed(3);
    if (computedSpans[3]) computedSpans[3].textContent = cost.toFixed(2);
  }
  /**
   * Форматировать граммы на р-р: <1г → мг, иначе г
   * @param {number} gg
   * @returns {string}
   */
  _formatGg(gg) {
    if (gg < 1) {
      return `${(gg * 1e3).toFixed(1)} \u043C\u0433`;
    }
    return `${gg.toFixed(2)} \u0433`;
  }
  /**
   * Обновить все вычисляемые значения без полного перерендера
   */
  updateAllComputed() {
    const elements = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
    for (const element of elements) {
      const sources = this.model.micro_sources?.[element] || [];
      for (const source of sources) {
        this._updateComputedValues(element, source.id);
      }
    }
  }
};

// app/calc/static/calc/v2/js/model/core/substrateRatios.js
var SUBSTRATES = ["hydro", "coco", "rockwool"];
var BASE_RATIOS = {
  // КАТИОННЫЙ БАЛАНС (K-related + Ca:Mg)
  cations: {
    "K:N": { min: 1, rec: 1.4, max: 2.5, warnLowKey: "diag_warn_k_n_low", warnHighKey: "diag_warn_k_n_high" },
    "K:Ca": { min: 0.8, rec: 1.2, max: 2, warnLowKey: "diag_warn_k_ca_low", warnHighKey: "diag_warn_k_ca_high" },
    "K:Mg": { min: 3, rec: 4.5, max: 7, warnLowKey: "diag_warn_k_mg_low", warnHighKey: "diag_warn_k_mg_high" },
    "Ca:Mg": { min: 2, rec: 3, max: 4, warnLowKey: "diag_warn_ca_mg_low", warnHighKey: "diag_warn_ca_mg_high" }
  },
  // АЗОТНЫЙ БАЛАНС
  nitrogen: {
    "NO3:NH4": { min: 5, rec: 15, max: 25, warnLowKey: "diag_warn_no3_nh4_low", warnHighKey: "diag_warn_no3_nh4_high" }
  },
  // МИКРОЭЛЕМЕНТЫ
  micro: {
    "Fe:Mn": { min: 2, rec: 3.5, max: 5, warnLowKey: "diag_warn_fe_mn_low", warnHighKey: "diag_warn_fe_mn_high" },
    "Fe:Zn": { min: 5, rec: 15, max: 30, warnLowKey: "diag_warn_fe_zn_low", warnHighKey: "diag_warn_fe_zn_high" },
    "Mn:Zn": { min: 1.5, rec: 4, max: 8, warnLowKey: "diag_warn_mn_zn_low", warnHighKey: "diag_warn_mn_zn_high" },
    "Zn:Cu": { min: 1.5, rec: 2, max: 3, warnLowKey: "diag_warn_zn_cu_low", warnHighKey: "diag_warn_zn_cu_high" }
  }
};
var SUBSTRATE_MODIFIERS = {
  // Гидропоника - базовые значения
  hydro: {},
  // Кокос - повышенный Ca:Mg (буферизация), пониженный K:Ca (удерживает K)
  coco: {
    "Ca:Mg": { min: 3, rec: 3.5, max: 4.5 },
    "K:Ca": { min: 0.6, rec: 1, max: 1.5 },
    "K:Mg": { min: 2.5, rec: 4, max: 6 }
  },
  // Минвата - больше Ca, меньше NH4
  rockwool: {
    "Ca:Mg": { min: 2.5, rec: 3.2, max: 4.2 },
    "NO3:NH4": { min: 12, rec: 20, max: 99 }
  }
};
var RATIO_LABEL_KEYS = {
  "K:N": "diag_ratio_k_n",
  "K:Ca": "diag_ratio_k_ca",
  "K:Mg": "diag_ratio_k_mg",
  "Ca:Mg": "diag_ratio_ca_mg",
  "NO3:NH4": "diag_ratio_no3_nh4",
  "N:K": "diag_ratio_n_k",
  "N:Ca": "diag_ratio_n_ca",
  "N:P": "diag_ratio_n_p",
  "Ca:P": "diag_ratio_ca_p",
  "N:S": "diag_ratio_n_s",
  "Fe:Mn": "diag_ratio_fe_mn",
  "Fe:Zn": "diag_ratio_fe_zn",
  "Mn:Zn": "diag_ratio_mn_zn",
  "Zn:Cu": "diag_ratio_zn_cu"
};
var MACRO_LIMITS = {
  n: { min: 56, max: 217 },
  no3: { min: 50, max: 200 },
  // ~90% от N
  nh4: { min: 0, max: 30 },
  // до 15% от N
  p: { min: 12, max: 217 },
  k: { min: 59, max: 592 },
  ca: { min: 12, max: 360 },
  mg: { min: 12, max: 84 },
  s: { min: 29, max: 331 },
  cl: { min: 0, max: 20 }
};
var MICRO_LIMITS = {
  fe: { min: 1, max: 5 },
  mn: { min: 0.5, max: 2 },
  b: { min: 0.2, max: 0.8 },
  zn: { min: 0.1, max: 0.5 },
  cu: { min: 0.02, max: 0.2 },
  mo: { min: 0.02, max: 0.1 },
  co: { min: 0.01, max: 0.05 },
  si: { min: 0.5, max: 2 }
};
var GROUP_META = {
  cations: { icon: "bi-plus-circle", titleKey: "diag_group_cations", color: "primary" },
  nitrogen: { icon: "bi-droplet", titleKey: "diag_group_nitrogen", color: "success" },
  micro: { icon: "bi-gem", titleKey: "diag_group_micro", color: "info" }
};
function getRatiosForSubstrate(substrate = "hydro") {
  if (!SUBSTRATES.includes(substrate)) {
    console.warn(`[substrateRatios] Unknown substrate: ${substrate}, using 'hydro'`);
    substrate = "hydro";
  }
  const modifiers = SUBSTRATE_MODIFIERS[substrate] || {};
  const result = {};
  for (const [group, ratios] of Object.entries(BASE_RATIOS)) {
    result[group] = {};
    for (const [name, limits] of Object.entries(ratios)) {
      if (modifiers[name]) {
        result[group][name] = {
          ...limits,
          ...modifiers[name]
        };
      } else {
        result[group][name] = { ...limits };
      }
    }
  }
  return result;
}
function getRatioLimits(ratioName, substrate = "hydro") {
  const allRatios = getRatiosForSubstrate(substrate);
  for (const groupRatios of Object.values(allRatios)) {
    if (groupRatios[ratioName]) {
      return groupRatios[ratioName];
    }
  }
  return null;
}

// app/calc/static/calc/v2/js/model/core/ratioHandlers.js
var RATIO_HANDLERS = {
  // Катионный баланс (прямые)
  "ratio_k_n": (m, v) => m.n > 0 && m.recalc("k", m.n * v),
  "ratio_k_ca": (m, v) => m.ca > 0 && m.recalc("k", m.ca * v),
  "ratio_k_mg": (m, v) => m.mg > 0 && m.recalc("k", m.mg * v),
  "ratio_ca_mg": (m, v) => m.mg > 0 && m.recalc("ca", m.mg * v),
  // Катионный баланс (обратные)
  "ratio_n_k": (m, v) => m.k > 0 && m.recalc("no3", m.k * v - m.nh4),
  // N:K → изменяем NO3
  "ratio_ca_k": (m, v) => m.k > 0 && m.recalc("ca", m.k * v),
  // Ca:K → изменяем Ca
  "ratio_mg_k": (m, v) => m.k > 0 && m.recalc("mg", m.k * v),
  // Mg:K → изменяем Mg
  "ratio_mg_ca": (m, v) => m.ca > 0 && m.recalc("mg", m.ca * v),
  // Mg:Ca → изменяем Mg
  // Азотный баланс
  "ratio_n_ca": (m, v) => m.ca > 0 && m.recalc("no3", m.ca * v - m.nh4),
  // N:Ca → изменяем NO3
  "ratio_no3_nh4": (m, v) => {
    if (m.n > 0 && v > 0) {
      const no3 = m.n * v / (1 + v);
      m.no3 = no3;
      m.nh4 = m.n - no3;
      m.recalc("no3", no3);
      return true;
    }
    return false;
  },
  // Фосфор и сера
  "ratio_n_p": (m, v) => m.n > 0 && v > 0 && m.recalc("p", m.n / v),
  // N:P → изменяем P
  "ratio_ca_p": (m, v) => m.ca > 0 && v > 0 && m.recalc("p", m.ca / v),
  // Ca:P → изменяем P
  "ratio_n_s": (m, v) => m.n > 0 && v > 0 && m.recalc("s", m.n / v),
  // N:S → изменяем S
  // Микроэлементы
  "ratio_fe_mn": (m, v) => m.fe > 0 && v > 0 && m.recalc("mn", m.fe / v),
  // Fe:Mn → изменяем Mn
  "ratio_fe_zn": (m, v) => m.fe > 0 && v > 0 && m.recalc("zn", m.fe / v),
  // Fe:Zn → изменяем Zn
  "ratio_mn_zn": (m, v) => m.mn > 0 && v > 0 && m.recalc("zn", m.mn / v),
  // Mn:Zn → изменяем Zn
  "ratio_zn_cu": (m, v) => m.zn > 0 && v > 0 && m.recalc("cu", m.zn / v),
  // Zn:Cu → изменяем Cu
  // Legacy NH4/NO3
  "nh4_nh3_ratio": (m, v) => {
    if (m.n > 0 && v >= 0) {
      const nh4 = m.n * v / (1 + v);
      m.nh4 = nh4;
      m.no3 = m.n / (1 + v);
      m.nh4_nh3_ratio = v;
      m.recalc("nh4", nh4);
      return true;
    }
    return false;
  }
};
var RATIO_NAME_TO_HANDLER = {
  "K:Ca": "ratio_k_ca",
  "Ca:Mg": "ratio_ca_mg",
  "K:Mg": "ratio_k_mg",
  "NO3:NH4": "ratio_no3_nh4",
  "N:K": "ratio_n_k",
  "N:Ca": "ratio_n_ca",
  "N:P": "ratio_n_p",
  "Ca:P": "ratio_ca_p",
  "N:S": "ratio_n_s",
  "Fe:Mn": "ratio_fe_mn",
  "Fe:Zn": "ratio_fe_zn",
  "Mn:Zn": "ratio_mn_zn",
  "Zn:Cu": "ratio_zn_cu"
};

// app/calc/static/calc/v2/js/diagnostics.js
var currentSubstrate = "hydro";
var _getController = null;
function setDiagController(fn) {
  _getController = fn;
}
function getController() {
  return _getController ? _getController() : window.hpgController;
}
function setSubstrate(substrate) {
  currentSubstrate = substrate || "hydro";
}
function getSubstrate() {
  return currentSubstrate;
}
function getRatioLabel(name) {
  const key = RATIO_LABEL_KEYS[name];
  return key ? t(key, name) : name;
}
function getRatioStatus(value, limits, _ratioName = "") {
  if (value === 0 || !isFinite(value)) return "neutral";
  if (value < limits.min * 0.7 || value > limits.max * 1.3) return "critical";
  if (value < limits.min || value > limits.max) return "danger";
  if (value < limits.rec * 0.9 || value > limits.rec * 1.1) return "warning";
  return "good";
}
function calculateIonRatios(sums, substrate = null) {
  const activeSubstrate = substrate || currentSubstrate;
  const ionRatios = getRatiosForSubstrate(activeSubstrate);
  const sumN = (sums.nh4 || 0) + (sums.no3 || 0) + (sums.nh2 || 0);
  const ratioValues = {
    // Катионы (K-related + Ca:Mg)
    "K:N": sumN > 0 ? sums.k / sumN : 0,
    "K:Ca": sums.ca > 0 ? sums.k / sums.ca : 0,
    "K:Mg": sums.mg > 0 ? sums.k / sums.mg : 0,
    "Ca:Mg": sums.mg > 0 ? sums.ca / sums.mg : 0,
    // Азот
    "NO3:NH4": sums.nh4 > 0 ? sums.no3 / sums.nh4 : 0,
    "N:K": sums.k > 0 ? sumN / sums.k : 0,
    "N:Ca": sums.ca > 0 ? sumN / sums.ca : 0,
    // P/S
    "N:P": sums.p > 0 ? sumN / sums.p : 0,
    "Ca:P": sums.p > 0 ? sums.ca / sums.p : 0,
    "N:S": sums.s > 0 ? sumN / sums.s : 0,
    // Микро
    "Fe:Mn": sums.mn > 0 ? sums.fe / sums.mn : 0,
    "Fe:Zn": sums.zn > 0 ? sums.fe / sums.zn : 0,
    "Mn:Zn": sums.zn > 0 ? sums.mn / sums.zn : 0,
    "Zn:Cu": sums.cu > 0 ? sums.zn / sums.cu : 0
  };
  const results = {};
  for (const [group, ratios] of Object.entries(ionRatios)) {
    results[group] = {};
    for (const [name, limits] of Object.entries(ratios)) {
      const value = ratioValues[name];
      const status = getRatioStatus(value, limits, name);
      results[group][name] = {
        value,
        status,
        limits,
        label: getRatioLabel(name)
      };
    }
  }
  return results;
}
function getIssuesAndRecommendations(ratios) {
  const issues = [];
  for (const [, data] of Object.entries(ratios)) {
    for (const [, info] of Object.entries(data)) {
      if (info.status === "critical" || info.status === "danger" || info.status === "warning") {
        const isLow = info.value < (info.limits.rec || info.limits.min);
        const warnKey = isLow ? info.limits.warnLowKey : info.limits.warnHighKey;
        const warnText = warnKey ? t(warnKey, "") : "";
        if (!warnText) continue;
        const level = info.status;
        issues.push({ level, text: `${info.label}: ${warnText}` });
      }
    }
  }
  return issues.slice(0, 5);
}
function renderDiagnosticsCard(ratios, selector) {
  const container = document.querySelector(selector);
  if (!container) return;
  const hasData = Object.values(ratios).some(
    (group) => Object.values(group).some((r) => r.value > 0)
  );
  if (!hasData) {
    container.innerHTML = `
            <div class="text-muted text-center py-3" style="font-size: 0.85rem;">
                <i class="bi bi-calculator me-1"></i>${t("diag_no_data", "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u0430\u043D\u0430\u043B\u0438\u0437\u0430")}
            </div>
        `;
    return;
  }
  let html = "";
  const RATIOS_IN_CARDS = ["K:N", "K:Ca", "K:Mg", "Ca:Mg", "NO3:NH4"];
  for (const groupKey of Object.keys(GROUP_META)) {
    const groupMeta = GROUP_META[groupKey];
    const groupData = ratios[groupKey];
    if (!groupData || !groupMeta) continue;
    const filteredEntries = Object.entries(groupData).filter(
      ([name]) => !RATIOS_IN_CARDS.includes(name)
    );
    if (filteredEntries.length === 0) continue;
    const groupTitle = t(groupMeta.titleKey, groupKey);
    html += `<div class="diag-group mb-2">
            <div class="diag-group-title text-${groupMeta.color}">
                <i class="bi ${groupMeta.icon} me-1"></i>${groupTitle}
            </div>
            <div class="diag-items">`;
    for (const [name, data] of filteredEntries) {
      const statusClass = `diag-${data.status}`;
      const valueText = data.value > 0 && isFinite(data.value) ? data.value >= 10 ? data.value.toFixed(1) : data.value.toFixed(2) : "\u2014";
      const rangeText = `${data.limits.min}\u2013${data.limits.max}`;
      const isLow = data.value < data.limits.min;
      const warnKey = isLow ? data.limits.warnLowKey : data.limits.warnHighKey;
      const warnText = warnKey ? t(warnKey, "") : "";
      const hasHandler = !!RATIO_NAME_TO_HANDLER[name];
      const editableClass = hasHandler ? "diag-editable" : "";
      html += `
            <div class="diag-item ${statusClass} ${editableClass}" data-ratio="${name}" data-value="${data.value}" data-warn="${warnText || ""}" title="${hasHandler ? t("diag_click_to_edit", "\u041A\u043B\u0438\u043A \u0434\u043B\u044F \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F") : warnText || ""}">
                <span class="diag-label">${name}</span>
                <span class="diag-value">${valueText}</span>
                <span class="diag-range">(${rangeText})</span>
            </div>`;
    }
    html += "</div></div>";
  }
  const issues = getIssuesAndRecommendations(ratios);
  if (issues.length > 0) {
    html += `<div class="diag-recommendations mt-2">
            <div class="diag-rec-title"><i class="bi bi-lightbulb me-1"></i>${t("diag_recommendations", "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438")}</div>
            <ul class="diag-rec-list mb-0">
                ${issues.map((i) => `<li class="diag-rec-${i.level}">${i.text}</li>`).join("")}
            </ul>
        </div>`;
  }
  container.innerHTML = html;
  container.querySelectorAll(".diag-item").forEach((item) => {
    item.addEventListener("click", function(e) {
      e.stopPropagation();
      const ratioName = this.dataset.ratio;
      const handlerKey = RATIO_NAME_TO_HANDLER[ratioName];
      if (handlerKey) {
        document.querySelectorAll(".diag-inline-input").forEach((el) => {
          if (el.parentNode) el.remove();
        });
        const valueSpan = this.querySelector(".diag-value");
        const currentValue = parseFloat(this.dataset.value) || 0;
        const input = document.createElement("input");
        input.type = "number";
        input.className = "diag-inline-input";
        input.value = currentValue >= 10 ? currentValue.toFixed(1) : currentValue.toFixed(2);
        input.step = "0.1";
        input.style.width = "50px";
        valueSpan.style.display = "none";
        this.insertBefore(input, valueSpan.nextSibling);
        input.focus();
        input.select();
        let applied = false;
        const applyChange = () => {
          if (applied) return;
          applied = true;
          const newValue = parseFloat(input.value);
          if (!isNaN(newValue) && newValue > 0 && newValue !== currentValue) {
            const controller = getController();
            if (controller && controller.model) {
              const handler = RATIO_HANDLERS[handlerKey];
              if (handler) {
                handler(controller.model, newValue);
              }
            }
          }
          if (input.parentNode) input.remove();
          valueSpan.style.display = "";
        };
        input.addEventListener("blur", applyChange);
        input.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") {
            ev.preventDefault();
            applyChange();
          } else if (ev.key === "Escape") {
            ev.preventDefault();
            applied = true;
            if (input.parentNode) input.remove();
            valueSpan.style.display = "";
          }
        });
        return;
      }
      const warn = this.dataset.warn;
      if (!warn) return;
      document.querySelectorAll(".diag-tooltip").forEach((el) => {
        if (el.parentNode) el.remove();
      });
      const tooltip = document.createElement("div");
      tooltip.className = "diag-tooltip";
      tooltip.textContent = warn;
      this.appendChild(tooltip);
      setTimeout(() => {
        tooltip.style.opacity = "0";
        setTimeout(() => {
          if (tooltip.parentNode) tooltip.remove();
        }, 200);
      }, 3e3);
      const removeOnClick = () => {
        if (tooltip.parentNode) tooltip.remove();
        document.removeEventListener("click", removeOnClick);
      };
      setTimeout(() => document.addEventListener("click", removeOnClick), 10);
    });
  });
}
function updateDiagStatusBadge(ratios, selector) {
  const badge = document.querySelector(selector);
  if (!badge) return;
  let good = 0, warning = 0, danger = 0, critical = 0;
  for (const groupData of Object.values(ratios)) {
    for (const info of Object.values(groupData)) {
      if (info.value === 0 || !isFinite(info.value)) continue;
      switch (info.status) {
        case "good":
          good++;
          break;
        case "warning":
          warning++;
          break;
        case "danger":
          danger++;
          break;
        case "critical":
          critical++;
          break;
      }
    }
  }
  const total = good + warning + danger + critical;
  let html = "";
  if (total === 0) {
    html = '<span class="text-muted">\u2014</span>';
  } else if (critical > 0 || danger > 0) {
    html = `<span class="badge bg-danger" title="${t("diag_status_danger", "\u041F\u0440\u043E\u0431\u043B\u0435\u043C")}: ${critical + danger}">${critical + danger}/${total}</span>`;
  } else if (warning > 0) {
    html = `<span class="badge bg-warning text-dark" title="${t("diag_status_warning", "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0439")}: ${warning}">${warning}/${total}</span>`;
  } else {
    html = `<span class="badge bg-success" title="${t("diag_status_good", "\u0412\u0441\u0451 \u0432 \u043D\u043E\u0440\u043C\u0435")}">${good}/${total}</span>`;
  }
  badge.innerHTML = html;
  const toolbarBadge = document.querySelector("#diag-status-badge");
  if (toolbarBadge) {
    const total2 = good + warning + danger + critical;
    toolbarBadge.classList.remove("bg-success", "bg-warning", "bg-danger", "bg-secondary");
    if (total2 === 0) {
      toolbarBadge.classList.add("bg-secondary");
      toolbarBadge.textContent = "\u2014";
    } else if (critical > 0 || danger > 0) {
      toolbarBadge.classList.add("bg-danger");
      toolbarBadge.textContent = String(critical + danger);
    } else if (warning > 0) {
      toolbarBadge.classList.add("bg-warning");
      toolbarBadge.textContent = String(warning);
    } else {
      toolbarBadge.classList.add("bg-success");
      toolbarBadge.textContent = String(good);
    }
  }
}

// app/calc/static/calc/v2/js/solubilityHighlight.js
var SOLUBILITY_LIMITS = {
  gl_cano3: 1290,
  // Ca(NO3)2·4H2O
  gl_kno3: 380,
  // KNO3
  gl_nh4no3: 2110,
  // NH4NO3
  gl_mgso4: 710,
  // MgSO4·7H2O
  gl_kh2po4: 226,
  // KH2PO4
  gl_k2so4: 120,
  // K2SO4
  gl_mgno3: 720,
  // Mg(NO3)2·6H2O
  gl_cacl2: 745,
  // CaCl2·2H2O
  // Микро (очень высокая растворимость, обычно не критично)
  gl_fe: 2e3,
  gl_fe_2: 2e3,
  gl_fe_3: 2e3,
  gl_mn: 1e3,
  gl_b: 50,
  // Борная кислота ~50 г/л при 25°C
  gl_zn: 1e3,
  gl_cu: 1e3,
  gl_mo: 1e3,
  gl_co: 1e3,
  gl_si: 500,
  gl_cmplx: 500
};
var WARNING_THRESHOLD = 0.8;
var DANGER_THRESHOLD = 1;
function getSolubilityClass(fieldName, value) {
  const limit = SOLUBILITY_LIMITS[fieldName];
  if (!limit || !value || value <= 0) return "";
  const ratio = value / limit;
  if (ratio >= DANGER_THRESHOLD) {
    return "solubility-danger";
  } else if (ratio >= WARNING_THRESHOLD) {
    return "solubility-warning";
  }
  return "";
}
function updateSolubilityHighlights(model) {
  for (const fieldName of Object.keys(SOLUBILITY_LIMITS)) {
    const value = model[fieldName];
    const input = document.querySelector(`input[data-field="${fieldName}"]`);
    if (!input) continue;
    input.classList.remove("solubility-warning", "solubility-danger");
    const cssClass = getSolubilityClass(fieldName, value);
    if (cssClass) {
      input.classList.add(cssClass);
    }
    const limit = SOLUBILITY_LIMITS[fieldName];
    if (limit && value > 0) {
      const percent = Math.round(value / limit * 100);
      input.title = `${value} \u0433/\u043B \u0438\u0437 ${limit} \u0433/\u043B (${percent}% \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0438\u043C\u043E\u0441\u0442\u0438 \u043F\u0440\u0438 25\xB0C)`;
    } else {
      input.title = "";
    }
  }
}
function initSolubilityHighlight() {
  if (!document.getElementById("solubility-styles")) {
    const style = document.createElement("style");
    style.id = "solubility-styles";
    style.textContent = `
            input.solubility-warning {
                background-color: #fff3cd !important;
                border-color: #ffc107 !important;
            }
            input.solubility-danger {
                background-color: #f8d7da !important;
                border-color: #dc3545 !important;
            }
            input.solubility-warning:focus {
                box-shadow: 0 0 0 0.2rem rgba(255, 193, 7, 0.25) !important;
            }
            input.solubility-danger:focus {
                box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25) !important;
            }
        `;
    document.head.appendChild(style);
  }
}

// app/calc/static/calc/v2/js/model/calculations/micro.js
init_utils();
function calc_ppm_from_complex(g_micro_complex, complex_percent, micro_litres = 1e3, litres = 1) {
  if (!g_micro_complex || !complex_percent || !micro_litres || !litres) return 0;
  return g_micro_complex * complex_percent * 1e4 / micro_litres / litres;
}
function calc_ppm_from_grams(grams, percent, micro_litres = 1e3, litres = 1) {
  if (percent === 0 || micro_litres === 0 || litres === 0) return 0;
  return grams * percent * 1e4 / micro_litres / litres;
}
function calc_micro_ppm_by_mode(model) {
  const mode = model.micro_calc_mode || "u";
  const micro_litres = model.micro_litres || 1e3;
  const litres = model.litres || 1;
  const g_complex = model.g_micro_complex || 0;
  const fe_from_salts = calc_ppm_from_grams(model.gfe || 0, model.dfe || 0, micro_litres, litres) + calc_ppm_from_grams(model.gfe_2 || 0, model.dfe_2 || 0, micro_litres, litres) + calc_ppm_from_grams(model.gfe_3 || 0, model.dfe_3 || 0, micro_litres, litres);
  const mn_from_salts = calc_ppm_from_grams(model.gmn || 0, model.dmn || 0, micro_litres, litres);
  const b_from_salts = calc_ppm_from_grams(model.gb || 0, model.db || 0, micro_litres, litres);
  const zn_from_salts = calc_ppm_from_grams(model.gzn || 0, model.dzn || 0, micro_litres, litres);
  const cu_from_salts = calc_ppm_from_grams(model.gcu || 0, model.dcu || 0, micro_litres, litres);
  const mo_from_salts = calc_ppm_from_grams(model.gmo || 0, model.dmo || 0, micro_litres, litres);
  const co_from_salts = calc_ppm_from_grams(model.gco || 0, model.dco || 0, micro_litres, litres);
  const si_from_salts = calc_ppm_from_grams(model.gsi || 0, model.dsi || 0, micro_litres, litres);
  const fe_from_complex = calc_ppm_from_complex(g_complex, model.complex_fe || 0, micro_litres, litres);
  const mn_from_complex = calc_ppm_from_complex(g_complex, model.complex_mn || 0, micro_litres, litres);
  const b_from_complex = calc_ppm_from_complex(g_complex, model.complex_b || 0, micro_litres, litres);
  const zn_from_complex = calc_ppm_from_complex(g_complex, model.complex_zn || 0, micro_litres, litres);
  const cu_from_complex = calc_ppm_from_complex(g_complex, model.complex_cu || 0, micro_litres, litres);
  const mo_from_complex = calc_ppm_from_complex(g_complex, model.complex_mo || 0, micro_litres, litres);
  const co_from_complex = calc_ppm_from_complex(g_complex, model.complex_co || 0, micro_litres, litres);
  const si_from_complex = calc_ppm_from_complex(g_complex, model.complex_si || 0, micro_litres, litres);
  if (mode === "u") {
    return {
      fe: fe_from_salts,
      mn: mn_from_salts,
      b: b_from_salts,
      zn: zn_from_salts,
      cu: cu_from_salts,
      mo: mo_from_salts,
      co: co_from_salts,
      si: si_from_salts
    };
  } else if (mode === "b") {
    return {
      fe: fe_from_complex,
      mn: mn_from_complex,
      b: b_from_complex,
      zn: zn_from_complex,
      cu: cu_from_complex,
      mo: mo_from_complex,
      co: co_from_complex,
      si: si_from_complex
    };
  } else {
    return {
      fe: fe_from_salts + fe_from_complex,
      mn: mn_from_salts + mn_from_complex,
      b: b_from_salts + b_from_complex,
      zn: zn_from_salts + zn_from_complex,
      cu: cu_from_salts + cu_from_complex,
      mo: mo_from_salts + mo_from_complex,
      co: co_from_salts + co_from_complex,
      si: si_from_salts + si_from_complex
    };
  }
}

// app/calc/static/calc/v2/js/ui/Controller.js
init_microSources();

// app/calc/static/calc/v2/js/ohpg-changes.js
var TRACKED_FIELDS = [
  // Основные параметры
  "ec",
  "litres",
  // PPM макроэлементов
  "no3",
  "nh4",
  "p",
  "k",
  "ca",
  "mg",
  "s",
  "cl",
  // Граммы солей
  "g_cano3",
  "g_kno3",
  "g_nh4no3",
  "g_mgno3",
  "g_mgso4",
  "g_kh2po4",
  "g_k2so4",
  "g_cacl2",
  // Проценты солей
  "cano3_ca",
  "cano3_no3",
  "cano3_nh4",
  "kno3_k",
  "kno3_no3",
  "nh4no3_nh4",
  "nh4no3_no3",
  "mgso4_mg",
  "mgso4_s",
  "kh2po4_k",
  "kh2po4_p",
  "k2so4_k",
  "k2so4_s",
  "mgno3_mg",
  "mgno3_no3",
  "cacl2_ca",
  "cacl2_cl",
  // Кислоты
  "hno3_grams",
  "hno3_concentration",
  "h3po4_grams",
  "h3po4_concentration",
  "h2so4_grams",
  "h2so4_concentration",
  // Вода
  "water_ca_percent",
  "water_cao_percent",
  "water_mg_percent",
  "water_mgo_percent",
  "water_s_percent",
  "water_so3_percent",
  "water_k_percent",
  "water_k2o_percent",
  "water_p_percent",
  "water_p2o5_percent",
  "water_fe_percent",
  "water_fe2o3_percent",
  // Микроэлементы
  "gfe",
  "gfe_2",
  "gfe_3",
  "gmn",
  "gb",
  "gzn",
  "gcu",
  "gmo",
  "gco",
  "gsi",
  "dfe",
  "dfe_2",
  "dfe_3",
  "dmn",
  "db",
  "dzn",
  "dcu",
  "dmo",
  "dco",
  "dsi",
  // Комплекс микро
  "g_micro_complex",
  "complex_fe",
  "complex_mn",
  "complex_b",
  "complex_zn",
  "complex_cu",
  "complex_mo",
  "complex_co",
  "complex_si",
  // Настройки профиля
  "profile_name",
  "notes",
  // Фикс режим концентратов
  "conc_fix_ab",
  "conc_fix_micro",
  // Тары концентратов
  "taml",
  "tbml",
  "v3"
];
var _savedSnapshot = {};
var _getController2 = null;
function setGetController(fn) {
  _getController2 = fn;
}
function getController2() {
  return _getController2 ? _getController2() : window.hpgController;
}
function saveSnapshot() {
  const ctrl = getController2();
  const model = ctrl?.model;
  if (!model) return;
  _savedSnapshot = {};
  for (const field of TRACKED_FIELDS) {
    const val = model[field];
    _savedSnapshot[field] = val !== void 0 ? val : null;
  }
  updateChangesUI();
}
function countChanges() {
  const ctrl = getController2();
  const model = ctrl?.model;
  if (!model || Object.keys(_savedSnapshot).length === 0) {
    return 0;
  }
  let count = 0;
  const changedFields = [];
  for (const field of TRACKED_FIELDS) {
    const currentVal = model[field];
    const savedVal = _savedSnapshot[field];
    const curr = normalizeValue(currentVal);
    const saved = normalizeValue(savedVal);
    if (curr !== saved) {
      count++;
      changedFields.push({ field, curr, saved });
    }
  }
  return count;
}
function normalizeValue(val) {
  if (val === void 0 || val === null || val === "") return null;
  if (typeof val === "number") {
    return Math.round(val * 1e4) / 1e4;
  }
  if (typeof val === "string") {
    const num = parseFloat(val);
    if (!isNaN(num)) {
      return Math.round(num * 1e4) / 1e4;
    }
  }
  return val;
}
function updateChangesUI() {
  const btn = document.getElementById("quick-save-btn");
  const badge = document.getElementById("changes-badge");
  if (!btn) {
    return;
  }
  const changes = countChanges();
  if (changes > 0) {
    btn.classList.add("has-changes");
    if (badge) {
      badge.textContent = changes > 99 ? "99+" : changes;
      badge.classList.remove("d-none");
    }
    btn.title = `\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C (${changes} \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439)`;
  } else {
    btn.classList.remove("has-changes");
    if (badge) {
      badge.classList.add("d-none");
    }
    btn.title = "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C";
  }
}
function initChangesTracker() {
  setTimeout(() => {
    saveSnapshot();
  }, 500);
}
function onProfileSaved() {
  saveSnapshot();
}

// app/calc/static/calc/v2/js/ohpg-units.js
function getUnits() {
  return [t("unit_ppm"), t("unit_mmol"), t("unit_meq")];
}
function getMicroUnits() {
  return [t("unit_ppb"), "ppm", t("unit_umol")];
}
var UNITS = ["PPM", "\u043C\u043C\u043E\u043B\u044C", "\u043C\u044D\u043A\u0432"];
var MICRO_UNITS = ["ppb", "ppm", "\xB5\u043C\u043E\u043B\u044C"];
var UNIT_ELEMENTS_DATA = {
  // Макро
  n: { mass: 14.007, valence: 0 },
  no3: { mass: 14.007, valence: 1 },
  nh4: { mass: 14.007, valence: 1 },
  p: { mass: 30.974, valence: 1 },
  k: { mass: 39.098, valence: 1 },
  ca: { mass: 40.078, valence: 2 },
  mg: { mass: 24.305, valence: 2 },
  s: { mass: 32.06, valence: 2 },
  cl: { mass: 35.45, valence: 1 },
  // Микро
  fe: { mass: 55.845, valence: 0 },
  mn: { mass: 54.938, valence: 0 },
  b: { mass: 10.811, valence: 0 },
  zn: { mass: 65.38, valence: 0 },
  cu: { mass: 63.546, valence: 0 },
  mo: { mass: 95.94, valence: 0 },
  co: { mass: 58.933, valence: 0 },
  si: { mass: 28.086, valence: 0 }
};
var currentUnitIndex = 0;
var currentMicroUnitIndex = 0;
var _getController3 = null;
function setGetController2(fn) {
  _getController3 = fn;
}
function getController3() {
  return _getController3 ? _getController3() : window.hpgController;
}
function getCurrentUnitIndex() {
  return currentUnitIndex;
}
function getCurrentMicroUnitIndex() {
  return currentMicroUnitIndex;
}
function updateUnitsDisplay() {
  const toggleUnitsBtn = document.getElementById("toggle-units");
  if (!toggleUnitsBtn) return;
  const units = getUnits();
  toggleUnitsBtn.textContent = units[currentUnitIndex];
  toggleUnitsBtn.classList.toggle("active", currentUnitIndex > 0);
  document.querySelectorAll(".unit-label").forEach((el) => {
    el.textContent = units[currentUnitIndex];
  });
  const ctrl = getController3();
  if (!ctrl || !ctrl.model) return;
  document.querySelectorAll("[data-unit-convertible]").forEach((el) => {
    const baseField = el.dataset.baseField;
    if (!baseField) return;
    const ppm = ctrl.model[baseField] || 0;
    const data = UNIT_ELEMENTS_DATA[baseField];
    if (!data) return;
    let value;
    let precision = 2;
    if (currentUnitIndex === 0) {
      value = ppm;
    } else if (currentUnitIndex === 1) {
      value = ppm / data.mass;
      precision = 3;
    } else {
      value = data.valence > 0 ? ppm / data.mass * data.valence : ppm / data.mass;
      precision = 3;
    }
    if (el.tagName === "INPUT") {
      if (document.activeElement !== el) {
        el.value = value.toFixed(precision);
      }
    } else {
      el.textContent = value.toFixed(precision);
    }
  });
  updateMicroUnitsDisplay();
}
function toggleUnits() {
  currentUnitIndex = (currentUnitIndex + 1) % UNITS.length;
  localStorage.setItem("hpg_unit_index", currentUnitIndex);
  updateUnitsDisplay();
}
function updateMicroUnitsDisplay() {
  const microBtn = document.getElementById("toggle-micro-units");
  const microLabel = document.getElementById("micro-unit-label");
  const microUnits = getMicroUnits();
  if (microBtn) microBtn.textContent = microUnits[currentMicroUnitIndex];
  if (microLabel) microLabel.textContent = `(${microUnits[currentMicroUnitIndex]})`;
  const ctrl = getController3();
  if (!ctrl || !ctrl.model) return;
  const microFields = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
  microFields.forEach((field) => {
    const el = document.querySelector(`[data-field="${field}"]`);
    if (!el) return;
    const ppm = ctrl.model[field] || 0;
    const data = UNIT_ELEMENTS_DATA[field];
    if (!data) return;
    let value;
    let precision = 2;
    if (currentMicroUnitIndex === 0) {
      value = ppm * 1e3;
      precision = 0;
    } else if (currentMicroUnitIndex === 1) {
      value = ppm;
      precision = 2;
    } else {
      value = ppm / data.mass;
      precision = 3;
    }
    if (el.tagName === "INPUT") {
      if (document.activeElement !== el) {
        el.value = value.toFixed(precision);
      }
    } else {
      el.textContent = value.toFixed(precision);
    }
  });
}
function toggleMicroUnits() {
  currentMicroUnitIndex = (currentMicroUnitIndex + 1) % MICRO_UNITS.length;
  localStorage.setItem("hpg_micro_unit_index", currentMicroUnitIndex);
  updateMicroUnitsDisplay();
}
function initUnits() {
  currentUnitIndex = parseInt(localStorage.getItem("hpg_unit_index") || "0");
  currentMicroUnitIndex = parseInt(localStorage.getItem("hpg_micro_unit_index") || "0");
  const units = getUnits();
  const microUnits = getMicroUnits();
  const toggleUnitsBtn = document.getElementById("toggle-units");
  if (toggleUnitsBtn) {
    toggleUnitsBtn.addEventListener("click", toggleUnits);
    toggleUnitsBtn.textContent = units[currentUnitIndex];
  }
  const toggleMicroUnitsBtn = document.getElementById("toggle-micro-units");
  if (toggleMicroUnitsBtn) {
    toggleMicroUnitsBtn.addEventListener("click", toggleMicroUnits);
    toggleMicroUnitsBtn.textContent = microUnits[currentMicroUnitIndex];
  }
  const microLabelInit = document.getElementById("micro-unit-label");
  if (microLabelInit) {
    microLabelInit.textContent = `(${microUnits[currentMicroUnitIndex]})`;
  }
  window.updateUnitsDisplay = updateUnitsDisplay;
  window.updateMicroUnitsDisplay = updateMicroUnitsDisplay;
  window.getCurrentUnitIndex = getCurrentUnitIndex;
  window.getCurrentMicroUnitIndex = getCurrentMicroUnitIndex;
  console.log("[ohpg-units] \u0415\u0434\u0438\u043D\u0438\u0446\u044B \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u044B");
  setTimeout(() => {
    updateUnitsDisplay();
    updateMicroUnitsDisplay();
  }, 100);
}

// app/calc/static/calc/v2/js/ui/Controller.js
init_microSaltTypes2();

// app/calc/static/calc/v2/js/model/calculations/microComposition.js
init_microSaltTypes();
function calcActualPct(elName, sources) {
  let totalWeight = 0, weightedSum = 0;
  for (const src of sources || []) {
    const g = src.grams || 0;
    if (g <= 0) continue;
    const weight = g / (src.tara || 1e3);
    const aPct = src.percent || 0;
    totalWeight += weight;
    weightedSum += weight * aPct;
  }
  return totalWeight > 0 ? weightedSum / totalWeight : 0;
}
function _saltsCompositionParts(actualPct, ppmSalts) {
  const sym = { fe: "Fe", mn: "Mn", b: "B", zn: "Zn", cu: "Cu", mo: "Mo", co: "Co", si: "Si" };
  const dec = { fe: 1, mn: 1, b: 1, zn: 1, cu: 2, mo: 2, co: 2, si: 1 };
  let totalSaltPerL = 0;
  for (const elName of MICRO_ELEMENTS) {
    const ppm = ppmSalts[elName];
    const pct = actualPct[elName];
    if (ppm > 0 && pct > 0) totalSaltPerL += ppm * 0.1 / pct;
  }
  if (totalSaltPerL <= 0) return [];
  const parts = [];
  for (const elName of MICRO_ELEMENTS) {
    const ppm = ppmSalts[elName];
    const pct = actualPct[elName];
    if (ppm > 0 && pct > 0) {
      parts.push(`${sym[elName]}=${(ppm * 1e-3 / totalSaltPerL * 100).toFixed(dec[elName])}%`);
    }
  }
  return parts;
}
function _complexCompositionParts(model) {
  const sym = { fe: "Fe", mn: "Mn", b: "B", zn: "Zn", cu: "Cu", mo: "Mo", co: "Co", si: "Si" };
  const dec = { fe: 1, mn: 1, b: 1, zn: 1, cu: 2, mo: 2, co: 2, si: 1 };
  const keys = {
    fe: "complex_fe",
    mn: "complex_mn",
    b: "complex_b",
    zn: "complex_zn",
    cu: "complex_cu",
    mo: "complex_mo",
    co: "complex_co",
    si: "complex_si"
  };
  const parts = [];
  for (const elName of MICRO_ELEMENTS) {
    const v = model[keys[elName]] || 0;
    if (v > 0) parts.push(`${sym[elName]}=${v.toFixed(dec[elName])}%`);
  }
  return parts;
}
function calcMicroCompositionLines(model) {
  const mode = model.micro_calc_mode || "u";
  const sources = model.micro_sources || {};
  const actualPct = {};
  for (const elName of MICRO_ELEMENTS) {
    actualPct[elName] = calcActualPct(elName, sources[elName]);
  }
  if (mode === "b") {
    return [{ label: "", parts: _complexCompositionParts(model) }];
  }
  if (mode === "ub") {
    const gComplex = model.g_micro_complex || 0;
    const microLitres = model.micro_litres || 1e3;
    const litres = model.litres || 1;
    const ppmFromComplex = {};
    for (const elName of MICRO_ELEMENTS) ppmFromComplex[elName] = 0;
    if (gComplex > 0 && microLitres > 0 && litres > 0) {
      const cpct = {
        fe: model.complex_fe || 0,
        mn: model.complex_mn || 0,
        b: model.complex_b || 0,
        zn: model.complex_zn || 0,
        cu: model.complex_cu || 0,
        mo: model.complex_mo || 0,
        co: model.complex_co || 0,
        si: model.complex_si || 0
      };
      for (const elName of MICRO_ELEMENTS) {
        ppmFromComplex[elName] = cpct[elName] * gComplex * 1e4 / microLitres / litres;
      }
    }
    const ppmSalts2 = {};
    const ppmTotals = {
      fe: model.fe || 0,
      mn: model.mn || 0,
      b: model.b || 0,
      zn: model.zn || 0,
      cu: model.cu || 0,
      mo: model.mo || 0,
      co: model.co || 0,
      si: model.si || 0
    };
    for (const elName of MICRO_ELEMENTS) {
      ppmSalts2[elName] = Math.max(0, ppmTotals[elName] - ppmFromComplex[elName]);
    }
    return [
      { label: "\u0421\u043E\u043B\u0438", parts: _saltsCompositionParts(actualPct, ppmSalts2) },
      { label: "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441", parts: _complexCompositionParts(model) }
    ];
  }
  const ppmSalts = {
    fe: model.fe || 0,
    mn: model.mn || 0,
    b: model.b || 0,
    zn: model.zn || 0,
    cu: model.cu || 0,
    mo: model.mo || 0,
    co: model.co || 0,
    si: model.si || 0
  };
  return [{ label: "", parts: _saltsCompositionParts(actualPct, ppmSalts) }];
}
function calcMicroComposition(model) {
  const mode = model.micro_calc_mode || "u";
  const ppmVals = {
    fe: model.fe || 0,
    mn: model.mn || 0,
    b: model.b || 0,
    zn: model.zn || 0,
    cu: model.cu || 0,
    mo: model.mo || 0,
    co: model.co || 0,
    si: model.si || 0
  };
  const sym = { fe: "Fe", mn: "Mn", b: "B", zn: "Zn", cu: "Cu", mo: "Mo", co: "Co", si: "Si" };
  const dec = { fe: 1, mn: 1, b: 1, zn: 1, cu: 2, mo: 2, co: 2, si: 1 };
  if (mode === "b") {
    const parts2 = [];
    const keys = {
      fe: "complex_fe",
      mn: "complex_mn",
      b: "complex_b",
      zn: "complex_zn",
      cu: "complex_cu",
      mo: "complex_mo",
      co: "complex_co",
      si: "complex_si"
    };
    for (const elName of MICRO_ELEMENTS) {
      const v = model[keys[elName]] || 0;
      if (v > 0) parts2.push(`${sym[elName]}=${v.toFixed(dec[elName])}%`);
    }
    return parts2;
  }
  const sources = model.micro_sources || {};
  const actualPct = {};
  for (const elName of MICRO_ELEMENTS) {
    actualPct[elName] = calcActualPct(elName, sources[elName]);
  }
  const ppmFromComplex = {};
  let complexGramsPerL = 0;
  for (const elName of MICRO_ELEMENTS) ppmFromComplex[elName] = 0;
  if (mode === "ub") {
    const gComplex = model.g_micro_complex || 0;
    const microLitres = model.micro_litres || 1e3;
    const litres = model.litres || 1;
    if (gComplex > 0 && microLitres > 0 && litres > 0) {
      complexGramsPerL = gComplex * 1e3 / microLitres / litres;
      const cpct = {
        fe: model.complex_fe || 0,
        mn: model.complex_mn || 0,
        b: model.complex_b || 0,
        zn: model.complex_zn || 0,
        cu: model.complex_cu || 0,
        mo: model.complex_mo || 0,
        co: model.complex_co || 0,
        si: model.complex_si || 0
      };
      for (const elName of MICRO_ELEMENTS) {
        ppmFromComplex[elName] = cpct[elName] * gComplex * 1e4 / microLitres / litres;
      }
    }
  }
  let totalSaltPerL = complexGramsPerL;
  for (const elName of MICRO_ELEMENTS) {
    const ppmSalts = ppmVals[elName] - ppmFromComplex[elName];
    const pct = actualPct[elName];
    if (ppmSalts > 0 && pct > 0) totalSaltPerL += ppmSalts * 0.1 / pct;
  }
  if (totalSaltPerL <= 0) return [];
  const parts = [];
  for (const elName of MICRO_ELEMENTS) {
    const ppm = ppmVals[elName];
    if (ppm > 0) {
      const blendPct = ppm * 1e-3 / totalSaltPerL * 100;
      parts.push(`${sym[elName]}=${blendPct.toFixed(dec[elName])}%`);
    }
  }
  return parts;
}

// app/calc/static/calc/v2/js/ui/Controller.js
var MICRO_FIELDS2 = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
var DOMBinder = class {
  constructor(model) {
    this.model = model;
    this._elements = /* @__PURE__ */ new Map();
    this._initialized = false;
  }
  /**
   * Инициализация - сканируем DOM один раз
   */
  init() {
    if (this._initialized) return;
    document.querySelectorAll("[data-field]").forEach((el) => {
      const field = el.dataset.field;
      if (field) {
        if (!this._elements.has(field)) this._elements.set(field, []);
        this._elements.get(field).push(el);
      }
    });
    this._initialized = true;
    console.log(`[DOMBinder] \u041D\u0430\u0439\u0434\u0435\u043D\u043E ${this._elements.size} \u043F\u043E\u043B\u0435\u0439`);
    console.log(
      "[DOMBinder] cation_sum:",
      this._elements.has("cation_sum"),
      "anion_sum:",
      this._elements.has("anion_sum")
    );
  }
  /**
   * Обновить все элементы из модели
   */
  updateAll() {
    if (!this._initialized) this.init();
    for (const [field, els] of this._elements) {
      for (const el of els) {
        this._updateElement(el, field);
      }
    }
  }
  /**
   * Обновить конкретное поле
   */
  update(field) {
    const els = this._elements.get(field);
    if (els) els.forEach((el) => this._updateElement(el, field));
  }
  _updateElement(el, field) {
    let value = this.model[field];
    if (value === void 0) return;
    const rawPrecision = parseInt(el.dataset.precision);
    let precision = isNaN(rawPrecision) ? 2 : rawPrecision;
    if (MICRO_FIELDS2.includes(field) && typeof value === "number") {
      const microUnitIndex = getCurrentMicroUnitIndex();
      const data = UNIT_ELEMENTS_DATA[field];
      if (data) {
        if (microUnitIndex === 0) {
          value = value * 1e3;
          precision = 0;
        } else if (microUnitIndex === 1) {
          precision = 2;
        } else {
          value = value / data.mass;
          precision = 3;
        }
      }
    }
    if (el.tagName === "INPUT" && el.dataset.autoUnit === "grams" && typeof value === "number") {
      if (document.activeElement !== el) {
        const isMg = value > 0 && value < 1;
        const displayValue = isMg ? (value * 1e3).toFixed(1) : value.toFixed(precision);
        if (el.value !== displayValue) el.value = displayValue;
        el.dataset.currentUnit = isMg ? "mg" : "g";
        el.step = isMg ? "1" : "0.01";
      }
      const label = el.nextElementSibling;
      if (label && label.classList.contains("grams-unit-label")) {
        const isMgLabel = value > 0 && value < 1;
        label.textContent = isMgLabel ? "\u043C\u0433" : "\u0433";
      }
      el.classList.toggle("negative-value", value < 0);
      return;
    }
    const formatted = typeof value === "number" ? value.toFixed(precision) : String(value);
    if (el.tagName === "INPUT") {
      if (document.activeElement !== el && el.value !== formatted) {
        el.value = formatted;
      }
    } else {
      if (el.textContent !== formatted) {
        el.textContent = formatted;
      }
    }
    const originalValue = this.model[field];
    el.classList.toggle("negative-value", typeof originalValue === "number" && originalValue < 0);
  }
  _round(v, d) {
    const factor = Math.pow(10, d);
    return Math.round(v * factor) / factor;
  }
};
var ComputedValues = class {
  constructor(model) {
    this.model = model;
    this._elements = /* @__PURE__ */ new Map();
  }
  /**
   * Регистрация вычисляемого значения
   * Поддерживает несколько элементов с одним data-computed (напр. скрытый/видимый span)
   */
  register(name, calcFn, precision = 2) {
    const els = Array.from(document.querySelectorAll(`[data-computed="${name}"]`));
    if (els.length > 0) {
      this._elements.set(name, { els, calcFn, precision });
    }
  }
  /**
   * Инициализация стандартных вычисляемых полей
   */
  init() {
    const m = this.model;
    const sum = (fields) => fields.reduce((s, f) => s + (m[f] || 0), 0);
    const scaleA = () => (m.conc_target_litres_a || m.litres || 1) / (m.litres || 1);
    const scaleB = () => (m.conc_target_litres_b || m.litres || 1) / (m.litres || 1);
    const scaleMicro = () => (m.conc_micro_volume || 1e3) / (m.litres || 1);
    this.register("waterA", () => (m.taml || 1e3) - sum(["ml_cano3", "ml_kno3", "ml_nh4no3", "ml_mgno3", "ml_cacl2"]) * scaleA(), 0);
    this.register("waterB", () => {
      const saltsVol = sum(["ml_mgso4", "ml_kh2po4", "ml_k2so4"]) * scaleB();
      return (m.tbml || 1e3) - saltsVol;
    }, 0);
    this.register("waterC", () => {
      const microMode = m.micro_calc_mode || "u";
      if (microMode === "b") {
        return m.v3 || 1e3;
      }
      return (m.v3 || 1e3) - sum(["ml_fe", "ml_fe_2", "ml_fe_3", "ml_mn", "ml_b", "ml_zn", "ml_cu", "ml_mo", "ml_co", "ml_si"]) * scaleMicro();
    }, 0);
    this.register("perLiterA", () => (m.taml || 1e3) / (m.conc_target_litres_a || m.litres || 1), 1);
    this.register("perLiterB", () => (m.tbml || 1e3) / (m.conc_target_litres_b || m.litres || 1), 1);
    this.register("perLiterC", () => (m.v3 || 1e3) / (m.conc_micro_volume || 1e3), 1);
    this.register("totalMicroMl", () => sum(["ml_fe", "ml_fe_2", "ml_fe_3", "ml_mn", "ml_b", "ml_zn", "ml_cu", "ml_mo", "ml_co", "ml_si"]) * scaleMicro(), 1);
    this.register("gmsumScaled", () => (m.gmsum || 0) * scaleB(), 3);
    this.register("microGramsTotal", () => {
      const microMode = m.micro_calc_mode || "u";
      const litres = m.litres || 1;
      if (microMode === "b") {
        return (m.g_micro_complex || 0) * litres;
      }
      return ((m.gmsum || 0) + (m.g_micro_complex || 0)) * litres;
    }, 2);
    this.register("microMlTotal", () => {
      return m.v3 || 1e3;
    }, 0);
    this.register("microMlForB", () => {
      const targetB = m.conc_target_litres_b || m.litres || 1;
      const targetMicro = m.conc_micro_volume || 1e3;
      return (m.v3 || 1e3) * targetB / targetMicro;
    }, 0);
    this.register("microGramsForB", () => {
      const microMode = m.micro_calc_mode || "u";
      const targetB = m.conc_target_litres_b || m.litres || 1;
      const microLitres = m.conc_micro_volume || 1e3;
      const microVolume = m.conc_micro_volume || 1e3;
      if (microMode === "b") {
        return (m.g_micro_complex || 0) * microLitres * targetB / microVolume;
      }
      return ((m.gmsum || 0) + (m.g_micro_complex || 0)) * microLitres * targetB / microVolume;
    }, 2);
    this.register("totalADryGrams", () => {
      return sum(["conc_g_cano3", "conc_g_kno3", "conc_g_nh4no3", "conc_g_mgno3", "conc_g_cacl2"]);
    }, 2);
    this.register("totalAGrams", () => {
      return sum(["conc_gg_cano3", "conc_gg_kno3", "conc_gg_nh4no3", "conc_gg_mgno3", "conc_gg_cacl2"]);
    }, 2);
    this.register("totalAMl", () => {
      return sum(["conc_ml_cano3", "conc_ml_kno3", "conc_ml_nh4no3", "conc_ml_mgno3", "conc_ml_cacl2"]);
    }, 2);
    this.register("totalBDryGrams", () => {
      const saltsDry = sum(["conc_g_mgso4", "conc_g_kh2po4", "conc_g_k2so4"]);
      if ((m.v3 || 0) <= 0) return saltsDry;
      const targetB = m.conc_target_litres_b || m.litres || 1;
      const microLitres = m.conc_micro_volume || 1e3;
      const microVolume = m.conc_micro_volume || 1e3;
      const microMode = m.micro_calc_mode || "u";
      const microDry = microMode === "b" ? (m.g_micro_complex || 0) * microLitres * targetB / microVolume : ((m.gmsum || 0) + (m.g_micro_complex || 0)) * microLitres * targetB / microVolume;
      return saltsDry + microDry;
    }, 2);
    this.register("totalBGrams", () => {
      const saltsGrams = sum(["conc_gg_mgso4", "conc_gg_kh2po4", "conc_gg_k2so4"]);
      const microGrams = (m.v3 || 0) > 0 ? m.conc_gg_micro_complex || 0 : 0;
      return saltsGrams + microGrams;
    }, 2);
    this.register("totalBMl", () => {
      const saltsMl = sum(["conc_ml_mgso4", "conc_ml_kh2po4", "conc_ml_k2so4"]);
      const microMl = (m.v3 || 0) > 0 ? m.conc_ml_micro_complex || 0 : 0;
      return saltsMl + microMl;
    }, 2);
    this.register("microInBVisible", () => (m.v3 || 0) > 0 ? 1 : 0, 0);
    this.register("totalConcA", () => sum(["conc_g_cano3", "conc_g_kno3", "conc_g_nh4no3", "conc_g_mgno3", "conc_g_cacl2"]), 2);
    this.register("totalConcBSalts", () => sum(["conc_g_mgso4", "conc_g_kh2po4", "conc_g_k2so4"]), 2);
    this.register("totalConcMacro", () => {
      const a = sum(["conc_g_cano3", "conc_g_kno3", "conc_g_nh4no3", "conc_g_mgno3", "conc_g_cacl2"]);
      const b = sum(["conc_g_mgso4", "conc_g_kh2po4", "conc_g_k2so4"]);
      return a + b;
    }, 2);
    this.register("totalConcMicro", () => {
      const microMode = m.micro_calc_mode || "u";
      const targetB = m.conc_target_litres_b || m.litres || 1;
      const microLitres = m.conc_micro_volume || 1e3;
      const microVolume = m.conc_micro_volume || 1e3;
      if (microMode === "b") return (m.g_micro_complex || 0) * microLitres * targetB / microVolume;
      return ((m.gmsum || 0) + (m.g_micro_complex || 0)) * microLitres * targetB / microVolume;
    }, 3);
    this.register("totalConcMicroFull", () => {
      const microMode = m.micro_calc_mode || "u";
      const microLitres = m.conc_micro_volume || 1e3;
      if (microMode === "b") return (m.g_micro_complex || 0) * microLitres;
      return ((m.gmsum || 0) + (m.g_micro_complex || 0)) * microLitres;
    }, 3);
    const priceA = () => {
      const pa = (m.calc_p_cano3 || 0) + (m.calc_p_kno3 || 0) + (m.calc_p_nh4no3 || 0) + (m.calc_p_mgno3 || 0) + (m.calc_p_cacl2 || 0);
      const targetA = m.conc_target_litres_a || m.litres || 1;
      return pa * targetA;
    };
    const priceB = () => {
      const pb = (m.calc_p_mgso4 || 0) + (m.calc_p_kh2po4 || 0) + (m.calc_p_k2so4 || 0);
      const targetB = m.conc_target_litres_b || m.litres || 1;
      return pb * targetB;
    };
    const priceMicroForB = () => {
      const litres = m.litres || 1;
      const targetB = m.conc_target_litres_b || litres;
      const microLitres = m.conc_micro_volume || 1e3;
      const microVolume = m.conc_micro_volume || 1e3;
      return (m.total_micro_price || 0) / litres * microLitres * targetB / microVolume;
    };
    this.register("totalConcAPriceRub", () => priceA(), 2);
    this.register("totalConcBSaltsPriceRub", () => priceB(), 2);
    this.register("totalConcMicroBPriceRub", () => (m.v3 || 0) > 0 ? priceMicroForB() : 0, 2);
    this.register("totalConcMacroPriceRub", () => {
      return priceA() + priceB() + ((m.v3 || 0) > 0 ? priceMicroForB() : 0);
    }, 2);
    this.register("totalConcMicroPriceRub", () => {
      const litres = m.litres || 1;
      const microLitres = m.conc_micro_volume || 1e3;
      return (m.total_micro_price || 0) / litres * microLitres;
    }, 2);
    const calcDensity2 = (taraField, massFields, volFields, scaleFn) => {
      const tara = m[taraField] || 1e3;
      const scale = scaleFn();
      const massa = sum(massFields) * scale;
      const volume = sum(volFields) * scale;
      const raw = (massa + tara - volume) / tara;
      return Math.max(0, raw);
    };
    this.register("densityA", () => calcDensity2(
      "taml",
      ["gg_cano3", "gg_kno3", "gg_nh4no3", "gg_mgno3"],
      ["ml_cano3", "ml_kno3", "ml_nh4no3", "ml_mgno3"],
      scaleA
    ), 3);
    this.register("densityB", () => calcDensity2(
      "tbml",
      ["gg_mgso4", "gg_kh2po4", "gg_k2so4", "gg_cacl2"],
      ["ml_mgso4", "ml_kh2po4", "ml_k2so4", "ml_cacl2"],
      scaleB
    ), 3);
    this.register("densityC", () => {
      const microMode = m.micro_calc_mode || "u";
      const v3 = m.v3 || 1e3;
      if (microMode === "b") {
        const mass = (m.g_micro_complex || 0) * scaleMicro();
        return (mass + v3) / v3;
      }
      return calcDensity2(
        "v3",
        ["gfe", "gfe_2", "gfe_3", "gmn", "gb", "gzn", "gcu", "gmo", "gco", "gsi", "g_micro_complex"],
        ["ml_fe", "ml_fe_2", "ml_fe_3", "ml_mn", "ml_b", "ml_zn", "ml_cu", "ml_mo", "ml_co", "ml_si"],
        scaleMicro
      );
    }, 3);
    const calcPrice = (grams, pricePerKg) => (m[grams] || 0) * (m[pricePerKg] || 0) / 1e3;
    this.register("price_cano3", () => calcPrice("g_cano3", "calc_p_cano3"), 2);
    this.register("price_kno3", () => calcPrice("g_kno3", "calc_p_kno3"), 2);
    this.register("price_nh4no3", () => calcPrice("g_nh4no3", "calc_p_nh4no3"), 2);
    this.register("price_mgso4", () => calcPrice("g_mgso4", "calc_p_mgso4"), 2);
    this.register("price_kh2po4", () => calcPrice("g_kh2po4", "calc_p_kh2po4"), 2);
    this.register("price_k2so4", () => calcPrice("g_k2so4", "calc_p_k2so4"), 2);
    this.register("price_mgno3", () => calcPrice("g_mgno3", "calc_p_mgno3"), 2);
    this.register("price_cacl2", () => calcPrice("g_cacl2", "calc_p_cacl2"), 2);
    console.log(`[ComputedValues] \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043E ${this._elements.size} \u043F\u043E\u043B\u0435\u0439`);
  }
  /**
   * Обновить все
   */
  updateAll() {
    for (const [, { els, calcFn, precision }] of this._elements) {
      const val = calcFn();
      const text = val.toFixed(precision);
      for (const el of els) {
        el.textContent = text;
        el.classList.toggle("negative-value", val < 0);
      }
    }
  }
};
var HistoryTracker = class {
  constructor(model, maxSize = 50) {
    this.model = model;
    this.maxSize = maxSize;
    this.entries = [];
    this._pending = null;
    this._timer = null;
    this._lastStateStr = null;
  }
  record(field, oldVal, newVal) {
    if (!this._pending) {
      this._pending = { changes: [], time: Date.now() };
    }
    this._pending.changes.push({
      field,
      from: this._round(oldVal),
      to: this._round(newVal)
    });
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this._commit(), 500);
  }
  _commit() {
    if (!this._pending) return;
    const state = this._getState();
    const stateStr = JSON.stringify(state);
    if (stateStr !== this._lastStateStr) {
      const desc = this._pending.changes.map((c) => `${c.field}: ${c.from} \u2192 ${c.to}`).join(", ").slice(0, 100);
      this.entries.push({
        time: new Date(this._pending.time).toISOString(),
        action: desc,
        changes: this._pending.changes,
        state
      });
      if (this.entries.length > this.maxSize) {
        this.entries = this.entries.slice(-this.maxSize);
      }
      this._lastStateStr = stateStr;
      console.log(`[History] #${this.entries.length}: ${desc}`);
    }
    this._pending = null;
  }
  _getState() {
    const state = {};
    for (const k in this.model) {
      if (k.startsWith("_") || typeof this.model[k] === "function") continue;
      const v = this.model[k];
      if (typeof v === "number") {
        state[k] = Math.round(v * 1e4) / 1e4;
      } else if (typeof v === "string") {
        state[k] = v;
      }
    }
    return state;
  }
  _round(v) {
    return typeof v === "number" ? Math.round(v * 1e3) / 1e3 : v;
  }
  clear() {
    this.entries = [];
    this._lastStateStr = null;
    this._pending = null;
    clearTimeout(this._timer);
  }
  toJSON() {
    return JSON.stringify(this._getState(), null, 2);
  }
};
var CalculatorController = class {
  constructor() {
    this.model = null;
    this.binder = null;
    this.computed = null;
    this.history = null;
    this.microSourcesRenderer = null;
    this.loading = true;
    this.error = null;
    this._eventsBound = false;
  }
  async init() {
    if (this.model) {
      console.warn("[Controller] \u0423\u0436\u0435 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D");
      return;
    }
    try {
      console.log("[Controller] \u0418\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F...");
      const profile = await this._loadProfile();
      const { createSimpleCalculator: createSimpleCalculator2 } = await Promise.resolve().then(() => (init_SimpleCalculatorFacade(), SimpleCalculatorFacade_exports));
      const { profile_name: _ignoredName, ...cleanData } = profile.data || {};
      this.model = createSimpleCalculator2({
        ...cleanData,
        pk: profile.id,
        profile_name: profile.name || ""
      });
      console.log("[Controller] \u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D:", { name: profile.name, profile_name: this.model.profile_name });
      this.binder = new DOMBinder(this.model);
      this.binder.init();
      this.computed = new ComputedValues(this.model);
      this.computed.init();
      this.history = new HistoryTracker(this.model);
      const microContainer = document.getElementById("micro-sources-container");
      if (microContainer) {
        this.microSourcesRenderer = new MicroSourcesRenderer({
          container: microContainer,
          model: this.model,
          onUpdate: () => {
            this._onModelChange();
          }
        });
        console.log("[Controller] MicroSourcesRenderer \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D");
      }
      setDiagController(() => this);
      setGetController(() => this);
      this.model.onChange(() => this._onModelChange());
      if (!this._eventsBound) {
        this._bindEvents();
        this._eventsBound = true;
      }
      this.model.recalc();
      if (this.microSourcesRenderer) {
        this.microSourcesRenderer.render();
      }
      this._onModelChange();
      let microMode = "salts";
      if (this.model.micro_calc_mode === "b") microMode = "complex";
      else if (this.model.micro_calc_mode === "ub") microMode = "both";
      this._setMicroMode(microMode, true);
      this._restoreFixedCheckboxes();
      this.loading = false;
      this._hideLoader();
      initSolubilityHighlight();
      this._initOsmoticPopup();
      this._initIonActivityPopup();
      this._initSimplePopup("ec-ion-info-btn", "ec-ion-popup", "ec-ion-popup-close");
      this._initSimplePopup("ph-calc-info-btn", "ph-calc-popup", "ph-calc-popup-close");
      this._initDiagCollapse();
      console.log("[Controller] \u0413\u043E\u0442\u043E\u0432");
      document.dispatchEvent(new CustomEvent("profile-loaded", {
        detail: { model: this.model }
      }));
      initChangesTracker();
      if (this.model.concentrate_id && typeof window.autoApplyConcentrate === "function") {
        console.log("[Controller] \u0410\u0432\u0442\u043E\u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u0430:", this.model.concentrate_id);
        await window.autoApplyConcentrate(this.model.concentrate_id, this);
      }
    } catch (err) {
      console.error("[Controller] \u041E\u0448\u0438\u0431\u043A\u0430:", err);
      this.error = err.message;
      this._showError(err.message);
    }
  }
  async _loadProfile() {
    const profileId2 = window.__PROFILE_ID__;
    const testMode = window.__TEST_MODE__;
    const demoMode = window.__DEMO_MODE__;
    const twaMode = window.__TWA_MODE__;
    console.log("[Controller] _loadProfile:", { profileId: profileId2, testMode, demoMode, twaMode });
    if (!profileId2 || demoMode) {
      console.log("[Controller] \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u0435\u043C\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F (\u043D\u0435\u0442 profileId \u0438\u043B\u0438 demo \u0440\u0435\u0436\u0438\u043C)");
      return this._loadDemoProfile();
    }
    const url = testMode ? `/api/v2/test/profiles/${profileId2}/` : `/api/v2/profiles/${profileId2}/`;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5e3);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return res.json();
    } catch (err) {
      console.warn("[Controller] \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043F\u0440\u043E\u0444\u0438\u043B\u044F:", err.message);
      if (twaMode) {
        console.log("[Controller] TWA \u0440\u0435\u0436\u0438\u043C - fallback \u043D\u0430 \u0434\u0435\u043C\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044C");
        return this._loadDemoProfile();
      }
      throw new Error(`\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C: ${err.message}`);
    }
  }
  _loadDemoProfile() {
    const saved = localStorage.getItem("ohpg_demo_profile");
    if (saved) {
      try {
        const profile = JSON.parse(saved);
        const data = profile.data || {};
        if (!data.hno3_concentration || data.hno3_concentration < 5) data.hno3_concentration = 35;
        if (!data.h3po4_concentration || data.h3po4_concentration < 5) data.h3po4_concentration = 85;
        if (!data.h2so4_concentration || data.h2so4_concentration < 5) data.h2so4_concentration = 98;
        return profile;
      } catch (e) {
        console.warn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0435\u043C\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u0438\u0437 localStorage:", e);
      }
    }
    return {
      id: null,
      name: "\u0414\u0435\u043C\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044C",
      data: {
        ec: 1.4,
        ppm: 800,
        litres: 10,
        calc_mode: "k",
        micro_calc_mode: "u",
        n: 150,
        no3: 140,
        nh4: 10,
        p: 50,
        k: 200,
        ca: 180,
        mg: 50,
        s: 60,
        cl: 0,
        fe: 3,
        mn: 0.5,
        b: 0.3,
        zn: 0.1,
        cu: 0.05,
        mo: 0.05,
        hno3_concentration: 35,
        h3po4_concentration: 85,
        h2so4_concentration: 98
      }
    };
  }
  _onModelChange() {
    console.log("[Controller] _onModelChange \u0432\u044B\u0437\u0432\u0430\u043D", new Error().stack?.split("\n").slice(1, 5).join(" <- "));
    this.binder.updateAll();
    this.computed.updateAll();
    this._updateHideWhenZero();
    this._updateWaterRow();
    this._updateConcentrateMicro();
    this._updateAcidsSummary();
    if (this.microSourcesRenderer) {
      this.microSourcesRenderer.render();
    }
    this.updateMicroComposition();
    if (typeof window.checkRatioLimits === "function") {
      window.checkRatioLimits();
    }
    if (typeof window.checkAntagonisms === "function") {
      window.checkAntagonisms();
    }
    this._updateDiagnostics();
    this._updateECAcidsNote();
    this._updateOsmoticCard();
    this._updateIonActivityBadges();
    this._updateNPKLabel();
    this._updateTotalPrice();
    this._checkMicroLimits();
    this._checkMacroLimits();
    updateSolubilityHighlights(this.model);
    if (window.__DEMO_MODE__) {
      this._saveDemoProfile();
    }
    updateChangesUI();
  }
  /**
   * Обновление диагностики ионных соотношений
   */
  _updateDiagnostics() {
    if (!this.model) return;
    const m = this.model;
    setSubstrate(m.substrate || "hydro");
    const sums = {
      n: (m.no3 || 0) + (m.nh4 || 0),
      no3: m.no3 || 0,
      nh4: m.nh4 || 0,
      p: m.p || 0,
      k: m.k || 0,
      ca: m.ca || 0,
      mg: m.mg || 0,
      s: m.s || 0,
      fe: m.fe || 0,
      mn: m.mn || 0,
      zn: m.zn || 0,
      cu: m.cu || 0,
      mo: m.mo || 0,
      b: m.b || 0
    };
    const ratios = calculateIonRatios(sums);
    renderDiagnosticsCard(ratios, "#diagnostics-content");
    updateDiagStatusBadge(ratios, "#diagStatusBadge");
  }
  /**
   * Подсветка микроэлементов вне диапазона
   */
  _checkMicroLimits() {
    if (!this.model) return;
    const microFields = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
    microFields.forEach((field) => {
      const input = document.querySelector(`[data-field="${field}"]`);
      if (!input) return;
      const value = this.model[field] || 0;
      const limits = MICRO_LIMITS[field];
      if (!limits) return;
      input.classList.remove("micro-low", "micro-high", "micro-ok");
      if (value === 0) return;
      if (value < limits.min) {
        input.classList.add("micro-low");
      } else if (value > limits.max) {
        input.classList.add("micro-high");
      } else {
        input.classList.add("micro-ok");
      }
    });
  }
  /**
   * Подсветка макроэлементов вне диапазона
   */
  _checkMacroLimits() {
    if (!this.model) return;
    const macroFields = ["n", "no3", "nh4", "p", "k", "ca", "mg", "s", "cl"];
    macroFields.forEach((field) => {
      const input = document.querySelector(`[data-field="${field}"]`);
      if (!input) return;
      const value = this.model[field] || 0;
      const limits = MACRO_LIMITS[field];
      if (!limits) return;
      input.classList.remove("macro-low", "macro-high", "macro-ok");
      if (value === 0) return;
      if (value < limits.min) {
        input.classList.add("macro-low");
      } else if (value > limits.max) {
        input.classList.add("macro-high");
      } else {
        input.classList.add("macro-ok");
      }
    });
  }
  /**
  /**
   * Инициализация попапа осмотического давления
   */
  /**
   * Позиционирует попап относительно якорного элемента.
   * Всегда использует position: fixed + viewport-координаты,
   * что корректно работает и в sticky (fixed) и в обычном режиме.
   */
  _positionPopup(anchorEl, popup) {
    const rect = anchorEl.getBoundingClientRect();
    popup.style.position = "fixed";
    const popupW = popup.offsetWidth || 360;
    const rawLeft = rect.left - 40;
    const maxLeft = window.innerWidth - popupW - 8;
    popup.style.left = Math.max(8, Math.min(rawLeft, maxLeft)) + "px";
    const topBelow = rect.bottom + 6;
    popup.style.top = topBelow + "px";
    popup.style.bottom = "";
    const popupH = popup.offsetHeight || 300;
    if (topBelow + popupH > window.innerHeight - 8) {
      popup.style.top = Math.max(8, rect.top - popupH - 6) + "px";
    }
  }
  _initOsmoticPopup() {
    const btn = document.getElementById("osmotic-info-btn");
    const popup = document.getElementById("osmotic-popup");
    const closeBtn = document.getElementById("osmotic-popup-close");
    if (!btn || !popup) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const card = document.getElementById("osmotic-card");
      popup.classList.toggle("d-none");
      if (!popup.classList.contains("d-none")) {
        this._positionPopup(card, popup);
      }
    });
    closeBtn?.addEventListener("click", () => popup.classList.add("d-none"));
    document.addEventListener("click", (e) => {
      if (!popup.contains(e.target) && e.target !== btn) {
        popup.classList.add("d-none");
      }
    });
  }
  /**
   * Показывает подпись "солей" под EC когда присутствуют кислоты
   */
  _updateECAcidsNote() {
    const note = document.getElementById("ec-acids-note");
    if (!note) return;
    const hasAcids = this.model.hno3_grams > 0 || this.model.h3po4_grams > 0 || this.model.h2so4_grams > 0;
    note.style.display = hasAcids ? "" : "none";
  }
  /**
   * Обновление карточки осмотического давления (цвет бейджа)
   */
  _updateOsmoticCard() {
    const card = document.getElementById("osmotic-card");
    const badge = document.getElementById("osmotic-badge");
    if (!card || !badge || !this.model) return;
    const key = this.model.osmotic_key || "normal";
    const label = this.model.osmotic_label || "";
    badge.textContent = label;
    badge.dataset.level = key;
    card.dataset.level = key;
  }
  /**
   * Обновление бейджей ионной активности Ca/Mg
   */
  _updateIonActivityBadges() {
    const caBadge = document.getElementById("ca-activity-badge");
    const mgBadge = document.getElementById("mg-activity-badge");
    if (!this.model) return;
    const classify = (val, okMin, okMax, warnMin) => {
      if (val >= okMin && val <= okMax) return { label: "\u2713", level: "ok" };
      if (val >= warnMin) return { label: "\u26A0", level: "warn" };
      return { label: "\u2717", level: "crit" };
    };
    if (caBadge) {
      const s = classify(this.model.ca_active || 0, 80, 120, 60);
      caBadge.textContent = s.label;
      caBadge.dataset.level = s.level;
    }
    if (mgBadge) {
      const s = classify(this.model.mg_active || 0, 20, 40, 15);
      mgBadge.textContent = s.label;
      mgBadge.dataset.level = s.level;
    }
  }
  /**
   * Инициализация попапа ECion / PHcalc
   */
  _initSimplePopup(btnId, popupId, closeId) {
    const btn = document.getElementById(btnId);
    const popup = document.getElementById(popupId);
    const close = document.getElementById(closeId);
    if (!btn || !popup) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      popup.classList.toggle("d-none");
      if (!popup.classList.contains("d-none")) {
        this._positionPopup(btn, popup);
      }
    });
    if (close) close.addEventListener("click", () => popup.classList.add("d-none"));
    document.addEventListener("click", (e) => {
      if (!popup.contains(e.target) && e.target !== btn) popup.classList.add("d-none");
    });
  }
  /**
   * Сохранение/восстановление состояния свёрнутости диагностики
   */
  _initDiagCollapse() {
    const card = document.getElementById("card-diagnostics");
    const header = document.getElementById("diag-header-toggle");
    if (!card || !header) return;
    const KEY = "ohpg_diag_collapsed";
    if (localStorage.getItem(KEY) === "1") {
      card.classList.add("diag-collapsed");
    }
    header.addEventListener("click", () => {
      card.classList.toggle("diag-collapsed");
      localStorage.setItem(KEY, card.classList.contains("diag-collapsed") ? "1" : "0");
    });
  }
  /**
   * Инициализация попапа ионной активности
   */
  _initIonActivityPopup() {
    const btn = document.getElementById("ion-activity-info-btn");
    const popup = document.getElementById("ion-activity-popup");
    const close = document.getElementById("ion-activity-popup-close");
    if (!btn || !popup) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      popup.classList.toggle("d-none");
    });
    if (close) close.addEventListener("click", () => popup.classList.add("d-none"));
    document.addEventListener("click", (e) => {
      if (!popup.contains(e.target) && e.target !== btn) {
        popup.classList.add("d-none");
      }
    });
  }
  /**
   * Обновление NPK label для упаковки
   * Формат: N:1 : P : K : Ca : Mg : S : Cl  sPPM=XXX
   *         NPK: N-P2O5-K2O CaO=X% MgO=X% SO3=X%
   */
  _updateNPKLabel() {
    const ratiosEl = document.getElementById("npk-ratios");
    const percentsEl = document.getElementById("npk-percents");
    const microEl = document.getElementById("npk-micro");
    const microRow = document.getElementById("npk-micro-row");
    const microPctEl = document.getElementById("npk-micro-pct");
    const microPctRow = document.getElementById("npk-micro-pct-row");
    const exchangeEl = document.getElementById("npk-exchange");
    const exchangeRow = document.getElementById("npk-exchange-row");
    const _exchangeToggle = document.getElementById("npk-exchange-toggle");
    if (!ratiosEl || !percentsEl || !this.model) return;
    const m = this.model;
    const n = m.n || 0;
    const p = m.p || 0;
    const k = m.k || 0;
    const ca = m.ca || 0;
    const mg = m.mg || 0;
    const s = m.s || 0;
    const cl = m.cl || 0;
    const sumPPM = n + p + k + ca + mg + s + cl;
    if (n <= 0 || sumPPM <= 0) {
      ratiosEl.textContent = "";
      percentsEl.textContent = "";
      if (microEl) microEl.textContent = "";
      if (microRow) microRow.style.display = "none";
      if (microPctEl) microPctEl.textContent = "";
      if (microPctRow) microPctRow.style.display = "none";
      if (exchangeEl) exchangeEl.textContent = "";
      if (exchangeRow) exchangeRow.style.display = "none";
      return;
    }
    const ratios = [
      "1",
      (p / n).toFixed(2),
      (k / n).toFixed(2),
      (ca / n).toFixed(2),
      (mg / n).toFixed(2),
      (s / n).toFixed(2),
      (cl / n).toFixed(2)
    ];
    ratiosEl.textContent = `N:${ratios.join(":")} ppm=${sumPPM.toFixed(0)}`;
    const nPct = (n / sumPPM * 100).toFixed(0);
    const p2o5Pct = (p * 2.29 / sumPPM * 100).toFixed(0);
    const k2oPct = (k * 1.2 / sumPPM * 100).toFixed(0);
    const caoPct = (ca * 1.4 / sumPPM * 100).toFixed(1);
    const mgoPct = (mg * 1.66 / sumPPM * 100).toFixed(1);
    const so3Pct = (s * 2.5 / sumPPM * 100).toFixed(1);
    percentsEl.textContent = `NPK: ${nPct}-${p2o5Pct}-${k2oPct} CaO=${caoPct}% MgO=${mgoPct}% SO3=${so3Pct}%`;
    if (exchangeEl && exchangeRow) {
      const no3 = m.no3 || 0;
      const nh4 = m.nh4 || 0;
      const macroParts = [
        no3 > 0 && `NO3=${no3.toFixed(1)}`,
        nh4 > 0 && `NH4=${nh4.toFixed(1)}`,
        p > 0 && `P=${p.toFixed(1)}`,
        k > 0 && `K=${k.toFixed(1)}`,
        ca > 0 && `Ca=${ca.toFixed(1)}`,
        mg > 0 && `Mg=${mg.toFixed(1)}`,
        s > 0 && `S=${s.toFixed(1)}`,
        cl > 0 && `Cl=${cl.toFixed(1)}`
      ].filter(Boolean);
      exchangeEl.textContent = macroParts.join(" ") + " ppm";
      exchangeRow.style.display = "";
    }
    {
      const fe = m.fe || 0, mn = m.mn || 0, b = m.b || 0;
      const zn = m.zn || 0, cu = m.cu || 0, mo = m.mo || 0;
      const co = m.co || 0, si = m.si || 0;
      const sumMicro = fe + mn + b + zn + cu + mo + co + si;
      if (sumMicro > 0) {
        const ppmParts = [
          fe > 0 && `Fe=${fe.toFixed(2)}`,
          mn > 0 && `Mn=${mn.toFixed(2)}`,
          b > 0 && `B=${b.toFixed(2)}`,
          zn > 0 && `Zn=${zn.toFixed(2)}`,
          cu > 0 && `Cu=${cu.toFixed(2)}`,
          mo > 0 && `Mo=${mo.toFixed(2)}`,
          co > 0 && `Co=${co.toFixed(2)}`,
          si > 0 && `Si=${si.toFixed(2)}`
        ].filter(Boolean);
        if (microEl) microEl.textContent = `\u041C\u0438\u043A\u0440\u043E: ${ppmParts.join(" ")} ppm`;
        if (microRow) microRow.style.display = "";
        if (exchangeEl) {
          exchangeEl.textContent = exchangeEl.textContent.replace(/ ppm$/, "") + ` ${ppmParts.join(" ")} ppm`;
        }
        let pctParts = [];
        const isComplex = (m.micro_calc_mode || "u") === "b";
        if (isComplex) {
          const cfe = m.complex_fe || 0, cmn = m.complex_mn || 0;
          const cb = m.complex_b || 0, czn = m.complex_zn || 0;
          const ccu = m.complex_cu || 0, cmo = m.complex_mo || 0;
          const cco = m.complex_co || 0, csi = m.complex_si || 0;
          pctParts = [
            cfe > 0 && `Fe=${cfe}%`,
            cmn > 0 && `Mn=${cmn}%`,
            cb > 0 && `B=${cb}%`,
            czn > 0 && `Zn=${czn}%`,
            ccu > 0 && `Cu=${ccu}%`,
            cmo > 0 && `Mo=${cmo}%`,
            cco > 0 && `Co=${cco}%`,
            csi > 0 && `Si=${csi}%`
          ].filter(Boolean);
        } else {
          const CHELATE_TYPES = /* @__PURE__ */ new Set(["edta", "dtpa", "eddha", "gluconate"]);
          const srcs = m.micro_sources || {};
          const ppmV = { fe: m.fe || 0, mn: m.mn || 0, b: m.b || 0, zn: m.zn || 0, cu: m.cu || 0, mo: m.mo || 0, co: m.co || 0, si: m.si || 0 };
          const aPct = {};
          for (const e of ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"]) {
            let tw = 0, ws = 0;
            for (const src of srcs[e] || []) {
              const g = src.grams || 0;
              if (g <= 0) continue;
              const w = g / (src.tara || 1e3);
              const p2 = CHELATE_TYPES.has(src.type) ? src.percent || 0 : (MICRO_SALT_TYPES2[e] || []).find((t2) => t2.id === src.type)?.defaultPercent || 0;
              tw += w;
              ws += w * p2;
            }
            aPct[e] = tw > 0 ? ws / tw : 0;
          }
          let totSaltL = 0;
          for (const e of ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"]) {
            if (ppmV[e] > 0 && aPct[e] > 0) totSaltL += ppmV[e] * 0.1 / aPct[e];
          }
          if (totSaltL > 0) {
            const sym = { fe: "Fe", mn: "Mn", b: "B", zn: "Zn", cu: "Cu", mo: "Mo", co: "Co", si: "Si" };
            const dec = { fe: 1, mn: 1, b: 1, zn: 1, cu: 2, mo: 2, co: 2, si: 1 };
            pctParts = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"].filter((e) => ppmV[e] > 0 && aPct[e] > 0).map((e) => `${sym[e]}=${(ppmV[e] * 1e-3 / totSaltL * 100).toFixed(dec[e])}%`);
          }
        }
        if (pctParts.length > 0 && microPctEl) {
          microPctEl.textContent = `\u0421\u043E\u0441\u0442\u0430\u0432: ${pctParts.join(" ")}`;
          if (microPctRow) microPctRow.style.display = "";
        } else {
          if (microPctEl) microPctEl.textContent = "";
          if (microPctRow) microPctRow.style.display = "none";
        }
      } else {
        if (microEl) microEl.textContent = "";
        if (microRow) microRow.style.display = "none";
        if (microPctEl) microPctEl.textContent = "";
        if (microPctRow) microPctRow.style.display = "none";
      }
    }
  }
  /**
   * Обновление итоговой цены (макро + микро)
   */
  _updateTotalPrice() {
    const totalEl = document.getElementById("total-price-all");
    if (!totalEl || !this.model) return;
    const macroPrice = this.model.total_macro_price || 0;
    const microPrice = this.model.total_micro_price || 0;
    const total = macroPrice + microPrice;
    totalEl.textContent = total.toFixed(2);
  }
  _saveDemoProfile() {
    if (!this.model) return;
    try {
      const data = {
        id: null,
        name: "\u0414\u0435\u043C\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044C",
        data: this.model.exportData ? this.model.exportData() : this.model.getFields()
      };
      localStorage.setItem("ohpg_demo_profile", JSON.stringify(data));
    } catch (e) {
      console.warn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0434\u0435\u043C\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044C:", e);
    }
  }
  /**
   * Обновить список микроэлементов в концентрате В
   */
  _updateConcentrateMicro() {
    const container = document.getElementById("concentrate-micro-list");
    const complexRow = document.getElementById("concentrate-complex-row");
    if (!container || !this.model) return;
    const m = this.model;
    const sources = m.micro_sources;
    const mode = m.micro_calc_mode || "u";
    if (mode === "b") {
      container.innerHTML = "";
      if (complexRow) {
        complexRow.style.display = m.g_micro_complex > 0 ? "block" : "none";
      }
      return;
    }
    if (!sources) return;
    const litres = m.litres || 1;
    const scale_micro = (m.conc_micro_volume || 1e3) / litres;
    const SALT_NAMES = {
      fe: { edta: "Fe-EDTA", dtpa: "Fe-DTPA", eddha: "Fe-EDDHA", sulfate: "FeSO\u2084", gluconate: "Fe-\u0433\u043B\u044E\u043A" },
      mn: { sulfate: "MnSO\u2084", edta: "Mn-EDTA", chloride: "MnCl\u2082" },
      b: { boric_acid: "H\u2083BO\u2083", borax: "Na\u2082B\u2084O\u2087", solubor: "\u0421\u043E\u043B\u044E\u0431\u043E\u0440" },
      zn: { sulfate: "ZnSO\u2084", edta: "Zn-EDTA", chloride: "ZnCl\u2082", oxide: "ZnO" },
      cu: { sulfate: "CuSO\u2084", edta: "Cu-EDTA", chloride: "CuCl\u2082" },
      mo: { sodium: "Na\u2082MoO\u2084", ammonium: "(NH\u2084)\u2086Mo\u2087O\u2082\u2084" },
      co: { sulfate: "CoSO\u2084", chloride: "CoCl\u2082", nitrate: "Co(NO\u2083)\u2082" },
      si: { potassium: "K\u2082SiO\u2083", sodium: "Na\u2082SiO\u2083" }
    };
    const FIELD_MAP = {
      fe: { edta: "fe", dtpa: "fe_2", eddha: "fe_3", sulfate: "fe", gluconate: "fe" },
      mn: { sulfate: "mn", edta: "mn", chloride: "mn" },
      b: { boric_acid: "b", borax: "b", solubor: "b" },
      zn: { sulfate: "zn", edta: "zn", chloride: "zn", oxide: "zn" },
      cu: { sulfate: "cu", edta: "cu", chloride: "cu" },
      mo: { sodium: "mo", ammonium: "mo" },
      co: { sulfate: "co", chloride: "co", nitrate: "co" },
      si: { potassium: "si", sodium: "si" }
    };
    let html = "";
    const elements = ["fe", "mn", "b", "zn", "cu", "mo", "co", "si"];
    for (const el of elements) {
      const elSources = sources[el] || [];
      for (const src of elSources) {
        if (src.grams > 0) {
          const name = SALT_NAMES[el]?.[src.type] || `${el.toUpperCase()}-${src.type}`;
          const scaledGrams = (src.grams * scale_micro).toFixed(3);
          const fieldSuffix = FIELD_MAP[el]?.[src.type] || el;
          const ml = (m[`ml_${fieldSuffix}`] || 0) * scale_micro;
          const gml = m[`gml_${fieldSuffix}`] || 1;
          const gg = (gml * ml).toFixed(2);
          html += `<div style="margin-top: 8px;"><strong>${name}:</strong> ${scaledGrams} \u0433</div>`;
          html += `<div style="font-size: 10px; color: #6b7280; margin-left: 8px;">\u043C\u043E\u043D\u043E ${gg}\u0433/${ml.toFixed(2)}\u043C\u043B</div>`;
        }
      }
    }
    container.innerHTML = html || '<div style="color: #9ca3af;">\u041D\u0435\u0442 \u0441\u043E\u043B\u0435\u0439</div>';
    if (complexRow) {
      const showComplex = (mode === "ub" || mode === "b") && m.g_micro_complex > 0;
      complexRow.style.display = showComplex ? "block" : "none";
    }
  }
  /**
   * Обновить блок кислот под концентратами
   */
  _updateAcidsSummary() {
    const m = this.model;
    if (!m) return;
    const container = document.getElementById("acids-summary");
    if (!container) return;
    const ACID_COEFS = {
      hno3: 6e-3,
      h3po4: 8e-3,
      h2so4: 9e-3
    };
    const acids = [
      { id: "hno3", grams: m.hno3_grams || 0, conc: m.hno3_concentration || 0 },
      { id: "h3po4", grams: m.h3po4_grams || 0, conc: m.h3po4_concentration || 0 },
      { id: "h2so4", grams: m.h2so4_grams || 0, conc: m.h2so4_concentration || 0 }
    ];
    let hasAnyAcid = false;
    acids.forEach((acid) => {
      const row = document.getElementById(`acid-${acid.id}-summary`);
      const mlSpan = document.getElementById(`acid-${acid.id}-ml`);
      if (!row) return;
      if (acid.grams > 0) {
        hasAnyAcid = true;
        row.style.display = "block";
        const coef = ACID_COEFS[acid.id];
        const ml = acid.grams / (1 + coef * acid.conc);
        if (mlSpan) {
          mlSpan.textContent = ml.toFixed(2);
        }
      } else {
        row.style.display = "none";
      }
    });
    container.style.display = hasAnyAcid ? "block" : "none";
  }
  /**
   * Скрыть/перечеркнуть элементы с data-hide-when-zero если поле = 0
   */
  _updateHideWhenZero() {
    const m = this.model;
    if (!m) return;
    document.querySelectorAll("[data-hide-when-zero]").forEach((el) => {
      const field = el.dataset.hideWhenZero;
      const value = m[field] || 0;
      if (value <= 0) {
        el.style.opacity = "0.4";
        el.style.textDecoration = "line-through";
      } else {
        el.style.opacity = "1";
        el.style.textDecoration = "none";
      }
    });
    document.querySelectorAll("[data-hide-when-nonzero]").forEach((el) => {
      el.style.display = (m[el.dataset.hideWhenNonzero] || 0) > 0 ? "none" : "";
    });
    document.querySelectorAll("[data-show-when-nonzero]").forEach((el) => {
      el.style.display = (m[el.dataset.showWhenNonzero] || 0) > 0 ? "" : "none";
    });
  }
  /**
   * Обновить строку "из воды" в макроэлементах
   */
  _updateWaterRow() {
    const m = this.model;
    if (!m) return;
    const waterRow = document.getElementById("water-row");
    if (!waterRow) return;
    const values = {
      no3: m.hno3_no3_ppm || 0,
      // NO3 из HNO3
      p: (m.water_p_ppm || 0) + (m.h3po4_p_ppm || 0),
      // P из воды + H3PO4
      k: m.water_k_ppm || 0,
      ca: m.water_ca_ppm || 0,
      mg: m.water_mg_ppm || 0,
      s: (m.water_s_ppm || 0) + (m.h2so4_s_ppm || 0)
      // S из воды + H2SO4
    };
    const hasAny = Object.values(values).some((v) => v > 0);
    waterRow.style.display = hasAny ? "grid" : "none";
    if (!hasAny) return;
    const labeledSpans = waterRow.querySelectorAll("[data-water-label]");
    labeledSpans.forEach((span) => {
      const field = span.dataset.field;
      let val = 0;
      if (field === "hno3_no3_ppm") val = values.no3;
      else if (field === "water_p_ppm") val = values.p;
      else if (field === "water_k_ppm") val = values.k;
      else if (field === "water_ca_ppm") val = values.ca;
      else if (field === "water_mg_ppm") val = values.mg;
      else if (field === "water_s_ppm") val = values.s;
      span.textContent = val > 0 ? `+${val.toFixed(1)}` : "";
    });
  }
  _bindEvents() {
    let _inputDebounceTimer = null;
    const _applyInput = (target) => {
      const field = target.dataset?.field;
      if (!field || !this.model) return;
      const raw = target.value.trim();
      const value = target.type === "number" ? target.valueAsNumber : raw === "" ? 0 : parseFloat(raw);
      if (!isNaN(value)) {
        this.set(field, value);
        if (field.endsWith("_1") || field.endsWith("_2") || field.endsWith("_k")) {
          this._recalcCorrector(field);
        }
      }
    };
    document.addEventListener("input", (e) => {
      const field = e.target.dataset?.field;
      if (!field || !this.model) return;
      if (e.target.dataset.autoUnit === "grams") return;
      if (e.target.type === "number") {
        clearTimeout(_inputDebounceTimer);
        const target = e.target;
        _inputDebounceTimer = setTimeout(() => _applyInput(target), 400);
        return;
      }
      const raw = e.target.value.trim();
      const value = e.target.type === "number" ? e.target.valueAsNumber : raw === "" ? 0 : parseFloat(raw);
      if (!isNaN(value)) {
        this.set(field, value);
        if (field.endsWith("_1") || field.endsWith("_2") || field.endsWith("_k")) {
          this._recalcCorrector(field);
        }
      }
    });
    document.addEventListener("blur", (e) => {
      if (e.target.dataset?.field && e.target.type === "number" && e.target.dataset.autoUnit !== "grams") {
        clearTimeout(_inputDebounceTimer);
        _applyInput(e.target);
      }
    }, true);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.dataset?.field && e.target.type === "number" && e.target.dataset.autoUnit !== "grams") {
        clearTimeout(_inputDebounceTimer);
        _applyInput(e.target);
      }
    });
    document.addEventListener("change", (e) => {
      if (e.target.dataset?.autoUnit !== "grams") return;
      const field = e.target.dataset?.field;
      if (!field || !this.model) return;
      const raw = e.target.value.trim();
      const inputVal = parseFloat(raw);
      if (isNaN(inputVal) || inputVal < 0) return;
      if (inputVal === 0 && e.target.step === "1") return;
      const modelVal = this.model[field] ?? 0;
      const isMg = e.target.step === "1" && modelVal > 0 && modelVal < 1;
      const value = isMg ? inputVal / 1e3 : inputVal;
      if (typeof modelVal === "number" && Math.abs(value - modelVal) < 1e-6) return;
      this.set(field, value);
      const tgt = e.target;
      const labelEl = tgt.nextElementSibling;
      if (tgt.step === "1" && value >= 1) {
        tgt.step = "0.01";
        tgt.value = value.toFixed(2);
        if (labelEl?.classList.contains("grams-unit-label")) labelEl.textContent = "\u0433";
      } else if (tgt.step !== "1" && value > 0 && value < 1) {
        tgt.step = "1";
        tgt.value = (value * 1e3).toFixed(1);
        if (labelEl?.classList.contains("grams-unit-label")) labelEl.textContent = "\u043C\u0433";
      }
    });
    const abVolumeInput = document.getElementById("conc-ab-volume");
    const microVolumeInput = document.getElementById("conc-micro-volume");
    if (abVolumeInput) {
      abVolumeInput.addEventListener("input", () => {
        const val = abVolumeInput.value.trim();
        this._setABVolume(val ? parseInt(val) : null);
      });
    }
    const maxConcBtn = document.getElementById("btn-max-concentrate");
    if (maxConcBtn) {
      maxConcBtn.addEventListener("click", () => {
        const panel = document.getElementById("max-conc-panel");
        if (panel && !panel.classList.contains("d-none")) {
          panel.classList.add("d-none");
        } else {
          this._showMaxConcentratePanel();
        }
      });
    }
    document.addEventListener("click", (e) => {
      if (e.target.closest(".ohpg-max-close-btn")) {
        const panel = document.getElementById("max-conc-panel");
        if (panel) panel.classList.add("d-none");
        return;
      }
      const btn = e.target.closest(".ohpg-max-apply-btn");
      if (btn) this._applyMaxVariant(btn.dataset.variant);
    });
    document.addEventListener("input", (e) => {
      const inp = e.target.closest(".ohpg-max-target-input");
      if (inp) {
        const val = parseFloat(inp.value);
        if (val > 0) this._calcBreakdown(inp.dataset.variant, val);
      }
    });
    if (microVolumeInput) {
      microVolumeInput.addEventListener("input", () => {
        const val = microVolumeInput.value.trim();
        this._setMicroVolume(val ? parseInt(val) : null);
      });
    }
    document.addEventListener("change", (e) => {
      if (e.target.type !== "checkbox") return;
      const field = e.target.dataset?.field;
      if (!field || !this.model) return;
      this.set(field, e.target.checked);
    });
    document.addEventListener("blur", (e) => {
      const field = e.target.dataset?.field;
      if (field && this.model) {
        this.binder.update(field);
      }
    }, true);
    const radioSalts = document.getElementById("micro-mode-salts");
    const radioComplex = document.getElementById("micro-mode-complex");
    const radioBoth = document.getElementById("micro-mode-both");
    if (radioSalts) {
      radioSalts.addEventListener("change", () => {
        if (radioSalts.checked) this._setMicroMode("salts");
      });
    }
    if (radioComplex) {
      radioComplex.addEventListener("change", () => {
        if (radioComplex.checked) this._setMicroMode("complex");
      });
    }
    if (radioBoth) {
      radioBoth.addEventListener("change", () => {
        if (radioBoth.checked) this._setMicroMode("both");
      });
    }
    const substrateSelect = document.getElementById("diag-substrate-select");
    if (substrateSelect) {
      if (this.model?.substrate) {
        substrateSelect.value = this.model.substrate;
      }
      substrateSelect.addEventListener("change", () => {
        if (!this.model) return;
        this.model.substrate = substrateSelect.value;
        console.log("[Controller] \u0421\u0443\u0431\u0441\u0442\u0440\u0430\u0442:", substrateSelect.value);
        this._updateDiagnostics();
        if (typeof window.checkRatioLimits === "function") {
          window.checkRatioLimits();
        }
        if (typeof window.checkAntagonisms === "function") {
          window.checkAntagonisms();
        }
      });
    }
  }
  /**
   * Переключить режим микроэлементов (соли/комплекс/оба)
   * @param {string} mode - 'salts', 'complex' или 'both'
   * @param {boolean} skipRecalcPPM - пропустить пересчёт PPM (при инициализации)
   */
  _setMicroMode(mode, skipRecalcPPM = false) {
    const saltsBlock = document.getElementById("micro-salts-block");
    const complexBlock = document.getElementById("micro-complex-block");
    const radioSalts = document.getElementById("micro-mode-salts");
    const radioComplex = document.getElementById("micro-mode-complex");
    const radioBoth = document.getElementById("micro-mode-both");
    const btnToComplex = document.getElementById("btn-salts-to-complex");
    const btnToSalts = document.getElementById("btn-complex-to-salts");
    if (mode === "salts") {
      if (saltsBlock) saltsBlock.classList.remove("d-none");
      if (complexBlock) complexBlock.classList.add("d-none");
      if (radioSalts) radioSalts.checked = true;
      if (btnToComplex) btnToComplex.parentElement.classList.remove("d-none");
      console.log("[Controller] \u0420\u0435\u0436\u0438\u043C: \u0441\u043E\u043B\u0438");
    } else if (mode === "complex") {
      if (saltsBlock) saltsBlock.classList.add("d-none");
      if (complexBlock) complexBlock.classList.remove("d-none");
      if (radioComplex) radioComplex.checked = true;
      if (btnToSalts) btnToSalts.parentElement.classList.remove("d-none");
      console.log("[Controller] \u0420\u0435\u0436\u0438\u043C: \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0441");
    } else if (mode === "both") {
      if (saltsBlock) saltsBlock.classList.remove("d-none");
      if (complexBlock) complexBlock.classList.remove("d-none");
      if (radioBoth) radioBoth.checked = true;
      if (btnToComplex) btnToComplex.parentElement.classList.add("d-none");
      if (btnToSalts) btnToSalts.parentElement.classList.add("d-none");
      console.log("[Controller] \u0420\u0435\u0436\u0438\u043C: \u0441\u043E\u043B\u0438 + \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0441");
    }
    if (this.model) {
      this.model.micro_calc_mode = mode === "salts" ? "u" : mode === "complex" ? "b" : "ub";
      if (this.model.micro_sources) {
        syncSourcesToOldFields(this.model, this.model.micro_sources);
      }
      if (!skipRecalcPPM) {
        const ppm = calc_micro_ppm_by_mode(this.model);
        this.model.fe = ppm.fe;
        this.model.mn = ppm.mn;
        this.model.b = ppm.b;
        this.model.zn = ppm.zn;
        this.model.cu = ppm.cu;
        this.model.mo = ppm.mo;
        this.model.co = ppm.co;
        this.model.si = ppm.si;
      }
      if (this.model.micro_sources) {
        const saltsTotal = calcTotalMicroMass(this.model.micro_sources);
        const complexTotal = this.model.g_micro_complex || 0;
        if (mode === "salts") {
          this.model.gmsum = saltsTotal;
        } else if (mode === "complex") {
          this.model.gmsum = complexTotal;
        } else {
          this.model.gmsum = saltsTotal + complexTotal;
        }
      }
      if (typeof this.model.recalcConcentrates === "function") {
        this.model.recalcConcentrates();
      }
      this.binder.updateAll();
      this.computed.updateAll();
      this._updateConcentrateMicro();
      this.updateMicroComposition();
    }
  }
  /**
   * Обновить строку "Состав:" - проценты элементов в итоговой смеси солей
   */
  updateMicroComposition() {
    const el = document.getElementById("micro-composition-text");
    if (!el || !this.model) return;
    const lines = calcMicroCompositionLines(this.model);
    if (lines.length === 0 || lines.every((l) => l.parts.length === 0)) {
      el.textContent = "-";
      return;
    }
    if (lines.length === 1) {
      el.textContent = lines[0].parts.join(" ");
    } else {
      const combined = calcMicroComposition(this.model);
      const rows = lines.map(
        (l) => l.parts.length > 0 ? `<span class="ohpg-comp-label">${l.label}:</span> ${l.parts.join(" ")}` : ""
      ).filter(Boolean);
      if (combined.length > 0) {
        rows.push(`<span class="ohpg-comp-label">\u0418\u0442\u043E\u0433\u043E:</span> ${combined.join(" ")}`);
      }
      el.innerHTML = rows.join("<br>");
    }
  }
  /**
   * Установить объём для А/Б концентрата
   */
  _setABVolume(volumeNum) {
    if (!this.model) return;
    const m = this.model;
    const vol = volumeNum || 100;
    m.conc_ab_volume = vol;
    m.conc_target_litres_a = vol;
    m.conc_target_litres_b = vol;
    m.conc_target_litres_micro = vol;
    m.conc_fix_ab = true;
    this._updateConcLabel();
    m._recalcConcentrates();
    this._onModelChange();
  }
  /**
   * Вычислить 3 варианта максимального концентрата:
   * combo  — все соли в одном баке (ограничение: водный объём тары)
   * mono   — каждая соль в отдельном контейнере (ограничение: min по солям)
   * dry    — сухие соли напрямую (ограничение: растворимость при 20°C)
   */
  _calcMaxVariants() {
    const m = this.model;
    const litres = m.litres || 1;
    const taml = m.taml || 1e3;
    const tbml = m.tbml || 1e3;
    const SALTS_A = [
      { ml: "ml_cano3", tara: "tara_cano3", sol: "gl_cano3" },
      { ml: "ml_kno3", tara: "tara_kno3", sol: "gl_kno3" },
      { ml: "ml_nh4no3", tara: "tara_nh4no3", sol: "gl_nh4no3" },
      { ml: "ml_mgno3", tara: "tara_mgno3", sol: "gl_mgno3" },
      { ml: "ml_cacl2", tara: "tara_cacl2", sol: "gl_cacl2" }
    ];
    const SALTS_B = [
      { ml: "ml_mgso4", tara: "tara_mgso4", sol: "gl_mgso4" },
      { ml: "ml_kh2po4", tara: "tara_kh2po4", sol: "gl_kh2po4" },
      { ml: "ml_k2so4", tara: "tara_k2so4", sol: "gl_k2so4" }
    ];
    const activeSalts = (salts) => salts.filter((s) => (m[s.ml] || 0) > 0);
    const sumMlA = SALTS_A.reduce((s, x) => s + (m[x.ml] || 0), 0);
    const sumMlB = SALTS_B.reduce((s, x) => s + (m[x.ml] || 0), 0);
    const comboA = sumMlA > 0 ? Math.floor(taml * litres / sumMlA) : null;
    const comboB = sumMlB > 0 ? Math.floor(tbml * litres / sumMlB) : null;
    const monoMaxA = activeSalts(SALTS_A).reduce((min, s) => {
      const tara = m[s.tara] || 1e3;
      return Math.min(min, Math.floor(tara * litres / m[s.ml]));
    }, Infinity);
    const monoMaxB = activeSalts(SALTS_B).reduce((min, s) => {
      const tara = m[s.tara] || 1e3;
      return Math.min(min, Math.floor(tara * litres / m[s.ml]));
    }, Infinity);
    const monoA = isFinite(monoMaxA) ? monoMaxA : null;
    const monoB = isFinite(monoMaxB) ? monoMaxB : null;
    const dryMaxSalt = (s, tara_combined) => {
      const mlVal = m[s.ml] || 0;
      if (mlVal <= 0) return Infinity;
      const glVal = m[s.sol] || 1;
      const taraVal = m[s.tara] || 1e3;
      const gSalt = mlVal * glVal / taraVal;
      const sol = SOLUBILITY_LIMITS[s.sol] || glVal;
      return Math.floor(sol * (tara_combined / 1e3) * litres / gSalt);
    };
    const dryMaxA = activeSalts(SALTS_A).reduce((min, s) => Math.min(min, dryMaxSalt(s, taml)), Infinity);
    const dryMaxB = activeSalts(SALTS_B).reduce((min, s) => Math.min(min, dryMaxSalt(s, tbml)), Infinity);
    const fmt = (litresMax, tara) => litresMax ? `${litresMax} \u043B / ${(tara / litresMax).toFixed(1)} \u043C\u043B\xB7\u043B\u207B\xB9` : "\u2014";
    return {
      combo: { a: comboA, b: comboB },
      mono: { a: monoA, b: monoB },
      dry: { a: isFinite(dryMaxA) ? dryMaxA : null, b: isFinite(dryMaxB) ? dryMaxB : null },
      fmt,
      taml,
      tbml
    };
  }
  /**
   * Показать панель максимального концентрата (2 варианта: моно и сухие).
   */
  _showMaxConcentratePanel() {
    if (!this.model) return;
    const m = this.model;
    const v = this._calcMaxVariants();
    const panel = document.getElementById("max-conc-panel");
    if (!panel) return;
    const curL = m.conc_target_litres_a || m.litres || 100;
    const curMlA = v.taml / curL;
    const fillRow = (prefix, variantData, limitText) => {
      const maxL = variantData.a !== null && variantData.b !== null ? Math.min(variantData.a, variantData.b) : variantData.a || variantData.b;
      const elL = document.getElementById(`max-${prefix}-l`);
      const elMl = document.getElementById(`max-${prefix}-ml`);
      const elLim = document.getElementById(`max-${prefix}-limit`);
      if (elL) elL.textContent = maxL ? `${maxL} \u043B` : "\u2014";
      if (elMl) {
        const newMl = maxL ? (v.taml / maxL).toFixed(1) : null;
        if (newMl) {
          const arrow = parseFloat(newMl) < curMlA ? "\u2193" : "\u2191";
          elMl.innerHTML = `<span class="ohpg-max-cur">${curMlA.toFixed(1)}</span> \u2192 <strong>${newMl}</strong> ${arrow}`;
        } else {
          elMl.textContent = "\u2014";
        }
      }
      if (elLim) elLim.textContent = limitText;
      return maxL;
    };
    const limitSalt = (salts, getMax) => {
      let minMax = Infinity, limitName = "";
      for (const s of salts) {
        if (!(m[s.ml] || 0)) continue;
        const val = getMax(s);
        if (val < minMax) {
          minMax = val;
          limitName = s.name;
        }
      }
      return limitName;
    };
    const SALTS_A_NAMED = [
      { ml: "ml_cano3", tara: "tara_cano3", sol: "gl_cano3", name: "Ca(NO\u2083)\u2082" },
      { ml: "ml_kno3", tara: "tara_kno3", sol: "gl_kno3", name: "KNO\u2083" },
      { ml: "ml_nh4no3", tara: "tara_nh4no3", sol: "gl_nh4no3", name: "NH\u2084NO\u2083" },
      { ml: "ml_mgno3", tara: "tara_mgno3", sol: "gl_mgno3", name: "Mg(NO\u2083)\u2082" },
      { ml: "ml_cacl2", tara: "tara_cacl2", sol: "gl_cacl2", name: "CaCl\u2082" }
    ];
    const SALTS_B_NAMED = [
      { ml: "ml_mgso4", tara: "tara_mgso4", sol: "gl_mgso4", name: "MgSO\u2084" },
      { ml: "ml_kh2po4", tara: "tara_kh2po4", sol: "gl_kh2po4", name: "KH\u2082PO\u2084" },
      { ml: "ml_k2so4", tara: "tara_k2so4", sol: "gl_k2so4", name: "K\u2082SO\u2084" }
    ];
    const litres = m.litres || 1;
    const limMonoA = limitSalt(SALTS_A_NAMED, (s) => (m[s.ml] || 0) > 0 ? Math.floor((m[s.tara] || 1e3) * litres / m[s.ml]) : Infinity);
    const limMonoB = limitSalt(SALTS_B_NAMED, (s) => (m[s.ml] || 0) > 0 ? Math.floor((m[s.tara] || 1e3) * litres / m[s.ml]) : Infinity);
    const maxMonoA = v.mono.a || Infinity, maxMonoB = v.mono.b || Infinity;
    const minMonoMl = (v.taml / Math.min(maxMonoA, maxMonoB)).toFixed(1);
    const monoLimit = maxMonoA <= maxMonoB ? `${limMonoA} \u0432 \u0410 \u2014 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u0442 \u0444\u043B\u0430\u043A\u043E\u043D\u0430 \u043F\u0440\u0438 ${minMonoMl} \u043C\u043B/\u043B` : `${limMonoB} \u0432 \u0411 \u2014 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u0442 \u0444\u043B\u0430\u043A\u043E\u043D\u0430 \u043F\u0440\u0438 ${minMonoMl} \u043C\u043B/\u043B`;
    const dryMaxSalt = (s, tara_c) => {
      const mlV = m[s.ml] || 0;
      if (!mlV) return Infinity;
      const g = mlV * (m[s.sol] || 1) / (m[s.tara] || 1e3);
      return Math.floor((SOLUBILITY_LIMITS[s.sol] || 1) * (tara_c / 1e3) * litres / g);
    };
    const limDryA = limitSalt(SALTS_A_NAMED, (s) => dryMaxSalt(s, v.taml));
    const limDryB = limitSalt(SALTS_B_NAMED, (s) => dryMaxSalt(s, v.tbml));
    const maxDryA = v.dry.a || Infinity, maxDryB = v.dry.b || Infinity;
    const minDryMl = (v.taml / Math.min(maxDryA, maxDryB)).toFixed(1);
    const dryLimit = maxDryA <= maxDryB ? `${limDryA} \u0432 \u0410 \u2014 \u043D\u0435 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0438\u0442\u0441\u044F \u043F\u0440\u0438 ${minDryMl} \u043C\u043B/\u043B` : `${limDryB} \u0432 \u0411 \u2014 \u043D\u0435 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0438\u0442\u0441\u044F \u043F\u0440\u0438 ${minDryMl} \u043C\u043B/\u043B`;
    const monoMax = fillRow("mono", v.mono, monoLimit);
    const dryMax = fillRow("dry", v.dry, dryLimit);
    this._maxVariants = {
      mono: monoMax,
      dry: dryMax,
      taml: v.taml,
      tbml: v.tbml
    };
    for (const variant of ["mono", "dry"]) {
      const maxL = this._maxVariants[variant];
      const input = document.getElementById(`max-${variant}-target`);
      if (input && maxL) {
        const maxMl = (v.taml / maxL).toFixed(1);
        input.value = maxMl;
        this._calcBreakdown(variant, parseFloat(maxMl));
      }
    }
    panel.classList.remove("d-none");
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  /**
   * Применить выбранный вариант максимального концентрата
   */
  _applyMaxVariant(variantKey) {
    if (!this.model || !this._maxVariants) return;
    const m = this.model;
    const v = this._maxVariants;
    const maxL = v[variantKey];
    if (!maxL) return;
    m.conc_target_litres_a = maxL;
    m.conc_target_litres_b = maxL;
    m.conc_target_litres_micro = maxL;
    m.conc_ab_volume = maxL;
    m.conc_fix_ab = true;
    const abInput = document.getElementById("conc-ab-volume");
    if (abInput) abInput.value = maxL;
    this._updateConcLabel();
    m._recalcConcentrates();
    this._onModelChange();
  }
  /**
   * Показать детальный разбор по солям при заданном мл/л
   * variant: 'mono' | 'dry'
   * targetMl: желаемое мл/л
   */
  _calcBreakdown(variant, targetMl) {
    if (!this.model) return;
    const m = this.model;
    const litres = m.litres || 1;
    const v = this._calcMaxVariants();
    const el = document.getElementById(`max-${variant}-breakdown`);
    if (!el) return;
    const mlStatEl = document.getElementById(`max-${variant}-ml`);
    if (mlStatEl) mlStatEl.textContent = targetMl.toFixed(1);
    const concLitresA = v.taml / targetMl;
    const concLitresB = v.tbml / targetMl;
    const lStatEl = document.getElementById(`max-${variant}-l`);
    if (lStatEl) lStatEl.textContent = `${Math.round(Math.min(concLitresA, concLitresB))} \u043B`;
    const SALTS = [
      { ml: "ml_cano3", tara: "tara_cano3", sol: "gl_cano3", price: "p_cano3", name: "Ca(NO\u2083)\u2082", group: "\u0410" },
      { ml: "ml_kno3", tara: "tara_kno3", sol: "gl_kno3", price: "p_kno3", name: "KNO\u2083", group: "\u0410" },
      { ml: "ml_nh4no3", tara: "tara_nh4no3", sol: "gl_nh4no3", price: "p_nh4no3", name: "NH\u2084NO\u2083", group: "\u0410" },
      { ml: "ml_mgno3", tara: "tara_mgno3", sol: "gl_mgno3", price: "p_mgno3", name: "Mg(NO\u2083)\u2082", group: "\u0410" },
      { ml: "ml_cacl2", tara: "tara_cacl2", sol: "gl_cacl2", price: "p_cacl2", name: "CaCl\u2082", group: "\u0410" },
      { ml: "ml_mgso4", tara: "tara_mgso4", sol: "gl_mgso4", price: "p_mgso4", name: "MgSO\u2084", group: "\u0411" },
      { ml: "ml_kh2po4", tara: "tara_kh2po4", sol: "gl_kh2po4", price: "p_kh2po4", name: "KH\u2082PO\u2084", group: "\u0411" },
      { ml: "ml_k2so4", tara: "tara_k2so4", sol: "gl_k2so4", price: "p_k2so4", name: "K\u2082SO\u2084", group: "\u0411" }
    ];
    const rows = SALTS.filter((s) => (m[s.ml] || 0) > 0).map((s) => {
      const concL = s.group === "\u0410" ? concLitresA : concLitresB;
      const tara = m[s.tara] || 1e3;
      const mlPerLitre = m[s.ml] / litres;
      if (variant === "mono") {
        const needed = mlPerLitre * concL;
        const ok = needed <= tara;
        const icon = ok ? "\u2705" : "\u274C";
        const hint = ok ? `\u043D\u0443\u0436\u043D\u043E ${needed.toFixed(0)} \u043C\u043B / \u0444\u043B\u0430\u043A\u043E\u043D ${tara} \u043C\u043B` : `\u043D\u0443\u0436\u043D\u043E ${needed.toFixed(0)} \u043C\u043B, \u043D\u043E \u0444\u043B\u0430\u043A\u043E\u043D ${tara} \u043C\u043B \u2014 \u043D\u0435\u0445\u0432\u0430\u0442\u0430\u0435\u0442 ${(needed - tara).toFixed(0)} \u043C\u043B`;
        return `<div class="ohpg-bd-row ${ok ? "" : "ohpg-bd-row--bad"}">
                        <span class="ohpg-bd-icon">${icon}</span>
                        <span class="ohpg-bd-name">${s.name} <span class="ohpg-bd-group">${s.group}</span></span>
                        <span class="ohpg-bd-hint">${hint}</span>
                    </div>`;
      } else {
        const glVal = m[s.sol] || 1;
        const grams = mlPerLitre * concL * glVal / tara;
        const bucketL = (s.group === "\u0410" ? v.taml : v.tbml) / 1e3;
        const concGperL = grams / bucketL;
        const solLimit = SOLUBILITY_LIMITS[s.sol] || glVal;
        const ok = concGperL <= solLimit;
        const icon = ok ? "\u2705" : "\u274C";
        const pricePerKg = m[s.price] || 0;
        const costStr = pricePerKg > 0 ? ` \xB7 <b>${(grams * pricePerKg / 1e3).toFixed(2)} \u20BD</b>` : "";
        const hint = ok ? `\u0437\u0430\u0441\u044B\u043F\u0430\u0442\u044C ${grams.toFixed(1)} \u0433 \u2192 ${concGperL.toFixed(1)} \u0433/\u043B (\u043B\u0438\u043C\u0438\u0442 ${solLimit} \u0433/\u043B)${costStr}` : `\u0437\u0430\u0441\u044B\u043F\u0430\u0442\u044C ${grams.toFixed(1)} \u0433 \u2192 ${concGperL.toFixed(1)} \u0433/\u043B \u2014 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 ${solLimit} \u0433/\u043B \u2757\u043D\u0435 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0438\u0442\u0441\u044F!${costStr}`;
        return `<div class="ohpg-bd-row ${ok ? "" : "ohpg-bd-row--bad"}">
                        <span class="ohpg-bd-icon">${icon}</span>
                        <span class="ohpg-bd-name">${s.name} <span class="ohpg-bd-group">${s.group}</span></span>
                        <span class="ohpg-bd-hint">${hint}</span>
                    </div>`;
      }
    });
    let footer = "";
    if (variant === "dry") {
      const calcTotals = (group) => {
        const bucketL = (group === "\u0410" ? v.taml : v.tbml) / 1e3;
        const concL = group === "\u0410" ? concLitresA : concLitresB;
        let gperL = 0, cost = 0;
        for (const s of SALTS.filter((s2) => s2.group === group && (m[s2.ml] || 0) > 0)) {
          const mlPerLitre = m[s.ml] / litres;
          const tara = m[s.tara] || 1e3;
          const grams = mlPerLitre * concL * (m[s.sol] || 1) / tara;
          gperL += grams / bucketL;
          const p = m[s.price] || 0;
          if (p > 0) cost += grams * p / 1e3;
        }
        return { gperL, cost };
      };
      const totA = calcTotals("\u0410");
      const totB = calcTotals("\u0411");
      const PRACTICAL_LIMIT = 800;
      const warnA = totA.gperL > PRACTICAL_LIMIT, warnB = totB.gperL > PRACTICAL_LIMIT;
      const hasCost = totA.cost > 0 || totB.cost > 0;
      footer = `<div class="ohpg-bd-total ${warnA || warnB ? "ohpg-bd-total--warn" : ""}">\u26A0\uFE0F \u0421\u0443\u043C\u043C\u0430\u0440\u043D\u043E \u0432 \u0431\u0430\u043A\u0435 \u0410: <b>${totA.gperL.toFixed(0)} \u0433/\u043B</b>` + (warnA ? ` \u2014 \u0432\u044B\u0441\u043E\u043A\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430, \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430 \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0438\u043C\u043E\u0441\u0442\u044C!` : "") + ` &nbsp;|&nbsp; \u0411: <b>${totB.gperL.toFixed(0)} \u0433/\u043B</b>` + (warnB ? ` \u2014 \u0432\u044B\u0441\u043E\u043A\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430!` : "") + (hasCost ? `<br>\u{1F4B0} \u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0437\u0430\u043B\u0438\u0432\u043A\u0438: \u0410 \u2014 <b>${totA.cost.toFixed(2)} \u20BD</b> &nbsp;|&nbsp; \u0411 \u2014 <b>${totB.cost.toFixed(2)} \u20BD</b>` : "") + `<br><small>\u0421\u043E\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442\u0441\u044F \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E; \u0441\u043E\u0432\u043C\u0435\u0441\u0442\u043D\u043E\u0435 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043D\u0438\u0436\u0435 \u043D\u043E\u0440\u043C\u044B.</small></div>`;
    }
    el.innerHTML = rows.join("") + footer;
    el.classList.remove("d-none");
  }
  /**
   * Установить объём для Микро концентрата
   */
  _setMicroVolume(volumeNum) {
    if (!this.model) return;
    const m = this.model;
    const vol = volumeNum || 1e3;
    const microMlFull = document.getElementById("micro-ml-full");
    const microMlPerLiter = document.getElementById("micro-ml-per-liter");
    m.conc_micro_volume = vol;
    m.conc_fix_micro = true;
    if (microMlFull) microMlFull.classList.add("d-none");
    if (microMlPerLiter) microMlPerLiter.classList.remove("d-none");
    this._updateConcLabel();
    m._recalcConcentrates();
    this._onModelChange();
  }
  /**
   * Обновить лейбл концентратов
   */
  _updateConcLabel() {
    const m = this.model;
    const label = document.getElementById("conc-litres-label");
    if (!label) return;
    const abVol = m.conc_ab_volume || 100;
    const microVol = m.conc_micro_volume || 1e3;
    label.innerHTML = `<span style="color: #059669;">\u0410/\u0411 ${abVol}\u043B, \u0412 ${microVol}\u043B</span>`;
  }
  /**
   * Восстановить состояние input'ов фикс концентратов из модели
   */
  _restoreFixedCheckboxes() {
    const m = this.model;
    const abInput = document.getElementById("conc-ab-volume");
    const microInput = document.getElementById("conc-micro-volume");
    const microMlFull = document.getElementById("micro-ml-full");
    const microMlPerLiter = document.getElementById("micro-ml-per-liter");
    const abVol = m.conc_ab_volume || 100;
    if (abInput) {
      abInput.value = abVol;
    }
    if (microInput) {
      microInput.value = m.conc_micro_volume || 1e3;
    }
    m.conc_target_litres_a = abVol;
    m.conc_target_litres_b = abVol;
    m.conc_target_litres_micro = abVol;
    if (microMlFull) microMlFull.classList.add("d-none");
    if (microMlPerLiter) microMlPerLiter.classList.remove("d-none");
    this._updateConcLabel();
    m._recalcConcentrates();
    this._onModelChange();
  }
  /**
   * Установить значение поля
   */
  set(field, value) {
    if (!this.model) return;
    const oldValue = this.model[field];
    this.history.record(field, oldValue, value);
    const handler = RATIO_HANDLERS[field];
    if (handler && handler(this.model, value)) return;
    if (field.match(/_(0|1|2|k)$/)) {
      this.model[field] = value;
      return;
    }
    this.model.recalc(field, value);
  }
  /**
   * Принудительное обновление DOM из модели
   */
  updateDOM() {
    if (!this.model) return;
    this.model._updateDOM();
    this._onModelChange();
  }
  /**
   * Пересчёт корректора раствора
   * - Изменение элементов → пересчёт EC
   * - Изменение EC → масштабирование элементов
   * @param {string} changedField - поле которое было изменено
   */
  _recalcCorrector(changedField = null) {
    if (this._recalcCorrectorRunning) return;
    this._recalcCorrectorRunning = true;
    try {
      if (!this.model) return;
      const m = this.model;
      const MM_N = 14.0067, MM_Ca = 40.078, MM_Mg = 24.305, MM_K = 39.0983;
      const calcEC2 = (n, ca, mg, k) => {
        if (Math.abs(ca) < 0.01 && Math.abs(mg) < 0.01 && Math.abs(k) < 0.01) return 0;
        const ratio = m.nh4_nh3_ratio || 0.1;
        const nh4 = n * ratio / (1 + ratio);
        const a = nh4 * MM_Ca * MM_Mg * MM_K;
        const b = ca * MM_N * MM_Mg * MM_K;
        const c = mg * MM_N * MM_Ca * MM_K;
        const d = k * MM_N * MM_Ca * MM_Mg;
        const e = MM_N * MM_Ca * MM_Mg * MM_K;
        if (e === 0) return 0;
        const ec = 0.095 * (a + 2 * b + 2 * c + d + 2 * e) / e;
        return Math.round(ec * 100) / 100;
      };
      const ppmFields = ["n", "p", "k", "ca", "mg", "s"];
      const suffix = changedField ? changedField.slice(-2) : null;
      const baseField = changedField ? changedField.slice(0, -2) : null;
      if (baseField === "ec" && (suffix === "_1" || suffix === "_2")) {
        const newEC = m[changedField] || 0;
        const oldEC = calcEC2(
          m["n" + suffix] || 0,
          m["ca" + suffix] || 0,
          m["mg" + suffix] || 0,
          m["k" + suffix] || 0
        );
        if (oldEC > 0.01 && newEC > 0) {
          const scale = newEC / oldEC;
          ppmFields.forEach((f) => {
            m[f + suffix] = Math.round((m[f + suffix] || 0) * scale * 100) / 100;
          });
        }
      }
      const v1 = m.v_1 || 0;
      const v2 = m.v_2 || 0;
      const vk = v2 - v1;
      ppmFields.forEach((f) => {
        const ppm1 = m[f + "_1"] || 0;
        const ppm2 = m[f + "_2"] || 0;
        if (Math.abs(vk) > 0.01) {
          m[f + "_k"] = Math.round((ppm2 * v2 - ppm1 * v1) / vk * 100) / 100;
        } else {
          m[f + "_k"] = Math.round((ppm2 - ppm1) * 100) / 100;
        }
      });
      const newEC1 = calcEC2(m.n_1 || 0, m.ca_1 || 0, m.mg_1 || 0, m.k_1 || 0);
      const newEC2 = calcEC2(m.n_2 || 0, m.ca_2 || 0, m.mg_2 || 0, m.k_2 || 0);
      if (changedField !== "ec_1") m.ec_1 = newEC1;
      if (changedField !== "ec_2") m.ec_2 = newEC2;
      const newECk = calcEC2(m.n_k || 0, m.ca_k || 0, m.mg_k || 0, m.k_k || 0);
      m.ec_k = newECk;
      m.v_k = Math.round(((m.v_2 || 0) - (m.v_1 || 0)) * 10) / 10;
      document.querySelectorAll('input[data-field$="_1"], input[data-field$="_2"]').forEach((el) => {
        const field = el.dataset.field;
        if (m[field] !== void 0) el.value = m[field];
      });
      document.querySelectorAll('[data-field$="_k"]').forEach((el) => {
        const field = el.dataset.field;
        if (m[field] !== void 0) {
          el.textContent = m[field];
          el.classList.toggle("negative-value", m[field] < 0);
        }
      });
    } finally {
      this._recalcCorrectorRunning = false;
    }
  }
  _hideLoader() {
    const loader = document.getElementById("loading-overlay");
    if (loader) loader.style.display = "none";
    const app = document.getElementById("calculator-app");
    if (app) app.style.display = "block";
  }
  _showError(msg) {
    const loader = document.getElementById("loading-overlay");
    if (loader) {
      loader.innerHTML = `
                <div class="error-message" style="color: red; padding: 20px;">
                    <h2>\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438</h2>
                    <p>${msg}</p>
                </div>
            `;
    }
  }
  // === API для отладки ===
  getJSON() {
    return this.history.toJSON();
  }
  copyJSON() {
    navigator.clipboard.writeText(this.getJSON()).then(() => {
      console.log("[Controller] JSON \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D");
    });
  }
  getHistory() {
    return this.history.entries;
  }
  clearHistory() {
    this.history.clear();
  }
  /**
   * Сохранить профиль на сервер
   */
  async saveProfile() {
    const profileId2 = window.__PROFILE_ID__;
    const demoMode = window.__DEMO_MODE__;
    if (!profileId2 || demoMode) {
      this._saveDemoProfile();
      this._showSaveNotification("\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E");
      onProfileSaved();
      return;
    }
    try {
      const data = this.model.exportData ? this.model.exportData() : this.model.toJSON ? this.model.toJSON() : {};
      const name = this.model.profile_name || null;
      const body = { data };
      if (name) {
        body.name = name;
      }
      const response = await fetch(`/api/v2/profiles/${profileId2}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": this._getCSRFToken()
        },
        body: JSON.stringify(body)
      });
      if (!response.ok) {
        throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F: ${response.status}`);
      }
      this._showSaveNotification("\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D");
      console.log("[Controller] \u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440");
      onProfileSaved();
    } catch (error) {
      console.error("[Controller] \u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F:", error);
      this._showSaveNotification("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F", true);
    }
  }
  _getCSRFToken() {
    const cookie = document.cookie.split(";").find((c) => c.trim().startsWith("csrftoken="));
    return cookie ? cookie.split("=")[1] : "";
  }
  _showSaveNotification(message, isError = false) {
    const existing = document.querySelector(".save-notification");
    if (existing) existing.remove();
    const notification = document.createElement("div");
    notification.className = "save-notification";
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            background: ${isError ? "#ef4444" : "#22c55e"};
            color: white;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    }, 2e3);
  }
};
var instance = null;
async function initController() {
  if (instance) {
    console.warn("[Controller] \u0423\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440");
    return instance;
  }
  instance = new CalculatorController();
  await instance.init();
  window.hpgController = instance;
  return instance;
}
function getController4() {
  return instance;
}
window.getController = getController4;

// app/calc/static/calc/v2/js/ohpg-bundle.js
init_utils();

// app/calc/static/calc/v2/js/ohpg-presets.js
var _cache = null;
var _loading = false;
var _communityCache = null;
var _communityLoading = false;
async function _loadPresets() {
  if (_cache) return _cache;
  if (_loading) {
    await new Promise((resolve) => {
      const poll = setInterval(() => {
        if (!_loading) {
          clearInterval(poll);
          resolve();
        }
      }, 50);
    });
    return _cache;
  }
  _loading = true;
  try {
    const resp = await fetch("/calc/api/presets/?grouped=1", { credentials: "same-origin" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const byKey = {};
    for (const cat of data.categories) {
      for (const preset of cat.presets) {
        byKey[preset.key] = preset;
      }
    }
    _cache = { categories: data.categories, byKey };
  } finally {
    _loading = false;
  }
  return _cache;
}
var currentSubstrate2 = "hydro";
async function showPresetsModal() {
  const modal = document.getElementById("presets-modal");
  modal.classList.remove("d-none");
  const tbody = document.getElementById("preset-table-body");
  if (tbody && !_cache) {
    tbody.innerHTML = '<tr><td colspan="8" class="text-center py-3"><span class="spinner-border spinner-border-sm"></span></td></tr>';
  }
  try {
    await _loadPresets();
  } catch (err) {
    if (tbody) {
      tbody.innerHTML = `<tr><td colspan="8" class="text-center text-danger py-3">\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043F\u0440\u0435\u0441\u0435\u0442\u043E\u0432: ${err.message}</td></tr>`;
    }
    return;
  }
  renderPresetTable(currentSubstrate2);
}
function closePresetsModal() {
  document.getElementById("presets-modal").classList.add("d-none");
}
function renderPresetTable(substrate) {
  if (!_cache && substrate !== "community") return;
  currentSubstrate2 = substrate;
  const isCommunity = substrate === "community";
  document.querySelectorAll(".preset-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.substrate === substrate);
  });
  const communityPanel = document.getElementById("community-tab-panel");
  const searchWrap = document.querySelector(".preset-search-wrap");
  const modeInfoEl = document.querySelector(".preset-mode-info");
  const tableWrap = document.querySelector(".preset-table-wrap");
  const microDetailsEl = document.querySelector(".preset-micro-details");
  if (isCommunity) {
    if (communityPanel) communityPanel.style.display = "block";
    if (searchWrap) searchWrap.style.display = "none";
    if (modeInfoEl) modeInfoEl.style.display = "none";
    if (tableWrap) tableWrap.style.display = "none";
    if (microDetailsEl) microDetailsEl.style.display = "none";
    document.getElementById("boost-explanation")?.classList.add("d-none");
    document.getElementById("preset-crops-source")?.classList.add("d-none");
    const cs = document.getElementById("community-search");
    if (cs) cs.value = "";
    _loadCommunityForPresetsModal();
    return;
  }
  if (communityPanel) communityPanel.style.display = "none";
  if (searchWrap) searchWrap.style.display = "";
  if (modeInfoEl) modeInfoEl.style.display = "";
  if (tableWrap) tableWrap.style.display = "";
  if (!_cache) return;
  const catData = _cache.categories.find((c) => c.key === substrate);
  const isBoostMode = substrate === "boost";
  const modeInfo = document.querySelector(".preset-mode-info");
  const modeDesc = document.getElementById("preset-mode-description");
  if (modeDesc) {
    if (isBoostMode) {
      modeInfo?.classList.add("boost-mode");
      modeDesc.innerHTML = `<strong>${t("preset_boost_mode")}</strong> ${t("preset_boost_warning")}`;
    } else {
      modeInfo?.classList.remove("boost-mode");
      modeDesc.innerHTML = catData ? `<strong>${catData.name}:</strong> ${catData.desc}` : "";
    }
  }
  const boostExpl = document.getElementById("boost-explanation");
  if (boostExpl) {
    boostExpl.classList.toggle("d-none", !isBoostMode);
  }
  const cropsSource = document.getElementById("preset-crops-source");
  if (cropsSource) {
    cropsSource.classList.toggle("d-none", substrate !== "crop");
  }
  if (!catData) {
    const tbody2 = document.getElementById("preset-table-body");
    if (tbody2) tbody2.innerHTML = `<tr><td colspan="8" class="text-center text-muted py-3">\u041D\u0435\u0442 \u043F\u0440\u0435\u0441\u0435\u0442\u043E\u0432</td></tr>`;
    return;
  }
  const tbody = document.getElementById("preset-table-body");
  if (tbody) {
    tbody.innerHTML = catData.presets.map((preset) => {
      const isBoost = preset.key.startsWith("boost_");
      const rowClass = isBoost ? "preset-row-boost" : "";
      const btnClass = isBoost ? "boost" : "";
      const renderValue = (field) => {
        const val = preset.nutrients[field];
        if (val === void 0 || val === null || val === 0) return "\u2014";
        if (typeof val === "string") return `<span class="preset-value-changed">${val}</span>`;
        return val;
      };
      return `
                <tr class="${rowClass}">
                    <td>
                        <div class="ohpg-phase-name">${preset.name}</div>
                        <div class="ohpg-hint-small">${preset.desc}</div>
                    </td>
                    <td>${renderValue("n")}</td>
                    <td>${renderValue("p")}</td>
                    <td>${renderValue("k")}</td>
                    <td>${renderValue("ca")}</td>
                    <td>${renderValue("mg")}</td>
                    <td>${renderValue("s")}</td>
                    <td>
                        <button class="preset-apply-btn ${btnClass}" data-action="applyPreset" data-preset="${preset.key}">
                            ${isBoost ? t("preset_btn_boost") : t("preset_btn_select")}
                        </button>
                    </td>
                </tr>
            `;
    }).join("");
  }
  const microTbody = document.getElementById("preset-micro-table-body");
  if (microTbody) {
    const microDetails = document.querySelector(".preset-micro-details");
    if (!isBoostMode) {
      if (microDetails) microDetails.style.display = "block";
      microTbody.innerHTML = catData.presets.map((preset) => `
                <tr>
                    <td>${preset.name}</td>
                    <td>${preset.nutrients.fe || "\u2014"}</td>
                    <td>${preset.nutrients.mn || "\u2014"}</td>
                    <td>${preset.nutrients.b || "\u2014"}</td>
                    <td>${preset.nutrients.zn || "\u2014"}</td>
                    <td>${preset.nutrients.cu || "\u2014"}</td>
                    <td>${preset.nutrients.mo || "\u2014"}</td>
                </tr>
            `).join("");
    } else {
      if (microDetails) microDetails.style.display = "none";
    }
  }
}
function applyPreset(presetKey, getController10, checkAntagonisms2) {
  if (!_cache) return;
  const preset = _cache.byKey[presetKey];
  if (!preset) return;
  const ctrl = getController10();
  if (!ctrl || !ctrl.model) return;
  const macroOrder = ["n", "p", "k", "ca", "mg", "s"];
  const microOrder = ["fe", "mn", "b", "zn", "cu", "mo"];
  const applyField = (field) => {
    const val = preset.nutrients[field];
    if (val === void 0) return;
    if (typeof val === "string" && val.includes("%")) {
      const percent = parseFloat(val) / 100;
      const current = ctrl.model[field] || 0;
      ctrl.model.recalc(field, Math.round(current * (1 + percent)));
    } else {
      ctrl.model.recalc(field, val);
    }
  };
  for (const field of macroOrder) applyField(field);
  for (const field of microOrder) applyField(field);
  if (checkAntagonisms2) checkAntagonisms2();
  closePresetsModal();
  if (presetKey.startsWith("boost_")) {
    const warnings = {
      boost_p: t("preset_p_boost_activated"),
      boost_k: t("preset_k_boost_activated"),
      boost_ca: t("preset_ca_boost_activated"),
      boost_b: t("preset_b_boost_activated"),
      boost_mg: t("preset_mg_boost_activated"),
      boost_fe: t("preset_fe_boost_activated")
    };
    showBoostWarning(warnings[presetKey] || t("preset_boost_activated"));
  }
  _trackPresetUsage(presetKey);
}
function _trackPresetUsage(presetKey) {
  const csrfToken = document.cookie.split("; ").find((row) => row.startsWith("csrftoken="))?.split("=")[1];
  fetch(`/calc/api/presets/${encodeURIComponent(presetKey)}/track/`, {
    method: "POST",
    headers: csrfToken ? { "X-CSRFToken": csrfToken } : {},
    credentials: "same-origin"
  }).catch(() => {
  });
}
function showBoostWarning(message) {
  document.querySelector(".boost-warning")?.remove();
  const warning = document.createElement("div");
  warning.className = "boost-warning";
  warning.innerHTML = `
        <i class="bi bi-exclamation-triangle-fill"></i>
        <span>${message}</span>
        <button data-action="removeParent">&times;</button>
    `;
  document.querySelector(".calc-toolbar").after(warning);
  setTimeout(() => warning.remove(), 1e4);
}
function initPresetTabs() {
  document.querySelectorAll(".preset-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const searchInput = document.getElementById("preset-search");
      if (searchInput) searchInput.value = "";
      renderPresetTable(tab.dataset.substrate);
    });
  });
}
async function _loadCommunityForPresetsModal() {
  const container = document.getElementById("community-tab-list");
  if (!container) return;
  if (_communityCache) {
    _renderCommunityInPresetsModal(_communityCache);
    return;
  }
  if (_communityLoading) return;
  _communityLoading = true;
  container.innerHTML = '<div class="text-center text-muted py-3"><span class="spinner-border spinner-border-sm"></span></div>';
  try {
    const resp = await fetch("/api/v2/community-profiles/", { credentials: "same-origin" });
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    const data = await resp.json();
    _communityCache = data.sections || [];
    _renderCommunityInPresetsModal(_communityCache);
  } catch (_e) {
    if (container) container.innerHTML = '<div class="text-center text-danger py-3 small">\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438</div>';
  } finally {
    _communityLoading = false;
  }
}
function _renderCommunityInPresetsModal(sections) {
  const container = document.getElementById("community-tab-list");
  if (!container) return;
  if (!sections || sections.length === 0) {
    container.innerHTML = '<div class="text-center text-muted py-3 small">\u041D\u0435\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u0435\u0439</div>';
    return;
  }
  let html = "";
  for (const section of sections) {
    if (section.key === "presets") continue;
    if (!section.items || section.items.length === 0) continue;
    for (const item of section.items) {
      const ps = (item.profile_string || "").replace(/"/g, "&quot;");
      const name = (item.name || "").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      let npkHint = "";
      try {
        const pairs = (item.profile_string || "").split(/\s+/);
        const map = {};
        pairs.forEach((p) => {
          const [k, v] = p.split("=");
          if (k && v) map[k.toUpperCase()] = parseFloat(v);
        });
        if (map["N"] || map["K"]) {
          npkHint = `N:${map["N"] || 0} P:${map["P"] || 0} K:${map["K"] || 0}`;
        }
      } catch (_) {
      }
      html += `<tr class="preset-row" data-action="applyCommunityFromPresets" data-community-profile="${ps}" style="cursor:pointer;">
                <td>
                    <div class="ohpg-phase-name">${name}</div>
                    ${npkHint ? `<div class="ohpg-hint-small">${npkHint}</div>` : ""}
                </td>
                <td><button class="preset-apply-btn" data-action="applyCommunityFromPresets" data-community-profile="${ps}">${t("preset_btn_select")}</button></td>
            </tr>`;
    }
  }
  if (!html) {
    container.innerHTML = '<div class="text-center text-muted py-3 small">\u041D\u0435\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u0435\u0439</div>';
    return;
  }
  container.innerHTML = `<div class="preset-table-wrap"><table class="preset-table">
        <tbody>${html}</tbody>
    </table></div>`;
}
function initPresetSearch() {
  const input = document.getElementById("preset-search");
  if (!input) return;
  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    const rows = document.querySelectorAll("#preset-table-body tr");
    rows.forEach((row) => {
      if (row.classList.contains("preset-separator-row")) {
        row.style.display = query ? "none" : "";
        return;
      }
      const name = row.querySelector(".ohpg-phase-name")?.textContent?.toLowerCase() || "";
      const hint = row.querySelector(".ohpg-hint-small")?.textContent?.toLowerCase() || "";
      row.style.display = !query || name.includes(query) || hint.includes(query) ? "" : "none";
    });
  });
}

// app/calc/static/calc/v2/js/ohpg-journal.js
var JOURNAL_STORAGE_KEY = "hpg_journal";
var journalEntries = [];
var _profileId = null;
var _isAuthenticated = false;
function setProfileContext(profileId2, isAuthenticated) {
  _profileId = profileId2;
  _isAuthenticated = isAuthenticated;
}
function getJournalTypeLabels() {
  return {
    observation: { label: t("journal_type_observation"), icon: "bi-eye", color: "#6b7280" },
    solution_change: { label: t("journal_type_solution_change"), icon: "bi-arrow-repeat", color: "#3b82f6" },
    watering: { label: t("journal_type_watering"), icon: "bi-droplet", color: "#0ea5e9" },
    problem: { label: t("journal_type_problem"), icon: "bi-exclamation-triangle", color: "#ef4444" },
    harvest: { label: t("journal_type_harvest"), icon: "bi-basket", color: "#10b981" },
    other: { label: t("journal_type_other"), icon: "bi-three-dots", color: "#9ca3af" }
  };
}
var JOURNAL_TYPE_LABELS = null;
function loadJournal() {
  try {
    const data = localStorage.getItem(JOURNAL_STORAGE_KEY);
    journalEntries = data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("[Journal] \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 localStorage:", e);
    journalEntries = [];
  }
  return journalEntries;
}
function saveJournal() {
  try {
    localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(journalEntries));
  } catch (e) {
    console.error("[Journal] \u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F localStorage:", e);
  }
}
function getJournalEntries() {
  return journalEntries;
}
function getCsrf() {
  return document.querySelector("[name=csrfmiddlewaretoken]")?.value || document.cookie.match(/csrftoken=([^;]+)/)?.[1] || "";
}
async function loadJournalFromServer(profileId2) {
  if (!profileId2) return false;
  try {
    const resp = await fetch(`/api/v2/journal/?profile=${profileId2}`, {
      headers: { "Accept": "application/json" }
    });
    if (!resp.ok) return false;
    const data = await resp.json();
    const entries = data.results || data;
    journalEntries = entries.map((e) => _serverToLocal(e));
    console.log(`[Journal] \u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: ${journalEntries.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`);
    return true;
  } catch (err) {
    console.error("[Journal] \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430:", err);
    return false;
  }
}
function _serverToLocal(e) {
  return {
    id: String(e.id),
    serverId: e.id,
    timestamp: e.created_at,
    type: e.entry_type,
    text: e.text,
    metrics: {
      ph: e.ph,
      ec: e.ec,
      temp: e.temp
    },
    box_id: e.box_id || null,
    mixer_id: e.mixer_id || null,
    profile_snapshot: e.profile_snapshot || null,
    solution_cost: e.solution_cost || null,
    harvest_grams: e.harvest_grams || null,
    photo_url: e.photo_url || null,
    can_delete: e.can_delete !== false
  };
}
async function _createEntryOnServer(formData) {
  const resp = await fetch("/api/v2/journal/", {
    method: "POST",
    headers: { "X-CSRFToken": getCsrf() },
    body: formData
  });
  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(JSON.stringify(err));
  }
  return resp.json();
}
async function _deleteEntryOnServer(serverId) {
  const resp = await fetch(`/api/v2/journal/${serverId}/`, {
    method: "DELETE",
    headers: { "X-CSRFToken": getCsrf() }
  });
  return resp.ok || resp.status === 204;
}
async function addJournalEntry(getController10, updateResetJournalDropdown, prefillJournalMetrics2) {
  const text = document.getElementById("journal-entry-text").value.trim();
  if (!text) {
    alert(t("journal_enter_text"));
    return;
  }
  const controller = getController10();
  const model = controller?.model;
  const includeSnapshot = document.getElementById("journal-entry-snapshot").checked;
  const photoInput = document.getElementById("journal-entry-photo");
  const photoFile = photoInput?.files?.[0] || null;
  if (_isAuthenticated && _profileId) {
    const formData = new FormData();
    formData.append("profile", _profileId);
    formData.append("entry_type", document.getElementById("journal-entry-type").value);
    formData.append("text", text);
    const ph = parseFloat(document.getElementById("journal-entry-ph").value);
    const ec = parseFloat(document.getElementById("journal-entry-ec").value);
    const temp = parseFloat(document.getElementById("journal-entry-temp").value);
    if (!isNaN(ph)) formData.append("ph", ph);
    if (!isNaN(ec)) formData.append("ec", ec);
    if (!isNaN(temp)) formData.append("temp", temp);
    const boxId = document.getElementById("journal-entry-box").value;
    const mixerId = document.getElementById("journal-entry-mixer").value;
    if (boxId) formData.append("box_id", boxId);
    if (mixerId) formData.append("mixer_id", mixerId);
    if (includeSnapshot && model) {
      formData.append("profile_snapshot", JSON.stringify(model.toJSON()));
    }
    if (photoFile) formData.append("photo", photoFile);
    const dateInput2 = document.getElementById("journal-entry-date");
    if (dateInput2?.value) formData.append("created_at", new Date(dateInput2.value).toISOString());
    try {
      const serverEntry = await _createEntryOnServer(formData);
      journalEntries.unshift(_serverToLocal(serverEntry));
    } catch (err) {
      console.error("[Journal] \u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440:", err);
      alert(t("error_network") || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F");
      return;
    }
  } else {
    const entry = {
      id: Date.now().toString(),
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type: document.getElementById("journal-entry-type").value,
      text,
      metrics: {
        ph: parseFloat(document.getElementById("journal-entry-ph").value) || null,
        ec: parseFloat(document.getElementById("journal-entry-ec").value) || null,
        temp: parseFloat(document.getElementById("journal-entry-temp").value) || null
      },
      box_id: document.getElementById("journal-entry-box").value || null,
      mixer_id: document.getElementById("journal-entry-mixer").value || null,
      profile_snapshot: includeSnapshot && model ? model.toJSON() : null
    };
    journalEntries.unshift(entry);
    saveJournal();
  }
  if (updateResetJournalDropdown) updateResetJournalDropdown();
  document.getElementById("journal-entry-text").value = "";
  document.getElementById("journal-entry-snapshot").checked = true;
  if (photoInput) {
    photoInput.value = "";
    _updatePhotoPreview(null);
  }
  const dateInput = document.getElementById("journal-entry-date");
  if (dateInput) dateInput.value = "";
  if (prefillJournalMetrics2) prefillJournalMetrics2();
  renderJournalEntries();
  console.log("[Journal] \u0417\u0430\u043F\u0438\u0441\u044C \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430");
}
async function deleteJournalEntry(id, isJournalPublic2, isJournalModerated2, updateResetJournalDropdown) {
  if (isJournalModerated2) {
    alert(t("journal_cannot_delete_moderated"));
    return;
  }
  if (isJournalPublic2) {
    alert(t("journal_cannot_delete_public"));
    return;
  }
  if (!confirm(t("journal_confirm_delete"))) return;
  const entry = journalEntries.find((e) => e.id === id);
  if (entry?.serverId && _isAuthenticated) {
    const ok = await _deleteEntryOnServer(entry.serverId);
    if (!ok) {
      alert(t("error_network") || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F");
      return;
    }
  }
  journalEntries = journalEntries.filter((e) => e.id !== id);
  if (!_isAuthenticated || !_profileId) saveJournal();
  if (updateResetJournalDropdown) updateResetJournalDropdown();
  renderJournalEntries();
}
function loadJournalSnapshot(id, getController10, closeProfileSettings2) {
  const entry = journalEntries.find((e) => e.id === id);
  if (!entry || !entry.profile_snapshot) {
    alert(t("journal_snapshot_not_found"));
    return;
  }
  if (!confirm(t("journal_confirm_load"))) return;
  const controller = getController10();
  const model = controller?.model;
  if (!model) return;
  const data = entry.profile_snapshot;
  Object.keys(data).forEach((field) => {
    if (field !== "pk" && field !== "timestamp") {
      model[field] = data[field];
    }
  });
  if (model.recalc) model.recalc();
  if (controller.updateDOM) controller.updateDOM();
  if (controller.saveToLocalStorage) controller.saveToLocalStorage();
  if (closeProfileSettings2) closeProfileSettings2();
  console.log("[Journal] \u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D \u0438\u0437 \u0437\u0430\u043F\u0438\u0441\u0438:", entry.timestamp);
}
function updateJournalPublicUI(isJournalPublic2, isJournalModerated2) {
  const label = document.getElementById("journal-public-label");
  const btn = document.getElementById("toggle-journal-public-btn");
  const warning = document.getElementById("journal-public-warning");
  if (!label || !btn) return;
  if (isJournalModerated2) {
    label.textContent = t("journal_status_moderated");
    label.style.color = "#059669";
    btn.innerHTML = `<i class="bi bi-check-circle"></i> ${t("journal_published")}`;
    btn.style.background = "#6b7280";
    btn.disabled = true;
    if (warning) {
      warning.innerHTML = `<i class="bi bi-shield-check"></i> ${t("journal_moderated")}`;
      warning.style.background = "#d1fae5";
      warning.style.color = "#065f46";
      warning.style.display = "block";
    }
  } else if (isJournalPublic2) {
    label.textContent = t("journal_status_pending");
    label.style.color = "#d97706";
    btn.innerHTML = `<i class="bi bi-lock"></i> ${t("journal_hide")}`;
    btn.style.background = "#ef4444";
    btn.disabled = false;
    if (warning) {
      warning.innerHTML = `<i class="bi bi-clock"></i> ${t("journal_moderation_pending")}`;
      warning.style.background = "#fef3c7";
      warning.style.color = "#92400e";
      warning.style.display = "block";
    }
  } else {
    label.textContent = t("journal_status_private");
    label.style.color = "#6b7280";
    btn.innerHTML = `<i class="bi bi-eye"></i> ${t("journal_show_all")}`;
    btn.style.background = "#10b981";
    btn.disabled = false;
    if (warning) warning.style.display = "none";
  }
}
async function toggleJournalPublic(profileId2, onSuccess) {
  if (!profileId2) {
    alert(t("journal_save_first"));
    return null;
  }
  try {
    const resp = await fetch(`/api/v2/profiles/${profileId2}/toggle_public/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });
    const result = await resp.json();
    if (result.success) {
      if (onSuccess) onSuccess(result.is_journal_public);
      alert(result.message);
      return result.is_journal_public;
    } else {
      alert(t("error") + ": " + (result.error || "unknown"));
      return null;
    }
  } catch (e) {
    console.error("[Journal] Toggle public error:", e);
    alert(t("error_network"));
    return null;
  }
}
var _isJournalPublic = false;
var _isJournalModerated = false;
var _roundFn = (v, d) => Number(v.toFixed(d));
function setJournalState(isPublic, isModerated, roundFn) {
  _isJournalPublic = isPublic;
  _isJournalModerated = isModerated;
  if (roundFn) _roundFn = roundFn;
}
function renderJournalEntries(updateJournalBadge2) {
  if (!_isAuthenticated || !_profileId) loadJournal();
  const filterType = document.getElementById("journal-filter-type")?.value || "";
  const filterBox = document.getElementById("journal-filter-box")?.value || "";
  let filtered = journalEntries;
  if (filterType) filtered = filtered.filter((e) => e.type === filterType);
  if (filterBox) filtered = filtered.filter((e) => e.box_id === filterBox);
  const countEl = document.getElementById("journal-count");
  if (countEl) countEl.textContent = filtered.length + " " + t("journal_entries");
  const container = document.getElementById("journal-entries-list");
  if (!container) return;
  if (!filtered.length) {
    container.innerHTML = `
            <div class="ohpg-journal-empty">
                <i class="bi bi-journal-text ohpg-journal-empty-icon"></i>
                ${journalEntries.length ? t("journal_no_entries_filter") : t("journal_empty")}
            </div>
        `;
    if (updateJournalBadge2) updateJournalBadge2();
    return;
  }
  const typeLabels = getJournalTypeLabels();
  container.innerHTML = filtered.map((entry) => {
    const typeInfo = typeLabels[entry.type] || typeLabels.other;
    const date = new Date(entry.timestamp);
    const dateStr = date.toLocaleDateString("ru-RU");
    const timeStr = date.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    const metrics = [];
    if (entry.metrics?.ph) metrics.push(`pH: ${entry.metrics.ph}`);
    if (entry.metrics?.ec) metrics.push(`EC: ${entry.metrics.ec}`);
    if (entry.metrics?.temp) metrics.push(`t: ${entry.metrics.temp}`);
    let macroHtml = "";
    if (entry.profile_snapshot) {
      const s = entry.profile_snapshot;
      const macros = [];
      if (s.n) macros.push(`N=${Math.round(s.n)}`);
      if (s.p) macros.push(`P=${Math.round(s.p)}`);
      if (s.k) macros.push(`K=${Math.round(s.k)}`);
      if (s.ca) macros.push(`Ca=${Math.round(s.ca)}`);
      if (s.mg) macros.push(`Mg=${Math.round(s.mg)}`);
      if (s.s) macros.push(`S=${Math.round(s.s)}`);
      const micros = [];
      if (s.fe) micros.push(`Fe=${_roundFn(s.fe, 2)}`);
      if (s.mn) micros.push(`Mn=${_roundFn(s.mn, 2)}`);
      if (s.b) micros.push(`B=${_roundFn(s.b, 2)}`);
      if (s.zn) micros.push(`Zn=${_roundFn(s.zn, 2)}`);
      if (s.cu) micros.push(`Cu=${_roundFn(s.cu, 2)}`);
      if (s.mo) micros.push(`Mo=${_roundFn(s.mo, 2)}`);
      if (macros.length || micros.length) {
        macroHtml = `<div class="ohpg-journal-snapshot-info">
                    ${macros.length ? `<div><i class="bi bi-flower1 me-1"></i>${macros.join(" ")}</div>` : ""}
                    ${micros.length ? `<div class="ohpg-journal-snapshot-micro"><i class="bi bi-droplet me-1"></i>${micros.join(" ")}</div>` : ""}
                </div>`;
      }
    }
    const photoHtml = entry.photo_url ? `<div class="ohpg-journal-photo-wrap">
                <a href="${entry.photo_url}" target="_blank" rel="noopener">
                    <img src="${entry.photo_url}" alt="\u0444\u043E\u0442\u043E" class="ohpg-journal-photo" loading="lazy">
                </a>
               </div>` : "";
    const canDelete = entry.can_delete !== false && !_isJournalPublic && !_isJournalModerated;
    return `
            <div class="journal-entry ohpg-journal-entry-row">
                <div class="ohpg-journal-entry-header">
                    <div class="ohpg-journal-entry-left">
                        <span class="ohpg-journal-type-badge ohpg-journal-badge-${entry.type || "other"}">
                            <i class="bi ${typeInfo.icon}"></i> ${typeInfo.label}
                        </span>
                        ${entry.profile_snapshot ? `<span class="ohpg-hint-xs" title="${t("journal_has_snapshot")}"><i class="bi bi-camera"></i></span>` : ""}
                        ${entry.photo_url ? `<span class="ohpg-hint-xs" title="\u0415\u0441\u0442\u044C \u0444\u043E\u0442\u043E"><i class="bi bi-image"></i></span>` : ""}
                    </div>
                    <span class="ohpg-text-muted-subtle">${dateStr} ${timeStr}</span>
                </div>
                <div class="ohpg-journal-entry-text">${entry.text}</div>
                ${metrics.length ? `<div class="ohpg-hint-small">${metrics.join(" | ")}</div>` : ""}
                ${macroHtml}
                ${photoHtml}
                <div class="ohpg-journal-actions">
                    ${entry.profile_snapshot ? `<button data-action="loadJournalSnapshot" data-entry-id="${entry.id}" class="ohpg-journal-btn-load"><i class="bi bi-download"></i> ${t("journal_load_profile")}</button>` : ""}
                    ${canDelete ? `<button data-action="deleteJournalEntry" data-entry-id="${entry.id}" class="ohpg-btn-danger-small"><i class="bi bi-trash"></i></button>` : ""}
                </div>
            </div>
        `;
  }).join("");
  if (updateJournalBadge2) updateJournalBadge2();
}
function initPhotoInput() {
  const input = document.getElementById("journal-entry-photo");
  if (!input) return;
  input.addEventListener("change", () => {
    _updatePhotoPreview(input.files?.[0] || null);
  });
}
function _updatePhotoPreview(file) {
  const preview = document.getElementById("journal-photo-preview");
  if (!preview) return;
  if (file) {
    const url = URL.createObjectURL(file);
    preview.innerHTML = `<img src="${url}" class="ohpg-journal-photo-preview" alt="preview">
            <button type="button" class="ohpg-journal-photo-remove" onclick="document.getElementById('journal-entry-photo').value=''; document.getElementById('journal-photo-preview').innerHTML='';">
                <i class="bi bi-x-circle-fill"></i>
            </button>`;
  } else {
    preview.innerHTML = "";
  }
}
var userBoxes = [];
var userMixers = [];
async function loadBoxesAndMixers(isAuthenticated) {
  if (!isAuthenticated) return;
  try {
    const boxResp = await fetch("/api/box/");
    if (boxResp.ok) {
      const boxData = await boxResp.json();
      userBoxes = boxData.results || boxData || [];
      populateBoxSelects();
    }
  } catch (e) {
    console.error("[Journal] \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0431\u043E\u043A\u0441\u043E\u0432:", e);
  }
  try {
    const mixerResp = await fetch("/api/v2/mixers/");
    if (mixerResp.ok) {
      const mixerData = await mixerResp.json();
      userMixers = mixerData.results || mixerData || [];
      populateMixerSelects();
    }
  } catch (e) {
    console.error("[Journal] \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043C\u0438\u043A\u0441\u0435\u0440\u043E\u0432:", e);
  }
}
function populateBoxSelects() {
  const selects = [
    document.getElementById("journal-entry-box"),
    document.getElementById("journal-filter-box")
  ];
  selects.forEach((sel) => {
    if (!sel) return;
    const firstOption = sel.options[0];
    sel.innerHTML = "";
    sel.appendChild(firstOption);
    userBoxes.forEach((box) => {
      const opt = document.createElement("option");
      opt.value = box.id;
      opt.textContent = box.hostname || `Box #${box.id}`;
      sel.appendChild(opt);
    });
  });
}
function populateMixerSelects() {
  const sel = document.getElementById("journal-entry-mixer");
  if (!sel) return;
  const firstOption = sel.options[0];
  sel.innerHTML = "";
  sel.appendChild(firstOption);
  userMixers.forEach((mixer) => {
    const opt = document.createElement("option");
    opt.value = mixer.id;
    opt.textContent = mixer.name || `Mixer #${mixer.id}`;
    sel.appendChild(opt);
  });
}
async function prefillJournalMetrics() {
  const phInput = document.getElementById("journal-entry-ph");
  const ecInput = document.getElementById("journal-entry-ec");
  const tempInput = document.getElementById("journal-entry-temp");
  if (!phInput || !ecInput || !tempInput) return;
  if (userBoxes.length > 0) {
    const boxId = userBoxes[0].id;
    try {
      const resp = await fetch(`/api/box/${boxId}/live/`);
      if (resp.ok) {
        const data = await resp.json();
        if (data.online) {
          if (data.pH != null) phInput.value = data.pH.toFixed(1);
          if (data.EC != null) ecInput.value = data.EC.toFixed(1);
          const temp = data.tankTemp ?? data.rootTemp ?? data.airTemp;
          if (temp != null) tempInput.value = temp.toFixed(1);
          console.log("[Journal] \u041C\u0435\u0442\u0440\u0438\u043A\u0438 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B \u0441 \u0431\u043E\u043A\u0441\u0430");
          return;
        }
      }
    } catch (e) {
      console.warn("[Journal] \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0431\u043E\u043A\u0441\u0430:", e);
    }
  }
  if (journalEntries.length > 0) {
    const lastEntry = journalEntries[0];
    if (lastEntry.metrics) {
      if (lastEntry.metrics.ph != null) phInput.value = lastEntry.metrics.ph;
      if (lastEntry.metrics.ec != null) ecInput.value = lastEntry.metrics.ec;
      if (lastEntry.metrics.temp != null) tempInput.value = lastEntry.metrics.temp;
      console.log("[Journal] \u041C\u0435\u0442\u0440\u0438\u043A\u0438 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B \u0438\u0437 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0437\u0430\u043F\u0438\u0441\u0438");
    }
  }
}

// app/calc/static/calc/v2/js/ohpg-templates.js
var TEMPLATES_STORAGE_KEY = "hpg_templates";
var FIELD_GROUPS = {
  macro: ["n", "no3", "nh4", "nh4_nh3_ratio", "p", "k", "ca", "mg", "s", "cl"],
  micro: ["fe", "mn", "b", "zn", "cu", "mo", "co", "si", "micro_sources", "micro_calc_mode"],
  concentrates: [
    "gl_cano3",
    "gl_kno3",
    "gl_nh4no3",
    "gl_mgno3",
    "gl_mgso4",
    "gl_k2so4",
    "gl_kh2po4",
    "gl_cacl2",
    "gl_cmplx",
    "gl_fe",
    "gl_fe_2",
    "gl_fe_3",
    "gl_mn",
    "gl_b",
    "gl_zn",
    "gl_cu",
    "gl_mo",
    "gl_co",
    "gl_si",
    "gml_cano3",
    "gml_kno3",
    "gml_nh4no3",
    "gml_mgno3",
    "gml_mgso4",
    "gml_k2so4",
    "gml_kh2po4",
    "gml_cacl2",
    "gml_cmplx",
    "gml_fe",
    "gml_fe_2",
    "gml_fe_3",
    "gml_mn",
    "gml_b",
    "gml_zn",
    "gml_cu",
    "gml_mo",
    "gml_co",
    "gml_si"
  ],
  prices: [
    "p_cano3",
    "p_kno3",
    "p_nh4no3",
    "p_mgno3",
    "p_mgso4",
    "p_k2so4",
    "p_kh2po4",
    "p_cacl2",
    "p_fe",
    "p_mn",
    "p_b",
    "p_zn",
    "p_cu",
    "p_mo",
    "p_co",
    "p_si",
    "p_cmplx"
  ],
  tara: [
    "taml",
    "tbml",
    "v3",
    "tara_cano3",
    "tara_kno3",
    "tara_nh4no3",
    "tara_mgso4",
    "tara_kh2po4",
    "tara_k2so4",
    "tara_mgno3",
    "tara_cacl2",
    "tara_fe",
    "tara_fe_2",
    "tara_fe_3",
    "tara_mn",
    "tara_b",
    "tara_zn",
    "tara_cu",
    "tara_mo",
    "tara_co",
    "tara_si",
    "tara_cmplx"
  ],
  water: [
    "water_ppm",
    "water_ca_percent",
    "water_cao_percent",
    "water_mg_percent",
    "water_mgo_percent",
    "water_s_percent",
    "water_so3_percent",
    "water_fe_percent",
    "water_k_percent",
    "water_p_percent",
    "hno3_concentration",
    "hno3_grams",
    "h3po4_concentration",
    "h3po4_grams",
    "h2so4_concentration",
    "h2so4_grams"
  ],
  mixer: ["mixer_id", "m_cano3", "m_kno3", "m_nh4no3", "m_mgno3", "m_mgso4", "m_k2so4", "m_kh2po4", "m_cacl2", "m_cmplx"],
  salts: [
    "cano3_ca",
    "cano3_no3",
    "cano3_nh4",
    "cano3_n",
    "kno3_k",
    "kno3_no3",
    "kno3_n",
    "nh4no3_nh4",
    "nh4no3_no3",
    "nh4no3_n",
    "mgso4_mg",
    "mgso4_s",
    "kh2po4_k",
    "kh2po4_p",
    "k2so4_k",
    "k2so4_s",
    "mgno3_mg",
    "mgno3_no3",
    "mgno3_n",
    "cacl2_ca",
    "cacl2_cl",
    "dfe",
    "dfe_2",
    "dfe_3",
    "dmn",
    "db",
    "dzn",
    "dcu",
    "dmo",
    "dco",
    "dsi"
  ]
};
var selectedTemplateId = null;
var selectedTemplateSource = null;
var serverTemplates = [];
var _isAuthenticated2 = false;
function setAuthenticated(value) {
  _isAuthenticated2 = value;
}
function getTemplates() {
  try {
    const data = localStorage.getItem(TEMPLATES_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (_e) {
    console.error("[Templates] \u041E\u0448\u0438\u0431\u043A\u0430 \u0447\u0442\u0435\u043D\u0438\u044F:", _e);
    return [];
  }
}
function saveTemplates(templates) {
  try {
    localStorage.setItem(TEMPLATES_STORAGE_KEY, JSON.stringify(templates));
  } catch (_e) {
    console.error("[Templates] \u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F:", _e);
  }
}
async function loadServerTemplates() {
  if (!_isAuthenticated2) return [];
  try {
    const resp = await fetch("/calc/api/templates/");
    const data = await resp.json();
    serverTemplates = data.templates || [];
    renderTemplatesList();
    return serverTemplates;
  } catch (_e) {
    console.error("[Templates] \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430:", _e);
    return [];
  }
}
function getServerTemplates() {
  return serverTemplates;
}
async function saveAsTemplate(toServer, getController10) {
  const nameInput = document.getElementById("template-name-input");
  const name = nameInput.value.trim();
  if (!name) {
    alert(t("template_enter_name"));
    nameInput.focus();
    return;
  }
  const controller = getController10();
  const model = controller?.model;
  if (!model || !model.toJSON) {
    alert(t("template_model_not_found"));
    return;
  }
  const data = model.toJSON();
  if (toServer && _isAuthenticated2) {
    try {
      const resp = await fetch("/calc/api/templates/create/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, categories: ["all"], data })
      });
      const result = await resp.json();
      if (result.success) {
        nameInput.value = "";
        await loadServerTemplates();
        console.log("[Templates] \u0428\u0430\u0431\u043B\u043E\u043D \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440:", name);
      } else {
        alert(t("error") + ": " + result.error);
      }
    } catch (_e) {
      console.error("[Templates] \u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440:", _e);
      alert(t("error_saving"));
    }
  } else {
    const template = {
      id: Date.now().toString(),
      name,
      created: (/* @__PURE__ */ new Date()).toISOString(),
      source: "local",
      data
    };
    const templates = getTemplates();
    templates.unshift(template);
    saveTemplates(templates);
    nameInput.value = "";
    renderTemplatesList();
    console.log("[Templates] \u0428\u0430\u0431\u043B\u043E\u043D \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E:", name);
  }
}
async function deleteTemplate(id, source = "local") {
  if (!confirm(t("template_confirm_delete"))) return;
  if (source === "server") {
    try {
      const resp = await fetch(`/calc/api/templates/${id}/delete/`, { method: "POST" });
      const result = await resp.json();
      if (result.success) {
        await loadServerTemplates();
      } else {
        alert(t("error") + ": " + result.error);
      }
    } catch (_e) {
      console.error("[Templates] \u041E\u0448\u0438\u0431\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430:", _e);
    }
  } else {
    let templates = getTemplates();
    templates = templates.filter((t2) => String(t2.id) !== String(id));
    saveTemplates(templates);
  }
  if (selectedTemplateId === id && selectedTemplateSource === source) {
    cancelTemplateLoad();
  }
  renderTemplatesList();
}
function renderTemplatesList() {
  const container = document.getElementById("templates-list");
  if (!container) return;
  const localTemplates = getTemplates().map((t2) => ({ ...t2, source: "local" }));
  const remoteTemplates = serverTemplates.map((t2) => ({ ...t2, source: "server" }));
  const allTemplates = [...localTemplates, ...remoteTemplates];
  if (allTemplates.length === 0) {
    container.innerHTML = `
            <div class="ohpg-template-empty">
                \u041D\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u0448\u0430\u0431\u043B\u043E\u043D\u043E\u0432
            </div>
        `;
    return;
  }
  container.innerHTML = allTemplates.map((t2) => {
    const date = t2.created ? new Date(t2.created).toLocaleDateString("ru-RU") : "";
    const isSelected = selectedTemplateId === t2.id && selectedTemplateSource === t2.source;
    const iconClass = t2.source === "server" ? "ohpg-template-icon-server" : "ohpg-template-icon-local";
    const iconName = t2.source === "server" ? "bi-cloud" : "bi-hdd";
    return `
            <div class="template-item ohpg-template-item ${isSelected ? "selected" : ""}" data-id="${t2.id}" data-source="${t2.source}" data-action="selectTemplate">
                <div class="ohpg-template-item-left">
                    <i class="bi ${iconName} ${iconClass}"></i>
                    <div>
                        <div class="ohpg-template-item-name">${t2.name}</div>
                        <div class="ohpg-text-muted-subtle">${date}</div>
                    </div>
                </div>
                <button data-action="deleteTemplate" data-id="${t2.id}" data-source="${t2.source}" class="ohpg-btn-danger-small" title="\u0423\u0434\u0430\u043B\u0438\u0442\u044C">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        `;
  }).join("");
}
function updateTemplatePreview(data) {
  const d = data || {};
  const el = (id, val) => {
    const e = document.getElementById(id);
    if (e) e.textContent = val;
  };
  el("preview-npk", `N:${d.n || "--"} P:${d.p || "--"} K:${d.k || "--"}`);
  el("preview-camgs", `${d.ca || "--"}/${d.mg || "--"}/${d.s || "--"}`);
  el("preview-ec", d.ec || "--");
  el("preview-litres", d.litres || "--");
  el("preview-micro", `Fe:${d.fe || "--"} Mn:${d.mn || "--"} B:${d.b || "--"} Zn:${d.zn || "--"} Cu:${d.cu || "--"} Mo:${d.mo || "--"}`);
}
async function selectTemplate(id, source = "local") {
  const templates = source === "server" ? serverTemplates : getTemplates();
  const template = templates.find((t2) => String(t2.id) === String(id));
  if (!template) return;
  selectedTemplateId = id;
  selectedTemplateSource = source;
  const nameEl = document.getElementById("template-load-name");
  if (nameEl) nameEl.textContent = template.name;
  const optionsEl = document.getElementById("template-load-options");
  if (optionsEl) optionsEl.classList.remove("d-none");
  if (source === "server") {
    try {
      const resp = await fetch(`/api/v2/templates/${id}/`);
      const result = await resp.json();
      if (result.success && result.data) {
        updateTemplatePreview(result.data);
      } else {
        updateTemplatePreview({});
      }
    } catch (_e) {
      updateTemplatePreview({});
    }
  } else {
    updateTemplatePreview(template.data || {});
  }
  renderTemplatesList();
}
async function loadSelectedTemplate(getController10, closeProfileSettings2) {
  if (!selectedTemplateId) return;
  let template;
  if (selectedTemplateSource === "server") {
    try {
      const resp = await fetch(`/calc/api/templates/${selectedTemplateId}/`);
      const result = await resp.json();
      if (!result.success) {
        alert(t("error") + ": " + result.error);
        return;
      }
      template = { name: result.name, data: result.data };
    } catch (_e) {
      console.error("[Templates] \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430:", _e);
      alert(t("error_loading"));
      return;
    }
  } else {
    const templates = getTemplates();
    template = templates.find((t2) => String(t2.id) === String(selectedTemplateId));
  }
  if (!template) {
    alert(t("template_not_found"));
    return;
  }
  const controller = getController10();
  const model = controller?.model;
  if (!model) {
    alert(t("template_model_not_found"));
    return;
  }
  const fieldsToLoad = [];
  const checkField = (id, group) => {
    const el = document.getElementById(id);
    if (el && el.checked) fieldsToLoad.push(...FIELD_GROUPS[group]);
  };
  checkField("load-macro", "macro");
  checkField("load-micro", "micro");
  checkField("load-concentrates", "concentrates");
  checkField("load-prices", "prices");
  checkField("load-tara", "tara");
  checkField("load-water", "water");
  checkField("load-mixer", "mixer");
  checkField("load-salts", "salts");
  if (fieldsToLoad.length === 0) {
    alert(t("template_select_fields"));
    return;
  }
  const data = template.data;
  let loaded = 0;
  fieldsToLoad.forEach((field) => {
    if (field in data && data[field] !== void 0) {
      if (field === "micro_sources" && typeof data[field] === "object") {
        model.micro_sources = JSON.parse(JSON.stringify(data[field]));
      } else {
        model[field] = data[field];
      }
      loaded++;
    }
  });
  if (model.recalc) model.recalc();
  if (controller.updateDOM) controller.updateDOM();
  else if (controller._updateDOM) controller._updateDOM();
  if (controller.saveToLocalStorage) controller.saveToLocalStorage();
  console.log("[Templates] \u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E \u043F\u043E\u043B\u0435\u0439:", loaded, "\u0438\u0437 \u0448\u0430\u0431\u043B\u043E\u043D\u0430:", template.name);
  cancelTemplateLoad();
  if (closeProfileSettings2) closeProfileSettings2();
}
async function saveTemplateToPonics() {
  if (!selectedTemplateId) return;
  let template;
  if (selectedTemplateSource === "server") {
    try {
      const resp = await fetch(`/api/v2/templates/${selectedTemplateId}/`);
      const result = await resp.json();
      if (!result.success) {
        alert(t("error") + ": " + result.error);
        return;
      }
      template = { name: result.name, data: result.data };
    } catch (_e) {
      alert(t("error_loading"));
      return;
    }
  } else {
    const templates = getTemplates();
    template = templates.find((t2) => String(t2.id) === String(selectedTemplateId));
  }
  if (!template || !template.data) {
    alert(t("template_not_found_empty"));
    return;
  }
  const name = prompt(t("template_new_profile_name"), template.name);
  if (!name) return;
  const data = { ...template.data };
  if (!data.ec) data.ec = 1.5;
  if (!data.ppm) data.ppm = 750;
  if (!data.litres) data.litres = 10;
  try {
    const resp = await fetch("/api/v2/profiles/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, data })
    });
    const result = await resp.json();
    if (result.success || result.id) {
      alert(t("template_profile_created", { id: result.id || result.pk }));
      if (result.id || result.pk) {
        window.location.href = `/calc/profiles/${result.id || result.pk}/`;
      }
    } else {
      alert(t("error") + ": " + (result.error || JSON.stringify(result)));
    }
  } catch (_e) {
    console.error("[Templates] \u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043D\u0430 ponics:", _e);
    alert(t("error_saving") + ": " + _e.message);
  }
}
function cancelTemplateLoad() {
  selectedTemplateId = null;
  selectedTemplateSource = null;
  const el = document.getElementById("template-load-options");
  if (el) el.classList.add("d-none");
  renderTemplatesList();
}
async function loadCommunityProfiles() {
  const container = document.getElementById("community-profiles-list");
  if (!container) return;
  try {
    const resp = await fetch("/api/v2/community-profiles/");
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    const data = await resp.json();
    renderCommunityProfiles(data.sections || []);
  } catch (_e) {
    console.error("[Community] \u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043F\u0440\u043E\u0444\u0438\u043B\u0435\u0439 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430:", _e);
    if (container) {
      container.innerHTML = `<div class="ohpg-templates-empty">\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438</div>`;
    }
  }
}
function renderCommunityProfiles(sections) {
  const container = document.getElementById("community-profiles-list");
  if (!container) return;
  if (!sections || sections.length === 0) {
    container.innerHTML = `<div class="ohpg-templates-empty">\u041D\u0435\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u0435\u0439</div>`;
    return;
  }
  let html = "";
  for (const section of sections) {
    if (!section.items || section.items.length === 0) continue;
    html += `<div class="ohpg-community-section-title">${section.title}</div>`;
    for (const item of section.items) {
      const ps = (item.profile_string || "").replace(/"/g, "&quot;");
      const name = (item.name || "").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      let npkHint = "";
      try {
        const pairs = (item.profile_string || "").split(/\s+/);
        const map = {};
        pairs.forEach((p) => {
          const [k, v] = p.split("=");
          if (k && v) map[k.toUpperCase()] = parseFloat(v);
        });
        if (map["N"] || map["K"]) {
          npkHint = `N:${map["N"] || 0} P:${map["P"] || 0} K:${map["K"] || 0}`;
        }
      } catch (_) {
      }
      html += `
            <div class="template-item ohpg-template-item ohpg-community-item"
                 data-community-profile="${ps}"
                 data-action="applyCommunityProfile"
                 title="${name}">
                <div class="ohpg-template-item-left">
                    <i class="bi bi-people ohpg-template-icon-community"></i>
                    <div>
                        <div class="ohpg-template-item-name">${name}</div>
                        ${npkHint ? `<div class="ohpg-text-muted-subtle">${npkHint}</div>` : ""}
                    </div>
                </div>
            </div>`;
    }
  }
  container.innerHTML = html || `<div class="ohpg-templates-empty">\u041D\u0435\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u0435\u0439</div>`;
}
function applyCommunityProfile(profileString, getController10) {
  if (!profileString) return;
  const controller = getController10 ? getController10() : window.hpgController;
  const model = controller?.model;
  if (!model) {
    console.warn("[Community] \u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
    return;
  }
  const fieldMap = { n: "n", no3: "no3", nh4: "nh4", p: "p", k: "k", ca: "ca", mg: "mg", s: "s", cl: "cl", fe: "fe", mn: "mn", b: "b", zn: "zn", cu: "cu", mo: "mo" };
  let loaded = 0;
  profileString.split(/\s+/).forEach((pair) => {
    const [key, val] = pair.split("=");
    const field = fieldMap[key?.toLowerCase()];
    if (field && model[field] !== void 0) {
      model[field] = parseFloat(val);
      loaded++;
    }
  });
  if (model.recalc) model.recalc("n", model.n);
  if (controller.updateDOM) controller.updateDOM();
  else if (controller._updateDOM) controller._updateDOM();
  if (controller.binder?.updateAll) controller.binder.updateAll();
  if (controller.saveToLocalStorage) controller.saveToLocalStorage();
  console.log("[Community] \u041F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u043E \u043F\u043E\u043B\u0435\u0439:", loaded, "\u0438\u0437 \u043F\u0440\u043E\u0444\u0438\u043B\u044F:", profileString.substring(0, 60));
}

// app/calc/static/calc/v2/js/ohpg-profile.js
var journalEntries2 = [];
var isJournalPublic = false;
var isJournalModerated = false;
var _getController4 = null;
function setProfileState(entries, isPublic, isModerated) {
  journalEntries2 = entries;
  isJournalPublic = isPublic;
  isJournalModerated = isModerated;
}
function setGetController3(fn) {
  _getController4 = fn;
}
function getController5() {
  return _getController4 ? _getController4() : window.hpgController;
}
function escapeHtml(text) {
  if (!text) return "";
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
function updateDocumentTitle(profileName) {
  const name = profileName || "OHPG";
  document.title = `${name} - ${t("calculator_short") || "\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440"}`;
}
function openProfileSettings(renderTemplatesList2, loadServerTemplates2) {
  const modal = document.getElementById("profile-settings-modal");
  const controller = getController5();
  const model = controller?.model;
  if (model) {
    document.getElementById("profile-name-input").value = model.profile_name || "";
    document.getElementById("profile-system-type").value = model.system_type || "hydro";
    document.getElementById("profile-notes-input").value = model.notes || "";
  }
  if (renderTemplatesList2) renderTemplatesList2();
  if (loadServerTemplates2) loadServerTemplates2();
  modal.classList.remove("d-none");
  switchProfileTab("settings");
}
function closeProfileSettings(cancelTemplateLoad2) {
  document.getElementById("profile-settings-modal").classList.add("d-none");
  if (cancelTemplateLoad2) cancelTemplateLoad2();
}
function openResetModal(renderResetJournalList2) {
  document.getElementById("reset-modal").classList.add("show");
  document.getElementById("reset-journal-search").value = "";
  if (renderResetJournalList2) renderResetJournalList2();
}
function closeResetModal() {
  document.getElementById("reset-modal").classList.remove("show");
}
function renderResetJournalList(filter = "") {
  const container = document.getElementById("reset-journal-list");
  const countEl = document.getElementById("reset-journal-count");
  if (!container) return;
  let entries = journalEntries2;
  if (filter) {
    const q = filter.toLowerCase();
    entries = entries.filter(
      (e) => (e.text || "").toLowerCase().includes(q) || (e.type || "").toLowerCase().includes(q)
    );
  }
  countEl.textContent = `${entries.length} ${t("journal_entries")}`;
  if (entries.length === 0) {
    container.innerHTML = `<div class="ohpg-empty-muted">
            ${filter ? t("profile_nothing_found") : t("profile_no_journal_entries")}
        </div>`;
    return;
  }
  const typeIcons = {
    "observation": "bi-eye",
    "solution_change": "bi-droplet",
    "watering": "bi-moisture",
    "problem": "bi-exclamation-triangle",
    "harvest": "bi-basket",
    "other": "bi-three-dots"
  };
  container.innerHTML = entries.map((entry) => {
    const date = new Date(entry.timestamp || entry.created_at);
    const dateStr = date.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "2-digit" });
    const timeStr = date.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    const icon = typeIcons[entry.type] || "bi-journal";
    const hasSnapshot = entry.profile_snapshot;
    const entryClass = hasSnapshot ? "ohpg-journal-entry-snapshot" : "ohpg-journal-entry-no-snapshot";
    const iconClass = hasSnapshot ? "ohpg-journal-entry-icon-snapshot" : "ohpg-journal-entry-icon-no-snapshot";
    return `<div class="ohpg-journal-entry ${entryClass}"
            ${hasSnapshot ? `data-action="resetToJournalEntry" data-entry-id="${entry.id}"` : ""}>
            <div class="ohpg-journal-entry-icon ${iconClass}">
                <i class="bi ${icon}"></i>
            </div>
            <div class="ohpg-journal-entry-content">
                <div class="ohpg-journal-entry-title">
                    ${escapeHtml((entry.text || "").substring(0, 50))}${(entry.text || "").length > 50 ? "..." : ""}
                </div>
                <div class="ohpg-text-muted-subtle">${dateStr} ${timeStr}</div>
            </div>
            ${hasSnapshot ? `<i class="bi bi-box-arrow-in-down ohpg-journal-snapshot-icon" title="${t("journal_has_snapshot")}"></i>` : `<span class="ohpg-hint-xs">${t("journal_no_snapshot")}</span>`}
        </div>`;
  }).join("");
}
function filterResetJournalEntries() {
  const filter = document.getElementById("reset-journal-search").value;
  renderResetJournalList(filter);
}
function resetMacroPPM(showToast2) {
  const controller = getController5();
  const model = controller?.model;
  if (!model) return;
  if (!confirm("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0446\u0435\u043B\u0435\u0432\u044B\u0435 PPM \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u043D\u0430 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E? (N=150, P=50, K=200, Ca=180, Mg=50, S=60 \u0438 \u0442.\u0434.) EC \u0438 \u043B\u0438\u0442\u0440\u044B \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u044F\u0442\u0441\u044F.")) return;
  const resetData = {
    n: 150,
    no3: 140,
    nh4: 10,
    p: 50,
    k: 200,
    ca: 180,
    mg: 50,
    s: 60,
    cl: 0,
    fe: 3,
    mn: 0.5,
    b: 0.3,
    zn: 0.1,
    cu: 0.05,
    mo: 0.05,
    co: 0,
    si: 0
  };
  Object.assign(model, resetData);
  if (typeof model.recalc === "function") model.recalc("n", resetData.n);
  if (controller.setDOMFromFields) controller.setDOMFromFields();
  if (showToast2) showToast2("PPM \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u044B \u043D\u0430 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E", "success");
}
function resetSaltPercents(showToast2) {
  const controller = getController5();
  const model = controller?.model;
  if (!model) return;
  if (!confirm("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C % \u0441\u043E\u0441\u0442\u0430\u0432 \u0441\u043E\u043B\u0435\u0439 \u0438 \u043C\u0438\u043A\u0440\u043E \u043D\u0430 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F (\u043F\u043E \u0447\u0438\u0441\u0442\u044B\u043C \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F\u043C)?")) return;
  const saltDefaults = {
    // Макросоли
    cano3_ca: 16.97,
    cano3_no3: 11.87,
    cano3_nh4: 0.7,
    cano3_n: 11.87,
    kno3_k: 38.67,
    kno3_no3: 13.86,
    kno3_n: 13.86,
    nh4no3_nh4: 17.5,
    nh4no3_no3: 17.5,
    nh4no3_n: 35,
    mgso4_mg: 9.86,
    mgso4_s: 13.01,
    kh2po4_k: 28.73,
    kh2po4_p: 22.76,
    k2so4_k: 44.87,
    k2so4_s: 18.4,
    mgno3_mg: 9.48,
    mgno3_no3: 10.93,
    mgno3_n: 10.93,
    cacl2_ca: 27.26,
    cacl2_cl: 48.23,
    // Проценты микро в солях/хелатах
    dfe: 13,
    dfe_2: 11,
    dfe_3: 6,
    dmn: 13,
    db: 17,
    dzn: 22,
    dcu: 25,
    dmo: 39,
    dco: 20,
    dsi: 23
  };
  Object.assign(model, saltDefaults);
  if (typeof model.recalc === "function") model.recalc("cano3_ca", saltDefaults.cano3_ca);
  if (controller.setDOMFromFields) controller.setDOMFromFields();
  if (showToast2) showToast2("% \u0441\u043E\u0441\u0442\u0430\u0432 \u0441\u043E\u043B\u0435\u0439 \u0438 \u043C\u0438\u043A\u0440\u043E \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u044B \u043D\u0430 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442", "success");
}
function resetAllToDefaults(showToast2) {
  const controller = getController5();
  const model = controller?.model;
  if (!model) return;
  if (!confirm("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0412\u0421\u0401 \u043D\u0430 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E? PPM \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0438 % \u0441\u043E\u043B\u0435\u0439 \u0431\u0443\u0434\u0443\u0442 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0434\u043E \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F.")) return;
  const defaults = {
    // PPM элементов → дефолтный профиль
    n: 150,
    no3: 140,
    nh4: 10,
    p: 50,
    k: 200,
    ca: 180,
    mg: 50,
    s: 60,
    cl: 0,
    fe: 3,
    mn: 0.5,
    b: 0.3,
    zn: 0.1,
    cu: 0.05,
    mo: 0.05,
    co: 0,
    si: 0,
    // Макросоли — стандартные %
    cano3_ca: 16.97,
    cano3_no3: 11.87,
    cano3_nh4: 0.7,
    cano3_n: 11.87,
    kno3_k: 38.67,
    kno3_no3: 13.86,
    kno3_n: 13.86,
    nh4no3_nh4: 17.5,
    nh4no3_no3: 17.5,
    nh4no3_n: 35,
    mgso4_mg: 9.86,
    mgso4_s: 13.01,
    kh2po4_k: 28.73,
    kh2po4_p: 22.76,
    k2so4_k: 44.87,
    k2so4_s: 18.4,
    mgno3_mg: 9.48,
    mgno3_no3: 10.93,
    mgno3_n: 10.93,
    cacl2_ca: 27.26,
    cacl2_cl: 48.23,
    // Микро %
    dfe: 13,
    dfe_2: 11,
    dfe_3: 6,
    dmn: 13,
    db: 17,
    dzn: 22,
    dcu: 25,
    dmo: 39,
    dco: 20,
    dsi: 23
  };
  Object.assign(model, defaults);
  if (typeof model.recalc === "function") model.recalc("n", defaults.n);
  if (controller.setDOMFromFields) controller.setDOMFromFields();
  if (showToast2) showToast2("\u0412\u0441\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u044B \u043D\u0430 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "success");
}
async function resetToServerState(profileId2, showToast2) {
  if (!confirm(t("profile_reset_all_confirm"))) return;
  try {
    const response = await fetch(`/calc/api/v2/profiles/${profileId2}/`);
    if (!response.ok) throw new Error(t("error_loading"));
    const serverData = await response.json();
    const controller = getController5();
    if (controller && serverData.data) {
      if (controller.model.loadFromHist) {
        controller.model.loadFromHist({
          ...serverData.data,
          profile_name: serverData.name
        });
      } else if (controller.model.fromJSON) {
        controller.model.fromJSON({
          ...serverData.data,
          profile_name: serverData.name
        });
      } else {
        Object.assign(controller.model, serverData.data);
        controller.model.profile_name = serverData.name;
      }
      if (controller.setDOMFromFields) {
        controller.setDOMFromFields();
      }
      updateDocumentTitle(serverData.name);
      if (showToast2) showToast2(t("profile_restored"), "success");
    }
  } catch (e) {
    console.error("[Reset] Error:", e);
    if (showToast2) showToast2(t("profile_restore_failed"), "error");
  }
}
function resetToJournalEntry(entryId, showToast2) {
  if (!confirm(t("profile_load_from_journal"))) return;
  const entry = journalEntries2.find((e) => e.id == entryId);
  if (!entry) {
    if (showToast2) showToast2(t("profile_entry_not_found"), "error");
    return;
  }
  if (!entry.profile_snapshot) {
    if (showToast2) showToast2(t("profile_no_snapshot"), "warning");
    return;
  }
  const controller = getController5();
  if (controller) {
    if (controller.model.loadFromHist) {
      controller.model.loadFromHist(entry.profile_snapshot);
    } else if (controller.model.fromJSON) {
      controller.model.fromJSON(entry.profile_snapshot);
    } else {
      Object.assign(controller.model, entry.profile_snapshot);
    }
    if (controller.setDOMFromFields) {
      controller.setDOMFromFields();
    }
    updateDocumentTitle(controller.model.profile_name);
    if (showToast2) showToast2(t("profile_restored_from_journal"), "success");
  }
}
function isProfileReadyToSave() {
  const controller = getController5();
  const model = controller?.model;
  if (!model) return false;
  const name = model.profile_name || "";
  const notes = model.notes || "";
  const nameOk = name && name !== "\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C" && name !== "\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C";
  const notesOk = notes && notes.length >= 10;
  return nameOk && notesOk;
}
function updateSaveButtonState() {
  const btn = document.getElementById("save-profile-btn");
  if (!btn) return;
  if (isProfileReadyToSave()) {
    btn.classList.remove("save-not-ready");
    btn.classList.add("save-ready");
    btn.title = t("profile_save_title");
  } else {
    btn.classList.remove("save-ready");
    btn.classList.add("save-not-ready");
    btn.title = t("profile_fill_settings");
  }
}
function shakeJournalButton() {
  const btn = document.getElementById("journal-btn");
  if (!btn) return;
  btn.classList.add("shake-animation");
  setTimeout(() => {
    btn.classList.remove("shake-animation");
  }, 2e3);
}
function quickSaveProfile(showToast2, openProfileSettingsFn) {
  if (!isProfileReadyToSave()) {
    if (showToast2) showToast2(t("profile_fill_settings_short"), "warning");
    if (openProfileSettingsFn) openProfileSettingsFn();
    setTimeout(() => {
      const nameInput = document.getElementById("profile-name-input");
      const notesInput = document.getElementById("profile-notes-input");
      const name = nameInput?.value?.trim() || "";
      if (!name || name === "\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C" || name === "\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C") {
        nameInput?.focus();
      } else {
        notesInput?.focus();
      }
    }, 200);
    return;
  }
  const controller = getController5();
  if (controller?.saveProfile) {
    controller.saveProfile();
    if (showToast2) showToast2(t("profile_saved"), "success");
    shakeJournalButton();
  }
}
function saveProfileSettings(showToast2, closeProfileSettingsFn) {
  const controller = getController5();
  const model = controller?.model;
  const nameInput = document.getElementById("profile-name-input");
  const notesInput = document.getElementById("profile-notes-input");
  const name = nameInput.value.trim();
  const notes = notesInput.value.trim();
  if (!name || name === "\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C" || name === "\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C") {
    nameInput.style.borderColor = "#ef4444";
    nameInput.focus();
    if (showToast2) showToast2(t("profile_enter_name"), "warning");
    return;
  }
  nameInput.style.borderColor = "#d1d5db";
  if (!notes || notes.length < 10) {
    notesInput.style.borderColor = "#ef4444";
    notesInput.focus();
    if (showToast2) showToast2(t("profile_notes_min"), "warning");
    return;
  }
  notesInput.style.borderColor = "#d1d5db";
  if (model) {
    model.profile_name = name;
    model.system_type = document.getElementById("profile-system-type").value;
    model.notes = notes;
    model.timestamp = Date.now();
    if (controller.saveProfile) {
      controller.saveProfile();
    }
    updateDocumentTitle(name);
    console.log("[ProfileSettings] Saved:", model.profile_name, model.system_type);
  }
  if (closeProfileSettingsFn) closeProfileSettingsFn();
}
function switchProfileTab(tabName, renderJournalEntries2, prefillJournalMetrics2) {
  document.querySelectorAll(".profile-tab-content").forEach((el) => {
    el.classList.add("d-none");
    el.style.display = "";
  });
  document.querySelectorAll(".ohpg-profile-tab").forEach((el) => {
    el.classList.remove("active");
    el.style.borderBottomColor = "transparent";
    el.style.color = "#6b7280";
  });
  const tab = document.getElementById("profile-tab-" + tabName);
  if (tab) {
    tab.classList.remove("d-none");
    tab.style.display = "";
  }
  const btn = document.querySelector(`.ohpg-profile-tab[data-tab="${tabName}"]`);
  if (btn) {
    btn.classList.add("active");
    btn.style.borderBottomColor = "#3b82f6";
    btn.style.color = "#3b82f6";
  }
  if (tabName === "journal") {
    if (renderJournalEntries2) renderJournalEntries2();
    if (prefillJournalMetrics2) prefillJournalMetrics2();
  }
  if (tabName === "share") {
    closeProfileSettings();
    setTimeout(() => window.showShareModal?.(), 100);
    return;
  }
  document.dispatchEvent(new CustomEvent("profileTabShown", { detail: { tab: tabName } }));
}
function updateJournalBadge() {
  const badge = document.getElementById("journal-badge");
  if (!badge) return;
  const count = journalEntries2.length;
  if (count > 0) {
    badge.textContent = count;
    badge.style.display = "flex";
    if (isJournalPublic && !isJournalModerated) {
      badge.style.background = "#f59e0b";
      badge.title = t("profile_entries_moderation", { count });
    } else {
      badge.style.background = "#3b82f6";
      badge.title = `${count} ${t("journal_entries")}`;
    }
  } else {
    badge.style.display = "none";
  }
}
function initSaveButtonCheck() {
  setInterval(updateSaveButtonState, 1e3);
  setTimeout(updateSaveButtonState, 500);
}

// app/calc/static/calc/v2/js/ohpg-ui.js
var _getController5 = null;
function setGetController4(fn) {
  _getController5 = fn;
}
function getController6() {
  return _getController5 ? _getController5() : window.hpgController;
}
function showToast(message, type = "info") {
  document.querySelector(".ohpg-toast")?.remove();
  const toast = document.createElement("div");
  toast.className = `ohpg-toast ohpg-toast-${type}`;
  const icons = {
    success: "bi-check-circle-fill",
    error: "bi-x-circle-fill",
    warning: "bi-exclamation-triangle-fill",
    info: "bi-info-circle-fill"
  };
  toast.innerHTML = `
        <i class="bi ${icons[type] || icons.info}"></i>
        <span>${message}</span>
    `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.add("show");
  });
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3e3);
}
window.showToast = showToast;
function toggleWaterAcidsSection() {
  const content = document.getElementById("water-acids-content");
  const icon = document.getElementById("water-acids-toggle-icon");
  if (content && icon) {
    const isHidden = content.style.display === "none";
    content.style.display = isHidden ? "block" : "none";
    icon.style.transform = isHidden ? "rotate(0deg)" : "rotate(-90deg)";
    localStorage.setItem("ohpg_water_acids_collapsed", isHidden ? "0" : "1");
  }
}
function restoreWaterAcidsSection() {
  if (localStorage.getItem("ohpg_water_acids_collapsed") === "1") {
    const content = document.getElementById("water-acids-content");
    const icon = document.getElementById("water-acids-toggle-icon");
    if (content && icon) {
      content.style.display = "none";
      icon.style.transform = "rotate(-90deg)";
    }
  }
}
function toggleStaffPanel(panelName) {
  const panel = document.getElementById("staff-panel-" + panelName);
  const btn = document.getElementById("staff-btn-" + panelName);
  if (!panel) return;
  const isVisible = panel.style.display !== "none";
  panel.style.display = isVisible ? "none" : "block";
  if (btn) btn.classList.toggle("active", !isVisible);
  if (!isVisible && panelName === "history") {
    updateHistoryUI();
  }
}
function updateHistoryUI() {
  const ctrl = getController6();
  if (!ctrl) return;
  const entries = ctrl.getHistory();
  const stateEl = document.getElementById("current-state-json");
  if (stateEl) stateEl.value = ctrl.getJSON();
  const countEl = document.getElementById("history-count");
  if (countEl) countEl.textContent = entries.length;
  const listEl = document.getElementById("history-list");
  if (listEl) {
    listEl.innerHTML = entries.slice().reverse().map((e, i) => `
            <div class="history-item">
                <strong>#${entries.length - i}</strong>
                <span class="time">${new Date(e.time).toLocaleTimeString()}</span>
                <div class="ohpg-history-action">${e.action}</div>
            </div>
        `).join("");
  }
}
function copyFullHistory() {
  const ctrl = getController6();
  if (!ctrl) return;
  const data = JSON.stringify(ctrl.getHistory(), null, 2);
  navigator.clipboard.writeText(data);
  console.log("[App] \u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430");
  showToast(t("ui_history_copied"), "success");
}
var P_LIMITS = {
  warn: 35,
  high: 40,
  crit: 50
};
var ANTAGONISM_LIMITS = {
  ca_mg: { min: 2, max: 4 },
  k_ca: { min: 0.8, max: 2 },
  k_mg: { min: 3, max: 7 },
  mg_k: { min: 0.14 },
  // 1/K:Mg max (1/7)
  p_warn: { max: P_LIMITS.warn },
  p_high: { max: P_LIMITS.high },
  p_crit: { max: P_LIMITS.crit }
};
function checkAntagonisms() {
  const ctrl = getController6();
  if (!ctrl || !ctrl.model) return;
  const m = ctrl.model;
  const warnings = [];
  const substrate = getSubstrate();
  const caMgLimits = getRatioLimits("Ca:Mg", substrate);
  if (caMgLimits && m.mg > 0) {
    const ca_mg = m.ca / m.mg;
    if (ca_mg < caMgLimits.min) {
      warnings.push({
        text: t("antagonism_low_norm", { ratio: "Ca:Mg", value: ca_mg.toFixed(2), min: caMgLimits.min, max: caMgLimits.max }),
        level: "high"
      });
    } else if (ca_mg > caMgLimits.max) {
      warnings.push({
        text: t("antagonism_high_norm", { ratio: "Ca:Mg", value: ca_mg.toFixed(2), min: caMgLimits.min, max: caMgLimits.max }),
        level: "high"
      });
    }
  }
  const kCaLimits = getRatioLimits("K:Ca", substrate);
  if (kCaLimits && m.ca > 0) {
    const k_ca2 = m.k / m.ca;
    if (k_ca2 < kCaLimits.min) {
      warnings.push({
        text: t("antagonism_low_norm", { ratio: "K:Ca", value: k_ca2.toFixed(2), min: kCaLimits.min, max: kCaLimits.max }),
        level: "high"
      });
    } else if (k_ca2 > kCaLimits.max) {
      warnings.push({
        text: t("antagonism_high_norm", { ratio: "K:Ca", value: k_ca2.toFixed(2), min: kCaLimits.min, max: kCaLimits.max }),
        level: "high"
      });
    }
  }
  const kMgLimits = getRatioLimits("K:Mg", substrate);
  if (kMgLimits && m.k > 0) {
    const mg_k = m.mg / m.k;
    const mg_k_min = 1 / kMgLimits.max;
    const mg_k_max = 1 / kMgLimits.min;
    if (mg_k < mg_k_min) {
      warnings.push({
        text: t("antagonism_low_min", { ratio: "Mg:K", value: mg_k.toFixed(2), min: mg_k_min.toFixed(2) }),
        level: "high"
      });
    } else if (mg_k > mg_k_max) {
      warnings.push({
        text: t("antagonism_high_max", { ratio: "Mg:K", value: mg_k.toFixed(2), max: mg_k_max.toFixed(2) }),
        level: "high"
      });
    }
  }
  if (m.p > P_LIMITS.crit) {
    warnings.push({ text: t("antagonism_p_critical", { value: m.p }), level: "critical" });
  } else if (m.p > P_LIMITS.high) {
    warnings.push({ text: t("antagonism_p_high", { value: m.p }), level: "high" });
  } else if (m.p > P_LIMITS.warn) {
    warnings.push({ text: t("antagonism_p_elevated", { value: m.p }), level: "warn" });
  }
  updateAntagonismPanel(warnings);
}
function updateAntagonismPanel(warnings) {
  let panel = document.getElementById("antagonism-panel");
  if (warnings.length === 0) {
    if (panel) panel.classList.remove("visible");
    return;
  }
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "antagonism-panel";
    panel.className = "antagonism-panel";
    document.querySelector(".params-section.params-ratios")?.appendChild(panel);
  }
  const hasCritical = warnings.some((w) => w.level === "critical");
  const hasHigh = warnings.some((w) => w.level === "high");
  panel.className = "antagonism-panel visible";
  if (hasCritical) panel.classList.add("level-critical");
  else if (hasHigh) panel.classList.add("level-high");
  else panel.classList.add("level-warn");
  panel.innerHTML = `
        <div class="antagonism-header">
            <i class="bi bi-exclamation-triangle"></i> ${t("ui_check_ratios")}
        </div>
        <ul class="antagonism-list">
            ${warnings.map((w) => `<li class="level-${w.level}">${w.text}</li>`).join("")}
        </ul>
    `;
}
window.checkAntagonisms = checkAntagonisms;
function initPanelButtons() {
  const ingredientsBtn = document.getElementById("ingredients-btn");
  const ingredientsPanel = document.getElementById("ingredients-panel");
  if (ingredientsBtn && ingredientsPanel) {
    ingredientsBtn.addEventListener("click", () => {
      ingredientsPanel.classList.toggle("show");
    });
  }
  const blockingBtn = document.getElementById("blocking-btn");
  if (blockingBtn && typeof bootstrap !== "undefined") {
    blockingBtn.addEventListener("click", () => {
      const modal = new bootstrap.Modal(document.getElementById("blockingModal"));
      modal.show();
    });
  }
  initSolutionLock();
}
function initSolutionLock() {
  const section = document.getElementById("solution-section");
  if (!section) return;
  let sectionTop = 0;
  let sectionHeight = 0;
  let placeholder = null;
  placeholder = document.createElement("div");
  placeholder.style.display = "none";
  section.parentNode.insertBefore(placeholder, section);
  function updatePosition() {
    if (!section.classList.contains("sticky-fixed")) {
      sectionTop = section.getBoundingClientRect().top + window.scrollY;
      sectionHeight = section.offsetHeight;
      placeholder.style.height = sectionHeight + "px";
    }
  }
  function onScroll() {
    if (window.scrollY > sectionTop) {
      if (!section.classList.contains("sticky-fixed")) {
        section.classList.add("sticky-fixed");
        placeholder.style.display = "block";
      }
    } else {
      if (section.classList.contains("sticky-fixed")) {
        section.classList.remove("sticky-fixed");
        placeholder.style.display = "none";
      }
    }
  }
  setTimeout(() => {
    updatePosition();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updatePosition);
  }, 200);
}

// app/calc/static/calc/v2/js/ohpg-init.js
var _getController6 = null;
var _updateSectionContent = null;
function setGetController5(fn) {
  _getController6 = fn;
}
function setUpdateSectionContent(fn) {
  _updateSectionContent = fn;
}
function getController7() {
  return _getController6 ? _getController6() : window.hpgController;
}
function initTabs() {
  document.querySelectorAll(".tab-btn, .tab-compact").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      const container = btn.closest(".tabs-compact, .tab-switcher");
      if (container) {
        container.querySelectorAll(".tab-btn, .tab-compact").forEach((b) => b.classList.remove("active"));
      } else {
        document.querySelectorAll(".tab-btn, .tab-compact").forEach((b) => b.classList.remove("active"));
      }
      btn.classList.add("active");
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
      document.getElementById("tab-" + tab)?.classList.add("active");
    });
  });
}
function initSaltsTableToggles() {
  const saltsTable = document.getElementById("salts-table");
  if (!saltsTable) return;
  const toggleStandard = document.getElementById("toggle-standard");
  const togglePercent = document.getElementById("toggle-percent");
  const toggleMono = document.getElementById("toggle-mono");
  const togglePrices = document.getElementById("toggle-prices");
  const disableStandard = () => {
    saltsTable.classList.remove("show-standard");
    if (toggleStandard) toggleStandard.classList.remove("active");
    localStorage.setItem("hpg_show_standard", "false");
  };
  if (toggleStandard) {
    const showStandard = localStorage.getItem("hpg_show_standard") === "true";
    if (showStandard) {
      saltsTable.classList.add("show-standard");
      toggleStandard.classList.add("active");
    }
    toggleStandard.addEventListener("click", () => {
      const isShown = saltsTable.classList.toggle("show-standard");
      toggleStandard.classList.toggle("active", isShown);
      localStorage.setItem("hpg_show_standard", isShown);
    });
  }
  if (togglePercent) {
    const hidePercent = localStorage.getItem("hpg_hide_percent") === "true";
    if (hidePercent) {
      saltsTable.classList.add("hide-percent");
      togglePercent.classList.remove("active");
    }
    togglePercent.addEventListener("click", () => {
      disableStandard();
      const isHidden = saltsTable.classList.toggle("hide-percent");
      togglePercent.classList.toggle("active", !isHidden);
      localStorage.setItem("hpg_hide_percent", isHidden);
    });
  }
  if (toggleMono) {
    const showMono = localStorage.getItem("hpg_show_mono") === "true";
    if (showMono) {
      saltsTable.classList.add("show-mono");
      toggleMono.classList.add("active");
    }
    toggleMono.addEventListener("click", () => {
      disableStandard();
      const isShown = saltsTable.classList.toggle("show-mono");
      toggleMono.classList.toggle("active", isShown);
      localStorage.setItem("hpg_show_mono", isShown);
    });
  }
  if (togglePrices) {
    const showPrices = localStorage.getItem("hpg_show_prices") === "true";
    if (showPrices) {
      saltsTable.classList.add("show-prices");
      togglePrices.classList.add("active");
    }
    togglePrices.addEventListener("click", () => {
      disableStandard();
      const isShown = saltsTable.classList.toggle("show-prices");
      togglePrices.classList.toggle("active", isShown);
      localStorage.setItem("hpg_show_prices", isShown);
    });
  }
}
function initMicroTableToggles() {
  const microTable = document.getElementById("micro-salts-table");
  if (!microTable) return;
  const toggleMicroMono = document.getElementById("toggle-micro-mono");
  if (toggleMicroMono) {
    const showMono = localStorage.getItem("hpg_micro_show_mono") === "true";
    if (showMono) {
      microTable.classList.remove("hide-mono");
      toggleMicroMono.classList.add("active");
    }
    toggleMicroMono.addEventListener("click", () => {
      const isShown = microTable.classList.toggle("hide-mono");
      toggleMicroMono.classList.toggle("active", !isShown);
      localStorage.setItem("hpg_micro_show_mono", !isShown);
    });
  }
  const toggleMicroPrices = document.getElementById("toggle-micro-prices");
  if (toggleMicroPrices) {
    const showPrices = localStorage.getItem("hpg_micro_show_prices") === "true";
    if (showPrices) {
      microTable.classList.remove("hide-price");
      toggleMicroPrices.classList.add("active");
    }
    toggleMicroPrices.addEventListener("click", () => {
      const isShown = microTable.classList.toggle("hide-price");
      toggleMicroPrices.classList.toggle("active", !isShown);
      localStorage.setItem("hpg_micro_show_prices", !isShown);
    });
  }
}
function initPrintInstructions() {
  const btnOpen = document.getElementById("btn-print-instructions");
  const btnPrint = document.getElementById("btn-do-print");
  const modal = document.getElementById("printInstructionsModal");
  if (!btnOpen || !modal) return;
  btnOpen.addEventListener("click", () => {
    fillPrintData();
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
  });
  if (btnPrint) {
    btnPrint.addEventListener("click", () => {
      printContent();
    });
  }
}
function printContent() {
  const content = document.getElementById("print-instructions-content");
  if (!content) return;
  const printWindow = window.open("", "_blank", "width=800,height=600");
  if (!printWindow) {
    alert("\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0432\u0441\u043F\u043B\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u043E\u043A\u043D\u0430 \u0434\u043B\u044F \u043F\u0435\u0447\u0430\u0442\u0438");
    return;
  }
  printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>\u041F\u0435\u0447\u0430\u0442\u044C \u0440\u0430\u0441\u0447\u0451\u0442\u0430</title>
            <style>
                * { box-sizing: border-box; }
                body {
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                    font-size: 11pt;
                    line-height: 1.5;
                    padding: 15mm;
                    margin: 0;
                    color: #333;
                }
                h3 { font-size: 16pt; text-align: center; margin-bottom: 20px; }
                h4 { font-size: 13pt; margin: 20px 0 10px; padding-bottom: 5px; border-bottom: 2px solid #28a745; }
                h5 { font-size: 11pt; margin: 15px 0 8px; }
                ul, ol { margin: 8px 0; padding-left: 20px; }
                li { margin-bottom: 5px; }
                table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                th, td { border: 1px solid #666; padding: 6px 10px; text-align: left; }
                th { background: #f0f0f0; font-weight: 600; }
                .print-calc-summary { background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px; border: 1px solid #ddd; }
                .print-calc-summary h4 { margin-top: 0; border: none; }
                .print-ppm-summary { margin-bottom: 15px; }
                .ppm-grid { display: flex; flex-wrap: wrap; gap: 10px; }
                .ppm-item { background: #e8f5e9; padding: 3px 10px; border-radius: 4px; }
                .total-row { background: #f5f5f5; font-weight: 600; }
                .section-num {
                    display: inline-flex; align-items: center; justify-content: center;
                    width: 24px; height: 24px; background: #28a745; color: #fff;
                    border-radius: 50%; font-weight: 700; margin-right: 8px; font-size: 12pt;
                }
                .instruction-section { margin-bottom: 20px; page-break-inside: avoid; }
                .concentrate-box { padding: 10px 15px; border-radius: 6px; margin: 10px 0; page-break-inside: avoid; }
                .concentrate-a { background: #e8f5e9; border-left: 4px solid #4caf50; }
                .concentrate-b { background: #e3f2fd; border-left: 4px solid #2196f3; }
                .concentrate-box h5 { margin: 0 0 8px; }
                .tip-box { background: #fff3cd; border: 1px solid #ffc107; border-radius: 6px; padding: 10px 15px; margin-top: 15px; }
                .print-divider { margin: 20px 0; border: none; border-top: 2px dashed #ccc; }
                .instruction-intro { font-style: italic; color: #666; margin-bottom: 10px; }
                @media print {
                    body { padding: 10mm; }
                    .print-calc-summary { background: #f8f9fa !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    .ppm-item { background: #e8f5e9 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    .section-num { background: #28a745 !important; color: #fff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    .concentrate-a { background: #e8f5e9 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    .concentrate-b { background: #e3f2fd !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    .tip-box { background: #fff3cd !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    th { background: #f0f0f0 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    .total-row { background: #f5f5f5 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                }
            </style>
        </head>
        <body>
            ${content.innerHTML}
        </body>
        </html>
    `);
  printWindow.document.close();
  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
  };
}
function fillPrintData() {
  const controller = window.hpgController;
  const model = controller?.model;
  if (!model) {
    console.warn("[Print] \u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
    return;
  }
  const printEc = document.getElementById("print-ec");
  const printLitres = document.getElementById("print-litres");
  if (printEc) printEc.textContent = (model.ec || 0).toFixed(2);
  if (printLitres) printLitres.textContent = model.litres || 5;
  const saltsTable = document.getElementById("print-salts-table");
  if (!saltsTable) return;
  const ppmData = [
    { el: "N", ppm: model.n },
    { el: "P", ppm: model.p },
    { el: "K", ppm: model.k },
    { el: "Ca", ppm: model.ca },
    { el: "Mg", ppm: model.mg },
    { el: "S", ppm: model.s },
    { el: "Cl", ppm: model.cl }
  ];
  const macroSalts = [
    { name: "Ca(NO\u2083)\u2082\xB74H\u2082O", formula: "\u041A\u0430\u043B\u044C\u0446\u0438\u0435\u0432\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430", g: model.g_cano3, ml: model.ml_cano3, gl: model.gl_cano3, gg: model.gg_cano3 },
    { name: "KNO\u2083", formula: "\u041A\u0430\u043B\u0438\u0435\u0432\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430", g: model.g_kno3, ml: model.ml_kno3, gl: model.gl_kno3, gg: model.gg_kno3 },
    { name: "NH\u2084NO\u2083", formula: "\u0410\u043C\u043C\u0438\u0430\u0447\u043D\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430", g: model.g_nh4no3, ml: model.ml_nh4no3, gl: model.gl_nh4no3, gg: model.gg_nh4no3 },
    { name: "MgSO\u2084\xB77H\u2082O", formula: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043C\u0430\u0433\u043D\u0438\u044F", g: model.g_mgso4, ml: model.ml_mgso4, gl: model.gl_mgso4, gg: model.gg_mgso4 },
    { name: "KH\u2082PO\u2084", formula: "\u041C\u043E\u043D\u043E\u0444\u043E\u0441\u0444\u0430\u0442 \u043A\u0430\u043B\u0438\u044F", g: model.g_kh2po4, ml: model.ml_kh2po4, gl: model.gl_kh2po4, gg: model.gg_kh2po4 },
    { name: "K\u2082SO\u2084", formula: "\u0421\u0443\u043B\u044C\u0444\u0430\u0442 \u043A\u0430\u043B\u0438\u044F", g: model.g_k2so4, ml: model.ml_k2so4, gl: model.gl_k2so4, gg: model.gg_k2so4 },
    { name: "Mg(NO\u2083)\u2082\xB76H\u2082O", formula: "\u041C\u0430\u0433\u043D\u0438\u0435\u0432\u0430\u044F \u0441\u0435\u043B\u0438\u0442\u0440\u0430", g: model.g_mgno3, ml: model.ml_mgno3, gl: model.gl_mgno3, gg: model.gg_mgno3 },
    { name: "CaCl\u2082\xB72H\u2082O", formula: "\u0425\u043B\u043E\u0440\u0438\u0434 \u043A\u0430\u043B\u044C\u0446\u0438\u044F", g: model.g_cacl2, ml: model.ml_cacl2, gl: model.gl_cacl2, gg: model.gg_cacl2 }
  ];
  let html = "";
  html += `<div class="print-ppm-summary">
        <h5>\u0426\u0435\u043B\u0435\u0432\u044B\u0435 PPM:</h5>
        <div class="ppm-grid">`;
  for (const item of ppmData) {
    const val = Math.round(item.ppm || 0);
    if (val > 0) {
      html += `<span class="ppm-item"><strong>${item.el}:</strong> ${val}</span>`;
    }
  }
  html += `</div></div>`;
  html += `<h5>\u041C\u0430\u043A\u0440\u043E\u0441\u043E\u043B\u0438 (\u043D\u0430 ${model.litres || 5} \u043B):</h5>
    <table>
        <thead>
            <tr>
                <th>\u0421\u043E\u043B\u044C</th>
                <th>\u041D\u0430\u0432\u0435\u0441\u043A\u0430</th>
                <th>\u0433/\u043B \u043A\u043E\u043D\u0446.</th>
                <th>\u043C\u043B \u043A\u043E\u043D\u0446.</th>
                <th>\u0433 \u0432 \u043A\u043E\u043D\u0446.</th>
            </tr>
        </thead>
        <tbody>`;
  let totalGrams = 0;
  for (const salt of macroSalts) {
    const g = parseFloat(salt.g) || 0;
    if (g === 0) continue;
    totalGrams += g;
    const ml = (salt.ml || 0).toFixed(1);
    const gl = salt.gl || 0;
    const gg = (salt.gg || 0).toFixed(2);
    html += `<tr>
            <td><strong>${salt.name}</strong><br><small>${salt.formula}</small></td>
            <td><strong>${g.toFixed(2)} \u0433</strong></td>
            <td>${gl} \u0433/\u043B</td>
            <td>${ml} \u043C\u043B</td>
            <td>${gg} \u0433</td>
        </tr>`;
  }
  html += `<tr class="total-row">
        <td><strong>\u0418\u0422\u041E\u0413\u041E \u043C\u0430\u043A\u0440\u043E:</strong></td>
        <td><strong>${totalGrams.toFixed(2)} \u0433</strong></td>
        <td colspan="3"></td>
    </tr>`;
  html += `</tbody></table>`;
  const microSalts = [
    { name: "Fe (\u0445\u0435\u043B\u0430\u0442)", g: model.gfe },
    { name: "Mn", g: model.gmn },
    { name: "B", g: model.gb },
    { name: "Zn", g: model.gzn },
    { name: "Cu", g: model.gcu },
    { name: "Mo", g: model.gmo }
  ];
  const hasMicro = microSalts.some((s) => (s.g || 0) > 0);
  if (hasMicro) {
    html += `<h5 style="margin-top: 16px;">\u041C\u0438\u043A\u0440\u043E\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B:</h5>
        <table>
            <thead>
                <tr><th>\u042D\u043B\u0435\u043C\u0435\u043D\u0442</th><th>\u041D\u0430\u0432\u0435\u0441\u043A\u0430</th></tr>
            </thead>
            <tbody>`;
    for (const salt of microSalts) {
      const g = parseFloat(salt.g) || 0;
      if (g === 0) continue;
      html += `<tr><td>${salt.name}</td><td>${g.toFixed(4)} \u0433</td></tr>`;
    }
    html += `</tbody></table>`;
  }
  saltsTable.innerHTML = html;
}
function initSectionToggles() {
  document.querySelectorAll("[data-toggle]").forEach((btn) => {
    const section = btn.dataset.toggle;
    const sectionEl = document.getElementById("section-" + section);
    const storedValue = localStorage.getItem("hpg_section_" + section);
    const defaultVisible = sectionEl?.classList.contains("visible") || false;
    const isVisible = storedValue !== null ? storedValue === "true" : defaultVisible;
    if (sectionEl) {
      sectionEl.classList.toggle("visible", isVisible);
      btn.classList.toggle("active", isVisible);
    }
    btn.addEventListener("click", () => {
      if (!sectionEl) return;
      const visible = sectionEl.classList.toggle("visible");
      btn.classList.toggle("active", visible);
      localStorage.setItem("hpg_section_" + section, visible);
      if (visible && _updateSectionContent) {
        _updateSectionContent(section);
      }
    });
  });
}
function initCorrector() {
  const fillCurrentBtn = document.getElementById("fill-current");
  const fillTargetBtn = document.getElementById("fill-target");
  const applyCurrentBtn = document.getElementById("apply-current");
  const applyTargetBtn = document.getElementById("apply-target");
  const applyCorrectorBtn = document.getElementById("apply-corrector");
  if (fillCurrentBtn) {
    fillCurrentBtn.addEventListener("click", () => {
      const ctrl = getController7();
      if (!ctrl?.model) return;
      const model = ctrl.model;
      const fields = ["n", "p", "k", "ca", "mg", "s"];
      fields.forEach((f) => {
        model[f + "_1"] = model[f] || 0;
      });
      model.v_1 = model.litres || 0;
      ctrl._recalcCorrector();
    });
  }
  if (fillTargetBtn) {
    fillTargetBtn.addEventListener("click", () => {
      const ctrl = getController7();
      if (!ctrl?.model) return;
      const model = ctrl.model;
      const fields = ["n", "p", "k", "ca", "mg", "s"];
      fields.forEach((f) => {
        model[f + "_2"] = model[f] || 0;
      });
      model.v_2 = model.litres || 0;
      ctrl._recalcCorrector();
    });
  }
  if (applyCurrentBtn) {
    applyCurrentBtn.addEventListener("click", () => {
      const ctrl = getController7();
      if (!ctrl?.model) return;
      const model = ctrl.model;
      const fields = ["n", "p", "k", "ca", "mg", "s"];
      fields.forEach((f) => {
        const val = model[f + "_1"] || 0;
        if (val > 0) model[f] = val;
      });
      const litres = model.v_1 || 0;
      if (litres > 0) model.litres = litres;
      model.recalc("n", model.n);
      ctrl.binder.updateAll();
    });
  }
  if (applyTargetBtn) {
    applyTargetBtn.addEventListener("click", () => {
      const ctrl = getController7();
      if (!ctrl?.model) return;
      const model = ctrl.model;
      const fields = ["n", "p", "k", "ca", "mg", "s"];
      fields.forEach((f) => {
        const val = model[f + "_2"] || 0;
        if (val > 0) model[f] = val;
      });
      const litres = model.v_2 || 0;
      if (litres > 0) model.litres = litres;
      model.recalc("n", model.n);
      ctrl.binder.updateAll();
    });
  }
  if (applyCorrectorBtn) {
    applyCorrectorBtn.addEventListener("click", () => {
      const ctrl = getController7();
      if (!ctrl?.model) return;
      const model = ctrl.model;
      const fields = ["n", "p", "k", "ca", "mg", "s"];
      fields.forEach((f) => {
        const val = model[f + "_k"] || 0;
        if (val > 0) model[f] = val;
      });
      const litres = model.v_k || 0;
      if (litres > 0) model.litres = litres;
      model.recalc("n", model.n);
      ctrl.binder.updateAll();
    });
  }
}
function initButtons() {
  initTabs();
  initSaltsTableToggles();
  initMicroTableToggles();
  initSectionToggles();
  initCorrector();
  initPrintInstructions();
  console.log("[ohpg-init] \u041A\u043D\u043E\u043F\u043A\u0438 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u044B");
}

// app/calc/static/calc/v2/js/ohpg-micro.js
init_microSources();
var _getController7 = null;
function setGetController6(fn) {
  _getController7 = fn;
}
function getController8() {
  return _getController7 ? _getController7() : window.hpgController;
}
function updateMicroMode(mode) {
  const microSaltsBlock = document.getElementById("micro-salts-block");
  const microComplexBlock = document.getElementById("micro-complex-block");
  if (microSaltsBlock && microComplexBlock) {
    if (mode === "salts" || mode === "both") {
      microSaltsBlock.classList.remove("d-none");
    } else {
      microSaltsBlock.classList.add("d-none");
    }
    if (mode === "complex" || mode === "both") {
      microComplexBlock.classList.remove("d-none");
    } else {
      microComplexBlock.classList.add("d-none");
    }
  }
  localStorage.setItem("hpg_micro_mode", mode);
}
function convertSaltsToComplex2() {
  const ctrl = getController8();
  const model = ctrl?.model;
  if (!model) {
    console.warn("[ohpg-micro] model \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
    return;
  }
  const _micro_litres = model.micro_litres || 1e3;
  const _litres = model.litres || 1;
  console.log("[convertSaltsToComplex] micro_sources \u0414\u041E sync:", JSON.stringify(model.micro_sources));
  if (model.micro_sources) {
    syncSourcesToOldFields(model, model.micro_sources);
  }
  console.log("[convertSaltsToComplex] Legacy \u043F\u043E\u043B\u044F \u041F\u041E\u0421\u041B\u0415 sync:", {
    gfe: model.gfe,
    gfe_2: model.gfe_2,
    gfe_3: model.gfe_3,
    gmn: model.gmn,
    gb: model.gb
  });
  const gfe = model.gfe || 0;
  const gfe_2 = model.gfe_2 || 0;
  const gfe_3 = model.gfe_3 || 0;
  const gmn = model.gmn || 0;
  const gb = model.gb || 0;
  const gzn = model.gzn || 0;
  const gcu = model.gcu || 0;
  const gmo = model.gmo || 0;
  const gco = model.gco || 0;
  const gsi = model.gsi || 0;
  const dfe = model.dfe || 13;
  const dfe_2 = model.dfe_2 || 11;
  const dfe_3 = model.dfe_3 || 6;
  const dmn = model.dmn || 32;
  const db = model.db || 17;
  const dzn = model.dzn || 23;
  const dcu = model.dcu || 25;
  const dmo = model.dmo || 39;
  const dco = model.dco || 21;
  const dsi = model.dsi || 18;
  console.log("[convertSaltsToComplex] \u0413\u0440\u0430\u043C\u043C\u044B \u0441\u043E\u043B\u0435\u0439:", { gfe, gfe_2, gfe_3, gmn, gb, gzn, gcu, gmo });
  const g_complex_total = gfe + gfe_2 + gfe_3 + gmn + gb + gzn + gcu + gmo + gco + gsi;
  if (g_complex_total <= 0) {
    console.warn("[convertSaltsToComplex] \u0421\u043E\u043B\u0438 \u043F\u0443\u0441\u0442\u044B\u0435, \u043D\u0435\u0447\u0435\u0433\u043E \u043A\u043E\u043D\u0432\u0435\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C");
    return;
  }
  const fe_pure = gfe * dfe / 100 + gfe_2 * dfe_2 / 100 + gfe_3 * dfe_3 / 100;
  const mn_pure = gmn * dmn / 100;
  const b_pure = gb * db / 100;
  const zn_pure = gzn * dzn / 100;
  const cu_pure = gcu * dcu / 100;
  const mo_pure = gmo * dmo / 100;
  const co_pure = gco * dco / 100;
  const si_pure = gsi * dsi / 100;
  console.log("[convertSaltsToComplex] \u0427\u0438\u0441\u0442\u0430\u044F \u043C\u0430\u0441\u0441\u0430 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432:", { fe_pure, mn_pure, b_pure, zn_pure });
  model.g_micro_complex = g_complex_total;
  model.complex_fe = fe_pure / g_complex_total * 100;
  model.complex_mn = mn_pure / g_complex_total * 100;
  model.complex_b = b_pure / g_complex_total * 100;
  model.complex_zn = zn_pure / g_complex_total * 100;
  model.complex_cu = cu_pure / g_complex_total * 100;
  model.complex_mo = mo_pure / g_complex_total * 100;
  model.complex_co = co_pure / g_complex_total * 100;
  model.complex_si = si_pure / g_complex_total * 100;
  console.log("[convertSaltsToComplex] \u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441:", {
    g_complex: model.g_micro_complex,
    complex_fe: model.complex_fe,
    complex_mn: model.complex_mn
  });
  model.micro_calc_mode = "b";
  const complexRadio = document.getElementById("micro-mode-complex");
  if (complexRadio) {
    complexRadio.checked = true;
    updateMicroMode("complex");
  }
  const ppm = calc_micro_ppm_by_mode(model);
  model.fe = ppm.fe;
  model.mn = ppm.mn;
  model.b = ppm.b;
  model.zn = ppm.zn;
  model.cu = ppm.cu;
  model.mo = ppm.mo;
  model.co = ppm.co;
  model.si = ppm.si;
  model.gmsum = model.g_micro_complex || 0;
  console.log("[convertSaltsToComplex] \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442:", { g_micro_complex: model.g_micro_complex, ppm });
  ctrl.binder?.updateAll();
  ctrl.microSourcesRenderer?.render();
  ctrl.updateMicroComposition?.();
}
function convertComplexToSalts2() {
  const ctrl = getController8();
  const model = ctrl?.model;
  if (!model) return;
  model.g_micro_complex = 0;
  model.complex_fe = 0;
  model.complex_mn = 0;
  model.complex_b = 0;
  model.complex_zn = 0;
  model.complex_cu = 0;
  model.complex_mo = 0;
  model.complex_co = 0;
  model.complex_si = 0;
  console.log("[convertComplexToSalts] \u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u043E\u0431\u043D\u0443\u043B\u0451\u043D, \u0441\u043E\u043B\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B");
  model.micro_calc_mode = "u";
  const saltsRadio = document.getElementById("micro-mode-salts");
  if (saltsRadio) {
    saltsRadio.checked = true;
    updateMicroMode("salts");
  }
  const ppm = calc_micro_ppm_by_mode(model);
  model.fe = ppm.fe;
  model.mn = ppm.mn;
  model.b = ppm.b;
  model.zn = ppm.zn;
  model.cu = ppm.cu;
  model.mo = ppm.mo;
  model.co = ppm.co;
  model.si = ppm.si;
  if (model.micro_sources) {
    model.gmsum = calcTotalMicroMass(model.micro_sources);
  }
  ctrl.binder?.updateAll();
  ctrl.microSourcesRenderer?.render();
  ctrl.updateMicroComposition?.();
}
function initMicroMode() {
  const microModeRadios = document.querySelectorAll('input[name="micro_mode"]');
  const savedMicroMode = localStorage.getItem("hpg_micro_mode") || "salts";
  const savedRadio = document.getElementById("micro-mode-" + savedMicroMode);
  if (savedRadio) savedRadio.checked = true;
  updateMicroMode(savedMicroMode);
  microModeRadios.forEach((radio) => {
    radio.addEventListener("change", (e) => {
      updateMicroMode(e.target.value);
    });
  });
  const btnSaltsToComplex = document.getElementById("btn-salts-to-complex");
  if (btnSaltsToComplex) {
    btnSaltsToComplex.addEventListener("click", convertSaltsToComplex2);
  }
  const btnComplexToSalts = document.getElementById("btn-complex-to-salts");
  if (btnComplexToSalts) {
    btnComplexToSalts.addEventListener("click", convertComplexToSalts2);
  }
  console.log("[ohpg-micro] \u0420\u0435\u0436\u0438\u043C \u043C\u0438\u043A\u0440\u043E \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D");
}

// app/calc/static/calc/v2/js/ohpg-ratios.js
init_constants();
var calculateRatioColor = (value, limits) => {
  if (window.RatioColors) return window.RatioColors.calculateRatioColor(value, limits);
  return { color: "inherit", backgroundColor: "transparent", status: "neutral" };
};
var _getController8 = null;
function setGetController7(fn) {
  _getController8 = fn;
}
function getController9() {
  return _getController8 ? _getController8() : window.hpgController;
}
var MATRIX_KEY_RATIOS = {
  "k_n": "K:N",
  "k_ca": "K:Ca",
  "k_mg": "K:Mg",
  "ca_mg": "Ca:Mg",
  "n_k": "K:N",
  // обратное
  "ca_k": "K:Ca",
  // обратное
  "mg_k": "K:Mg",
  // обратное
  "mg_ca": "Ca:Mg"
  // обратное
};
function updateRatioMatrix() {
  const ctrl = getController9();
  if (!ctrl || !ctrl.model) return;
  const m = ctrl.model;
  const elements = ["n", "p", "k", "ca", "mg", "s"];
  const substrate = getSubstrate();
  elements.forEach((row) => {
    elements.forEach((col) => {
      if (row === col) return;
      const el = document.querySelector(`[data-computed="ratio_${row}_${col}"]`) || document.querySelector(`[data-computed="ratio_${row}_${col}_val"]`);
      if (el) {
        const rowVal = m[row] || 0;
        const colVal = m[col] || 0;
        const ratio = rowVal > 0 ? colVal / rowVal : 0;
        if (el.tagName === "INPUT") {
          el.value = ratio > 0 ? ratio.toFixed(2) : "";
        } else {
          el.textContent = ratio > 0 ? ratio.toFixed(2) : "-";
        }
        const td = el.closest("td");
        if (td) {
          td.style.backgroundColor = "var(--ohpg-card-bg, #fff)";
          el.style.color = "";
          const ratioKey = `${row}_${col}`;
          const ratioName = MATRIX_KEY_RATIOS[ratioKey];
          if (ratioName && ratio > 0) {
            const limits = getRatioLimits(ratioName, substrate);
            if (limits) {
              let checkValue = ratio;
              if (ratioKey.startsWith("k_") || ratioKey === "ca_mg") {
                checkValue = 1 / ratio;
              }
              const colorResult = calculateRatioColor(checkValue, limits);
              td.style.backgroundColor = colorResult.backgroundColor;
              el.style.color = colorResult.color;
            }
          }
        }
      }
    });
  });
}
var RATIO_NAME_MAP = {
  "k_n": "K:N",
  "k_ca": "K:Ca",
  "k_mg": "K:Mg",
  "ca_mg": "Ca:Mg",
  "no3_nh4": "NO3:NH4"
};
function checkRatioLimits() {
  const substrate = getSubstrate();
  document.querySelectorAll(".ratio-card[data-ratio]").forEach((card) => {
    const input = card.querySelector("input");
    if (!input) return;
    const ratioKey = card.dataset.ratio;
    const ratioName = RATIO_NAME_MAP[ratioKey];
    const value = parseFloat(input.value) || 0;
    card.classList.remove("ratio-good", "ratio-ok", "ratio-warning", "ratio-low", "ratio-high", "ratio-danger", "ratio-critical");
    if (value === 0) return;
    const limits = ratioName ? getRatioLimits(ratioName, substrate) : null;
    if (limits) {
      const status = getRatioStatus(value, limits, ratioName);
      switch (status) {
        case "good":
          card.classList.add("ratio-good");
          break;
        case "warning":
          card.classList.add("ratio-warning");
          break;
        case "danger":
          card.classList.add("ratio-danger");
          break;
        case "critical":
          card.classList.add("ratio-critical");
          break;
      }
      card.dataset.min = limits.min;
      card.dataset.max = limits.max;
      const hint = card.querySelector(".ratio-hint");
      const rangeText = limits.hintText || `${limits.min}-${limits.max}`;
      if (hint) {
        hint.textContent = rangeText;
      }
      const label = card.querySelector("label")?.textContent || ratioName;
      card.dataset.tooltip = `${label}
${t("diag_recommended")}: ${limits.min}-${limits.max}`;
    } else {
      const min = parseFloat(card.dataset.min) || 0;
      const max = parseFloat(card.dataset.max) || Infinity;
      if (value < min) {
        card.classList.add("ratio-danger");
      } else if (value > max) {
        card.classList.add("ratio-danger");
      } else {
        card.classList.add("ratio-good");
      }
    }
  });
  updateRatioMatrix();
}
function initWaterDetails() {
  const waterDetailsBtn = document.getElementById("water-details-btn");
  const waterDetails = document.getElementById("water-details");
  if (waterDetailsBtn && waterDetails) {
    waterDetailsBtn.addEventListener("click", () => {
      const isHidden = waterDetails.style.display === "none";
      waterDetails.style.display = isHidden ? "block" : "none";
      waterDetailsBtn.textContent = isHidden ? t("ui_hide") : t("ui_details");
    });
  }
}
function setupOxidePair(elemId, oxideId, coeff, precision) {
  const elem = document.getElementById(elemId);
  const oxide = document.getElementById(oxideId);
  if (!elem || !oxide) return;
  elem.addEventListener("input", () => {
    const newVal = ((parseFloat(elem.value) || 0) * coeff).toFixed(precision);
    if (oxide.value !== newVal) {
      oxide.value = newVal;
      const ctrl = getController9();
      if (ctrl && ctrl.model && oxide.dataset.field) {
        ctrl.model[oxide.dataset.field] = parseFloat(newVal) || 0;
      }
    }
  });
  oxide.addEventListener("input", () => {
    const newVal = ((parseFloat(oxide.value) || 0) / coeff).toFixed(precision);
    if (elem.value !== newVal) {
      elem.value = newVal;
      const ctrl = getController9();
      if (ctrl && ctrl.model && elem.dataset.field) {
        ctrl.model[elem.dataset.field] = parseFloat(newVal) || 0;
      }
    }
  });
}
function initOxidePairs() {
  setupOxidePair("water_ca_percent", "water_cao_percent", 1.399, 2);
  setupOxidePair("water_mg_percent", "water_mgo_percent", 1.658, 2);
  setupOxidePair("water_s_percent", "water_so3_percent", 2.497, 2);
  setupOxidePair("water_fe_percent", "water_fe2o3_percent", 1.4297, 3);
  setupOxidePair("water_k_percent", "water_k2o_percent", 1.2046, 2);
  setupOxidePair("water_p_percent", "water_p2o5_percent", 2.2914, 2);
}
var _SKIP_VARIANT_KEYS = /* @__PURE__ */ new Set(["id", "label", "formula", "model_fields", "n"]);
function populateSaltPresets() {
  Object.entries(MACRO_SALT_TYPES).forEach(([salt, variants]) => {
    const targets = [
      document.querySelector(`.salt-preset[data-salt="${salt}"]`),
      document.getElementById(`conc-st_${salt}`)
    ];
    targets.forEach((sel) => {
      if (!sel) return;
      sel.innerHTML = "";
      variants.forEach((variant) => {
        const opt = document.createElement("option");
        opt.value = variant.id;
        opt.textContent = variant.label;
        if (variant.formula) opt.dataset.formula = variant.formula;
        Object.entries(variant).forEach(([key, val]) => {
          if (!_SKIP_VARIANT_KEYS.has(key) && typeof val === "number") {
            opt.dataset[key] = val;
          }
        });
        sel.appendChild(opt);
      });
    });
  });
}
function initSaltPresets() {
  document.querySelectorAll(".salt-preset").forEach((select) => {
    select.addEventListener("change", () => {
      const salt = select.dataset.salt;
      const option = select.selectedOptions[0];
      const ctrl = getController9();
      if (!ctrl || !ctrl.model) return;
      for (const attr of option.attributes) {
        if (attr.name.startsWith("data-") && attr.name !== "data-salt" && attr.name !== "data-formula") {
          const element = attr.name.replace("data-", "");
          const field = salt + "_" + element;
          const value = parseFloat(attr.value) || 0;
          ctrl.model[field] = value;
        }
      }
      const formula = option.dataset.formula;
      if (formula) {
        const formulaEl = document.querySelector(`[data-salt-formula="${salt}"]`);
        if (formulaEl) {
          formulaEl.textContent = formula;
        }
      }
      const oldG = ctrl.model["g_" + salt] || 0;
      const oldGl = ctrl.model["gl_" + salt] || 0;
      ctrl.model.recalc("_form");
      const newG = ctrl.model["g_" + salt] || 0;
      if (oldG > 0 && newG > 0 && oldGl > 0) {
        ctrl.model["gl_" + salt] = Math.round(oldGl * newG / oldG);
        ctrl.model._recalcConcentrates();
        ctrl.model._notify();
      }
    });
  });
}
function initAcids() {
  const acids = [
    { name: "hno3", coef: 6e-3 },
    { name: "h3po4", coef: 8e-3 },
    { name: "h2so4", coef: 9e-3 }
  ];
  acids.forEach((acid) => {
    const mlInput = document.getElementById(acid.name + "_ml");
    const gramsInput = document.querySelector(`[data-field="${acid.name}_grams"]`);
    const concInput = document.querySelector(`[data-field="${acid.name}_concentration"]`);
    if (!mlInput || !gramsInput || !concInput) return;
    gramsInput.addEventListener("input", () => {
      const grams = parseFloat(gramsInput.value) || 0;
      const conc = parseFloat(concInput.value) || 0;
      const ml = grams / (1 + acid.coef * conc);
      mlInput.value = ml.toFixed(2);
    });
    concInput.addEventListener("input", () => {
      const grams = parseFloat(gramsInput.value) || 0;
      const conc = parseFloat(concInput.value) || 0;
      const ml = grams / (1 + acid.coef * conc);
      mlInput.value = ml.toFixed(2);
    });
    mlInput.addEventListener("input", () => {
      const ml = parseFloat(mlInput.value) || 0;
      const conc = parseFloat(concInput.value) || 0;
      const grams = ml * (1 + acid.coef * conc);
      gramsInput.value = grams.toFixed(2);
      gramsInput.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });
}
function updateSectionContent(section) {
  const ctrl = getController9();
  if (!ctrl || !ctrl.model) return;
  if (section === "exchange") {
    const m = ctrl.model;
    const parts = [
      `N=${Math.round(m.n || 0)}`,
      `NO3=${Math.round(m.no3 || 0)}`,
      `NH4=${Math.round(m.nh4 || 0)}`,
      `NH2=${Math.round(m.nh2 || 0)}`,
      `P=${Math.round(m.p || 0)}`,
      `K=${Math.round(m.k || 0)}`,
      `Ca=${Math.round(m.ca || 0)}`,
      `Mg=${Math.round(m.mg || 0)}`,
      `S=${Math.round(m.s || 0)}`,
      `Cl=${Math.round(m.cl || 0)}`,
      `Fe=${(m.fe || 0).toFixed(1)}`,
      `Mn=${(m.mn || 0).toFixed(2)}`,
      `B=${(m.b || 0).toFixed(2)}`,
      `Zn=${(m.zn || 0).toFixed(2)}`,
      `Cu=${(m.cu || 0).toFixed(3)}`,
      `Mo=${(m.mo || 0).toFixed(3)}`,
      `Co=${(m.co || 0).toFixed(2)}`,
      `Si=${Math.round(m.si || 0)}`
    ];
    const textarea = document.getElementById("exchange-textarea");
    if (textarea) textarea.value = parts.join(" ");
  }
  if (section === "json") {
    const textarea = document.getElementById("json-textarea");
    if (textarea) textarea.value = ctrl.getJSON();
  }
  if (section === "ppm") {
    updatePpmTable();
  }
  if (section === "ions") {
    updateIonsTable();
  }
  if (section === "ratios" || section === "matrix") {
    updateRatioMatrix();
  }
}
function updatePpmTable() {
  const ctrl = getController9();
  if (!ctrl || !ctrl.model) return;
  const m = ctrl.model;
  const rows = [
    { el: "N", ppm: m.n, mass: 14.007 },
    { el: "NO3", ppm: m.no3, mass: 14.007 },
    { el: "NH4", ppm: m.nh4, mass: 14.007 },
    { el: "P", ppm: m.p, mass: 30.974 },
    { el: "K", ppm: m.k, mass: 39.098 },
    { el: "Ca", ppm: m.ca, mass: 40.078 },
    { el: "Mg", ppm: m.mg, mass: 24.305 },
    { el: "S", ppm: m.s, mass: 32.06 },
    { el: "Cl", ppm: m.cl, mass: 35.45 }
  ];
  const tbody = document.getElementById("ppm-table-body");
  if (!tbody) return;
  let html = "";
  rows.forEach((row) => {
    const ppm = row.ppm || 0;
    const mmol = ppm / row.mass;
    html += `
            <tr>
                <td><strong>${row.el}</strong></td>
                <td>${ppm.toFixed(1)}</td>
                <td>${mmol.toFixed(3)}</td>
            </tr>
        `;
  });
  tbody.innerHTML = html;
}
function updateIonsTable() {
  const ctrl = getController9();
  if (!ctrl || !ctrl.model) return;
  const m = ctrl.model;
  const cations = [
    { el: "K+", ppm: m.k, mass: 39.098, valence: 1 },
    { el: "Ca++", ppm: m.ca, mass: 40.078, valence: 2 },
    { el: "Mg++", ppm: m.mg, mass: 24.305, valence: 2 },
    { el: "NH4+", ppm: m.nh4, mass: 14.007, valence: 1 }
  ];
  const anions = [
    { el: "NO3-", ppm: m.no3, mass: 14.007, valence: 1 },
    { el: "H2PO4-", ppm: m.p, mass: 30.974, valence: 1 },
    { el: "SO4--", ppm: m.s, mass: 32.06, valence: 2 },
    { el: "Cl-", ppm: m.cl, mass: 35.45, valence: 1 }
  ];
  const tbody = document.querySelector("#ions-table tbody");
  if (!tbody) return;
  let catSum = 0, anSum = 0;
  const formatRow = (cat, an) => {
    const catMmol = cat ? (cat.ppm || 0) / cat.mass : 0;
    const catMeq = cat ? catMmol * cat.valence : 0;
    const anMmol = an ? (an.ppm || 0) / an.mass : 0;
    const anMeq = an ? anMmol * an.valence : 0;
    if (cat) catSum += catMeq;
    if (an) anSum += anMeq;
    return `
            <tr>
                <td>${cat ? cat.el : ""}</td>
                <td class="ohpg-cell-p6-right">${cat ? catMeq.toFixed(3) : ""}</td>
                <td>${an ? an.el : ""}</td>
                <td class="ohpg-cell-p6-right">${an ? anMeq.toFixed(3) : ""}</td>
            </tr>
        `;
  };
  let html = "";
  const maxLen = Math.max(cations.length, anions.length);
  for (let i = 0; i < maxLen; i++) {
    html += formatRow(cations[i], anions[i]);
  }
  html += `
        <tr class="table-active">
            <td><strong>${t("ui_sum")}</strong></td>
            <td class="ohpg-cell-p6-right">${catSum.toFixed(3)}</td>
            <td><strong>${t("ui_sum")}</strong></td>
            <td class="ohpg-cell-p6-right">${anSum.toFixed(3)}</td>
        </tr>
        <tr>
            <td colspan="2"><strong>${t("ui_balance")}</strong></td>
            <td colspan="2" class="ohpg-cell-p6-right">${(catSum - anSum).toFixed(3)}</td>
        </tr>
    `;
  tbody.innerHTML = html;
}
function initRatios() {
  document.querySelectorAll(".ratio-card input").forEach((input) => {
    input.addEventListener("input", checkRatioLimits);
    input.addEventListener("change", checkRatioLimits);
  });
  window.checkRatioLimits = checkRatioLimits;
  document.querySelectorAll(".matrix-input[data-ratio]").forEach((input) => {
    input.addEventListener("change", (_e) => {
      const ctrl = getController9();
      if (!ctrl || !ctrl.model) return;
      const ratioKey = input.dataset.ratio;
      const newRatio = parseFloat(input.value) || 0;
      if (newRatio <= 0) return;
      const m = ctrl.model;
      const handlerKey = `ratio_${ratioKey}`;
      const handler = RATIO_HANDLERS[handlerKey];
      if (handler) {
        handler(m, newRatio);
        console.log(`[matrix] ${handlerKey} = ${newRatio}`);
      } else {
        console.warn(`[matrix] No handler for ${handlerKey}`);
      }
    });
  });
  const ratioMatrixBtn = document.getElementById("ratio-matrix-btn");
  const ratioMatrix = document.getElementById("ratio-matrix");
  const matrixCloseBtn = document.getElementById("ratio-matrix-close-btn");
  const MATRIX_VISIBLE_KEY = "ohpgRatioMatrixVisible";
  const showMatrixUI = () => {
    if (ratioMatrix) {
      ratioMatrix.classList.remove("d-none");
      ratioMatrix.style.display = "block";
      ratioMatrixBtn?.classList.add("active");
      localStorage.setItem(MATRIX_VISIBLE_KEY, "1");
    }
  };
  const showMatrix = () => {
    showMatrixUI();
    updateRatioMatrix();
  };
  const hideMatrix = () => {
    if (ratioMatrix) {
      ratioMatrix.classList.add("d-none");
      ratioMatrix.style.display = "none";
      ratioMatrixBtn?.classList.remove("active");
      localStorage.setItem(MATRIX_VISIBLE_KEY, "0");
    }
  };
  if (ratioMatrixBtn && ratioMatrix) {
    ratioMatrixBtn.addEventListener("click", () => {
      const isHidden = ratioMatrix.classList.contains("d-none") || ratioMatrix.style.display === "none";
      if (isHidden) {
        showMatrix();
      } else {
        hideMatrix();
      }
    });
    const savedState = localStorage.getItem(MATRIX_VISIBLE_KEY);
    if (savedState === "1") {
      showMatrixUI();
    }
  }
  if (matrixCloseBtn) {
    matrixCloseBtn.addEventListener("click", hideMatrix);
  }
  if (ratioMatrix) {
    const handle = ratioMatrix.querySelector(".matrix-header");
    if (handle) {
      let isDragging = false;
      let startX, startY, startRight, startBottom;
      const drag = (e) => {
        if (!isDragging) return;
        let clientX, clientY;
        if (e.type === "touchmove") {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
        } else {
          clientX = e.clientX;
          clientY = e.clientY;
        }
        const deltaX = startX - clientX;
        const deltaY = startY - clientY;
        let newRight = startRight + deltaX;
        let newBottom = startBottom + deltaY;
        newRight = Math.max(0, Math.min(newRight, window.innerWidth - 100));
        newBottom = Math.max(0, Math.min(newBottom, window.innerHeight - 50));
        ratioMatrix.style.right = newRight + "px";
        ratioMatrix.style.bottom = newBottom + "px";
        e.preventDefault();
      };
      const stopDrag = () => {
        isDragging = false;
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", stopDrag);
        document.removeEventListener("touchmove", drag);
        document.removeEventListener("touchend", stopDrag);
      };
      const startDrag = (e) => {
        if (e.target.closest(".btn-close")) return;
        isDragging = true;
        const rect = ratioMatrix.getBoundingClientRect();
        startRight = window.innerWidth - rect.right;
        startBottom = window.innerHeight - rect.bottom;
        if (e.type === "touchstart") {
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        } else {
          startX = e.clientX;
          startY = e.clientY;
        }
        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", stopDrag);
        document.addEventListener("touchmove", drag, { passive: false });
        document.addEventListener("touchend", stopDrag);
        e.preventDefault();
      };
      handle.addEventListener("mousedown", startDrag);
      handle.addEventListener("touchstart", startDrag, { passive: false });
    }
  }
  setTimeout(checkRatioLimits, 500);
  initWaterDetails();
  initOxidePairs();
  populateSaltPresets();
  initSaltPresets();
  initAcids();
  console.log("[ohpg-ratios] \u0421\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u044B");
}

// app/calc/static/calc/v2/js/ohpg-share.js
var _getController9 = null;
var _showToast = null;
var _isAuthenticated3 = false;
function initShareButton(getController10, showToast2, isAuthenticated = false) {
  _getController9 = getController10;
  _showToast = showToast2;
  _isAuthenticated3 = isAuthenticated;
  const btn = document.getElementById("share-profile-btn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    showShareModal();
  });
}
function showShareModal() {
  let modal = document.getElementById("share-modal");
  if (!modal) {
    modal = createShareModal();
    document.body.appendChild(modal);
  }
  modal.classList.remove("d-none");
}
function closeShareModal() {
  const modal = document.getElementById("share-modal");
  if (modal) modal.classList.add("d-none");
}
function createShareModal() {
  const modal = document.createElement("div");
  modal.id = "share-modal";
  modal.className = "app-modal d-none";
  modal.onclick = (e) => {
    if (e.target === modal) closeShareModal();
  };
  const permanentDisabled = !_isAuthenticated3 ? "disabled" : "";
  const permanentHint = !_isAuthenticated3 ? `<span class="ohpg-hint-small text-warning">${t("share_auth_required")}</span>` : `<span class="ohpg-hint-small">${t("share_will_save")}</span>`;
  const myLinksTab = _isAuthenticated3 ? `<button class="share-tab" data-tab="my-links">${t("share_my_links")}</button>` : "";
  modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px;">
            <div class="modal-header">
                <h3><i class="bi bi-share me-2"></i>${t("share_profile_title")}</h3>
                <button class="modal-close" onclick="window.closeShareModal?.()">&times;</button>
            </div>
            <div class="modal-body">
                ${_isAuthenticated3 ? `
                <div class="share-tabs">
                    <button class="share-tab active" data-tab="create">${t("share_create")}</button>
                    ${myLinksTab}
                </div>
                ` : ""}

                <div id="share-tab-create" class="share-tab-content">
                    <div class="share-title-input">
                        <label class="share-result-label">${t("share_link_title_label")}</label>
                        <input type="text" id="share-link-title" class="share-result-url" placeholder="${t("share_link_title_placeholder")}" maxlength="100">
                    </div>
                    <div class="share-options">
                        <button class="share-option-btn" onclick="window.createShortLink?.(false)">
                            <i class="bi bi-link-45deg"></i>
                            <div>
                                <strong>${t("share_short")}</strong>
                                <span class="ohpg-hint-small">${t("share_short_hint")}</span>
                            </div>
                        </button>

                        <button class="share-option-btn" onclick="window.createShortLink?.(true)" ${permanentDisabled}>
                            <i class="bi bi-bookmark-star"></i>
                            <div>
                                <strong>${t("share_permanent")}</strong>
                                ${permanentHint}
                            </div>
                        </button>

                        <button class="share-option-btn" onclick="window.copyFullUrl?.()">
                            <i class="bi bi-code-slash"></i>
                            <div>
                                <strong>${t("share_full_url")}</strong>
                                <span class="ohpg-hint-small">${t("share_full_url_hint")}</span>
                            </div>
                        </button>

                        <button class="share-option-btn" onclick="window.copyExchangeString?.()">
                            <i class="bi bi-clipboard-data"></i>
                            <div>
                                <strong>${t("share_exchange_string")}</strong>
                                <span class="ohpg-hint-small">${t("share_exchange_string_hint")}</span>
                            </div>
                        </button>
                    </div>

                    <div id="share-result" class="share-result d-none">
                        <div class="share-result-label">${t("share_result_ready")}</div>
                        <div class="share-result-url-wrap">
                            <input type="text" id="share-result-url" readonly class="share-result-url">
                            <button class="ohpg-btn ohpg-btn-primary" onclick="window.copyShareResult?.()">
                                <i class="bi bi-clipboard"></i>
                            </button>
                        </div>
                    </div>
                </div>

                ${_isAuthenticated3 ? `
                <div id="share-tab-my-links" class="share-tab-content d-none">
                    <div id="my-links-list" class="my-links-list">
                        <div class="my-links-loading">${t("loading")}</div>
                    </div>
                </div>
                ` : ""}
            </div>
        </div>
    `;
  modal.querySelectorAll(".share-tab").forEach((tab) => {
    tab.onclick = () => {
      modal.querySelectorAll(".share-tab").forEach((t2) => t2.classList.remove("active"));
      modal.querySelectorAll(".share-tab-content").forEach((c) => c.classList.add("d-none"));
      tab.classList.add("active");
      const targetId = "share-tab-" + tab.dataset.tab;
      const target = modal.querySelector("#" + targetId);
      if (target) target.classList.remove("d-none");
      if (tab.dataset.tab === "my-links") {
        loadMyLinks();
      }
    };
  });
  if (!document.getElementById("share-modal-styles")) {
    const style = document.createElement("style");
    style.id = "share-modal-styles";
    style.textContent = `
            .share-options { display: flex; flex-direction: column; gap: 10px; }
            .share-option-btn {
                display: flex; align-items: center; gap: 12px;
                padding: 12px 16px; border: 1px solid var(--ohpg-border, #ddd);
                border-radius: 8px; background: var(--share-btn-bg, #fff);
                cursor: pointer; text-align: left; transition: all 0.2s;
                color: var(--share-btn-text, #333);
            }
            .share-option-btn:hover:not(:disabled) {
                border-color: var(--ohpg-primary, #2563eb);
                background: var(--share-btn-hover, #f8fafc);
            }
            .share-option-btn:disabled {
                opacity: 0.5; cursor: not-allowed;
            }
            .share-option-btn i { font-size: 24px; color: var(--ohpg-primary, #2563eb); }
            .share-option-btn strong { display: block; margin-bottom: 2px; color: var(--share-btn-strong, #111); }
            .share-option-btn .ohpg-hint-small { color: var(--share-btn-hint, #666) !important; }
            .share-result { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--ohpg-border, #ddd); }
            .share-result-label { font-size: 12px; color: var(--ohpg-text-muted, #666); margin-bottom: 8px; }
            .share-result-url-wrap { display: flex; gap: 8px; }
            .share-result-url {
                flex: 1; padding: 8px 12px; border: 1px solid var(--ohpg-border, #ddd);
                border-radius: 6px; font-size: 13px;
                background: var(--share-input-bg, #f8fafc);
                color: var(--share-btn-text, #333);
            }
            /* Light theme defaults */
            :root {
                --share-btn-bg: #fff;
                --share-btn-text: #333;
                --share-btn-strong: #111;
                --share-btn-hint: #666;
                --share-btn-hover: #f8fafc;
                --share-input-bg: #f8fafc;
            }
            /* Dark theme */
            [data-bs-theme="dark"] {
                --share-btn-bg: #374151;
                --share-btn-text: #f3f4f6;
                --share-btn-strong: #fff;
                --share-btn-hint: #9ca3af;
                --share-btn-hover: #4b5563;
                --share-input-bg: #1f2937;
            }
            /* Tabs */
            .share-tabs {
                display: flex; gap: 8px; margin-bottom: 16px;
                border-bottom: 1px solid var(--ohpg-border, #ddd); padding-bottom: 8px;
            }
            .share-tab {
                padding: 8px 16px; border: none; background: none;
                color: var(--share-btn-hint, #666); cursor: pointer;
                border-radius: 6px; transition: all 0.2s;
            }
            .share-tab:hover { background: var(--share-btn-hover, #f8fafc); }
            .share-tab.active {
                background: var(--ohpg-primary, #2563eb); color: #fff;
            }
            /* My Links List */
            .my-links-list { display: flex; flex-direction: column; gap: 8px; max-height: 300px; overflow-y: auto; }
            .my-links-loading { text-align: center; padding: 20px; color: var(--share-btn-hint, #666); }
            .my-links-empty { text-align: center; padding: 20px; color: var(--share-btn-hint, #666); }
            .my-link-item {
                display: flex; align-items: center; gap: 12px; padding: 10px 12px;
                border: 1px solid var(--ohpg-border, #ddd); border-radius: 8px;
                background: var(--share-btn-bg, #fff);
            }
            .my-link-info { flex: 1; min-width: 0; }
            .my-link-title {
                font-weight: 500; color: var(--share-btn-strong, #111);
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .my-link-meta { font-size: 12px; color: var(--share-btn-hint, #666); }
            .my-link-actions { display: flex; gap: 4px; }
            .my-link-btn {
                padding: 6px 10px; border: none; border-radius: 4px;
                cursor: pointer; transition: all 0.2s;
            }
            .my-link-btn-copy { background: var(--ohpg-primary, #2563eb); color: #fff; }
            .my-link-btn-copy:hover { opacity: 0.9; }
            .my-link-btn-delete { background: #ef4444; color: #fff; }
            .my-link-btn-delete:hover { background: #dc2626; }
            /* Title input */
            .share-title-input { margin-bottom: 16px; }
            .share-title-input input { width: 100%; }
        `;
    document.head.appendChild(style);
  }
  return modal;
}
function getProfileData() {
  const controller = _getController9 ? _getController9() : null;
  if (!controller || !controller.model) {
    _showToast?.(t("calculator_not_loaded"), "error");
    return null;
  }
  return controller.model.toCompactJSON ? controller.model.toCompactJSON() : controller.model.toJSON ? controller.model.toJSON() : controller.model.exportData();
}
async function createShortLink(permanent = false) {
  const data = getProfileData();
  if (!data) return;
  const titleInput = document.getElementById("share-link-title");
  const title = titleInput ? titleInput.value.trim() : "";
  try {
    const response = await fetch("/calc/api/shortlink/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCSRFToken()
      },
      body: JSON.stringify({
        data,
        title,
        link_type: "ohpg",
        permanent
      })
    });
    const result = await response.json();
    if (result.success) {
      const fullUrl = window.location.origin + "/s/" + result.code;
      showShareResult(fullUrl);
      _showToast?.(t("share_created"), "success");
    } else {
      _showToast?.(result.error || t("share_error_create"), "error");
    }
  } catch (err) {
    console.error("[Share] Error:", err);
    _showToast?.(t("error") + ": " + err.message, "error");
  }
}
async function copyExchangeString() {
  const controller = _getController9 ? _getController9() : null;
  if (!controller || !controller.model) {
    _showToast?.(t("calculator_not_loaded"), "error");
    return;
  }
  const m = controller.model;
  const parts = [
    `EC=${(m.ec || 0).toFixed(2)}`,
    `N=${Math.round(m.n || 0)}`,
    `NH4=${Math.round(m.nh4 || 0)}`,
    `P=${Math.round(m.p || 0)}`,
    `K=${Math.round(m.k || 0)}`,
    `Ca=${Math.round(m.ca || 0)}`,
    `Mg=${Math.round(m.mg || 0)}`,
    `S=${Math.round(m.s || 0)}`,
    `Cl=${Math.round(m.cl || 0)}`,
    `Fe=${(m.fe || 0).toFixed(2)}`,
    `Mn=${(m.mn || 0).toFixed(2)}`,
    `B=${(m.b || 0).toFixed(2)}`,
    `Zn=${(m.zn || 0).toFixed(3)}`,
    `Cu=${(m.cu || 0).toFixed(3)}`,
    `Mo=${(m.mo || 0).toFixed(3)}`,
    `Co=${(m.co || 0).toFixed(2)}`,
    `Si=${Math.round(m.si || 0)}`
  ];
  const exchangeStr = parts.join(" ");
  showShareResult(exchangeStr);
  await copyToClipboard(exchangeStr);
  _showToast?.(t("share_exchange_copied"), "success");
}
async function copyFullUrl() {
  const data = getProfileData();
  if (!data) return;
  if (!window.LZString) {
    _showToast?.(t("share_lzstring_missing"), "error");
    return;
  }
  const json = JSON.stringify(data);
  const compressed = window.LZString.compressToEncodedURIComponent(json);
  const fullUrl = window.location.origin + "/calc/ohpg/demo/#l" + compressed;
  showShareResult(fullUrl);
  await copyToClipboard(fullUrl);
  _showToast?.(t("share_link_copied"), "success");
}
function showShareResult(url) {
  const resultDiv = document.getElementById("share-result");
  const urlInput = document.getElementById("share-result-url");
  if (resultDiv && urlInput) {
    urlInput.value = url;
    resultDiv.classList.remove("d-none");
  }
}
async function copyShareResult() {
  const urlInput = document.getElementById("share-result-url");
  if (urlInput && urlInput.value) {
    await copyToClipboard(urlInput.value);
    _showToast?.(t("copied"), "success");
  }
}
async function copyToClipboard(text) {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
  } catch (err) {
    console.error("[Share] Copy error:", err);
  }
}
function getCSRFToken() {
  const cookie = document.cookie.split(";").find((c) => c.trim().startsWith("csrftoken="));
  return cookie ? cookie.split("=")[1] : "";
}
async function loadMyLinks() {
  const listEl = document.getElementById("my-links-list");
  if (!listEl) return;
  listEl.innerHTML = `<div class="my-links-loading">${t("loading")}</div>`;
  try {
    const response = await fetch("/calc/api/shortlink/my/?type=ohpg", {
      headers: { "X-CSRFToken": getCSRFToken() }
    });
    const result = await response.json();
    if (!result.success || !result.links || result.links.length === 0) {
      listEl.innerHTML = `<div class="my-links-empty">${t("share_no_links")}</div>`;
      return;
    }
    listEl.innerHTML = result.links.map((link) => `
            <div class="my-link-item" data-code="${link.code}">
                <div class="my-link-info">
                    <div class="my-link-title">${link.title || t("share_link_prefix") + link.code}</div>
                    <div class="my-link-meta">
                        <i class="bi bi-eye"></i> ${link.views_count || 0} \u2022
                        ${new Date(link.created_at).toLocaleDateString("ru")}
                    </div>
                </div>
                <div class="my-link-actions">
                    <button class="my-link-btn my-link-btn-copy" onclick="window.copyMyLink?.('${link.code}')" title="${t("copied")}">
                        <i class="bi bi-clipboard"></i>
                    </button>
                    <button class="my-link-btn my-link-btn-delete" onclick="window.deleteMyLink?.('${link.code}')" title="${t("delete")}">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        `).join("");
  } catch (err) {
    console.error("[Share] Load links error:", err);
    listEl.innerHTML = `<div class="my-links-empty">${t("error_loading")}</div>`;
  }
}
async function copyMyLink(code) {
  const url = window.location.origin + "/s/" + code;
  await copyToClipboard(url);
  _showToast?.(t("share_link_copied"), "success");
}
async function deleteMyLink(code) {
  if (!confirm(t("share_confirm_delete"))) return;
  try {
    const response = await fetch(`/calc/api/shortlink/${code}/delete/`, {
      method: "POST",
      headers: { "X-CSRFToken": getCSRFToken() }
    });
    const result = await response.json();
    if (result.success) {
      const item = document.querySelector(`.my-link-item[data-code="${code}"]`);
      if (item) item.remove();
      _showToast?.(t("share_deleted"), "success");
      const listEl = document.getElementById("my-links-list");
      if (listEl && !listEl.querySelector(".my-link-item")) {
        listEl.innerHTML = `<div class="my-links-empty">${t("share_no_links")}</div>`;
      }
    } else {
      _showToast?.(result.error || t("error_deleting"), "error");
    }
  } catch (err) {
    console.error("[Share] Delete error:", err);
    _showToast?.(t("error") + ": " + err.message, "error");
  }
}
if (typeof window !== "undefined") {
  window.showShareModal = showShareModal;
  window.closeShareModal = closeShareModal;
  window.createShortLink = createShortLink;
  window.copyFullUrl = copyFullUrl;
  window.copyExchangeString = copyExchangeString;
  window.copyShareResult = copyShareResult;
  window.loadMyLinks = loadMyLinks;
  window.copyMyLink = copyMyLink;
  window.deleteMyLink = deleteMyLink;
}
function restoreFromHash(controller, hash) {
  console.log("[restoreFromHash] input hash:", hash, "location.hash:", window.location.hash);
  if (!hash || hash.length < 3) {
    hash = window.location.hash;
    console.log("[restoreFromHash] using fallback hash:", hash);
  }
  const debug = { started: true, hash };
  if (!hash || hash.length < 3) {
    debug.skipped = "hash too short or empty";
    return debug;
  }
  try {
    const marker = hash.charAt(1);
    const compressed = hash.substring(2);
    debug.marker = marker;
    debug.compressedLength = compressed.length;
    let json = null;
    if (marker === "l" && window.LZString) {
      json = window.LZString.decompressFromEncodedURIComponent(compressed);
      debug.decompressed = !!json;
    }
    if (!json) {
      debug.error = "decompression failed or unsupported format";
      return debug;
    }
    const data = JSON.parse(json);
    debug.data = data;
    debug.nBefore = controller.model.n;
    console.log("[restoreFromHash] DATA:", {
      cano3_ca: data.cano3_ca,
      cano3_no3: data.cano3_no3,
      cano3_nh4: data.cano3_nh4,
      nh4: data.nh4,
      keys: Object.keys(data).filter((k) => k.includes("cano3") || k.includes("nh4"))
    });
    if (!data.hasOwnProperty("nh4")) {
      data.nh4 = 0;
    }
    if (controller.model.importData) {
      controller.model.importData(data);
    } else {
      let appliedCount = 0;
      Object.keys(data).forEach((key) => {
        if (controller.model[key] !== void 0 && typeof data[key] !== "object") {
          controller.model[key] = data[key];
          appliedCount++;
        }
      });
      debug.appliedCount = appliedCount;
    }
    debug.nAfterAssign = controller.model.n;
    if (controller.model._tempInstance) {
      Object.keys(data).forEach((key) => {
        if (controller.model._tempInstance[key] !== void 0 && typeof data[key] !== "object") {
          controller.model._tempInstance[key] = data[key];
        }
      });
      debug.tempInstanceSynced = true;
    }
    if (controller.model.recalc) {
      controller.model.recalc("n", controller.model.n);
      debug.recalcCalled = true;
    }
    controller.binder.updateAll();
    debug.nAfter = controller.model.n;
    debug.success = true;
    console.log("[Share] \u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D");
    return debug;
  } catch (err) {
    debug.error = err.message;
    console.warn("[Share] \u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0438\u0437 hash:", err);
    return debug;
  }
}

// app/calc/static/calc/v2/js/ohpg-extras.js
init_constants();
var profileId = null;
var MIXER_STORAGE_KEY = "hpg_selected_mixer";
function initMixer() {
  const mixerSelect = document.getElementById("mixer-select");
  const btnMake = document.getElementById("mixer-btn-make");
  const btnTest = document.getElementById("mixer-btn-test");
  const btnPumps = document.getElementById("mixer-btn-pumps");
  const pumpsModal = document.getElementById("mixer-pumps-modal");
  const pumpsClose = document.getElementById("mixer-pumps-close");
  const pumpsSave = document.getElementById("mixer-pumps-save");
  const pumpSelects = document.querySelectorAll(".pump-select");
  if (!mixerSelect) return;
  let mixerIp = null;
  let currentMixerPumps = [];
  function getSavedMixerId() {
    return localStorage.getItem(MIXER_STORAGE_KEY);
  }
  function saveMixerId(mixerId) {
    if (mixerId) {
      localStorage.setItem(MIXER_STORAGE_KEY, mixerId);
    } else {
      localStorage.removeItem(MIXER_STORAGE_KEY);
    }
  }
  function getModel() {
    return window.hpgController?.model || {};
  }
  function loadMixerFromStorage() {
    const controller = window.hpgController;
    const model = controller?.model;
    let mixerId = model?.mixer_id || getSavedMixerId();
    if (mixerId && mixerSelect.querySelector(`option[value="${mixerId}"]`)) {
      mixerSelect.value = mixerId;
      const hasProfileMapping = model?.m_cano3 || model?.m_kno3 || model?.m_mgso4;
      loadMixerInfo(mixerId, !hasProfileMapping);
    }
  }
  async function loadMixerInfo(mixerId, applyMapping = true) {
    if (!mixerId) {
      mixerIp = null;
      currentMixerPumps = [];
      updateButtons();
      return;
    }
    try {
      const response = await fetch(`/calc/api/mixer/${mixerId}/`);
      const result = await response.json();
      if (result.success) {
        mixerIp = result.mixer.mixer_ip;
        currentMixerPumps = result.mixer.pumps || [];
        updateButtons();
        if (applyMapping && currentMixerPumps.length > 0) {
          applyPumpMapping(currentMixerPumps);
        } else {
          updatePumpSelectsFromModel();
        }
        updatePumpsButtonState();
      }
    } catch (e) {
      console.error("Error loading mixer:", e);
    }
  }
  function updatePumpSelectsFromModel() {
    const controller = window.hpgController;
    const model = controller?.model;
    if (!model) return;
    pumpSelects.forEach((sel) => {
      const salt = sel.dataset.pump;
      const pump = model[`m_${salt}`];
      sel.value = pump || "";
    });
  }
  function arePumpsConfigured() {
    if (currentMixerPumps.length === 0) return false;
    const requiredSalts = ["CaNO3", "KNO3", "MgSO4", "KH2PO4"];
    const configuredNames = currentMixerPumps.map((p) => p.name?.toUpperCase() || "");
    const found = requiredSalts.filter(
      (salt) => configuredNames.some((n) => n.includes(salt.toUpperCase()))
    );
    return found.length >= 4;
  }
  function updatePumpsButtonState() {
    if (!btnPumps) return;
    if (!arePumpsConfigured()) {
      btnPumps.classList.add("btn-warning");
      btnPumps.classList.remove("btn-outline-secondary");
      btnPumps.title = t("mixer_pumps_not_configured") || "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043F\u043E\u043C\u043F\u044B!";
    } else {
      btnPumps.classList.remove("btn-warning");
      btnPumps.classList.add("btn-outline-secondary");
      btnPumps.title = t("mixer_pumps") || "\u041D\u0430\u0441\u043E\u0441\u044B";
    }
  }
  const saltNameMap = {
    "cano3": "cano3",
    "kno3": "kno3",
    "nh4no3": "nh4no3",
    "mgno3": "mgno3",
    "mgso4": "mgso4",
    "kh2po4": "kh2po4",
    "k2so4": "k2so4",
    "cacl2": "cacl2",
    "micro": "cmplx",
    "cmplx": "cmplx",
    "b": "b",
    "fe": "fe",
    "mn": "mn",
    "zn": "zn",
    "cu": "cu",
    "mo": "mo"
  };
  const saltDisplayNames = {
    "cano3": "CaNO3",
    "kno3": "KNO3",
    "nh4no3": "NH4NO3",
    "mgno3": "MgNO3",
    "mgso4": "MgSO4",
    "kh2po4": "KH2PO4",
    "k2so4": "K2SO4",
    "cacl2": "CaCl2",
    "cmplx": "Micro",
    "b": "B",
    "fe": "Fe",
    "mn": "Mn",
    "zn": "Zn",
    "cu": "Cu",
    "mo": "Mo"
  };
  function applyPumpMapping(pumps) {
    const model = getModel();
    if (!model) return;
    const allSalts = ["cano3", "kno3", "nh4no3", "mgno3", "mgso4", "kh2po4", "k2so4", "cacl2", "cmplx", "fe", "mn", "b", "zn", "cu", "mo"];
    allSalts.forEach((salt) => {
      model[`m_${salt}`] = null;
    });
    pumps.forEach((pump, index) => {
      if (!pump.name) return;
      const normalizedName = pump.name.toLowerCase().replace(/[^a-z0-9]/g, "");
      const saltKey = saltNameMap[normalizedName];
      if (saltKey) {
        model[`m_${saltKey}`] = `p${index + 1}`;
      }
    });
    pumpSelects.forEach((sel) => {
      const salt = sel.dataset.pump;
      const pump = model[`m_${salt}`];
      sel.value = pump || "";
    });
    console.log("[Mixer] Pump mapping applied from mixer");
  }
  function buildPumpsFromModel() {
    const model = getModel();
    const pumps = [];
    for (let i = 0; i < 8; i++) {
      pumps.push({ name: "", bottle_capacity: 1e3, total_dispensed: 0, refill_date: null });
    }
    const allSalts = ["cano3", "kno3", "nh4no3", "mgno3", "mgso4", "kh2po4", "k2so4", "cacl2", "cmplx"];
    allSalts.forEach((salt) => {
      const pumpKey = model[`m_${salt}`];
      if (pumpKey) {
        const pumpIndex = parseInt(pumpKey.replace("p", "")) - 1;
        if (pumpIndex >= 0 && pumpIndex < 8) {
          pumps[pumpIndex].name = saltDisplayNames[salt] || salt.toUpperCase();
        }
      }
    });
    return pumps;
  }
  async function savePumpsToMixer() {
    const mixerId = mixerSelect.value;
    if (!mixerId) return false;
    const pumps = buildPumpsFromModel();
    try {
      const response = await fetch(`/calc/api/mixer/${mixerId}/pumps/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": document.querySelector("[name=csrfmiddlewaretoken]")?.value || ""
        },
        body: JSON.stringify({ pumps })
      });
      const result = await response.json();
      if (result.success) {
        currentMixerPumps = result.pumps;
        updatePumpsButtonState();
        console.log("[Mixer] Pumps saved to server");
        return true;
      } else {
        console.error("[Mixer] Error saving pumps:", result.error);
        return false;
      }
    } catch (e) {
      console.error("[Mixer] Error saving pumps:", e);
      return false;
    }
  }
  function updateButtons() {
    const mixerId = mixerSelect.value;
    if (mixerId && mixerIp) {
      if (btnMake) btnMake.style.display = "inline-block";
      if (btnTest) btnTest.style.display = "inline-block";
      if (btnPumps) btnPumps.style.display = "inline-block";
    } else {
      if (btnMake) btnMake.style.display = "none";
      if (btnTest) btnTest.style.display = "none";
      if (btnPumps) btnPumps.style.display = "none";
    }
  }
  btnPumps.addEventListener("click", () => {
    const data = getModel();
    pumpSelects.forEach((sel) => {
      const salt = sel.dataset.pump;
      const pump = data[`m_${salt}`];
      sel.value = pump || "";
    });
    pumpsModal.style.display = "flex";
  });
  pumpsClose.addEventListener("click", () => {
    pumpsModal.style.display = "none";
  });
  pumpsModal.addEventListener("click", (e) => {
    if (e.target === pumpsModal) {
      pumpsModal.style.display = "none";
    }
  });
  pumpsSave.addEventListener("click", async () => {
    const model = getModel();
    if (!model) return;
    pumpSelects.forEach((sel) => {
      const salt = sel.dataset.pump;
      const pump = sel.value;
      model[`m_${salt}`] = pump || null;
    });
    const saved = await savePumpsToMixer();
    if (saved) {
      pumpsModal.style.display = "none";
    } else {
      alert(t("mixer_pumps_save_error") || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u043C\u043F");
    }
  });
  function buildMixerUrl() {
    if (!mixerIp) return "#";
    const data = getModel();
    const mixerLitres = data.litres || 1;
    const params = new URLSearchParams();
    const pumpToIndex = {
      "p1": "p0",
      "p2": "p1",
      "p3": "p2",
      "p4": "p3",
      "p5": "p4",
      "p6": "p5",
      "p7": "p6",
      "p8": "p7"
    };
    const pumpGrams = {};
    const salts = ["cano3", "kno3", "nh4no3", "mgno3", "cacl2", "mgso4", "kh2po4", "k2so4"];
    salts.forEach((salt) => {
      const pump = data[`m_${salt}`];
      const gg = data[`conc_gg_${salt}`];
      if (pump && gg > 0) {
        const apiPump = pumpToIndex[pump] || pump;
        pumpGrams[apiPump] = (pumpGrams[apiPump] || 0) + gg;
      }
    });
    if (data.m_cmplx && data.conc_gg_micro_complex > 0) {
      const pump = data.m_cmplx;
      const apiPump = pumpToIndex[pump] || pump;
      pumpGrams[apiPump] = (pumpGrams[apiPump] || 0) + data.conc_gg_micro_complex;
    }
    if (data.micro_calc_mode === "u") {
      const litres = data.litres || 1;
      const scaleMicro = (data.conc_micro_volume || 1e3) / litres;
      const micros = ["fe", "mn", "b", "zn", "cu", "mo"];
      micros.forEach((micro) => {
        const pump = data[`m_${micro}`];
        const gg = (data[`gg_${micro}`] || 0) * scaleMicro;
        if (pump && gg > 0) {
          const apiPump = pumpToIndex[pump] || pump;
          pumpGrams[apiPump] = (pumpGrams[apiPump] || 0) + gg;
        }
      });
    }
    Object.entries(pumpGrams).forEach(([pump, grams]) => {
      params.set(pump, grams.toFixed(2));
    });
    return `http://${mixerIp}/?${params.toString()}`;
  }
  btnMake.addEventListener("click", (e) => {
    e.preventDefault();
    const url = buildMixerUrl();
    console.log("[Mixer] URL:", url);
    if (url !== "#") {
      window.open(url, "_blank");
    } else {
      alert(t("mixer_select_mixer") || "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0438\u043A\u0441\u0435\u0440");
    }
  });
  if (btnTest) {
    btnTest.addEventListener("click", (e) => {
      e.preventDefault();
      const url = buildMixerUrl();
      console.log("[Mixer] Test URL:", url);
      if (url !== "#") {
        window.open(url, "_blank");
      } else {
        alert(t("mixer_select_mixer") || "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0438\u043A\u0441\u0435\u0440");
      }
    });
  }
  mixerSelect.addEventListener("change", () => {
    const mixerId = mixerSelect.value;
    saveMixerId(mixerId);
    const model = window.hpgController?.model;
    if (model) {
      model.mixer_id = mixerId || null;
    }
    loadMixerInfo(mixerId, true);
  });
  document.addEventListener("profile-loaded", loadMixerFromStorage);
  if (window.hpgController) loadMixerFromStorage();
}
var _openPublishModal = null;
var _closePublishModal = null;
var _deletePublication = null;
function initPublications() {
  const publishModal = document.getElementById("publish-modal");
  const _publishBtn = document.getElementById("publish-btn");
  const publishForm = document.getElementById("publish-form");
  const photoInput = document.getElementById("pub-photos");
  const photoPreview = document.getElementById("photo-preview");
  const publicationsList = document.getElementById("publications-list");
  if (!publishModal) return;
  async function loadPublications() {
    if (!publicationsList || !profileId) return;
    publicationsList.innerHTML = `<div style="color: #9ca3af; text-align: center; padding: 20px;">${t("loading")}</div>`;
    try {
      const response = await fetch(`/calc/api/publications/${profileId}/`);
      const result = await response.json();
      if (result.success && result.publications.length > 0) {
        publicationsList.innerHTML = result.publications.map((pub) => `
                    <div style="padding: 10px; border: 1px solid #e5e7eb; border-radius: 6px; margin-bottom: 8px;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                            <div>
                                <strong>${pub.title}</strong>
                                <span style="font-size: 11px; padding: 2px 6px; border-radius: 3px; margin-left: 8px; ${pub.moderation_status === "approved" ? "background: #dcfce7; color: #166534;" : pub.moderation_status === "rejected" ? "background: #fee2e2; color: #991b1b;" : "background: #fef3c7; color: #92400e;"}">${pub.moderation_status === "approved" ? t("publications_status_approved") : pub.moderation_status === "rejected" ? t("publications_status_rejected") : pub.is_public ? t("publications_status_pending") : t("publications_status_draft")}</span>
                            </div>
                            <button onclick="deletePublication(${pub.id})" style="background: none; border: none; color: #ef4444; cursor: pointer; font-size: 16px;" title="${t("delete")}">&times;</button>
                        </div>
                        ${pub.comment ? `<p style="font-size: 12px; color: #6b7280; margin: 4px 0 0;">${pub.comment.substring(0, 100)}${pub.comment.length > 100 ? "..." : ""}</p>` : ""}
                        ${pub.photos.length > 0 ? `<div style="display: flex; gap: 4px; margin-top: 8px;">${pub.photos.map((p) => `<img src="${p.url}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 3px;">`).join("")}</div>` : ""}
                        <div style="font-size: 10px; color: #9ca3af; margin-top: 4px;">
                            ${new Date(pub.created_at).toLocaleDateString("ru")} |
                            ${pub.views_count} views | ${pub.likes_count} likes
                        </div>
                    </div>
                `).join("");
      } else {
        publicationsList.innerHTML = `<div style="color: #9ca3af; text-align: center; padding: 20px;">${t("publications_none")}</div>`;
      }
    } catch (e) {
      console.error("Error loading publications:", e);
      publicationsList.innerHTML = `<div style="color: #ef4444; text-align: center; padding: 20px;">${t("error_loading")}</div>`;
    }
  }
  _openPublishModal = function() {
    publishModal.classList.add("show");
    loadPublications();
  };
  _closePublishModal = function() {
    publishModal.classList.remove("show");
    publishForm?.reset();
    if (photoPreview) photoPreview.innerHTML = "";
  };
  _deletePublication = async function(id) {
    if (!confirm(t("publications_confirm_delete"))) return;
    try {
      const response = await fetch(`/calc/api/publications/delete/${id}/`, {
        method: "POST",
        headers: {
          "X-CSRFToken": document.querySelector("[name=csrfmiddlewaretoken]")?.value || ""
        }
      });
      const result = await response.json();
      if (result.success) {
        loadPublications();
      } else {
        alert(t("error") + ": " + result.error);
      }
    } catch (e) {
      console.error("Error deleting publication:", e);
    }
  };
  window.openPublishModal = _openPublishModal;
  window.closePublishModal = _closePublishModal;
  window.deletePublication = _deletePublication;
  publishModal.querySelector(".modal-close")?.addEventListener("click", _closePublishModal);
  publishModal.addEventListener("click", (e) => {
    if (e.target === publishModal) _closePublishModal();
  });
  photoInput?.addEventListener("change", (e) => {
    photoPreview.innerHTML = "";
    const files = Array.from(e.target.files).slice(0, 4);
    files.forEach((file, _i) => {
      const reader = new FileReader();
      reader.onload = (e2) => {
        const img = document.createElement("img");
        img.src = e2.target.result;
        img.style.cssText = "width: 60px; height: 60px; object-fit: cover; border-radius: 4px; border: 1px solid #d1d5db;";
        photoPreview.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
    if (files.length < e.target.files.length) {
      alert(t("photos_max"));
    }
  });
  publishForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("pub-submit-btn");
    submitBtn.disabled = true;
    submitBtn.textContent = t("saving");
    try {
      const formData = new FormData();
      formData.append("title", document.getElementById("pub-title").value);
      formData.append("comment", document.getElementById("pub-comment").value);
      formData.append("is_public", document.getElementById("pub-is-public").checked ? "true" : "false");
      const files = photoInput.files;
      for (let i = 0; i < Math.min(files.length, 4); i++) {
        formData.append("photos", files[i]);
      }
      const response = await fetch(`/calc/api/publications/${profileId}/create/`, {
        method: "POST",
        body: formData,
        headers: {
          "X-CSRFToken": document.querySelector("[name=csrfmiddlewaretoken]")?.value || ""
        }
      });
      const result = await response.json();
      if (result.success) {
        alert(result.message || t("publications_created"));
        publishForm.reset();
        photoPreview.innerHTML = "";
        loadPublications();
      } else {
        alert(t("error") + ": " + result.error);
      }
    } catch (e2) {
      console.error("Error creating publication:", e2);
      alert(t("publications_error_create"));
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t("save");
    }
  });
}
function openConcentratesTab() {
  window.openProfileSettings?.();
  setTimeout(() => window.switchProfileTab?.("concentrates"), 50);
}
window.openConcentratesTab = openConcentratesTab;
function initConcentrates() {
  if (!document.getElementById("conc-list-container")) return;
  const listContainer = document.getElementById("conc-list-container");
  const listTab = document.getElementById("conc-list-tab");
  const editTab = document.getElementById("conc-edit-tab");
  const newBtn = document.getElementById("conc-new-btn");
  const saveBtn = document.getElementById("conc-save-btn");
  const cancelBtn = document.getElementById("conc-cancel-btn");
  const deleteBtn = document.getElementById("conc-delete-btn");
  const editIdInput = document.getElementById("conc-edit-id");
  const nameInput = document.getElementById("conc-edit-name");
  const CONC_FIELDS = [
    "gl_cano3",
    "gl_kno3",
    "gl_nh4no3",
    "gl_mgno3",
    "gl_mgso4",
    "gl_k2so4",
    "gl_kh2po4",
    "gl_cacl2",
    "gl_cmplx",
    "gl_fe",
    "gl_fe_2",
    "gl_fe_3",
    "gl_mn",
    "gl_b",
    "gl_zn",
    "gl_cu",
    "gl_mo",
    "gl_co",
    "gl_si"
  ];
  const _SALTS_WITH_TYPE = Object.keys(MACRO_SALT_TYPES).filter((s) => MACRO_SALT_TYPES[s].length > 1);
  let concentrates = [];
  function getCsrf2() {
    return document.querySelector("[name=csrfmiddlewaretoken]")?.value || document.cookie.split("; ").find((r) => r.startsWith("csrftoken="))?.split("=")[1];
  }
  function showToast2(message, type = "info") {
    const container = document.querySelector(".toast-container") || document.body;
    const toast = document.createElement("div");
    const bgClass = type === "success" ? "bg-success" : type === "danger" ? "bg-danger" : "bg-info";
    toast.className = `toast align-items-center text-white ${bgClass} border-0 show`;
    toast.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" onclick="this.closest('.toast').remove()"></button></div>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3e3);
  }
  async function loadConcentrates() {
    listContainer.innerHTML = `<div class="text-center text-muted py-3">${t("loading")}</div>`;
    try {
      const resp = await fetch("/calc/api/concentrates/");
      const data = await resp.json();
      if (data.success) {
        concentrates = data.concentrates;
        renderList();
      } else {
        listContainer.innerHTML = `<div class="text-danger py-3">${t("error_loading")}</div>`;
      }
    } catch (e) {
      console.error("[Concentrates] Load error:", e);
      listContainer.innerHTML = `<div class="text-danger py-3">${t("error_network")}</div>`;
    }
  }
  function renderList() {
    if (concentrates.length === 0) {
      listContainer.innerHTML = `<div class="text-center text-muted py-4">${t("concentrates_none")}<br><small>${t("concentrates_none_hint")}</small></div>`;
      return;
    }
    listContainer.innerHTML = concentrates.map((c) => `
            <div class="list-group-item list-group-item-action d-flex justify-content-between align-items-center" data-id="${c.id}">
                <div class="conc-item-info" style="cursor: pointer; flex: 1;">
                    <strong>${c.name || t("concentrates_no_name")}</strong>
                    <small class="text-muted d-block">
                        Ca:${c.gl_cano3} K:${c.gl_kno3} Mg:${c.gl_mgso4} P:${c.gl_kh2po4}
                    </small>
                </div>
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary conc-apply-btn" title="${t("concentrates_apply")}">
                        <i class="bi bi-check2-circle"></i>
                    </button>
                    <button class="btn btn-outline-secondary conc-edit-btn" title="${t("edit")}">
                        <i class="bi bi-pencil"></i>
                    </button>
                </div>
            </div>
        `).join("");
    listContainer.querySelectorAll(".conc-apply-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = parseInt(btn.closest("[data-id]").dataset.id);
        applyConcentrate(id);
      });
    });
    listContainer.querySelectorAll(".conc-edit-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = parseInt(btn.closest("[data-id]").dataset.id);
        editConcentrate(id);
      });
    });
    listContainer.querySelectorAll(".conc-item-info").forEach((info) => {
      info.addEventListener("click", () => {
        const id = parseInt(info.closest("[data-id]").dataset.id);
        applyConcentrate(id);
      });
    });
  }
  function applyConcentrate(id, silent = false) {
    const c = concentrates.find((x) => x.id === id);
    if (!c) return;
    const controller = window.hpgController;
    const model = controller?.model;
    if (!model) {
      if (!silent) showToast2(t("calculator_not_loaded"), "danger");
      return;
    }
    CONC_FIELDS.forEach((field) => {
      if (c[field] !== void 0 && c[field] !== null) {
        model[field] = parseFloat(c[field]) || 0;
      }
    });
    const saltTypes = c.salt_types || {};
    Object.entries(saltTypes).forEach(([salt, typeData]) => {
      const typeId = typeof typeData === "string" ? typeData : typeData?.id;
      const variants = MACRO_SALT_TYPES[salt];
      if (!variants) return;
      const variant = variants.find((v) => v.id === typeId) || variants[0];
      if (!variant) return;
      Object.entries(variant.model_fields).forEach(([modelField, variantKey]) => {
        const storedVal = typeof typeData === "object" ? typeData[variantKey] : void 0;
        const val = storedVal !== void 0 ? storedVal : variant[variantKey];
        if (val !== void 0) model[modelField] = val;
      });
    });
    model.concentrate_id = id;
    model.concentrate_name = c.name || "";
    if (model.recalc) {
      model.recalc();
    }
    if (controller.updateDOM) {
      controller.updateDOM();
    }
    updateConcentrateIndicator(c.name);
    checkSaltTypeMismatch(c, model);
    if (controller.saveToLocalStorage) {
      controller.saveToLocalStorage();
    }
    if (!silent) {
      showToast2(t("concentrates_applied", { name: c.name || t("concentrates_no_name") }), "success");
      window.closeProfileSettings?.();
    }
  }
  function updateConcentrateIndicator(name) {
    const wrap = document.getElementById("conc-indicator-wrap");
    const indicator = document.getElementById("concentrate-indicator");
    if (!wrap || !indicator) return;
    if (name) {
      indicator.textContent = name;
      wrap.classList.remove("d-none");
    } else {
      indicator.textContent = "";
      wrap.classList.add("d-none");
      const warnBtn = document.getElementById("conc-indicator-warn");
      if (warnBtn) {
        warnBtn.classList.add("d-none");
        bootstrap.Popover.getInstance(warnBtn)?.dispose();
      }
    }
  }
  function checkSaltTypeMismatch(concentrate, model) {
    const badge = document.getElementById("conc-mismatch-badge");
    const warnBtn = document.getElementById("conc-indicator-warn");
    const saltTypes = concentrate?.salt_types || {};
    const EPS = 0.11;
    let hasMismatch = false;
    const mismatches = [];
    Object.entries(saltTypes).forEach(([salt, typeData]) => {
      const typeId = typeof typeData === "string" ? typeData : typeData?.id;
      const variants = MACRO_SALT_TYPES[salt];
      if (!variants) return;
      const variant = variants.find((v) => v.id === typeId) || variants[0];
      if (!variant) return;
      Object.entries(variant.model_fields).forEach(([modelField, variantKey]) => {
        const storedVal = typeof typeData === "object" ? typeData[variantKey] : void 0;
        const expected = storedVal !== void 0 ? storedVal : variant[variantKey];
        const actual = model[modelField];
        if (expected !== void 0 && actual !== void 0) {
          if (Math.abs(expected - actual) > EPS) {
            hasMismatch = true;
            const [saltPart, elem] = modelField.split("_").length >= 2 ? [modelField.replace(/_[^_]+$/, ""), modelField.split("_").pop()] : [modelField, ""];
            const saltLabel = MACRO_SALT_TYPES[saltPart]?.[0]?.formula || saltPart;
            mismatches.push({ salt: saltLabel, elem: elem.toUpperCase(), expected, actual });
          }
        }
      });
    });
    if (badge) {
      if (hasMismatch) {
        badge.classList.remove("d-none");
        badge.title = mismatches.map((m) => `${m.salt} ${m.elem}: \u043A\u043E\u043D\u0446=${m.expected.toFixed(2)}% / \u043F\u0440\u043E\u0444\u0438\u043B\u044C=${m.actual.toFixed(2)}%`).join("\n");
        badge.onclick = () => openConcentratesTab();
      } else {
        badge.classList.add("d-none");
      }
    }
    if (warnBtn) {
      bootstrap.Popover.getInstance(warnBtn)?.dispose();
      if (hasMismatch) {
        const rows = mismatches.map(
          (m) => `<tr><td class="pe-2 text-nowrap">${m.salt}</td><td class="pe-2">${m.elem}</td><td class="text-warning-emphasis pe-2">${m.expected.toFixed(2)}%</td><td class="text-muted">\u2192 ${m.actual.toFixed(2)}%</td></tr>`
        ).join("");
        const content = `<div style="font-size:12px"><strong>\u0422\u0438\u043F \u0441\u043E\u043B\u0438 \u0432 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u0435 \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F:</strong><br><table class="mt-1"><thead><tr><th class="pe-2">\u0421\u043E\u043B\u044C</th><th class="pe-2">\u042D\u043B.</th><th class="pe-2 text-nowrap">\u041A\u043E\u043D\u0446.</th><th>\u041F\u0440\u043E\u0444\u0438\u043B\u044C</th></tr></thead><tbody>${rows}</tbody></table><div class="mt-2 text-muted" style="font-size:11px">\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442\u044B \u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E</div></div>`;
        new bootstrap.Popover(warnBtn, {
          content,
          html: true,
          trigger: "click",
          placement: "bottom",
          container: "body"
        });
        warnBtn.classList.remove("d-none");
      } else {
        warnBtn.classList.add("d-none");
      }
    }
  }
  window.autoApplyConcentrate = async function(concentrateId, _controller) {
    if (!concentrateId) return;
    if (concentrates.length === 0) {
      await loadConcentrates();
    }
    const c = concentrates.find((x) => x.id === parseInt(concentrateId) || x.id === concentrateId);
    if (!c) return;
    const controller = _controller || window.hpgController;
    const model = controller?.model;
    if (!model) return;
    CONC_FIELDS.forEach((field) => {
      if (c[field] !== void 0 && c[field] !== null) {
        model[field] = parseFloat(c[field]) || 0;
      }
    });
    model.concentrate_id = c.id;
    model.concentrate_name = c.name || "";
    if (model.recalc) model.recalc();
    if (controller.updateDOM) controller.updateDOM();
    updateConcentrateIndicator(c.name);
    checkSaltTypeMismatch(c, model);
  };
  const SALT_PCT_KEYS = {
    cano3: [["ca", "Ca"], ["no3", "NO\u2083"]],
    kno3: [["k", "K"], ["no3", "NO\u2083"]],
    nh4no3: [["nh4", "NH\u2084"], ["no3", "NO\u2083"]],
    mgno3: [["mg", "Mg"], ["no3", "NO\u2083"]],
    mgso4: [["mg", "Mg"], ["s", "S"]],
    k2so4: [["k", "K"], ["s", "S"]],
    kh2po4: [["k", "K"], ["p", "P"]],
    cacl2: [["ca", "Ca"], ["cl", "Cl"]]
  };
  function getEditorSaltTypes() {
    const types = {};
    Object.keys(SALT_PCT_KEYS).forEach((salt) => {
      const sel = document.getElementById(`conc-st_${salt}`);
      if (!sel) return;
      types[salt] = { id: sel.value, ...getPctInputValues(salt) };
    });
    return types;
  }
  function initPctInputs() {
    Object.entries(SALT_PCT_KEYS).forEach(([salt, fields]) => {
      const container = document.getElementById(`conc-pct_${salt}`);
      if (!container) return;
      container.innerHTML = fields.map(
        ([key, label]) => `<span class="conc-pct-item">
                    <span class="conc-pct-lbl">${label}</span>
                    <input class="conc-pct-inp" id="conc-pct-inp_${salt}_${key}"
                           type="number" step="0.01" min="0" max="100" value="">%
                </span>`
      ).join("");
    });
  }
  function fillPctFromDropdown(salt) {
    const sel = document.getElementById(`conc-st_${salt}`);
    if (!sel) return;
    const opt = sel.options[sel.selectedIndex];
    sel.title = opt?.textContent || "";
    SALT_PCT_KEYS[salt]?.forEach(([key]) => {
      const inp = document.getElementById(`conc-pct-inp_${salt}_${key}`);
      if (!inp) return;
      const val = opt?.dataset[key];
      inp.value = val !== void 0 ? parseFloat(val).toFixed(2) : "";
    });
  }
  function getPctInputValues(salt) {
    const pct = {};
    SALT_PCT_KEYS[salt]?.forEach(([key]) => {
      const inp = document.getElementById(`conc-pct-inp_${salt}_${key}`);
      if (inp && inp.value !== "") pct[key] = parseFloat(inp.value);
    });
    return pct;
  }
  function setEditorSaltTypes(saltTypes = {}) {
    Object.keys(SALT_PCT_KEYS).forEach((salt) => {
      const sel = document.getElementById(`conc-st_${salt}`);
      const data = saltTypes[salt];
      const typeId = typeof data === "string" ? data : data?.id;
      if (sel && typeId) sel.value = typeId;
      sel && (sel.title = sel.options[sel.selectedIndex]?.textContent || "");
      const pctFields = SALT_PCT_KEYS[salt] || [];
      pctFields.forEach(([key]) => {
        const inp = document.getElementById(`conc-pct-inp_${salt}_${key}`);
        if (!inp) return;
        const storedVal = typeof data === "object" ? data[key] : void 0;
        if (storedVal !== void 0) {
          inp.value = parseFloat(storedVal).toFixed(2);
        } else {
          fillPctFromDropdown(salt);
        }
      });
    });
  }
  function editConcentrate(id) {
    const c = concentrates.find((x) => x.id === id);
    if (!c) return;
    editIdInput.value = c.id;
    nameInput.value = c.name || "";
    CONC_FIELDS.forEach((f) => {
      const input = document.getElementById(`conc-${f}`);
      if (input) input.value = c[f] || 0;
    });
    setEditorSaltTypes(c.salt_types || {});
    deleteBtn.style.display = "inline-block";
    new bootstrap.Tab(editTab).show();
  }
  function newConcentrate() {
    editIdInput.value = "";
    nameInput.value = "";
    document.getElementById("conc-gl_cano3").value = 600;
    document.getElementById("conc-gl_kno3").value = 250;
    document.getElementById("conc-gl_nh4no3").value = 100;
    document.getElementById("conc-gl_mgno3").value = 500;
    document.getElementById("conc-gl_mgso4").value = 200;
    document.getElementById("conc-gl_k2so4").value = 100;
    document.getElementById("conc-gl_kh2po4").value = 150;
    document.getElementById("conc-gl_cacl2").value = 100;
    document.getElementById("conc-gl_cmplx").value = 10;
    ["gl_fe", "gl_fe_2", "gl_fe_3", "gl_mn", "gl_b", "gl_zn", "gl_cu", "gl_mo", "gl_co", "gl_si"].forEach((f) => {
      const input = document.getElementById(`conc-${f}`);
      if (input) input.value = 10;
    });
    setEditorSaltTypes({});
    deleteBtn.style.display = "none";
    new bootstrap.Tab(editTab).show();
  }
  async function saveConcentrate() {
    const id = editIdInput.value;
    const name = nameInput.value.trim();
    const data = { name, salt_types: getEditorSaltTypes() };
    CONC_FIELDS.forEach((f) => {
      const input = document.getElementById(`conc-${f}`);
      data[f] = parseFloat(input?.value) || 0;
    });
    const url = id ? `/calc/api/concentrates/${id}/update/` : "/calc/api/concentrates/create/";
    try {
      saveBtn.disabled = true;
      const resp = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCsrf2()
        },
        body: JSON.stringify(data)
      });
      const result = await resp.json();
      if (result.success) {
        showToast2(id ? t("concentrates_updated") : t("concentrates_created"), "success");
        await loadConcentrates();
        new bootstrap.Tab(listTab).show();
      } else {
        showToast2(result.error || t("error_saving"), "danger");
      }
    } catch (e) {
      console.error("[Concentrates] Save error:", e);
      showToast2(t("error_network"), "danger");
    } finally {
      saveBtn.disabled = false;
    }
  }
  async function deleteConcentrate() {
    const id = editIdInput.value;
    if (!id) return;
    if (!confirm(t("concentrates_confirm_delete"))) return;
    try {
      deleteBtn.disabled = true;
      const resp = await fetch(`/calc/api/concentrates/${id}/delete/`, {
        method: "DELETE",
        headers: { "X-CSRFToken": getCsrf2() }
      });
      const result = await resp.json();
      if (result.success) {
        showToast2(t("concentrates_deleted"), "success");
        await loadConcentrates();
        new bootstrap.Tab(listTab).show();
      } else {
        showToast2(result.error || t("error_deleting"), "danger");
      }
    } catch (e) {
      console.error("[Concentrates] Delete error:", e);
      showToast2(t("error_network"), "danger");
    } finally {
      deleteBtn.disabled = false;
    }
  }
  initPctInputs();
  setTimeout(() => Object.keys(SALT_PCT_KEYS).forEach(fillPctFromDropdown), 100);
  document.querySelectorAll(".conc-salt-type").forEach((sel) => {
    sel.addEventListener("change", () => fillPctFromDropdown(sel.dataset.salt));
  });
  newBtn.addEventListener("click", newConcentrate);
  saveBtn.addEventListener("click", saveConcentrate);
  cancelBtn.addEventListener("click", () => {
    new bootstrap.Tab(listTab).show();
  });
  deleteBtn.addEventListener("click", deleteConcentrate);
  document.addEventListener("profileTabShown", (e) => {
    if (e.detail?.tab === "concentrates") loadConcentrates();
  });
}
function initExtras() {
  const app = document.getElementById("calculator-app");
  profileId = app?.dataset.profileId ? parseInt(app.dataset.profileId) : null;
  initMixer();
  initPublications();
  initConcentrates();
  console.log("[OHPG Extras] Initialized");
}

// app/calc/static/calc/v2/js/ui/WheelPicker.js
var WheelPicker = class {
  constructor(options = {}) {
    this.onSelect = options.onSelect || (() => {
    });
    this.onCancel = options.onCancel || (() => {
    });
    this.onChange = options.onChange || (() => {
    });
    this.overlay = null;
    this.picker = null;
    this.wheel = null;
    this.currentValue = 0;
    this.initialValue = 0;
    this.step = 1;
    this.min = 0;
    this.max = 100;
    this.precision = 0;
    this.itemHeight = 36;
    this.visibleItems = 5;
    this.containerHeight = 180;
    this.centerOffset = (180 - 36) / 2;
    this.isDragging = false;
    this.startY = 0;
    this.startOffset = 0;
    this.currentOffset = 0;
    this.velocity = 0;
    this.lastY = 0;
    this.lastTime = 0;
    this.animationId = null;
    this.poolSize = 15;
    this.poolElements = [];
    this.lastCenterIndex = -1;
    this._onChangeDebounceTimer = null;
    this._onChangeDebounceDelay = 150;
    this._boundHandlers = {};
  }
  /**
   * Открыть picker
   * @param {Object} config - {value, step, min, max, precision, label}
   */
  open(config) {
    this.currentValue = config.value ?? 0;
    this.initialValue = this.currentValue;
    this.step = config.step ?? 1;
    this.min = config.min ?? 0;
    this.max = config.max ?? 100;
    this.precision = config.precision ?? 0;
    this.label = config.label || "";
    this._createDOM();
    this._bindEvents();
    this._scrollToValue(this.currentValue, false);
    requestAnimationFrame(() => {
      this.overlay.classList.add("visible");
    });
  }
  /**
   * Закрыть picker
   */
  close() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this._onChangeDebounceTimer) {
      clearTimeout(this._onChangeDebounceTimer);
      this._onChangeDebounceTimer = null;
    }
    this.overlay?.classList.remove("visible");
    setTimeout(() => {
      this._unbindEvents();
      this.overlay?.remove();
      this.overlay = null;
      this.picker = null;
      this.wheel = null;
    }, 300);
  }
  _createDOM() {
    this.overlay = document.createElement("div");
    this.overlay.className = "wheel-picker-overlay";
    const theme = document.documentElement.getAttribute("data-bs-theme");
    if (theme) {
      this.overlay.setAttribute("data-bs-theme", theme);
    }
    this.picker = document.createElement("div");
    this.picker.className = "wheel-picker";
    const header = document.createElement("div");
    header.className = "wheel-picker-header";
    header.innerHTML = `
            <button type="button" class="wheel-picker-btn cancel">${this._t("\u041E\u0442\u043C\u0435\u043D\u0430")}</button>
            <span class="wheel-picker-title">${this.label}</span>
            <button type="button" class="wheel-picker-btn done">${this._t("\u0413\u043E\u0442\u043E\u0432\u043E")}</button>
        `;
    const wheelContainer = document.createElement("div");
    wheelContainer.className = "wheel-picker-wheel-container";
    const highlight = document.createElement("div");
    highlight.className = "wheel-picker-highlight";
    this.wheel = document.createElement("div");
    this.wheel.className = "wheel-picker-wheel";
    this._generateItems();
    wheelContainer.appendChild(highlight);
    wheelContainer.appendChild(this.wheel);
    this.picker.appendChild(header);
    this.picker.appendChild(wheelContainer);
    this.overlay.appendChild(this.picker);
    document.body.appendChild(this.overlay);
  }
  _generateItems() {
    this.wheel.innerHTML = "";
    this.poolElements = [];
    const values = [];
    for (let v = this.min; v <= this.max; v += this.step) {
      values.push(this._round(v));
    }
    this.values = values;
    const _halfPool = Math.floor(this.poolSize / 2);
    for (let i = 0; i < this.poolSize; i++) {
      const item = document.createElement("div");
      item.className = "wheel-picker-item";
      item.style.position = "absolute";
      item.style.width = "100%";
      item.style.height = `${this.itemHeight}px`;
      item.style.top = "0";
      item.style.left = "0";
      this.wheel.appendChild(item);
      this.poolElements.push(item);
    }
    this.wheel.style.height = `${this.values.length * this.itemHeight}px`;
    this.wheel.style.position = "relative";
    this.lastCenterIndex = -1;
  }
  _bindEvents() {
    const cancelBtn = this.picker.querySelector(".wheel-picker-btn.cancel");
    const doneBtn = this.picker.querySelector(".wheel-picker-btn.done");
    this._boundHandlers.cancel = () => {
      this.onCancel();
      this.close();
    };
    this._boundHandlers.done = () => {
      this.onSelect(this.currentValue);
      this.close();
    };
    cancelBtn.addEventListener("click", this._boundHandlers.cancel);
    doneBtn.addEventListener("click", this._boundHandlers.done);
    this._boundHandlers.overlayClick = (e) => {
      if (e.target === this.overlay) {
        this.onCancel();
        this.close();
      }
    };
    this.overlay.addEventListener("click", this._boundHandlers.overlayClick);
    this._boundHandlers.touchStart = this._onTouchStart.bind(this);
    this._boundHandlers.touchMove = this._onTouchMove.bind(this);
    this._boundHandlers.touchEnd = this._onTouchEnd.bind(this);
    this.wheel.addEventListener("touchstart", this._boundHandlers.touchStart, { passive: false });
    document.addEventListener("touchmove", this._boundHandlers.touchMove, { passive: false });
    document.addEventListener("touchend", this._boundHandlers.touchEnd);
    this._boundHandlers.mouseDown = this._onMouseDown.bind(this);
    this._boundHandlers.mouseMove = this._onMouseMove.bind(this);
    this._boundHandlers.mouseUp = this._onMouseUp.bind(this);
    this.wheel.addEventListener("mousedown", this._boundHandlers.mouseDown);
    document.addEventListener("mousemove", this._boundHandlers.mouseMove);
    document.addEventListener("mouseup", this._boundHandlers.mouseUp);
    this._boundHandlers.itemClick = (e) => {
      const item = e.target.closest(".wheel-picker-item:not(.padding)");
      if (item && !this.isDragging) {
        const value = parseFloat(item.dataset.value);
        this._scrollToValue(value, true);
      }
    };
    this.wheel.addEventListener("click", this._boundHandlers.itemClick);
  }
  _unbindEvents() {
    document.removeEventListener("touchmove", this._boundHandlers.touchMove);
    document.removeEventListener("touchend", this._boundHandlers.touchEnd);
    document.removeEventListener("mousemove", this._boundHandlers.mouseMove);
    document.removeEventListener("mouseup", this._boundHandlers.mouseUp);
  }
  _onTouchStart(e) {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    this.isDragging = true;
    this.startY = e.touches[0].clientY;
    this.startOffset = this.currentOffset;
    this.lastY = this.startY;
    this.lastTime = Date.now();
    this.velocity = 0;
    e.preventDefault();
  }
  _onTouchMove(e) {
    if (!this.isDragging) return;
    const y = e.touches[0].clientY;
    const dy = y - this.startY;
    const now = Date.now();
    const dt = now - this.lastTime;
    if (dt > 0) {
      this.velocity = (y - this.lastY) / dt * 16;
    }
    this.lastY = y;
    this.lastTime = now;
    this._setOffset(this.startOffset + dy);
    e.preventDefault();
  }
  _onTouchEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this._startMomentum();
  }
  _onMouseDown(e) {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    this.isDragging = true;
    this.startY = e.clientY;
    this.startOffset = this.currentOffset;
    this.lastY = this.startY;
    this.lastTime = Date.now();
    this.velocity = 0;
    e.preventDefault();
  }
  _onMouseMove(e) {
    if (!this.isDragging) return;
    const y = e.clientY;
    const dy = y - this.startY;
    const now = Date.now();
    const dt = now - this.lastTime;
    if (dt > 0) {
      this.velocity = (y - this.lastY) / dt * 16;
    }
    this.lastY = y;
    this.lastTime = now;
    this._setOffset(this.startOffset + dy);
  }
  _onMouseUp() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this._startMomentum();
  }
  _setOffset(offset) {
    if (!this.wheel) return;
    const maxOffset = 0;
    const minOffset = -(this.values.length - 1) * this.itemHeight;
    let clampedOffset = offset;
    if (offset > maxOffset) {
      clampedOffset = maxOffset + (offset - maxOffset) * 0.3;
    } else if (offset < minOffset) {
      clampedOffset = minOffset + (offset - minOffset) * 0.3;
    }
    this.currentOffset = clampedOffset;
    this._updatePool();
  }
  /**
   * Виртуализация: обновляет содержимое и позиции элементов пула
   */
  _updatePool() {
    if (!this.wheel || !this.poolElements.length) return;
    const centerIndex = Math.round(-this.currentOffset / this.itemHeight);
    const halfPool = Math.floor(this.poolSize / 2);
    const startIndex = centerIndex - halfPool;
    const _endIndex = centerIndex + halfPool;
    this.poolElements.forEach((item, poolIdx) => {
      const valueIndex = startIndex + poolIdx;
      if (valueIndex < 0 || valueIndex >= this.values.length) {
        item.style.visibility = "hidden";
        return;
      }
      item.style.visibility = "visible";
      const value = this.values[valueIndex];
      item.textContent = this._formatValue(value);
      item.dataset.value = value;
      item.dataset.index = valueIndex;
      const itemY = valueIndex * this.itemHeight + this.currentOffset + this.centerOffset;
      const distanceFromCenter = Math.abs(itemY - this.centerOffset);
      const maxDistance = this.itemHeight * 2;
      const scale = Math.max(0.75, 1 - distanceFromCenter / maxDistance * 0.25);
      const opacity = Math.max(0.4, 1 - distanceFromCenter / maxDistance * 0.6);
      item.style.transform = `translateY(${itemY}px) scale(${scale})`;
      item.style.opacity = opacity;
    });
  }
  _startMomentum() {
    const friction = 0.95;
    const minVelocity = 0.5;
    const animate = () => {
      this.velocity *= friction;
      if (Math.abs(this.velocity) < minVelocity) {
        this._snapToNearest();
        return;
      }
      this._setOffset(this.currentOffset + this.velocity);
      this.animationId = requestAnimationFrame(animate);
    };
    if (Math.abs(this.velocity) > minVelocity) {
      this.animationId = requestAnimationFrame(animate);
    } else {
      this._snapToNearest();
    }
  }
  _snapToNearest() {
    const index = Math.round(-this.currentOffset / this.itemHeight);
    const clampedIndex = Math.max(0, Math.min(this.values.length - 1, index));
    const targetOffset = -clampedIndex * this.itemHeight;
    const newValue = this.values[clampedIndex];
    if (newValue !== this.currentValue) {
      this.currentValue = newValue;
      if (this._onChangeDebounceTimer) {
        clearTimeout(this._onChangeDebounceTimer);
      }
      this._onChangeDebounceTimer = setTimeout(() => {
        this.onChange(this.currentValue);
      }, this._onChangeDebounceDelay);
    }
    this._animateToOffset(targetOffset);
  }
  _animateToOffset(targetOffset) {
    const startOffset = this.currentOffset;
    const startTime = Date.now();
    const duration = 200;
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const offset = startOffset + (targetOffset - startOffset) * eased;
      this._setOffset(offset);
      if (progress < 1) {
        this.animationId = requestAnimationFrame(animate);
      }
    };
    this.animationId = requestAnimationFrame(animate);
  }
  _scrollToValue(value, animate = true) {
    let closestIndex = 0;
    let minDiff = Infinity;
    this.values.forEach((v, idx) => {
      const diff = Math.abs(v - value);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = idx;
      }
    });
    const targetOffset = -closestIndex * this.itemHeight;
    this.currentValue = this.values[closestIndex];
    if (animate) {
      this._animateToOffset(targetOffset);
    } else {
      this._setOffset(targetOffset);
    }
  }
  _formatValue(value) {
    return value.toFixed(this.precision);
  }
  _round(value) {
    const factor = Math.pow(10, this.precision);
    return Math.round(value * factor) / factor;
  }
  _t(text) {
    return text;
  }
};
var MICRO_ELEMENTS3 = ["fe", "mn", "b", "zn", "cu", "mo", "co"];
function getFieldConfig(fieldName, input) {
  const dataPrecision = input?.dataset?.precision;
  const defaultPrecision = dataPrecision ? parseInt(dataPrecision) : 0;
  const microUnitIndex = typeof window.getCurrentMicroUnitIndex === "function" ? window.getCurrentMicroUnitIndex() : 0;
  const isPpbMode = microUnitIndex === 0;
  const configs = {
    // === Секция раствора ===
    "ec": { min: 0.1, max: 5, step: 0.1, precision: 2, label: "EC (mS/cm)" },
    "litres": { min: 0.5, max: 1e4, step: 0.5, precision: 1, label: "\u041B\u0438\u0442\u0440\u044B" },
    // === PPM макроэлементов ===
    "n": { min: 0, max: 300, step: 5, precision: 0, label: "N (ppm)" },
    "no3": { min: 0, max: 300, step: 5, precision: 0, label: "NO\u2083 (ppm)" },
    "nh4": { min: 0, max: 50, step: 1, precision: 0, label: "NH\u2084 (ppm)" },
    "p": { min: 0, max: 100, step: 2, precision: 0, label: "P (ppm)" },
    "k": { min: 0, max: 400, step: 5, precision: 0, label: "K (ppm)" },
    "ca": { min: 0, max: 300, step: 5, precision: 0, label: "Ca (ppm)" },
    "mg": { min: 0, max: 100, step: 2, precision: 0, label: "Mg (ppm)" },
    "s": { min: 0, max: 150, step: 2, precision: 0, label: "S (ppm)" },
    "cl": { min: 0, max: 100, step: 2, precision: 0, label: "Cl (ppm)" },
    // === Микроэлементы (в ppm, конвертируются в ppb если нужно) ===
    "fe": { min: 0, max: 10, step: 0.1, precision: 1, label: "Fe", unit: "ppm", micro: true },
    "mn": { min: 0, max: 3, step: 0.05, precision: 2, label: "Mn", unit: "ppm", micro: true },
    "b": { min: 0, max: 2, step: 0.05, precision: 2, label: "B", unit: "ppm", micro: true },
    "zn": { min: 0, max: 2, step: 0.05, precision: 2, label: "Zn", unit: "ppm", micro: true },
    "cu": { min: 0, max: 1, step: 0.02, precision: 2, label: "Cu", unit: "ppm", micro: true },
    "mo": { min: 0, max: 0.5, step: 0.01, precision: 3, label: "Mo", unit: "ppm", micro: true },
    "co": { min: 0, max: 0.2, step: 5e-3, precision: 3, label: "Co", unit: "ppm", micro: true },
    "si": { min: 0, max: 50, step: 1, precision: 0, label: "Si (ppm)" },
    // === Соотношения ===
    "ratio_k_n": { min: 0.5, max: 3, step: 0.05, precision: 2, label: "K:N" },
    "ratio_k_ca": { min: 0.5, max: 3, step: 0.05, precision: 2, label: "K:Ca" },
    "ratio_k_mg": { min: 2, max: 10, step: 0.2, precision: 1, label: "K:Mg" },
    "ratio_ca_mg": { min: 1, max: 6, step: 0.1, precision: 1, label: "Ca:Mg" },
    "ratio_no3_nh4": { min: 1, max: 50, step: 0.5, precision: 1, label: "NO3:NH4" },
    "nh4_nh3_ratio": { min: 0, max: 0.5, step: 0.01, precision: 2, label: "NH4/NO3 %" },
    // === Вода - проценты ===
    "water_ca_percent": { min: 0, max: 200, step: 1, precision: 0, label: "Ca (\u043C\u0433/\u043B)" },
    "water_cao_percent": { min: 0, max: 300, step: 1, precision: 0, label: "CaO (\u043C\u0433/\u043B)" },
    "water_mg_percent": { min: 0, max: 100, step: 1, precision: 0, label: "Mg (\u043C\u0433/\u043B)" },
    "water_mgo_percent": { min: 0, max: 150, step: 1, precision: 0, label: "MgO (\u043C\u0433/\u043B)" },
    "water_s_percent": { min: 0, max: 100, step: 1, precision: 0, label: "S (\u043C\u0433/\u043B)" },
    "water_fe_percent": { min: 0, max: 5, step: 0.1, precision: 1, label: "Fe (\u043C\u0433/\u043B)" },
    "water_k_percent": { min: 0, max: 50, step: 1, precision: 0, label: "K (\u043C\u0433/\u043B)" },
    "water_p_percent": { min: 0, max: 20, step: 0.5, precision: 1, label: "P (\u043C\u0433/\u043B)" },
    // === Комплексные микро - проценты ===
    "complex_fe": { min: 0, max: 20, step: 0.1, precision: 1, label: "Fe %" },
    "complex_mn": { min: 0, max: 10, step: 0.05, precision: 2, label: "Mn %" },
    "complex_b": { min: 0, max: 5, step: 0.05, precision: 2, label: "B %" },
    "complex_zn": { min: 0, max: 5, step: 0.05, precision: 2, label: "Zn %" },
    "complex_cu": { min: 0, max: 3, step: 0.01, precision: 2, label: "Cu %" },
    "complex_mo": { min: 0, max: 1, step: 0.01, precision: 2, label: "Mo %" },
    "complex_co": { min: 0, max: 0.5, step: 5e-3, precision: 3, label: "Co %" },
    "complex_si": { min: 0, max: 20, step: 0.1, precision: 1, label: "Si %" },
    // === Кислоты ===
    "hno3_concentration": { min: 0, max: 70, step: 1, precision: 0, label: "HNO\u2083 %" },
    "h3po4_concentration": { min: 0, max: 85, step: 1, precision: 0, label: "H\u2083PO\u2084 %" },
    "h2so4_concentration": { min: 0, max: 98, step: 1, precision: 0, label: "H\u2082SO\u2084 %" },
    "hno3_grams": { min: 0, max: 20, step: 0.1, precision: 1, label: "HNO\u2083 \u0433" },
    "h3po4_grams": { min: 0, max: 20, step: 0.1, precision: 1, label: "H\u2083PO\u2084 \u0433" },
    "h2so4_grams": { min: 0, max: 20, step: 0.1, precision: 1, label: "H\u2082SO\u2084 \u0433" },
    // === Тара ===
    "taml": { min: 50, max: 5e3, step: 50, precision: 0, label: "\u0422\u0430\u0440\u0430 \u0410 (\u043C\u043B)" },
    "tbml": { min: 50, max: 5e3, step: 50, precision: 0, label: "\u0422\u0430\u0440\u0430 \u0411 (\u043C\u043B)" },
    "v3": { min: 50, max: 5e3, step: 50, precision: 0, label: "\u0422\u0430\u0440\u0430 \u0412 (\u043C\u043B)" }
  };
  if (configs[fieldName]) {
    const cfg = configs[fieldName];
    if (cfg.micro && isPpbMode) {
      return {
        min: cfg.min * 1e3,
        max: cfg.max * 1e3,
        step: cfg.step * 1e3,
        precision: 0,
        // ppb целые числа
        label: `${cfg.label} (ppb)`
      };
    }
    if (cfg.micro) {
      return { ...cfg, label: `${cfg.label} (${cfg.unit})` };
    }
    return cfg;
  }
  if (fieldName.startsWith("g_")) {
    const saltName = fieldName.replace("g_", "").toUpperCase();
    const isMgMode = input && (input.step === "1" || input.dataset.currentUnit === "mg");
    if (isMgMode) {
      return { min: 0, max: 9999, step: 1, precision: 0, label: `${saltName} (\u043C\u0433)` };
    }
    return { min: 0, max: 500, step: 0.5, precision: 2, label: `${saltName} (\u0433)` };
  }
  if (fieldName.match(/^[a-z0-9]+_(ca|no3|nh4|k|mg|p|s|cl)$/)) {
    const parts = fieldName.split("_");
    const element = parts[parts.length - 1].toUpperCase();
    return { min: 0, max: 50, step: 0.1, precision: 2, label: `${element} %` };
  }
  if (fieldName.startsWith("gl_")) {
    return { min: 0, max: 1e3, step: 10, precision: 0, label: "\u0433/\u043B" };
  }
  if (fieldName.startsWith("tara_")) {
    return { min: 50, max: 5e3, step: 50, precision: 0, label: "\u0422\u0430\u0440\u0430 (\u0433)" };
  }
  if (fieldName.startsWith("p_") && !/^p_\d/.test(fieldName)) {
    return { min: 0, max: 50, step: 0.01, precision: 2, label: "\u0426\u0435\u043D\u0430 \u20BD/\u0433" };
  }
  return { min: 0, max: 1e3, step: 1, precision: defaultPrecision, label: fieldName };
}
function initWheelPicker(getController10) {
  const isMobile = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  const convertToModel = (field, value) => {
    const microUnitIndex = typeof window.getCurrentMicroUnitIndex === "function" ? window.getCurrentMicroUnitIndex() : 0;
    const isPpb = microUnitIndex === 0;
    if (isPpb && MICRO_ELEMENTS3.includes(field)) {
      return value / 1e3;
    }
    if (field.startsWith("g_") && picker._activeInput) {
      const inp = picker._activeInput;
      if (inp.step === "1" || inp.dataset.currentUnit === "mg") {
        return value / 1e3;
      }
    }
    return value;
  };
  const applyValue = (input, value) => {
    if (input._pickerSpecial) {
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    } else {
      const field = input.dataset.field;
      const controller = getController10();
      if (controller) {
        const modelValue = convertToModel(field, value);
        controller.set(field, modelValue);
        input.value = value;
      }
    }
  };
  const picker = new WheelPicker({
    // Live update при прокрутке
    onChange: (value) => {
      if (picker._activeInput) {
        applyValue(picker._activeInput, value);
      }
    },
    // Финальное подтверждение
    onSelect: (_value) => {
      picker._activeInput = null;
    },
    // Отмена - возврат к исходному значению
    onCancel: () => {
      if (picker._activeInput && picker.initialValue !== void 0) {
        applyValue(picker._activeInput, picker.initialValue);
      }
      picker._activeInput = null;
    }
  });
  const inputs = document.querySelectorAll('input[type="number"][data-field]');
  inputs.forEach((input) => {
    const field = input.dataset.field;
    input.addEventListener("focus", (e) => {
      if (isMobile) {
        e.preventDefault();
        input.blur();
        if (field.startsWith("g_")) {
          const ctrl = getController10();
          if (ctrl && ctrl.model) {
            const modelVal = ctrl.model[field] ?? 0;
            const isMg = modelVal > 0 && modelVal < 1;
            input.dataset.currentUnit = isMg ? "mg" : "g";
            input.step = isMg ? "1" : "0.01";
            if (isMg) {
              input.value = (modelVal * 1e3).toFixed(1);
            } else if (modelVal > 0) {
              input.value = modelVal.toFixed(2);
            }
          }
        }
        const config = getFieldConfig(field, input);
        if (!config) return;
        picker._activeInput = input;
        picker.open({
          value: parseFloat(input.value) || 0,
          ...config
        });
      }
    });
    input.classList.add("has-wheel-picker");
  });
  const SPECIAL_INPUTS = {
    "conc-ab-volume": { min: 1, max: 1e3, step: 1, precision: 0, label: "\u0410/\u0411 \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0430\u0442 (\u043B)" },
    "conc-micro-volume": { min: 1, max: 1e3, step: 1, precision: 0, label: "\u0412 \u041C\u0438\u043A\u0440\u043E (\u043B)" }
  };
  Object.entries(SPECIAL_INPUTS).forEach(([id, config]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el._pickerSpecial = true;
    el.addEventListener("focus", (e) => {
      if (isMobile) {
        e.preventDefault();
        el.blur();
        picker._activeInput = el;
        picker.open({ value: parseFloat(el.value) || 0, ...config });
      }
    });
    el.classList.add("has-wheel-picker");
  });
}

// app/calc/static/calc/v2/js/ui/NH4RatioToggle.js
var STORAGE_KEY = "ohpg_nh4_ratio_format";
var _getController10 = null;
function setNH4RatioGetController(fn) {
  _getController10 = fn;
}
function getStoredFormat() {
  return localStorage.getItem(STORAGE_KEY) || "ratio";
}
function saveFormat(format) {
  localStorage.setItem(STORAGE_KEY, format);
}
function formatRatioText(ratioValue) {
  if (!ratioValue || ratioValue <= 0) {
    return "\u2014";
  }
  if (ratioValue >= 1e3) {
    return "1 \u043A \u221E";
  }
  return `1 \u043A ${Math.round(ratioValue)}`;
}
function updateNH4RatioText() {
  const textEl = document.getElementById("nh4-ratio-text");
  if (!textEl) return;
  const controller = _getController10?.();
  if (!controller?.model) return;
  const ratioValue = controller.model.ratio_no3_nh4 || 0;
  textEl.textContent = formatRatioText(ratioValue);
}
function toggleFormat() {
  const card = document.getElementById("nh4-ratio-card");
  if (!card) return;
  const currentFormat = card.dataset.format || "ratio";
  const newFormat = currentFormat === "ratio" ? "percent" : "ratio";
  applyFormat(newFormat);
  saveFormat(newFormat);
  console.log("[NH4RatioToggle] \u0424\u043E\u0440\u043C\u0430\u0442 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D \u043D\u0430:", newFormat);
}
function applyFormat(format) {
  const card = document.getElementById("nh4-ratio-card");
  const labelEl = document.getElementById("nh4-ratio-format-label");
  const hintEl = document.getElementById("nh4-ratio-hint");
  const ratioWrap = document.getElementById("nh4-ratio-ratio");
  const percentWrap = document.getElementById("nh4-ratio-percent");
  if (!card) return;
  card.dataset.format = format;
  if (labelEl) {
    labelEl.textContent = format === "ratio" ? "NO3:NH4" : "NH4/NO3";
  }
  if (hintEl) {
    hintEl.textContent = format === "ratio" ? "5-25" : "4-20%";
  }
  if (ratioWrap && percentWrap) {
    if (format === "ratio") {
      ratioWrap.style.display = "block";
      percentWrap.style.display = "none";
    } else {
      ratioWrap.style.display = "none";
      percentWrap.style.display = "block";
    }
  }
}
function initNH4RatioToggle(getController10) {
  _getController10 = getController10;
  const card = document.getElementById("nh4-ratio-card");
  const toggleBtn = document.getElementById("nh4-ratio-toggle");
  if (!card || !toggleBtn) {
    console.log("[NH4RatioToggle] \u042D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B");
    return;
  }
  const savedFormat = getStoredFormat();
  applyFormat(savedFormat);
  toggleBtn.addEventListener("click", toggleFormat);
  updateNH4RatioText();
  console.log("[NH4RatioToggle] \u0418\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D, \u0444\u043E\u0440\u043C\u0430\u0442:", savedFormat);
}
export {
  ANTAGONISM_LIMITS,
  FIELD_GROUPS,
  JOURNAL_TYPE_LABELS,
  WheelPicker,
  addJournalEntry,
  applyCommunityProfile,
  applyPreset,
  cancelTemplateLoad,
  checkAntagonisms,
  checkRatioLimits,
  closePresetsModal,
  closeProfileSettings,
  closeResetModal,
  copyFullHistory,
  countChanges,
  deleteJournalEntry,
  deleteTemplate,
  escapeHtml,
  filterResetJournalEntries,
  getController4 as getController,
  getJournalEntries,
  getJournalTypeLabels,
  getLocale,
  getMicroUnits,
  getServerTemplates,
  getTemplates,
  getUnits,
  initButtons,
  initChangesTracker,
  initController,
  initExtras,
  initI18n,
  initMicroMode,
  initNH4RatioToggle,
  initPanelButtons,
  initPhotoInput,
  initPresetSearch,
  initPresetTabs,
  initRatios,
  initSaveButtonCheck,
  initShareButton,
  initUnits,
  initWheelPicker,
  loadBoxesAndMixers,
  loadCommunityProfiles,
  loadJournal,
  loadJournalFromServer,
  loadJournalSnapshot,
  loadSelectedTemplate,
  loadServerTemplates,
  onProfileSaved,
  openProfileSettings,
  openResetModal,
  prefillJournalMetrics,
  quickSaveProfile,
  registerTranslations,
  renderJournalEntries,
  renderPresetTable,
  renderResetJournalList,
  renderTemplatesList,
  resetAllToDefaults,
  resetMacroPPM,
  resetSaltPercents,
  resetToJournalEntry,
  resetToServerState,
  restoreFromHash,
  restoreWaterAcidsSection,
  round,
  saveAsTemplate,
  saveJournal,
  saveProfileSettings,
  saveSnapshot,
  saveTemplateToPonics,
  saveTemplates,
  selectTemplate,
  setAuthenticated,
  setGetController as setChangesGetController,
  setGetController5 as setInitGetController,
  setJournalState,
  setLocale,
  setGetController6 as setMicroGetController,
  setNH4RatioGetController,
  setProfileContext,
  setGetController3 as setProfileGetController,
  setProfileState,
  setGetController7 as setRatiosGetController,
  setGetController4 as setUIGetController,
  setGetController2 as setUnitsGetController,
  setUpdateSectionContent,
  showBoostWarning,
  showPresetsModal,
  showToast,
  switchProfileTab,
  t,
  toggleJournalPublic,
  toggleStaffPanel,
  toggleUnits,
  toggleWaterAcidsSection,
  updateChangesUI,
  updateHistoryUI,
  updateIonsTable,
  updateJournalBadge,
  updateJournalPublicUI,
  updateNH4RatioText,
  updatePpmTable,
  updateSectionContent,
  updateTemplatePreview,
  updateUnitsDisplay
};
//# sourceMappingURL=ohpg-bundle.js.map
