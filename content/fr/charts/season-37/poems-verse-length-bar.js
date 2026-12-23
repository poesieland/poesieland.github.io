import { addBarChart } from '../add-chart.js'
(async function () {
  const data = [
    { label: '4', value: 4 },
    { label: '5', value: 2 },
    { label: '6', value: 16 },
    { label: '7', value: 1 },
    { label: '8', value: 8 },
    { label: '12', value: 1 },
    { label: '5, 7, 5', value: 1, color: 'rgba(72, 149, 239, 1)' },
  ];
    addBarChart('season37VerseLengthBar', ['Poèmes'], [data], {scales: { y: { ticks: { stepSize: 1 } } }});
})();
