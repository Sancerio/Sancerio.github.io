// An illustrative two-group fit, followed by the rule the dashboard uses.
(() => {
  const el = id => document.getElementById(id);
  const logistic = score => 1 / (1 + Math.exp(-score));
  const pct = value => Math.round(value * 100) + '%';
  const signed = (value, digits = 2) =>
    (value < 0 ? '−' : '+') + Math.abs(value).toFixed(digits);

  const slider = el('learn-weight');
  const bestWeight = Math.round(200 * Math.log(8 / 2));
  function illustrate() {
    const weight = Number(slider.value) / 100;
    const p = logistic(weight / 2);
    el('weight-label').textContent = weight.toFixed(2);
    el('wet-est').textContent = pct(p);
    el('dry-est').textContent = pct(1 - p);
    slider.setAttribute('aria-valuetext', 'Weight ' + weight.toFixed(2) + ', clear ' + pct(1-p) + ', rain nearby ' + pct(p));
    el('fit-note').textContent = weight === 0
      ? 'At zero both groups get the same forecast. Move the slider to separate them.'
      : Number(slider.value) === bestWeight
        ? 'Best fit. The forecasts now match the two groups. Try moving further right.'
        : p > .8 ? 'Too confident. Two of the ten clear afternoons still turned wet.'
        : 'The forecasts are still too close together. Increase the weight a little.';
  }
  slider.addEventListener('input', illustrate);
  el('fit-btn').onclick = () => {slider.value = bestWeight; illustrate()};
  el('reset-fit').onclick = () => {slider.value = 0; illustrate()};
  illustrate();

  // The rule on the dashboard, from native_backend/rain_chance.py.
  const START = -1.03, RADAR = 0.67, WET = 1.84;
  const logOdds = pct => { const p = Math.min(.99, Math.max(.01, pct / 100)); return Math.log(p / (1 - p)); };
  const point = score => [188.5 + 36.875 * Math.max(-4, Math.min(4, score)), 137 - 124 * logistic(score)];
  el('s-curve').setAttribute('d', 'M' + Array.from({length: 161}, (_, k) => point(-4 + k/20).join(' ')).join(' L'));
  function rule() {
    const radar = Number(el('rule-radar').value), model = Number(el('rule-model').value);
    const wet = el('rule-wet').checked ? WET : 0;
    const score = START + RADAR * logOdds(radar) + wet;
    el('rule-radar-value').textContent = radar + '%';
    el('rule-model-value').textContent = model + '%';
    el('rule-old').textContent = Math.round((7 * radar + 3 * model) / 10) + '%';
    el('rule-new').textContent = pct(logistic(score));
    el('radar-sum').textContent = 'Radar, 0.67 × ' + signed(logOdds(radar));
    el('radar-term').textContent = signed(RADAR * logOdds(radar));
    el('wet-term').textContent = signed(wet);
    el('rule-score').textContent = signed(score);
    const [x, y] = point(score);
    el('guides').setAttribute('d', 'M41 ' + y + ' H' + x + ' V137');
    el('prediction-point').setAttribute('cx', x);
    el('prediction-point').setAttribute('cy', y);
    el('curve').setAttribute('aria-label', 'A score of ' + signed(score) + ' gives a ' + pct(logistic(score)) + ' chance of rain');
  }
  ['rule-radar', 'rule-model', 'rule-wet'].forEach(id => el(id).addEventListener('input', rule));
  rule();
})();
