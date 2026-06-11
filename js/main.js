// ── PARTICLES ──────────────────────────────────────────
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '34,211,238' : '167,139,250';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const count = Math.min(Math.floor((canvas.width * canvas.height) / 8000), 120);
  for (let i = 0; i < count; i++) particles.push(new Particle());
}
initParticles();
window.addEventListener('resize', initParticles);

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });

  // Draw connections
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(34,211,238,${0.08 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── TYPED EFFECT ────────────────────────────────────────
const roles = [
  'Full Stack Developer',
  'AI/ML Enthusiast',
  'Problem Solver',
  'CSE Student @ CIT',
  'Open Source Lover'
];
let roleIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function typeEffect() {
  const current = roles[roleIndex];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) { deleting = true; setTimeout(typeEffect, 1800); return; }
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(typeEffect, deleting ? 60 : 100);
}
typeEffect();

// ── SCROLL REVEAL ───────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── ACTIVE NAV ──────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => navObserver.observe(s));

// ── NAVBAR SCROLL STYLE ─────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,0.4)' : 'none';
});

// ── SCROLL TO TOP ───────────────────────────────────────
const scrollTopBtn = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
});
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── HAMBURGER ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
hamburger.addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));

// ── PROJECT CARD TILT ───────────────────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)';
  });
});

// ── SMOOTH SCROLL ───────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// ── CONTACT FORM ────────────────────────────────────────
document.getElementById('contact-form').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.textContent;
  
  const accessKeyInput = e.target.querySelector('input[name="access_key"]');
  if (!accessKeyInput || accessKeyInput.value === 'YOUR_ACCESS_KEY_HERE') {
    btn.textContent = '⚠️ Set Access Key!';
    setTimeout(() => { btn.textContent = original; }, 4000);
    alert('To receive form submissions in your inbox, please get a free access key from web3forms.com and paste it in the value attribute of the <input name="access_key"> tag in index.html!');
    return;
  }
  
  btn.textContent = 'Sending...';
  btn.disabled = true;
  
  const formData = new FormData(e.target);
  
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    });
    const result = await response.json();
    if (result.success) {
      btn.textContent = '✅ Message Sent!';
      e.target.reset();
    } else {
      btn.textContent = '❌ Error. Try again.';
    }
  } catch (err) {
    btn.textContent = '❌ Connection Error';
  }
  
  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
  }, 4000);
});

// ── LEETCODE STATS FETCH ────────────────────────────────
async function fetchLeetCodeStats() {
  const username = 'jaiakash_347';
  
  // Element selectors
  const ratingValEl = document.getElementById('lc-rating-val');
  const contestRankEl = document.getElementById('lc-contest-rank');
  const attendedValEl = document.getElementById('lc-attended-val');
  const topPercentEl = document.getElementById('lc-top-percent');
  const chartPath = document.getElementById('lc-chart-path');
  const chartFill = document.getElementById('lc-chart-fill');
  
  const solvedCountEl = document.getElementById('lc-solved-count');
  const totalQuestionsEl = document.getElementById('lc-total-questions');
  const easySolvedEl = document.getElementById('lc-easy-solved');
  const easyTotalEl = document.getElementById('lc-easy-total');
  const easyFill = document.getElementById('lc-easy-fill');
  const mediumSolvedEl = document.getElementById('lc-medium-solved');
  const mediumTotalEl = document.getElementById('lc-medium-total');
  const mediumFill = document.getElementById('lc-medium-fill');
  const hardSolvedEl = document.getElementById('lc-hard-solved');
  const hardTotalEl = document.getElementById('lc-hard-total');
  const hardFill = document.getElementById('lc-hard-fill');
  const progressBar = document.getElementById('lc-progress-bar');
  
  const badgesCountEl = document.getElementById('lc-badges-count');
  const badgesListEl = document.getElementById('lc-badges-list');
  const recentBadgeEl = document.getElementById('lc-recent-badge');
  
  const yearSubmissionsTitle = document.getElementById('lc-year-submissions-title');
  const activeDaysEl = document.getElementById('lc-active-days');
  const maxStreakEl = document.getElementById('lc-max-streak');
  const heatmapMonthsEl = document.getElementById('lc-heatmap-months');
  const heatmapGridEl = document.getElementById('lc-heatmap-grid');

  if (!solvedCountEl) return;

  // Render static fallbacks first (instant loading before network completes)
  renderFallbackStats();

  try {
    const [profileRes, contestRes, badgesRes] = await Promise.all([
      fetch(`https://alfa-leetcode-api.onrender.com/userProfile/${username}`),
      fetch(`https://alfa-leetcode-api.onrender.com/${username}/contest`),
      fetch(`https://alfa-leetcode-api.onrender.com/${username}/badges`)
    ]);

    const profileData = await profileRes.json();
    const contestData = await contestRes.json();
    const badgesData = await badgesRes.json();

    // 1. SOLVED PROBLEM CARD
    if (profileData && profileData.totalSolved !== undefined) {
      const solved = profileData.totalSolved;
      const totalQ = profileData.totalQuestions;
      solvedCountEl.textContent = solved;
      totalQuestionsEl.textContent = totalQ;
      
      easySolvedEl.textContent = profileData.easySolved;
      easyTotalEl.textContent = profileData.totalEasy;
      easyFill.style.width = `${(profileData.easySolved / profileData.totalEasy) * 100}%`;
      
      mediumSolvedEl.textContent = profileData.mediumSolved;
      mediumTotalEl.textContent = profileData.totalMedium;
      mediumFill.style.width = `${(profileData.mediumSolved / profileData.totalMedium) * 100}%`;
      
      hardSolvedEl.textContent = profileData.hardSolved;
      hardTotalEl.textContent = profileData.totalHard;
      hardFill.style.width = `${(profileData.hardSolved / profileData.totalHard) * 100}%`;

      // Circular ring offset (circumference = 289)
      const pct = solved / totalQ;
      progressBar.style.strokeDashoffset = 289 - (pct * 289);
    }

    // 2. CONTEST CARD
    if (contestData && contestData.contestRating !== undefined) {
      ratingValEl.textContent = Math.round(contestData.contestRating).toLocaleString();
      contestRankEl.innerHTML = `${contestData.contestGlobalRanking.toLocaleString()} <small>/ ${contestData.totalParticipants.toLocaleString()}</small>`;
      attendedValEl.textContent = contestData.contestAttend;
      topPercentEl.textContent = `${contestData.contestTopPercentage}%`;

      // Render line chart
      if (contestData.contestParticipation && contestData.contestParticipation.length > 0) {
        const attendedContests = contestData.contestParticipation.filter(c => c.attended && c.rating);
        if (attendedContests.length > 1) {
          const ratings = attendedContests.map(c => c.rating);
          const minRating = Math.min(...ratings) - 50;
          const maxRating = Math.max(...ratings) + 50;
          const ratingRange = maxRating - minRating;

          let pathD = '';
          let fillD = 'M 0 100 ';
          const width = 320;
          const height = 100;

          attendedContests.forEach((c, idx) => {
            const x = (idx / (attendedContests.length - 1)) * width;
            const y = height - ((c.rating - minRating) / ratingRange) * height;
            if (idx === 0) {
              pathD += `M ${x} ${y} `;
            } else {
              // Smooth bezier curves
              const prevX = ((idx - 1) / (attendedContests.length - 1)) * width;
              const prevY = height - ((ratings[idx - 1] - minRating) / ratingRange) * height;
              const cpX1 = prevX + (x - prevX) / 2;
              const cpY1 = prevY;
              const cpX2 = prevX + (x - prevX) / 2;
              const cpY2 = y;
              pathD += `C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y} `;
            }
            fillD += `L ${x} ${y} `;
          });

          fillD += `L ${width} 100 Z`;
          chartPath.setAttribute('d', pathD);
          chartFill.setAttribute('d', fillD);
        }
      }
    }

    // 3. BADGES CARD
    if (badgesData && badgesData.badgesCount !== undefined) {
      badgesCountEl.textContent = badgesData.badgesCount;
      recentBadgeEl.textContent = badgesData.activeBadge ? badgesData.activeBadge.displayName : (badgesData.badges[0] ? badgesData.badges[0].displayName : '-');
      
      // Populate list
      if (badgesData.badges && badgesData.badges.length > 0) {
        badgesListEl.innerHTML = '';
        badgesData.badges.slice(0, 5).forEach(b => {
          const img = document.createElement('img');
          img.src = b.icon.startsWith('http') ? b.icon : `https://leetcode.com${b.icon}`;
          img.alt = b.displayName;
          img.className = 'lc-badge-img';
          img.title = b.displayName;
          badgesListEl.appendChild(img);
        });
      }
    }

    // 4. HEATMAP CALENDAR
    if (profileData && profileData.submissionCalendar) {
      renderCalendar(profileData.submissionCalendar);
    }

  } catch (error) {
    console.error('Error fetching LeetCode API details:', error);
    // Fallbacks are already rendered at start
  }

  function renderFallbackStats() {
    // Solved
    solvedCountEl.textContent = '647';
    totalQuestionsEl.textContent = '3,958';
    easySolvedEl.textContent = '304';
    easyTotalEl.textContent = '949';
    easyFill.style.width = '32%';
    mediumSolvedEl.textContent = '318';
    mediumTotalEl.textContent = '2,067';
    mediumFill.style.width = '15.4%';
    hardSolvedEl.textContent = '25';
    hardTotalEl.textContent = '942';
    hardFill.style.width = '2.7%';
    progressBar.style.strokeDashoffset = 289 - (0.163 * 289);

    // Contest
    ratingValEl.textContent = '1,621';
    contestRankEl.innerHTML = '181,607 <small>/ 874,367</small>';
    attendedValEl.textContent = '38';
    topPercentEl.textContent = '21.1%';

    // Draw static chart path for fallback
    chartPath.setAttribute('d', 'M 0 90 C 40 85, 80 95, 120 70 C 160 45, 200 35, 240 25 C 280 20, 300 15, 320 10');
    chartFill.setAttribute('d', 'M 0 90 C 40 85, 80 95, 120 70 C 160 45, 200 35, 240 25 C 280 20, 300 15, 320 10 L 320 100 L 0 100 Z');

    // Badges
    badgesCountEl.textContent = '5';
    recentBadgeEl.textContent = '100 Days Badge 2026';
    badgesListEl.innerHTML = `
      <img class="lc-badge-img" src="https://assets.leetcode.com/static_assets/others/100_1080_1080.png" title="100 Days Badge 2026" />
      <img class="lc-badge-img" src="https://assets.leetcode.com/static_assets/others/50_1080_1080.png" title="50 Days Badge 2026" />
      <img class="lc-badge-img" src="https://assets.leetcode.com/static_assets/others/lg25100.png" title="100 Days Badge 2025" />
      <img class="lc-badge-img" src="https://assets.leetcode.com/static_assets/others/lg2550.png" title="50 Days Badge 2025" />
      <img class="lc-badge-img" src="https://assets.leetcode.com/static_assets/marketing/2024-50-lg.png" title="50 Days Badge 2024" />
    `;

    // Calendar
    yearSubmissionsTitle.textContent = '906 submissions in the past year';
    activeDaysEl.textContent = '218';
    maxStreakEl.textContent = '92';

    // Mock Calendar Grid for Fallback
    renderCalendar(null);
  }

  function renderCalendar(calendarData) {
    heatmapGridEl.innerHTML = '';
    heatmapMonthsEl.innerHTML = '';

    const today = new Date();
    const startDate = new Date();
    startDate.setFullYear(today.getFullYear() - 1);
    
    // Adjust startDate to start on Sunday/Monday to align column grids
    const dayOfWeek = startDate.getDay();
    startDate.setDate(startDate.getDate() - dayOfWeek);

    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    let lastMonth = -1;

    // Loop over 371 days (53 columns x 7 rows)
    for (let i = 0; i < 371; i++) {
      const currentDay = new Date(startDate);
      currentDay.setDate(startDate.getDate() + i);
      
      const timeSecs = Math.floor(currentDay.getTime() / 1000);
      let count = 0;

      if (calendarData) {
        // Find if this date matches any timestamps in calendarData
        // calendarData timestamp keys are normally floor to day start (00:00:00 UTC)
        // Let's matching within a window of a day
        const dateString = currentDay.toISOString().split('T')[0];
        for (const [timestamp, val] of Object.entries(calendarData)) {
          const tsDate = new Date(parseInt(timestamp) * 1000).toISOString().split('T')[0];
          if (tsDate === dateString) {
            count = val;
            break;
          }
        }
      } else {
        // Fallback random mock data generator matching ~906 submissions total
        if (Math.random() < 0.6) {
          count = Math.floor(Math.random() * 5);
        }
      }

      const square = document.createElement('div');
      square.className = 'lc-square';
      
      // Assign levels
      if (count === 0) square.classList.add('lvl-0');
      else if (count <= 2) square.classList.add('lvl-1');
      else if (count <= 5) square.classList.add('lvl-2');
      else if (count <= 9) square.classList.add('lvl-3');
      else square.classList.add('lvl-4');

      const dateStr = currentDay.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      square.title = `${count} submissions on ${dateStr}`;
      heatmapGridEl.appendChild(square);

      // Render month headers
      if (currentDay.getDay() === 0 && currentDay.getMonth() !== lastMonth) {
        lastMonth = currentDay.getMonth();
        const monthLbl = document.createElement('span');
        monthLbl.className = 'heatmap-month-lbl';
        monthLbl.textContent = months[lastMonth];
        heatmapMonthsEl.appendChild(monthLbl);
      }
    }
  }
}
document.addEventListener('DOMContentLoaded', fetchLeetCodeStats);

