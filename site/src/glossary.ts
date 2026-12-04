/**
 * Glossário do site: termos técnicos em linguagem simples (PT e EN).
 * `alias` lista as formas em que o termo aparece nos textos, para virar link.
 */
import type { Lang } from "./i18n";

export type Group = "astro" | "data" | "stats";

export interface Term {
  id: string;
  group: Group;
  pt: { term: string; alias: string[]; def: string };
  en: { term: string; alias: string[]; def: string };
}

export const GROUP_LABEL: Record<Group, Record<Lang, string>> = {
  astro: { pt: "Astronomia", en: "Astronomy" },
  data: { pt: "Dados e catálogo", en: "Data and catalog" },
  stats: { pt: "Estatística e modelos", en: "Statistics and models" },
};

export const TERMS: Term[] = [
  // ------------------------------------------------------------ astronomia
  {
    id: "exoplaneta", group: "astro",
    pt: { term: "Exoplaneta", alias: ["exoplanetas", "exoplaneta"], def: "Planeta que orbita outra estrela que não o Sol. Há mais de 6 mil confirmados." },
    en: { term: "Exoplanet", alias: ["exoplanets", "exoplanet"], def: "A planet orbiting a star other than the Sun. More than 6,000 have been confirmed." },
  },
  {
    id: "mterra", group: "astro",
    pt: { term: "Massa terrestre (M⊕)", alias: ["massas terrestres", "massa terrestre"], def: "Unidade de massa igual à massa da Terra. Netuno tem 17 M⊕; Júpiter, 318 M⊕." },
    en: { term: "Earth mass (M⊕)", alias: ["Earth masses", "Earth mass"], def: "A unit of mass equal to Earth's mass. Neptune has 17 M⊕; Jupiter, 318 M⊕." },
  },
  {
    id: "rterra", group: "astro",
    pt: { term: "Raio terrestre (R⊕)", alias: ["raios terrestres", "raio terrestre"], def: "Unidade de tamanho igual ao raio da Terra (6.371 km). Netuno tem 3,9 R⊕; Júpiter, 11,2 R⊕." },
    en: { term: "Earth radius (R⊕)", alias: ["Earth radii", "Earth radius"], def: "A unit of size equal to Earth's radius (6,371 km). Neptune is 3.9 R⊕; Jupiter, 11.2 R⊕." },
  },
  {
    id: "transito", group: "astro",
    pt: { term: "Trânsito", alias: ["trânsito"], def: "Passagem do planeta na frente da estrela, vista da Terra. O brilho da estrela cai um pouco, e o tamanho da queda dá o raio do planeta." },
    en: { term: "Transit", alias: ["transits", "transit"], def: "A planet passing in front of its star, as seen from Earth. The star dims slightly, and the size of the dip gives the planet's radius." },
  },
  {
    id: "vr", group: "astro",
    pt: { term: "Velocidade radial", alias: ["velocidade radial"], def: "Método que mede o balanço da estrela causado pela gravidade do planeta, pelo desvio da luz para o azul e para o vermelho. Dá a massa do planeta." },
    en: { term: "Radial velocity", alias: ["radial velocity"], def: "A method that measures the star's wobble caused by the planet's gravity, through the shift of its light toward blue and red. It gives the planet's mass." },
  },
  {
    id: "msini", group: "astro",
    pt: { term: "Massa mínima (M sen i)", alias: ["massa mínima", "M sen i"], def: "O que a velocidade radial mede quando a inclinação da órbita é desconhecida: a massa real multiplicada pelo seno da inclinação. A massa verdadeira é igual ou maior." },
    en: { term: "Minimum mass (M sin i)", alias: ["minimum mass", "M sin i"], def: "What radial velocity measures when the orbit's tilt is unknown: the true mass times the sine of the inclination. The true mass is equal or larger." },
  },
  {
    id: "microlente", group: "astro",
    pt: { term: "Microlente gravitacional", alias: ["microlente"], def: "Quando uma estrela passa na frente de outra mais distante, sua gravidade amplia a luz de fundo como uma lente. Um planeta na estrela da frente cria um pico extra." },
    en: { term: "Gravitational microlensing", alias: ["microlensing"], def: "When a star passes in front of a more distant one, its gravity magnifies the background light like a lens. A planet around the foreground star adds an extra spike." },
  },
  {
    id: "imageamento", group: "astro",
    pt: { term: "Imageamento direto", alias: ["imageamento direto", "coronógrafo"], def: "Fotografar o planeta de fato, bloqueando a luz da estrela com um coronógrafo. Funciona para planetas jovens, grandes e longe da estrela." },
    en: { term: "Direct imaging", alias: ["direct imaging", "coronagraph"], def: "Actually photographing the planet by blocking the starlight with a coronagraph. It works for young, large planets far from their star." },
  },
  {
    id: "insolacao", group: "astro",
    pt: { term: "Insolação (luz recebida)", alias: ["insolação", "luz recebida", "luz que o planeta recebe"], def: "Quanta energia da estrela chega ao planeta, em unidades da que a Terra recebe do Sol (Terra = 1). Planetas muito irradiados podem inchar ou perder a atmosfera." },
    en: { term: "Insolation (received light)", alias: ["insolation", "received light", "light the planet receives"], def: "How much of its star's energy reaches the planet, in units of what Earth gets from the Sun (Earth = 1). Strongly irradiated planets can puff up or lose their atmosphere." },
  },
  {
    id: "metalicidade", group: "astro",
    pt: { term: "Metalicidade [Fe/H]", alias: ["metalicidade"], def: "Quanto a estrela tem de elementos mais pesados que o hélio, comparada ao Sol, em escala logarítmica. 0 = igual ao Sol; +0,3 = cerca de duas vezes mais. Estrelas mais metálicas formam planetas com mais material pesado." },
    en: { term: "Metallicity [Fe/H]", alias: ["metallicity"], def: "How much of the elements heavier than helium the star has compared with the Sun, on a log scale. 0 = like the Sun; +0.3 = about twice as much. More metal-rich stars build planets with more heavy material." },
  },
  {
    id: "periodo", group: "astro",
    pt: { term: "Período orbital", alias: ["período orbital"], def: "Tempo que o planeta leva para dar uma volta na estrela, em dias. A Terra tem 365 dias." },
    en: { term: "Orbital period", alias: ["orbital period"], def: "The time a planet takes to go once around its star, in days. Earth's is 365 days." },
  },
  {
    id: "densidade", group: "astro",
    pt: { term: "Densidade", alias: ["densidade"], def: "Massa dividida pelo volume. Diz do que o planeta é feito: rocha e ferro são densos; gás é leve." },
    en: { term: "Density", alias: ["density"], def: "Mass divided by volume. It tells what a planet is made of: rock and iron are dense; gas is light." },
  },
  {
    id: "regimes", group: "astro",
    pt: { term: "Terrestre, netuniano e joviano", alias: ["netunianos", "jovianos", "netuniano", "joviano"], def: "Os três tipos de planeta pela massa: terrestres (até 2 M⊕, rochosos), netunianos (de 2 a 132 M⊕, núcleo sólido com gás) e jovianos (acima de 132 M⊕, gigantes gasosos)." },
    en: { term: "Terrestrial, Neptunian and Jovian", alias: ["Neptunians", "Jovians", "Neptunian", "Jovian"], def: "The three planet types by mass: terrestrial (up to 2 M⊕, rocky), Neptunian (2 to 132 M⊕, solid core with gas) and Jovian (above 132 M⊕, gas giants)." },
  },
  // ------------------------------------------------------------ dados
  {
    id: "archive", group: "data",
    pt: { term: "NASA Exoplanet Archive", alias: ["NASA Exoplanet Archive"], def: "Catálogo oficial de exoplanetas, mantido pela NASA e pelo Caltech. A tabela usada (PSCompPars) tem um registro por planeta." },
    en: { term: "NASA Exoplanet Archive", alias: ["NASA Exoplanet Archive"], def: "The official exoplanet catalog, run by NASA and Caltech. The table used (PSCompPars) has one record per planet." },
  },
  {
    id: "calculado", group: "data",
    pt: { term: "Valor calculado", alias: ["valores calculados", "valor calculado", "Calculated Value"], def: "Massa ou raio que não foi medido: o arquivo o estimou pela relação de Chen e Kipping (2017) para completar a tabela, e marca isso como \"Calculated Value\"." },
    en: { term: "Computed value", alias: ["computed values", "computed value", "Calculated Value"], def: "A mass or radius that was not measured: the archive estimated it from the Chen and Kipping (2017) relation to complete the table, and flags it as \"Calculated Value\"." },
  },
  {
    id: "amostra", group: "data",
    pt: { term: "Amostra limpa", alias: ["amostra limpa", "amostra de trabalho"], def: "Os 1.566 planetas com massa e raio realmente medidos, sem parâmetros controversos e com incertezas publicadas. É a base de todos os modelos." },
    en: { term: "Clean sample", alias: ["clean sample", "working sample"], def: "The 1,566 planets with truly measured mass and radius, no controversial parameters and published uncertainties. All models are built on it." },
  },
  {
    id: "incerteza", group: "data",
    pt: { term: "Incerteza (barra de erro)", alias: ["incertezas publicadas", "incerteza publicada", "incertezas", "incerteza"], def: "Margem de erro informada junto com a medida, por exemplo 17 ± 1 M⊕. Valores calculados não têm incerteza." },
    en: { term: "Uncertainty (error bar)", alias: ["published uncertainties", "published uncertainty", "uncertainties", "uncertainty"], def: "The margin of error reported with a measurement, e.g. 17 ± 1 M⊕. Computed values have no uncertainty." },
  },
  // ------------------------------------------------------------ estatística
  {
    id: "log", group: "stats",
    pt: { term: "Escala logarítmica", alias: ["escala logarítmica", "escala log"], def: "Escala em que cada marca vale 10 vezes a anterior (1, 10, 100, 1.000). Permite ver no mesmo gráfico planetas de 0,1 a 10.000 massas terrestres." },
    en: { term: "Logarithmic scale", alias: ["log-log axes", "log scales", "log scale"], def: "A scale where each tick is 10 times the previous one (1, 10, 100, 1,000). It shows planets from 0.1 to 10,000 Earth masses on one chart." },
  },
  {
    id: "dex", group: "stats",
    pt: { term: "dex", alias: ["dex"], def: "Unidade de distância em escala logarítmica: 1 dex = fator de 10; 0,3 dex ≈ fator de 2; 0,1 dex ≈ 26%. Um erro de 0,40 dex é um fator de 10^0,40 ≈ 2,5." },
    en: { term: "dex", alias: ["dex"], def: "A unit of distance on a log scale: 1 dex = a factor of 10; 0.3 dex ≈ a factor of 2; 0.1 dex ≈ 26%. An error of 0.40 dex is a factor of 10^0.40 ≈ 2.5." },
  },
  {
    id: "lei", group: "stats",
    pt: { term: "Lei de potência", alias: ["lei de potência", "reta única"], def: "Relação do tipo massa = k × raio^b. Em escala logarítmica vira uma reta: log M = a + b·log R. O expoente b diz quão rápido a massa cresce com o raio." },
    en: { term: "Power law", alias: ["single power law", "power law"], def: "A relation of the form mass = k × radius^b. On a log scale it becomes a straight line: log M = a + b·log R. The exponent b says how fast mass grows with radius." },
  },
  {
    id: "quebrada", group: "stats",
    pt: { term: "Lei de potência quebrada", alias: ["lei de potência quebrada", "pontos de quebra", "quebras"], def: "Lei de potência que muda de inclinação em pontos de quebra estimados pelos dados. Aqui são três trechos, um por tipo de planeta. É o modelo principal do trabalho." },
    en: { term: "Broken power law", alias: ["broken power law", "breakpoints"], def: "A power law that changes slope at breakpoints estimated from the data. Here there are three segments, one per planet type. It is the study's main model." },
  },
  {
    id: "r2", group: "stats",
    pt: { term: "R² (coeficiente de determinação)", alias: ["R²"], def: "Fração da variação explicada pelo modelo, de 0 a 1. Mede o ajuste nos dados usados para treinar, não o erro em planetas novos." },
    en: { term: "R² (coefficient of determination)", alias: ["R²"], def: "The share of variation the model explains, from 0 to 1. It measures fit on the training data, not error on new planets." },
  },
  {
    id: "rmse", group: "stats",
    pt: { term: "RMSE", alias: ["RMSE"], def: "Raiz do erro quadrático médio: a distância típica entre o valor previsto e o real, em dex. É a métrica usada para comparar os modelos." },
    en: { term: "RMSE", alias: ["RMSE"], def: "Root mean square error: the typical distance between predicted and actual values, in dex. It is the metric used to compare the models." },
  },
  {
    id: "fator", group: "stats",
    pt: { term: "Erro típico (fator)", alias: ["erro típico", "faixa típica"], def: "O RMSE convertido em multiplicação: fator = 10^RMSE. Um fator de 2,5 quer dizer que o valor real costuma ficar entre a previsão ÷ 2,5 e × 2,5 (cerca de 2 em cada 3 planetas)." },
    en: { term: "Typical error (factor)", alias: ["typical error", "typical range"], def: "RMSE turned into a multiplier: factor = 10^RMSE. A factor of 2.5 means the actual value usually lies between the prediction ÷ 2.5 and × 2.5 (about 2 in 3 planets)." },
  },
  {
    id: "mediano", group: "stats",
    pt: { term: "Erro mediano", alias: ["erro mediano"], def: "Metade dos planetas tem o valor real a menos dessa porcentagem do valor previsto; a outra metade erra mais." },
    en: { term: "Median error", alias: ["median error"], def: "Half of the planets have an actual value within this percentage of the prediction; the other half miss by more." },
  },
  {
    id: "cv", group: "stats",
    pt: { term: "Validação cruzada agrupada por estrela", alias: ["validação cruzada"], def: "Os planetas são divididos em 10 partes; cada parte é prevista por um modelo treinado nas outras 9. Planetas da mesma estrela ficam sempre juntos, para o modelo nunca ser testado num sistema que já viu." },
    en: { term: "Cross-validation grouped by star", alias: ["cross-validation"], def: "Planets are split into 10 parts; each part is predicted by a model trained on the other 9. Planets of the same star always stay together, so the model is never tested on a system it has seen." },
  },
  {
    id: "residuo", group: "stats",
    pt: { term: "Distância à curva (resíduo)", alias: ["distância à curva", "fogem da curva"], def: "Quanto o planeta real fica acima ou abaixo da curva do modelo, em dex. Acima: maior que o esperado, logo menos denso; abaixo: mais denso." },
    en: { term: "Distance from the curve (residual)", alias: ["distance from the curve"], def: "How far a real planet sits above or below the model's curve, in dex. Above: larger than expected, so less dense; below: denser." },
  },
  {
    id: "intrinseca", group: "stats",
    pt: { term: "Variabilidade intrínseca (diversidade)", alias: ["diversidade real", "diversidade dos planetas", "diversidade"], def: "A parte do erro que sobraria com medidas perfeitas: planetas do mesmo tamanho com composições diferentes. Nenhum modelo com os mesmos dados a elimina." },
    en: { term: "Intrinsic variability (diversity)", alias: ["real diversity", "planet diversity", "diversity"], def: "The part of the error that would remain with perfect measurements: planets of the same size with different compositions. No model using the same data removes it." },
  },
  {
    id: "instrumental", group: "stats",
    pt: { term: "Incerteza das medidas (instrumental)", alias: ["incerteza das medidas"], def: "A parte do erro que vem das barras de erro de massa e raio. Diminuiria com instrumentos melhores." },
    en: { term: "Measurement uncertainty (instrumental)", alias: ["measurement uncertainty"], def: "The part of the error that comes from the mass and radius error bars. It would shrink with better instruments." },
  },
  {
    id: "rf", group: "stats",
    pt: { term: "Floresta aleatória", alias: ["floresta aleatória"], def: "Modelo de aprendizado de máquina que treina 200 árvores de decisão em sorteios dos dados e tira a média. Não recebe fórmula nenhuma; aprende a forma da relação sozinho." },
    en: { term: "Random forest", alias: ["random forests", "random forest"], def: "A machine learning model that trains 200 decision trees on random draws of the data and averages them. It gets no formula; it learns the shape of the relation by itself." },
  },
  {
    id: "gb", group: "stats",
    pt: { term: "Gradient boosting", alias: ["Gradient boosting", "gradient boosting"], def: "Modelo de aprendizado de máquina que soma árvores pequenas em sequência, cada uma corrigindo o erro das anteriores." },
    en: { term: "Gradient boosting", alias: ["Gradient boosting", "gradient boosting"], def: "A machine learning model that adds small trees in sequence, each correcting the errors of the previous ones." },
  },
  {
    id: "pd", group: "stats",
    pt: { term: "Dependência parcial", alias: ["dependência parcial"], def: "A curva média que um modelo de árvores aprendeu: a previsão em função do raio (ou da massa), com as demais variáveis nos valores reais de cada planeta." },
    en: { term: "Partial dependence", alias: ["partial dependence"], def: "The average curve a tree model learned: the prediction as a function of radius (or mass), with the other variables at each planet's actual values." },
  },
  {
    id: "extrapolacao", group: "stats",
    pt: { term: "Extrapolação", alias: ["extrapolação"], def: "Prever fora da faixa em que o modelo tem dados. O resultado é muito menos confiável." },
    en: { term: "Extrapolation", alias: ["extrapolation"], def: "Predicting outside the range where the model has data. The result is much less reliable." },
  },
];

/** Colunas do catálogo usadas no trabalho (Apêndice B). */
export const COLUMNS: { col: string; pt: string; en: string; unit: string }[] = [
  { col: "pl_name", pt: "Nome do planeta", en: "Planet name", unit: "—" },
  { col: "hostname", pt: "Estrela hospedeira", en: "Host star", unit: "—" },
  { col: "discoverymethod", pt: "Método de descoberta", en: "Discovery method", unit: "—" },
  { col: "disc_year", pt: "Ano da descoberta", en: "Discovery year", unit: "ano / year" },
  { col: "pl_bmasse", pt: "Massa do planeta", en: "Planet mass", unit: "M⊕" },
  { col: "pl_bmasseerr1/2", pt: "Incertezas superior e inferior da massa", en: "Upper and lower mass uncertainty", unit: "M⊕" },
  { col: "pl_bmassprov", pt: "Tipo de medida da massa (massa, M sen i, calculada)", en: "Mass type (mass, M sin i, computed)", unit: "—" },
  { col: "pl_bmasse_reflink", pt: "Publicação de origem da massa (\"Calculated Value\" = calculada)", en: "Mass source (\"Calculated Value\" = computed)", unit: "—" },
  { col: "pl_rade", pt: "Raio do planeta", en: "Planet radius", unit: "R⊕" },
  { col: "pl_radeerr1/2", pt: "Incertezas superior e inferior do raio", en: "Upper and lower radius uncertainty", unit: "R⊕" },
  { col: "pl_rade_reflink", pt: "Publicação de origem do raio", en: "Radius source", unit: "—" },
  { col: "pl_insol", pt: "Insolação (luz recebida)", en: "Insolation (received light)", unit: "S⊕ (Terra = 1)" },
  { col: "pl_orbper", pt: "Período orbital", en: "Orbital period", unit: "dias / days" },
  { col: "st_met", pt: "Metalicidade da estrela [Fe/H]", en: "Stellar metallicity [Fe/H]", unit: "dex" },
  { col: "st_mass", pt: "Massa da estrela", en: "Stellar mass", unit: "M☉" },
  { col: "st_teff", pt: "Temperatura da estrela", en: "Stellar temperature", unit: "K" },
  { col: "sy_dist", pt: "Distância do sistema à Terra", en: "Distance to the system", unit: "pc" },
  { col: "pl_controv_flag", pt: "Parâmetros contestados na literatura", en: "Parameters disputed in the literature", unit: "0/1" },
];

export const termById = new Map(TERMS.map((t) => [t.id, t]));
