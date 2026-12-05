import { addBarChart } from '../add-chart.js'
(async function () {
  const data = [
    { label: '6', value: 4 },
    { label: '8', value: 3 },
  ];
    addBarChart('season37VerseLengthBar', ['Poèmes'], [data], {scales: { y: { ticks: { stepSize: 1 } } }});
})();
