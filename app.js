/* ==================== STATE & STORAGE ==================== */
const STORAGE_KEYS = {
  USERS: 'zenith_users_v1',
  SESSION: 'zenith_active_user_v1',
  THEME: 'zenith_theme_v1'
};

const DEFAULT_CATEGORIES = [
  { name: 'Health and fitness', icon: '💪' },
  { name: 'Education and learning', icon: '📚' },
  { name: 'Productivity', icon: '⚡' },
  { name: 'Mental wellness', icon: '🧘' },
  { name: 'Personal development', icon: '🌱' },
  { name: 'Creativity', icon: '🎨' },
  { name: 'Lifestyle', icon: '🏡' }
];

const HABIT_PHOTOS = {
  'Health and fitness': 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
  'Education and learning': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80',
  'Productivity': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
  'Mental wellness': 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80',
  'Personal development': 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=900&q=80',
  'Creativity': 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80',
  'Lifestyle': 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80'
};

const MOTIVATIONAL_QUOTES = [
  "“We are what we repeatedly do. Excellence, then, is not an act, but a habit.” — Aristotle",
  "“Success is the product of daily habits—not once-in-a-lifetime transformations.” — James Clear",
  "“Motivation is what gets you started. Habit is what keeps you going.” — Jim Ryun",
  "“Small daily improvements over time lead to stunning results.” — Robin Sharma",
  "“You do not rise to the level of your goals. You fall to the level of your systems.” — James Clear",
  "“Discipline is choosing between what you want now and what you want most.” — Abraham Lincoln"
];

const DISCOVER_HABITS = [
  {
    title: "Overcoming Phone Addiction",
    category: "Mental wellness",
    icon: "📵",
    difficulty: "Moderate",
    frequency: "Daily",
    duration: 30,
    time: "07:30",
    why: "Constant notifications fragment attention and spike baseline dopamine, leaving you drained.",
    benefits: "Reclaims 1.5+ hours daily, deepens focus, and lowers anxiety.",
    steps: [
      "Identify unnecessary phone usage triggers.",
      "Set daily screen-time limits on social apps.",
      "Avoid using phones for 30 mins immediately after waking up.",
      "Keep phones in another room during study/work sessions.",
      "Replace idle scrolling with a book or short walk."
    ]
  },
  {
    title: "Improving Concentration",
    category: "Productivity",
    icon: "🎯",
    difficulty: "Moderate",
    frequency: "Daily",
    duration: 25,
    time: "09:00",
    why: "Deep work is a rare superpower in a distracted economy.",
    benefits: "Finish assignments twice as fast with higher accuracy.",
    steps: [
      "Use the Pomodoro technique (25 min focus + 5 min break).",
      "Study or work in a clean, distraction-free environment.",
      "Set one small achievable target per sprint.",
      "Take regular screen-free breaks to recharge."
    ]
  },
  {
    title: "Building a Reading Habit",
    category: "Education and learning",
    icon: "📖",
    difficulty: "Easy",
    frequency: "Daily",
    duration: 15,
    time: "21:00",
    why: "Reading compounds knowledge, vocabulary, and mental clarity over years.",
    benefits: "Reduces stress by up to 68% and improves sleep quality.",
    steps: [
      "Start with just 5–10 minutes daily.",
      "Choose genuinely interesting books rather than forcing dry ones.",
      "Set a daily evening reading reminder.",
      "Track the number of pages read in your notes."
    ]
  },
  {
    title: "Improving Physical Activity",
    category: "Health and fitness",
    icon: "🏃",
    difficulty: "Easy",
    frequency: "Daily",
    duration: 25,
    time: "07:00",
    why: "Daily movement boosts energy, mood, and cardiovascular longevity.",
    benefits: "Sharper focus, stronger immunity, and elevated daily mood.",
    steps: [
      "Start with brisk 15-minute outdoor walks.",
      "Set regular midday movement reminders.",
      "Include 5 minutes of simple full-body stretching.",
      "Gradually build consistency before increasing intensity."
    ]
  },
  {
    title: "Improving Sleep Routine",
    category: "Health and fitness",
    icon: "😴",
    difficulty: "Moderate",
    frequency: "Daily",
    duration: 45,
    time: "22:15",
    why: "Quality sleep is the foundation for memory consolidation and emotional resilience.",
    benefits: "Wake up refreshed without relying on excessive caffeine.",
    steps: [
      "Maintain a consistent bedtime and wake-up schedule.",
      "Reduce blue-light screen exposure 45 minutes before bed.",
      "Create a relaxing wind-down ritual (dim lights, herbal tea)."
    ]
  },
  {
    title: "Developing Financial Discipline",
    category: "Personal development",
    icon: "💰",
    difficulty: "Easy",
    frequency: "Daily",
    duration: 10,
    time: "20:00",
    why: "What gets measured gets managed—awareness stops silent spending leaks.",
    benefits: "Builds emergency savings and eliminates end-of-month stress.",
    steps: [
      "Track every daily expense in 2 minutes each evening.",
      "Set clear monthly savings goals first.",
      "Wait 24 hours before making non-essential purchases.",
      "Review weekly spending every Sunday."
    ]
  },
  {
    title: "Better Time Management",
    category: "Productivity",
    icon: "🗓️",
    difficulty: "Easy",
    frequency: "Daily",
    duration: 10,
    time: "08:15",
    why: "Planning your top 3 priorities prevents busywork from hijacking your day.",
    benefits: "Consistent progress on high-impact goals.",
    steps: [
      "Write down your top 3 Must-Do tasks every morning.",
      "Time-block your hardest task during peak energy hours.",
      "Batch emails and messages into two windows."
    ]
  },
  {
    title: "Reducing Procrastination",
    category: "Productivity",
    icon: "🚀",
    difficulty: "Moderate",
    frequency: "Daily",
    duration: 15,
    time: "10:00",
    why: "Procrastination is emotional avoidance—lowering the starting friction breaks inertia.",
    benefits: "Eliminates last-minute cramming and chronic stress.",
    steps: [
      "Apply the 2-Minute Rule: commit to working for just 2 minutes.",
      "Break intimidating projects into tiny 15-minute sub-tasks.",
      "Remove the #1 distraction before starting."
    ]
  },
  {
    title: "Improving Communication Skills",
    category: "Personal development",
    icon: "🗣️",
    difficulty: "Moderate",
    frequency: "Daily",
    duration: 15,
    time: "18:30",
    why: "Clear, empathetic communication accelerates career growth and deepens relationships.",
    benefits: "Stronger confidence in presentations, interviews, and teamwork.",
    steps: [
      "Practice active listening without interrupting.",
      "Summarize key points concisely in conversations.",
      "Record or journal a 2-minute reflection on a daily interaction."
    ]
  },
  {
    title: "Learning New Skills",
    category: "Education and learning",
    icon: "🧠",
    difficulty: "Moderate",
    frequency: "Daily",
    duration: 30,
    time: "19:00",
    why: "30 minutes of deliberate practice daily equals 180+ hours of mastery per year.",
    benefits: "Future-proofs your career and keeps neuroplasticity high.",
    steps: [
      "Pick one core skill (coding, language, design) for 30 days.",
      "Practice actively by building mini-projects, not just watching tutorials.",
      "Log one takeaway after every session."
    ]
  },
  {
    title: "Maintaining Cleanliness & Tidy Space",
    category: "Lifestyle",
    icon: "✨",
    difficulty: "Easy",
    frequency: "Daily",
    duration: 10,
    time: "20:30",
    why: "External order directly reduces cognitive clutter and decision fatigue.",
    benefits: "Wake up to a calm, ready-to-work desk and room every morning.",
    steps: [
      "Run a 10-minute evening desk and room reset.",
      "Put items back in their designated home immediately.",
      "Make your bed right after waking up."
    ]
  },
  {
    title: "Practising Mindfulness",
    category: "Mental wellness",
    icon: "🧘",
    difficulty: "Easy",
    frequency: "Daily",
    duration: 10,
    time: "07:45",
    why: "Mindfulness trains your brain to respond thoughtfully instead of reacting impulsively.",
    benefits: "Lower cortisol, calmer focus, and improved emotional balance.",
    steps: [
      "Sit comfortably and focus on slow nasal breathing for 5–10 minutes.",
      "Notice wandering thoughts without judgment and return to breath.",
      "Write down 3 things you are grateful for."
    ]
  },
  {
    title: "Developing Creativity",
    category: "Creativity",
    icon: "🎨",
    difficulty: "Easy",
    frequency: "Daily",
    duration: 20,
    time: "17:30",
    why: "Creativity is a muscle strengthened by daily low-stakes experimentation.",
    benefits: "Innovative problem-solving across work and personal projects.",
    steps: [
      "Sketch, write, compose, or brainstorm for 15 minutes without editing.",
      "Keep an idea notebook for sudden inspirations.",
      "Explore a new creative prompt twice a week."
    ]
  },
  {
    title: "Improving Academic Performance",
    category: "Education and learning",
    icon: "🎓",
    difficulty: "Moderate",
    frequency: "Daily",
    duration: 45,
    time: "16:30",
    why: "Spaced repetition and active recall beat passive re-reading every time.",
    benefits: "Higher exam retention with less last-minute stress.",
    steps: [
      "Review class notes within 24 hours using active recall questions.",
      "Complete practice problems before checking solutions.",
      "Teach concepts aloud in simple language."
    ]
  }
];

let currentUser = null;
let calendarViewDate = new Date();
let currentHabitView = 'cards';

/* ==================== INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  try {
    const me = await api('/api/me');
    await loadUserData(me);
    launchApp();
  } catch {
    showAuthScreen();
  }
});

function getTodayStr(offsetDays = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

/* ==================== SERVER API & STORAGE ==================== */
async function api(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

// Load this user's saved data from the database (or create it on first login).
async function loadUserData(me) {
  const { data } = await api('/api/data');
  if (data) {
    currentUser = data;
  } else {
    currentUser = createDefaultUserObject(me.name, me.email);
    if (me.email === 'alex@zenithhabits.io') seedHistoryForUser(currentUser);
  }
  currentUser.name = me.name;
  currentUser.email = me.email;
  currentUser.settings = { sound: 'chime', soundEnabled: true, soundVolume: 35, ...(currentUser.settings || {}) };
  if (!data) await flushSave();
}

let saveTimer = null;
function flushSave() {
  clearTimeout(saveTimer); saveTimer = null;
  if (!currentUser) return Promise.resolve();
  return api('/api/data', 'PUT', { data: currentUser }).catch(err => showToast('Could not save to server: ' + err.message));
}

// Called everywhere the app changes data; saves to the database shortly after.
function saveCurrentUser() {
  if (!currentUser) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushSave, 400);
}

window.addEventListener('pagehide', () => {
  if (saveTimer && currentUser) {
    fetch('/api/data', { method: 'PUT', keepalive: true, credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data: currentUser }) });
  }
});

/* ==================== THEME MANAGEMENT ==================== */
function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeButtonIcon(savedTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(STORAGE_KEYS.THEME, next);
  updateThemeButtonIcon(next);
  if (currentUser && document.getElementById('page-progress').classList.contains('active')) {
    renderProgressPage();
  }
  showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} Mode`);
}

function updateThemeButtonIcon(theme) {
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

/* ==================== AUTHENTICATION ==================== */
function createDefaultUserObject(name, email) {
  return {
    name,
    email,
    bio: 'Building unstoppable daily momentum, 1% at a time.',
    dailyGoalPct: 80,
    categories: [...DEFAULT_CATEGORIES],
    habits: [],
    reflections: [],
    focusSessions: [],
    notifications: [
      {
        id: 'n1',
        title: 'Welcome to Zenith Habits!',
        message: 'Start by adding your first habit or exploring Discover Habits.',
        time: 'Just now',
        read: false
      }
    ],
    reminderPrefs: {
      waterTime: '10:30',
      waterEnabled: true,
      studyTime: '17:00',
      studyEnabled: true,
      quoteTime: '08:00',
      quoteEnabled: true
    },
    settings: { sound: 'chime', soundEnabled: true, soundVolume: 35 },
    unlockedMilestones: []
  };
}

function seedHistoryForUser(user) {
  const sampleHabits = [
    {
      id: 'h_1',
      name: 'Morning Hydration & Stretch',
      desc: 'Drink 500ml water and stretch for 10 minutes after waking up.',
      category: 'Health and fitness',
      schedule: 'Daily',
      duration: 15,
      time: '07:15',
      notes: 'Sets an energetic tone for the entire day.',
      reminder: true,
      completedDates: []
    },
    {
      id: 'h_2',
      name: 'Deep Focus Study Block',
      desc: 'Zero-phone Pomodoro session on priority coursework or coding.',
      category: 'Education and learning',
      schedule: 'Daily',
      duration: 45,
      time: '09:30',
      notes: 'Keep phone in another room.',
      reminder: true,
      completedDates: []
    },
    {
      id: 'h_3',
      name: 'Read 15 Pages Non-Fiction',
      desc: 'Read before checking social media or sleeping.',
      category: 'Personal development',
      schedule: 'Daily',
      duration: 20,
      time: '21:15',
      notes: 'Currently reading Atomic Habits.',
      reminder: true,
      completedDates: []
    },
    {
      id: 'h_4',
      name: 'Mindful Breathing & Gratitude',
      desc: '5 minutes of calm breathing + 3 gratitude notes.',
      category: 'Mental wellness',
      schedule: 'Daily',
      duration: 10,
      time: '08:00',
      notes: 'Reduces stress and sharpens clarity.',
      reminder: true,
      completedDates: []
    },
    {
      id: 'h_5',
      name: 'Evening Desk & Expense Reset',
      desc: 'Log daily expenses and clear workspace for tomorrow.',
      category: 'Productivity',
      schedule: 'Daily',
      duration: 10,
      time: '20:30',
      notes: 'Peace of mind before sleep.',
      reminder: false,
      completedDates: []
    }
  ];

  // Populate realistic completion history over the past 21 days including today
  for (let i = 20; i >= 0; i--) {
    const dateStr = getTodayStr(-i);
    sampleHabits.forEach((h, idx) => {
      if (i === 0) {
        if (idx < 3) h.completedDates.push(dateStr);
      } else if (i <= 7) {
        if ((i + idx) % 5 !== 0) h.completedDates.push(dateStr);
      } else {
        if ((i + idx) % 3 !== 0) h.completedDates.push(dateStr);
      }
    });
  }

  user.habits = sampleHabits;
  user.reflections = [
    { id: 'r1', date: getTodayStr(-1), text: 'Completed a 45-minute study sprint without touching my phone once!' },
    { id: 'r2', date: getTodayStr(-3), text: 'Putting running shoes beside the bed made morning movement effortless.' }
  ];
  user.focusSessions = [
    { id: 'fs1', mode: 'Pomodoro', minutes: 25, habit: 'Deep Focus Study Block', date: getTodayStr(0) },
    { id: 'fs2', mode: 'Study Timer', minutes: 45, habit: 'Deep Focus Study Block', date: getTodayStr(-1) }
  ];
}

function showAuthView(viewId) {
  ['login-view', 'signup-view', 'forgot-view'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById(viewId).classList.remove('hidden');
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁️';
  }
}

function updatePasswordStrength(pw) {
  const bar = document.getElementById('pw-strength-bar');
  const txt = document.getElementById('pw-strength-text');
  let score = 0;
  if (pw.length >= 6) score += 35;
  if (/[A-Z]/.test(pw) || /[0-9]/.test(pw)) score += 35;
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 10) score += 30;

  bar.style.width = `${score}%`;
  if (score < 40) {
    bar.style.background = '#ef4444';
    txt.textContent = 'Weak password';
  } else if (score < 75) {
    bar.style.background = '#f59e0b';
    txt.textContent = 'Good password';
  } else {
    bar.style.background = '#10b981';
    txt.textContent = 'Strong password';
  }
}

function showAuthAlert(elId, msg, isError = true) {
  const el = document.getElementById(elId);
  el.textContent = msg;
  el.className = `alert ${isError ? 'alert-error' : 'alert-success'}`;
  el.classList.remove('hidden');
}

async function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim().toLowerCase();
  const pw = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;

  if (pw.length < 8) return showAuthAlert('signup-alert', 'Password must be at least 8 characters.');
  if (pw !== confirm) return showAuthAlert('signup-alert', 'Passwords do not match.');

  try {
    const result = await api('/api/auth/register', 'POST', { name, email, password: pw });
    if (!result.verified) return showAuthAlert('signup-alert', result.message, false);
    await loadUserData(await api('/api/me'));
    launchApp(true);
  } catch (err) { showAuthAlert('signup-alert', err.message); }
}

async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const pw = document.getElementById('login-password').value;
  try {
    await api('/api/auth/login', 'POST', { email, password: pw });
    await loadUserData(await api('/api/me'));
    launchApp();
  } catch (err) { showAuthAlert('login-alert', err.message); }
}

async function loginDemoAccount() {
  try {
    await api('/api/auth/demo', 'POST', {});
    await loadUserData(await api('/api/me'));
    launchApp();
  } catch (err) { showAuthAlert('login-alert', err.message); }
}

function handleForgotPassword(e) {
  e.preventDefault();
  showAuthAlert('forgot-alert', 'Password reset by email is not set up yet.');
}

async function logoutUser() {
  await flushSave();
  try { await api('/api/auth/logout', 'POST', {}); } catch { /* session already gone */ }
  currentUser = null;
  closeProfileMenu();
  showAuthScreen();
  showToast('Logged out safely.');
}

function showAuthScreen() {
  document.getElementById('app-shell').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
}

function launchApp(isNewUser = false) {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app-shell').classList.remove('hidden');

  document.getElementById('header-username').textContent = currentUser.name.split(' ')[0];
  setHeaderAvatar();
  document.getElementById('dropdown-fullname').textContent = currentUser.name;
  document.getElementById('dropdown-email').textContent = currentUser.email;

  document.getElementById('filter-date').value = getTodayStr(0);

  populateCategorySelects();
  navigateTo(document.body.dataset.currentPage || 'home');
  startReminderScheduler();
  showToast(`Welcome back, ${currentUser.name.split(' ')[0]}! 🎉`);

  if (isNewUser) {
    openModal('onboarding-modal');
  }
}

/* ==================== NAVIGATION & MODALS ==================== */
function navigateTo(pageKey) {
  const pageFiles = { home: 'index.html', habits: 'habits.html', progress: 'progress.html', discover: 'discover.html', timer: 'timer.html', notifications: 'notifications.html', about: 'about.html', profile: 'profile.html', settings: 'settings.html' };
  if (pageFiles[pageKey] && document.body.dataset.currentPage !== pageKey) {
    window.location.href = pageFiles[pageKey];
    return;
  }
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageKey);
  });

  const target = document.getElementById(`page-${pageKey}`);
  if (target) target.classList.add('active');
  const sidebar = document.getElementById('mobile-sidebar');
  if (sidebar && window.innerWidth <= 900) sidebar.classList.add('hidden');

  if (pageKey === 'home') renderDashboard();
  if (pageKey === 'habits') renderHabitsPage();
  if (pageKey === 'progress') renderProgressPage();
  if (pageKey === 'discover') renderDiscoverPage();
  if (pageKey === 'timer') renderTimerPage();
  if (pageKey === 'notifications') renderNotificationsPage();
  if (pageKey === 'profile') renderProfilePage();
  if (pageKey === 'settings') renderSettingsPage();
}

function toggleSidebar() {
  document.getElementById('mobile-sidebar').classList.toggle('hidden');
}

function toggleProfileMenu() {
  document.getElementById('profile-menu').classList.toggle('hidden');
}

function closeProfileMenu() {
  document.getElementById('profile-menu').classList.add('hidden');
}

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/* ==================== STREAK & ANALYTICS CALCULATIONS ==================== */
function computeStreakStats() {
  const habits = currentUser.habits;
  if (!habits.length) return { currentStreak: 0, longestStreak: 0 };

  // Build map of date -> count of completed habits
  const dateCounts = {};
  habits.forEach(h => {
    (h.completedDates || []).forEach(d => {
      dateCounts[d] = (dateCounts[d] || 0) + 1;
    });
  });

  // Current streak: consecutive days ending today (or yesterday if today hasn't finished yet)
  let currentStreak = 0;
  let offset = 0;
  if (!dateCounts[getTodayStr(0)] && dateCounts[getTodayStr(-1)]) {
    offset = -1;
  }
  while (dateCounts[getTodayStr(offset)] > 0) {
    currentStreak++;
    offset--;
  }

  // Longest streak across all recorded dates
  const sortedDates = Object.keys(dateCounts).filter(d => dateCounts[d] > 0).sort();
  let longestStreak = 0;
  let running = 0;
  let prevTime = null;

  sortedDates.forEach(dateStr => {
    const t = new Date(dateStr + 'T00:00:00').getTime();
    if (prevTime !== null && Math.round((t - prevTime) / 86400000) === 1) {
      running++;
    } else {
      running = 1;
    }
    if (running > longestStreak) longestStreak = running;
    prevTime = t;
  });

  return { currentStreak, longestStreak: Math.max(longestStreak, currentStreak) };
}

function checkStreakMilestones(currentStreak) {
  const milestones = [3, 7, 14, 30, 100];
  milestones.forEach(m => {
    if (currentStreak >= m && !currentUser.unlockedMilestones.includes(m)) {
      currentUser.unlockedMilestones.push(m);
      saveCurrentUser();
      document.getElementById('celebration-title').textContent = `${m}-Day Consistency Streak!`;
      document.getElementById('celebration-desc').textContent = `Incredible discipline! You have maintained your daily habit momentum for ${m} consecutive days.`;
      openModal('celebration-modal');
      pushNotification(`🏅 Milestone Unlocked: ${m}-Day Streak!`, `Congratulations on reaching a ${m}-day streak!`);
    }
  });
}

/* ==================== 1. DASHBOARD RENDERING ==================== */
function renderDashboard() {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';
  document.getElementById('welcome-heading').textContent = `${greeting}, ${currentUser.name.split(' ')[0]}! 👋`;
  document.getElementById('today-date-label').textContent = 'Today';
  updateLiveClock();
  if (!window.zenithClockInterval) window.zenithClockInterval = setInterval(updateLiveClock, 1000);

  const quoteEl = document.getElementById('daily-quote-box');
  if (quoteEl && !quoteEl.style.backgroundImage) quoteEl.style.backgroundImage = "url(" + QUOTE_BACKGROUNDS[0] + " )";

  const today = getTodayStr(0);
  const habits = currentUser.habits;
  const completedToday = habits.filter(h => h.completedDates.includes(today));
  const pct = habits.length ? Math.round((completedToday.length / habits.length) * 100) : 0;

  // Progress Ring
  const ring = document.getElementById('dash-progress-ring');
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  ring.style.strokeDasharray = `${circumference} ${circumference}`;
  ring.style.strokeDashoffset = circumference - (pct / 100) * circumference;
  document.getElementById('dash-progress-pct').textContent = `${pct}%`;

  const { currentStreak, longestStreak } = computeStreakStats();
  document.getElementById('kpi-active-habits').textContent = habits.length;
  document.getElementById('kpi-current-streak').textContent = `${currentStreak} Days`;
  document.getElementById('kpi-completed-today').textContent = `${completedToday.length} / ${habits.length}`;
  document.getElementById('kpi-longest-streak').textContent = `${longestStreak} Days`;

  // Weekly Challenge Progress
  let activeDaysLast7 = 0;
  for (let i = 0; i < 7; i++) {
    const d = getTodayStr(-i);
    if (habits.filter(h => h.completedDates.includes(d)).length >= Math.min(3, Math.max(1, habits.length))) {
      activeDaysLast7++;
    }
  }
  const chPct = Math.round((activeDaysLast7 / 7) * 100);
  document.getElementById('challenge-progress-bar').style.width = `${chPct}%`;
  document.getElementById('challenge-progress-text').textContent = `${activeDaysLast7} / 7 days achieved`;
  document.getElementById('challenge-status-badge').textContent = activeDaysLast7 >= 7 ? 'Completed!' : 'In Progress';

  // Today's Tasks
  const todayList = document.getElementById('dash-today-list');
  if (!habits.length) {
    todayList.innerHTML = `<div class="text-muted text-sm">No habits yet. Click <strong>+ Quick-Add Habit</strong> or visit <strong>Discover Habits</strong>!</div>`;
  } else {
    todayList.innerHTML = habits.map(h => {
      const done = h.completedDates.includes(today);
      return `
        <div class="task-item ${done ? 'completed' : ''}">
          <div class="task-left">
            <button class="habit-check ${done ? 'checked' : ''}" onclick="toggleHabitCompletion('${h.id}', '${today}')">${done ? '✓' : ''}</button>
            <div>
              <strong class="task-title">${escapeHtml(h.name)}</strong>
              <div class="text-sm text-muted">${escapeHtml(h.category)} • ⏱️ ${h.duration}m • 🕒 ${h.time}</div>
            </div>
          </div>
          <span class="badge ${done ? 'badge-green' : 'badge-indigo'}">${done ? 'Done' : 'Pending'}</span>
        </div>
      `;
    }).join('');
  }

  // Upcoming Reminders
  const remindersList = document.getElementById('dash-reminders-list');
  const remHabits = habits.filter(h => h.reminder && !h.completedDates.includes(today)).slice(0, 4);
  remindersList.innerHTML = remHabits.length
    ? remHabits.map(h => `<div class="mini-item"><span>🔔 ${escapeHtml(h.name)}</span><strong>${h.time}</strong></div>`).join('')
    : `<div class="text-sm text-muted">All scheduled reminders for today are complete!</div>`;

  // Recently Completed
  const recentList = document.getElementById('dash-recent-list');
  recentList.innerHTML = completedToday.length
    ? completedToday.slice(0, 4).map(h => `<div class="mini-item"><span>✅ ${escapeHtml(h.name)}</span><span class="badge badge-green">Completed</span></div>`).join('')
    : `<div class="text-sm text-muted">Check off a habit to see your wins here.</div>`;

  // Milestone Badges
  const milestones = [
    { days: 3, title: '3-Day Spark', icon: '⚡' },
    { days: 7, title: '7-Day Warrior', icon: '🔥' },
    { days: 14, title: '14-Day Momentum', icon: '🚀' },
    { days: 30, title: '30-Day Master', icon: '🏆' },
    { days: 100, title: '100-Day Legend', icon: '👑' }
  ];
  document.getElementById('badges-grid').innerHTML = milestones.map(m => {
    const unlocked = longestStreak >= m.days || currentUser.unlockedMilestones.includes(m.days);
    return `
      <div class="badge-tile ${unlocked ? 'unlocked' : 'locked'}">
        <span class="badge-emoji">${m.icon}</span>
        <strong>${m.title}</strong>
        <p class="text-sm text-muted">${unlocked ? 'Unlocked!' : `Reach ${m.days} days`}</p>
      </div>
    `;
  }).join('');

  updateUnreadBadge();
}

const QUOTE_BACKGROUNDS = [
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
];
function rotateQuote() {
  const idx = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
  const quote = document.getElementById('daily-quote-box');
  quote.textContent = MOTIVATIONAL_QUOTES[idx];
  const safeIndex = idx % QUOTE_BACKGROUNDS.length
  quote.style.backgroundImage = `url("${QUOTE_BACKGROUNDS[safeIndex]}")`;
  quote.dataset.quoteIndex = idx;
}

/* ==================== 2. HABIT CRUD & TRACKER PAGE ==================== */
function populateCategorySelects() {
  const cats = currentUser.categories;
  const habitCat = document.getElementById('habit-category');
  const filterCat = document.getElementById('filter-category');

  habitCat.innerHTML = cats.map(c => `<option value="${escapeHtml(c.name)}">${c.icon} ${escapeHtml(c.name)}</option>`).join('');
  filterCat.innerHTML = `<option value="ALL">All Categories</option>` +
    cats.map(c => `<option value="${escapeHtml(c.name)}">${c.icon} ${escapeHtml(c.name)}</option>`).join('');
}

function addCustomCategory(e) {
  e.preventDefault();
  const name = document.getElementById('new-cat-name').value.trim();
  const icon = document.getElementById('new-cat-icon').value.trim() || '✨';
  if (!name) return;
  currentUser.categories.push({ name, icon });
  saveCurrentUser();
  populateCategorySelects();
  closeModal('category-modal');
  showToast(`Category "${name}" added!`);
}

function openHabitModal(habitId = null) {
  populateCategorySelects();
  const form = document.getElementById('habit-form');
  form.reset();
  document.getElementById('habit-id').value = '';

  if (habitId) {
    const h = currentUser.habits.find(item => item.id === habitId);
    if (!h) return;
    document.getElementById('habit-modal-title').textContent = 'Edit Habit';
    document.getElementById('habit-id').value = h.id;
    document.getElementById('habit-name').value = h.name;
    document.getElementById('habit-desc').value = h.desc || '';
    document.getElementById('habit-category').value = h.category;
    document.getElementById('habit-schedule').value = h.schedule;
    document.getElementById('habit-duration').value = h.duration;
    document.getElementById('habit-time').value = h.time;
    document.getElementById('habit-notes').value = h.notes || '';
    document.getElementById('habit-reminder').checked = !!h.reminder;
  } else {
    document.getElementById('habit-modal-title').textContent = 'Create New Habit';
    document.getElementById('habit-duration').value = 20;
    document.getElementById('habit-time').value = '08:00';
    document.getElementById('habit-reminder').checked = true;
  }
  openModal('habit-modal');
}

function saveHabit(e) {
  e.preventDefault();
  const id = document.getElementById('habit-id').value;
  const payload = {
    name: document.getElementById('habit-name').value.trim(),
    desc: document.getElementById('habit-desc').value.trim(),
    category: document.getElementById('habit-category').value,
    schedule: document.getElementById('habit-schedule').value,
    duration: parseInt(document.getElementById('habit-duration').value, 10) || 15,
    time: document.getElementById('habit-time').value,
    notes: document.getElementById('habit-notes').value.trim(),
    reminder: document.getElementById('habit-reminder').checked
  };

  if (id) {
    const idx = currentUser.habits.findIndex(h => h.id === id);
    if (idx > -1) {
      const previous = currentUser.habits[idx];
      currentUser.habits[idx] = {
        ...previous,
        ...payload,
        reminderRevision: (Number(previous.reminderRevision) || 0) + 1
      };
      showToast('Habit updated!');
    }
  } else {
    currentUser.habits.push({
      id: 'h_' + Date.now(),
      ...payload,
      reminderRevision: 1,
      completedDates: []
    });
    showToast('New habit created! 🎯');
  }

  saveCurrentUser();
  if (payload.reminder) {
    pushNotification(
      id ? '🔔 Habit reminder updated' : '🔔 Habit reminder set',
      `${payload.name} is scheduled for ${payload.time} (${payload.schedule}).`
    );
  }
  closeModal('habit-modal');
  renderDashboard();
  renderHabitsPage();
}

function deleteHabit(id) {
  if (!confirm('Delete this habit and its history?')) return;
  currentUser.habits = currentUser.habits.filter(h => h.id !== id);
  saveCurrentUser();
  renderDashboard();
  renderHabitsPage();
  if (document.getElementById('page-progress').classList.contains('active')) renderProgressPage();
  showToast('Habit deleted.');
}

function toggleHabitCompletion(habitId, dateStr = getTodayStr(0)) {
  const habit = currentUser.habits.find(h => h.id === habitId);
  if (!habit) return;

  const idx = habit.completedDates.indexOf(dateStr);
  if (idx > -1) {
    habit.completedDates.splice(idx, 1);
    showToast(`Unmarked "${habit.name}"`);
  } else {
    habit.completedDates.push(dateStr);
    showToast(`Completed "${habit.name}"! ✅`);
  }

  saveCurrentUser();
  const { currentStreak } = computeStreakStats();
  checkStreakMilestones(currentStreak);

  renderDashboard();
  renderHabitsPage();
  if (document.getElementById('page-progress').classList.contains('active')) {
    renderProgressPage();
  }
}

function switchHabitView(view) {
  currentHabitView = view;
  document.getElementById('habits-cards-container').classList.toggle('hidden', view !== 'cards');
  document.getElementById('habits-calendar-container').classList.toggle('hidden', view !== 'calendar');
  document.getElementById('btn-view-cards').className = `btn btn-sm ${view === 'cards' ? 'btn-primary' : 'btn-ghost'}`;
  document.getElementById('btn-view-calendar').className = `btn btn-sm ${view === 'calendar' ? 'btn-primary' : 'btn-ghost'}`;
  if (view === 'calendar') renderCalendarView();
}

function renderHabitsPage() {
  const search = (document.getElementById('habit-search').value || '').toLowerCase();
  const catFilter = document.getElementById('filter-category').value;
  const statusFilter = document.getElementById('filter-status').value;
  const targetDate = document.getElementById('filter-date').value || getTodayStr(0);

  currentUser.habits.forEach(h => { if (!Array.isArray(h.completedDates)) h.completedDates = []; });
  const filtered = currentUser.habits.filter(h => {
    const matchesText = h.name.toLowerCase().includes(search) || (h.notes || '').toLowerCase().includes(search);
    const matchesCat = catFilter === 'ALL' || h.category === catFilter;
    const isDone = h.completedDates.includes(targetDate);
    const matchesStatus = statusFilter === 'ALL' || (statusFilter === 'COMPLETED' && isDone) || (statusFilter === 'PENDING' && !isDone);
    return matchesText && matchesCat && matchesStatus;
  });

  const container = document.getElementById('habits-cards-container');
  if (!filtered.length) {
    container.innerHTML = `
      <div class="card" style="grid-column: 1 / -1; text-align:center; padding: 2.5rem;">
        <h3>No habits match your current filter</h3>
        <p class="text-muted mt-1">Try clearing filters or click <strong>+ Add New Habit</strong> to start building a new routine.</p>
      </div>
    `;
  } else {
    container.innerHTML = filtered.map(h => {
      const isDone = h.completedDates.includes(targetDate);
      // 7-day consistency percentage for this habit
      let last7Hits = 0;
      for (let i = 0; i < 7; i++) {
        if (h.completedDates.includes(getTodayStr(-i))) last7Hits++;
      }
      const consistencyPct = Math.round((last7Hits / 7) * 100);

      return `
        <div class="habit-card">
          <div class="habit-photo-wrap">
            <img class="habit-photo" src="${HABIT_PHOTOS[h.category] || 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=900&q=80'}" alt="${escapeHtml(h.category)} habit inspiration" loading="lazy" onerror="this.style.display='none'" />
          </div>
          <div class="habit-card-body">
            <div class="habit-card-top">
              <span class="badge badge-indigo">${escapeHtml(h.category)}</span>
              <span class="badge ${isDone ? 'badge-green' : 'badge-amber'}">${isDone ? '✓ Completed' : '⏳ Pending'}</span>
            </div>
            <h3 class="mt-2">${escapeHtml(h.name)}</h3>
            <p class="text-sm text-muted mt-1">${escapeHtml(h.desc || 'Consistent daily practice.')}</p>
            ${h.notes ? `<p class="text-sm mt-2"><em>📝 "${escapeHtml(h.notes)}"</em></p>` : ''}

            <div class="habit-meta-tags mt-3">
              <span>📅 ${escapeHtml(h.schedule)}</span>
              <span>⏱️ ${h.duration} mins</span>
              <span>🕒 ${h.time}</span>
              <span>${h.reminder ? '🔔 Reminder On' : '🔕 Muted'}</span>
            </div>

            <div class="mt-3">
              <div class="habit-progress-count">${last7Hits} out of 7 days completed · ${7 - last7Hits} days remaining</div>
              <div class="perf-row-top">
                <span>7-Day Consistency</span>
                <span>${consistencyPct}%</span>
              </div>
              <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${consistencyPct}%"></div></div>
            </div>
          </div>

          <div class="habit-card-actions">
            <button class="btn btn-sm ${isDone ? 'btn-secondary' : 'btn-primary'}" onclick="toggleHabitCompletion('${h.id}', '${targetDate}')">
              ${isDone ? '✓ Completed' : 'Mark Complete'}
            </button>
            <div class="btn-group">
              <button class="btn btn-sm btn-ghost" onclick="showHabitReport('${h.id}')">📊 View report</button>
              <button class="icon-btn" onclick="openHabitModal('${h.id}')" title="Edit Habit">✏️</button>
              <button class="icon-btn" onclick="deleteHabit('${h.id}')" title="Delete Habit">🗑️</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  if (currentHabitView === 'calendar') renderCalendarView();
}


function showHabitReport(habitId) {
  const habit = currentUser.habits.find(h => h.id === habitId);
  if (!habit) return;
  const dates = Array.isArray(habit.completedDates) ? habit.completedDates : [];
  const today = getTodayStr(0);
  const countInRange = days => {
    let count = 0;
    for (let i = 0; i < days; i++) if (dates.includes(getTodayStr(-i))) count++;
    return count;
  };
  const hits7 = countInRange(7);
  const hits30 = countInRange(30);
  const pct7 = Math.round(hits7 / 7 * 100);
  const pct30 = Math.round(hits30 / 30 * 100);
  let currentStreak = 0;
  for (let i = 0; i < 3650; i++) {
    if (dates.includes(getTodayStr(-i))) currentStreak++;
    else if (i === 0 && !dates.includes(today)) continue;
    else break;
  }
  const total = dates.length;
  const lastDone = dates.slice().sort().reverse()[0];
  const image = HABIT_PHOTOS[habit.category] || 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=900&q=80';
  document.getElementById('habit-report-title').textContent = habit.name;
  document.getElementById('habit-report-content').innerHTML = `
    <img class="report-hero-image" src="${image}" alt="${escapeHtml(habit.category)}" onerror="this.style.display='none'">
    <p class="text-muted report-description">${escapeHtml(habit.desc || 'Your personal habit progress overview.')}</p>
    <div class="report-kpis">
      <div class="report-kpi"><span>Last 7 days</span><strong>${pct7}%</strong><small>${hits7} of 7 days</small></div>
      <div class="report-kpi"><span>Last 30 days</span><strong>${pct30}%</strong><small>${hits30} of 30 days</small></div>
      <div class="report-kpi"><span>Total check-ins</span><strong>${total}</strong><small>All recorded time</small></div>
      <div class="report-kpi"><span>Current streak</span><strong>${currentStreak} 🔥</strong><small>Consecutive days</small></div>
    </div>
    <div class="report-progress-block">
      <div class="perf-row-top"><strong>7-day consistency</strong><span>${pct7}%</span></div>
      <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct7}%"></div></div>
      <div class="perf-row-top"><strong>30-day consistency</strong><span>${pct30}%</span></div>
      <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct30}%"></div></div>
    </div>
    <div class="report-details">
      <p><strong>Category:</strong> ${escapeHtml(habit.category)}</p>
      <p><strong>Schedule:</strong> ${escapeHtml(habit.schedule || 'Daily')}</p>
      <p><strong>Target:</strong> ${Number(habit.duration) || 0} minutes at ${escapeHtml(habit.time || 'Not set')}</p>
      <p><strong>Last completed:</strong> ${lastDone || 'No check-ins yet'}</p>
    </div>`;
  openModal('habit-report-modal');
}

function changeCalendarMonth(delta) {
  calendarViewDate.setMonth(calendarViewDate.getMonth() + delta);
  renderCalendarView();
}

function renderCalendarView() {
  const year = calendarViewDate.getFullYear();
  const month = calendarViewDate.getMonth();
  document.getElementById('calendar-month-title').textContent = calendarViewDate.toLocaleDateString('en-US', {
    month: 'long', year: 'numeric'
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = getTodayStr(0);
  const totalHabits = currentUser.habits.length;

  let html = '';
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="cal-day empty"></div>`;
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const doneCount = currentUser.habits.filter(h => h.completedDates.includes(dateStr)).length;
    html += `
      <div class="cal-day ${dateStr === todayStr ? 'today' : ''}" onclick="selectCalendarDate('${dateStr}')">
        <strong>${d}</strong>
        <span class="cal-dot-bar">${totalHabits ? `${doneCount}/${totalHabits}` : '-'}</span>
      </div>
    `;
  }
  document.getElementById('calendar-days-grid').innerHTML = html;
}

function selectCalendarDate(dateStr) {
  document.getElementById('filter-date').value = dateStr;
  switchHabitView('cards');
  renderHabitsPage();
  showToast(`Showing habit status for ${dateStr}`);
}

/* ==================== 3. PROGRESS & ANALYTICS PAGE ==================== */
function renderProgressPage() {
  const rangeDays = parseInt(document.getElementById('analytics-range').value, 10) || 30;
  const habits = currentUser.habits;
  const totalHabits = habits.length;

  const calcRate = (days) => {
    if (!totalHabits) return { pct: 0, completed: 0, missed: 0 };
    let completed = 0;
    const totalSlots = totalHabits * days;
    for (let i = 0; i < days; i++) {
      const d = getTodayStr(-i);
      completed += habits.filter(h => h.completedDates.includes(d)).length;
    }
    return {
      pct: Math.round((completed / totalSlots) * 100),
      completed,
      missed: Math.max(0, totalSlots - completed)
    };
  };

  const daily = calcRate(1);
  const weekly = calcRate(7);
  const monthly = calcRate(rangeDays);

  document.getElementById('stat-daily-pct').textContent = `${daily.pct}%`;
  document.getElementById('stat-weekly-pct').textContent = `${weekly.pct}%`;
  document.getElementById('stat-monthly-pct').textContent = `${monthly.pct}%`;
  document.getElementById('stat-total-completed').textContent = monthly.completed;
  document.getElementById('stat-total-missed').textContent = monthly.missed;

  drawTrendChart(rangeDays);
  drawDonutChart(monthly.completed, monthly.missed);
  drawWeeklyBarChart();
  renderIndividualHabitBars(rangeDays);
  renderReflections();
}

function drawTrendChart(days) {
  const canvas = document.getElementById('trendChart');
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#9ca3af' : '#6b7280';
  const gridColor = isDark ? '#24314d' : '#e5e7eb';

  const points = [];
  const labels = [];
  const totalHabits = currentUser.habits.length || 1;

  for (let i = days - 1; i >= 0; i--) {
    const dStr = getTodayStr(-i);
    const done = currentUser.habits.filter(hb => hb.completedDates.includes(dStr)).length;
    points.push(Math.round((done / totalHabits) * 100));
    labels.push(dStr.slice(5));
  }

  const padL = 42, padR = 20, padT = 20, padB = 32;
  const chartW = w - padL - padR;
  const chartH = h - padT - padB;

  ctx.strokeStyle = gridColor;
  ctx.fillStyle = textColor;
  ctx.font = '12px Inter, sans-serif';
  [0, 50, 100].forEach(val => {
    const y = padT + chartH - (val / 100) * chartH;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
    ctx.stroke();
    ctx.fillText(`${val}%`, 6, y + 4);
  });

  if (!points.length) return;
  const stepX = points.length > 1 ? chartW / (points.length - 1) : chartW;

  ctx.beginPath();
  points.forEach((val, idx) => {
    const x = padL + idx * stepX;
    const y = padT + chartH - (val / 100) * chartH;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#6366f1';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Fill gradient
  ctx.lineTo(padL + (points.length - 1) * stepX, padT + chartH);
  ctx.lineTo(padL, padT + chartH);
  ctx.closePath();
  ctx.fillStyle = 'rgba(99, 102, 241, 0.16)';
  ctx.fill();

  points.forEach((val, idx) => {
    const x = padL + idx * stepX;
    const y = padT + chartH - (val / 100) * chartH;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#10b981';
    ctx.fill();

    if (idx % Math.ceil(points.length / 7) === 0 || idx === points.length - 1) {
      ctx.fillStyle = textColor;
      ctx.fillText(labels[idx], x - 16, h - 10);
    }
  });
}

function drawDonutChart(completed, missed) {
  const canvas = document.getElementById('donutChart');
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const total = completed + missed || 1;
  const compAngle = (completed / total) * Math.PI * 2;
  const cx = w / 2, cy = h / 2 - 10, r = 78;

  // Missed slice
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 22;
  ctx.stroke();

  // Completed slice
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + compAngle);
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 22;
  ctx.stroke();

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  ctx.fillStyle = isDark ? '#f3f4f6' : '#111827';
  ctx.font = 'bold 20px Plus Jakarta Sans, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${Math.round((completed / total) * 100)}%`, cx, cy + 6);

  ctx.font = '12px Inter, sans-serif';
  ctx.fillStyle = '#10b981';
  ctx.fillText(`● Completed (${completed})`, cx - 60, h - 14);
  ctx.fillStyle = '#f59e0b';
  ctx.fillText(`● Missed (${missed})`, cx + 65, h - 14);
}

function drawWeeklyBarChart() {
  const canvas = document.getElementById('weeklyBarChart');
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#9ca3af' : '#6b7280';
  const totalHabits = currentUser.habits.length || 1;

  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dStr = d.toISOString().split('T')[0];
    const done = currentUser.habits.filter(hb => hb.completedDates.includes(dStr)).length;
    days.push({
      label: d.toLocaleDateString('en-US', { weekday: 'short' }),
      pct: Math.round((done / totalHabits) * 100)
    });
  }

  const barW = 34;
  const gap = (w - 60) / 7;
  days.forEach((item, idx) => {
    const x = 35 + idx * gap;
    const barH = (item.pct / 100) * 165;
    const y = 195 - barH;

    ctx.fillStyle = item.pct >= 75 ? '#10b981' : '#6366f1';
    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, 6);
    ctx.fill();

    ctx.fillStyle = textColor;
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.label, x + barW / 2, 218);
    ctx.fillText(`${item.pct}%`, x + barW / 2, y - 6);
  });
}

function renderIndividualHabitBars(days) {
  const container = document.getElementById('individual-habit-bars');
  if (!currentUser.habits.length) {
    container.innerHTML = `<p class="text-sm text-muted">Add habits to view per-habit performance breakdown.</p>`;
    return;
  }
  container.innerHTML = currentUser.habits.map(h => {
    let hits = 0;
    for (let i = 0; i < days; i++) {
      if (h.completedDates.includes(getTodayStr(-i))) hits++;
    }
    const pct = Math.round((hits / days) * 100);
    return `
      <div>
        <div class="perf-row-top">
          <span>${escapeHtml(h.name)}</span>
          <span>${hits}/${days} days (${pct}%)</span>
        </div>
        <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join('');
}

function addReflection(e) {
  e.preventDefault();
  const input = document.getElementById('reflection-input');
  const text = input.value.trim();
  if (!text) return;
  currentUser.reflections.unshift({
    id: 'r_' + Date.now(),
    date: getTodayStr(0),
    text
  });
  saveCurrentUser();
  input.value = '';
  renderReflections();
  showToast('Reflection saved!');
}

function renderReflections() {
  const list = document.getElementById('reflections-list');
  if (!currentUser.reflections.length) {
    list.innerHTML = `<p class="text-sm text-muted">No reflections logged yet.</p>`;
    return;
  }
  list.innerHTML = currentUser.reflections.map(r => `
    <div class="reflection-item">
      <div>
        <strong>${r.date}</strong>
        <p class="text-sm">${escapeHtml(r.text)}</p>
      </div>
    </div>
  `).join('');
}

function exportProgressCSV() {
  const rows = [['Habit Name', 'Category', 'Schedule', 'Duration (mins)', 'Total Completions']];
  currentUser.habits.forEach(h => {
    rows.push([`"${h.name}"`, `"${h.category}"`, h.schedule, h.duration, h.completedDates.length]);
  });
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `zenith-habits-report-${getTodayStr(0)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Progress report exported as CSV!');
}

/* ==================== 4. DISCOVER BETTER HABITS PAGE ==================== */
function renderDiscoverPage() {
  const query = (document.getElementById('discover-search').value || '').toLowerCase();
  const list = DISCOVER_HABITS.filter(item =>
    item.title.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query) ||
    item.why.toLowerCase().includes(query)
  );

  document.getElementById('discover-grid').innerHTML = list.map((item, idx) => `
    <div class="discover-card">
      <div>
        <div class="discover-art">${item.icon}</div>
        <div class="discover-body">
          <div class="habit-card-top">
            <span class="badge badge-indigo">${item.category}</span>
            <span class="badge badge-amber">${item.difficulty} • ${item.frequency}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="text-sm"><strong>Why it matters:</strong> ${item.why}</p>
          <p class="text-sm text-emerald"><strong>Key Benefits:</strong> ${item.benefits}</p>
          <strong class="text-sm mt-1">Actionable Steps:</strong>
          <ol class="discover-steps">
            ${item.steps.map(s => `<li>${s}</li>`).join('')}
          </ol>
        </div>
      </div>
      <div class="discover-footer">
        <button class="btn btn-primary w-full" onclick="addSuggestedHabit(${idx})">+ Add to My Habits</button>
      </div>
    </div>
  `).join('');
}

function addSuggestedHabit(index) {
  const item = DISCOVER_HABITS[index];
  if (!item) return;
  const exists = currentUser.habits.some(h => h.name.toLowerCase() === item.title.toLowerCase());
  if (exists) {
    showToast(`"${item.title}" is already in your tracker!`);
    return;
  }

  currentUser.habits.push({
    id: 'h_' + Date.now(),
    name: item.title,
    desc: item.steps.join(' '),
    category: item.category,
    schedule: item.frequency,
    duration: item.duration,
    time: item.time,
    notes: item.benefits,
    reminder: true,
    completedDates: []
  });
  saveCurrentUser();
  showToast(`Added "${item.title}" to your Habit Tracker! 🎉`);
}

/* ==================== 5. TIMERS & FOCUS TOOLS ==================== */
let timerState = {
  mode: 'pomodoro',
  totalSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  elapsedStopwatch: 0,
  intervalId: null,
  isRunning: false,
  laps: []
};

function renderTimerPage() {
  const sel = document.getElementById('focus-linked-habit');
  sel.innerHTML = `<option value="">-- General Deep Focus --</option>` +
    currentUser.habits.map(h => `<option value="${escapeHtml(h.name)}">${escapeHtml(h.name)}</option>`).join('');

  const sessions = currentUser.focusSessions || [];
  document.getElementById('focus-sessions-count').textContent = sessions.length;
  const totalMins = sessions.reduce((acc, s) => acc + s.minutes, 0);
  document.getElementById('focus-total-mins').textContent = `${totalMins}m`;

  const histEl = document.getElementById('focus-history-list');
  histEl.innerHTML = sessions.length
    ? sessions.slice(0, 6).map(s => `<div class="mini-item"><span>🎯 ${escapeHtml(s.mode)} (${escapeHtml(s.habit || 'General')})</span><strong>${s.minutes}m</strong></div>`).join('')
    : `<p class="text-sm text-muted">Complete a focus timer to log sessions here.</p>`;

  updateTimerDisplay();
}

function setTimerMode(mode) {
  pauseTimer();
  timerState.mode = mode;
  timerState.laps = [];
  document.getElementById('laps-container').classList.add('hidden');
  document.getElementById('laps-container').innerHTML = '';

  document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  document.getElementById('timer-lap-btn').classList.toggle('hidden', mode !== 'stopwatch');

  const labels = {
    pomodoro: 'Pomodoro Focus',
    study: 'Study Timer',
    break: 'Rest & Recharge Break',
    custom: 'Custom Countdown',
    stopwatch: 'Stopwatch Mode'
  };
  document.getElementById('timer-mode-label').textContent = labels[mode];
  applyTimerDurations();
}

function applyTimerDurations() {
  if (timerState.isRunning) return;
  const map = {
    pomodoro: (parseInt(document.getElementById('cfg-pomo').value, 10) || 25) * 60,
    study: (parseInt(document.getElementById('cfg-study').value, 10) || 45) * 60,
    break: (parseInt(document.getElementById('cfg-break').value, 10) || 5) * 60,
    custom: (parseInt(document.getElementById('cfg-custom').value, 10) || 15) * 60,
    stopwatch: 0
  };
  timerState.totalSeconds = map[timerState.mode];
  timerState.remainingSeconds = map[timerState.mode];
  timerState.elapsedStopwatch = 0;
  updateTimerDisplay();
}

function startTimer() {
  if (timerState.isRunning) return;
  timerState.isRunning = true;
  document.getElementById('timer-status-text').textContent = 'Session active... stay focused!';

  timerState.intervalId = setInterval(() => {
    if (timerState.mode === 'stopwatch') {
      timerState.elapsedStopwatch++;
      updateTimerDisplay();
    } else {
      timerState.remainingSeconds--;
      updateTimerDisplay();
      if (timerState.remainingSeconds <= 0) {
        completeFocusSession();
      }
    }
  }, 1000);
}

function pauseTimer() {
  timerState.isRunning = false;
  clearInterval(timerState.intervalId);
  document.getElementById('timer-status-text').textContent = 'Paused';
}

function resetTimer() {
  pauseTimer();
  timerState.laps = [];
  document.getElementById('laps-container').innerHTML = '';
  document.getElementById('laps-container').classList.add('hidden');
  document.getElementById('timer-status-text').textContent = 'Ready';
  applyTimerDurations();
}

function recordLap() {
  if (timerState.mode !== 'stopwatch') return;
  const box = document.getElementById('laps-container');
  box.classList.remove('hidden');
  timerState.laps.unshift(formatSeconds(timerState.elapsedStopwatch));
  box.innerHTML = timerState.laps.map((t, i) => `<div>Lap ${timerState.laps.length - i}: <strong>${t}</strong></div>`).join('');
}

function completeFocusSession() {
  pauseTimer();
  playChimeSound();
  const mins = Math.max(1, Math.round(timerState.totalSeconds / 60));
  const linkedHabit = document.getElementById('focus-linked-habit').value || 'Deep Focus';

  currentUser.focusSessions.unshift({
    id: 'fs_' + Date.now(),
    mode: timerState.mode.toUpperCase(),
    minutes: mins,
    habit: linkedHabit,
    date: getTodayStr(0)
  });
  saveCurrentUser();
  renderTimerPage();

  const msg = `Your ${mins}-minute ${timerState.mode} session is complete!`;
  pushNotification('⏱️ Focus Session Complete!', msg);
  sendSystemNotification('Focus Session Complete!', msg);
  showToast(msg);
  resetTimer();
}

function updateTimerDisplay() {
  const secs = timerState.mode === 'stopwatch' ? timerState.elapsedStopwatch : timerState.remainingSeconds;
  document.getElementById('timer-display').textContent = formatSeconds(secs);

  const ring = document.getElementById('timer-progress-ring');
  const radius = 106;
  const circumference = 2 * Math.PI * radius;
  ring.style.strokeDasharray = `${circumference} ${circumference}`;

  let fraction = 1;
  if (timerState.mode !== 'stopwatch' && timerState.totalSeconds > 0) {
    fraction = timerState.remainingSeconds / timerState.totalSeconds;
  }
  ring.style.strokeDashoffset = circumference * (1 - fraction);
}

function formatSeconds(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function playChimeSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.7);
  } catch (e) {}
}

/* ==================== 6. NOTIFICATIONS & REMINDERS ==================== */
function renderNotificationsPage() {
  const prefs = currentUser.reminderPrefs;
  document.getElementById('rem-water-time').value = prefs.waterTime;
  document.getElementById('rem-water-enabled').checked = prefs.waterEnabled;
  document.getElementById('rem-study-time').value = prefs.studyTime;
  document.getElementById('rem-study-enabled').checked = prefs.studyEnabled;
  document.getElementById('rem-quote-time').value = prefs.quoteTime;
  document.getElementById('rem-quote-enabled').checked = prefs.quoteEnabled;

  const habitRemList = document.getElementById('habit-reminders-manage-list');
  habitRemList.innerHTML = currentUser.habits.length
    ? currentUser.habits.map(h => `
        <div class="mini-item">
          <span>${escapeHtml(h.name)} (${h.time})</span>
          <label class="reminder-toggle-label"><input type="checkbox" ${h.reminder ? 'checked' : ''} onchange="toggleHabitReminder('${h.id}', this.checked, this)" /><span>${h.reminder ? 'Reminder on' : 'Reminder off'}</span></label>
        </div>
      `).join('')
    : `<p class="text-sm text-muted">No habits configured yet.</p>`;

  const feed = document.getElementById('notifications-feed');
  feed.innerHTML = currentUser.notifications.length
    ? currentUser.notifications.map(n => `
        <div class="notif-item ${n.read ? 'read' : ''}">
          <div>
            <strong>${escapeHtml(n.title)}</strong>
            <p class="text-sm">${escapeHtml(n.message)}</p>
            <small class="text-muted">${n.time}</small>
          </div>
          ${!n.read ? `<button class="btn btn-sm btn-ghost" onclick="markNotificationRead('${n.id}')">Mark Read</button>` : ''}
        </div>
      `).join('')
    : `<p class="text-sm text-muted">No notifications yet.</p>`;

  updateUnreadBadge();
}

function saveReminderPrefs() {
  currentUser.reminderPrefs = {
    waterTime: document.getElementById('rem-water-time').value,
    waterEnabled: document.getElementById('rem-water-enabled').checked,
    studyTime: document.getElementById('rem-study-time').value,
    studyEnabled: document.getElementById('rem-study-enabled').checked,
    quoteTime: document.getElementById('rem-quote-time').value,
    quoteEnabled: document.getElementById('rem-quote-enabled').checked
  };
  saveCurrentUser();
  showToast('Reminder schedules saved!');
}

function toggleHabitReminder(id, enabled, checkbox) {
  const h = currentUser.habits.find(item => item.id === id);
  if (h) {
    h.reminder = enabled;
    if (enabled) h.reminderRevision = (Number(h.reminderRevision) || 0) + 1;
    saveCurrentUser();
    const label = checkbox && checkbox.closest('.reminder-toggle-label');
    if (label) label.querySelector('span').textContent = enabled ? 'Reminder on' : 'Reminder off';
    showToast(`Reminder ${enabled ? 'enabled' : 'disabled'} for ${h.name}`);
    if (enabled) pushNotification('🔔 Habit reminder enabled', `${h.name} will remind you at ${h.time} (${h.schedule}).`);
  }
}

function pushNotification(title, message) {
  currentUser.notifications.unshift({
    id: 'n_' + Date.now(),
    title,
    message,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    read: false
  });
  saveCurrentUser();
  updateUnreadBadge();
  playNotificationSound();
  if (document.body.dataset.currentPage === 'notifications') renderNotificationsPage();
}

/* Check due reminders while the app is open. A per-user day/key record prevents
   duplicates when the user changes pages or the tab regains focus. */
let reminderSchedulerId = null;
function startReminderScheduler() {
  if (reminderSchedulerId) clearInterval(reminderSchedulerId);
  checkScheduledReminders();
  reminderSchedulerId = setInterval(checkScheduledReminders, 15000);
  document.removeEventListener('visibilitychange', checkScheduledReminders);
  document.addEventListener('visibilitychange', checkScheduledReminders);
}
function checkScheduledReminders() {
  if (!currentUser || document.visibilityState === 'hidden') return;
  const now = new Date();
  const date = getTodayStr();
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  currentUser.sentReminderKeys = currentUser.sentReminderKeys || {};
  const due = [];
  (currentUser.habits || []).forEach(habit => {
    if (habit.reminder && habit.time === time && !(habit.completedDates || []).includes(date)) {
      due.push({ key: `habit:${habit.id}:revision:${Number(habit.reminderRevision) || 0}`, title: `🔔 Habit Reminder: ${habit.name}`, message: `Time for your ${habit.name} habit.` });
    }
  });
  const prefs = currentUser.reminderPrefs || {};
  [
    { key: 'water', enabled: prefs.waterEnabled, at: prefs.waterTime, title: '💧 Hydration check-in', message: 'Take a sip of water and keep your day moving.' },
    { key: 'study', enabled: prefs.studyEnabled, at: prefs.studyTime, title: '📚 Study reminder', message: 'Your scheduled study session is ready when you are.' },
    { key: 'quote', enabled: prefs.quoteEnabled, at: prefs.quoteTime, title: '🌱 Daily motivation', message: MOTIVATIONAL_QUOTES[now.getDate() % MOTIVATIONAL_QUOTES.length] }
  ].forEach(item => { if (item.enabled && item.at === time) due.push(item); });

  due.forEach(item => {
    const key = `${date}:${item.key}`;
    if (currentUser.sentReminderKeys[key]) return;
    currentUser.sentReminderKeys[key] = true;
    pushNotification(item.title, item.message);
    sendSystemNotification(item.title, item.message);
  });
}

function markNotificationRead(id) {
  const n = currentUser.notifications.find(item => item.id === id);
  if (n) n.read = true;
  saveCurrentUser();
  renderNotificationsPage();
}

function markAllNotificationsRead() {
  currentUser.notifications.forEach(n => n.read = true);
  saveCurrentUser();
  renderNotificationsPage();
  showToast('All notifications marked as read.');
}

function clearNotifications() {
  currentUser.notifications = [];
  saveCurrentUser();
  renderNotificationsPage();
}

function updateUnreadBadge() {
  const count = currentUser.notifications.filter(n => !n.read).length;
  const badge = document.getElementById('nav-unread-badge');
  badge.textContent = count;
  badge.style.display = count > 0 ? 'inline-block' : 'none';
}

function requestBrowserNotificationPermission() {
  if (!('Notification' in window)) {
    showToast('Browser notifications are not supported on this device.');
    return;
  }
  Notification.requestPermission().then(perm => {
    showToast(perm === 'granted' ? 'Browser notifications enabled! 🔔' : 'Notification permission declined.');
  });
}

function sendSystemNotification(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, { body });
  }
}

function triggerTestNotification() {
  const msg = '💧 Hydration & Habit Check-in: Take a sip of water and review today’s habits!';
  pushNotification('🔔 Smart Habit Reminder', msg);
  sendSystemNotification('Zenith Habits Reminder', msg);
  renderNotificationsPage();
  showToast(msg);
}

/* ==================== 7. PROFILE & SETTINGS ==================== */
function renderProfilePage() {
  document.getElementById('prof-name').value = currentUser.name;
  document.getElementById('prof-email').value = currentUser.email;
  document.getElementById('prof-bio').value = currentUser.bio || '';
  document.getElementById('prof-goal').value = currentUser.dailyGoalPct || 80;
  const preview = document.getElementById('profile-photo-preview');
  if (preview) preview.src = currentUser.avatarData || makeDefaultAvatar(currentUser.name);
  const avatarChoice = document.getElementById('avatar-choice');
  if (avatarChoice) avatarChoice.value = currentUser.avatarChoice || '';
  setHeaderAvatar();
}

function updateProfile(e) {
  e.preventDefault();
  currentUser.name = document.getElementById('prof-name').value.trim();
  currentUser.bio = document.getElementById('prof-bio').value.trim();
  currentUser.dailyGoalPct = parseInt(document.getElementById('prof-goal').value, 10) || 80;
  saveCurrentUser();

  document.getElementById('header-username').textContent = currentUser.name.split(' ')[0];
  setHeaderAvatar();
  document.getElementById('dropdown-fullname').textContent = currentUser.name;
  showToast('Profile settings saved!');
}

function updateLiveClock() {
  const now = new Date();
  const timeEl = document.getElementById('live-clock');
  const dateEl = document.getElementById('live-day-date');
  if (timeEl) timeEl.textContent = now.toLocaleTimeString(undefined, {hour:'2-digit', minute:'2-digit', second:'2-digit'});
  if (dateEl) dateEl.textContent = now.toLocaleDateString(undefined, {weekday:'long', month:'long', day:'numeric', year:'numeric'});
}
function makeDefaultAvatar(name='Zenith') {
  const initial = String(name || 'Z').trim().charAt(0).toUpperCase() || 'Z';
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="100%" height="100%" rx="80" fill="#e0e7ff"/><circle cx="80" cy="58" r="30" fill="#818cf8"/><path d="M25 150c8-35 29-50 55-50s47 15 55 50" fill="#818cf8"/><text x="80" y="85" text-anchor="middle" font-family="Arial" font-size="1" fill="#fff">${initial}</text></svg>`)}`;
}
function setHeaderAvatar() {
  const avatar = document.getElementById('header-avatar');
  if (!avatar || !currentUser) return;
  if (currentUser.avatarData) avatar.innerHTML = `<img src="${currentUser.avatarData}" alt="Profile" class="header-avatar-img">`;
  else avatar.textContent = (currentUser.name || 'Z').charAt(0).toUpperCase();
}
function handleProfilePhoto(event) {
  const file = event.target.files && event.target.files[0];
  if (!file || !file.type.startsWith('image/')) return showToast('Please select an image file.');
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image(); image.onload = () => {
      const canvas = document.createElement('canvas'); const max = 360;
      const scale = Math.min(1, max / Math.max(image.width, image.height));
      canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale);
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      currentUser.avatarData = canvas.toDataURL('image/jpeg', .82); saveCurrentUser();
      const preview = document.getElementById('profile-photo-preview'); if (preview) preview.src = currentUser.avatarData;
      setHeaderAvatar(); showToast('Profile picture updated!');
    }; image.src = reader.result;
  }; reader.readAsDataURL(file);
}
function resetProfilePhoto() {
  delete currentUser.avatarData; saveCurrentUser();
  const preview = document.getElementById('profile-photo-preview'); if (preview) preview.src = makeDefaultAvatar(currentUser.name);
  setHeaderAvatar(); showToast('Default avatar restored.');
}
function chooseBuiltInAvatar(value) {
  if (!currentUser) return;
  currentUser.avatarChoice = value;
  if (value) currentUser.avatarData = makeCuteAvatar(value);
  else delete currentUser.avatarData;
  saveCurrentUser();
  const preview = document.getElementById('profile-photo-preview');
  if (preview) preview.src = currentUser.avatarData || makeDefaultAvatar(currentUser.name);
  setHeaderAvatar();
}
function makeCuteAvatar(choice) {
  const faces = {sun:'🐻', moon:'🐱', leaf:'🐰', star:'🦊', cloud:'🐼', flower:'🐸'};
  const colors = {sun:'#fde68a', moon:'#ddd6fe', leaf:'#bbf7d0', star:'#fed7aa', cloud:'#bfdbfe', flower:'#fbcfe8'};
  const face = faces[choice] || faces.sun;
  const color = colors[choice] || colors.sun;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" rx="80" fill="${color}"/><text x="80" y="111" text-anchor="middle" font-size="92">${face}</text></svg>`)}`;
}
function playNotificationSound(preview = false) {
  const prefs = currentUser && currentUser.settings || {};
  if ((!preview && !prefs.soundEnabled) || !prefs.sound || !navigator.userActivation || !navigator.userActivation.hasBeenActive) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = ctx.createOscillator(); const gain = ctx.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = prefs.sound === 'chime' ? 880 : prefs.sound === 'soft' ? 523 : 660;
    gain.gain.value = Math.max(0, Math.min(1, Number(prefs.soundVolume ?? 35) / 100)) * 0.12;
    oscillator.connect(gain); gain.connect(ctx.destination); oscillator.start(); oscillator.stop(ctx.currentTime + .18);
    oscillator.onended = () => ctx.close();
  } catch (_) { /* Audio is an optional enhancement; browser settings take priority. */ }
}
function previewNotificationSound() { playNotificationSound(true); }
function renderSettingsPage() {
  const prefs = currentUser.settings || {};
  const enabled = document.getElementById('email-reminders-enabled');
  const time = document.getElementById('reminder-time');
  const email = document.getElementById('reminder-email');
  const motivation = document.getElementById('daily-motivation-enabled');
  if (enabled) enabled.checked = !!prefs.emailReminders;
  if (time) time.value = prefs.reminderTime || '20:00';
  if (email) email.value = currentUser.email;
  if (motivation) motivation.checked = !!prefs.motivationalReminders;
  const sound = document.getElementById('notification-sound');
  const soundEnabled = document.getElementById('notification-sound-enabled');
  const volume = document.getElementById('notification-sound-volume');
  if (sound) sound.value = prefs.sound || 'chime';
  if (soundEnabled) soundEnabled.checked = prefs.soundEnabled !== false;
  if (volume) volume.value = prefs.soundVolume ?? 35;
  const volumeValue = document.getElementById('sound-volume-value');
  if (volume && volumeValue) volumeValue.textContent = `${volume.value}%`;
}
function saveSettings(event) {
  event.preventDefault();
  currentUser.settings = currentUser.settings || {};
  currentUser.settings.emailReminders = document.getElementById('email-reminders-enabled').checked;
  currentUser.settings.reminderTime = document.getElementById('reminder-time').value || '20:00';
  currentUser.settings.motivationalReminders = document.getElementById('daily-motivation-enabled').checked;
  currentUser.settings.sound = document.getElementById('notification-sound')?.value || 'chime';
  currentUser.settings.soundEnabled = document.getElementById('notification-sound-enabled')?.checked !== false;
  currentUser.settings.soundVolume = Math.max(0, Math.min(100, Number(document.getElementById('notification-sound-volume')?.value || 35)));
  saveCurrentUser();
  showToast('Reminder preferences saved locally. Email delivery is not connected yet.');
}

function seedSampleDataForCurrentUser() {
  seedHistoryForUser(currentUser);
  saveCurrentUser();
  renderDashboard();
  showToast('21-day sample habit data loaded!');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
