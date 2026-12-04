const baitSamples = [
  {
    channel: "SMS ALERT",
    sender: "SENDER: +1-555-0194-BANK",
    message: "\"URGENT: Your account will be suspended in 2 hours. Verify at http://secure-bank-login-check.xyz\"",
    isPhish: true,
    reason: "Artificial urgency (2 hours), suspicious .xyz domain, and unsolicited link asking for account verification."
  },
  {
    channel: "EMAIL NOTICE",
    sender: "SENDER: security@university-it.edu",
    message: "\"Reminder: Your campus portal password expires in 14 days. You can update it anytime in Settings > Security.\"",
    isPhish: false,
    reason: "No panic threat, normal 14-day window, and directs you to navigate inside the official portal yourself."
  },
  {
    channel: "AI VOICE + TEXT",
    sender: "SENDER: Billing Support (+1-800-555-0148)",
    message: "\"Hi, I'm calling from fraud protection—a cloned voice message says your card was charged $890. Tap here to cancel now.\"",
    isPhish: true,
    reason: "AI voice/urgency combo pushing immediate action via an unverified link instead of calling the official number on your card."
  }
];

let baitIndex = 0;

function renderBaitSample() {
  const sample = baitSamples[baitIndex];
  const counterEl = document.getElementById('baitCounter');
  const channelEl = document.getElementById('baitChannel');
  const senderEl = document.getElementById('baitSender');
  const msgEl = document.getElementById('baitMessage');
  const fbEl = document.getElementById('baitFeedback');

  if (counterEl) counterEl.textContent = `Sample ${baitIndex + 1} of ${baitSamples.length}`;
  if (channelEl) channelEl.textContent = sample.channel;
  if (senderEl) senderEl.textContent = sample.sender;
  if (msgEl) msgEl.textContent = sample.message;
  if (fbEl) {
    fbEl.style.display = 'none';
    fbEl.innerHTML = '';
    fbEl.classList.remove('is-safe');
  }
}

function answerBait(userPickedPhish) {
  const sample = baitSamples[baitIndex];
  const fbEl = document.getElementById('baitFeedback');
  if (!fbEl) return;

  const isCorrect = userPickedPhish === sample.isPhish;
  const verdictLabel = sample.isPhish ? 'PHISHING BAIT' : 'LEGITIMATE MESSAGE';
  fbEl.classList.toggle('is-safe', !sample.isPhish);
  fbEl.style.display = 'block';
  fbEl.innerHTML = `<span class="feedback-badge">${isCorrect ? 'SPOT ON' : 'WATCH OUT'} · ${verdictLabel}</span> ${sample.reason}`;
}

function nextBaitSample() {
  baitIndex = (baitIndex + 1) % baitSamples.length;
  renderBaitSample();
}

const guideTopics = {
  email: {
    icon: "✉️",
    title: "Email Phishing",
    desc: "Deceptive emails impersonating trusted organizations, bosses, or services to steal credentials or trigger wire transfers.",
    anatomy: [
      ["The Bait", "Urgent invoice, missed delivery, HR policy update, or account lock warning."],
      ["The Hook", "Lookalike login page or malicious attachment disguised as a PDF/document."],
      ["The Catch", "Harvested passwords, MFA tokens, or unauthorized financial transfers."]
    ],
    warnings: [
      "Sender display name matches a real brand, but the actual email address uses a lookalike domain.",
      "High-pressure deadlines ('within 24 hours') designed to rush you past verification.",
      "Generic greetings or mismatched reply-to addresses."
    ],
    checkQ: "Quick Check: An email claims your cloud storage is full and gives a 'Keep My Files' login button. What should you do?",
    checkOpts: [
      { label: "Click & sign in quickly", correct: false, msg: "Careful—phishing pages often mimic cloud login screens to steal credentials." },
      { label: "Open the official site directly", correct: true, msg: "Correct! Always check account status by opening your bookmarked or official app directly." }
    ]
  },
  smishing: {
    icon: "📱",
    title: "SMS / Text (Smishing)",
    desc: "Short text messages exploiting mobile convenience—package alerts, bank OTPs, tolls, or government notices.",
    anatomy: [
      ["The Bait", "Undelivered parcel, bank security alert, or toll balance notice."],
      ["The Hook", "Shortened or unfamiliar link opening a mobile credential form."],
      ["The Catch", "Mobile banking compromise, SIM/account takeover, or card theft."]
    ],
    warnings: [
      "Unexpected delivery or banking texts containing links.",
      "Requests to forward or enter a one-time passcode (OTP).",
      "Pressure to pay a small fee immediately to release a package."
    ],
    checkQ: "Quick Check: You get a text about a failed delivery with a link to re-enter your address and card fee. Best move?",
    checkOpts: [
      { label: "Ignore & check carrier app", correct: true, msg: "Spot on! Verify deliveries inside the official carrier app or website, never via random SMS links." },
      { label: "Pay the small fee to clear it", correct: false, msg: "Attackers often use small fees to capture card details and trigger larger charges." }
    ]
  },
  spear: {
    icon: "🎯",
    title: "Spear Phishing",
    desc: "Targeted lures tailored to your specific role, project, workplace, or personal context rather than a generic blast.",
    anatomy: [
      ["The Bait", "References real coworkers, projects, schedules, or vendor workflows."],
      ["The Hook", "Personalized document share, urgent request, or spoofed internal thread."],
      ["The Catch", "High-impact access to sensitive files, systems, or approvals."]
    ],
    warnings: [
      "Message knows your team or task yet asks you to bypass standard approval steps.",
      "Sudden change in payment instructions or file-sharing permissions.",
      "Urgency framed as helping a colleague or executive."
    ],
    checkQ: "Quick Check: A message appearing to come from a manager asks for urgent gift cards or credentials off-channel. What do you do?",
    checkOpts: [
      { label: "Verify via a known channel", correct: true, msg: "Great instinct! Confirm unusual requests using an already-trusted phone number or chat channel." },
      { label: "Reply fast so they aren't kept waiting", correct: false, msg: "Manufactured urgency is a classic spear-phishing lever—pause and verify first." }
    ]
  },
  aiphishing: {
    icon: "🤖",
    title: "AI-Powered Phishing",
    desc: "Attackers use generative AI and voice cloning to craft fluent, hyper-personalized messages and realistic audio lures.",
    anatomy: [
      ["The Bait", "Polished, grammatically natural messages or cloned familiar voices."],
      ["The Hook", "Convincing pretext combining personal context with emotional urgency."],
      ["The Catch", "Bypassing traditional 'bad grammar' red flags to trick targets."]
    ],
    warnings: [
      "Don't rely solely on spelling or grammar anymore—AI writes smoothly in many languages.",
      "Voice notes or calls asking for money or secret codes can be synthetically cloned.",
      "Use a shared verification phrase or callback with family/team members."
    ],
    checkQ: "Quick Check: You receive a voice message sounding like a friend asking for urgent help. How can you stay safe?",
    checkOpts: [
      { label: "Call them back on their real number", correct: true, msg: "Smart move! Calling back on a verified number helps confirm identity beyond a voice clip." },
      { label: "Trust it because the voice sounds exact", correct: false, msg: "Voice cloning can imitate tone closely—always verify independently." }
    ]
  },
  links: {
    icon: "🔗",
    title: "Malicious Links & URLs",
    desc: "Fake domains, typosquats, and deceptive redirects built to look like legitimate sign-in or payment pages.",
    anatomy: [
      ["The Bait", "Promising 'Security Check', 'Claim Reward', or 'View Document'."],
      ["The Hook", "Lookalike domain (e.g., extra letters, hyphens, or different top-level domain)."],
      ["The Catch", "Session hijacking, credential capture, or malware download."]
    ],
    warnings: [
      "Inspect the actual domain name right before the first single slash (/).",
      "Watch for lookalike characters or extra words attached to a brand name.",
      "Avoid logging into sensitive accounts from links inside messages."
    ],
    checkQ: "Quick Check: A link reads 'account-security-verify.com/login'. What does that tell you?",
    checkOpts: [
      { label: "Treat with caution & verify domain", correct: true, msg: "Exactly! The root domain is not the official brand—navigate directly instead." },
      { label: "It has 'security' in it, so it's safe", correct: false, msg: "Attackers frequently put words like 'security' or 'verify' inside fake domains." }
    ]
  }
};

let activeGuideKey = 'email';

function renderGuideTabs() {
  const container = document.getElementById('guideTabs');
  if (!container) return;
  container.innerHTML = Object.entries(guideTopics).map(([key, item]) => `
    <button class="guide-tab ${key === activeGuideKey ? 'active' : ''}" onclick="selectGuideTopic('${key}')">
      ${item.icon} ${item.title}
    </button>
  `).join('');
}

function selectGuideTopic(key) {
  activeGuideKey = key;
  renderGuideTabs();
  renderGuideContent();
}

function renderGuideContent() {
  const topic = guideTopics[activeGuideKey];
  const panel = document.getElementById('guideContent');
  if (!topic || !panel) return;

  panel.innerHTML = `
    <div class="guide-content-header">
      <div>
        <h3>${topic.title}</h3>
        <p>${topic.desc}</p>
      </div>
    </div>
    <div class="anatomy-title">Anatomy of the Lure</div>
    <div class="anatomy-list">
      ${topic.anatomy.map(([stage, detail]) => `
        <div class="anatomy-row"><strong>${stage}:</strong> ${detail}</div>
      `).join('')}
    </div>
    <div class="anatomy-title">Warning Signs to Spot</div>
    <ul class="warning-list">
      ${topic.warnings.map(w => `<li>${w}</li>`).join('')}
    </ul>
    <div class="quick-check-box">
      <h4>${topic.checkQ}</h4>
      <div class="qc-options">
        ${topic.checkOpts.map((opt, idx) => `
          <button class="btn-outline" onclick="runGuideCheck(${idx})">${opt.label}</button>
        `).join('')}
      </div>
      <p id="guideCheckFeedback" style="margin-top:0.75rem;font-size:0.9rem;font-weight:600;"></p>
    </div>
  `;
}

function runGuideCheck(optIndex) {
  const topic = guideTopics[activeGuideKey];
  const opt = topic.checkOpts[optIndex];
  const fb = document.getElementById('guideCheckFeedback');
  if (!fb || !opt) return;
  fb.textContent = opt.msg;
  fb.style.color = opt.correct ? '#34d399' : '#fbbf24';
}

const initialPosts = [
  {
    id: 1,
    author: "Mara Santos",
    role: "CS Student",
    time: "2h ago",
    category: "SMS / Smishing",
    body: "Got a text saying my parcel couldn't be delivered with a shortened link asking for a ₱35 redelivery fee. Checked the official courier app instead—no pending fee at all!",
    helpful: 18,
    voted: false
  },
  {
    id: 2,
    author: "Devon Reyes",
    role: "Junior Analyst",
    time: "5h ago",
    category: "AI Phishing",
    body: "A voice message sounded eerily like a teammate asking to send a file quickly. Calling them directly on our usual channel saved us from falling for a synthetic clip.",
    helpful: 24,
    voted: false
  },
  {
    id: 3,
    author: "Nadia Lim",
    role: "Educator",
    time: "1d ago",
    category: "Email Phishing",
    body: "Teaching students to look at the actual sender domain—not just the display name—has been the single clearest habit for catching fake account alerts.",
    helpful: 31,
    voted: false
  },
  {
    id: 4,
    author: "Tariq Cruz",
    role: "Freelancer",
    time: "2d ago",
    category: "Safe Habits",
    body: "Turning on authenticator-based 2FA and bookmarking login pages instead of clicking email buttons cut my stress whenever urgent-looking alerts pop up.",
    helpful: 15,
    voted: false
  }
];

let communityPosts = [...initialPosts];
let activeCategoryFilter = 'All';
const categories = ['All', 'Email Phishing', 'SMS / Smishing', 'AI Phishing', 'Safe Habits'];

function renderFilterBar() {
  const bar = document.getElementById('filterBar');
  if (!bar) return;
  bar.innerHTML = categories.map(cat => `
    <button class="filter-pill ${cat === activeCategoryFilter ? 'active' : ''}" onclick="setCategoryFilter('${cat}')">
      ${cat}
    </button>
  `).join('');
}

function setCategoryFilter(cat) {
  activeCategoryFilter = cat;
  renderFilterBar();
  renderPosts();
}

function renderPosts() {
  const list = document.getElementById('postList');
  if (!list) return;

  const filtered = activeCategoryFilter === 'All'
    ? communityPosts
    : communityPosts.filter(p => p.category === activeCategoryFilter);

  if (!filtered.length) {
    list.innerHTML = `<div class="glass-card"><p style="color:var(--text-muted);">No stories in this category yet. Be the first to share one!</p></div>`;
    return;
  }

  list.innerHTML = filtered.map(post => {
    const initials = post.author.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();
    return `
      <article class="post-card">
        <div class="post-top">
          <div class="post-author">
            <div class="avatar-circle">${initials}</div>
            <div>
              <h4>${escapeHtml(post.author)}</h4>
              <small>${escapeHtml(post.role)} · ${escapeHtml(post.time)}</small>
            </div>
          </div>
          <button class="helpful-btn ${post.voted ? 'voted' : ''}" onclick="toggleHelpful(${post.id})">
            ▲ Helpful (${post.helpful})
          </button>
        </div>
        <p class="post-body">${escapeHtml(post.body)}</p>
        <span class="cat-badge">${escapeHtml(post.category)}</span>
      </article>
    `;
  }).join('');
}

function toggleHelpful(id) {
  communityPosts = communityPosts.map(p => {
    if (p.id !== id) return p;
    const nextVoted = !p.voted;
    return {
      ...p,
      voted: nextVoted,
      helpful: nextVoted ? p.helpful + 1 : Math.max(0, p.helpful - 1)
    };
  });
  renderPosts();
}

function handleCommunitySubmit(event) {
  event.preventDefault();
  const nameInput = document.getElementById('postAuthor');
  const roleInput = document.getElementById('postRole');
  const catInput = document.getElementById('postCategory');
  const bodyInput = document.getElementById('postBody');
  const statusEl = document.getElementById('postStatus');

  const author = (nameInput?.value || '').trim() || 'Anonymous Fisher';
  const role = (roleInput?.value || '').trim() || 'Community Member';
  const category = catInput?.value || 'Safe Habits';
  const body = (bodyInput?.value || '').trim();

  if (!body) return;

  communityPosts.unshift({
    id: Date.now(),
    author,
    role,
    time: 'Just now',
    category,
    body,
    helpful: 1,
    voted: true
  });

  if (nameInput) nameInput.value = '';
  if (roleInput) roleInput.value = '';
  if (bodyInput) bodyInput.value = '';

  activeCategoryFilter = 'All';
  renderFilterBar();
  renderPosts();

  if (statusEl) {
    statusEl.textContent = 'Your story has been posted to the feed.';
    statusEl.style.color = '#34d399';
  }
}

const faqData = [
  {
    q: "Why compare phishing to fishing?",
    a: "Both rely on alluring bait—free rewards, urgent alerts, or familiar voices—to draw attention toward a hidden hook like a fake login page or credential trap."
  },
  {
    q: "How does AI make phishing harder to spot?",
    a: "Generative tools can write fluent, tailored messages in many languages and clone voices, reducing older giveaways like broken grammar while increasing personalization."
  },
  {
    q: "What should I do if I already clicked a suspicious link?",
    a: "Close the tab immediately, avoid entering passwords or OTPs, change passwords on affected accounts from a trusted device/bookmark, and enable or review 2FA."
  },
  {
    q: "Does this scanner replace security software or official IT?",
    a: "No. It's an educational awareness tool to help you practice spotting red flags—always follow your organization's or bank's official security guidance."
  }
];

function renderFaq() {
  const container = document.getElementById('faqContainer');
  if (!container) return;
  container.innerHTML = faqData.map((item, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-q" onclick="toggleFaq(${i})">
        <span>${item.q}</span>
        <span>+</span>
      </button>
      <div class="faq-a">${item.a}</div>
    </div>
  `).join('');
}

function toggleFaq(index) {
  const el = document.getElementById(`faq-${index}`);
  if (!el) return;
  el.classList.toggle('open');
  const icon = el.querySelector('.faq-q span:last-child');
  if (icon) icon.textContent = el.classList.contains('open') ? '−' : '+';
}

function handleContactSubmit(event) {
  event.preventDefault();
  const statusEl = document.getElementById('contactStatus');
  const nameEl = document.getElementById('contactName');
  const emailEl = document.getElementById('contactEmail');
  const msgEl = document.getElementById('contactMessage');

  if (statusEl) {
    statusEl.textContent = 'Feedback received! Thank you for helping keep cyber literacy sharp.';
    statusEl.style.color = '#34d399';
  }
  if (nameEl) nameEl.value = '';
  if (emailEl) emailEl.value = '';
  if (msgEl) msgEl.value = '';
}

function openScannerModal() {
  const modal = document.getElementById('scannerModal');
  if (modal) modal.classList.add('open');
}

function closeScannerModal() {
  const modal = document.getElementById('scannerModal');
  if (modal) modal.classList.remove('open');
}

function runAiHeuristicScan() {
  const inputEl = document.getElementById('scannerInput');
  const resultEl = document.getElementById('scannerResult');
  if (!inputEl || !resultEl) return;

  const text = inputEl.value.trim();
  if (!text) {
    resultEl.classList.add('visible');
    resultEl.innerHTML = `<strong style="color:#fbbf24;">Paste a message or URL first</strong> so we can check for common lure patterns.`;
    return;
  }

  const lower = text.toLowerCase();
  const signals = [];

  if (/urgent|immediately|within \d+\s*(hours?|minutes?)|final notice|suspended|locked|expired/i.test(lower)) {
    signals.push("Urgency or account-suspension pressure");
  }
  if (/otp|one-time|passcode|password|pin|ssn|cvv|card number|verify.*account|login/i.test(lower)) {
    signals.push("Requests for credentials, OTPs, or sensitive data");
  }
  if (/https?:\/\/[^\s]+/i.test(lower)) {
    const urls = lower.match(/https?:\/\/[^\s]+/g) || [];
    const riskyUrl = urls.some(u => /\.(xyz|top|click|gq|tk|ml|cf|ru|cn)|login-|verify-|secure-|update-/.test(u) || /bit\.ly|tinyurl|t\.co/.test(u));
    signals.push(riskyUrl ? "Suspicious, shortened, or lookalike link structure" : "Contains external link—verify the exact domain before signing in");
  }
  if (/gift card|wire|crypto|prize|winner|congratulations|parcel|delivery fee|customs/i.test(lower)) {
    signals.push("Classic reward, fee, or payment lure theme");
  }

  const riskLevel = signals.length >= 2 ? "HIGH LURE RISK" : signals.length === 1 ? "MODERATE CAUTION" : "LOW OBVIOUS LURE SIGNALS";
  const badgeColor = signals.length >= 2 ? "#f43f5e" : signals.length === 1 ? "#fbbf24" : "#34d399";

  resultEl.classList.add('visible');
  resultEl.innerHTML = `
    <div style="font-weight:800;color:${badgeColor};margin-bottom:0.4rem;">${riskLevel}</div>
    <p style="font-size:0.9rem;color:var(--text-soft);margin-bottom:0.5rem;">
      ${signals.length
        ? `Detected indicators: <strong>${signals.join(' · ')}</strong>.`
        : "No obvious phishing keywords or risky link patterns stood out in this snippet—still verify the sender through a trusted channel."}
    </p>
    <p style="font-size:0.82rem;color:var(--text-muted);">
      Tip: Never share OTPs or passwords from unexpected links; open official apps or bookmarks directly.
    </p>
  `;
}

function toggleChatPopover() {
  const pop = document.getElementById('chatPopover');
  if (pop) pop.classList.toggle('open');
}

function answerQuickChat(type) {
  const ansEl = document.getElementById('chatAnswer');
  if (!ansEl) return;

  const responses = {
    urgency: "Attackers push urgency ('act now or lose access') so you skip checking the real sender or domain. Pause and verify independently.",
    ai: "AI can polish text and clone voices convincingly. Don't rely on grammar alone—confirm unusual requests via a trusted callback or official app.",
    link: "Look at the actual domain right before the first '/' and avoid logging into sensitive accounts from unexpected message links."
  };

  ansEl.textContent = responses[type] || "Always verify unexpected requests through an official, trusted channel.";
  ansEl.style.color = "#34d399";
}

function navigateTo(pageName) {
  document.querySelectorAll('.page-view').forEach(view => {
    view.classList.toggle('active', view.id === `page-${pageName}`);
  });

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageName);
  });

  const navLinks = document.getElementById('navLinks');
  if (navLinks) navLinks.classList.remove('mobile-open');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  if (navLinks) navLinks.classList.toggle('mobile-open');
}

function toggleTheme() {
  const isLight = document.body.classList.toggle('light-mode');
  localStorage.setItem('fopTheme', isLight ? 'light' : 'dark');
  updateThemeIcon(isLight);
}

function updateThemeIcon(isLight) {
  const icon = document.getElementById('themeIcon');
  if (!icon) return;
  icon.innerHTML = isLight
    ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>'
    : '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
}

function populateStarfield() {
  const field = document.getElementById('starfield');
  if (!field) return;
  field.innerHTML = '';

  const count = 85;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    const isSparkle = i % 11 === 0;
    const size = isSparkle ? (Math.random() * 2.2 + 2.4) : (Math.random() * 2.2 + 1.1);
    star.className = isSparkle ? 'star sparkle' : 'star';
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.top = `${(Math.random() * 78).toFixed(2)}%`;
    star.style.setProperty('--dur', `${(Math.random() * 3.5 + 2.5).toFixed(2)}s`);
    star.style.setProperty('--delay', `${(Math.random() * 5).toFixed(2)}s`);
    star.style.setProperty('--drift-dur', `${(Math.random() * 18 + 18).toFixed(2)}s`);
    star.style.setProperty('--dx', `${((Math.random() - 0.5) * 28).toFixed(1)}px`);
    star.style.setProperty('--dy', `${((Math.random() - 0.5) * 24).toFixed(1)}px`);
    field.appendChild(star);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('fopTheme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    updateThemeIcon(true);
  } else {
    updateThemeIcon(false);
  }

  populateStarfield();
  renderBaitSample();
  renderGuideTabs();
  renderGuideContent();
  renderFilterBar();
  renderPosts();
  renderFaq();

  const scannerModal = document.getElementById('scannerModal');
  if (scannerModal) {
    scannerModal.addEventListener('click', (e) => {
      if (e.target === scannerModal) closeScannerModal();
    });
  }
});
