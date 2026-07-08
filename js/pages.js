/* ═══════════════════════════════════════
   PAGES — Full School Content + Rich Details
   ═══════════════════════════════════════ */

const PAGES = {

// ═══════════════════════════════════════
// HOME — Full featured landing page
// ═══════════════════════════════════════
home: () => `
<section class="hero">
    <div class="hero-bg"></div>
    <div class="hero-content">
        <div class="hero-badge reveal">✦ CBSE Affiliated • Est. 2001 • Sarangarh, Chhattisgarh</div>
        <h1 class="reveal">Mona Modern<br><span class="text-shimmer">Eng. Med. School</span></h1>
        <p class="reveal">Where excellence meets innovation. Empowering 4000+ students with world-class CBSE education, smart classrooms, state-of-the-art labs, and holistic development in Sarangarh, Chhattisgarh.</p>
        <div class="hero-actions reveal">
            <a href="#admission-form" class="btn btn-gold btn-lg">✦ Apply for Admission 2026-27</a>
            <a href="#about-us" class="btn btn-outline btn-lg">Explore Our School →</a>
        </div>
        <div class="hero-stats stagger">
            <div class="stat-item"><span class="stat-number" data-count="4000">0</span><span class="stat-label">Students</span></div>
            <div class="stat-item"><span class="stat-number" data-count="200">0</span><span class="stat-label">Faculty</span></div>
            <div class="stat-item"><span class="stat-number" data-count="97">0</span><span class="stat-label">% Results</span></div>
            <div class="stat-item"><span class="stat-number" data-count="25">0</span><span class="stat-label">Years Legacy</span></div>
        </div>
    </div>
</section>

<!-- NOTICE BAR -->
<section class="page-section" style="padding:2rem 0;">
    <div class="container">
        <div class="notice-bar reveal">
            <span class="notice-badge">📢 Latest</span>
            <div class="notice-scroll">
                <div class="notice-scroll-inner">
                    <a href="#class-12-toppers">🏆 Class 12 Toppers 2025-26 — Khushi Agrawal tops with 96%</a>
                    <a href="#class-10-toppers">🏆 Class 10 Toppers 2025-26 — Yash Patel tops with 97.2%</a>
                    <a href="#summer-homework">📝 Summer Homework 2026-27 now available</a>
                    <a href="#admission">🎓 Admission Open 2026-27 — Apply Now!</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- WHY CHOOSE US -->
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">✦ Why Mona Modern School</div>
            <h2>What Makes Us Different</h2>
            <p>25 years of academic excellence, nurturing 4000+ students with a perfect blend of traditional values and modern education.</p>
        </div>
        <div class="grid-3 stagger">
            <div class="card"><div class="card-icon">🏫</div><h3>Educomp Smart Classes</h3><p>Interactive digital classrooms with projector-based learning. Every concept taught through visual, practical content for deeper understanding.</p></div>
            <div class="card"><div class="card-icon">🔬</div><h3>Science & Math Labs</h3><p>Well-equipped Physics, Chemistry, Biology laboratories and dedicated Maths lab for hands-on experimental learning and concept verification.</p></div>
            <div class="card"><div class="card-icon">💻</div><h3>Computer Education</h3><p>Fully equipped computer lab with individual systems. Computer education compulsory from Pre-primary onwards. Keeping pace with digital India.</p></div>
            <div class="card"><div class="card-icon">📚</div><h3>Rich Library</h3><p>Wide collection covering stories, plays, poems, fiction, classics, encyclopedia, art. Daily newspapers, magazines, and periodicals for students.</p></div>
            <div class="card"><div class="card-icon">🥋</div><h3>Karate & Self-Defense</h3><p>Professional martial arts training by master trainer. Building balance, coordination, focus, respect, discipline and self-defense skills.</p></div>
            <div class="card"><div class="card-icon">🧘</div><h3>Yoga & Meditation</h3><p>Daily yoga classes by trained teachers. Ancient art of building healthy mind and body. Boosting self-esteem, confidence, and concentration.</p></div>
            <div class="card"><div class="card-icon">🎵</div><h3>Music & Band</h3><p>Expert music teachers with full band setup. Students trained for school and inter-school competitions. Many have brought glory to the school.</p></div>
            <div class="card"><div class="card-icon">💃</div><h3>Classical & Modern Dance</h3><p>Separate dance classroom. Classical and semi-classical training. Students compete at National & International levels with excellent positions.</p></div>
            <div class="card"><div class="card-icon">🚌</div><h3>Door-to-Door Transport</h3><p>14 buses and many vans covering all routes. Door-to-door pickup and drop at minimum charges. Safe and reliable transport for every student.</p></div>
        </div>
    </div>
</section>

<!-- CLASS 10 TOPPERS -->
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">🏆 Board Results 2025-26</div>
            <h2>Our Shining Stars — Class 10</h2>
        </div>
        <div class="grid-4 stagger">
            ${[
                {r:'1st',n:'Yash Patel',s:'97.2%'},
                {r:'2nd',n:'Ritika Dewangan',s:'97%'},
                {r:'3rd',n:'Arman Ratnakar',s:'96.2%'},
                {r:'4th',n:'Naveen Sahu',s:'96%'},
                {r:'4th',n:'Aanya Kesharwani',s:'96%'},
                {r:'5th',n:'Rajveer Singh Thakur',s:'94.4%'},
                {r:'6th',n:'Aashish Agrawal',s:'93.4%'},
                {r:'6th',n:'Chitransh Patel',s:'93.4%'},
            ].map(t=>`<div class="topper-card"><div class="topper-rank">${t.r}</div><div class="topper-name">${t.n}</div><div class="topper-score">${t.s}</div></div>`).join('')}
        </div>
        <div style="text-align:center;margin-top:2rem;" class="reveal">
            <a href="#class-10-toppers" class="btn btn-outline">View All 15 Toppers →</a>
        </div>
    </div>
</section>

<!-- CLASS 12 TOPPERS -->
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">🎓 Senior Secondary</div>
            <h2>Class 12 Board Toppers</h2>
        </div>
        <div class="grid-4 stagger">
            ${[
                {r:'1st',n:'Khushi Agrawal',s:'96%'},
                {r:'2nd',n:'Ayush Agrawal',s:'94.2%'},
                {r:'3rd',n:'Mahi Kesharwani',s:'94%'},
                {r:'3rd',n:'Ritima Chandra',s:'94%'},
                {r:'4th',n:'Riya Agrawal',s:'93.4%'},
                {r:'5th',n:'M. Varshini Reddy',s:'93%'},
                {r:'6th',n:'Ansh Yadav',s:'92.2%'},
                {r:'7th',n:'Simran Patel',s:'92%'},
            ].map(t=>`<div class="topper-card"><div class="topper-rank">${t.r}</div><div class="topper-name">${t.n}</div><div class="topper-score">${t.s}</div></div>`).join('')}
        </div>
        <div style="text-align:center;margin-top:2rem;" class="reveal">
            <a href="#class-12-toppers" class="btn btn-outline">View All 13 Toppers →</a>
        </div>
    </div>
</section>

<!-- ACADEMIC STREAMS -->
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">📚 Academics</div>
            <h2>Programs & Streams</h2>
            <p>From Pre-Primary to Senior Secondary — a complete educational journey under one roof.</p>
        </div>
        <div class="grid-3 stagger">
            <div class="card"><div class="card-icon">🌱</div><h3>Pre-Primary (Nursery–UKG)</h3><p>Activity-based learning with play-way method. Motor skills, language development, social skills. Educomp smart class from the very start.</p></div>
            <div class="card"><div class="card-icon">📖</div><h3>Primary (Class 1–5)</h3><p>Strong foundation in English, Hindi, Mathematics, EVS, and General Knowledge. Focus on reading, writing, and arithmetic skills.</p></div>
            <div class="card"><div class="card-icon">🔬</div><h3>Middle School (6–8)</h3><p>Introduction to specialized subjects — Science, Social Studies, Mathematics. Lab experiments and project-based learning.</p></div>
            <div class="card"><div class="card-icon">📝</div><h3>Secondary (9–10)</h3><p>CBSE board preparation with comprehensive study material, regular tests, sample paper practice. Consistent 97%+ results.</p></div>
            <div class="card"><div class="card-icon">⚡</div><h3>Science Stream (11–12)</h3><p>Physics, Chemistry, Mathematics/Biology. Integrated competitive exam preparation for JEE, NEET, and other entrance tests.</p></div>
            <div class="card"><div class="card-icon">💼</div><h3>Commerce Stream (11–12)</h3><p>Accountancy, Business Studies, Economics, Mathematics. Foundation for CA, CS, B.Com, and management careers.</p></div>
        </div>
    </div>
</section>

<!-- EVENTS -->
<section class="page-section">
    <div class="container">
        <div class="section-header reveal">
            <div class="section-badge">📅 Events 2026-27</div>
            <h2>Latest Happenings</h2>
        </div>
        <div class="grid-4 stagger">
            <div class="card"><div class="card-icon">☕</div><h3>Coffee Making</h3><p>27 June 2026 — Students learn culinary skills through hands-on coffee making activity.</p></div>
            <div class="card"><div class="card-icon">👨‍👧</div><h3>Father's Day</h3><p>June 2026 — Special celebration honoring fathers with performances and messages.</p></div>
            <div class="card"><div class="card-icon">🏥</div><h3>Health Screening</h3><p>19 June 2026 — Prophylaxis health screening for all students by medical team.</p></div>
            <div class="card"><div class="card-icon">🧘</div><h3>Yoga Day</h3><p>21 June 2026 — International Yoga Day celebration school-wide.</p></div>
        </div>
    </div>
</section>

<!-- ADMISSION ENQUIRY FORM -->
<section class="page-section">
    <div class="container">
        <div class="contact-form reveal" style="max-width:700px;margin:0 auto;">
            <h2 style="text-align:center;margin-bottom:0.5rem;">🎓 Admission Enquiry 2026-27</h2>
            <p style="text-align:center;color:var(--white-dim);margin-bottom:2rem;">Limited seats available. Fill the form below and we'll get back to you.</p>
            <form onsubmit="event.preventDefault();alert('Thank you! We will contact you soon.');">
                <div class="form-row">
                    <div class="form-group"><label>First Name *</label><input type="text" class="form-input" placeholder="First Name" required></div>
                    <div class="form-group"><label>Last Name</label><input type="text" class="form-input" placeholder="Last Name"></div>
                </div>
                <div class="form-row">
                    <div class="form-group"><label>Phone *</label><input type="tel" class="form-input" placeholder="Phone Number" required></div>
                    <div class="form-group"><label>Email</label><input type="email" class="form-input" placeholder="Email Address"></div>
                </div>
                <div class="form-group"><label>Class Interested In</label><select class="form-input"><option value="">Select Class</option><option>Nursery</option><option>LKG</option><option>UKG</option><option>1st-8th</option><option>9th</option><option>11th Science</option><option>11th Commerce</option></select></div>
                <div class="form-group"><label>Message</label><textarea class="form-input" placeholder="Your enquiry..."></textarea></div>
                <button type="submit" class="btn btn-gold btn-lg" style="width:100%;">Submit Enquiry →</button>
            </form>
        </div>
    </div>
</section>

<!-- QUOTE -->
<section class="page-section" style="padding:4rem 0;">
    <div class="container">
        <div class="reveal" style="text-align:center;max-width:800px;margin:0 auto;">
            <div style="font-size:5rem;margin-bottom:1.5rem;opacity:0.15;">✦</div>
            <blockquote style="font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2.2rem);font-style:italic;color:var(--text-bright);line-height:1.6;margin-bottom:1.5rem;">
                "Education is not the filling of a pail, but the lighting of a fire."
            </blockquote>
            <p style="color:var(--gold);font-weight:700;font-size:1.1rem;">— W.B. Yeats</p>
            <p style="color:var(--white-dim);margin-top:1.5rem;max-width:500px;margin-left:auto;margin-right:auto;">At Mona Modern School, we don't just teach — we ignite curiosity, build character, and shape the leaders of tomorrow.</p>
        </div>
    </div>
</section>
`,

// ═══════════════════════════════════════
// THE SCHOOL
// ═══════════════════════════════════════
'the-school': () => `
<div class="page-header"><div class="container"><h1 class="reveal">The School</h1><div class="breadcrumb"><a href="#home">Home</a> / The School</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><p>Mona Modern Eng. Med. School, Sarangarh — a premier CBSE affiliated institution dedicated to nurturing young minds since 2001. Explore our departments and services.</p></div>
    <div class="grid-3 stagger">
        <a href="#principal-desk" class="card" style="cursor:pointer;"><div class="card-icon">👨‍💼</div><h3>Principal's Desk</h3><p>Message and vision from our esteemed Principal on education philosophy and school direction.</p></a>
        <a href="#about-us" class="card" style="cursor:pointer;"><div class="card-icon">🏫</div><h3>About Us</h3><p>Our history, mission, vision, core values, and journey of 25 years of educational excellence.</p></a>
        <a href="#affiliation" class="card" style="cursor:pointer;"><div class="card-icon">📜</div><h3>CBSE Affiliation</h3><p>Affiliation details, recognition, CBSE compliance, and national standards adherence.</p></a>
        <a href="#managing-committee" class="card" style="cursor:pointer;"><div class="card-icon">👥</div><h3>Managing Committee</h3><p>Our dedicated management team providing strategic direction and governance.</p></a>
        <a href="#pta" class="card" style="cursor:pointer;"><div class="card-icon">🤝</div><h3>PTA</h3><p>Parent-Teacher Association — bridging home and school for student growth.</p></a>
        <a href="#our-team" class="card" style="cursor:pointer;"><div class="card-icon">⭐</div><h3>Our Team</h3><p>200+ dedicated educators, administrators, and support staff behind our success.</p></a>
        <a href="#mandatory-disclosure" class="card" style="cursor:pointer;"><div class="card-icon">📋</div><h3>Mandatory Disclosure</h3><p>Transparency documents — affiliation, safety certificates, fee structure.</p></a>
        <a href="#results" class="card" style="cursor:pointer;"><div class="card-icon">🏆</div><h3>Results</h3><p>Outstanding board results — 97%+ pass rate with multiple district toppers.</p></a>
        <a href="#admission" class="card" style="cursor:pointer;"><div class="card-icon">🎓</div><h3>Admission</h3><p>Admission process, seat availability, and online application for 2026-27.</p></a>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// PRINCIPAL DESK
// ═══════════════════════════════════════
'principal-desk': () => `
<div class="page-header"><div class="container"><h1 class="reveal">Principal's Desk</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / Principal Desk</div></div></div>
<section class="page-section"><div class="container">
    <div class="principal-card reveal">
        <div class="principal-photo">👨‍💼</div>
        <div class="principal-message">
            <h3>Message from the Principal</h3>
            <p>Dear Students, Parents, and Well-wishers,</p>
            <p>It gives me immense pleasure to welcome you to Mona Modern Eng. Med. School, Sarangarh. For over 25 years, our school has stood as a beacon of quality education in the region, committed to nurturing young minds into responsible, capable, and compassionate citizens of tomorrow.</p>
            <p>We believe that education is not just about academic excellence, but about the holistic development of every child. Our dedicated faculty of 200+ teachers, state-of-the-art facilities including smart classrooms, science labs, computer lab, library, and sports infrastructure ensure that each student receives the best possible education.</p>
            <p>Our students consistently achieve outstanding results in CBSE Board Examinations, with many securing top positions at the district and state level. But beyond marks, we focus on building character, instilling values, and developing life skills that prepare our students for the challenges of the modern world.</p>
            <p>At Mona Modern School, we practice the core values of respect, tolerance & inclusion, and excellence. We invite you to be a part of our journey towards shaping the future leaders of our nation.</p>
            <div class="principal-signature">
                — The Principal<br>
                <small style="color:var(--text-dim);font-style:normal;">Mona Modern Eng. Med. School, Sarangarh (CBSE Affiliated)</small>
            </div>
        </div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// ABOUT US
// ═══════════════════════════════════════
'about-us': () => `
<div class="page-header"><div class="container"><h1 class="reveal">About Us</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / About Us</div></div></div>
<section class="page-section"><div class="container">
    <div class="grid-2">
        <div class="reveal-left">
            <div class="section-badge">Our Vision</div>
            <h2 style="margin-bottom:1.5rem;">Empowering Students for a Global World</h2>
            <p style="color:var(--white-dim);margin-bottom:1rem;">Our vision at Mona Modern Eng. Med. School is to empower students to acquire, demonstrate, articulate and value knowledge and skills that will support them, as life-long learners, to participate in and contribute to the global world.</p>
            <p style="color:var(--white-dim);margin-bottom:1rem;">We practice the core values of the school: <strong style="color:var(--gold);">respect, tolerance & inclusion, and excellence.</strong></p>
            <p style="color:var(--white-dim);margin-bottom:1rem;">Founded in 2001 with a mission to provide quality English medium education in Sarangarh, Chhattisgarh, our school has grown from a small institution to one of the most trusted educational establishments in the region, serving 4000+ students with 200+ faculty members.</p>
            <p style="color:var(--white-dim);">Located in Sarangarh, Chhattisgarh 496445, the school is easily accessible and provides door-to-door transport facility through our fleet of 14 buses and multiple vans.</p>
        </div>
        <div class="reveal-right">
            <div class="grid-2" style="gap:1rem;">
                <div class="card" style="text-align:center;"><div style="font-size:3.5rem;margin-bottom:0.5rem;">🎯</div><h3 style="font-size:1.1rem;">Mission</h3><p style="font-size:0.85rem;">Quality education accessible to all students in the region</p></div>
                <div class="card" style="text-align:center;"><div style="font-size:3.5rem;margin-bottom:0.5rem;">👁️</div><h3 style="font-size:1.1rem;">Vision</h3><p style="font-size:0.85rem;">Creating global citizens with Indian values</p></div>
                <div class="card" style="text-align:center;"><div style="font-size:3.5rem;margin-bottom:0.5rem;">💡</div><h3 style="font-size:1.1rem;">Values</h3><p style="font-size:0.85rem;">Respect, tolerance, inclusion, excellence</p></div>
                <div class="card" style="text-align:center;"><div style="font-size:3.5rem;margin-bottom:0.5rem;">🌟</div><h3 style="font-size:1.1rem;">Goal</h3><p style="font-size:0.85rem;">Holistic development of every student</p></div>
            </div>
        </div>
    </div>
</div></section>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><div class="section-badge">Our Journey</div><h2>25 Years of Excellence</h2></div>
    <div class="timeline reveal">
        <div class="timeline-item"><h3>2001 — Establishment</h3><p>Mona Modern Eng. Med. School was established with a vision to bring quality English medium education to Sarangarh region. Started with a handful of students and a dedicated team of teachers.</p></div>
        <div class="timeline-item"><h3>CBSE Affiliation</h3><p>Received Central Board of Secondary Education (CBSE) affiliation, ensuring our curriculum meets the highest national standards of education. School code assigned by CBSE.</p></div>
        <div class="timeline-item"><h3>Infrastructure Growth</h3><p>Expanded campus with Educomp smart classrooms, fully equipped science laboratories (Physics, Chemistry, Biology), computer lab, maths lab, library, and sports facilities.</p></div>
        <div class="timeline-item"><h3>Cultural Excellence</h3><p>Established dedicated music, dance, and arts programs. Students began competing at National & International levels in classical dance, winning numerous awards and recognition.</p></div>
        <div class="timeline-item"><h3>Sports Achievement</h3><p>Developed comprehensive sports infrastructure — football, volleyball, basketball, cricket, table tennis, chess, badminton. Students participating at state and central level competitions.</p></div>
        <div class="timeline-item"><h3>Today — 4000+ Students</h3><p>Grown to serve over 4000 students with 200+ faculty members. Consistently achieving 97%+ board results with multiple district toppers. One of the leading schools in Chhattisgarh.</p></div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// AFFILIATION
// ═══════════════════════════════════════
'affiliation': () => `
<div class="page-header"><div class="container"><h1 class="reveal">Affiliation</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / Affiliation</div></div></div>
<section class="page-section"><div class="container">
    <div class="grid-2">
        <div class="card reveal-left"><div class="card-icon">📜</div><h3>CBSE Affiliation</h3><p>Mona Modern Eng. Med. School, Sarangarh is affiliated to the Central Board of Secondary Education (CBSE), New Delhi — the national board of education under the Government of India. Our affiliation ensures students receive education meeting the highest national standards.</p><p style="margin-top:1rem;color:var(--gold);font-weight:600;">The school follows NCERT curriculum and CBSE examination pattern for Classes 10 and 12 Board Examinations.</p></div>
        <div class="card reveal-right"><div class="card-icon">🏅</div><h3>Standards & Recognition</h3><p>Our school maintains the highest standards as mandated by CBSE:</p><ul style="margin-top:1rem;color:var(--white-dim);padding-left:1.5rem;line-height:2;"><li>NCERT prescribed curriculum</li><li>CBSE Board Examinations (Class 10 & 12)</li><li>Continuous & Comprehensive Evaluation (CCE)</li><li>Standardized assessment pattern</li><li>Regular CBSE inspections and compliance</li><li>Mandatory Public Disclosure as per CBSE norms</li></ul></div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// MANAGING COMMITTEE
// ═══════════════════════════════════════
'managing-committee': () => `
<div class="page-header"><div class="container"><h1 class="reveal">Managing Committee</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / Managing Committee</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><p>Our Managing Committee comprises dedicated visionaries who guide the school's mission with their expertise in education, administration, and community development.</p></div>
    <div class="grid-3 stagger">
        <div class="card" style="text-align:center;"><div style="font-size:4.5rem;margin-bottom:1rem;">👤</div><h3>Chairman</h3><p style="color:var(--gold);">Head of Managing Committee</p><p>Provides strategic vision and leadership. Oversees policy decisions and long-term planning for the school's growth and development.</p></div>
        <div class="card" style="text-align:center;"><div style="font-size:4.5rem;margin-bottom:1rem;">👤</div><h3>Secretary</h3><p style="color:var(--gold);">Administrative Head</p><p>Manages day-to-day administrative operations, documentation, compliance with CBSE norms, and coordination between departments.</p></div>
        <div class="card" style="text-align:center;"><div style="font-size:4.5rem;margin-bottom:1rem;">👤</div><h3>Treasurer</h3><p style="color:var(--gold);">Financial Head</p><p>Oversees financial planning, budget allocation, fee structure, and ensures transparent utilization of resources for school development.</p></div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// PTA
// ═══════════════════════════════════════
pta: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Parent-Teacher Association</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / PTA</div></div></div>
<section class="page-section"><div class="container">
    <div class="card reveal" style="max-width:800px;margin:0 auto;text-align:center;">
        <div class="card-icon" style="margin:0 auto 1.5rem;">🤝</div>
        <h3>Building Bridges Between Home & School</h3>
        <p style="color:var(--white-dim);margin-top:1rem;">Parent-Teacher meetings are held regularly to facilitate interaction and ensure personal feedback and follow-up of each student. This interaction brings parents and teachers closer to the child, supporting their growth and development.</p>
        <p style="color:var(--white-dim);margin-top:1rem;">The PTA plays a vital role by providing valuable input on school policies, curriculum implementation, and student welfare programs. Together, we create the best environment for our children.</p>
        <div class="grid-3" style="margin-top:2.5rem;">
            <div><div style="font-size:3rem;color:var(--gold);">📅</div><h4 style="margin-top:0.75rem;font-size:1.05rem;">Regular Meetings</h4><p style="font-size:0.9rem;">Monthly parent-teacher interactions for continuous feedback</p></div>
            <div><div style="font-size:3rem;color:var(--gold);">📊</div><h4 style="margin-top:0.75rem;font-size:1.05rem;">Progress Reports</h4><p style="font-size:0.9rem;">Detailed student performance updates and assessments</p></div>
            <div><div style="font-size:3rem;color:var(--gold);">🎯</div><h4 style="margin-top:0.75rem;font-size:1.05rem;">Collaborative Growth</h4><p style="font-size:0.9rem;">Joint efforts for student welfare and development</p></div>
        </div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// OUR TEAM
// ═══════════════════════════════════════
'our-team': () => `
<div class="page-header"><div class="container"><h1 class="reveal">Our Team</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#the-school">The School</a> / Our Team</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><p>Our team of 200+ dedicated professionals includes experienced educators, subject experts, sports coaches, arts instructors, and administrative staff — all committed to providing the best learning environment for every student.</p></div>
    <div class="grid-3 stagger">
        ${['Principal','Vice Principal','Head of Academics','Senior Teachers','Sports Director','Activity Coordinator','Lab Assistants','Librarian','Transport Manager','Computer Faculty','Music & Dance Teachers','Counselor'].map(r=>`<div class="card" style="text-align:center;"><div style="font-size:4rem;margin-bottom:1rem;">👤</div><h3>${r}</h3><p style="color:var(--gold);">Mona Modern School</p><p>Dedicated to excellence in education and student development.</p></div>`).join('')}
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// MANDATORY DISCLOSURE
// ═══════════════════════════════════════
'mandatory-disclosure': () => `
<div class="page-header"><div class="container"><h1 class="reveal">Mandatory Public Disclosure</h1><div class="breadcrumb"><a href="#home">Home</a> / Mandatory Public Disclosure</div></div></div>
<section class="page-section"><div class="container">
    <div class="card reveal" style="max-width:900px;margin:0 auto;">
        <h3 style="color:var(--gold);margin-bottom:1.5rem;">School Information (as per CBSE norms)</h3>
        <table class="admission-table">
            <tr><th>Detail</th><th>Information</th></tr>
            <tr><td>Name of School</td><td>Mona Modern Eng. Med. School, Sarangarh</td></tr>
            <tr><td>Affiliation Board</td><td>CBSE (Central Board of Secondary Education), New Delhi</td></tr>
            <tr><td>School Type</td><td>Co-Educational English Medium School</td></tr>
            <tr><td>Classes</td><td>Nursery to Class 12 (Science & Commerce streams)</td></tr>
            <tr><td>Address</td><td>Sarangarh, Chhattisgarh 496445, India</td></tr>
            <tr><td>Phone</td><td>9575130353, 8319120880, 9754066068</td></tr>
            <tr><td>Email</td><td>monagroup2011@gmail.com</td></tr>
            <tr><td>Total Students</td><td>4000+</td></tr>
            <tr><td>Total Faculty</td><td>200+</td></tr>
            <tr><td>Transport</td><td>14 buses + multiple vans (door-to-door)</td></tr>
        </table>
        <div style="margin-top:2rem;">
            <h3 style="color:var(--gold);margin-bottom:1rem;">Documents</h3>
            <div class="grid-2">
                <a href="#" class="btn btn-glass" style="text-align:center;">📄 Affiliation Certificate</a>
                <a href="#" class="btn btn-glass" style="text-align:center;">📄 Society Registration</a>
                <a href="#" class="btn btn-glass" style="text-align:center;">📄 NOC Certificate</a>
                <a href="#" class="btn btn-glass" style="text-align:center;">📄 Building Safety Certificate</a>
                <a href="#" class="btn btn-glass" style="text-align:center;">📄 Fire Safety Certificate</a>
                <a href="#" class="btn btn-glass" style="text-align:center;">📄 Fee Structure 2026-27</a>
                <a href="#" class="btn btn-glass" style="text-align:center;">📄 DEO Recognition</a>
                <a href="#" class="btn btn-glass" style="text-align:center;">📄 Water & Health Certificate</a>
            </div>
        </div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// ADMISSION
// ═══════════════════════════════════════
admission: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Admission 2026-27</h1><div class="breadcrumb"><a href="#home">Home</a> / Admission</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><div class="section-badge">🎓 Session 2026-27</div><h2>Admissions Now Open</h2><p>Limited seats available across all classes. Secure your child's future with quality CBSE education.</p></div>
    <div class="reveal">
        <table class="admission-table">
            <thead><tr><th>S.N.</th><th>Class</th><th>Available Seats</th></tr></thead>
            <tbody>
                <tr><td>1</td><td>Nursery</td><td><span class="seats-badge">100 seats</span></td></tr>
                <tr><td>2</td><td>LKG</td><td><span class="seats-badge">10 seats</span></td></tr>
                <tr><td>3</td><td>UKG</td><td><span class="seats-badge">10 seats</span></td></tr>
                <tr><td>4</td><td>Std 1st to 8th</td><td><span class="seats-badge">10 seats each</span></td></tr>
                <tr><td>5</td><td>Std 9th</td><td><span class="seats-badge">50 seats</span></td></tr>
                <tr><td>6</td><td>Std 11th (Science & Commerce)</td><td><span class="seats-badge">50 seats</span></td></tr>
            </tbody>
        </table>
    </div>
    <div style="text-align:center;margin-top:2.5rem;" class="reveal">
        <p style="color:var(--white-dim);margin-bottom:1rem;">For admission enquiries, WhatsApp us at <a href="https://wa.me/8319120880" style="color:var(--gold);font-weight:700;">8319120880</a> or call <a href="tel:9575130353" style="color:var(--gold);font-weight:700;">9575130353</a></p>
        <a href="#admission-form" class="btn btn-gold btn-lg">✦ Apply Online Now</a>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// ADMISSION FORM
// ═══════════════════════════════════════
'admission-form': () => `
<div class="page-header"><div class="container"><h1 class="reveal">Admission Form</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#admission">Admission</a> / Admission Form</div></div></div>
<section class="page-section"><div class="container">
    <div class="contact-form reveal" style="max-width:800px;margin:0 auto;">
        <h2 style="text-align:center;margin-bottom:0.5rem;">Online Admission Form</h2>
        <p style="text-align:center;color:var(--white-dim);margin-bottom:2rem;">Session 2026-27 — Mona Modern Eng. Med. School, Sarangarh</p>
        <form onsubmit="event.preventDefault();alert('Application submitted successfully! We will contact you soon.');">
            <h3 style="color:var(--gold);margin-bottom:1rem;">📋 Student Details</h3>
            <div class="form-row"><div class="form-group"><label>Student First Name *</label><input type="text" class="form-input" placeholder="First Name" required></div><div class="form-group"><label>Student Last Name *</label><input type="text" class="form-input" placeholder="Last Name" required></div></div>
            <div class="form-row"><div class="form-group"><label>Date of Birth *</label><input type="date" class="form-input" required></div><div class="form-group"><label>Class Applying For *</label><select class="form-input" required><option value="">Select Class</option><option>Nursery</option><option>LKG</option><option>UKG</option><option>1st</option><option>2nd</option><option>3rd</option><option>4th</option><option>5th</option><option>6th</option><option>7th</option><option>8th</option><option>9th</option><option>11th Science</option><option>11th Commerce</option></select></div></div>
            <div class="form-group"><label>Gender *</label><select class="form-input" required><option value="">Select</option><option>Male</option><option>Female</option></select></div>
            <h3 style="color:var(--gold);margin:1.5rem 0 1rem;">👨‍👩‍👧 Parent/Guardian Details</h3>
            <div class="form-row"><div class="form-group"><label>Father's Name *</label><input type="text" class="form-input" placeholder="Father's Name" required></div><div class="form-group"><label>Mother's Name *</label><input type="text" class="form-input" placeholder="Mother's Name" required></div></div>
            <div class="form-row"><div class="form-group"><label>Phone Number *</label><input type="tel" class="form-input" placeholder="Phone Number" required></div><div class="form-group"><label>Email</label><input type="email" class="form-input" placeholder="Email Address"></div></div>
            <div class="form-group"><label>Full Address *</label><textarea class="form-input" placeholder="Complete residential address" required style="min-height:80px;"></textarea></div>
            <div class="form-group"><label>Previous School (if any)</label><input type="text" class="form-input" placeholder="Previous School Name"></div>
            <button type="submit" class="btn btn-gold btn-lg" style="width:100%;margin-top:1rem;">✦ Submit Application</button>
        </form>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// CAREER CORNER
// ═══════════════════════════════════════
'career-corner': () => `
<div class="page-header"><div class="container"><h1 class="reveal">Career Corner</h1><div class="breadcrumb"><a href="#home">Home</a> / Career Corner</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><p>Guidance and resources for students to plan their future careers, prepare for competitive exams, and choose the right academic pathway.</p></div>
    <div class="grid-3 stagger">
        <div class="card"><div class="card-icon">🎯</div><h3>Career Counseling</h3><p>Professional guidance sessions to help students identify their strengths, interests, and choose the right career path after Class 10 and 12.</p></div>
        <div class="card"><div class="card-icon">📚</div><h3>Competitive Exams</h3><p>Preparation resources and guidance for JEE, NEET, NTSE, Olympiads, NDA, and other national-level competitive examinations.</p></div>
        <div class="card"><div class="card-icon">🎓</div><h3>Higher Education</h3><p>Information about top universities, colleges, admission processes, scholarships, and entrance exam requirements for higher studies.</p></div>
        <div class="card"><div class="card-icon">💼</div><h3>Skill Development</h3><p>Workshops on communication, leadership, digital literacy, and essential life skills for overall personality development.</p></div>
        <div class="card"><div class="card-icon">🌐</div><h3>Global Opportunities</h3><p>Information about international education, scholarship programs, and global career pathways for aspiring students.</p></div>
        <div class="card"><div class="card-icon">📊</div><h3>Aptitude Testing</h3><p>Scientific aptitude assessments to help students understand their natural abilities and make informed career decisions.</p></div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// ACADEMICS
// ═══════════════════════════════════════
academics: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Academics</h1><div class="breadcrumb"><a href="#home">Home</a> / Academics</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><p>Our academic program follows the CBSE/NCERT curriculum with emphasis on conceptual understanding, critical thinking, practical application, and holistic development of every student.</p></div>
    <div class="grid-2 stagger">
        <div class="card"><div class="card-icon">🌱</div><h3>Pre-Primary (Nursery – UKG)</h3><p>Activity-based learning with play-way method. Focus on motor skills, language development, social skills, and creativity. Educomp smart class integration from the very beginning. Classes: Nursery, LKG, UKG with sections (Rose, Lotus, Tulip, Aster).</p></div>
        <div class="card"><div class="card-icon">📖</div><h3>Primary (Class 1 – 5)</h3><p>Strong foundation in English, Hindi, Mathematics, EVS, and General Knowledge. Emphasis on reading comprehension, creative writing, and arithmetic. Weekly tests and monthly assessments. Sections: Rose and Lotus.</p></div>
        <div class="card"><div class="card-icon">🔬</div><h3>Middle School (Class 6 – 8)</h3><p>Introduction to specialized subjects — Science, Social Studies, Mathematics, Sanskrit. Lab experiments, project-based learning, and science exhibitions. Olympiad preparation begins. Sections: Rose, Lotus, Tulip.</p></div>
        <div class="card"><div class="card-icon">📝</div><h3>Secondary (Class 9 – 10)</h3><p>CBSE Board preparation with comprehensive study material, regular mock tests, sample paper practice, and remedial classes. Consistent 97%+ results. Multiple students scoring above 95% every year.</p></div>
        <div class="card"><div class="card-icon">⚡</div><h3>Senior Secondary — Science (Class 11–12)</h3><p>Physics, Chemistry, Mathematics/Biology. Integrated competitive exam preparation for JEE, NEET. Experienced subject faculty. Well-equipped science laboratories for practical sessions.</p></div>
        <div class="card"><div class="card-icon">💼</div><h3>Senior Secondary — Commerce (Class 11–12)</h3><p>Accountancy, Business Studies, Economics, Mathematics/Informatics Practices. Foundation for CA, CS, B.Com, BBA, and management careers. Practical business case studies.</p></div>
    </div>
</div></section>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><div class="section-badge">📅 Classwork & Homework</div><h2>Daily Academic Schedule</h2></div>
    <div class="card reveal" style="max-width:700px;margin:0 auto;text-align:center;">
        <p style="color:var(--white-dim);margin-bottom:1rem;">Classwork and homework assignments are shared daily through school communication channels. Parents can track their child's academic progress through regular updates.</p>
        <a href="#classwork-homework" class="btn btn-outline">View Classwork & Homework →</a>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// FACULTY
// ═══════════════════════════════════════
faculty: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Our Faculty</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#academics">Academics</a> / Faculty</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><p>Our 200+ faculty members are highly qualified, experienced, and dedicated educators. Many hold postgraduate degrees and B.Ed qualifications. They use innovative teaching methods including smart classes, lab experiments, and project-based learning.</p></div>
    <div class="grid-4 stagger">
        ${['English','Hindi','Mathematics','Physics','Chemistry','Biology','Social Science','Computer Science','Sanskrit','Physical Education','Music','Dance','Art & Craft','General Knowledge'].map(s=>`<div class="card" style="text-align:center;padding:1.5rem;"><div style="font-size:2.8rem;margin-bottom:0.75rem;">👨‍🏫</div><h3 style="font-size:1rem;">${s}</h3><p style="font-size:0.8rem;color:var(--gold);">Department</p></div>`).join('')}
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// FACILITIES
// ═══════════════════════════════════════
facilities: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Facilities</h1><div class="breadcrumb"><a href="#home">Home</a> / Facilities</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><p>Mona Modern School provides world-class facilities for academic, co-curricular, and sports activities — ensuring a complete learning environment for every student.</p></div>
    <div class="grid-3 stagger">
        <div class="facility-card"><span class="facility-emoji">💻</span><h3>Educomp Smart Class</h3><p>Interactive digital classrooms with Educomp smart class technology. Lessons taught through projectors with visual, animated content for practical understanding of every concept.</p></div>
        <div class="facility-card"><span class="facility-emoji">🔬</span><h3>Science Laboratories</h3><p>Well-equipped separate laboratories for Physics, Chemistry & Biology. Students perform experiments under guidance. Experimental study ensures faster and better absorption of theory.</p></div>
        <div class="facility-card"><span class="facility-emoji">🖥️</span><h3>Computer Lab</h3><p>Fully equipped computer lab with individual systems for every student. Computer education is compulsory from Pre-primary onwards. Students learn programming, MS Office, and digital literacy.</p></div>
        <div class="facility-card"><span class="facility-emoji">📐</span><h3>Maths Lab</h3><p>Dedicated maths lab for exploring mathematical concepts and verifying theorems through hands-on activities using different materials. Stimulating interest in mathematics.</p></div>
        <div class="facility-card"><span class="facility-emoji">📚</span><h3>Library</h3><p>Wide collection of books — stories, plays, poems, fiction, classics, encyclopedia, art. Daily newspapers, magazines, and periods allocated for each class to develop reading habits.</p></div>
        <div class="facility-card"><span class="facility-emoji">🎵</span><h3>Music Class</h3><p>Expert music teachers with a complete band setup including all instruments. Students trained for school level and inter-school competitions. Many have won awards bringing glory to school.</p></div>
        <div class="facility-card"><span class="facility-emoji">💃</span><h3>Dance Studio</h3><p>Separate dance classroom with trained instructors. Classical and semi-classical dance training. Students compete at National & International levels, securing excellent positions.</p></div>
        <div class="facility-card"><span class="facility-emoji">🥋</span><h3>Karate Training</h3><p>Professional martial arts training by a master trainer. Develops balance, coordination, focus, respect, discipline, and self-defense skills in students of all ages.</p></div>
        <div class="facility-card"><span class="facility-emoji">🧘</span><h3>Yoga & Meditation</h3><p>Regular yoga and meditation classes by trained teachers. Ancient practices for building healthy mind and body. Increases concentration power and boosts self-esteem.</p></div>
        <div class="facility-card"><span class="facility-emoji">🧪</span><h3>Science Exhibition</h3><p>Annual science exhibition where students of each class participate and showcase their scientific projects and innovative ideas. Encourages scientific temper and creativity.</p></div>
        <div class="facility-card"><span class="facility-emoji">⚽</span><h3>Sports Ground</h3><p>Enormous field for outdoor games — football, volleyball, basketball, cricket, baseball. Students participate at state and central level, bringing glory to the school.</p></div>
        <div class="facility-card"><span class="facility-emoji">🏓</span><h3>Indoor Sports</h3><p>Dedicated sports room for indoor games — table tennis, lawn tennis, chess, badminton, billiards. Regular inter-house and inter-school tournaments organized.</p></div>
        <div class="facility-card"><span class="facility-emoji">🚌</span><h3>Transport Fleet</h3><p>14 buses and many vans covering all routes in and around Sarangarh. Door-to-door pickup and drop facility at minimum charges. Safe and reliable transport for every student.</p></div>
        <div class="facility-card"><span class="facility-emoji">🏥</span><h3>Health Care</h3><p>Regular periodic health check-ups by a child specialist. Health card maintained for each child. Tie-up with medical specialists for consultation and emergency services.</p></div>
        <div class="facility-card"><span class="facility-emoji">📖</span><h3>Extra Classes</h3><p>Additional support classes for students needing extra attention, conducted throughout the year by experienced teachers. Different methods and techniques applied for student development.</p></div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// BOOK LIST
// ═══════════════════════════════════════
'book-list': () => `
<div class="page-header"><div class="container"><h1 class="reveal">Book List 2026-27</h1><div class="breadcrumb"><a href="#home">Home</a> / Book List</div></div></div>
<section class="page-section"><div class="container">
    <div class="card reveal" style="max-width:700px;margin:0 auto;text-align:center;">
        <div style="font-size:5rem;margin-bottom:1.5rem;">📚</div>
        <h3>Prescribed Textbooks — Session 2026-27</h3>
        <p style="color:var(--white-dim);margin:1.5rem 0;">The complete book list for all classes (Nursery to Class 12) is available at the school office. Books follow NCERT guidelines as prescribed by CBSE.</p>
        <p style="color:var(--gold);font-weight:600;font-size:1.1rem;">📞 Contact: 9575130353</p>
        <p style="color:var(--white-dim);margin-top:0.5rem;">Visit school office or WhatsApp for class-wise book list</p>
        <a href="#contact" class="btn btn-outline" style="margin-top:1.5rem;">Contact School →</a>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// SCHOOL FEES
// ═══════════════════════════════════════
'school-fees': () => `
<div class="page-header"><div class="container"><h1 class="reveal">School Fees</h1><div class="breadcrumb"><a href="#home">Home</a> / School Fees</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><p>Fee structure for the academic session 2026-27. Contact school office for detailed class-wise information.</p></div>
    <div class="reveal"><table class="fees-table">
        <thead><tr><th>Class</th><th>Tuition Fee</th><th>Development Fee</th><th>Annual Total</th></tr></thead>
        <tbody>
            <tr><td>Nursery – UKG</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
            <tr><td>Class 1 – 5</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
            <tr><td>Class 6 – 8</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
            <tr><td>Class 9 – 10</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
            <tr><td>Class 11 – 12 (Science)</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
            <tr><td>Class 11 – 12 (Commerce)</td><td>As per school norms</td><td>As per school norms</td><td>Contact Office</td></tr>
        </tbody>
    </table></div>
    <div style="text-align:center;margin-top:2rem;" class="reveal">
        <p style="color:var(--white-dim);">For detailed fee information, contact school office or WhatsApp at <a href="https://wa.me/8319120880" style="color:var(--gold);font-weight:700;">8319120880</a></p>
        <a href="#online-payment" class="btn btn-gold" style="margin-top:1rem;">💳 Online Payment →</a>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// UNIFORM
// ═══════════════════════════════════════
uniform: () => `
<div class="page-header"><div class="container"><h1 class="reveal">School Uniform</h1><div class="breadcrumb"><a href="#home">Home</a> / Uniform</div></div></div>
<section class="page-section"><div class="container">
    <div class="grid-2">
        <div class="card reveal-left"><div class="card-icon">👔</div><h3>Regular Uniform</h3><p>The school uniform is mandatory for all students on regular school days. It promotes equality, discipline, and school identity.</p><ul style="color:var(--white-dim);padding-left:1.5rem;margin-top:1rem;line-height:2;"><li>Navy blue trousers/skirt</li><li>White shirt with school logo</li><li>Navy blue tie</li><li>Black formal shoes with white socks</li><li>School belt</li><li>Navy blue sweater (winter)</li></ul></div>
        <div class="card reveal-right"><div class="card-icon">🏃</div><h3>Sports Uniform</h3><p>Separate sports uniform required for physical education classes, sports activities, and game periods.</p><ul style="color:var(--white-dim);padding-left:1.5rem;margin-top:1rem;line-height:2;"><li>School house T-shirt</li><li>White shorts/track pants</li><li>White sports shoes</li><li>White socks</li></ul></div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// MEDIA
// ═══════════════════════════════════════
media: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Media</h1><div class="breadcrumb"><a href="#home">Home</a> / Media</div></div></div>
<section class="page-section"><div class="container">
    <div class="grid-3 stagger">
        <a href="#circular" class="card" style="cursor:pointer;"><div class="card-icon">📋</div><h3>Circulars</h3><p>Official circulars, notices, and announcements from school administration.</p></a>
        <a href="#media-coverage" class="card" style="cursor:pointer;"><div class="card-icon">📰</div><h3>Media Coverage</h3><p>Press coverage and media mentions of school events and achievements.</p></a>
        <a href="#gallery" class="card" style="cursor:pointer;"><div class="card-icon">📸</div><h3>Photo Gallery</h3><p>Photos and videos of school events, activities, celebrations, and campus.</p></a>
        <a href="#malhar" class="card" style="cursor:pointer;"><div class="card-icon">🎭</div><h3>Malhar</h3><p>Annual cultural fest — a grand celebration of talent, creativity, and art.</p></a>
        <a href="#download" class="card" style="cursor:pointer;"><div class="card-icon">📥</div><h3>Downloads</h3><p>Downloadable forms, documents, sample papers, and study materials.</p></a>
        <a href="#events" class="card" style="cursor:pointer;"><div class="card-icon">🎉</div><h3>Events 2026-27</h3><p>Latest events, activities, and celebrations happening at school.</p></a>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// CIRCULAR
// ═══════════════════════════════════════
circular: () => `<div class="page-header"><div class="container"><h1 class="reveal">Circulars</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#media">Media</a> / Circular</div></div></div>
<section class="page-section"><div class="container"><div class="card reveal" style="max-width:700px;margin:0 auto;text-align:center;"><div style="font-size:5rem;margin-bottom:1.5rem;">📋</div><h3>Official Circulars & Notices</h3><p style="color:var(--white-dim);margin:1.5rem 0;">All official circulars and notices are posted here. Stay updated with the latest announcements from school administration regarding examinations, events, holidays, and policy changes.</p><p style="color:var(--text-dim);">Check regularly for updates.</p></div></div></section>`,

// ═══════════════════════════════════════
// MEDIA COVERAGE
// ═══════════════════════════════════════
'media-coverage': () => `<div class="page-header"><div class="container"><h1 class="reveal">Media Coverage</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#media">Media</a> / Media Coverage</div></div></div>
<section class="page-section"><div class="container"><div class="section-header reveal"><p>Our school and students have been featured in various print and digital media for their outstanding achievements in academics, sports, and cultural activities.</p></div>
<div class="grid-3 stagger">${[1,2,3].map(()=>`<div class="gallery-item"><div class="gallery-placeholder">📰</div><div class="gallery-overlay"><h4>Press Feature</h4><p>Local newspaper coverage</p></div></div>`).join('')}</div></div></section>`,

// ═══════════════════════════════════════
// MALHAR
// ═══════════════════════════════════════
malhar: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Malhar — Annual Cultural Fest</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#media">Media</a> / Malhar</div></div></div>
<section class="page-section"><div class="container">
    <div class="grid-2">
        <div class="reveal-left">
            <div class="section-badge">🎭 Annual Celebration</div>
            <h2 style="margin-bottom:1.5rem;">Malhar 2025-26</h2>
            <p style="color:var(--white-dim);margin-bottom:1rem;">Malhar is our grand annual cultural extravaganza — a celebration of talent, creativity, and artistic expression. Students from Nursery to Class 12 showcase their skills in music, dance, drama, art, and more.</p>
            <p style="color:var(--white-dim);margin-bottom:1rem;">The event features inter-house competitions, guest performances, prize distributions, and a vibrant atmosphere that brings the entire school community together. Parents and dignitaries are invited to witness the spectacular performances.</p>
            <h4 style="color:var(--gold);margin:1.5rem 0 1rem;">Highlights</h4>
            <ul style="color:var(--white-dim);padding-left:1.5rem;line-height:2;"><li>🎵 Musical performances — choir, band, solo</li><li>💃 Classical & contemporary dance</li><li>🎭 Drama, skits, and mime</li><li>🎨 Art and craft exhibition</li><li>🏆 Prize distribution ceremony</li><li>🎤 Elocution and debate competitions</li></ul>
        </div>
        <div class="reveal-right"><div class="grid-2" style="gap:1rem;">${['🎵','💃','🎭','🎨'].map(e=>`<div class="gallery-item" style="aspect-ratio:1;"><div class="gallery-placeholder">${e}</div></div>`).join('')}</div></div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// GALLERY
// ═══════════════════════════════════════
gallery: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Photo Gallery</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#media">Media</a> / Gallery</div></div></div>
<section class="page-section"><div class="container">
    <div class="gallery-grid stagger">
        ${['🏫 Campus & Building','📚 Smart Classrooms','🔬 Science Labs','💻 Computer Lab','📚 Library','⚽ Sports Ground','🎭 Cultural Events','🚌 Transport Fleet','🧘 Yoga Session','🥋 Karate Class','🎵 Music Room','💃 Dance Studio','🧪 Science Exhibition','📐 Maths Lab','🏥 Health Check-up','🤝 PTA Meeting'].map(item=>{const[e,...n]=item.split(' ');return`<div class="gallery-item"><div class="gallery-placeholder">${e}</div><div class="gallery-overlay"><h4>${n.join(' ')}</h4><p>Mona Modern School</p></div></div>`}).join('')}
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// DOWNLOAD
// ═══════════════════════════════════════
download: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Downloads</h1><div class="breadcrumb"><a href="#home">Home</a> / Download</div></div></div>
<section class="page-section"><div class="container">
    <div class="grid-3 stagger">
        ${[{i:'📄',n:'Admission Form',d:'Download admission application form for 2026-27'},{i:'📋',n:'Transfer Certificate',d:'TC application form for students leaving school'},{i:'📝',n:'Sample Papers',d:'Class 10th & 12th CBSE sample papers for practice'},{i:'📅',n:'Holiday List',d:'Academic calendar and holiday list 2026-27'},{i:'📖',n:'Book List',d:'Prescribed textbooks for all classes'},{i:'📊',n:'Fee Structure',d:'Detailed class-wise fee breakdown 2026-27'},{i:'📝',n:'Summer Homework',d:'Summer vacation homework assignments 2026-27'},{i:'🎓',n:'Syllabus',d:'Class-wise syllabus and course outline'}].map(d=>`<div class="card" style="text-align:center;"><div style="font-size:3.5rem;margin-bottom:1rem;">${d.i}</div><h3>${d.n}</h3><p style="color:var(--white-dim);">${d.d}</p><button class="btn btn-outline btn-sm" style="margin-top:1rem;" onclick="alert('Download will be available soon. Contact school office.')">Download</button></div>`).join('')}
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// RESULTS
// ═══════════════════════════════════════
results: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Results</h1><div class="breadcrumb"><a href="#home">Home</a> / Results</div></div></div>
<section class="page-section"><div class="container">
    <div class="grid-2 stagger">
        <a href="#school-result" class="card" style="cursor:pointer;text-align:center;"><div style="font-size:5rem;margin-bottom:1rem;">🏫</div><h3>School Result</h3><p>Internal examination results — Term-1, Term-2, and Annual exams for all classes.</p></a>
        <a href="#board-result" class="card" style="cursor:pointer;text-align:center;"><div style="font-size:5rem;margin-bottom:1rem;">📜</div><h3>Board Result</h3><p>CBSE Board examination results — Class 10 & Class 12. 97%+ pass rate consistently.</p></a>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// SCHOOL RESULT
// ═══════════════════════════════════════
'school-result': () => `
<div class="page-header"><div class="container"><h1 class="reveal">School Result 2025-26</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#results">Results</a> / School Result</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><div class="section-badge">📊 Term-2 / Annual Exam 2025-26</div><h2>Academic Performance</h2><p>Outstanding results across all classes. Contact school office for detailed class-wise results.</p></div>
    <div class="grid-3 stagger">
        ${['Class 9 Annual Result','Class 11 Annual Result','Term-2 Results 2025-26'].map(r=>`<div class="card" style="text-align:center;"><div style="font-size:3.5rem;margin-bottom:1rem;">📊</div><h3>${r}</h3><p style="color:var(--gold);">2025-26</p><p>Results available at school office</p></div>`).join('')}
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// BOARD RESULT
// ═══════════════════════════════════════
'board-result': () => `
<div class="page-header"><div class="container"><h1 class="reveal">Board Result 2025-26</h1><div class="breadcrumb"><a href="#home">Home</a> / <a href="#results">Results</a> / Board Result</div></div></div>
<section class="page-section"><div class="container">
    <div class="section-header reveal"><div class="section-badge">🏆 CBSE Board 2025-26</div><h2>Outstanding Board Results</h2><p>Consistent 97%+ pass rate with multiple students scoring above 95%.</p></div>
    <div class="grid-2" style="margin-bottom:3rem;">
        <div class="reveal-left"><h3 style="color:var(--gold);margin-bottom:1.5rem;">🏅 Class 10 — Top Performers</h3>${[{n:'Yash Patel',s:'97.2%'},{n:'Ritika Dewangan',s:'97%'},{n:'Arman Ratnakar',s:'96.2%'},{n:'Naveen Sahu',s:'96%'},{n:'Aanya Kesharwani',s:'96%'}].map((t,i)=>`<div style="display:flex;align-items:center;gap:1rem;padding:0.85rem 0;border-bottom:1px solid var(--border);"><span style="color:var(--gold);font-weight:800;font-size:1.3rem;width:45px;font-family:var(--font-display);">#${i+1}</span><span style="flex:1;font-weight:500;">${t.n}</span><span style="color:var(--gold);font-weight:800;font-size:1.1rem;">${t.s}</span></div>`).join('')}</div>
        <div class="reveal-right"><h3 style="color:var(--gold);margin-bottom:1.5rem;">🏅 Class 12 — Top Performers</h3>${[{n:'Khushi Agrawal',s:'96%'},{n:'Ayush Agrawal',s:'94.2%'},{n:'Mahi Kesharwani',s:'94%'},{n:'Ritima Chandra',s:'94%'},{n:'Riya Agrawal',s:'93.4%'}].map((t,i)=>`<div style="display:flex;align-items:center;gap:1rem;padding:0.85rem 0;border-bottom:1px solid var(--border);"><span style="color:var(--gold);font-weight:800;font-size:1.3rem;width:45px;font-family:var(--font-display);">#${i+1}</span><span style="flex:1;font-weight:500;">${t.n}</span><span style="color:var(--gold);font-weight:800;font-size:1.1rem;">${t.s}</span></div>`).join('')}</div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// EVENTS
// ═══════════════════════════════════════
events: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Events & Activities 2026-27</h1><div class="breadcrumb"><a href="#home">Home</a> / Events</div></div></div>
<section class="page-section"><div class="container">
    <div class="timeline reveal">
        <div class="timeline-item"><h3>🏥 Prophylaxis Health Screening</h3><p>19 June 2026 — Comprehensive health screening for all students by medical specialists. Health cards updated.</p></div>
        <div class="timeline-item"><h3>🧘 International Yoga Day</h3><p>21 June 2026 — School-wide yoga session celebrating International Yoga Day with all students and faculty.</p></div>
        <div class="timeline-item"><h3>👨‍👧 Father's Day Celebration</h3><p>June 2026 — Special assembly with performances, speeches, and heartfelt messages dedicated to fathers.</p></div>
        <div class="timeline-item"><h3>☕ Coffee Making Activity</h3><p>27 June 2026 — Fun hands-on culinary activity where students learn coffee making skills.</p></div>
        <div class="timeline-item"><h3>📅 Upcoming Events</h3><p>More events scheduled throughout the academic session — Independence Day, Teachers' Day, Sports Day, Annual Function. Stay tuned!</p></div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// FAQs
// ═══════════════════════════════════════
faqs: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Frequently Asked Questions</h1><div class="breadcrumb"><a href="#home">Home</a> / FAQs</div></div></div>
<section class="page-section"><div class="container" style="max-width:800px;">
    ${[
        {q:'What is the admission process?',a:'Admissions are open for session 2026-27. You can fill the online admission enquiry form on our website, visit the school office, or WhatsApp 8319120880. Documents required: birth certificate, previous school TC, address proof, and passport-size photos.'},
        {q:'What are the school timings?',a:'School operates Monday to Saturday. Pre-Primary: 9:00 AM – 12:30 PM. Primary (1-5): 8:30 AM – 2:30 PM. Middle & Secondary (6-10): 8:00 AM – 3:00 PM. Senior Secondary (11-12): 8:00 AM – 3:30 PM. Contact office for specific timings.'},
        {q:'Is transport facility available?',a:'Yes! We have 14 buses and many vans providing door-to-door transport at minimum charges. Transport covers all areas in and around Sarangarh. Contact transport manager for route details.'},
        {q:'What streams are available in Class 11?',a:'We offer Science (PCM/PCB) and Commerce streams for Class 11 admission. Both streams have experienced faculty and well-equipped labs. Integrated competitive exam preparation is available for Science students.'},
        {q:'Does the school have a library?',a:'Yes, we have a well-stocked library with books across genres — stories, plays, poems, fiction, classics, encyclopedia, art. Daily newspapers, magazines, and periodicals are available. Library periods are allocated for each class.'},
        {q:'Are extra classes available?',a:'Yes! Extra classes are provided throughout the year for students needing additional support. Highly qualified and experienced teachers conduct these classes with different teaching methods at minimum charges.'},
        {q:'What co-curricular activities are offered?',a:'We offer Music (with full band), Classical & Modern Dance, Karate, Yoga & Meditation, Art & Craft, Debates, Elocution, Science Exhibition, Sports (football, cricket, basketball, table tennis, chess, badminton), and Educational trips.'},
        {q:'How can I contact the school?',a:'📞 Phone: 9575130353, 8319120880, 9754066068 | ✉️ Email: monagroup2011@gmail.com | 📍 Address: Sarangarh, Chhattisgarh 496445, India | 📘 Facebook: Mona Modern School page | 🐦 Twitter: @monaschool_sgh'},
    ].map((faq,i)=>`<div class="faq-item ${i===0?'open':''}" onclick="this.classList.toggle('open')"><div class="faq-question"><span>${faq.q}</span><span class="faq-arrow">▾</span></div><div class="faq-answer"><p>${faq.a}</p></div></div>`).join('')}
</div></section>
`,

// ═══════════════════════════════════════
// CONTACT
// ═══════════════════════════════════════
contact: () => `
<div class="page-header"><div class="container"><h1 class="reveal">Contact Us</h1><div class="breadcrumb"><a href="#home">Home</a> / Contact Us</div></div></div>
<section class="page-section"><div class="container">
    <div class="grid-2">
        <div class="reveal-left">
            <div class="section-badge">📍 Get In Touch</div>
            <h2 style="margin-bottom:2rem;">We'd Love to Hear From You</h2>
            <div style="display:flex;gap:1.25rem;align-items:start;margin-bottom:2rem;"><div style="font-size:2.5rem;">📍</div><div><h4 style="color:var(--gold);margin-bottom:0.3rem;">Address</h4><p style="color:var(--white-dim);">Mona Modern Eng. Med. School Sarangarh<br>Sarangarh, Chhattisgarh 496445, India</p></div></div>
            <div style="display:flex;gap:1.25rem;align-items:start;margin-bottom:2rem;"><div style="font-size:2.5rem;">📞</div><div><h4 style="color:var(--gold);margin-bottom:0.3rem;">Phone</h4><p><a href="tel:9575130353" style="color:var(--white-dim);">9575130353</a></p><p><a href="tel:8319120880" style="color:var(--white-dim);">8319120880</a></p><p><a href="tel:9754066068" style="color:var(--white-dim);">9754066068</a></p></div></div>
            <div style="display:flex;gap:1.25rem;align-items:start;margin-bottom:2rem;"><div style="font-size:2.5rem;">✉️</div><div><h4 style="color:var(--gold);margin-bottom:0.3rem;">Email</h4><p><a href="mailto:monagroup2011@gmail.com" style="color:var(--white-dim);">monagroup2011@gmail.com</a></p></div></div>
            <div style="display:flex;gap:1.25rem;align-items:start;margin-bottom:2rem;"><div style="font-size:2.5rem;">🌐</div><div><h4 style="color:var(--gold);margin-bottom:0.3rem;">Follow Us</h4><div style="display:flex;gap:0.75rem;margin-top:0.5rem;flex-wrap:wrap;"><a href="https://www.facebook.com/Mona-Modern-English-Medium-School-Sarangarh-CG-2031982403702900/" target="_blank" class="btn btn-glass btn-sm">📘 Facebook</a><a href="https://twitter.com/monaschool_sgh" target="_blank" class="btn btn-glass btn-sm">🐦 Twitter</a><a href="https://www.youtube.com/channel/UCObWS5z508wg8ZGpiCx5YpA" target="_blank" class="btn btn-glass btn-sm">🎬 YouTube</a></div></div></div>
            <div style="margin-top:2.5rem;"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d83.08!3d21.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDM2JzAwLjAiTiA4M8KwMDQnNDguMCJF!5e0!3m2!1sen!2sin!4v1" width="100%" height="300" style="border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--bg-card);" allowfullscreen="" loading="lazy"></iframe></div>
        </div>
        <div class="reveal-right">
            <div class="contact-form">
                <h3 style="margin-bottom:1.5rem;">✉️ Send us a Message</h3>
                <form onsubmit="event.preventDefault();alert('Message sent successfully! We will get back to you soon.');">
                    <div class="form-group"><label>Your Name *</label><input type="text" class="form-input" placeholder="Full Name" required></div>
                    <div class="form-row"><div class="form-group"><label>Email *</label><input type="email" class="form-input" placeholder="Email" required></div><div class="form-group"><label>Phone</label><input type="tel" class="form-input" placeholder="Phone"></div></div>
                    <div class="form-group"><label>Subject</label><input type="text" class="form-input" placeholder="Subject"></div>
                    <div class="form-group"><label>Message *</label><textarea class="form-input" placeholder="Your message..." required></textarea></div>
                    <button type="submit" class="btn btn-gold" style="width:100%;">Send Message →</button>
                </form>
            </div>
        </div>
    </div>
</div></section>
`,

// ═══════════════════════════════════════
// ADDITIONAL PAGES
// ═══════════════════════════════════════
olympiad: () => `<div class="page-header"><div class="container"><h1 class="reveal">Olympiad 2025</h1><div class="breadcrumb"><a href="#home">Home</a> / Olympiad</div></div></div>
<section class="page-section"><div class="container"><div class="card reveal" style="max-width:700px;margin:0 auto;text-align:center;"><div style="font-size:5rem;margin-bottom:1.5rem;">🏅</div><h3>Olympiad Achievements</h3><p style="color:var(--white-dim);margin:1.5rem 0;">Our students consistently excel in various Olympiad examinations — Science, Mathematics, English, and Cyber Olympiads at national and international levels. The school provides special preparation classes and practice materials for Olympiad aspirants.</p></div></div></section>`,

sports: () => `<div class="page-header"><div class="container"><h1 class="reveal">Sports 2025-26</h1><div class="breadcrumb"><a href="#home">Home</a> / Sports</div></div></div>
<section class="page-section"><div class="container"><div class="section-header reveal"><p>Sports are integral to our curriculum. Students participate in various indoor and outdoor sports at school, district, state, and national levels. Many have brought glory to the school.</p></div>
<div class="grid-4 stagger">${['⚽ Football','🏐 Volleyball','🏀 Basketball','🏓 Table Tennis','🏸 Badminton','♟️ Chess','🏏 Cricket','🥋 Karate','⚾ Baseball','🎱 Billiards'].map(s=>{const[e,...n]=s.split(' ');return`<div class="card" style="text-align:center;"><div style="font-size:3.5rem;">${e}</div><h3 style="margin-top:0.75rem;font-size:1rem;">${n.join(' ')}</h3></div>`}).join('')}</div></div></section>`,

'online-payment': () => `<div class="page-header"><div class="container"><h1 class="reveal">Online Payment</h1><div class="breadcrumb"><a href="#home">Home</a> / Online Payment</div></div></div>
<section class="page-section"><div class="container"><div class="card reveal" style="max-width:600px;margin:0 auto;text-align:center;"><div style="font-size:5rem;margin-bottom:1.5rem;">💳</div><h3>Online Fee Payment</h3><p style="color:var(--white-dim);margin:1.5rem 0;">Pay school fees online through our secure payment gateway. Contact the school office for payment links and detailed instructions.</p><p style="color:var(--gold);font-weight:700;font-size:1.1rem;">📞 Contact: 9575130353</p><p style="color:var(--white-dim);margin-top:0.5rem;">✉️ monagroup2011@gmail.com</p></div></div></section>`,

'admission-enquiry-form': () => `<div class="page-header"><div class="container"><h1 class="reveal">Admission Enquiry</h1><div class="breadcrumb"><a href="#home">Home</a> / Admission Enquiry</div></div></div>
<section class="page-section"><div class="container"><div class="contact-form reveal" style="max-width:600px;margin:0 auto;"><h2 style="text-align:center;margin-bottom:2rem;">🎓 Quick Enquiry</h2><form onsubmit="event.preventDefault();alert('Enquiry submitted! We will contact you soon.');"><div class="form-group"><label>Name *</label><input type="text" class="form-input" placeholder="Full Name" required></div><div class="form-group"><label>Phone *</label><input type="tel" class="form-input" placeholder="Phone Number" required></div><div class="form-group"><label>Email</label><input type="email" class="form-input" placeholder="Email"></div><div class="form-group"><label>Class Interested In</label><select class="form-input"><option value="">Select</option><option>Nursery</option><option>LKG</option><option>UKG</option><option>1st-8th</option><option>9th</option><option>11th Science</option><option>11th Commerce</option></select></div><div class="form-group"><label>Message</label><textarea class="form-input" placeholder="Your query..."></textarea></div><button type="submit" class="btn btn-gold" style="width:100%;">Submit Enquiry →</button></form></div></div></section>`,

'transfer-certificate': () => `<div class="page-header"><div class="container"><h1 class="reveal">Transfer Certificate</h1><div class="breadcrumb"><a href="#home">Home</a> / Transfer Certificate</div></div></div>
<section class="page-section"><div class="container"><div class="card reveal" style="max-width:600px;margin:0 auto;text-align:center;"><div style="font-size:5rem;margin-bottom:1.5rem;">📄</div><h3>Transfer Certificate (TC)</h3><p style="color:var(--white-dim);margin:1rem 0;">For Transfer Certificate requests, please visit the school office with required documents. TC is issued within 7 working days of application.</p><p style="color:var(--gold);font-weight:700;">📞 9575130353</p><p style="color:var(--white-dim);margin-top:0.5rem;">Required: Application letter, fee clearance, library clearance</p></div></div></section>`,

'summer-homework': () => `<div class="page-header"><div class="container"><h1 class="reveal">Summer Homework 2026-27</h1><div class="breadcrumb"><a href="#home">Home</a> / Summer Homework</div></div></div>
<section class="page-section"><div class="container"><div class="card reveal" style="max-width:700px;margin:0 auto;text-align:center;"><div style="font-size:5rem;margin-bottom:1.5rem;">📝</div><h3>Summer Vacation Homework</h3><p style="color:var(--white-dim);margin:1.5rem 0;">Summer homework assignments for all classes have been assigned for session 2026-27. Please check with class teachers or download from the school portal.</p><a href="#download" class="btn btn-outline" style="margin-top:1rem;">📥 Download Section</a></div></div></section>`,

'class-10-toppers': () => `<div class="page-header"><div class="container"><h1 class="reveal">Class 10 Toppers 2025-26</h1><div class="breadcrumb"><a href="#home">Home</a> / Class 10 Toppers</div></div></div>
<section class="page-section"><div class="container"><div class="grid-4 stagger">
${[{r:'1st',n:'Yash Patel',s:'97.2%'},{r:'2nd',n:'Ritika Dewangan',s:'97%'},{r:'3rd',n:'Arman Ratnakar',s:'96.2%'},{r:'4th',n:'Naveen Sahu',s:'96%'},{r:'4th',n:'Aanya Kesharwani',s:'96%'},{r:'5th',n:'Rajveer Singh Thakur',s:'94.4%'},{r:'6th',n:'Aashish Agrawal',s:'93.4%'},{r:'6th',n:'Chitransh Patel',s:'93.4%'},{r:'7th',n:'Jahanvi Patel',s:'93.2%'},{r:'8th',n:'Pratibha Jaiswal',s:'93%'},{r:'9th',n:'Vibha Khare',s:'92.2%'},{r:'10th',n:'Jai Sahu',s:'92%'},{r:'10th',n:'Poorvi Patel',s:'92%'},{r:'10th',n:'Yatharth Manhar',s:'92%'},{r:'10th',n:'Aditya Sahu',s:'92%'}].map(t=>`<div class="topper-card"><div class="topper-rank">${t.r}</div><div class="topper-name">${t.n}</div><div class="topper-score">${t.s}</div></div>`).join('')}
</div></div></section>`,

'class-12-toppers': () => `<div class="page-header"><div class="container"><h1 class="reveal">Class 12 Toppers 2025-26</h1><div class="breadcrumb"><a href="#home">Home</a> / Class 12 Toppers</div></div></div>
<section class="page-section"><div class="container"><div class="grid-4 stagger">
${[{r:'1st',n:'Khushi Agrawal',s:'96%'},{r:'2nd',n:'Ayush Agrawal',s:'94.2%'},{r:'3rd',n:'Mahi Kesharwani',s:'94%'},{r:'3rd',n:'Ritima Chandra',s:'94%'},{r:'4th',n:'Riya Agrawal',s:'93.4%'},{r:'5th',n:'M. Varshini Reddy',s:'93%'},{r:'6th',n:'Ansh Yadav',s:'92.2%'},{r:'7th',n:'Simran Patel',s:'92%'},{r:'7th',n:'Astha Agrawal',s:'92%'},{r:'8th',n:'Siddhi Patel',s:'91.2%'},{r:'8th',n:'Adarsh Patel',s:'91.2%'},{r:'9th',n:'Jansi Chandra',s:'89%'},{r:'10th',n:'Kritika Shukla',s:'87.2%'}].map(t=>`<div class="topper-card"><div class="topper-rank">${t.r}</div><div class="topper-name">${t.n}</div><div class="topper-score">${t.s}</div></div>`).join('')}
</div></div></section>`,

'sample-papers': () => `<div class="page-header"><div class="container"><h1 class="reveal">Sample Papers</h1><div class="breadcrumb"><a href="#home">Home</a> / Sample Papers</div></div></div>
<section class="page-section"><div class="container"><div class="section-header reveal"><div class="section-badge">📝 Practice Material</div><h2>Class 10th & 12th Sample Papers</h2><p>CBSE sample papers for board exam preparation. Practice regularly for best results.</p></div>
<div class="grid-3 stagger">${['Mathematics','Science','English','Social Science','Hindi','Physics','Chemistry','Biology','Accountancy'].map(s=>`<div class="card" style="text-align:center;"><div style="font-size:2.8rem;margin-bottom:0.75rem;">📝</div><h3 style="font-size:1rem;">${s}</h3><button class="btn btn-outline btn-sm" style="margin-top:0.75rem;" onclick="alert('Sample papers will be available for download soon.')">Download</button></div>`).join('')}</div></div></section>`,

'classwork-homework': () => `<div class="page-header"><div class="container"><h1 class="reveal">Classwork & Homework</h1><div class="breadcrumb"><a href="#home">Home</a> / CW & HW</div></div></div>
<section class="page-section"><div class="container"><div class="card reveal" style="max-width:700px;margin:0 auto;text-align:center;"><div style="font-size:5rem;margin-bottom:1.5rem;">📖</div><h3>Daily Classwork & Homework</h3><p style="color:var(--white-dim);margin:1rem 0;">Classwork and homework assignments are shared daily through school communication channels. Parents can track their child's academic progress through regular updates from class teachers.</p></div></div></section>`,

oasis: () => `<div class="page-header"><div class="container"><h1 class="reveal">OASIS Portal</h1><div class="breadcrumb"><a href="#home">Home</a> / OASIS</div></div></div>
<section class="page-section"><div class="container"><div class="card reveal" style="max-width:700px;margin:0 auto;text-align:center;"><div style="font-size:5rem;margin-bottom:1.5rem;">🌐</div><h3>OASIS — CBSE Portal</h3><p style="color:var(--white-dim);margin:1rem 0;">Online Affiliated School Information System — the CBSE portal for student data management, school information, and compliance reporting.</p></div></div></section>`,

'classical-dance-music': () => `<div class="page-header"><div class="container"><h1 class="reveal">Classical Dance & Music</h1><div class="breadcrumb"><a href="#home">Home</a> / Dance & Music</div></div></div>
<section class="page-section"><div class="container"><div class="grid-2">
<div class="card reveal-left"><div class="card-icon">💃</div><h3>Classical Dance</h3><p>Separate dance classroom with well-trained instructors. Classical and semi-classical dance training for all age groups. Our students have competed at National & International levels and secured excellent positions, bringing glory to the school.</p></div>
<div class="card reveal-right"><div class="card-icon">🎵</div><h3>Music Education</h3><p>Expert music teachers with a complete band setup including all instruments. Music education connects students and builds relationships. We train students for school level and inter-school competitions. Many students have won awards at various competitions.</p></div>
</div></div></section>`,

'study-zone': () => `<div class="page-header"><div class="container"><h1 class="reveal">Study Zone</h1><div class="breadcrumb"><a href="#home">Home</a> / Study Zone</div></div></div>
<section class="page-section"><div class="container"><div class="grid-3 stagger">
<div class="card"><div class="card-icon">📝</div><h3>Sample Papers</h3><p>CBSE sample papers for Class 10 & 12 board exam preparation.</p></div>
<div class="card"><div class="card-icon">📖</div><h3>Study Material</h3><p>Notes, reference materials, and revision guides for all subjects.</p></div>
<div class="card"><div class="card-icon">🎯</div><h3>Exam Tips</h3><p>Strategies, tips, and techniques for scoring high in board exams.</p></div>
</div></div></section>`,

}; // End PAGES

const PAGE_ALIASES = {
    'class-9-11-result': 'school-result', 'term-2-result': 'school-result',
    'toppers-term2': 'school-result', 'malhar-2025': 'malhar',
    'cbse-info': 'affiliation', 'study-zone': 'study-zone',
    'classical-dance-and-music': 'classical-dance-music', 'cw-hw': 'classwork-homework',
    'print-media': 'media-coverage', 'acitivities': 'events',
};
