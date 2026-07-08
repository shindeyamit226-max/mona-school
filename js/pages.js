/* ═══════════════════════════════════════
   PAGES — All 28 Pages from monacg.in
   ═══════════════════════════════════════ */

const PAGES = {

// ─────────────── 1. HOME ───────────────
home: () => `
<section class="hero">
    <div class="hero-bg"></div>
    <div class="hero-content">
        <div class="hero-badge reveal">✦ CBSE Affiliated School in Chhattisgarh</div>
        <h1 class="reveal">Empowering<br><span class="text-shimmer">Future Leaders</span></h1>
        <p class="reveal">Mona Modern Eng. Med. School, Sarangarh — where excellence meets innovation. We empower students to acquire, demonstrate, articulate and value knowledge and skills for life-long learning.</p>
        <div class="hero-actions reveal">
            <a href="#admission-form" class="btn btn-gold btn-lg">Apply for Admission →</a>
            <a href="#about-us" class="btn btn-outline btn-lg">Discover More</a>
        </div>
        <div class="hero-stats stagger">
            <div class="stat-item">
                <span class="stat-number" data-count="4000">0</span>
                <span class="stat-label">Students</span>
            </div>
            <div class="stat-item">
                <span class="stat-number" data-count="200">0</span>
                <span class="stat-label">Faculty</span>
            </div>
            <div class="stat-item">
                <span class="stat-number" data-count="97">0</span>
                <span class="stat-label">% Results</span>
            </div>
            <div class="stat-item">
                <span class="stat-number" data-count="25">0</span>
                <span class="stat-label">Years Excellence</span>
            </div>
        </div>
    </div>
</section>

<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">📢 Latest Notices</div>
        </div>
        <div class="notice-bar reveal">
            <span class="notice-badge">Updates</span>
            <div class="notice-scroll">
                <div class="notice-scroll-inner">
                    <a href="#class-12-toppers">🏆 Class 12 Toppers 2025-26</a>
                    <a href="#summer-homework">📝 Summer Homework 2026-27</a>
                    <a href="#class-10-toppers">🏆 Class 10 Toppers 2025-26</a>
                    <a href="#events">🎉 Latest Events 2026-27</a>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">🌟 Our Shining Stars</div>
            <h2>Class 10 Toppers 2025-26</h2>
        </div>
        <div class="grid-4 stagger">
            ${[
                { name: 'Yash Patel', rank: '1st', score: '97.2%' },
                { name: 'Ritika Dewangan', rank: '2nd', score: '97%' },
                { name: 'Arman Ratnakar', rank: '3rd', score: '96.2%' },
                { name: 'Naveen Sahu', rank: '4th', score: '96%' },
                { name: 'Aanya Kesharwani', rank: '4th', score: '96%' },
                { name: 'Rajveer Singh Thakur', rank: '5th', score: '94.4%' },
                { name: 'Aashish Agrawal', rank: '6th', score: '93.4%' },
                { name: 'Chitransh Patel', rank: '6th', score: '93.4%' },
            ].map(t => `
                <div class="topper-card">
                    <div class="topper-rank">${t.rank}</div>
                    <div class="topper-name">${t.name}</div>
                    <div class="topper-score">${t.score}</div>
                </div>
            `).join('')}
        </div>
    </div>
</section>

<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">🎓 Class 12 Toppers</div>
            <h2>Board Exam Champions 2025-26</h2>
        </div>
        <div class="grid-4 stagger">
            ${[
                { name: 'Khushi Agrawal', rank: '1st', score: '96%' },
                { name: 'Ayush Agrawal', rank: '2nd', score: '94.2%' },
                { name: 'Mahi Kesharwani', rank: '3rd', score: '94%' },
                { name: 'Ritima Chandra', rank: '3rd', score: '94%' },
                { name: 'Riya Agrawal', rank: '4th', score: '93.4%' },
                { name: 'M. Varshini Reddy', rank: '5th', score: '93%' },
                { name: 'Ansh Yadav', rank: '6th', score: '92.2%' },
                { name: 'Simran Patel', rank: '7th', score: '92%' },
            ].map(t => `
                <div class="topper-card">
                    <div class="topper-rank">${t.rank}</div>
                    <div class="topper-name">${t.name}</div>
                    <div class="topper-score">${t.score}</div>
                </div>
            `).join('')}
        </div>
    </div>
</section>

<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">🎯 Why Choose Us</div>
            <h2>What Makes Us Different</h2>
        </div>
        <div class="grid-3 stagger">
            <div class="card">
                <div class="card-icon">🏫</div>
                <h3>Smart Classrooms</h3>
                <p>Educomp smart classes with projector-based learning for practical understanding of theoretical concepts.</p>
            </div>
            <div class="card">
                <div class="card-icon">🔬</div>
                <h3>Science Labs</h3>
                <p>Well-equipped laboratories for Physics, Chemistry & Biology for hands-on experimental learning.</p>
            </div>
            <div class="card">
                <div class="card-icon">💻</div>
                <h3>Computer Lab</h3>
                <p>Fully equipped computer lab with individual systems. Computer education compulsory from Pre-primary.</p>
            </div>
            <div class="card">
                <div class="card-icon">🎭</div>
                <h3>Cultural Activities</h3>
                <p>Debates, elocution, singing, dancing, mono acting and more — weekly events to build confidence.</p>
            </div>
            <div class="card">
                <div class="card-icon">🥋</div>
                <h3>Karate & Yoga</h3>
                <p>Martial arts and yoga classes for physical fitness, discipline, and mental well-being.</p>
            </div>
            <div class="card">
                <div class="card-icon">🚌</div>
                <h3>Transport Facility</h3>
                <p>14 buses and many vans providing door-to-door transport service at minimum charges.</p>
            </div>
        </div>
    </div>
</section>

<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">📅 Events & Activities 2026-27</div>
            <h2>Latest Happenings</h2>
        </div>
        <div class="grid-3 stagger">
            <div class="card">
                <div class="card-icon">☕</div>
                <h3>Coffee Making Activity</h3>
                <p>27 June 2026 — Students learn culinary skills through fun hands-on coffee making activity.</p>
            </div>
            <div class="card">
                <div class="card-icon">👨‍👧</div>
                <h3>Father's Day Celebration</h3>
                <p>June 2026 — Special celebration honoring fathers with performances and heartfelt messages.</p>
            </div>
            <div class="card">
                <div class="card-icon">🏥</div>
                <h3>Health Screening</h3>
                <p>19 June 2026 — Prophylaxis health screening for all students by medical specialists.</p>
            </div>
            <div class="card">
                <div class="card-icon">🧘</div>
                <h3>International Yoga Day</h3>
                <p>21 June 2026 — School-wide yoga session promoting health and mindfulness.</p>
            </div>
        </div>
    </div>
</section>

<section class="page-section">
    <div class="container">
        <div class="contact-form reveal" style="max-width:700px; margin:0 auto;">
            <h2 style="text-align:center; margin-bottom:0.5rem;">Online Admission Enquiry</h2>
            <p style="text-align:center; color:var(--white-dim); margin-bottom:2rem;">Fill the form below and we'll get back to you</p>
            <form onsubmit="event.preventDefault(); alert('Thank you! We will contact you soon.');">
                <div class="form-row">
                    <div class="form-group">
                        <label>First Name *</label>
                        <input type="text" class="form-input" placeholder="First Name" required>
                    </div>
                    <div class="form-group">
                        <label>Last Name</label>
                        <input type="text" class="form-input" placeholder="Last Name">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Phone *</label>
                        <input type="tel" class="form-input" placeholder="Phone Number" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" class="form-input" placeholder="Email Address">
                    </div>
                </div>
                <div class="form-group">
                    <label>Message</label>
                    <textarea class="form-input" placeholder="Your message or enquiry..."></textarea>
                </div>
                <button type="submit" class="btn btn-gold btn-lg" style="width:100%;">Submit Enquiry →</button>
            </form>
        </div>
    </div>
</section>

<section class="page-section">
    <div class="container">
        <div class="reveal" style="text-align:center; max-width:800px; margin:0 auto;">
            <div style="font-size:4rem; margin-bottom:1.5rem; opacity:0.3;">✦</div>
            <blockquote style="font-family:var(--font-display); font-size:clamp(1.4rem, 3vw, 2rem); font-style:italic; color:var(--text-bright); line-height:1.6; margin-bottom:1.5rem;">
                "Education is not the filling of a pail, but the lighting of a fire."
            </blockquote>
            <p style="color:var(--gold); font-weight:600;">— W.B. Yeats</p>
            <div style="margin-top:3rem;">
                <a href="#about-us" class="btn btn-gold btn-lg">Learn Our Story →</a>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 2. THE SCHOOL ───────────────
'the-school': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">The School</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / The School</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-3 stagger">
            <a href="#principal-desk" class="card" style="cursor:pointer;">
                <div class="card-icon">👨‍💼</div>
                <h3>Principal's Desk</h3>
                <p>Message and vision from our esteemed Principal.</p>
            </a>
            <a href="#about-us" class="card" style="cursor:pointer;">
                <div class="card-icon">🏫</div>
                <h3>About Us</h3>
                <p>Learn about our history, mission, and values.</p>
            </a>
            <a href="#affiliation" class="card" style="cursor:pointer;">
                <div class="card-icon">📜</div>
                <h3>Affiliation</h3>
                <p>CBSE affiliation details and recognition.</p>
            </a>
            <a href="#managing-committee" class="card" style="cursor:pointer;">
                <div class="card-icon">👥</div>
                <h3>Managing Committee</h3>
                <p>Meet our dedicated management team.</p>
            </a>
            <a href="#pta" class="card" style="cursor:pointer;">
                <div class="card-icon">🤝</div>
                <h3>PTA</h3>
                <p>Parent-Teacher Association information.</p>
            </a>
            <a href="#our-team" class="card" style="cursor:pointer;">
                <div class="card-icon">⭐</div>
                <h3>Our Team</h3>
                <p>The people behind Mona Modern School.</p>
            </a>
            <a href="#mandatory-disclosure" class="card" style="cursor:pointer;">
                <div class="card-icon">📋</div>
                <h3>Mandatory Public Disclosure</h3>
                <p>Transparency and compliance information.</p>
            </a>
            <a href="#results" class="card" style="cursor:pointer;">
                <div class="card-icon">🏆</div>
                <h3>School Result</h3>
                <p>Academic performance and achievements.</p>
            </a>
            <a href="#admission" class="card" style="cursor:pointer;">
                <div class="card-icon">🎓</div>
                <h3>Admission</h3>
                <p>Admission process and seat availability.</p>
            </a>
        </div>
    </div>
</section>
`,

// ─────────────── 3. PRINCIPAL DESK ───────────────
'principal-desk': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Principal's Desk</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / Principal Desk</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="principal-card reveal">
            <div class="principal-photo">👨‍💼</div>
            <div class="principal-message">
                <h3>Message from the Principal</h3>
                <p>Dear Students, Parents, and Well-wishers,</p>
                <p>It gives me immense pleasure to welcome you to Mona Modern Eng. Med. School, Sarangarh. Our school stands as a beacon of quality education in the region, committed to nurturing young minds into responsible, capable, and compassionate citizens of tomorrow.</p>
                <p>We believe that education is not just about academic excellence, but about the holistic development of every child. Our dedicated faculty, state-of-the-art facilities, and innovative teaching methodologies ensure that each student receives the best possible education.</p>
                <p>At Mona Modern School, we strive to create an environment where students can explore their potential, develop critical thinking skills, and build character that will serve them throughout their lives.</p>
                <p>We invite you to be a part of our journey towards excellence in education.</p>
                <div class="principal-signature">
                    — Principal<br>
                    <small style="color:var(--text-dim); font-style:normal;">Mona Modern Eng. Med. School, Sarangarh</small>
                </div>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 4. ABOUT US ───────────────
'about-us': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">About Us</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / About Us</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-2">
            <div class="reveal-left">
                <div class="section-badge">Our Vision</div>
                <h2 style="margin-bottom:1.5rem;">Empowering Students for a Global World</h2>
                <p style="color:var(--white-dim); margin-bottom:1rem;">Our vision at Mona Modern Eng. Med. School is to empower students to acquire, demonstrate, articulate and value knowledge and skills that will support them, as life-long learners, to participate in and contribute to the global world.</p>
                <p style="color:var(--white-dim); margin-bottom:1rem;">We practice the core values of the school: <strong style="color:var(--gold);">respect, tolerance & inclusion, and excellence.</strong></p>
                <p style="color:var(--white-dim);">Founded with a mission to provide quality English medium education in Sarangarh, Chhattisgarh, our school has grown to become one of the most trusted educational institutions in the region.</p>
            </div>
            <div class="reveal-right">
                <div class="grid-2" style="gap:1rem;">
                    <div class="card" style="text-align:center;">
                        <div style="font-size:3rem; margin-bottom:0.5rem;">🎯</div>
                        <h3 style="font-size:1.1rem;">Mission</h3>
                        <p style="font-size:0.85rem;">Quality education for all</p>
                    </div>
                    <div class="card" style="text-align:center;">
                        <div style="font-size:3rem; margin-bottom:0.5rem;">👁️</div>
                        <h3 style="font-size:1.1rem;">Vision</h3>
                        <p style="font-size:0.85rem;">Global citizens of tomorrow</p>
                    </div>
                    <div class="card" style="text-align:center;">
                        <div style="font-size:3rem; margin-bottom:0.5rem;">💡</div>
                        <h3 style="font-size:1.1rem;">Values</h3>
                        <p style="font-size:0.85rem;">Respect, tolerance, excellence</p>
                    </div>
                    <div class="card" style="text-align:center;">
                        <div style="font-size:3rem; margin-bottom:0.5rem;">🌟</div>
                        <h3 style="font-size:1.1rem;">Goal</h3>
                        <p style="font-size:0.85rem;">Holistic development</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">Our Journey</div>
            <h2>Milestones & Achievements</h2>
        </div>
        <div class="timeline reveal">
            <div class="timeline-item">
                <h3>Establishment</h3>
                <p>Mona Modern Eng. Med. School was established with a vision to provide quality English medium education in Sarangarh region.</p>
            </div>
            <div class="timeline-item">
                <h3>CBSE Affiliation</h3>
                <p>Received CBSE affiliation, ensuring our curriculum meets national standards of education.</p>
            </div>
            <div class="timeline-item">
                <h3>Infrastructure Expansion</h3>
                <p>Expanded campus with smart classrooms, science labs, computer lab, library, and sports facilities.</p>
            </div>
            <div class="timeline-item">
                <h3>Academic Excellence</h3>
                <p>Consistently achieving outstanding board results with students securing top positions in the district.</p>
            </div>
            <div class="timeline-item">
                <h3>Today — 4000+ Students</h3>
                <p>Grown to serve over 4000 students with 200+ faculty members, becoming a leading school in Chhattisgarh.</p>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 5. AFFILIATION ───────────────
'affiliation': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Affiliation</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / Affiliation</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-2">
            <div class="card reveal-left">
                <div class="card-icon">📜</div>
                <h3>CBSE Affiliation</h3>
                <p>Mona Modern Eng. Med. School, Sarangarh is affiliated to the Central Board of Secondary Education (CBSE), New Delhi. Our affiliation ensures that our students receive education that meets the highest national standards.</p>
                <p style="margin-top:1rem; color:var(--gold); font-weight:600;">Affiliation No: As per CBSE records</p>
            </div>
            <div class="card reveal-right">
                <div class="card-icon">🏅</div>
                <h3>Recognition & Standards</h3>
                <p>Our school follows the CBSE curriculum and guidelines, ensuring students are well-prepared for board examinations and competitive entrance tests. We maintain the highest standards of education as mandated by CBSE.</p>
                <ul style="margin-top:1rem; color:var(--white-dim); padding-left:1.5rem;">
                    <li>NCERT Curriculum</li>
                    <li>CBSE Board Examinations</li>
                    <li>Continuous & Comprehensive Evaluation</li>
                    <li>Standardized Assessment Pattern</li>
                </ul>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 6. MANAGING COMMITTEE ───────────────
'managing-committee': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Managing Committee</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / Managing Committee</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <p>Our Managing Committee comprises dedicated individuals who guide the school's vision and operations with their expertise and commitment to education.</p>
        </div>
        <div class="grid-3 stagger">
            <div class="card" style="text-align:center;">
                <div style="font-size:4rem; margin-bottom:1rem;">👤</div>
                <h3>Chairman</h3>
                <p style="color:var(--gold);">Head of Managing Committee</p>
                <p>Provides strategic direction and leadership to the school.</p>
            </div>
            <div class="card" style="text-align:center;">
                <div style="font-size:4rem; margin-bottom:1rem;">👤</div>
                <h3>Secretary</h3>
                <p style="color:var(--gold);">Administrative Head</p>
                <p>Manages administrative operations and documentation.</p>
            </div>
            <div class="card" style="text-align:center;">
                <div style="font-size:4rem; margin-bottom:1rem;">👤</div>
                <h3>Treasurer</h3>
                <p style="color:var(--gold);">Financial Head</p>
                <p>Oversees financial planning and resource management.</p>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 7. PTA ───────────────
'pta': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Parent-Teacher Association</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / PTA</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="card reveal" style="max-width:800px; margin:0 auto; text-align:center;">
            <div class="card-icon" style="margin:0 auto 1.5rem;">🤝</div>
            <h3>Building Bridges Between Home & School</h3>
            <p style="color:var(--white-dim); margin-top:1rem;">Parent-Teacher meetings are held regularly to facilitate interaction and ensure personal feedback and follow-up of each student. This interaction brings the parents and the teachers closer to the child, for their growth and development.</p>
            <p style="color:var(--white-dim); margin-top:1rem;">The PTA plays a vital role in the school's functioning by providing valuable input on school policies, curriculum implementation, and student welfare programs.</p>
            <div class="grid-3" style="margin-top:2rem;">
                <div>
                    <div style="font-size:2.5rem; color:var(--gold);">📅</div>
                    <h4 style="margin-top:0.5rem; font-size:1rem;">Regular Meetings</h4>
                    <p style="font-size:0.85rem;">Monthly parent-teacher interactions</p>
                </div>
                <div>
                    <div style="font-size:2.5rem; color:var(--gold);">📊</div>
                    <h4 style="margin-top:0.5rem; font-size:1rem;">Progress Reports</h4>
                    <p style="font-size:0.85rem;">Detailed student performance updates</p>
                </div>
                <div>
                    <div style="font-size:2.5rem; color:var(--gold);">🎯</div>
                    <h4 style="margin-top:0.5rem; font-size:1rem;">Feedback</h4>
                    <p style="font-size:0.85rem;">Constructive suggestions for improvement</p>
                </div>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 8. OUR TEAM ───────────────
'our-team': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Our Team</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / Our Team</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <p>Our team comprises 200+ dedicated professionals including experienced educators, administrators, and support staff committed to providing the best learning environment.</p>
        </div>
        <div class="grid-3 stagger">
            ${['Principal', 'Vice Principal', 'Head of Academics', 'Senior Teachers', 'Sports Director', 'Activity Coordinator'].map(role => `
                <div class="card" style="text-align:center;">
                    <div style="font-size:4rem; margin-bottom:1rem;">👤</div>
                    <h3>${role}</h3>
                    <p style="color:var(--gold);">Mona Modern School</p>
                    <p>Dedicated to excellence in education and student development.</p>
                </div>
            `).join('')}
        </div>
    </div>
</section>
`,

// ─────────────── 9. MANDATORY PUBLIC DISCLOSURE ───────────────
'mandatory-disclosure': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Mandatory Public Disclosure</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Mandatory Public Disclosure</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="card reveal" style="max-width:900px; margin:0 auto;">
            <h3 style="color:var(--gold); margin-bottom:1.5rem;">School Information</h3>
            <table class="admission-table">
                <tr><th>Detail</th><th>Information</th></tr>
                <tr><td>Name of School</td><td>Mona Modern Eng. Med. School, Sarangarh</td></tr>
                <tr><td>Affiliation No.</td><td>As per CBSE records</td></tr>
                <tr><td>School Code</td><td>As per CBSE records</td></tr>
                <tr><td>Address</td><td>Sarangarh, Chhattisgarh 496445, India</td></tr>
                <tr><td>Principal Name</td><td>As per school records</td></tr>
                <tr><td>School Email</td><td>monagroup2011@gmail.com</td></tr>
                <tr><td>Contact Number</td><td>9575130353, 8319120880</td></tr>
            </table>
            <div style="margin-top:2rem;">
                <h3 style="color:var(--gold); margin-bottom:1rem;">Documents</h3>
                <div class="grid-2">
                    <a href="#" class="btn btn-glass" style="text-align:center;">📄 Affiliation Certificate</a>
                    <a href="#" class="btn btn-glass" style="text-align:center;">📄 Society Registration</a>
                    <a href="#" class="btn btn-glass" style="text-align:center;">📄 NOC Certificate</a>
                    <a href="#" class="btn btn-glass" style="text-align:center;">📄 Building Safety Certificate</a>
                    <a href="#" class="btn btn-glass" style="text-align:center;">📄 Fire Safety Certificate</a>
                    <a href="#" class="btn btn-glass" style="text-align:center;">📄 Fee Structure</a>
                </div>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 10. ADMISSION ───────────────
admission: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Admission</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Admission</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">Session 2026-27</div>
            <h2>Admission Open</h2>
            <p>Admissions are now open for the academic session 2026-27. Limited seats available!</p>
        </div>
        <div class="reveal">
            <table class="admission-table">
                <thead>
                    <tr><th>S.N.</th><th>Class</th><th>Available Seats</th></tr>
                </thead>
                <tbody>
                    <tr><td>1</td><td>Nursery</td><td><span class="seats-badge">100 seats</span></td></tr>
                    <tr><td>2</td><td>LKG</td><td><span class="seats-badge">10 seats</span></td></tr>
                    <tr><td>3</td><td>UKG</td><td><span class="seats-badge">10 seats</span></td></tr>
                    <tr><td>4</td><td>Std 1st to 8th</td><td><span class="seats-badge">10 seats each</span></td></tr>
                    <tr><td>5</td><td>Std 9th</td><td><span class="seats-badge">50 seats</span></td></tr>
                    <tr><td>6</td><td>Std 11th</td><td><span class="seats-badge">50 seats</span></td></tr>
                </tbody>
            </table>
        </div>
        <div style="text-align:center; margin-top:2rem;" class="reveal">
            <p style="color:var(--white-dim); margin-bottom:1rem;">For more information, WhatsApp us at <a href="https://wa.me/8319120880" style="color:var(--gold); font-weight:700;">8319120880</a></p>
            <a href="#admission-form" class="btn btn-gold btn-lg">Apply Online →</a>
        </div>
    </div>
</section>
`,

// ─────────────── 11. ADMISSION FORM ───────────────
'admission-form': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Admission Form</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#admission">Admission</a> / Admission Form</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="contact-form reveal" style="max-width:800px; margin:0 auto;">
            <h2 style="text-align:center; margin-bottom:0.5rem;">Online Admission Form</h2>
            <p style="text-align:center; color:var(--white-dim); margin-bottom:2rem;">Session 2026-27 — Fill all required fields</p>
            <form onsubmit="event.preventDefault(); alert('Application submitted successfully! We will contact you soon.');">
                <h3 style="color:var(--gold); margin-bottom:1rem;">Student Details</h3>
                <div class="form-row">
                    <div class="form-group">
                        <label>Student First Name *</label>
                        <input type="text" class="form-input" placeholder="First Name" required>
                    </div>
                    <div class="form-group">
                        <label>Student Last Name *</label>
                        <input type="text" class="form-input" placeholder="Last Name" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Date of Birth *</label>
                        <input type="date" class="form-input" required>
                    </div>
                    <div class="form-group">
                        <label>Class Applying For *</label>
                        <select class="form-input" required>
                            <option value="">Select Class</option>
                            <option>Nursery</option><option>LKG</option><option>UKG</option>
                            <option>1st</option><option>2nd</option><option>3rd</option><option>4th</option>
                            <option>5th</option><option>6th</option><option>7th</option><option>8th</option>
                            <option>9th</option><option>11th Science</option><option>11th Commerce</option>
                        </select>
                    </div>
                </div>
                <h3 style="color:var(--gold); margin:1.5rem 0 1rem;">Parent/Guardian Details</h3>
                <div class="form-row">
                    <div class="form-group">
                        <label>Father's Name *</label>
                        <input type="text" class="form-input" placeholder="Father's Name" required>
                    </div>
                    <div class="form-group">
                        <label>Mother's Name *</label>
                        <input type="text" class="form-input" placeholder="Mother's Name" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Phone Number *</label>
                        <input type="tel" class="form-input" placeholder="Phone Number" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" class="form-input" placeholder="Email Address">
                    </div>
                </div>
                <div class="form-group">
                    <label>Address *</label>
                    <textarea class="form-input" placeholder="Full Address" required style="min-height:80px;"></textarea>
                </div>
                <div class="form-group">
                    <label>Previous School (if any)</label>
                    <input type="text" class="form-input" placeholder="Previous School Name">
                </div>
                <button type="submit" class="btn btn-gold btn-lg" style="width:100%; margin-top:1rem;">Submit Application →</button>
            </form>
        </div>
    </div>
</section>
`,

// ─────────────── 12. CAREER CORNER ───────────────
'career-corner': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Career Corner</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Career Corner</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <p>Guidance and resources for students to plan their future careers and academic pathways.</p>
        </div>
        <div class="grid-3 stagger">
            <div class="card"><div class="card-icon">🎯</div><h3>Career Counseling</h3><p>Professional guidance to help students identify their strengths and choose the right career path.</p></div>
            <div class="card"><div class="card-icon">📚</div><h3>Competitive Exams</h3><p>Preparation resources for JEE, NEET, NTSE, Olympiads and other competitive examinations.</p></div>
            <div class="card"><div class="card-icon">🎓</div><h3>Higher Education</h3><p>Information about universities, colleges, and admission processes for higher studies.</p></div>
            <div class="card"><div class="card-icon">💼</div><h3>Skill Development</h3><p>Workshops and programs to develop essential life and professional skills.</p></div>
            <div class="card"><div class="card-icon">🌐</div><h3>Global Opportunities</h3><p>Information about international education and scholarship opportunities.</p></div>
            <div class="card"><div class="card-icon">📊</div><h3>Aptitude Testing</h3><p>Scientific aptitude assessments to help students understand their natural abilities.</p></div>
        </div>
    </div>
</section>
`,

// ─────────────── 13. ACADEMICS ───────────────
academics: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Academics</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Academics</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <p>Our academic program follows the CBSE curriculum with a focus on conceptual understanding, critical thinking, and holistic development.</p>
        </div>
        <div class="grid-2 stagger">
            <div class="card">
                <div class="card-icon">📖</div>
                <h3>Pre-Primary (Nursery - UKG)</h3>
                <p>Activity-based learning with focus on motor skills, language development, and social skills. Play-way method with smart class integration.</p>
            </div>
            <div class="card">
                <div class="card-icon">📝</div>
                <h3>Primary (Class 1 - 5)</h3>
                <p>Strong foundation in English, Hindi, Mathematics, EVS, and General Knowledge. Emphasis on reading, writing, and arithmetic skills.</p>
            </div>
            <div class="card">
                <div class="card-icon">🔬</div>
                <h3>Middle School (Class 6 - 8)</h3>
                <p>Introduction to specialized subjects — Science, Social Studies, Mathematics. Lab experiments and project-based learning.</p>
            </div>
            <div class="card">
                <div class="card-icon">🎓</div>
                <h3>Secondary (Class 9 - 10)</h3>
                <p>CBSE board preparation with comprehensive study material, regular tests, and sample paper practice.</p>
            </div>
            <div class="card">
                <div class="card-icon">⚡</div>
                <h3>Senior Secondary (Class 11 - 12)</h3>
                <p>Streams: Science (PCM/PCB) and Commerce. Career counseling and competitive exam preparation integrated.</p>
            </div>
            <a href="#faculty" class="card" style="cursor:pointer;">
                <div class="card-icon">👨‍🏫</div>
                <h3>Our Faculty</h3>
                <p>200+ experienced and dedicated teachers committed to student success. Meet our faculty team.</p>
            </a>
        </div>
    </div>
</section>
`,

// ─────────────── 14. FACULTY ───────────────
faculty: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Our Faculty</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#academics">Academics</a> / Faculty</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <p>Our faculty comprises 200+ highly qualified and experienced educators dedicated to nurturing every student's potential.</p>
        </div>
        <div class="grid-4 stagger">
            ${['English', 'Hindi', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Social Science', 'Computer Science', 'Physical Education', 'Music', 'Dance', 'Art'].map(sub => `
                <div class="card" style="text-align:center; padding:1.5rem;">
                    <div style="font-size:2.5rem; margin-bottom:0.75rem;">👨‍🏫</div>
                    <h3 style="font-size:1rem;">${sub}</h3>
                    <p style="font-size:0.8rem; color:var(--gold);">Department</p>
                </div>
            `).join('')}
        </div>
    </div>
</section>
`,

// ─────────────── 15. FACILITIES ───────────────
facilities: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Facilities</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Facilities</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-3 stagger">
            <div class="facility-card">
                <span class="facility-emoji">💻</span>
                <h3>Smart Class</h3>
                <p>Educomp smart classes with projector-based learning. Lessons taught through interactive digital content for practical understanding.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">🔬</span>
                <h3>Science Laboratories</h3>
                <p>Well-equipped laboratories for Physics, Chemistry & Biology. Experimental study ensures better absorption of theory.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">🖥️</span>
                <h3>Computer Lab</h3>
                <p>Fully equipped computer lab with individual systems. Computer education compulsory from Pre-primary onwards.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">📚</span>
                <h3>Library</h3>
                <p>Wide collection of books — stories, plays, poems, fiction, classics, encyclopedia. Daily newspapers and magazines available.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">📐</span>
                <h3>Maths Lab</h3>
                <p>Dedicated maths lab for exploring mathematical concepts and verifying theorems through hands-on activities.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">🎵</span>
                <h3>Music Class</h3>
                <p>Expert music teachers with a full band setup. Students trained for school and inter-school competitions.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">💃</span>
                <h3>Dance Class</h3>
                <p>Separate dance classroom. Classical and semi-classical training. Students compete at National & International levels.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">🥋</span>
                <h3>Karate Class</h3>
                <p>Master trainer for martial arts. Develops balance, coordination, focus, respect, discipline and self-defense.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">🧘</span>
                <h3>Yoga</h3>
                <p>Regular yoga classes by trained teachers. Builds healthy mind, body, and soul. Boosts self-esteem and confidence.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">🧪</span>
                <h3>Science Exhibition</h3>
                <p>Annual science exhibition where students showcase their scientific projects and innovative ideas.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">⚽</span>
                <h3>Sports</h3>
                <p>Football, volleyball, basketball, table tennis, lawn tennis, chess, badminton, cricket, baseball and billiards.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">🚌</span>
                <h3>Transport</h3>
                <p>14 buses and many vans. Door-to-door transport facility at minimum charges for student safety.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">🏥</span>
                <h3>Health Care</h3>
                <p>Regular health check-ups by child specialist. Health cards maintained. Emergency medical team on standby.</p>
            </div>
            <div class="facility-card">
                <span class="facility-emoji">📖</span>
                <h3>Extra Classes</h3>
                <p>Additional classes for students needing extra support, throughout the year with experienced teachers.</p>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 16. BOOK LIST ───────────────
'book-list': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Book List</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Book List</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <p>Prescribed textbooks and study materials for the academic session 2026-27.</p>
        </div>
        <div class="card reveal" style="max-width:700px; margin:0 auto; text-align:center;">
            <div style="font-size:4rem; margin-bottom:1rem;">📚</div>
            <h3>Book List 2026-27</h3>
            <p style="color:var(--white-dim); margin:1rem 0;">The complete book list for all classes will be available soon. Please contact the school office for details.</p>
            <p style="color:var(--gold);">📞 Contact: 9575130353</p>
            <a href="#contact" class="btn btn-outline" style="margin-top:1rem;">Contact School →</a>
        </div>
    </div>
</section>
`,

// ─────────────── 17. SCHOOL FEES ───────────────
'school-fees': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">School Fees</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / School Fees</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <p>Fee structure for the academic session 2026-27. Contact school office for detailed information.</p>
        </div>
        <div class="reveal">
            <table class="fees-table">
                <thead>
                    <tr><th>Class</th><th>Tuition Fee</th><th>Development Fee</th><th>Total (Annual)</th></tr>
                </thead>
                <tbody>
                    <tr><td>Nursery - UKG</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
                    <tr><td>Class 1 - 5</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
                    <tr><td>Class 6 - 8</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
                    <tr><td>Class 9 - 10</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
                    <tr><td>Class 11 - 12</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
                </tbody>
            </table>
        </div>
        <div style="text-align:center; margin-top:2rem;" class="reveal">
            <p style="color:var(--white-dim);">For detailed fee information, please contact the school office or WhatsApp at <a href="https://wa.me/8319120880" style="color:var(--gold);">8319120880</a></p>
            <a href="#online-payment" class="btn btn-gold" style="margin-top:1rem;">💳 Online Payment →</a>
        </div>
    </div>
</section>
`,

// ─────────────── 18. UNIFORM ───────────────
uniform: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">School Uniform</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Uniform</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-2">
            <div class="card reveal-left">
                <div class="card-icon">👔</div>
                <h3>Regular Uniform</h3>
                <p>The school uniform is mandatory for all students during regular school days. It promotes equality and school identity among students.</p>
                <ul style="color:var(--white-dim); padding-left:1.5rem; margin-top:1rem;">
                    <li>Navy blue trousers/skirt</li>
                    <li>White shirt with school logo</li>
                    <li>Navy blue tie</li>
                    <li>Black shoes with white socks</li>
                    <li>School belt</li>
                </ul>
            </div>
            <div class="card reveal-right">
                <div class="card-icon">🏃</div>
                <h3>Sports Uniform</h3>
                <p>Separate sports uniform is required for physical education classes and sports activities.</p>
                <ul style="color:var(--white-dim); padding-left:1.5rem; margin-top:1rem;">
                    <li>School house T-shirt</li>
                    <li>White shorts/track pants</li>
                    <li>White sports shoes</li>
                    <li>White socks</li>
                </ul>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 19. MEDIA ───────────────
media: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Media</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Media</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-3 stagger">
            <a href="#circular" class="card" style="cursor:pointer;">
                <div class="card-icon">📋</div>
                <h3>Circulars</h3>
                <p>Official circulars and announcements from the school administration.</p>
            </a>
            <a href="#media-coverage" class="card" style="cursor:pointer;">
                <div class="card-icon">📰</div>
                <h3>Media Coverage</h3>
                <p>Press coverage and media mentions of school events and achievements.</p>
            </a>
            <a href="#gallery" class="card" style="cursor:pointer;">
                <div class="card-icon">📸</div>
                <h3>Gallery</h3>
                <p>Photo and video gallery of school events, activities, and celebrations.</p>
            </a>
            <a href="#malhar" class="card" style="cursor:pointer;">
                <div class="card-icon">🎭</div>
                <h3>Malhar</h3>
                <p>Annual cultural fest — Malhar. A celebration of talent and creativity.</p>
            </a>
            <a href="#download" class="card" style="cursor:pointer;">
                <div class="card-icon">📥</div>
                <h3>Downloads</h3>
                <p>Downloadable forms, documents, and study materials.</p>
            </a>
            <a href="#events" class="card" style="cursor:pointer;">
                <div class="card-icon">🎉</div>
                <h3>Events</h3>
                <p>Latest events and activities happening at the school.</p>
            </a>
        </div>
    </div>
</section>
`,

// ─────────────── 20. CIRCULAR ───────────────
circular: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Circulars</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#media">Media</a> / Circular</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="card reveal" style="max-width:700px; margin:0 auto; text-align:center;">
            <div style="font-size:4rem; margin-bottom:1rem;">📋</div>
            <h3>Official Circulars</h3>
            <p style="color:var(--white-dim); margin:1rem 0;">All official circulars and notices are posted here. Stay updated with the latest announcements from the school administration.</p>
            <p style="color:var(--text-dim);">Circulars will be posted as they are released. Check back regularly for updates.</p>
        </div>
    </div>
</section>
`,

// ─────────────── 21. MEDIA COVERAGE ───────────────
'media-coverage': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Media Coverage</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#media">Media</a> / Media Coverage</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <p>Our school and students have been featured in various print and digital media for their achievements and contributions.</p>
        </div>
        <div class="grid-3 stagger">
            ${[1,2,3].map(() => `
                <div class="gallery-item">
                    <div class="gallery-placeholder">📰</div>
                    <div class="gallery-overlay">
                        <h4>Press Coverage</h4>
                        <p>Feature in local newspaper</p>
                    </div>
                </div>
            `).join('')}
        </div>
    </div>
</section>
`,

// ─────────────── 22. MALHAR ───────────────
malhar: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Malhar — Annual Cultural Fest</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#media">Media</a> / Malhar</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-2">
            <div class="reveal-left">
                <div class="section-badge">🎭 Cultural Celebration</div>
                <h2 style="margin-bottom:1.5rem;">Malhar 2025-26</h2>
                <p style="color:var(--white-dim); margin-bottom:1rem;">Malhar is our annual cultural extravaganza — a grand celebration of talent, creativity, and artistic expression. Students showcase their skills in music, dance, drama, art, and more.</p>
                <p style="color:var(--white-dim); margin-bottom:1rem;">The event features inter-house competitions, guest performances, prize distributions, and a vibrant atmosphere that brings the entire school community together.</p>
                <div style="margin-top:2rem;">
                    <h4 style="color:var(--gold); margin-bottom:1rem;">Highlights</h4>
                    <ul style="color:var(--white-dim); padding-left:1.5rem;">
                        <li>🎵 Musical performances</li>
                        <li>💃 Classical & contemporary dance</li>
                        <li>🎭 Drama & skits</li>
                        <li>🎨 Art exhibitions</li>
                        <li>🏆 Prize distribution</li>
                    </ul>
                </div>
            </div>
            <div class="reveal-right">
                <div class="grid-2" style="gap:1rem;">
                    ${['🎵', '💃', '🎭', '🎨'].map(e => `
                        <div class="gallery-item" style="aspect-ratio:1;">
                            <div class="gallery-placeholder">${e}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 23. GALLERY ───────────────
gallery: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Photo Gallery</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#media">Media</a> / Gallery</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="gallery-grid stagger">
            ${['🏫 Campus', '📚 Classrooms', '🔬 Labs', '💻 Computer Lab', '📚 Library', '⚽ Sports', '🎭 Cultural Events', '🚌 Transport', '🧘 Yoga', '🥋 Karate', '🎵 Music', '💃 Dance'].map(item => {
                const [emoji, label] = item.split(' ');
                return `
                <div class="gallery-item">
                    <div class="gallery-placeholder">${emoji}</div>
                    <div class="gallery-overlay">
                        <h4>${label}</h4>
                        <p>Mona Modern School</p>
                    </div>
                </div>`;
            }).join('')}
        </div>
    </div>
</section>
`,

// ─────────────── 24. DOWNLOAD ───────────────
download: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Downloads</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Download</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-3 stagger">
            ${[
                { icon: '📄', name: 'Admission Form', desc: 'Download admission form' },
                { icon: '📋', name: 'Transfer Certificate', desc: 'TC application form' },
                { icon: '📝', name: 'Sample Papers', desc: 'Class 10th-12th sample papers' },
                { icon: '📅', name: 'Holiday List', desc: 'Academic calendar 2026-27' },
                { icon: '📖', name: 'Book List', desc: 'Prescribed textbooks' },
                { icon: '📊', name: 'Fee Structure', desc: 'Detailed fee breakdown' },
            ].map(d => `
                <div class="card" style="text-align:center;">
                    <div style="font-size:3rem; margin-bottom:1rem;">${d.icon}</div>
                    <h3>${d.name}</h3>
                    <p style="color:var(--white-dim);">${d.desc}</p>
                    <button class="btn btn-outline btn-sm" style="margin-top:1rem;" onclick="alert('Download will be available soon. Please contact the school office.')">Download</button>
                </div>
            `).join('')}
        </div>
    </div>
</section>
`,

// ─────────────── 25. RESULTS ───────────────
results: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Results</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Results</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-2 stagger">
            <a href="#school-result" class="card" style="cursor:pointer; text-align:center;">
                <div style="font-size:4rem; margin-bottom:1rem;">🏫</div>
                <h3>School Result</h3>
                <p>Internal examination results and term-wise performance.</p>
            </a>
            <a href="#board-result" class="card" style="cursor:pointer; text-align:center;">
                <div style="font-size:4rem; margin-bottom:1rem;">📜</div>
                <h3>Board Result</h3>
                <p>CBSE Board examination results — Class 10 & 12.</p>
            </a>
        </div>
    </div>
</section>
`,

// ─────────────── 26. SCHOOL RESULT ───────────────
'school-result': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">School Result</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#results">Results</a> / School Result</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">Term-2 / Annual Exam 2025-26</div>
            <h2>Academic Performance</h2>
        </div>
        <div class="grid-3 stagger">
            ${['Class 9', 'Class 11'].map(cls => `
                <div class="card" style="text-align:center;">
                    <div style="font-size:3rem; margin-bottom:1rem;">📊</div>
                    <h3>${cls} Annual Exam Result</h3>
                    <p style="color:var(--gold);">2025-26</p>
                    <p>Results available at school office</p>
                </div>
            `).join('')}
            <div class="card" style="text-align:center;">
                <div style="font-size:3rem; margin-bottom:1rem;">🏆</div>
                <h3>Term-2 Results</h3>
                <p style="color:var(--gold);">2025-26</p>
                <p>Check class-wise results</p>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 27. BOARD RESULT ───────────────
'board-result': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Board Result</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#results">Results</a> / Board Result</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">CBSE Board 2025-26</div>
            <h2>Board Examination Results</h2>
        </div>
        <div class="grid-2" style="margin-bottom:3rem;">
            <div class="reveal-left">
                <h3 style="color:var(--gold); margin-bottom:1.5rem;">Class 10 — Top Performers</h3>
                ${[
                    { name: 'Yash Patel', score: '97.2%' },
                    { name: 'Ritika Dewangan', score: '97%' },
                    { name: 'Arman Ratnakar', score: '96.2%' },
                    { name: 'Naveen Sahu', score: '96%' },
                    { name: 'Aanya Kesharwani', score: '96%' },
                ].map((t, i) => `
                    <div style="display:flex; align-items:center; gap:1rem; padding:0.75rem 0; border-bottom:1px solid var(--border);">
                        <span style="color:var(--gold); font-weight:700; font-size:1.2rem; width:40px;">#${i+1}</span>
                        <span style="flex:1;">${t.name}</span>
                        <span style="color:var(--gold); font-weight:700;">${t.score}</span>
                    </div>
                `).join('')}
            </div>
            <div class="reveal-right">
                <h3 style="color:var(--gold); margin-bottom:1.5rem;">Class 12 — Top Performers</h3>
                ${[
                    { name: 'Khushi Agrawal', score: '96%' },
                    { name: 'Ayush Agrawal', score: '94.2%' },
                    { name: 'Mahi Kesharwani', score: '94%' },
                    { name: 'Ritima Chandra', score: '94%' },
                    { name: 'Riya Agrawal', score: '93.4%' },
                ].map((t, i) => `
                    <div style="display:flex; align-items:center; gap:1rem; padding:0.75rem 0; border-bottom:1px solid var(--border);">
                        <span style="color:var(--gold); font-weight:700; font-size:1.2rem; width:40px;">#${i+1}</span>
                        <span style="flex:1;">${t.name}</span>
                        <span style="color:var(--gold); font-weight:700;">${t.score}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 28. EVENTS ───────────────
events: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Events 2026-27</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Events</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="timeline reveal">
            <div class="timeline-item">
                <h3>Prophylaxis Health Screening</h3>
                <p>19 June 2026 — Comprehensive health screening for all students by medical specialists.</p>
            </div>
            <div class="timeline-item">
                <h3>International Yoga Day</h3>
                <p>21 June 2026 — School-wide yoga session celebrating International Yoga Day.</p>
            </div>
            <div class="timeline-item">
                <h3>Father's Day Celebration</h3>
                <p>June 2026 — Special assembly and performances dedicated to fathers.</p>
            </div>
            <div class="timeline-item">
                <h3>Coffee Making Activity</h3>
                <p>27 June 2026 — Fun hands-on culinary activity for students.</p>
            </div>
            <div class="timeline-item">
                <h3>Upcoming Events</h3>
                <p>More events scheduled throughout the academic session. Stay tuned!</p>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── 29. FAQs ───────────────
faqs: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Frequently Asked Questions</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / FAQs</div>
    </div>
</div>
<section class="page-section">
    <div class="container" style="max-width:800px;">
        ${[
            { q: 'What is the admission process?', a: 'Admissions are open for session 2026-27. You can fill the online admission enquiry form or visit the school office. WhatsApp 8319120880 for details.' },
            { q: 'What are the school timings?', a: 'School operates from Monday to Saturday. Please contact the office for specific class-wise timings.' },
            { q: 'Is transport facility available?', a: 'Yes, the school has 14 buses and many vans providing door-to-door transport at minimum charges.' },
            { q: 'What streams are available in Class 11?', a: 'Science (PCM/PCB) and Commerce streams are available for Class 11 admission.' },
            { q: 'Does the school have a library?', a: 'Yes, we have a well-stocked library with books across genres, daily newspapers, magazines, and periodicals.' },
            { q: 'Are extra classes available?', a: 'Yes, extra classes are provided throughout the year for students needing additional support.' },
            { q: 'How can I contact the school?', a: 'Call: 9575130353, 8319120880 | Email: monagroup2011@gmail.com | Visit: Sarangarh, Chhattisgarh 496445' },
        ].map((faq, i) => `
            <div class="faq-item ${i === 0 ? 'open' : ''}" onclick="this.classList.toggle('open')">
                <div class="faq-question">
                    <span>${faq.q}</span>
                    <span class="faq-arrow">▾</span>
                </div>
                <div class="faq-answer">
                    <p>${faq.a}</p>
                </div>
            </div>
        `).join('')}
    </div>
</section>
`,

// ─────────────── 30. CONTACT ───────────────
contact: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Contact Us</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Contact Us</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-2">
            <div class="reveal-left">
                <div class="section-badge">Get In Touch</div>
                <h2 style="margin-bottom:1.5rem;">We'd Love to Hear From You</h2>
                <div style="margin-bottom:2rem;">
                    <div style="display:flex; gap:1rem; align-items:start; margin-bottom:1.5rem;">
                        <div style="font-size:2rem;">📍</div>
                        <div>
                            <h4 style="color:var(--gold); margin-bottom:0.25rem;">Address</h4>
                            <p style="color:var(--white-dim);">Mona Modern Eng. Med. School Sarangarh<br>Sarangarh, Chhattisgarh 496445, India</p>
                        </div>
                    </div>
                    <div style="display:flex; gap:1rem; align-items:start; margin-bottom:1.5rem;">
                        <div style="font-size:2rem;">📞</div>
                        <div>
                            <h4 style="color:var(--gold); margin-bottom:0.25rem;">Phone</h4>
                            <p><a href="tel:9575130353" style="color:var(--white-dim);">9575130353</a></p>
                            <p><a href="tel:8319120880" style="color:var(--white-dim);">8319120880</a></p>
                            <p><a href="tel:9754066068" style="color:var(--white-dim);">9754066068</a></p>
                        </div>
                    </div>
                    <div style="display:flex; gap:1rem; align-items:start; margin-bottom:1.5rem;">
                        <div style="font-size:2rem;">✉️</div>
                        <div>
                            <h4 style="color:var(--gold); margin-bottom:0.25rem;">Email</h4>
                            <p><a href="mailto:monagroup2011@gmail.com" style="color:var(--white-dim);">monagroup2011@gmail.com</a></p>
                        </div>
                    </div>
                    <div style="display:flex; gap:1rem; align-items:start;">
                        <div style="font-size:2rem;">🌐</div>
                        <div>
                            <h4 style="color:var(--gold); margin-bottom:0.25rem;">Follow Us</h4>
                            <div style="display:flex; gap:0.5rem; margin-top:0.5rem;">
                                <a href="https://www.facebook.com/Mona-Modern-English-Medium-School-Sarangarh-CG-2031982403702900/" target="_blank" class="btn btn-glass btn-sm">📘 Facebook</a>
                                <a href="https://twitter.com/monaschool_sgh" target="_blank" class="btn btn-glass btn-sm">🐦 Twitter</a>
                                <a href="https://www.youtube.com/channel/UCObWS5z508wg8ZGpiCx5YpA" target="_blank" class="btn btn-glass btn-sm">🎬 YouTube</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div style="margin-top:2rem;">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d83.08!3d21.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDM2JzAwLjAiTiA4M8KwMDQnNDguMCJF!5e0!3m2!1sen!2sin!4v1" width="100%" height="300" style="border:1px solid var(--border); border-radius:var(--radius-lg); background:var(--bg-card);" allowfullscreen="" loading="lazy"></iframe>
                </div>
            </div>
            <div class="reveal-right">
                <div class="contact-form">
                    <h3 style="margin-bottom:1.5rem;">Send us a Message</h3>
                    <form onsubmit="event.preventDefault(); alert('Message sent! We will get back to you soon.');">
                        <div class="form-group">
                            <label>Your Name *</label>
                            <input type="text" class="form-input" placeholder="Full Name" required>
                        </div>
                        <div class="form-group">
                            <label>Email *</label>
                            <input type="email" class="form-input" placeholder="Email Address" required>
                        </div>
                        <div class="form-group">
                            <label>Phone</label>
                            <input type="tel" class="form-input" placeholder="Phone Number">
                        </div>
                        <div class="form-group">
                            <label>Subject</label>
                            <input type="text" class="form-input" placeholder="Subject">
                        </div>
                        <div class="form-group">
                            <label>Message *</label>
                            <textarea class="form-input" placeholder="Your message..." required></textarea>
                        </div>
                        <button type="submit" class="btn btn-gold" style="width:100%;">Send Message →</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── OLYMPIAD ───────────────
olympiad: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Olympiad 2025</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Olympiad</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="card reveal" style="max-width:700px; margin:0 auto; text-align:center;">
            <div style="font-size:4rem; margin-bottom:1rem;">🏅</div>
            <h3>Olympiad Achievements</h3>
            <p style="color:var(--white-dim); margin:1rem 0;">Our students have consistently excelled in various Olympiad examinations including Science, Mathematics, and English Olympiads at national and international levels.</p>
        </div>
    </div>
</section>
`,

// ─────────────── SPORTS ───────────────
sports: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Sports 2025-26</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Sports</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <p>Sports are an integral part of our curriculum. Students participate in various indoor and outdoor sports at school, state, and national levels.</p>
        </div>
        <div class="grid-4 stagger">
            ${['⚽ Football', '🏐 Volleyball', '🏀 Basketball', '🏓 Table Tennis', '🏸 Badminton', '♟️ Chess', '🏏 Cricket', '🥋 Karate'].map(s => {
                const [emoji, name] = s.split(' ');
                return `<div class="card" style="text-align:center;"><div style="font-size:3rem;">${emoji}</div><h3 style="margin-top:0.5rem; font-size:1rem;">${name}</h3></div>`;
            }).join('')}
        </div>
    </div>
</section>
`,

// ─────────────── ONLINE PAYMENT ───────────────
'online-payment': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Online Payment</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Online Payment</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="card reveal" style="max-width:600px; margin:0 auto; text-align:center;">
            <div style="font-size:4rem; margin-bottom:1rem;">💳</div>
            <h3>Online Fee Payment</h3>
            <p style="color:var(--white-dim); margin:1.5rem 0;">Pay school fees online through our secure payment gateway. Contact the school office for payment links and instructions.</p>
            <p style="color:var(--gold); font-weight:600;">📞 Contact: 9575130353</p>
            <p style="color:var(--white-dim); margin-top:0.5rem;">✉️ monagroup2011@gmail.com</p>
        </div>
    </div>
</section>
`,

// ─────────────── ADMISSION ENQUIRY FORM ───────────────
'admission-enquiry-form': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Admission Enquiry Form</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Admission Enquiry</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="contact-form reveal" style="max-width:600px; margin:0 auto;">
            <h2 style="text-align:center; margin-bottom:2rem;">Quick Enquiry</h2>
            <form onsubmit="event.preventDefault(); alert('Enquiry submitted! We will contact you soon.');">
                <div class="form-group"><label>Name *</label><input type="text" class="form-input" placeholder="Full Name" required></div>
                <div class="form-group"><label>Phone *</label><input type="tel" class="form-input" placeholder="Phone Number" required></div>
                <div class="form-group"><label>Email</label><input type="email" class="form-input" placeholder="Email"></div>
                <div class="form-group"><label>Class Interested In</label><select class="form-input"><option value="">Select</option><option>Nursery</option><option>LKG</option><option>UKG</option><option>1-8</option><option>9th</option><option>11th</option></select></div>
                <div class="form-group"><label>Message</label><textarea class="form-input" placeholder="Your query..."></textarea></div>
                <button type="submit" class="btn btn-gold" style="width:100%;">Submit Enquiry →</button>
            </form>
        </div>
    </div>
</section>
`,

// ─────────────── TRANSFER CERTIFICATE ───────────────
'transfer-certificate': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Transfer Certificate</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Transfer Certificate</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="card reveal" style="max-width:600px; margin:0 auto; text-align:center;">
            <div style="font-size:4rem; margin-bottom:1rem;">📄</div>
            <h3>Transfer Certificate Application</h3>
            <p style="color:var(--white-dim); margin:1rem 0;">For Transfer Certificate requests, please visit the school office with the required documents or contact us.</p>
            <p style="color:var(--gold);">📞 9575130353</p>
        </div>
    </div>
</section>
`,

// ─────────────── SUMMER HOMEWORK ───────────────
'summer-homework': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Summer Homework 2026-27</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Summer Homework</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="card reveal" style="max-width:700px; margin:0 auto; text-align:center;">
            <div style="font-size:4rem; margin-bottom:1rem;">📝</div>
            <h3>Summer Vacation Homework</h3>
            <p style="color:var(--white-dim); margin:1rem 0;">Summer homework assignments for the session 2026-27 have been assigned. Please check with class teachers or download from the school portal.</p>
            <a href="#download" class="btn btn-outline" style="margin-top:1rem;">📥 Download Section</a>
        </div>
    </div>
</section>
`,

// ─────────────── CLASS 10 TOPPERS (dedicated page) ───────────────
'class-10-toppers': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Class 10 Toppers 2025-26</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Class 10 Toppers</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-4 stagger">
            ${[
                { rank: '1st', name: 'Yash Patel', score: '97.2%' },
                { rank: '2nd', name: 'Ritika Dewangan', score: '97%' },
                { rank: '3rd', name: 'Arman Ratnakar', score: '96.2%' },
                { rank: '4th', name: 'Naveen Sahu', score: '96%' },
                { rank: '4th', name: 'Aanya Kesharwani', score: '96%' },
                { rank: '5th', name: 'Rajveer Singh Thakur', score: '94.4%' },
                { rank: '6th', name: 'Aashish Agrawal', score: '93.4%' },
                { rank: '6th', name: 'Chitransh Patel', score: '93.4%' },
                { rank: '7th', name: 'Jahanvi Patel', score: '93.2%' },
                { rank: '8th', name: 'Pratibha Jaiswal', score: '93%' },
                { rank: '9th', name: 'Vibha Khare', score: '92.2%' },
                { rank: '10th', name: 'Jai Sahu', score: '92%' },
                { rank: '10th', name: 'Poorvi Patel', score: '92%' },
                { rank: '10th', name: 'Yatharth Manhar', score: '92%' },
                { rank: '10th', name: 'Aditya Sahu', score: '92%' },
            ].map(t => `
                <div class="topper-card">
                    <div class="topper-rank">${t.rank}</div>
                    <div class="topper-name">${t.name}</div>
                    <div class="topper-score">${t.score}</div>
                </div>
            `).join('')}
        </div>
    </div>
</section>
`,

// ─────────────── CLASS 12 TOPPERS (dedicated page) ───────────────
'class-12-toppers': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Class 12 Toppers 2025-26</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Class 12 Toppers</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-4 stagger">
            ${[
                { rank: '1st', name: 'Khushi Agrawal', score: '96%' },
                { rank: '2nd', name: 'Ayush Agrawal', score: '94.2%' },
                { rank: '3rd', name: 'Mahi Kesharwani', score: '94%' },
                { rank: '3rd', name: 'Ritima Chandra', score: '94%' },
                { rank: '4th', name: 'Riya Agrawal', score: '93.4%' },
                { rank: '5th', name: 'M. Varshini Reddy', score: '93%' },
                { rank: '6th', name: 'Ansh Yadav', score: '92.2%' },
                { rank: '7th', name: 'Simran Patel', score: '92%' },
                { rank: '7th', name: 'Astha Agrawal', score: '92%' },
                { rank: '8th', name: 'Siddhi Patel', score: '91.2%' },
                { rank: '8th', name: 'Adarsh Patel', score: '91.2%' },
                { rank: '9th', name: 'Jansi Chandra', score: '89%' },
                { rank: '10th', name: 'Kritika Shukla', score: '87.2%' },
            ].map(t => `
                <div class="topper-card">
                    <div class="topper-rank">${t.rank}</div>
                    <div class="topper-name">${t.name}</div>
                    <div class="topper-score">${t.score}</div>
                </div>
            `).join('')}
        </div>
    </div>
</section>
`,

// ─────────────── SAMPLE PAPERS ───────────────
'sample-papers': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Sample Papers</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Sample Papers</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">📝 Practice Material</div>
            <h2>Class 10th & 12th Sample Papers</h2>
        </div>
        <div class="grid-3 stagger">
            ${['Mathematics', 'Science', 'English', 'Social Science', 'Hindi', 'Physics', 'Chemistry', 'Biology', 'Accountancy'].map(sub => `
                <div class="card" style="text-align:center;">
                    <div style="font-size:2.5rem; margin-bottom:0.75rem;">📝</div>
                    <h3 style="font-size:1rem;">${sub}</h3>
                    <button class="btn btn-outline btn-sm" style="margin-top:0.75rem;" onclick="alert('Sample papers will be available for download soon.')">Download</button>
                </div>
            `).join('')}
        </div>
    </div>
</section>
`,

// ─────────────── CLASSWORK HOMEWORK ───────────────
'classwork-homework': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Classwork & Homework</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Classwork & Homework</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="card reveal" style="max-width:700px; margin:0 auto; text-align:center;">
            <div style="font-size:4rem; margin-bottom:1rem;">📖</div>
            <h3>Daily Classwork & Homework</h3>
            <p style="color:var(--white-dim); margin:1rem 0;">Classwork and homework assignments are shared through the school communication channels. Please check with class teachers for daily updates.</p>
        </div>
    </div>
</section>
`,

// ─────────────── OASIS ───────────────
oasis: () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">OASIS</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / OASIS</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="card reveal" style="max-width:700px; margin:0 auto; text-align:center;">
            <div style="font-size:4rem; margin-bottom:1rem;">🌐</div>
            <h3>OASIS Portal</h3>
            <p style="color:var(--white-dim); margin:1rem 0;">Online Affiliated School Information System — Access the CBSE OASIS portal for student data and school information.</p>
        </div>
    </div>
</section>
`,

// ─────────────── CLASSICAL DANCE & MUSIC ───────────────
'classical-dance-music': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Classical Dance & Music</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Classical Dance & Music</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-2">
            <div class="card reveal-left">
                <div class="card-icon">💃</div>
                <h3>Classical Dance</h3>
                <p>Our school provides separate dance classroom where students practice classical and semi-classical dances. Our students have competed at National & International levels and secured excellent positions.</p>
            </div>
            <div class="card reveal-right">
                <div class="card-icon">🎵</div>
                <h3>Music Education</h3>
                <p>Music education gives students a way to connect with other people. We provide music classes to all students by expert teachers. We also have a band with all instruments. Many students have brought glory by winning competitions.</p>
            </div>
        </div>
    </div>
</section>
`,

// ─────────────── STUDY ZONE ───────────────
'study-zone': () => `
<div class="page-header">
    <div class="container">
        <h1 class="reveal">Study Zone</h1>
        <div class="breadcrumb"><a href="#home">Home</a> / Study Zone</div>
    </div>
</div>
<section class="page-section">
    <div class="container">
        <div class="grid-3 stagger">
            <div class="card"><div class="card-icon">📝</div><h3>Sample Papers</h3><p>Practice papers for board exam preparation.</p></div>
            <div class="card"><div class="card-icon">📖</div><h3>Study Material</h3><p>Notes and reference materials for all subjects.</p></div>
            <div class="card"><div class="card-icon">🎯</div><h3>Exam Tips</h3><p>Strategies and tips for scoring high in exams.</p></div>
        </div>
    </div>
</section>
`,

}; // End PAGES object

// Page mapping for alias routes
const PAGE_ALIASES = {
    'class-9-11-result': 'school-result',
    'term-2-result': 'school-result',
    'toppers-term2': 'school-result',
    'malhar-2025': 'malhar',
    'cbse-info': 'affiliation',
    'study-zone': 'study-zone',
    'classical-dance-and-music': 'classical-dance-music',
    'cw-hw': 'classwork-homework',
    'print-media': 'media-coverage',
    'acitivities': 'events',
};
