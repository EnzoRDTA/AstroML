/**
 * Termos técnicos viram links discretos nos textos: passar o mouse, focar
 * ou tocar mostra a definição do glossário. Também monta a página Glossário.
 */
import { COLUMNS, GROUP_LABEL, TERMS, termById, type Group } from "./glossary";
import { getLang, t } from "./i18n";
import { hideTip, showTip } from "./tooltip";
import { earthify, el } from "./util";

const TARGETS = [
  ".prose > p",
  ".step p",
  ".scrolly__caption",
  ".demo__text > p",
  ".demo__calc p",
  ".result__range",
  ".pred-eq p",
  ".demo__text dd",
  ".lab__desc > p",
  ".figure__note",
  ".chart-read",
  ".hr__text",
  ".caption",
  ".glossary-intro",
].join(",");

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function patterns() {
  const lang = getLang();
  const list: { id: string; re: RegExp; len: number }[] = [];
  for (const term of TERMS) {
    for (const a of term[lang].alias) {
      list.push({ id: term.id, re: new RegExp(`(?<![\\p{L}\\p{N}])${esc(a)}(?![\\p{L}\\p{N}])`, "iu"), len: a.length });
    }
  }
  return list.sort((a, b) => b.len - a.len);
}

let linking = false;

/** Envolve a primeira ocorrência de cada termo em cada parágrafo-alvo. */
export function linkTerms(root: ParentNode = document) {
  linking = true;
  const pats = patterns();
  root.querySelectorAll<HTMLElement>(TARGETS).forEach((box) => {
    if (box.closest("#glossario .glossary-list")) return;
    const used = new Set(Array.from(box.querySelectorAll<HTMLElement>(".term")).map((x) => x.dataset.term!));
    for (const p of pats) {
      if (used.has(p.id)) continue;
      const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (n.parentElement?.closest(".term, a, button, input, label, svg, sub, sup") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
      });
      let node: Text | null;
      while ((node = walker.nextNode() as Text | null)) {
        const m = p.re.exec(node.data);
        if (!m) continue;
        const after = node.splitText(m.index);
        after.splitText(m[0].length);
        const b = el("button", { type: "button", class: "term", "data-term": p.id }, after.data);
        after.replaceWith(b);
        used.add(p.id);
        break;
      }
    }
  });
  linking = false;
}

function tipFor(id: string) {
  const term = termById.get(id);
  if (!term) return null;
  const tx = term[getLang()];
  return el(
    "div",
    { class: "tip--term" },
    el("strong", { class: "tip__title" }, tx.term),
    el("p", { class: "tip__p" }, tx.def),
    el("p", { class: "tip__hint" }, t("gloss.more")),
  );
}

export function initTerms() {
  let pinned: HTMLElement | null = null;
  const show = (b: HTMLElement) => {
    const c = tipFor(b.dataset.term!);
    if (!c) return;
    const r = b.getBoundingClientRect();
    showTip(c, r.left, r.bottom);
  };
  document.addEventListener("pointerover", (e) => {
    const b = (e.target as HTMLElement).closest?.<HTMLElement>(".term");
    if (b && (e as PointerEvent).pointerType === "mouse") show(b);
  });
  document.addEventListener("pointerout", (e) => {
    const b = (e.target as HTMLElement).closest?.<HTMLElement>(".term");
    if (b && b !== pinned && (e as PointerEvent).pointerType === "mouse") hideTip();
  });
  document.addEventListener("focusin", (e) => {
    const b = (e.target as HTMLElement).closest?.<HTMLElement>(".term");
    if (b) show(b);
  });
  document.addEventListener("focusout", (e) => {
    if ((e.target as HTMLElement).closest?.(".term")) hideTip();
  });
  document.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest?.<HTMLElement>(".term");
    if (b) {
      e.preventDefault();
      if (pinned === b) {
        // segundo toque: abre o termo no glossário
        pinned = null;
        hideTip();
        location.hash = "#/glossario";
        requestAnimationFrame(() => {
          const row = document.getElementById(`g-${b.dataset.term}`);
          row?.scrollIntoView({ block: "center" });
          row?.classList.add("is-flash");
          setTimeout(() => row?.classList.remove("is-flash"), 1600);
        });
        return;
      }
      pinned = b;
      show(b);
      return;
    }
    if (pinned) {
      pinned = null;
      hideTip();
    }
  });

  // textos que mudam depois (troca de método, modelo, passo da história) também ganham links
  let timer = 0;
  const mo = new MutationObserver(() => {
    if (linking) return;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      mo.disconnect();
      linkTerms();
      mo.observe(document.querySelector("main")!, { childList: true, subtree: true, characterData: true });
    }, 60);
  });
  mo.observe(document.querySelector("main")!, { childList: true, subtree: true, characterData: true });
}

/** Página Glossário: termos por grupo, com busca, e as variáveis do catálogo. */
export function renderGlossary() {
  const lang = getLang();
  const list = document.getElementById("glossary-list")!;
  const search = document.getElementById("glossary-search") as HTMLInputElement;
  const groups: Group[] = ["astro", "data", "stats"];
  list.replaceChildren(
    ...groups.map((g) =>
      el(
        "section",
        { class: "glossary-group", "data-group": g },
        el("h3", {}, GROUP_LABEL[g][lang]),
        el(
          "dl",
          {},
          ...TERMS.filter((x) => x.group === g)
            .sort((a, b) => a[lang].term.localeCompare(b[lang].term, lang))
            .flatMap((x) => [
              el("div", { class: "glossary-row", id: `g-${x.id}`, "data-text": `${x[lang].term} ${x[lang].def}`.toLowerCase() }, el("dt", {}, x[lang].term), el("dd", {}, x[lang].def)),
            ]),
        ),
      ),
    ),
  );
  const filter = () => {
    const q = search.value.trim().toLowerCase();
    list.querySelectorAll<HTMLElement>(".glossary-row").forEach((r) => (r.hidden = !!q && !r.dataset.text!.includes(q)));
    list.querySelectorAll<HTMLElement>(".glossary-group").forEach((g) => (g.hidden = !g.querySelector(".glossary-row:not([hidden])")));
  };
  search.oninput = filter;
  filter();

  const tbody = document.getElementById("columns-body")!;
  tbody.replaceChildren(...COLUMNS.map((c) => el("tr", {}, el("td", {}, el("code", {}, c.col)), el("td", {}, c[lang]), el("td", {}, c.unit))));
  earthify(document.getElementById("glossario")!);
}
