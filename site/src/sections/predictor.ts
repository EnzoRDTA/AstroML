import { ckRadius, predictBroken, regimeOf, SOLAR, type BrokenFit, type Dataset } from "../data";
import { t } from "../i18n";
import { $, earthify, el, fmt, fmtFixed } from "../util";
import { predictorChart } from "./diagrams";

type Dir = "mass" | "radius";

function quantile(sorted: number[], q: number) {
  const i = (sorted.length - 1) * q;
  const lo = Math.floor(i);
  return sorted[lo] + (sorted[Math.min(lo + 1, sorted.length - 1)] - sorted[lo]) * (i - lo);
}

export function initPredictor() {
  const form = $("#pred-form") as HTMLFormElement;
  const input = $("#pred-input") as HTMLInputElement;
  const slider = $("#pred-slider") as HTMLInputElement;
  const chartEl = $("#pred-chart");
  let d!: Dataset;
  let chart!: ReturnType<typeof predictorChart>;
  let range!: Record<Dir, [number, number]>;

  function setData(next: Dataset) {
    d = next;
    chartEl.replaceChildren();
    chart = predictorChart(chartEl, d);
    const p = d.planets;
    const cleanR = p.radius.filter((_, i) => p.clean[i]).sort((a, b) => a - b);
    const cleanM = p.mass.filter((_, i) => p.clean[i]).sort((a, b) => a - b);
    // a massa é prevista a partir do raio: o intervalo relevante é o do raio
    range = {
      mass: [quantile(cleanR, 0.01), quantile(cleanR, 0.99)],
      radius: [quantile(cleanM, 0.01), quantile(cleanM, 0.99)],
    };
    labels();
    setValue(value);
  }
  const sliderDomain: Record<Dir, [number, number]> = { mass: [0.4, 25], radius: [0.1, 5000] };

  let dir: Dir = "mass";
  let preset: keyof typeof SOLAR | null = "neptune";
  let value: number = SOLAR.neptune.radius;
  let touched = false;

  const toSlider = (v: number) => {
    const [a, b] = sliderDomain[dir];
    return Math.round((1000 * Math.log(v / a)) / Math.log(b / a));
  };
  const fromSlider = (s: number) => {
    const [a, b] = sliderDomain[dir];
    return a * Math.pow(b / a, s / 1000);
  };

  function labels() {
    $("#pred-input-label").textContent = dir === "mass" ? t("pred.inRadius") : t("pred.inMass");
    $("#pred-unit").textContent = dir === "mass" ? "R⊕" : "M⊕";
    earthify($("#pred-unit"));
    const [lo, hi] = range[dir];
    $("#pred-hint").textContent = t("pred.hint", { lo: fmt(lo), hi: fmt(hi), unit: dir === "mass" ? t("pred.unitR") : t("pred.unitM") });
    $("#pred-hint").classList.remove("is-error");
  }

  function compute() {
    const valid = isFinite(value) && value > 0;
    const out = $("#pred-value");
    const rng = $("#pred-range");
    const facts = $("#pred-facts");
    $("#pred-result-label").textContent = dir === "mass" ? t("pred.outMass") : t("pred.outRadius");
    if (!valid) {
      if (touched) {
        $("#pred-hint").textContent = t("pred.invalid");
        $("#pred-hint").classList.add("is-error");
      }
      out.textContent = "–";
      rng.textContent = "";
      facts.replaceChildren();
      return;
    }
    labels();
    const fits = d.models.fits;
    const cv = d.models.cv;
    const fit = dir === "mass" ? fits.mass_from_radius.m3 : fits.radius_from_mass.m3;
    const factor = dir === "mass" ? cv.mass_from_radius.m3.factor : cv.radius_from_mass.m3.factor;
    const pred = 10 ** predictBroken(fit, Math.log10(value));
    const unitS = dir === "mass" ? "M⊕" : "R⊕";
    const unitL = dir === "mass" ? t("pred.unitM") : t("pred.unitR");
    out.textContent = `${fmt(pred)} ${unitS}`;
    const f95 = factor ** 1.96;
    rng.textContent = t("pred.where", { lo: fmt(pred / factor), hi: fmt(pred * factor), lo95: fmt(pred / f95), hi95: fmt(pred * f95), unit: unitL });
    equation(fit, pred, unitS);

    const rows: [string, string][] = [[t("pred.factor"), t("pred.factorV", { v: fmtFixed(factor, 2) })]];
    const massForRegime = dir === "mass" ? pred : value;
    rows.push([t("pred.regime"), t(`regime.${regimeOf(massForRegime)}`)]);
    if (dir === "radius") rows.push([t("pred.ck"), `${fmt(ckRadius(value))} R⊕`]);
    if (preset) {
      const s = SOLAR[preset];
      const real = dir === "mass" ? s.mass : s.radius;
      rows.push([`${t("pred.real")} (${t(`planet.${preset}`)})`, `${fmt(real)} ${unitS}`]);
    }
    const [lo, hi] = range[dir];
    facts.replaceChildren(...rows.flatMap(([k, v]) => [el("dt", {}, k), el("dd", {}, v)]));
    if (value < lo || value > hi) {
      $("#pred-hint").textContent = t("pred.outside");
      $("#pred-hint").classList.add("is-error");
    }
    const nNear = chart.update(dir, value, pred, factor, preset);
    legendRow(nNear);
    earthify($("#prever"));
  }

  /** Mostra a equação do trecho da curva em que o valor informado cai. */
  function equation(fit: BrokenFit, pred: number, unitOut: string) {
    const x = Math.log10(value);
    const seg = x <= fit.c1 ? 0 : x <= fit.c2 ? 1 : 2;
    const b = fit.slopes[seg];
    const a = predictBroken(fit, x) - b * x;
    const k = 10 ** a;
    const unitIn = dir === "mass" ? "R⊕" : "M⊕";
    const nameIn = dir === "mass" ? t("pred.in.radius") : t("pred.in.mass");
    const nameOut = dir === "mass" ? t("pred.in.mass") : t("pred.in.radius");
    const symIn = dir === "mass" ? "R" : "M";
    const symOut = dir === "mass" ? "M" : "R";
    const q1 = `${fmt(10 ** fit.c1)} ${unitIn}`;
    const q2 = `${fmt(10 ** fit.c2)} ${unitIn}`;
    const span = seg === 0 ? t("pred.eq.spanA", { b: q1 }) : seg === 1 ? t("pred.eq.spanB", { a: q1, b: q2 }) : t("pred.eq.spanC", { a: q2 });
    const kTxt = k >= 0.01 && k < 1000 ? fmtFixed(k, k < 1 ? 3 : 2) : k.toExponential(2).replace("e", "×10^").replace("+", "");
    $("#pred-eq").replaceChildren(
      el("p", { class: "pred-eq__h" }, t("pred.eq.h")),
      el("p", {}, t("pred.eq.seg", { i: seg + 1, span })),
      el("p", { class: "pred-eq__formula" }, `${symOut} = ${kTxt} × ${symIn}`, el("sup", {}, fmtFixed(b, 2))),
      el("p", { class: "pred-eq__log" }, `log₁₀ ${symOut} = ${fmtFixed(a, 2)} + ${fmtFixed(b, 2)} × log₁₀ ${symIn}`),
      el("p", {}, t("pred.eq.calc", { in: symIn, v: `${fmt(value)} ${unitIn}`, out: symOut, res: `${fmt(pred)} ${unitOut}` })),
      el("p", { class: "pred-eq__note" }, t(dir === "mass" ? "pred.eq.double" : "pred.eq.doubleR", { in: nameIn, out: nameOut, x2: `${fmtFixed(2 ** b, 2)}×` })),
    );
  }

  function legendRow(nNear: number) {
    const key = (cls: string, label: string) => el("span", { class: `key ${cls}` }, el("i", { class: "key__mark" }), el("span", {}, label));
    $("#pred-legend").replaceChildren(
      key("key--points", t("pred.leg.points")),
      key("key--near", t("pred.leg.near", { in: dir === "mass" ? t("pred.in.radius") : t("pred.in.mass"), n: nNear })),
      key("key--curve", t("pred.leg.curve")),
      key("key--band68", t("pred.leg.band68")),
      key("key--band95", t("pred.leg.band95")),
      key("key--you", t("pred.leg.you")),
    );
  }

  function setValue(v: number, fromSliderInput = false) {
    value = v;
    if (!fromSliderInput) slider.value = String(toSlider(v));
    input.value = String(Number(v.toPrecision(3)));
    compute();
  }

  form.querySelectorAll<HTMLInputElement>('input[name="dir"]').forEach((r) =>
    r.addEventListener("change", () => {
      dir = r.value as Dir;
      labels();
      const s = SOLAR[preset ?? "neptune"];
      setValue(dir === "mass" ? s.radius : s.mass);
    }),
  );
  input.addEventListener("input", () => {
    touched = true;
    preset = null;
    value = parseFloat(input.value.replace(",", "."));
    if (isFinite(value) && value > 0) slider.value = String(toSlider(value));
    $("#pred-hint").classList.remove("is-error");
    if (isFinite(value) && value > 0) compute();
  });
  input.addEventListener("blur", () => {
    touched = true;
    compute();
  });
  slider.addEventListener("input", () => {
    preset = null;
    setValue(fromSlider(+slider.value), true);
  });
  form.querySelectorAll<HTMLButtonElement>("[data-preset]").forEach((b) =>
    b.addEventListener("click", () => {
      preset = b.dataset.preset as keyof typeof SOLAR;
      const s = SOLAR[preset];
      setValue(dir === "mass" ? s.radius : s.mass);
    }),
  );
  form.addEventListener("submit", (e) => e.preventDefault());

  return { setData, redraw: () => { labels(); compute(); chart.redraw(); } };
}
