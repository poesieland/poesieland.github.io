import { addPieChart } from '../add-chart.js'
(async function () {
  const data = [
    { label: 'Au contact', value: 1, color: 'rgba(232, 132, 77, 1)' },
    { label: 'Félinement vôtre', value: 1, color: 'rgba(161, 86, 28, 1)' },
    { label: 'Hiver', value: 1, color: 'rgba(27, 79, 8, 1)' },
  ];
  addPieChart('season37Pie', [data], { plugins: { title: { display: true, text: 'Pansensorielle (37) novembre 2026' } } });
})();
