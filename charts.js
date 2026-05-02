document.addEventListener('DOMContentLoaded', () => {

  const GREEN  = '#1a7a4a';
  const NAVY   = '#0d1f3c';
  const TEAL   = '#0e9f6e';
  const AMBER  = '#d4a843';
  const GREENS = ['#1a7a4a','#22a063','#34c47a','#6edda8','#a8efd0','#d0f7e6'];

  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = '#4b5563';

  /* ─────────────────────────────────────────
     1. WASTE COMPOSITION — 3 grouped bars
  ───────────────────────────────────────── */
  new Chart(document.getElementById('wasteChart'), {
    type: 'bar',
    data: {
      labels: ['Plastics','Organic','Paper','Glass','Metals','Others'],
      datasets: [
        {
          label: 'Yukthasree (Study 1)',
          data: [42, 35, 13, 4, 3, 3],
          backgroundColor: GREEN,
          borderRadius: 3
        },
        {
          label: 'Mugdha (Study 2)',
          data: [38, 37, 12, 5, 4, 4],
          backgroundColor: AMBER,
          borderRadius: 3
        },
        {
          label: 'Karthik (Study 3)',
          data: [45, 33, 12, 4, 4, 2],
          backgroundColor: NAVY,
          borderRadius: 3
        }
      ]
    },
    options: {
      plugins: { legend: { position: 'top' } },
      scales: {
        y: {
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: { callback: v => v + '%' },
          max: 55
        },
        x: { grid: { display: false } }
      }
    }
  });

  /* ─────────────────────────────────────────
     2. PLASTIC POLYMER BREAKDOWN — 3 doughnuts
     (one canvas per study, rendered separately)
  ───────────────────────────────────────── */
  const plasticStudies = [
    {
      id: 'plasticChart1',
      label: 'Study 1 — Yukthasree',
      data:   [45, 28, 15, 8, 4],
      labels: ['PET','HDPE','LDPE','PP','Others'],
      colors: ['#1a7a4a','#22a063','#34c47a','#6edda8','#c8f5e2']
    },
    {
      id: 'plasticChart2',
      label: 'Study 2 — Mugdha',
      data:   [35, 40, 15, 10],
      labels: ['PET','LDPE','PP','Others'],
      colors: ['#d4a843','#e8c46a','#f0d898','#f8efd0']
    },
    {
      id: 'plasticChart3',
      label: 'Study 3 — Karthik',
      data:   [50, 25, 15, 10],
      labels: ['PET','PS','HDPE','Others'],
      colors: ['#0d1f3c','#1a3560','#2a5298','#6b8ec7']
    }
  ];

  plasticStudies.forEach(s => {
    const el = document.getElementById(s.id);
    if (!el) return;
    new Chart(el, {
      type: 'doughnut',
      data: {
        labels: s.labels,
        datasets: [{
          data: s.data,
          backgroundColor: s.colors,
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        cutout: '60%',
        plugins: {
          title: { display: true, text: s.label, font: { size: 12, weight: '700' }, padding: { bottom: 8 } },
          legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } },
          tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed}%` } }
        }
      }
    });
  });

  /* ─────────────────────────────────────────
     3. SURVEY COMPARISON — grouped bars
  ───────────────────────────────────────── */
  new Chart(document.getElementById('surveyChart'), {
    type: 'bar',
    data: {
      labels: ['Buy packaged\ngoods daily','Segregate\nwaste','Support eco\nalternatives','Aware of\nresin codes'],
      datasets: [
        {
          label: 'Yukthasree (N=100)',
          data: [68, 32, 79, 22],
          backgroundColor: GREEN,
          borderRadius: 3
        },
        {
          label: 'Mugdha (N=120)',
          data: [72, 28, 74, 18],
          backgroundColor: AMBER,
          borderRadius: 3
        },
        {
          label: 'Karthik (N=110)',
          data: [65, 35, 85, 25],
          backgroundColor: NAVY,
          borderRadius: 3
        }
      ]
    },
    options: {
      plugins: { legend: { position: 'top' } },
      scales: {
        y: {
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: { callback: v => v + '%' },
          max: 100
        },
        x: { grid: { display: false } }
      }
    }
  });

  /* ─────────────────────────────────────────
     4. WEEKLY WASTE TREND — 3 lines
  ───────────────────────────────────────── */
  new Chart(document.getElementById('trendChart'), {
    type: 'line',
    data: {
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets: [
        {
          label: 'Yukthasree (Study 1)',
          data: [128, 135, 140, 145, 142, 155, 158],
          borderColor: GREEN,
          backgroundColor: 'rgba(26,122,74,0.08)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: GREEN,
          pointRadius: 5
        },
        {
          label: 'Mugdha (Study 2)',
          data: [118, 122, 130, 128, 135, 158, 160],
          borderColor: AMBER,
          backgroundColor: 'rgba(212,168,67,0.08)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: AMBER,
          pointRadius: 5
        },
        {
          label: 'Karthik (Study 3)',
          data: [135, 142, 148, 155, 148, 150, 158],
          borderColor: NAVY,
          backgroundColor: 'rgba(13,31,60,0.06)',
          tension: 0.4,
          fill: true,
          pointBackgroundColor: NAVY,
          pointRadius: 5
        }
      ]
    },
    options: {
      plugins: { legend: { position: 'top' } },
      scales: {
        y: {
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: { callback: v => v + ' kg' }
        },
        x: { grid: { display: false } }
      }
    }
  });

});
