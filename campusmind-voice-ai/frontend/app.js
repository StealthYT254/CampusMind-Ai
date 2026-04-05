/* ═══════════════════════════════════════════════════════════ */
/* CampusMind App — app.js                                    */
/* ═══════════════════════════════════════════════════════════ */

// ─── Date / Greeting ───────────────────────────────────────
(function initGreeting() {
  const now = new Date();
  const h = now.getHours();
  const tod = document.getElementById('timeOfDay');
  if (tod) {
    if (h < 12) tod.textContent = 'Morning';
    else if (h < 17) tod.textContent = 'Afternoon';
    else tod.textContent = 'Evening';
  }
  const chip = document.getElementById('dateChip');
  if (chip) {
    chip.textContent = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  }
})();

// ─── Navigation ────────────────────────────────────────────
const views = document.querySelectorAll('.view');
const navTabs = document.querySelectorAll('.nav-tab');

function navigateTo(id) {
  views.forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + id);
  if (target) {
    target.classList.add('active');
    document.getElementById('appMain').scrollTop = 0;
  }
  navTabs.forEach(t => {
    t.classList.toggle('active', t.dataset.nav === id);
  });
  if (id === 'schedule') renderTimetable(currentDay);
  if (id === 'mess') renderMess();
  if (id === 'faculty') renderFaculty('all', '');
  if (id === 'events') renderEvents('all');
  if (id === 'facilities') renderFacilities('');
  if (id === 'notices') renderNotices();
  if (id === 'attendance' || id === 'marks') initPredict();
  if (id === 'notifications') renderNotifications('all');
  if (id === 'academic') renderExamPrep();
}

// Nav tab clicks
navTabs.forEach(t => {
  t.addEventListener('click', () => navigateTo(t.dataset.nav));
});

// Quick grid + recent clicks
document.querySelectorAll('[data-nav]').forEach(el => {
  if (!el.classList.contains('nav-tab')) {
    el.addEventListener('click', () => navigateTo(el.dataset.nav));
  }
});

// Sub-views are mapped from explore elements via data-nav.

// ─── Notifications ──────────────────────────────────────────
const notifBtn = document.getElementById('notifBtn');
notifBtn?.addEventListener('click', () => {
  navigateTo('notifications');
  const badge = document.querySelector('.notif-badge');
  if (badge) badge.style.display = 'none';
});

const notificationsData = [
  { id: 1, type: 'exam', icon: '📢', title: 'Mid-sem exams start April 14th.', time: '1h ago', desc: 'Please check your hall ticket and seating arrangement on the examination portal.', isNew: true },
  { id: 2, type: 'general', icon: '🍽️', title: 'Mess menu updated for tomorrow.', time: '3h ago', desc: 'There has been a change in the lunch menu for tomorrow. Paneer has been substituted due to availability.', isNew: true },
  { id: 3, type: 'event', icon: '🎭', title: 'TechFest 2026 Registrations Open', time: '5h ago', desc: 'Secure your spot for the upcoming annual technology festival. Early bird discounts until Friday.', isNew: true },
  { id: 4, type: 'general', icon: '📚', title: 'Library extended hours', time: 'Yesterday', desc: 'The central library will remain open until midnight starting this week for the upcoming exams.', isNew: false },
  { id: 5, type: 'exam', icon: '✅', title: 'Data Structures Quiz Results', time: '2d ago', desc: 'The results for Quiz 3 have been uploaded. You scored above class average.', isNew: false },
];

function renderNotifications(filter = 'all') {
  const list = document.getElementById('notifCenterList');
  if (!list) return;

  const filtered = notificationsData.filter(n => filter === 'all' || n.type === filter);

  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty-state">No notifications here</div>`;
    return;
  }

  list.innerHTML = filtered.map(n => `
    <div class="nc-card ${n.isNew ? 'nc-new' : ''}">
      <div class="nc-icon">${n.icon}</div>
      <div class="nc-content">
        <div class="nc-header">
          <div class="nc-title">${n.title}</div>
          <div class="nc-time">${n.time}</div>
        </div>
        <div class="nc-desc">${n.desc}</div>
      </div>
      ${n.isNew ? '<div class="nc-dot"></div>' : ''}
    </div>
  `).join('');
}

document.querySelectorAll('.nfc-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.nfc-btn').forEach(b => b.classList.remove('active'));
    const target = e.currentTarget;
    target.classList.add('active');
    renderNotifications(target.dataset.filter);
  });
});

// ─── Modal ──────────────────────────────────────────────────
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');
function openModal(html) {
  modalContent.innerHTML = html;
  modalOverlay.classList.add('open');
}
modalClose?.addEventListener('click', () => modalOverlay.classList.remove('open'));
modalOverlay?.addEventListener('click', e => { if (e.target === modalOverlay) modalOverlay.classList.remove('open'); });

// ══════════════════════════════════════════════════════════
// DATA
// ══════════════════════════════════════════════════════════

// ─── Timetable Data ──────────────────────────────────────────
const timetableData = {
  0: [ // Monday
    { time: '08:00–09:00', subject: 'Engineering Mathematics IV', teacher: 'Dr. Priya Singh', room: 'Block A, Room 201' },
    { time: '09:00–10:00', subject: 'Data Structures & Algorithms', teacher: 'Prof. Rakesh Verma', room: 'Block 3, Room 402' },
    { time: '10:00–11:00', subject: 'Operating Systems', teacher: 'Dr. Amit Kumar', room: 'Block 2, Room 305' },
    { time: '11:00–12:00', subject: 'Computer Networks', teacher: 'Prof. Sunita Rani', room: 'Block 4, Room 102' },
    { time: '13:00–14:00', subject: 'DBMS Lab', teacher: 'Dr. Neha Gupta', room: 'CS Lab 3' },
    { time: '14:00–15:00', subject: 'Technical Communication', teacher: 'Prof. Ramesh Bhat', room: 'Block 1, Room 110' },
  ],
  1: [ // Tuesday
    { time: '08:00–09:00', subject: 'Computer Networks', teacher: 'Prof. Sunita Rani', room: 'Block 4, Room 102' },
    { time: '09:00–11:00', subject: 'DSA Lab', teacher: 'Prof. Rakesh Verma', room: 'CS Lab 1' },
    { time: '11:00–12:00', subject: 'Operating Systems', teacher: 'Dr. Amit Kumar', room: 'Block 2, Room 305' },
    { time: '14:00–15:00', subject: 'Compiler Design', teacher: 'Dr. Vivek Sharma', room: 'Block 3, Room 211' },
  ],
  2: [ // Wednesday
    { time: '08:00–10:00', subject: 'OS Lab', teacher: 'Dr. Amit Kumar', room: 'Systems Lab 2' },
    { time: '10:00–11:00', subject: 'Engineering Mathematics IV', teacher: 'Dr. Priya Singh', room: 'Block A, Room 201' },
    { time: '11:00–12:00', subject: 'Compiler Design', teacher: 'Dr. Vivek Sharma', room: 'Block 3, Room 211' },
    { time: '14:00–15:00', subject: 'Data Structures & Algorithms', teacher: 'Prof. Rakesh Verma', room: 'Block 3, Room 402' },
    { time: '15:00–16:00', subject: 'Technical Communication', teacher: 'Prof. Ramesh Bhat', room: 'Block 1, Room 110' },
  ],
  3: [ // Thursday
    { time: '09:00–10:00', subject: 'Engineering Mathematics IV', teacher: 'Dr. Priya Singh', room: 'Block A, Room 201' },
    { time: '10:00–11:00', subject: 'DBMS', teacher: 'Dr. Neha Gupta', room: 'Block 2, Room 108' },
    { time: '11:00–12:00', subject: 'Compiler Design', teacher: 'Dr. Vivek Sharma', room: 'Block 3, Room 211' },
    { time: '14:00–16:00', subject: 'Networks Lab', teacher: 'Prof. Sunita Rani', room: 'Networks Lab 1' },
  ],
  4: [ // Friday
    { time: '08:00–09:00', subject: 'Data Structures & Algorithms', teacher: 'Prof. Rakesh Verma', room: 'Block 3, Room 402' },
    { time: '09:00–10:00', subject: 'Operating Systems', teacher: 'Dr. Amit Kumar', room: 'Block 2, Room 305' },
    { time: '11:00–12:00', subject: 'DBMS', teacher: 'Dr. Neha Gupta', room: 'Block 2, Room 108' },
    { time: '14:00–15:00', subject: 'Computer Networks', teacher: 'Prof. Sunita Rani', room: 'Block 4, Room 102' },
  ],
  5: [ // Saturday
    { time: '09:00–10:00', subject: 'Engineering Mathematics IV', teacher: 'Dr. Priya Singh', room: 'Block A, Room 201' },
    { time: '10:00–12:00', subject: 'Minor Project Review', teacher: 'Prof. Rakesh Verma', room: 'Block 3, Seminar Hall' },
  ],
};

// ─── Mess Menu Data ─────────────────────────────────────────
const messData = [
  {
    name: '☀️ Breakfast', time: '7:30 – 9:30 AM', open: isOpen(7, 30, 9, 30),
    veg: [
      { icon: '🍞', name: 'Bread Butter' }, { icon: '🥛', name: 'Milk' }, { icon: '🍌', name: 'Banana' }, { icon: '☕', name: 'Tea / Coffee' }, { icon: '🥞', name: 'Aloo Paratha' }, { icon: '🥬', name: 'Curd' },
    ],
    nonveg: [
      { icon: '🥚', name: 'Boiled Egg' }, { icon: '🍳', name: 'Omelette' }, { icon: '🥓', name: 'Chicken Sausage' },
    ],
  },
  {
    name: '🌞 Lunch', time: '12:30 – 2:30 PM', open: isOpen(12, 30, 14, 30),
    veg: [
      { icon: '🍚', name: 'Jeera Rice' }, { icon: '🫘', name: 'Dal Tadka' }, { icon: '🥘', name: 'Paneer Butter Masala' }, { icon: '🫓', name: '3 Chapati' }, { icon: '🥗', name: 'Mixed Salad' }, { icon: '🧁', name: 'Gulab Jamun' },
    ],
    nonveg: [
      { icon: '🍗', name: 'Butter Chicken' }, { icon: '🍖', name: 'Mutton Curry' }, { icon: '🥚', name: 'Egg Bhurji' },
    ],
  },
  {
    name: '☕ Evening Snacks', time: '4:30 – 6:00 PM', open: isOpen(16, 30, 18, 0),
    veg: [
      { icon: '🫖', name: 'Tea' }, { icon: '🍟', name: 'Samosa' }, { icon: '🍪', name: 'Biscuits' },
    ],
    nonveg: [
      { icon: '🍗', name: 'Chicken Puff' }, { icon: '🥚', name: 'Egg Roll' },
    ],
  },
  {
    name: '🌙 Dinner', time: '7:00 – 9:30 PM', open: isOpen(19, 0, 21, 30),
    veg: [
      { icon: '🍲', name: 'Mix Veg' }, { icon: '🧅', name: 'Aloo Gobi' }, { icon: '🍚', name: 'Rice' }, { icon: '🫓', name: '4 Chapati' }, { icon: '🥛', name: 'Raita' }, { icon: '🍮', name: 'Kheer' },
    ],
    nonveg: [
      { icon: '🍖', name: 'Fish Curry' }, { icon: '🍗', name: 'Grilled Chicken' }, { icon: '🥚', name: 'Egg Curry' },
    ],
  },
];
function isOpen(sh, sm, eh, em) {
  const now = new Date(), cur = now.getHours() * 60 + now.getMinutes();
  return cur >= sh * 60 + sm && cur <= eh * 60 + em;
}

// ─── Faculty Data ────────────────────────────────────────────
const facultyData = [
  // Administration
  { initials: 'VK', name: 'Dr. Vishal Khanna', dept: 'administration', deptLabel: 'Vice Chancellor', phone: '+91 172-123-0001', email: 'vc@cumail.in', office: 'Admin Block, Level 5', hours: 'By Appointment', avail: 'busy', subject: 'University Administration' },
  { initials: 'SK', name: 'Dr. Sanjay Kumar', dept: 'administration', deptLabel: 'Dean of Academics', phone: '+91 172-123-0002', email: 'dean.academics@cumail.in', office: 'Admin Block, Level 4', hours: 'Mon-Thu 11AM–1PM', avail: 'available', subject: 'Academic Affairs' },
  { initials: 'RM', name: 'Prof. Rajiv Mehta', dept: 'administration', deptLabel: 'Registrar', phone: '+91 172-123-0003', email: 'registrar@cumail.in', office: 'Admin Block, Basement', hours: 'Mon-Fri 9AM–5PM', avail: 'available', subject: 'University Records & Administration' },
  { initials: 'AJ', name: 'Mr. Ankit Jain', dept: 'administration', deptLabel: 'TPO (Placements)', phone: '+91 98765 99999', email: 'tpo@cumail.in', office: 'Placement Cell, Block B', hours: 'Daily 2PM–4PM', avail: 'busy', subject: 'Corporate Relations' },

  // Computer Science (CSE)
  { initials: 'SM', name: 'Dr. Sunil Malik', dept: 'cse', deptLabel: 'Head of Department (CSE)', phone: '+91 98765 40001', email: 'hod.cse@cumail.in', office: 'CSE Block, Room 101', hours: 'Mon,Wed,Fri 10AM–12PM', avail: 'available', subject: 'Department Administration' },
  { initials: 'PB', name: 'Dr. Priya Bansal', dept: 'cse', deptLabel: 'Associate Professor (CSE)', phone: '+91 98765 43210', email: 'priya.bansal@cumail.in', office: 'Faculty Block A, Room 34', hours: 'Mon–Fri 10AM–12PM', avail: 'available', subject: 'Data Structures, Algorithms' },
  { initials: 'RV', name: 'Prof. Rakesh Verma', dept: 'cse', deptLabel: 'Assistant Professor (CSE)', phone: '+91 98765 11223', email: 'rakesh.verma@cumail.in', office: 'Faculty Block A, Room 12', hours: 'Mon–Wed 2PM–4PM', avail: 'busy', subject: 'Operating Systems, CN' },
  { initials: 'NG', name: 'Dr. Neha Gupta', dept: 'cse', deptLabel: 'Assistant Professor (CSE)', phone: '+91 90876 54321', email: 'neha.gupta@cumail.in', office: 'Faculty Block B, Room 22', hours: 'Mon,Wed,Fri 3PM–5PM', avail: 'unavailable', subject: 'DBMS, Big Data Analytics' },
  { initials: 'SR', name: 'Prof. Sunita Rani', dept: 'cse', deptLabel: 'Assistant Professor (CSE)', phone: '+91 88776 65544', email: 'sunita.rani@cumail.in', office: 'Faculty Block A, Room 18', hours: 'Tue–Sat 9AM–11AM', avail: 'available', subject: 'Computer Networks' },
  { initials: 'VS', name: 'Dr. Vivek Sharma', dept: 'cse', deptLabel: 'Associate Professor (CSE)', phone: '+91 77665 54433', email: 'vivek.sharma@cumail.in', office: 'Faculty Block B, Room 31', hours: 'Mon–Fri 1PM–3PM', avail: 'busy', subject: 'Compiler Design, TOC' },

  // Electronics (ECE)
  { initials: 'AK', name: 'Dr. Amit Kumar', dept: 'ece', deptLabel: 'Professor (ECE)', phone: '+91 87654 32109', email: 'amit.kumar@cumail.in', office: 'ECE Block, Room 05', hours: 'Tue–Thu 11AM–1PM', avail: 'available', subject: 'Digital Electronics, VLSI' },
  { initials: 'MD', name: 'Prof. Meera Das', dept: 'ece', deptLabel: 'Assistant Professor (ECE)', phone: '+91 87654 22222', email: 'meera.das@cumail.in', office: 'ECE Block, Room 12', hours: 'Mon-Wed 9AM–11AM', avail: 'busy', subject: 'Signals & Systems, DSP' },

  // Mechanical (MECH)
  { initials: 'RT', name: 'Dr. Rahul Tiwari', dept: 'mech', deptLabel: 'Professor (MECH)', phone: '+91 88888 11111', email: 'rahul.tiwari@cumail.in', office: 'Mech Block, Room 01', hours: 'Mon,Thu 2PM–4PM', avail: 'available', subject: 'Thermodynamics, Fluid Mechanics' },
  { initials: 'PN', name: 'Prof. Pradeep Narang', dept: 'mech', deptLabel: 'Assistant Professor (MECH)', phone: '+91 88888 22222', email: 'pradeep.narang@cumail.in', office: 'Mech Block, Room 03', hours: 'Wed-Fri 10AM–12PM', avail: 'unavailable', subject: 'Machine Design, Robotics' },

  // Applied Sciences (Maths & Physics)
  { initials: 'PS', name: 'Dr. Priya Singh', dept: 'maths', deptLabel: 'Associate Professor (Maths)', phone: '+91 99887 76655', email: 'priya.singh@cumail.in', office: 'Science Block, Room 08', hours: 'Daily 10AM–11AM', avail: 'available', subject: 'Engineering Mathematics, Calculus' },
  { initials: 'RB', name: 'Prof. Ramesh Bhat', dept: 'physics', deptLabel: 'Professor (Physics)', phone: '+91 88990 01122', email: 'ramesh.bhat@cumail.in', office: 'Science Block, Room 14', hours: 'Mon–Wed 2PM–4PM', avail: 'unavailable', subject: 'Applied Physics' },
];

// ─── Events Data ─────────────────────────────────────────────
const eventsData = [
  { emoji: '💻', title: 'TechFest 2025 — Annual Hackathon', date: 'Apr 12–13, 2025', time: '9:00 AM', venue: 'CU Auditorium', category: 'tech', color: 'linear-gradient(135deg,#1e3a5f,#3b82f6)' },
  { emoji: '🎵', title: 'Cultural Night — Melody & Dance', date: 'Apr 18, 2025', time: '6:00 PM', venue: 'Open Air Theatre', category: 'cultural', color: 'linear-gradient(135deg,#4a1942,#ec4899)' },
  { emoji: '🏆', title: 'Inter-University Cricket Tournament', date: 'Apr 20–22, 2025', time: '8:00 AM', venue: 'CU Sports Ground', category: 'sports', color: 'linear-gradient(135deg,#1a3c2a,#10b981)' },
  { emoji: '🤖', title: 'AI/ML Workshop — Hands On', date: 'Apr 25, 2025', time: '10:00 AM', venue: 'CS Seminar Hall', category: 'tech', color: 'linear-gradient(135deg,#2d1b5e,#8b5cf6)' },
  { emoji: '📚', title: 'Alumni Talk — Career in Tech', date: 'May 2, 2025', time: '3:00 PM', venue: 'Block B, Hall 201', category: 'academic', color: 'linear-gradient(135deg,#1e2a3e,#60a5fa)' },
  { emoji: '🎭', title: 'Annual Drama Fest — Natya', date: 'May 8, 2025', time: '5:00 PM', venue: 'Open Air Theatre', category: 'cultural', color: 'linear-gradient(135deg,#3d1a1a,#f59e0b)' },
  { emoji: '🏸', title: 'Inter-Department Badminton', date: 'Apr 28, 2025', time: '9:00 AM', venue: 'Indoor Sports Hall', category: 'sports', color: 'linear-gradient(135deg,#1a3030,#06b6d4)' },
];

// ─── Facilities Data ─────────────────────────────────────────
const facilitiesData = [
  { icon: '📚', iconBg: 'rgba(59,130,246,0.18)', name: 'Central Library', hours: 'Mon–Sat 8AM–11PM · Sun 10AM–6PM', location: 'Academic Block, Ground Floor', status: 'open', cap: 'Available — 124 seats free' },
  { icon: '🏋️', iconBg: 'rgba(16,185,129,0.18)', name: 'Fitness Center', hours: 'Daily 5AM–10PM', location: 'Sports Complex, Building 2', status: 'open', cap: '~60% occupied' },
  { icon: '🖥️', iconBg: 'rgba(139,92,246,0.18)', name: 'Computer Lab 1 (CS)', hours: 'Mon–Sat 8AM–8PM', location: 'CS Block, Room 101', status: 'open', cap: 'Booking required' },
  { icon: '🖥️', iconBg: 'rgba(99,102,241,0.15)', name: 'Computer Lab 2 (ECE)', hours: 'Mon–Fri 8AM–6PM', location: 'ECE Block, Room 203', status: 'busy', cap: '~90% occupied' },
  { icon: '🏊', iconBg: 'rgba(6,182,212,0.18)', name: 'Swimming Pool', hours: 'Mon,Wed,Fri 6AM–8AM · 5PM–7PM', location: 'Sports Complex, Building 1', status: 'closed', cap: 'Closed today' },
  { icon: '🏥', iconBg: 'rgba(239,68,68,0.18)', name: 'Medical Centre', hours: 'Daily 24 hrs · OPD 9AM–4PM', location: 'Admin Block, Basement', status: 'open', cap: 'Open · 2 doctors on duty' },
  { icon: '☕', iconBg: 'rgba(245,158,11,0.15)', name: 'Student Cafeteria', hours: 'Daily 7AM–10PM', location: 'Student Activity Centre', status: 'open', cap: 'Open now' },
  { icon: '🎭', iconBg: 'rgba(236,72,153,0.15)', name: 'Auditorium', hours: 'Event days only', location: 'Cultural Block', status: 'busy', cap: 'Booked: TechFest setup' },
  { icon: '🔬', iconBg: 'rgba(20,184,166,0.15)', name: 'Physics Lab', hours: 'Mon–Fri 9AM–5PM', location: 'Science Block, Level 2', status: 'open', cap: 'Lab sessions ongoing' },
  { icon: '📡', iconBg: 'rgba(168,85,247,0.15)', name: 'Amateur Radio Club', hours: 'Tue,Thu,Sat 3PM–6PM', location: 'ECE Block, Terrace', status: 'closed', cap: 'Opens Thursday 3 PM' },
];

// ─── Notices Data ────────────────────────────────────────────
const noticesData = [
  { title: 'Mid-Term Examination Schedule — April 2025', dept: 'Academic Section', date: 'Apr 4, 2025', isNew: true, body: 'Mid-term exams will be held from April 21–27. Admit cards will be issued by the examination branch. Students are advised to verify their roll numbers on the portal.' },
  { title: 'Change of Room for CS5001 — Effective Immediately', dept: 'Department of CSE', date: 'Apr 4, 2025', isNew: true, body: 'The lecture for CS5001 (Data Structures) has been shifted to Block 5, Room 501 for the remainder of the semester.' },
  { title: 'TechFest 2025 Registrations Open', dept: 'Student Affairs', date: 'Apr 3, 2025', isNew: true, body: 'Registrations for TechFest 2025 are now live. Last date to register is April 10. Visit the TechFest portal for event categories and team formation.' },
  { title: 'Library — Extended Hours during Exams', dept: 'Central Library', date: 'Apr 2, 2025', isNew: false, body: 'Library will remain operational 24×7 from April 18 to April 30 to support students during the examination period.' },
  { title: 'Annual Medical Check-up Drive', dept: 'Health Centre', date: 'Apr 1, 2025', isNew: false, body: 'Compulsory medical check-up for all first and second year students from April 8–15 at the CU Medical Centre. Bring your student ID.' },
  { title: 'Holiday Notice — Baisakhi', dept: 'Administration', date: 'Mar 28, 2025', isNew: false, body: 'The university will remain closed on April 13 (Baisakhi). Classes will resume on April 14 as per normal schedule.' },
];

// ══════════════════════════════════════════════════════════
// RENDER FUNCTIONS
// ══════════════════════════════════════════════════════════

// ─── Timetable ───────────────────────────────────────────────
// getDay(): 0=Sun, 1=Mon ... 6=Sat → timetableData keys: 0=Mon ... 5=Sat
let currentDay = new Date().getDay() - 1;
if (currentDay < 0 || currentDay > 5) currentDay = 0; // Sunday or out-of-range → Monday

// Parse a time string like "08:00" into minutes since midnight
function parseTimeToMin(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

// Compute dynamic status for each class based on current time
function computeStatuses(classes, renderAsToday) {
  let nowMin = new Date().getHours() * 60 + new Date().getMinutes();

  // Demo mode: if testing on a weekend or late night, mock the time to 10:15 AM
  const d = new Date();
  if (d.getDay() === 0 || d.getDay() === 6 || d.getHours() < 7 || d.getHours() > 18) {
    nowMin = 10 * 60 + 15; // 10:15 AM
  }

  if (!renderAsToday) {
    return classes.map(c => ({ ...c, status: 'later' }));
  }

  let foundNow = false;
  let foundNext = false;

  return classes.map(c => {
    const [startStr, endStr] = c.time.split('–');
    const startMin = parseTimeToMin(startStr.trim());
    const endMin = parseTimeToMin(endStr.trim());
    let status;
    if (nowMin >= endMin) {
      status = 'done';
    } else if (nowMin >= startMin && nowMin < endMin) {
      status = 'now';
      foundNow = true;
    } else if (!foundNext && nowMin < startMin) {
      status = 'soon';
      foundNext = true;
    } else {
      status = 'later';
    }
    return { ...c, status };
  });
}

function renderTimetable(dayIdx) {
  currentDay = dayIdx;

  const today = new Date();
  const dDow = today.getDay() - 1;
  const isWeekendOrNight = today.getDay() === 0 || today.getDay() === 6 || today.getHours() < 7 || today.getHours() > 18;

  // Real or simulated today logic
  const isActuallyToday = (dDow >= 0 && dDow <= 5 && dayIdx === dDow);
  const isSimulatedToday = isWeekendOrNight && (dayIdx === 0);
  const renderAsToday = isActuallyToday || isSimulatedToday;

  // Highlight the correct day tab
  document.querySelectorAll('.day-tab').forEach(t => {
    t.classList.toggle('active', parseInt(t.dataset.day) === dayIdx);
  });

  // Update the subtitle with the selected day's date
  const scheduleDate = document.getElementById('scheduleDate');
  if (scheduleDate) {
    const offsetDow = isSimulatedToday ? 0 : (dDow < 0 ? 6 : dDow);
    const diff = dayIdx - offsetDow;
    const targetDate = new Date(today);
    targetDate.setDate(today.getDate() + diff + (diff < 0 ? 7 : 0));

    const opts = { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' };
    scheduleDate.textContent = renderAsToday
      ? `Today — ${targetDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`
      : targetDate.toLocaleDateString('en-IN', opts);
  }

  const list = document.getElementById('classList');
  if (!list) return;
  const rawClasses = timetableData[dayIdx] || [];
  if (!rawClasses.length) {
    list.innerHTML = '<div style="text-align:center;padding:32px;color:var(--text-3);">No classes today 🎉</div>';
    return;
  }

  const classes = computeStatuses(rawClasses, renderAsToday);

  const nowClass = classes.find(c => c.status === 'now');
  const nextClass = classes.find(c => c.status === 'soon');

  let statusBanner = '';
  if (renderAsToday && (nowClass || nextClass)) {
    statusBanner = `
      <div class="timetable-status-cards" style="display:flex; gap:10px; padding:0 20px 14px;">
        ${nowClass ? `
          <div style="flex:1; min-width:0; background:var(--grad-primary); border-radius:var(--radius); padding:12px; color:white; box-shadow:0 8px 20px rgba(79,70,229,.25);">
            <div style="font-size:0.65rem; text-transform:uppercase; font-weight:800; letter-spacing:0.05em; margin-bottom:4px; opacity:0.9; display:flex; align-items:center; gap:5px;">
              <span style="display:inline-block;width:6px;height:6px;background:#10B981;border-radius:50%;box-shadow:0 0 6px #10B981;animation:pulse 1.5s infinite;"></span> LECTURE NOW
            </div>
            <div style="font-weight:700; font-size:0.85rem; line-height:1.2; margin-bottom:4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${nowClass.subject}</div>
            <div style="font-size:0.75rem; opacity:0.8; display:flex; justify-content:space-between; align-items:center;">
              <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📍 ${nowClass.room.split(',')[0]}</span>
              <span style="font-weight:600;flex-shrink:0;margin-left:5px;">${nowClass.time.split('–')[1]}</span>
            </div>
          </div>
        ` : ''}
        ${nextClass ? `
          <div style="flex:1; min-width:0; background:var(--surface); border:1px solid var(--border-hi); border-radius:var(--radius); padding:12px; box-shadow:var(--shadow-sm);">
            <div style="font-size:0.65rem; text-transform:uppercase; font-weight:800; letter-spacing:0.05em; margin-bottom:4px; color:var(--blue); display:flex; align-items:center; gap:4px;">
              ⏭ UP NEXT
            </div>
            <div style="font-weight:700; font-size:0.85rem; line-height:1.2; margin-bottom:4px; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${nextClass.subject}</div>
            <div style="font-size:0.75rem; color:var(--text-3); display:flex; justify-content:space-between; align-items:center;">
              <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📍 ${nextClass.room.split(',')[0]}</span>
              <span style="font-weight:600;color:var(--text-2);flex-shrink:0;margin-left:5px;">${nextClass.time.split('–')[0]}</span>
            </div>
          </div>
        ` : ''}
      </div>
      <style>@keyframes pulse { 0% { opacity:1; transform:scale(1); } 50% { opacity:0.5; transform:scale(1.2); } 100% { opacity:1; transform:scale(1); } }</style>
    `;
  }

  const cardsHtml = classes.map(c => {
    const badgeMap = {
      now: '<span class="cc-badge badge-now">Now</span>',
      soon: '<span class="cc-badge badge-soon">Next</span>',
      done: '<span class="cc-badge badge-done">Done</span>'
    };
    return `<div class="class-card ${c.status}">
      <div class="cc-time">${c.time.replace('–', '<br>')}</div>
      <div class="cc-info">
        <div class="cc-subject">${c.subject}</div>
        <div class="cc-teacher">${c.teacher}</div>
        <div class="cc-room">📍 ${c.room}</div>
      </div>
      ${badgeMap[c.status] || ''}
    </div>`;
  }).join('');

  list.innerHTML = statusBanner + cardsHtml;
}
document.getElementById('dayTabs')?.addEventListener('click', e => {
  const tab = e.target.closest('.day-tab');
  if (tab) renderTimetable(parseInt(tab.dataset.day));
});

// ─── Mess Menu ───────────────────────────────────────────────
function renderMess() {
  const cards = document.getElementById('mealCards');
  if (!cards) return;
  cards.innerHTML = messData.map(m => `
    <div class="meal-card">
      <div class="meal-header">
        <div><div class="meal-name">${m.name}</div><div class="meal-time">${m.time}</div></div>
        <div class="meal-open ${m.open ? 'open' : 'closed'}">
          <div class="meal-dot"></div>${m.open ? 'Open Now' : 'Closed'}
        </div>
      </div>
      <div class="meal-columns">
        <div class="meal-col meal-col-veg">
          <div class="meal-col-header veg-header">
            <span class="veg-dot"></span> Veg
          </div>
          <div class="meal-col-items">${m.veg.map(i => `<div class="meal-item"><span class="meal-item-icon">${i.icon}</span>${i.name}</div>`).join('')}</div>
        </div>
        <div class="meal-col meal-col-nonveg">
          <div class="meal-col-header nonveg-header">
            <span class="nonveg-dot"></span> Non-Veg
          </div>
          <div class="meal-col-items">${m.nonveg.map(i => `<div class="meal-item"><span class="meal-item-icon">${i.icon}</span>${i.name}</div>`).join('')}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ─── Faculty ──────────────────────────────────────────────────
let currentDept = 'all', currentSearch = '';
function renderFaculty(dept, search) {
  currentDept = dept; currentSearch = search;
  const list = document.getElementById('facultyList');
  if (!list) return;
  let data = facultyData;
  if (dept !== 'all') data = data.filter(f => f.dept === dept);
  if (search) data = data.filter(f => f.name.toLowerCase().includes(search.toLowerCase()) || f.subject.toLowerCase().includes(search.toLowerCase()));
  if (!data.length) { list.innerHTML = '<div style="text-align:center;padding:32px;color:var(--text-3);">No faculty found</div>'; return; }
  const availClass = { available: 'avail-yes', unavailable: 'avail-no', busy: 'avail-busy' };
  const availLabel = { available: 'Available', unavailable: 'Unavailable', busy: 'In Class' };
  list.innerHTML = data.map((f, i) => `
    <div class="faculty-card" data-fac="${i}" role="button" tabindex="0">
      <div class="fac-avatar">${f.initials}</div>
      <div class="fac-info">
        <div class="fac-name">${f.name}</div>
        <div class="fac-dept">${f.deptLabel}</div>
      </div>
      <div class="fac-avail ${availClass[f.avail]}">${availLabel[f.avail]}</div>
    </div>
  `).join('');
  list.querySelectorAll('.faculty-card').forEach(card => {
    card.addEventListener('click', () => showFacultyModal(facultyData.filter(f => dept === 'all' || f.dept === dept).filter(f => !search || f.name.toLowerCase().includes(search.toLowerCase()) || f.subject.toLowerCase().includes(search.toLowerCase()))[parseInt(card.dataset.fac)]));
  });
}
document.getElementById('facultySearch')?.addEventListener('input', e => renderFaculty(currentDept, e.target.value));
document.querySelectorAll('.dept-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.dept-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderFaculty(btn.dataset.dept, currentSearch);
  });
});
function showFacultyModal(f) {
  if (!f) return;
  const availBg = { available: 'rgba(16,185,129,0.15)', unavailable: 'rgba(239,68,68,0.1)', busy: 'rgba(245,158,11,0.1)' };
  const availColor = { available: '#34d399', unavailable: '#fca5a5', busy: '#fcd34d' };
  const availLabel = { available: 'Available', unavailable: 'Unavailable', busy: 'In Class' };
  openModal(`
    <div class="mc-header">
      <div class="mc-avatar">${f.initials}</div>
      <div>
        <div class="mc-name">${f.name}</div>
        <div class="mc-dept">${f.deptLabel}</div>
        <div style="margin-top:6px;display:inline-block;padding:3px 10px;border-radius:999px;background:${availBg[f.avail]};color:${availColor[f.avail]};font-size:0.7rem;font-weight:700;">${availLabel[f.avail]}</div>
      </div>
    </div>
    <div class="mc-rows">
      <div class="mc-row"><div class="mc-row-icon">📚</div><div><div class="mc-row-label">Subjects</div><div class="mc-row-val">${f.subject}</div></div></div>
      <div class="mc-row"><div class="mc-row-icon">📍</div><div><div class="mc-row-label">Office</div><div class="mc-row-val">${f.office}</div></div></div>
      <div class="mc-row"><div class="mc-row-icon">⏰</div><div><div class="mc-row-label">Office Hours</div><div class="mc-row-val">${f.hours}</div></div></div>
      <div class="mc-row"><div class="mc-row-icon">📧</div><div><div class="mc-row-label">Email</div><div class="mc-row-val">${f.email}</div></div></div>
      <div class="mc-row"><div class="mc-row-icon">📞</div><div><div class="mc-row-label">Phone</div><div class="mc-row-val">${f.phone}</div></div></div>
    </div>
  `);
}

// ─── Events ───────────────────────────────────────────────────
function renderEvents(filter) {
  const list = document.getElementById('eventsList');
  if (!list) return;
  const data = filter === 'all' ? eventsData : eventsData.filter(e => e.category === filter);
  list.innerHTML = data.map(e => `
    <div class="event-card">
      <div class="event-banner" style="background:${e.color}">
        <span style="font-size:2.8rem">${e.emoji}</span>
        <span class="event-tag">${e.category.toUpperCase()}</span>
      </div>
      <div class="event-body">
        <div class="event-title">${e.title}</div>
        <div class="event-meta">
          <span>📅 ${e.date}</span>
          <span>🕐 ${e.time}</span>
          <span>📍 ${e.venue}</span>
        </div>
        <button class="event-register">Register Now</button>
      </div>
    </div>
  `).join('');
}
document.querySelectorAll('.ef-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ef-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderEvents(btn.dataset.filter);
  });
});

// ─── Facilities ───────────────────────────────────────────────
function renderFacilities(search) {
  const grid = document.getElementById('facilitiesGrid');
  if (!grid) return;
  const data = search ? facilitiesData.filter(f => f.name.toLowerCase().includes(search.toLowerCase())) : facilitiesData;
  const statusClass = { open: 'fc-open', closed: 'fc-closed', busy: 'fc-busy' };
  const statusLabel = { open: 'Open', closed: 'Closed', busy: 'Busy' };
  grid.innerHTML = data.map(f => `
    <div class="facility-card">
      <div class="fc-icon" style="background:${f.iconBg}">${f.icon}</div>
      <div class="fc-info">
        <div class="fc-name">${f.name}</div>
        <div class="fc-hours">${f.hours}</div>
        <div class="fc-location">📍 ${f.location}</div>
      </div>
      <div class="fc-status">
        <div class="fc-dot ${statusClass[f.status]}">${statusLabel[f.status]}</div>
        <div class="fc-cap">${f.cap}</div>
      </div>
    </div>
  `).join('');
}
document.getElementById('facilitySearch')?.addEventListener('input', e => renderFacilities(e.target.value));

// ─── Notices ──────────────────────────────────────────────────
function renderNotices() {
  const list = document.getElementById('noticesList');
  if (!list) return;
  list.innerHTML = noticesData.map(n => `
    <div class="notice-card ${n.isNew ? 'new-notice' : ''}">
      <div class="nc-top">
        <div class="nc-title">${n.title}</div>
        ${n.isNew ? '<span class="nc-new">New</span>' : ''}
      </div>
      <div class="nc-body">${n.body}</div>
      <div class="nc-footer">
        <div class="nc-dept">${n.dept}</div>
        <div class="nc-date">${n.date}</div>
      </div>
    </div>
  `).join('');
}

// ══════════════════════════════════════════════════════════
// VOICE ASSISTANT LOGIC
// ══════════════════════════════════════════════════════════
const voiceOrb = document.getElementById('voiceOrb');
const voiceStateLabel = document.getElementById('voiceStateLabel');
const waveform = document.getElementById('waveform');
const vsLatency = document.getElementById('vsLatency');
const chatHistory = document.getElementById('chatHistory');
const voiceTextInput = document.getElementById('voiceTextInput');
const sendTextBtn = document.getElementById('sendTextBtn');
const voiceSuggestions = document.getElementById('voiceSuggestions');

const audioPlayer = new Audio();
let mediaRecorder;
let audioChunks = [];
let voiceState = 'idle'; // idle | listening | processing

// --- Language Toggle Logic (Hack for Profile Settings) ---
let selectedLang = 'en';
const langRow = Array.from(document.querySelectorAll('.pset-label')).find(e => e.textContent === 'Language');
if (langRow) {
  const psetRow = langRow.closest('.pset-row');
  const subText = psetRow.querySelector('.pset-sub');
  psetRow.style.cursor = 'pointer';
  psetRow.addEventListener('click', () => {
    selectedLang = selectedLang === 'en' ? 'hi' : 'en';
    subText.textContent = selectedLang === 'hi' ? 'Hindi (India)' : 'English (India)';
  });
}

function addUserMessage(text) {
  const caption = document.querySelector('.home-caption h1');
  if (caption) {
    caption.textContent = `"${text}"`;
    caption.style.fontSize = "1.5rem";
    caption.style.color = "var(--text-2)";
  }
  const promo = document.querySelector('.promo-banner');
  if (promo) promo.style.display = 'none';
}

function addAIMessage(text) {
  const caption = document.querySelector('.home-caption h1');
  if (caption) {
    caption.style.fontSize = "1.4rem";
    caption.style.color = "var(--text-1)";
    caption.style.lineHeight = "1.5";
    caption.innerHTML = `<span class="cm-type-cursor"></span>`;
    
    const span = caption.querySelector('.cm-type-cursor');
    let i = 0;
    const iv = setInterval(() => {
      span.textContent = text.slice(0, ++i);
      if (i >= text.length) {
        clearInterval(iv);
        span.classList.remove('cm-type-cursor');
      }
    }, 18);
  }
}

function setVoiceState(s) {
  voiceState = s;
  voiceOrb?.classList.toggle('listening', s === 'listening');
  voiceOrb?.classList.toggle('processing', s === 'processing');
  waveform?.classList.toggle('active', s === 'listening');
  if (vsLatency) {
    vsLatency.textContent = s === 'listening' ? '🎤 Active' : s === 'processing' ? '⚙️ Processing' : 'Edge Ready';
  }
}

async function startRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.addEventListener('dataavailable', event => {
      audioChunks.push(event.data);
    });

    mediaRecorder.addEventListener('stop', processAudio);

    mediaRecorder.start();
    setVoiceState('listening');

  } catch (err) {
    alert("Microphone access denied or unavailable.");
    console.error(err);
  }
}

function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }
  setVoiceState('processing');
}

async function processAudio() {
  const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
  const formData = new FormData();
  formData.append('audio', audioBlob, 'recording.wav');
  formData.append('language', selectedLang);

  try {
    const response = await fetch('/ask', {
      method: 'POST',
      body: formData
    });
    
    if (!response.ok) throw new Error("Server failed to process audio.");
    
    const data = await response.json();

    if (data.transcript) {
      addUserMessage(data.transcript);
    }
    
    if (data.audio_url) {
      audioPlayer.src = data.audio_url;
      audioPlayer.play();
    }
    
    setTimeout(() => {
      addAIMessage(data.response);
      setVoiceState('idle');
      if (data.timings && vsLatency) {
        vsLatency.textContent = `⚡ Total: ${data.timings.total}s`;
      }
    }, 500);

  } catch (err) {
    console.error(err);
    addAIMessage("Error: Check Server Logs");
    setVoiceState('idle');
  }
}

voiceOrb?.addEventListener('click', () => {
  if (voiceState === 'idle') {
    startRecording();
  } else if (voiceState === 'listening') {
    stopRecording();
  }
});

// Suggestion chips
document.querySelectorAll('.vs-chip').forEach(chip => {
  chip.addEventListener('click', () => askQuestion(chip.dataset.q));
});

async function askQuestion(q) {
  if (voiceState !== 'idle') return;
  setVoiceState('processing');
  addUserMessage(q);

  try {
    const response = await fetch('/ask_text', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: q, language: selectedLang })
    });
    
    if (!response.ok) throw new Error("Server failed to process text.");
    
    const data = await response.json();
    
    if (data.audio_url) {
      audioPlayer.src = data.audio_url;
      audioPlayer.play();
    }
    
    addAIMessage(data.response);
    setVoiceState('idle');
    if (data.timings && vsLatency) {
      vsLatency.textContent = `⚡ Total: ${data.timings.total}s`;
    }
  } catch (err) {
    console.error(err);
    addAIMessage("Error: Check Server Logs");
    setVoiceState('idle');
  }
}

// Text input
sendTextBtn?.addEventListener('click', sendText);
voiceTextInput?.addEventListener('keydown', e => { if (e.key === 'Enter') sendText(); });
function sendText() {
  const inp = document.getElementById('voiceTextInput');
  const q = inp.value.trim();
  if (!q || voiceState !== 'idle') return;
  inp.value = '';
  askQuestion(q);
}

// ─── Initial render ───────────────────────────────────────────
renderTimetable(currentDay);
renderMess();
renderFaculty('all', '');
renderEvents('all');
renderFacilities('');
renderNotices();


// ══════════════════════════════════════════════════════════
// EXAM PREP
// ══════════════════════════════════════════════════════════

const examPrepData = [
  {
    name: 'Data Structures & Algorithms',
    code: 'CS501',
    examDate: 'Apr 21',
    credits: 4,
    topics: [
      { name: 'Arrays & Linked Lists', priority: 'moderate', done: false },
      { name: 'Stacks & Queues', priority: 'moderate', done: false },
      { name: 'Trees & BST', priority: 'important', done: false },
      { name: 'Graph Algorithms (BFS/DFS)', priority: 'important', done: false },
      { name: 'Sorting & Searching', priority: 'important', done: false },
      { name: 'Dynamic Programming', priority: 'important', done: false },
      { name: 'Hashing & Heaps', priority: 'moderate', done: false },
      { name: 'Greedy Algorithms', priority: 'moderate', done: false },
    ]
  },
  {
    name: 'Operating Systems',
    code: 'CS502',
    examDate: 'Apr 23',
    credits: 4,
    topics: [
      { name: 'Process Management', priority: 'important', done: false },
      { name: 'CPU Scheduling', priority: 'important', done: false },
      { name: 'Deadlocks', priority: 'important', done: false },
      { name: 'Memory Management', priority: 'important', done: false },
      { name: 'Virtual Memory & Paging', priority: 'moderate', done: false },
      { name: 'File Systems', priority: 'moderate', done: false },
      { name: 'Disk Scheduling', priority: 'moderate', done: false },
    ]
  },
  {
    name: 'Computer Networks',
    code: 'CS503',
    examDate: 'Apr 25',
    credits: 3,
    topics: [
      { name: 'OSI & TCP/IP Models', priority: 'important', done: false },
      { name: 'Data Link Layer Protocols', priority: 'moderate', done: false },
      { name: 'IP Addressing & Subnetting', priority: 'important', done: false },
      { name: 'Routing Algorithms', priority: 'important', done: false },
      { name: 'TCP vs UDP', priority: 'moderate', done: false },
      { name: 'Application Layer (DNS, HTTP)', priority: 'moderate', done: false },
      { name: 'Network Security Basics', priority: 'moderate', done: false },
    ]
  },
  {
    name: 'Engineering Mathematics IV',
    code: 'MA501',
    examDate: 'Apr 22',
    credits: 4,
    topics: [
      { name: 'Probability Distributions', priority: 'important', done: false },
      { name: 'Hypothesis Testing', priority: 'important', done: false },
      { name: 'Regression & Correlation', priority: 'moderate', done: false },
      { name: 'Fourier Series', priority: 'important', done: false },
      { name: 'Laplace Transforms', priority: 'important', done: false },
      { name: 'Z-Transforms', priority: 'moderate', done: false },
      { name: 'Numerical Methods', priority: 'moderate', done: false },
    ]
  },
  {
    name: 'Database Management Systems',
    code: 'CS504',
    examDate: 'Apr 26',
    credits: 3,
    topics: [
      { name: 'ER Diagrams & Relational Model', priority: 'important', done: false },
      { name: 'SQL Queries & Joins', priority: 'important', done: false },
      { name: 'Normalization (1NF–BCNF)', priority: 'important', done: false },
      { name: 'Transaction Management', priority: 'moderate', done: false },
      { name: 'Concurrency Control', priority: 'moderate', done: false },
      { name: 'Indexing & B-Trees', priority: 'moderate', done: false },
    ]
  },
  {
    name: 'Compiler Design',
    code: 'CS505',
    examDate: 'Apr 27',
    credits: 3,
    topics: [
      { name: 'Lexical Analysis & Regex', priority: 'important', done: false },
      { name: 'Parsing (Top-down & Bottom-up)', priority: 'important', done: false },
      { name: 'Syntax Directed Translation', priority: 'important', done: false },
      { name: 'Intermediate Code Generation', priority: 'moderate', done: false },
      { name: 'Code Optimization', priority: 'moderate', done: false },
      { name: 'Symbol Table & Runtime Env', priority: 'moderate', done: false },
      { name: 'Code Generation', priority: 'moderate', done: false },
    ]
  },
];

const examSuggestionsPool = [
  { icon: '🔥', title: 'Focus on Weak Areas', body: 'Engg. Mathematics IV has the lowest attendance (78%). Prioritize Laplace Transforms and Fourier Series which are high-scoring topics.' },
  { icon: '⏰', title: 'Optimal Study Schedule', body: 'Start each day with the hardest subject. Your peak focus hours are 8–11 AM based on your class attendance patterns.' },
  { icon: '📊', title: 'High ROI Topics', body: 'Dynamic Programming in DSA and Normalization in DBMS together can fetch ~25 marks. These are frequently asked in finals.' },
  { icon: '🎯', title: 'Revision Strategy', body: 'Complete all important-tagged topics first. Then do one full revision 2 days before each exam for maximum retention.' },
  { icon: '📝', title: 'Practice Papers', body: 'Solve at least 3 previous year papers per subject. Pattern analysis shows 40% questions repeat concepts.' },
];

function renderExamPrep() {
  const subjectsList = document.getElementById('examSubjectsList');
  const suggestionsEl = document.getElementById('examSuggestions');
  if (!subjectsList) return;

  // Calculate totals
  let totalTopics = 0, completedTopics = 0;
  examPrepData.forEach(s => {
    s.topics.forEach(t => {
      totalTopics++;
      if (t.done) completedTopics++;
    });
  });
  const overallPct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  // Update header stats
  const totalEl = document.getElementById('examTotalTopics');
  const compEl = document.getElementById('examCompleted');
  const progEl = document.getElementById('examProgress');
  const overPctEl = document.getElementById('examOverallPct');
  const overFillEl = document.getElementById('examOverallFill');
  if (totalEl) totalEl.textContent = totalTopics;
  if (compEl) compEl.textContent = completedTopics;
  if (progEl) progEl.textContent = overallPct + '%';
  if (overPctEl) overPctEl.textContent = overallPct + '%';
  if (overFillEl) overFillEl.style.width = overallPct + '%';

  // Countdown
  const examStart = new Date();
  examStart.setDate(examStart.getDate() + 16);
  const now = new Date();
  const diffDays = Math.ceil((examStart - now) / (1000 * 60 * 60 * 24));
  const daysEl = document.getElementById('examCountdownDays');
  if (daysEl) daysEl.textContent = diffDays;

  // Render subjects
  subjectsList.innerHTML = examPrepData.map((subj, si) => {
    const done = subj.topics.filter(t => t.done).length;
    const total = subj.topics.length;
    const pct = Math.round((done / total) * 100);
    const pctClass = pct >= 80 ? 'done' : pct < 30 ? 'warn' : '';
    const barClass = pct >= 60 ? '' : pct >= 30 ? 'mid' : 'low';

    const topicsHtml = subj.topics.map((t, ti) => `
      <div class="esc-topic-row ${t.done ? 'completed' : ''}" data-subj="${si}" data-topic="${ti}">
        <div class="esc-topic-check">${t.done ? '✓' : ''}</div>
        <div class="esc-topic-name">${t.name}</div>
        <span class="esc-topic-tag ${t.priority}">${t.priority}</span>
      </div>
    `).join('');

    return `
      <div class="exam-subj-card" data-subj-idx="${si}">
        <div class="esc-top">
          <div class="esc-info">
            <div class="esc-name">${subj.name}</div>
            <div class="esc-meta">
              <span>📅 ${subj.examDate}</span>
              <span>📖 ${subj.credits} credits</span>
              <span>✅ ${done}/${total}</span>
            </div>
          </div>
          <div class="esc-pct ${pctClass}">${pct}%</div>
        </div>
        <div class="esc-bar"><div class="esc-bar-fill ${barClass}" style="width:${pct}%"></div></div>
        <div class="esc-topics">${topicsHtml}</div>
        <div class="esc-expand-hint">Tap to ${subj._expanded ? 'collapse' : 'expand topics'}</div>
      </div>
    `;
  }).join('');

  // Toggle expand on subject card
  subjectsList.querySelectorAll('.exam-subj-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't toggle if clicking a topic row
      if (e.target.closest('.esc-topic-row')) return;
      card.classList.toggle('expanded');
      const hint = card.querySelector('.esc-expand-hint');
      if (hint) hint.textContent = card.classList.contains('expanded') ? 'Tap to collapse' : 'Tap to expand topics';
    });
  });

  // Topic toggle
  subjectsList.querySelectorAll('.esc-topic-row').forEach(row => {
    row.addEventListener('click', (e) => {
      e.stopPropagation();
      const si = parseInt(row.dataset.subj);
      const ti = parseInt(row.dataset.topic);
      examPrepData[si].topics[ti].done = !examPrepData[si].topics[ti].done;
      renderExamPrep();
    });
  });

  // Suggestions
  if (suggestionsEl) {
    const suggestions = examSuggestionsPool.slice(0, 3);
    suggestionsEl.innerHTML = suggestions.map(s => `
      <div class="exam-suggest-card">
        <div class="esg-icon">${s.icon}</div>
        <div class="esg-text">
          <div class="esg-title">${s.title}</div>
          <div class="esg-body">${s.body}</div>
        </div>
      </div>
    `).join('');
  }
}

renderExamPrep();

// ══════════════════════════════════════════════════════════
// PREDICT SCREEN — Attendance + CGPA/SGPA
// ══════════════════════════════════════════════════════════

// ─── Attendance data (per subject) ────────────────────────
const attendanceSubjects = [
  { code: 'CS501', name: 'Data Structures & Algorithms', total: 45, attended: 38, rem: 12 },
  { code: 'CS502', name: 'Operating Systems', total: 40, attended: 32, rem: 10 },
  { code: 'CS503', name: 'Computer Networks', total: 38, attended: 35, rem: 10 },
  { code: 'MA501', name: 'Engineering Mathematics IV', total: 36, attended: 28, rem: 8 },
  { code: 'CS504', name: 'Database Management Systems', total: 42, attended: 40, rem: 12 },
  { code: 'CS505', name: 'Compiler Design', total: 35, attended: 30, rem: 8 },
];
const THRESHOLD = 75; // %

// Bunk counts per subject (mutable)
let bunkCounts = attendanceSubjects.map(() => 0);

// ─── Academic data (CGPA/SGPA) ────────────────────────────
const cgpaHistory = [
  { sem: 1, sgpa: 8.2, credits: 22 },
  { sem: 2, sgpa: 7.9, credits: 24 },
  { sem: 3, sgpa: 7.6, credits: 22 },
  { sem: 4, sgpa: 7.6, credits: 20 },
];
const currentSemSubjects = [
  { name: 'Data Structures & Algorithms', credits: 4, intMax: 40, extMax: 60, intScored: 34, extExpected: null },
  { name: 'Operating Systems', credits: 4, intMax: 40, extMax: 60, intScored: 30, extExpected: null },
  { name: 'Computer Networks', credits: 3, intMax: 40, extMax: 60, intScored: 36, extExpected: null },
  { name: 'Engg. Mathematics IV', credits: 4, intMax: 40, extMax: 60, intScored: 28, extExpected: null },
  { name: 'DBMS', credits: 3, intMax: 40, extMax: 60, intScored: 38, extExpected: null },
  { name: 'Compiler Design', credits: 3, intMax: 40, extMax: 60, intScored: 32, extExpected: null },
];
let cgpaGoal = 8.00;
let predictInitialized = false;

// Grade point lookup (10-point scale)
function percentToGrade(pct) {
  if (pct >= 90) return { letter: 'A+', gp: 10, cls: 'grade-Aplus' };
  if (pct >= 80) return { letter: 'A', gp: 9, cls: 'grade-A' };
  if (pct >= 70) return { letter: 'B+', gp: 8, cls: 'grade-Bplus' };
  if (pct >= 60) return { letter: 'B', gp: 7, cls: 'grade-B' };
  if (pct >= 50) return { letter: 'C', gp: 6, cls: 'grade-C' };
  if (pct >= 40) return { letter: 'D', gp: 5, cls: 'grade-D' };
  return { letter: 'F', gp: 0, cls: 'grade-F' };
}

// ─── SVG arc gauge helper ─────────────────────────────────
function arcOffset(pct, isOuter) {
  const len = isOuter ? 377 : 94.25;
  return (len * (1 - Math.min(100, pct) / 100)).toFixed(1);
}

// ─── Attendance overall stats ─────────────────────────────
let plannedCalendarBunks = {};

function calcAttOverall() {
  let T = 0, A = 0, R = 0;
  attendanceSubjects.forEach((s, i) => {
    T += s.total + s.rem;
    A += s.attended;
    R += s.rem;
  });
  return { total: T, attended: A, remaining: R };
}

function isSubjectMatch(key, sName) {
  const parts = key.split('_');
  const classSubj = parts[parts.length - 1]; // "DBMS", "OS Lab", etc
  if (classSubj === sName) return true;

  // Aliases for timetable to attendance subject mapping
  const aliases = {
    'DBMS': 'Database Management Systems',
    'DBMS Lab': 'Database Management Systems',
    'DSA Lab': 'Data Structures & Algorithms',
    'OS Lab': 'Operating Systems',
    'Networks Lab': 'Computer Networks'
  };
  return aliases[classSubj] === sName;
}

function calcSubjectPct(s, extraBunks) {
  let calBunks = 0;
  for (const key in plannedCalendarBunks) {
    if (plannedCalendarBunks[key] && isSubjectMatch(key, s.name)) calBunks++;
  }
  const totalFuture = s.total + s.rem;
  const willAttend = Math.max(0, s.rem - extraBunks - calBunks);
  return ((s.attended + willAttend) / totalFuture) * 100;
}

function safeBunksLeft(s) {
  // max bunks so pct stays >= THRESHOLD
  // (attended + rem - x) / (total + rem) >= 0.75
  // x <= attended + rem - 0.75*(total+rem)
  const maxBunks = Math.floor(s.attended + s.rem - THRESHOLD / 100 * (s.total + s.rem));
  return Math.max(0, maxBunks);
}

// ─── Render: overall gauge ─────────────────────────────────
function updateAttGauge() {
  let totalT = 0, totalA = 0;
  attendanceSubjects.forEach((s, i) => {
    let calBunks = 0;
    for (const key in plannedCalendarBunks) {
      if (plannedCalendarBunks[key] && isSubjectMatch(key, s.name)) calBunks++;
    }
    const willAttend = Math.max(0, s.rem - bunkCounts[i] - calBunks);
    totalT += s.total + s.rem;
    totalA += s.attended + willAttend;
  });
  const pct = (totalA / totalT * 100).toFixed(1);
  const gaugeFillOuter = document.getElementById('gaugeFillOuter');
  const gaugePct = document.getElementById('gaugePct');
  const attTotal = document.getElementById('attTotal');
  const attAttended = document.getElementById('attAttended');

  if (gaugeFillOuter) {
    gaugeFillOuter.style.strokeDashoffset = arcOffset(pct, true);
    gaugeFillOuter.setAttribute('class', 'gauge-fill-single ' + (pct < THRESHOLD ? 'danger' : pct < THRESHOLD + 5 ? 'warn' : ''));
  }
  if (gaugePct) gaugePct.textContent = pct;
  if (attTotal) attTotal.textContent = totalT;
  if (attAttended) attAttended.textContent = totalA;

  const totalSafeBunks = attendanceSubjects.reduce((acc, s, i) => {
    let calBunks = 0;
    for (const key in plannedCalendarBunks) {
      if (plannedCalendarBunks[key] && key.endsWith('_' + s.name)) calBunks++;
    }
    return acc + Math.max(0, safeBunksLeft(s) - bunkCounts[i] - calBunks);
  }, 0);
  const gaugeSub = document.getElementById('gaugeSub');
  const gaugeDot = document.getElementById('gaugeDot');
  if (gaugeSub) {
    gaugeSub.textContent = `${totalSafeBunks} SAFES LEFT`;
    const color = totalSafeBunks <= 2 ? '#ef4444' : totalSafeBunks <= 5 ? '#f59e0b' : '#10b981';
    gaugeSub.setAttribute('fill', color);
    if (gaugeDot) gaugeDot.setAttribute('fill', color);
  }
}

// ─── Render: bunk simulator rows ─────────────────────────
function renderBunkSim() {
  const list = document.getElementById('bunkSimList');
  if (!list) return;
  list.innerHTML = attendanceSubjects.map((s, i) => {
    const pct = calcSubjectPct(s, bunkCounts[i]);
    const cls = pct < THRESHOLD ? 'pct-danger' : pct < THRESHOLD + 5 ? 'pct-warn' : 'pct-safe';
    const safe = safeBunksLeft(s);
    const note = pct < THRESHOLD
      ? `⚠️ Below ${THRESHOLD}%! Attend ${Math.ceil((THRESHOLD / 100) * (s.total + s.rem) - s.attended)} more classes`
      : `✅ Safe — ${safe - bunkCounts[i]} more bunk${(safe - bunkCounts[i]) === 1 ? '' : 's'} allowed`;
    return `<div class="bunk-row" id="brow-${i}">
      <div class="br-content">
        <div class="br-top">
          <div class="br-name">${s.name}</div>
          <div class="br-controls">
            <!-- generic counters -->
            <button class="br-btn" data-idx="${i}" data-dir="-1">−</button>
            <div class="br-bunk-count" id="bc-${i}">${bunkCounts[i]}</div>
            <button class="br-btn" data-idx="${i}" data-dir="1">+</button>
          </div>
        </div>
        <div class="br-note" id="bnote-${i}">${note}</div>
      </div>
      <div class="br-mini-gauge-wrap">
        <svg class="mini-wheel" viewBox="0 0 60 60">
          <path d="M 15.86 44.14 A 20 20 0 1 1 44.14 44.14" fill="none" stroke="var(--surface2)" stroke-width="6" stroke-linecap="round" />
          <path class="mw-fill ${cls}" id="mw-fill-${i}" d="M 15.86 44.14 A 20 20 0 1 1 44.14 44.14" fill="none" stroke-width="6" stroke-linecap="round" stroke-dasharray="94.25" style="stroke-dashoffset:${arcOffset(pct, false)}" />
          <text x="30" y="34.5" text-anchor="middle" class="mw-val" id="mw-val-${i}">${Math.round(pct)}</text>
        </svg>
      </div>
    </div>`;
  }).join('');

  list.querySelectorAll('.br-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx);
      const dir = parseInt(btn.dataset.dir);
      bunkCounts[idx] = Math.max(0, Math.min(attendanceSubjects[idx].rem, bunkCounts[idx] + dir));
      refreshBunkSim();
    });
  });
}

function refreshBunkSim() {
  attendanceSubjects.forEach((s, i) => {
    const pct = calcSubjectPct(s, bunkCounts[i]);
    const cls = pct < THRESHOLD ? 'pct-danger' : pct < THRESHOLD + 5 ? 'pct-warn' : 'pct-safe';
    const safe = safeBunksLeft(s);
    const note = pct < THRESHOLD
      ? `⚠️ Below ${THRESHOLD}%! Attend ${Math.ceil((THRESHOLD / 100) * (s.total + s.rem) - s.attended)} more classes`
      : `✅ Safe — ${safe - bunkCounts[i]} more bunk${(safe - bunkCounts[i]) === 1 ? '' : 's'} allowed`;
    const bcEl = document.getElementById(`bc-${i}`);
    const bnoteEl = document.getElementById(`bnote-${i}`);
    const brow = document.getElementById(`brow-${i}`);
    if (bcEl) bcEl.textContent = bunkCounts[i];
    if (bnoteEl) bnoteEl.textContent = note;
    const fillPath = document.getElementById(`mw-fill-${i}`);
    const valText = document.getElementById(`mw-val-${i}`);
    if (fillPath && valText) {
      fillPath.style.strokeDashoffset = arcOffset(pct, false);
      fillPath.setAttribute('class', `mw-fill ${cls}`);
      valText.textContent = Math.round(pct);
    }
  });
  updateAttGauge();
  updateBunkImpact();
}

function updateBunkImpact() {
  let totalBunks = bunkCounts.reduce((a, b) => a + b, 0);
  for (const k in plannedCalendarBunks) if (plannedCalendarBunks[k]) totalBunks++;

  const impact = document.getElementById('bunkImpact');
  const impText = document.getElementById('bunkImpactText');
  if (!impact || !impText) return;
  if (totalBunks === 0) {
    impact.className = 'bunk-impact';
    impText.textContent = 'No bunks planned. Your attendance is on track! 🎉';
    return;
  }
  const dangerSubs = attendanceSubjects.filter((s, i) => calcSubjectPct(s, bunkCounts[i]) < THRESHOLD);
  if (dangerSubs.length > 0) {
    impact.className = 'bunk-impact danger';
    impText.innerHTML = `⚠️ <b>${dangerSubs.length} subject${dangerSubs.length > 1 ? 's' : ''}</b> will fall below ${THRESHOLD}%: ${dangerSubs.map(s => s.name.split(' ')[0]).join(', ')}. Reconsider your plan.`;
  } else {
    const warnSubs = attendanceSubjects.filter((s, i) => calcSubjectPct(s, bunkCounts[i]) < THRESHOLD + 5);
    if (warnSubs.length > 0) {
      impact.className = 'bunk-impact warn';
      impText.innerHTML = `⚠️ <b>${totalBunks} bunk${totalBunks > 1 ? 's' : ''}</b> planned. ${warnSubs.map(s => s.name.split(' ')[0]).join(', ')} will be risky (< ${THRESHOLD + 5}%). Tread carefully.`;
    } else {
      impact.className = 'bunk-impact';
      impText.innerHTML = `✅ <b>${totalBunks} bunk${totalBunks > 1 ? 's' : ''}</b> planned — all subjects stay above ${THRESHOLD}%. You're safe!`;
    }
  }
}

let activeCalendarDateStr = null;

// ─── Render: Interactive Bunk Planner (Calendar) ────────────
function renderInteractiveCalendar() {
  const slider = document.getElementById('ibpDateSlider');
  if (!slider) return;
  const today = new Date();
  let html = '';
  let firstValidDateStr = null;
  let firstValidDowIdx = null;

  for (let d = 0; d < 30; d++) {
    const dt = new Date(today); dt.setDate(today.getDate() + d);
    const dateStr = dt.toISOString().split('T')[0];
    const dowIdx = dt.getDay() - 1; // 0=Mon, 5=Sat
    const hasClass = dowIdx >= 0 && dowIdx <= 5;

    if (hasClass) {
      if (!firstValidDateStr) {
        firstValidDateStr = dateStr;
        firstValidDowIdx = dowIdx;
      }
      const hasBunk = Object.keys(plannedCalendarBunks).some(k => k.startsWith(dateStr) && plannedCalendarBunks[k]);
      const dayName = dt.toLocaleDateString('en-US', { weekday: 'short' });
      const isActive = activeCalendarDateStr === dateStr ? 'active' : '';
      const bunkCls = hasBunk ? 'has-bunk' : '';

      html += `<div class="ibp-date-item ${isActive} ${bunkCls}" data-date="${dateStr}" data-dow="${dowIdx}">
        <div class="ibp-day-str">${dayName}</div>
        <div class="ibp-date-num">${dt.getDate()}</div>
      </div>`;
    }
  }
  slider.innerHTML = html;

  if (!activeCalendarDateStr && firstValidDateStr) {
    activeCalendarDateStr = firstValidDateStr;
    renderDateSchedule(activeCalendarDateStr, firstValidDowIdx);
  }

  slider.querySelectorAll('.ibp-date-item').forEach(item => {
    item.addEventListener('click', () => {
      activeCalendarDateStr = item.dataset.date;
      renderInteractiveCalendar();
      renderDateSchedule(activeCalendarDateStr, parseInt(item.dataset.dow));
    });
  });
}

// ─── Render: Interactive Schedule Pane ──────────────────────
function renderDateSchedule(dateStr, dowIdx) {
  const schedContainer = document.getElementById('ibpDaySched');
  if (!schedContainer) return;

  const classesToday = timetableData[dowIdx] || [];
  if (classesToday.length === 0) {
    schedContainer.innerHTML = `<div class="ibp-empty">
      <div class="ibp-empty-icon">🏖️</div>
      <div>No classes scheduled for this day!</div>
    </div>`;
    return;
  }

  let html = classesToday.map((c) => {
    const key = `${dateStr}_${c.subject}`;
    const isBunked = !!plannedCalendarBunks[key];

    return `<div class="ibp-lecture-row">
      <div class="ibp-lr-info">
        <div class="ibp-lr-name">${c.subject}</div>
        <div class="ibp-lr-time">${c.time} • ${c.room}</div>
      </div>
      <button class="ibp-lr-toggle ${isBunked ? 'planned-bunk' : 'attending'}" data-key="${key}">
        ${isBunked ? 'Bunking' : 'Attending'}
      </button>
    </div>`;
  }).join('');

  schedContainer.innerHTML = html;

  schedContainer.querySelectorAll('.ibp-lr-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      plannedCalendarBunks[key] = !plannedCalendarBunks[key];
      renderDateSchedule(dateStr, dowIdx);
      renderInteractiveCalendar();
      refreshBunkSim();
    });
  });
}

// Predict Sub tabs were extracted to root nav

// ─── Render: marks list & radar chart ─────────────────────
const marksData = [
  { name: 'Data Structures & Algorithms', max: 100, scored: 84 },
  { name: 'Operating Systems', max: 100, scored: 78 },
  { name: 'Computer Networks', max: 100, scored: 82 },
  { name: 'Engg. Mathematics IV', max: 100, scored: 68 },
  { name: 'DBMS', max: 100, scored: 91 },
  { name: 'Compiler Design', max: 100, scored: 75 },
];

function renderNumericalMarks() {
  const container = document.getElementById('numericalMarksList');
  if (!container) return;
  container.innerHTML = marksData.map(s => {
    const pct = Math.round((s.scored / s.max) * 100);
    return `<div class="nm-row">
      <div class="nm-info">
        <div class="nm-subj">${s.name}</div>
        <div class="nm-details">Percentage: ${pct}%</div>
      </div>
      <div class="nm-total">${s.scored}<span style="font-size:0.6em;color:var(--text-3)">/${s.max}</span></div>
    </div>`;
  }).join('');
}

function renderRadarChart() {
  const svg = document.getElementById('marksRadarChart');
  if (!svg) return;

  const cx = 0;
  const cy = 0;
  const radius = 90;

  const numAxis = marksData.length;
  const angleStep = (Math.PI * 2) / numAxis;

  let html = '';

  // Draw grid levels (20%, 40%, 60%, 80%, 100%)
  for (let level = 1; level <= 5; level++) {
    const r = radius * (level / 5);
    let path = '';
    for (let i = 0; i < numAxis; i++) {
      const theta = i * angleStep - Math.PI / 2;
      const x = cx + r * Math.cos(theta);
      const y = cy + r * Math.sin(theta);
      path += (i === 0 ? `M ${x} ${y} ` : `L ${x} ${y} `);
    }
    path += 'Z';
    html += `<path class="radar-grid" d="${path}" />`;
  }

  // Draw axes & labels
  let areaPath = '';
  let pointsHtml = '';

  marksData.forEach((s, i) => {
    const theta = i * angleStep - Math.PI / 2;
    // Axis line
    const xEnd = cx + radius * Math.cos(theta);
    const yEnd = cy + radius * Math.sin(theta);
    html += `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${xEnd}" y2="${yEnd}" />`;

    // Label
    const labelRadius = radius + 25;
    const xLabel = cx + labelRadius * Math.cos(theta);
    const yLabel = cy + labelRadius * Math.sin(theta);

    // Shorten name for label
    let shortName = s.name.split(' ')[0];
    if (shortName === 'Engg.') shortName = 'Maths';
    if (s.name === 'Data Structures & Algorithms') shortName = 'DSA';

    // Position adjustments for better alignment
    let textAnchor = "middle";
    if (Math.cos(theta) > 0.1) textAnchor = "start";
    else if (Math.cos(theta) < -0.1) textAnchor = "end";

    html += `<text class="radar-label" x="${xLabel}" y="${yLabel}" text-anchor="${textAnchor}">${shortName}</text>`;

    // Point for radar area
    const pct = s.scored / s.max;
    const px = cx + (radius * pct) * Math.cos(theta);
    const py = cy + (radius * pct) * Math.sin(theta);

    areaPath += (i === 0 ? `M ${px} ${py} ` : `L ${px} ${py} `);
    pointsHtml += `<circle class="radar-point" cx="${px}" cy="${py}" r="4" />`;
  });

  areaPath += 'Z';
  html += `<path class="radar-area" d="${areaPath}" />`;
  html += pointsHtml;

  svg.innerHTML = html;
}

// ─── Init predict screen ─────────────────────────────────
function initPredict() {
  if (!predictInitialized) {
    bunkCounts = attendanceSubjects.map(() => 0);
    predictInitialized = true;
  }
  updateAttGauge();
  renderBunkSim();
  updateBunkImpact();
  renderInteractiveCalendar();

  // New Marks Renders
  renderNumericalMarks();
  renderRadarChart();
}

console.log('%c🎤 CampusMind', 'color:#8b5cf6;font-size:20px;font-weight:900;');
console.log('%cEdge-deployed campus voice AI — on-device, zero cloud.', 'color:#60a5fa;font-size:12px;');

// ─── Profile Navigation ─────────────────────────────────
document.getElementById('profileBtn')?.addEventListener('click', () => {
  navigateTo('profile');
});

// ─── Dark / Light Theme Toggle ──────────────────────────
(function initTheme() {
  const saved = localStorage.getItem('campusmind-theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  // Sync checkbox after DOM loads
  const cb = document.getElementById('themeCheckbox');
  if (cb) cb.checked = (saved === 'dark');
})();

document.getElementById('themeCheckbox')?.addEventListener('change', function () {
  if (this.checked) {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('campusmind-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('campusmind-theme', 'light');
  }
});
