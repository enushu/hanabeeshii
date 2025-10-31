/* Global nav toggle + active link + simple form + Chart setup for Lectures */

/* ---------- NAV: toggle & active link ---------- */
const menuToggle = document.querySelectorAll('.menu-toggle');
const navLinks = document.querySelectorAll('.nav-links');

menuToggle.forEach(btn => {
  btn.addEventListener('click', () => {
    navLinks.forEach(nav => nav.classList.toggle('active'));
  });
});

// Highlight active link based on filename
(function highlightActiveLink(){
  const links = document.querySelectorAll('a[data-link]');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if(href === path) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
})();

/* ---------- Smooth scroll for internal anchors ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    // close mobile nav
    document.querySelectorAll('.nav-links').forEach(n => n.classList.remove('active'));
  });
});

/* ---------- Contact form handling (demo) ---------- */
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = contactForm.querySelector('input[name="name"]').value || 'Friend';
    const email = contactForm.querySelector('input[name="email"]').value || '';
    // simple validation
    if(!email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }
    const status = document.getElementById('formStatus');
    if(status) status.textContent = `Thanks, ${name}! Your message has been received (demo).`;
    alert(`💜 Message sent! Thank you, ${name}.`);
    contactForm.reset();
  });
}

/* ---------- Charts (only on lectures page) ---------- */
if(document.getElementById('barChart')) {
  // Bar Chart
  const barCtx = document.getElementById('barChart').getContext('2d');
  new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: ['Docs', 'Manuals', 'Reports', 'Letters', 'Charts'],
      datasets: [{
        label: 'Example Count',
        data: [12, 20, 8, 5, 10],
        backgroundColor: '#9c7bd1',
        borderRadius: 6
      }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: { x: { ticks: { color: '#5e368e' }}, y: { beginAtZero:true, ticks: { color: '#5e368e' }}}
    }
  });

  // Line Chart
  const lineCtx = document.getElementById('lineChart').getContext('2d');
  new Chart(lineCtx, {
    type: 'line',
    data: {
      labels: ['Week1','Week2','Week3','Week4'],
      datasets: [{
        label: 'Sample Visits',
        data: [45, 60, 75, 68],
        borderColor: '#d1c4e9',
        backgroundColor: 'rgba(209,196,233,0.25)',
        fill: true,
        tension: 0.35
      }]
    },
    options: { plugins: { legend:{ display:false }}, scales:{ x:{ ticks:{ color:'#5e368e'}}, y:{ ticks:{ color:'#5e368e'}}}}
  });

  // Pie Chart
  const pieCtx = document.getElementById('pieChart').getContext('2d');
  new Chart(pieCtx, {
    type: 'pie',
    data: {
      labels: ['Clarity','Brevity','Accuracy'],
      datasets: [{
        data: [45, 30, 25],
        backgroundColor: ['#d1c4e9','#b39ddb','#9575cd']
      }]
    },
    options: { plugins: { legend: { position: 'bottom', labels: { color: '#5e368e' } } } }
  });
}
