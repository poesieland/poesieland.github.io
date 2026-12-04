import { addPieChart } from '../add-chart.js'
(async function () {
  const data = [
    { label: 'Enfance et adolescence', value: 1, color: 'rgba(217, 185, 240, 1)' },
    { label: 'Temps', value: 1, color: 'rgba(128, 80, 178, 1)' },
    { label: 'Condition humaine', value: 1, color: 'rgba(110, 66, 158, 1)' },
    { label: 'Félinement vôtre', value: 1, color: 'rgba(161, 86, 28, 1)' },
    { label: 'Hiver', value: 1, color: 'rgba(27, 79, 8, 1)' },
  ];
  addPieChart('season37Pie', [data], { plugins: { title: { display: true, text: 'Pansensorielle (37) novembre 2026' } } });
})();
