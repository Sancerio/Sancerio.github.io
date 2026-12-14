// An illustrative two-group fit, followed by the frozen November model.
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

  // Precomputed features around the public Marina Bay pin, with zero frame age.
  const model = {
    "frames": [
      {
        "i": 6,
        "inputs": [
          0.6723502278327942,
          0.43792787194252014,
          0.0,
          0.30588236451148987,
          0.784501314163208,
          0.6773260831832886,
          0.23392871022224426,
          0.6470588445663452,
          0.5650026798248291,
          0.4683714807033539,
          0.18932174146175385,
          0.9019607901573181,
          -0.4226182699203491,
          -0.9063078165054321,
          -0.03778935968875885,
          -0.05324434116482735,
          -0.020730381831526756,
          -0.05304700508713722,
          0.2794511020183563,
          0.7671252489089966,
          0.6396021246910095,
          0.6959705352783203,
          0.5870870351791382,
          0.3513641953468323,
          0.1807015836238861,
          0.06152909994125366,
          0.6959705352783203,
          0.5340002179145813,
          0.41937577724456787
        ]
      },
      {
        "i": 7,
        "inputs": [
          0.6193235516548157,
          0.3412306606769562,
          0.0,
          0.30588236451148987,
          0.718673586845398,
          0.5910375118255615,
          0.11616046726703644,
          0.5058823823928833,
          0.5605294108390808,
          0.43863412737846375,
          0.1414891481399536,
          0.9019607901573181,
          -0.44228869676589966,
          -0.8968727588653564,
          -0.1153840497136116,
          -0.13438434898853302,
          -0.02948579005897045,
          -0.07630686461925507,
          0.2794511020183563,
          0.714918315410614,
          0.5877538323402405,
          0.6817945241928101,
          0.540848433971405,
          0.31426969170570374,
          0.15649215877056122,
          0.07354134321212769,
          0.6817945241928101,
          0.47186464071273804,
          0.3924499750137329
        ]
      },
      {
        "i": 8,
        "inputs": [
          0.4896182417869568,
          0.21896393597126007,
          0.0,
          0.24705882370471954,
          0.6415171027183533,
          0.4702546298503876,
          0.0,
          0.41960784792900085,
          0.5377167463302612,
          0.4169163405895233,
          0.15249857306480408,
          0.9450980424880981,
          -0.4617486000061035,
          -0.8870108127593994,
          -0.1752854287624359,
          -0.26031577587127686,
          -0.04122316837310791,
          -0.08791527152061462,
          0.07787952572107315,
          0.6704495549201965,
          0.4670993685722351,
          0.5519850254058838,
          0.5602256655693054,
          0.5132002234458923,
          0.44446712732315063,
          0.4094608426094055,
          0.5602256655693054,
          0.375,
          0.49107304215431213
        ]
      },
      {
        "i": 9,
        "inputs": [
          0.37011659145355225,
          0.0,
          0.0,
          0.16078431904315948,
          0.5420821905136108,
          0.36630985140800476,
          0.0,
          0.364705890417099,
          0.5060175061225891,
          0.3875613212585449,
          0.18932174146175385,
          0.7764706015586853,
          -0.4809887707233429,
          -0.8767267465591431,
          -0.24241912364959717,
          -0.3110162317752838,
          -0.058985162526369095,
          -0.08081015944480896,
          0.47363412380218506,
          0.6681705117225647,
          0.3302891254425049,
          0.3125,
          0.0,
          0.03703703731298447,
          0.1399708390235901,
          0.2829191982746124,
          0.3302891254425049,
          0.16112101078033447,
          0.1837860345840454
        ]
      }
    ],
    "weights": [
      0.22589214683965983,
      0.8624419608147907,
      0.8706261579522738,
      0.04350686075243586,
      1.5917287582919668,
      -0.41512211329080406,
      0.8133444830633398,
      -0.07934317973854632,
      3.47435339139132,
      -2.704460388088893,
      2.0047918841191876,
      1.135553968265352,
      -0.312732423333282,
      -0.18390003842033206,
      -0.633788683610404,
      1.1876765474199562,
      0.923660479274082,
      2.8823438334032216,
      -0.3594469413119684,
      1.0857714083856043,
      -0.012620405666218814,
      0.28005276964754816,
      0.26775885133045074,
      0.4001676704992884,
      0.04462844685298497,
      0.21312693966342153,
      0.5588033647318703,
      0.8803961005206664,
      0.19885243857518387
    ],
    "intercept": -5.03548911280745
  };
  const labels = [2, 6, 15].flatMap(km =>
    ['Wet', 'Moderate+', 'Heavy', 'Peak intensity'].map(s => s + ' · ' + km + ' km')
  ).concat(['Hour (sine)', 'Hour (cosine)', 'Wet change · 6 km', 'Moderate+ change · 6 km',
    'Wet change · 15 km', 'Moderate+ change · 15 km', 'Speed (km/min)', 'Match quality',
    'Path now', 'Path +10 min', 'Path +20 min', 'Path +30 min', 'Path +45 min', 'Path +60 min',
    'Path maximum', 'Path moderate+ max', 'Path average']);

  const point = score => [188.5 + 36.875 * score, 137 - 124 * logistic(score)];
  const line = Array.from({length: 161}, (_, k) => point(-4 + k/20).join(' '));
  el('s-curve').setAttribute('d', 'M' + line.join(' L'));
  const times = [...document.querySelectorAll('#model-replay [data-frame]')];
  function replay(index) {
    const {inputs, i} = model.frames[index];
    const contributions = inputs.map((v,j) => v * model.weights[j]);
    const sum = (start, end) => contributions.slice(start, end).reduce((a,b) => a+b, 0);
    const score = model.intercept + sum(0,29);
    times.forEach((button,j) => button.setAttribute('aria-pressed',String(j===index)));
    el('bay-frame').src = data[i].img;
    el('bay-reading').textContent = data[i].time + ' SGT · Rain covers ' + pct(inputs[4] ** 2) + ' of the 6 km circle.';
    el('local-term').textContent = signed(sum(0,12));
    el('time-term').textContent = signed(sum(12,14));
    el('motion-term').textContent = signed(sum(14,20));
    el('path-term').textContent = signed(sum(20,29));
    el('sum-term').textContent = el('curve-score').textContent = signed(score);
    el('curve-prob').textContent = pct(logistic(score));
    const [x,y] = point(score);
    el('guides').setAttribute('d', 'M41 '+y+' H'+x+' V137');
    el('prediction-point').setAttribute('cx',x);
    el('prediction-point').setAttribute('cy',y);
    el('curve').setAttribute('aria-label', 'Score '+signed(score)+' maps to a '+pct(logistic(score))+' chance of rain');
    const rows = labels.map((label,j) => {
      const row = document.createElement('tr');
      [label, inputs[j].toFixed(3), signed(model.weights[j],3), signed(contributions[j],3)].forEach((text,k) => {
        const cell = document.createElement(k === 0 ? 'th' : 'td');
        if (!k) cell.scope = 'row';
        cell.textContent = text;
        row.append(cell);
      });
      return row;
    });
    el('term-rows').replaceChildren(...rows);
  }
  times.forEach((button,index) => button.onclick = () => replay(index));
  replay(0);
})();
