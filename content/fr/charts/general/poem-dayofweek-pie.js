import { addPieChart } from '../add-chart.js'
(async function () {
  const data = [
    { label: 'Lundi', value: 245, color: 'rgba(72, 149, 239, 0.3)' },
    { label: 'Mardi', value: 251, color: 'rgba(72, 149, 239, 0.4)' },
    { label: 'Mercredi', value: 247, color: 'rgba(72, 149, 239, 0.5)' },
    { label: 'Jeudi', value: 213, color: 'rgba(72, 149, 239, 0.6)' },
    { label: 'Vendredi', value: 240, color: 'rgba(72, 149, 239, 0.7)' },
    { label: 'Samedi', value: 307, color: 'rgba(72, 149, 239, 0.8)' },
    { label: 'Dimanche', value: 343, color: 'rgba(72, 149, 239, 0.9)' },
  ];
  addPieChart('poemDayOfWeekPie', [data], { plugins: { title: { display: true, text: 'Par jour de la semaine' } } });
})();
