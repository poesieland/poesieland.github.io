import { addBarChart } from '../add-chart.js'
(async function () {
  const data = [
    { label: 'Moins d\'un jour', value: 15, color: 'rgba(72, 149, 239, 1)' },
    { label: 'Un jour', value: 23, color: 'rgba(72, 149, 239, 0.9)' },
    { label: '2j', value: 9, color: 'rgba(72, 149, 239, 0.7)' },
    { label: '3j', value: 1, color: 'rgba(72, 149, 239, 0.7)' },
    { label: '4j', value: 1, color: 'rgba(72, 149, 239, 0.7)' },
    { label: '13j', value: 1, color: 'rgba(72, 149, 239, 0.5)' },
  ];
    addBarChart('season36PoemIntervalBar', ['Fréquence'], [data], {scales: { y: { ticks: { stepSize: 1 } } }});
})();
