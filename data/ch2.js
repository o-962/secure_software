/* Chapter 2: Software Development Lifecycle and Security Development Lifecycle
   Source: Topic 2 slides, parts 02.1 (SDLC) and 02.2 (SDL), PSUT 13434.
   Question format: o[0] is always the correct option (the app shuffles it into the exam format). */
window.COURSE = window.COURSE || { chapters: [], cards: [], mock: [] };
window.COURSE.chapters.push({
  id: 'ch2',
  n: 2,
  label: 'Chapter 2',
  short: 'Chapter 2',
  title: 'SDLC and the Security Development Lifecycle',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'c2l1',
      t: 'What the SDLC Is and Why We Use It',
      src: 'Part 2.1, slides 4-5',
      body: `
<p>The <b>Software Development Life Cycle (SDLC)</b> is a <b>systematic process for building software</b> that ensures the <b>quality and correctness</b> of the software built. Four points from the slide define it:</p>
<ul>
<li>It is a systematic process that ensures quality and correctness.</li>
<li>It aims to produce <b>high-quality software that meets customer expectations</b>.</li>
<li>It consists of a <b>detailed plan</b> that explains how to <b>plan, build, and maintain</b> specific software.</li>
<li><b>Every phase has its own process and deliverables that feed into the next phase.</b></li>
</ul>
<div class="ex"><b>Real example: a clinic booking app.</b> The requirements phase produces an SRS document. The design phase cannot start without it, because the designers read the SRS to decide which screens and tables exist. The SRS is the deliverable of phase 1 and the input of phase 2. That is what "deliverables feed into the next phase" means.</div>

<h4>Why SDLC?</h4>
<p>The slide lists seven reasons. Learn them as a list, because "which of the following is a benefit of the SDLC" questions pick from it:</p>
<p>A basis for project <b>planning, scheduling, and estimating</b> · A framework for a <b>standard set of activities and deliverables</b> · A mechanism for project <b>tracking and control</b> · Increased <b>visibility</b> of project planning to all stakeholders · Increased and enhanced <b>development speed</b> · Improved <b>client relations</b> · Decreased <b>project risk</b> and project management plan overhead</p>
<div class="trap"><b>Watch the distractors.</b> The SDLC does not "guarantee bug-free software" or "remove the need for testing". It is a plan and a framework. Also, the SDLC on its own is about quality, not security: that is why the second half of the chapter adds the <b>Security</b> Development Lifecycle.</div>`,
      quiz: [
        { id: 'c2l1q1', l: 'c2l1', q: 'Which statement best defines the SDLC according to the slides?',
          o: [['A systematic process for building software that ensures the quality and correctness of the software built', 'Correct, the slide\'s definition.'],
              ['A set of security activities added to each phase of development', 'That describes the SDL, not the SDLC.'],
              ['A maturity model that scores how well an organization writes software', 'That is a maturity model such as SSE-CMM or SAMM.'],
              ['A testing method that runs after the code is complete', 'Testing is only one phase of the SDLC.']],
          k: 'Systematic process → quality + correctness.' },
        { id: 'c2l1q2', l: 'c2l1', q: 'The design team cannot start until it receives the SRS from the analysts. Which SDLC property does this show?',
          o: [['Every phase has its own process and deliverables that feed into the next phase', 'Correct.'],
              ['The SDLC increases development speed', 'A benefit, but not what this situation shows.'],
              ['The SDLC improves client relations', 'Not about client relations.'],
              ['Agile breaks the product into small builds', 'This is about phase deliverables, not agile builds.']],
          k: 'Deliverables feed the next phase.' },
        { id: 'c2l1q3', l: 'c2l1', q: 'A project manager uses the SDLC phases to decide deadlines and to report weekly progress to stakeholders. Which TWO benefits from the slide is she using?',
          o: [['Basis for planning, scheduling and estimating; mechanism for tracking and control', 'Correct.'],
              ['Improved client relations; increased development speed', 'Not what she is doing.'],
              ['Reduced vulnerabilities; reduced severity of remaining vulnerabilities', 'Those are SDL goals, not SDLC benefits.'],
              ['Bug-free releases; no need for maintenance', 'The SDLC promises neither.']],
          k: 'Deadlines = scheduling; weekly progress = tracking.' },
        { id: 'c2l1q4', l: 'c2l1', q: 'Which of the following is NOT listed as a reason for using the SDLC?',
          o: [['It guarantees the software has no security vulnerabilities', 'Correct. The SDLC is about quality; security needs the SDL.'],
              ['It helps decrease project risk', 'Listed.'],
              ['It increases visibility of project planning to stakeholders', 'Listed.'],
              ['It provides a framework for a standard set of activities and deliverables', 'Listed.']],
          k: 'SDLC ≠ security guarantee.' },
        { id: 'c2l1q5', l: 'c2l1', q: 'What does the SDLC aim to produce?',
          o: [['High-quality software that meets customer expectations', 'Correct.'],
              ['The cheapest possible software regardless of quality', 'Quality is the goal.'],
              ['Software released as early as possible, then fixed in maintenance', 'Not the aim.'],
              ['Documentation that replaces the need for code reviews', 'Not the aim.']],
          k: 'Quality + customer expectations.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c2l2',
      t: 'The Six SDLC Phases',
      src: 'Part 2.1, slides 6-12',
      body: `
<p>A typical SDLC has six phases. Each one is a common exam question: "which phase does X happen in?"</p>
<figure class="dg"><div class="cycle">
<div class="ph"><b>1. Requirement gathering and analysis</b><span>Senior team collects requirements, checks feasibility, writes the SRS</span></div>
<div class="ph"><b>2. Design</b><span>HLD and LLD documents from the SRS</span></div>
<div class="ph"><b>3. Implementation / coding</b><span>Design becomes source code. The longest phase</span></div>
<div class="ph"><b>4. Testing</b><span>QA tests the whole system, bugs go back to developers</span></div>
<div class="ph"><b>5. Installation / deployment</b><span>Production, or UAT first</span></div>
<div class="ph"><b>6. Maintenance</b><span>Bug fixing, upgrade, enhancement</span></div>
</div><figcaption>The six phases, in order.</figcaption></figure>

<h4>Phase 1: Requirement gathering and analysis</h4>
<p>Done by the <b>senior team members</b>, who collect all relevant information to build the product as expected. Then an <b>analysis</b> checks the <b>feasibility</b>: it identifies potential risks, challenges, and limitations, and whether the project is <b>worth pursuing</b>.</p>
<p>The output is the <b>SRS (Software Requirement Specification)</b>, which includes <b>five feasibility checks</b>:</p>
<p>Economic · Legal · Operation · Technical · Schedule</p>
<div class="ex"><b>Feasibility in practice.</b> A startup wants a face-recognition attendance app. Economic: can we afford the cloud costs? Legal: is storing face images allowed under privacy law? Operation: will teachers actually use it? Technical: does our team know computer vision? Schedule: can it be ready before the semester starts?</div>

<h4>Phase 2: Design</h4>
<p>System and software design documents are prepared from the requirement specification. Two kinds:</p>
<div class="two">
<div class="card"><h5>High-Level Design (HLD)</h5><p>Brief description and <b>name of each module</b> and its functionality, database tables, and <b>complete architecture diagrams</b> of every module.</p></div>
<div class="card"><h5>Low-Level Design (LLD)</h5><p><b>Functional logic</b> of the modules, their complete <b>inputs and outputs</b>, database tables, complete detail of the <b>interface</b>, and a <b>listing of error messages</b>.</p></div>
</div>
<div class="trap"><b>HLD vs LLD trap.</b> Both mention database tables. The difference: HLD = names, brief descriptions, architecture diagrams (the big picture). LLD = logic, inputs/outputs, interface details, error messages (the details a programmer needs).</div>

<h4>Phase 3: Implementation or coding</h4>
<p>The design is translated into source code, and all components are implemented. Tasks are divided into units or modules and assigned to developers. It is <b>the longest phase</b> of the SDLC.</p>

<h4>Phase 4: Testing</h4>
<p>The complete software is deployed in the <b>testing environment</b>, and the testing team tests the functionality of the <b>entire system</b> to verify it works according to the customer's requirements. QA reports bugs to developers, developers fix them and send them back for a <b>re-test</b>. This continues until the software is bug-free, stable, and working according to business needs.</p>

<h4>Phase 5: Installation / deployment</h4>
<p>Once tested, the product is deployed in the <b>production environment</b>, or <b>UAT (User Acceptance Testing)</b> is done first, depending on the customer. In UAT, a <b>replica of the production environment</b> is created, and the <b>customer along with the developers</b> does the testing. If the customer finds the application as expected, the final software is released and checked for deployment issues.</p>

<h4>Phase 6: Maintenance</h4>
<p>Once customers start using the system, three activities occur:</p>
<div class="tbl"><table>
<tr><th>Activity</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Bug fixing</b></td><td>Bugs reported from scenarios that were not tested at all</td><td>The app crashes when a name contains an emoji</td></tr>
<tr><td><b>Upgrade</b></td><td>Upgrading the application to newer versions of the software</td><td>Moving from PHP 7 to PHP 8</td></tr>
<tr><td><b>Enhancement</b></td><td>Adding new features to the existing software</td><td>Adding dark mode</td></tr>
</table></div>`,
      quiz: [
        { id: 'c2l2q1', l: 'c2l2', q: 'Which document is created in the requirement gathering and analysis phase and includes five types of feasibility checks?',
          o: [['SRS (Software Requirement Specification)', 'Correct.'],
              ['HLD (High-Level Design)', 'Created in the design phase.'],
              ['LLD (Low-Level Design)', 'Created in the design phase.'],
              ['UAT report', 'UAT happens at deployment.']],
          k: 'Phase 1 → SRS.' },
        { id: 'c2l2q2', l: 'c2l2', q: 'Which of the following is NOT one of the five feasibility checks in the SRS?',
          o: [['Security feasibility', 'Correct. The five are economic, legal, operation, technical and schedule.'],
              ['Legal feasibility', 'Listed.'],
              ['Schedule feasibility', 'Listed.'],
              ['Operation feasibility', 'Listed.']],
          k: 'Economic, Legal, Operation, Technical, Schedule.' },
        { id: 'c2l2q3', l: 'c2l2', q: 'A design document lists every module\'s input and output fields, the exact interface details, and all error messages the module can show. Which document is this?',
          o: [['Low-Level Design (LLD)', 'Correct. Logic, inputs/outputs, interface details, error messages.'],
              ['High-Level Design (HLD)', 'HLD has module names, brief descriptions and architecture diagrams.'],
              ['SRS', 'The SRS states requirements and feasibility.'],
              ['Test plan', 'Not a design document.']],
          k: 'Details → LLD.' },
        { id: 'c2l2q4', l: 'c2l2', q: 'Which phase is described on the slides as the longest phase of the SDLC?',
          o: [['Implementation or coding', 'Correct.'],
              ['Testing', 'Testing can be long, but the slide names coding.'],
              ['Maintenance', 'Not the slide\'s answer.'],
              ['Requirement gathering', 'Not the slide\'s answer.']],
          k: 'Coding = longest.' },
        { id: 'c2l2q5', l: 'c2l2', q: 'Before go-live, a bank builds a copy of its production environment, and bank staff test the new system together with the developers. What is this?',
          o: [['UAT (User Acceptance Testing), part of the deployment phase', 'Correct.'],
              ['Unit testing, part of the coding phase', 'Unit tests are done by developers on single modules.'],
              ['Feasibility analysis, part of the requirements phase', 'That happens before any code exists.'],
              ['Enhancement, part of maintenance', 'Enhancement adds features after release.']],
          k: 'Replica of production + customer testing → UAT.' },
        { id: 'c2l2q6', l: 'c2l2', q: 'After release, users ask for a new "export to PDF" button. Which maintenance activity is this?',
          o: [['Enhancement', 'Correct. Adding a new feature.'],
              ['Bug fixing', 'Nothing is broken.'],
              ['Upgrade', 'Upgrade moves to newer software versions.'],
              ['Re-test', 'Re-tests belong to the testing phase.']],
          k: 'New feature → enhancement.' },
        { id: 'c2l2q7', l: 'c2l2', q: 'Who conducts requirement gathering according to the slides?',
          o: [['The senior team members', 'Correct.'],
              ['The QA and testing team', 'They work in the testing phase.'],
              ['The customer alone, without the team', 'The team gathers information from stakeholders.'],
              ['Junior developers assigned to modules', 'Modules are assigned in coding.']],
          k: 'Senior team.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c2l3',
      t: 'Popular SDLC Models: Waterfall, Iterative, Agile',
      src: 'Part 2.1, slides 14-20',
      body: `
<p>A <b>software process model</b> is a <b>structured set of activities</b> required to develop a software system. Activities include specifying a data model, designing a user interface, and so on, and <b>the ordering of these activities is important</b>. Programmers started adopting these models by the <b>early 1970s</b>, and the traditional methods still stand today: <b>Waterfall, Iterative, Agile, Spiral</b>, and others.</p>

<h4>Waterfall</h4>
<p>A <b>plan-driven</b> model with <b>separate and distinct phases</b> of specification and development, done in a very <b>sequential</b> manner.</p>
<figure class="dg"><div class="wf"><span>Requirements analysis and definition</span><span>System and software design</span><span>Implementation and unit testing</span><span>Integration and system testing</span><span>Operation and maintenance</span></div><figcaption>The five waterfall phases. Each one must finish before the next starts.</figcaption></figure>
<p>Its weaknesses, from the slide:</p>
<ul>
<li>It is <b>too restrictive</b>: developers must complete each phase before moving on.</li>
<li>It is <b>very rare that users know exactly what they want</b>.</li>
<li><b>Poor communication and false assumptions</b> are prevalent.</li>
</ul>

<h4>Iterative incremental</h4>
<p>Divides the product into <b>small chunks</b>. The feature built in each iteration goes through requirement analysis, design, coding, and testing. After each iteration the product is <b>verified and delivered to the customer for feedback</b>, and the feedback is implemented in the next iteration along with new features.</p>
<div class="tbl"><table>
<tr><th>Phase</th><th>What happens</th></tr>
<tr><td><b>Inception</b></td><td>Requirements and scope of the project</td></tr>
<tr><td><b>Elaboration</b></td><td>A working <b>architecture</b> of the product is delivered</td></tr>
<tr><td><b>Construction</b></td><td>The architecture is filled with code ready to deploy (analysis, design, implementation, testing of functional requirements)</td></tr>
<tr><td><b>Transition</b></td><td>The product is deployed in production</td></tr>
</table></div>
<p>Strength: it reflects changes in requirements easily, and defects can be detected early. Weakness: <b>complete requirements and understanding of the product are required</b> to break it down and build incrementally.</p>

<h4>Agile</h4>
<p>Focuses on <b>flexibility</b> rather than on the requirements. The product is broken into <b>small incremental builds</b>; each build adds features on top of the previous one. Iterations are called <b>sprints</b> and last <b>2-4 weeks</b>. At the end of each sprint the <b>product owner</b> verifies the product, and after approval it is delivered to the customer.</p>
<p>Weaknesses: agile needs <b>experienced and highly skilled resources</b>, and there is a <b>lack of documentation</b>.</p>

<div class="tbl"><table>
<tr><th>Model</th><th>Key idea</th><th>Main weakness on the slide</th></tr>
<tr><td>Waterfall</td><td>Plan-driven, strictly sequential phases</td><td>Too restrictive; users rarely know what they want; poor communication</td></tr>
<tr><td>Iterative incremental</td><td>Small chunks, customer feedback after each iteration</td><td>Needs complete requirements to break the product down</td></tr>
<tr><td>Agile</td><td>Flexibility, sprints of 2-4 weeks, product owner approves</td><td>Needs highly skilled people; lack of documentation</td></tr>
</table></div>
<div class="trap"><b>Iterative vs Agile.</b> Both deliver in pieces. The slide's difference: iterative has named phases (inception, elaboration, construction, transition) and needs complete requirements up front; agile focuses on flexibility over requirements and uses sprints approved by the product owner.</div>`,
      quiz: [
        { id: 'c2l3q1', l: 'c2l3', q: 'Which model is described as "plan-driven, with separate and distinct phases of specification and development, done in a very sequential manner"?',
          o: [['Waterfall', 'Correct.'],
              ['Agile', 'Agile focuses on flexibility.'],
              ['Iterative incremental', 'Iterative repeats phases per chunk.'],
              ['Spiral', 'Not described this way on the slide.']],
          k: 'Plan-driven + sequential → waterfall.' },
        { id: 'c2l3q2', l: 'c2l3', q: 'A university starts a project with waterfall. Six months later, after the design is signed off, the registrar realizes the original requirements were wrong. Which waterfall weaknesses does this show?',
          o: [['Users rarely know exactly what they want, and the model is too restrictive to go back', 'Correct.'],
              ['Lack of documentation and the need for highly skilled people', 'Those are agile weaknesses.'],
              ['Complete requirements are needed to break the product into chunks', 'That is the iterative weakness.'],
              ['Sprints are too short to finish the design', 'Waterfall has no sprints.']],
          k: 'Waterfall: rigid + users unsure.' },
        { id: 'c2l3q3', l: 'c2l3', q: 'In the iterative incremental model, in which phase is a working architecture of the product delivered?',
          o: [['Elaboration', 'Correct.'],
              ['Inception', 'Inception covers requirements and scope.'],
              ['Construction', 'Construction fills the architecture with code.'],
              ['Transition', 'Transition deploys to production.']],
          k: 'Elaboration → architecture.' },
        { id: 'c2l3q4', l: 'c2l3', q: 'In agile, what are iterations called and how long do they usually last?',
          o: [['Sprints, 2-4 weeks', 'Correct.'],
              ['Increments, 6-12 months', 'Not the slide\'s terms.'],
              ['Phases, one per SDLC stage', 'That is waterfall thinking.'],
              ['Releases, 1-2 days', 'Too short and the wrong name.']],
          k: 'Sprint = 2-4 weeks.' },
        { id: 'c2l3q5', l: 'c2l3', q: 'Who verifies the product at the end of each agile sprint before it is delivered to the customer?',
          o: [['The product owner', 'Correct.'],
              ['The QA team only', 'The slide names the product owner.'],
              ['An external auditor', 'Not on the slide.'],
              ['The senior team that gathered requirements', 'That is SDLC phase 1.']],
          k: 'Product owner approves.' },
        { id: 'c2l3q6', l: 'c2l3', q: 'Which pair of weaknesses does the slide give for the agile model?',
          o: [['Needs experienced, highly skilled resources; lack of documentation', 'Correct.'],
              ['Too restrictive; poor communication', 'Waterfall.'],
              ['Needs complete requirements; slow feedback', 'The first is iterative; the second is not on the slides.'],
              ['Expensive hardware; no customer feedback', 'Not on the slide.']],
          k: 'Skilled people + little documentation.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c2l4',
      t: 'The Security Development Lifecycle (SDL)',
      src: 'Part 2.2, slides 4-5',
      body: `
<p>The SDLC makes software that works. The <b>SDL (Security Development Lifecycle)</b> makes it secure. The slide definition:</p>
<blockquote>SDL is a software development process used to <b>reduce software maintenance costs</b> and <b>increase software reliability</b> concerning <b>software security-related bugs</b>.</blockquote>
<p>Enterprises that were hurt by security defects are the ones improving their practices. The SDL:</p>
<ul>
<li>Helps <b>integrate security and privacy</b> into the organization's SDLC, to assess the current state and produce more secure software.</li>
<li><b>Reduces the number</b> of security vulnerabilities and privacy problems.</li>
<li><b>Reduces the severity</b> of the vulnerabilities that remain.</li>
</ul>
<div class="trap"><b>Two "reduce" goals.</b> The SDL does not promise zero vulnerabilities. It reduces their <b>number</b>, and reduces the <b>severity</b> of the ones left. An option saying "eliminates all vulnerabilities" is wrong.</div>
<div class="ex"><b>Why maintenance cost drops.</b> Chapter 1 said released flaws are the highest unnecessary cost. A team using the SDL catches a SQL injection in code review (minutes of work) instead of after a breach (an emergency patch to every customer). Fewer security bugs in production means less maintenance.</div>

<h4>SDL in waterfall vs agile</h4>
<p>The SDL was developed in the time of waterfall, so it is usually drawn as a <b>linear process</b> that begins with requirements and ends with release. When the SDL is extended to agile, activities split into two groups:</p>
<div class="two">
<div class="card"><h5>Inside the sprint</h5><p>Integrated into the normal sprint schedule, as part of regular development within the sprint time frame.</p><p>Example: <b>security code reviews</b>.</p></div>
<div class="card"><h5>Out-of-band</h5><p>Pursued <b>separately</b> from the regular sprint schedule.</p><p>Examples: <b>penetration testing</b>, <b>threat modeling</b>.</p></div>
</div>
<div class="ex"><b>Why the split makes sense.</b> Reviewing the 200 lines changed this sprint fits in a 2-week sprint. A full penetration test of the whole system takes an outside team several weeks, so it runs on its own schedule.</div>`,
      quiz: [
        { id: 'c2l4q1', l: 'c2l4', q: 'According to the slide, the SDL is a software development process used to:',
          o: [['Reduce software maintenance costs and increase reliability concerning security-related bugs', 'Correct.'],
              ['Replace the SDLC with a security-only process', 'It integrates into the SDLC.'],
              ['Measure the maturity of an organization\'s processes', 'That is a maturity model.'],
              ['Speed up development by skipping testing', 'Not the goal.']],
          k: 'Less maintenance cost, more reliability.' },
        { id: 'c2l4q2', l: 'c2l4', q: 'Which statement about the SDL\'s effect on vulnerabilities is correct?',
          o: [['It reduces their number and reduces the severity of those that remain', 'Correct.'],
              ['It eliminates all vulnerabilities before release', 'No process can promise that.'],
              ['It only reduces privacy problems, not security vulnerabilities', 'Both are reduced.'],
              ['It increases their number at first because more are detected', 'Not on the slide.']],
          k: 'Fewer + less severe.' },
        { id: 'c2l4q3', l: 'c2l4', q: 'An agile team does security code reviews within every 2-week sprint, but schedules a penetration test separately once per quarter. What is the penetration test called in SDL terms?',
          o: [['An out-of-band activity', 'Correct. Pursued separately from the sprint schedule.'],
              ['An in-sprint activity', 'The code review is in-sprint; the pen test is not.'],
              ['A linear SDL phase', 'Linear describes the waterfall-era SDL.'],
              ['A bug bar', 'A bug bar is a quality gate (Chapter 3).']],
          k: 'Separate schedule → out-of-band.' },
        { id: 'c2l4q4', l: 'c2l4', q: 'Why is the SDL usually portrayed as a linear process from requirements to release?',
          o: [['It was developed during the time of the waterfall model', 'Correct.'],
              ['Security activities cannot be repeated', 'They can and are repeated in agile.'],
              ['Agile teams do not use security activities', 'They do: in-sprint and out-of-band.'],
              ['Microsoft requires all teams to use waterfall', 'Not on the slide.']],
          k: 'Born in the waterfall era.' },
        { id: 'c2l4q5', l: 'c2l4', q: 'Which TWO activities does the slide give as examples of out-of-band work in agile?',
          o: [['Penetration testing and threat modeling', 'Correct.'],
              ['Security code reviews and unit tests', 'Code reviews are the in-sprint example.'],
              ['Requirement gathering and UAT', 'SDLC phases, not out-of-band SDL activities.'],
              ['Bug fixing and enhancement', 'Maintenance activities.']],
          k: 'Pen test + threat modeling.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c2l5',
      t: 'SDL Examples: Microsoft SDL, CLASP, SSE-CMM, Touchpoints',
      src: 'Part 2.2, slides 6-8',
      body: `
<p>There is more than one SDL. The slides give four, and the summary table is the part most likely to be asked:</p>
<div class="tbl"><table>
<tr><th>Model</th><th>Type</th><th>Main idea</th></tr>
<tr><td><b>Microsoft SDL</b></td><td>Process / checklist</td><td>Security activities in <b>every phase</b> of development</td></tr>
<tr><td><b>OWASP CLASP</b></td><td>Activity set, <b>role-based</b></td><td>Pick <b>lightweight</b> activities by role</td></tr>
<tr><td><b>SSE-CMM</b></td><td><b>Maturity model</b></td><td>Measure <b>how mature</b> your security processes are</td></tr>
<tr><td><b>Touchpoints</b></td><td>Best-practice set</td><td><b>Seven</b> security practices on software artifacts</td></tr>
</table></div>

<h4>The four in more detail</h4>
<ul>
<li><b>Microsoft Secure Development Lifecycle (SDL)</b>: Microsoft's process for adding security activities to every phase of development. (Chapter 3 covers its 16 practices.)</li>
<li><b>OWASP CLASP</b> (Comprehensive, Lightweight Application Security Process): a set of security activities <b>organized by role</b> (architect, developer, tester, and so on) that teams can add to <b>any</b> development process.</li>
<li><b>SSE-CMM</b> (Systems Security Engineering Capability Maturity Model): measures how well an organization's security engineering processes are <b>defined and managed</b>. It does <b>not</b> tell you which security activities to do, but <b>how mature your practice of them is</b>.</li>
<li><b>Software Security Touchpoints</b>: seven best practices applied to software artifacts throughout development.</li>
</ul>
<p><b>The seven touchpoints:</b> Code review · Architectural risk analysis · Penetration testing · Risk-based security tests · Abuse cases · Security requirements · Security operations</p>
<div class="trap"><b>SSE-CMM is the odd one out.</b> The other three tell you <i>what to do</i>. SSE-CMM tells you <i>how mature</i> what you already do is. A question like "which model doesn't tell you which activities to perform?" has SSE-CMM as the answer.</div>
<div class="ex"><b>CLASP by role.</b> A small team adds CLASP to its existing process: the architect gets "document trust boundaries", the developer gets "validate all input at component boundaries", the tester gets "write test cases from abuse cases". Each person picks the lightweight activities for their role.</div>`,
      quiz: [
        { id: 'c2l5q1', l: 'c2l5', q: 'Which model organizes security activities by role (architect, developer, tester) so teams can add them to any development process?',
          o: [['OWASP CLASP', 'Correct.'],
              ['SSE-CMM', 'A maturity model.'],
              ['Microsoft SDL', 'Organized by phase, not role.'],
              ['Software Security Touchpoints', 'Seven practices on artifacts.']],
          k: 'Role-based → CLASP.' },
        { id: 'c2l5q2', l: 'c2l5', q: 'Which model does NOT tell you which security activities to do, but how mature your practice of them is?',
          o: [['SSE-CMM', 'Correct.'],
              ['OWASP CLASP', 'CLASP lists activities.'],
              ['Software Security Touchpoints', 'Lists seven practices.'],
              ['Microsoft SDL', 'Lists activities per phase.']],
          k: 'Maturity → SSE-CMM.' },
        { id: 'c2l5q3', l: 'c2l5', q: 'Which of the following is NOT one of the seven Software Security Touchpoints?',
          o: [['Feasibility analysis', 'Correct. That is an SDLC requirements activity.'],
              ['Abuse cases', 'A touchpoint.'],
              ['Architectural risk analysis', 'A touchpoint.'],
              ['Security operations', 'A touchpoint.']],
          k: 'Seven touchpoints; feasibility is not one.' },
        { id: 'c2l5q4', l: 'c2l5', q: 'What does CLASP stand for?',
          o: [['Comprehensive, Lightweight Application Security Process', 'Correct.'],
              ['Complete Lifecycle Application Security Practice', 'Invented.'],
              ['Centralized Logging and Security Protocol', 'Invented.'],
              ['Capability Level Assessment for Software Processes', 'Sounds like a maturity model, but invented.']],
          k: 'C-L-A-S-P.' },
        { id: 'c2l5q5', l: 'c2l5', q: 'In the slide\'s summary table, the Microsoft SDL is classified as:',
          o: [['A process / checklist, with security activities in every phase', 'Correct.'],
              ['A maturity model', 'That is SSE-CMM.'],
              ['A role-based activity set', 'That is CLASP.'],
              ['A best-practice set of seven practices', 'That is Touchpoints.']],
          k: 'Microsoft SDL = process/checklist.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c2l6',
      t: 'Mapping SDL to the SDLC: Practices per Phase',
      src: 'Part 2.2, slides 10-14',
      body: `
<p>An SDL only works if it is <b>mapped to the SDLC</b>: each phase of the SDLC must contribute to security. The slides make four points:</p>
<ul>
<li>SDLs are the key step in the evolution of software security and in building security into the SDLC.</li>
<li>Whatever SDL you use, you <b>must map it to the SDLC to be effective</b>.</li>
<li>Ideally, secure each phase in the way most appropriate for the <b>stakeholders present at that stage</b>.</li>
<li>If security is built into each phase, the software is more likely to be <b>secure by default</b>, and later changes are less likely to compromise overall security.</li>
</ul>

<h4>Six practices on the five phases</h4>
<figure class="dg"><div class="cycle">
<div class="ph"><b>Requirements</b><span>Security requirements and abuse cases</span></div>
<div class="ph"><b>Design</b><span>Risk analysis</span></div>
<div class="ph"><b>Coding</b><span>Code reviews + static analysis</span></div>
<div class="ph"><b>Testing</b><span>Security testing, then penetration testing</span></div>
<div class="ph"><b>Maintenance</b><span>Security operations</span></div>
</div><figcaption>The software security practices placed on the SDLC phases.</figcaption></figure>
<div class="tbl"><table>
<tr><th>Practice</th><th>What it means on the slide</th></tr>
<tr><td><b>Abuse cases</b></td><td><b>Anti-requirements</b>: what the software should <b>not</b> do. Used to identify and address misuse or abuse of a system. Example: unauthorized access.</td></tr>
<tr><td><b>Risk analysis</b></td><td>Fix <b>design flaws</b> by identifying, assessing, and implementing key security controls, <b>not implementation bugs</b>.</td></tr>
<tr><td><b>Code review</b></td><td>Assess the code to identify and fix <b>bugs</b>.</td></tr>
<tr><td><b>Security testing</b></td><td>Two types. <b>Functional</b>: verify security mechanisms. <b>Adversarial</b>: verify resistance to attacks generated during risk analysis.</td></tr>
<tr><td><b>Penetration testing</b></td><td>Test software in the <b>deployed environment</b>.</td></tr>
<tr><td><b>Security operations</b></td><td>Develop <b>incident response</b>: what happens when a vulnerability is reported, how do you communicate with users, how do you send them updates?</td></tr>
</table></div>
<div class="trap"><b>Risk analysis vs code review.</b> Risk analysis looks at the <b>design</b> and finds design flaws. Code review looks at the <b>code</b> and finds bugs. "Risk analysis fixes implementation bugs" is a classic wrong option.</div>
<div class="trap"><b>Functional vs adversarial security testing.</b> Functional: "does the lockout feature lock after 5 tries?" (the mechanism works). Adversarial: "can an attacker get around the lockout using the attacks we predicted in risk analysis?" (it resists attacks).</div>

<h4>Example 1: a login page</h4>
<div class="tbl"><table>
<tr><th>Practice</th><th>What the team does</th></tr>
<tr><td>Requirements and abuse cases</td><td>"Passwords must be hashed." Abuse case: an attacker tries thousands of passwords (brute force).</td></tr>
<tr><td>Risk analysis</td><td>Notices that no lockout exists, and plans one.</td></tr>
<tr><td>Code review and static analysis</td><td>Finds a SQL injection flaw in the login query.</td></tr>
<tr><td>Security testing</td><td>Sends <code>' OR 1=1 --</code> into the form to confirm it is fixed.</td></tr>
<tr><td>Penetration testing</td><td>An ethical hacker tries to break in from the outside.</td></tr>
<tr><td>Security operations</td><td>Alerts fire on repeated failed logins in production.</td></tr>
</table></div>

<h4>Example 2: money transfer in online banking</h4>
<div class="tbl"><table>
<tr><th>Stage</th><th>Practice</th><th>What the team does</th></tr>
<tr><td>Requirements</td><td>Security requirements and abuse cases</td><td>Every transfer must be tied to the logged-in user; large transfers need extra confirmation. Abuse cases: the attacker changes the sender's account number in the request, or replays the same transfer twice.</td></tr>
<tr><td>Design</td><td>Risk analysis</td><td>Finds that the server trusts the account number sent by the browser (a <b>design flaw</b>). Fix: take the sender from the server-side session. Also adds a daily transfer limit.</td></tr>
<tr><td>Coding</td><td>Code review and static analysis</td><td>A reviewer notices the query is built by joining strings: SQL injection (<b>CWE-89</b>). The scanner finds a hard-coded database password (<b>CWE-798</b>).</td></tr>
<tr><td>Testing</td><td>Security testing</td><td>Testers change the account ID to someone else's and confirm the server rejects it. They try negative amounts (-500) and replaying a request.</td></tr>
<tr><td>Testing, late</td><td>Penetration testing</td><td>An ethical hacker attacks the finished system from outside and chains small weaknesses: guesses a weak password, then abuses a missing rate limit.</td></tr>
<tr><td>Maintenance</td><td>Security operations</td><td>Alerts on unusual patterns (many transfers per minute, login from a new country). When a <b>CVE</b> is published for a library the app uses, the team patches it.</td></tr>
</table></div>`,
      quiz: [
        { id: 'c2l6q1', l: 'c2l6', q: 'In which SDLC phase are abuse cases written?',
          o: [['Requirements', 'Correct, together with security requirements.'],
              ['Design', 'Design uses risk analysis.'],
              ['Coding', 'Coding uses code review and static analysis.'],
              ['Maintenance', 'Maintenance uses security operations.']],
          k: 'Abuse cases → requirements.' },
        { id: 'c2l6q2', l: 'c2l6', q: 'Which practice is described as "anti-requirements: what the software should not do"?',
          o: [['Abuse cases', 'Correct.'],
              ['Risk analysis', 'Fixes design flaws.'],
              ['Adversarial security testing', 'Tests resistance to attacks.'],
              ['Security operations', 'Incident response.']],
          k: 'Anti-requirements = abuse cases.' },
        { id: 'c2l6q3', l: 'c2l6', q: 'According to the slide, risk analysis is used to fix:',
          o: [['Design flaws, by identifying, assessing and implementing key security controls', 'Correct.'],
              ['Implementation bugs found in the source code', 'The slide says "not implementation bugs".'],
              ['Vulnerabilities reported by users after release', 'That is security operations.'],
              ['Weaknesses in the deployed environment', 'That is penetration testing.']],
          k: 'Risk analysis → design flaws.' },
        { id: 'c2l6q4', l: 'c2l6', q: 'A tester checks that the account lockout really locks after five failed attempts. Which type of security testing is this?',
          o: [['Functional security testing: verifying a security mechanism', 'Correct.'],
              ['Adversarial security testing: verifying resistance to attacks', 'Adversarial would try to get around the lockout.'],
              ['Penetration testing', 'Pen testing attacks the deployed system from outside.'],
              ['Static analysis', 'Static analysis reads code without running it.']],
          k: 'Mechanism works → functional.' },
        { id: 'c2l6q5', l: 'c2l6', q: 'A team writes down: "When a vulnerability is reported, who handles it, how do we inform users, and how do we ship the update?" Which practice is this?',
          o: [['Security operations (incident response)', 'Correct.'],
              ['Security requirements', 'Requirements describe what the software must do.'],
              ['Penetration testing', 'Testing, not response planning.'],
              ['Code review', 'Reviewing code.']],
          k: 'Incident response → security operations.' },
        { id: 'c2l6q6', l: 'c2l6', q: 'In the banking example, the server trusted the sender\'s account number sent by the browser. Which practice found this, and what kind of problem is it?',
          o: [['Risk analysis; a design flaw', 'Correct. The fix was to take the sender from the server-side session.'],
              ['Code review; an implementation bug (CWE-89)', 'CWE-89 was the string-joined query, a different finding.'],
              ['Penetration testing; a deployment weakness', 'Found earlier, in design.'],
              ['Security operations; a published CVE', 'CVEs concern libraries in maintenance.']],
          k: 'Trusting the client = design flaw.' },
        { id: 'c2l6q7', l: 'c2l6', q: 'Why must an SDL be mapped to the SDLC?',
          o: [['To be effective, every SDLC phase must contribute to security', 'Correct.'],
              ['Because the SDL replaces the testing phase', 'It adds to every phase.'],
              ['So security can be added in production as a final step', 'That is the "afterthought" approach.'],
              ['Because maturity models require one SDL per phase', 'Not on the slide.']],
          k: 'Every phase contributes.' },
        { id: 'c2l6q8', l: 'c2l6', q: 'In the login example, which practice sends \' OR 1=1 -- into the form to confirm the SQL injection is fixed?',
          o: [['Security testing', 'Correct.'],
              ['Code review and static analysis', 'That practice found the flaw.'],
              ['Risk analysis', 'Risk analysis planned the lockout.'],
              ['Security operations', 'Operations alerts in production.']],
          k: 'Confirming the fix → security testing.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c2l7',
      t: 'Mapping Example: Membership Renewal',
      src: 'Part 2.2, slides 17-21',
      body: `
<p>The last example walks one feature through five phases. The feature: <b>a user must verify their contact information before renewing their membership</b>. Learn which security concern belongs to which phase.</p>
<div class="tbl"><table>
<tr><th>Phase</th><th>What happens</th><th>Security concern</th></tr>
<tr><td><b>1. Requirements</b></td><td>Identify security considerations for the functional requirements being gathered</td><td>Users should be able to see <b>only their own</b> contact information and no one else's</td></tr>
<tr><td><b>2. Design</b></td><td>Translate in-scope requirements into the actual application. Functional design: retrieve name, email, phone, and address from the <code>CUSTOMER_INFO</code> table and display them</td><td>Verify the user has a <b>valid session token</b> before retrieving data. If absent, <b>redirect to the login page</b></td></tr>
<tr><td><b>3. Development</b></td><td>Implement the design and make sure the code is well written from a security perspective</td><td><b>Parameterized SQL queries</b> · <b>validate user inputs</b> · <b>check open-source libraries</b> for vulnerabilities before using them · <b>code reviews</b></td></tr>
<tr><td><b>4. Verification</b></td><td>Testing cycle to make sure the application meets the original design and requirements. <b>Not deployed unless the tests pass</b></td><td><b>Threat modeling</b> or <b>penetration testing</b></td></tr>
<tr><td><b>5. Maintenance and evolution</b></td><td>Vulnerabilities may be found after release (by crackers, external penetration tests, or <b>bug bounty programs</b>), in the team's code or in open-source components</td><td>Patch them (sometimes with <b>significant rewrites</b>), and <b>plan for</b> these production issues in future releases</td></tr>
</table></div>
<div class="ex"><b>Follow one requirement down the phases.</b> "Users see only their own info" (requirements) becomes "check the session token before the query" (design), which becomes <code>WHERE customer_id = ?</code> with the ID taken from the session (development), which is tested by logging in as user A and requesting user B's data (verification). If a bug bounty hunter still finds a way, the fix is planned into the next release (maintenance).</div>
<div class="trap"><b>Where does threat modeling go?</b> In this example it is listed under <b>verification</b>, together with penetration testing. In the agile slide it was given as an out-of-band activity. Answer according to the context of the question.</div>`,
      quiz: [
        { id: 'c2l7q1', l: 'c2l7', q: 'In the membership example, "users should see only their own contact information and no one else\'s" belongs to which phase?',
          o: [['Requirements', 'Correct. A security consideration for a functional requirement.'],
              ['Design', 'Design adds the session-token check.'],
              ['Development', 'Development adds parameterized queries etc.'],
              ['Verification', 'Verification tests it.']],
          k: 'Security consideration of a requirement → phase 1.' },
        { id: 'c2l7q2', l: 'c2l7', q: 'In the design phase of the example, what must happen if the user has no valid session token?',
          o: [['The user is redirected to the login page', 'Correct.'],
              ['The data is shown in read-only mode', 'Not on the slide, and still leaks data.'],
              ['An error with the database table name is displayed', 'That would leak internal details.'],
              ['A new session token is created automatically', 'That would skip authentication.']],
          k: 'No token → login page.' },
        { id: 'c2l7q3', l: 'c2l7', q: 'Which of the following is NOT listed as a development-phase security concern in the example?',
          o: [['Running a bug bounty program', 'Correct. Bug bounties appear in maintenance.'],
              ['Using parameterized SQL queries', 'Listed.'],
              ['Checking open-source libraries for vulnerabilities before use', 'Listed.'],
              ['Conducting code reviews', 'Listed.']],
          k: 'Bug bounty → maintenance.' },
        { id: 'c2l7q4', l: 'c2l7', q: 'In the verification phase of the example, what is the rule about deployment?',
          o: [['The application is not deployed unless the tests pass', 'Correct.'],
              ['It is deployed first, then tested in production', 'The opposite.'],
              ['It is deployed if most tests pass', 'All required tests must pass.'],
              ['Deployment is decided by the bug bounty program', 'Not on the slide.']],
          k: 'No pass, no deploy.' },
        { id: 'c2l7q5', l: 'c2l7', q: 'A bug bounty hunter finds a flaw in an open-source library the app uses, months after release. According to the example, what should the team do?',
          o: [['Patch it, possibly with significant rewrites, and plan for such issues in future releases', 'Correct.'],
              ['Ignore it, because the flaw is in third-party code', 'The slide says vulnerabilities in open-source components also need patching.'],
              ['Go back to the requirements phase and write a new SRS', 'Not what the slide says.'],
              ['Wait for the next penetration test to confirm it', 'It needs to be patched.']],
          k: 'Maintenance: patch + plan.' }
      ]
    }
  ],

  groups: [
    { id: 'c2g1', after: 'c2l3', t: 'Practice: SDLC Phases and Models', qs: [
      { id: 'c2g1q1', l: 'c2l2', q: 'A team is drawing the complete architecture diagram of every module and naming each module. One week later they write the input/output of each function and every error message. Which documents are they writing, in order?',
        o: [['HLD, then LLD', 'Correct.'],
            ['LLD, then HLD', 'Reversed.'],
            ['SRS, then HLD', 'The SRS has no architecture diagrams.'],
            ['HLD, then UAT plan', 'Error messages belong to LLD.']],
        k: 'Big picture → HLD; details → LLD.' },
      { id: 'c2g1q2', l: 'c2l3', q: 'A client says: "We don\'t really know what we want yet. Show us something every few weeks and we\'ll adjust." The team has strong, experienced developers. Which model fits best, according to the slides?',
        o: [['Agile', 'Correct. Flexibility first, sprints of 2-4 weeks; the skilled team covers agile\'s main weakness.'],
            ['Waterfall', 'Waterfall assumes users know exactly what they want.'],
            ['Iterative incremental', 'It needs complete requirements up front to break the product down.'],
            ['None; the SDLC requires fixed requirements', 'Agile handles changing requirements.']],
        k: 'Unclear requirements + skilled team → agile.' },
      { id: 'c2g1q3', l: 'c2l2', q: 'During testing, QA finds a bug and sends it back to developers, who fix it and return it to QA. What is the next step described on the slide?',
        o: [['A re-test, repeated until the software is bug-free, stable and meets business needs', 'Correct.'],
            ['Immediate deployment to production', 'Re-test comes first.'],
            ['Writing a new SRS', 'Requirements are not redone for a bug.'],
            ['Enhancement', 'Enhancement is maintenance.']],
        k: 'Fix → re-test → loop.' },
      { id: 'c2g1q4', l: 'c2l3', q: 'Which waterfall phase includes unit testing?',
        o: [['Implementation and unit testing', 'Correct.'],
            ['Integration and system testing', 'That is the next phase.'],
            ['System and software design', 'No testing there.'],
            ['Operation and maintenance', 'After release.']],
        k: 'Unit tests are with implementation.' },
      { id: 'c2g1q5', l: 'c2l1', q: 'A software process model is "a structured set of activities required to develop a software system". Which extra point does the slide make about these activities?',
        o: [['Their ordering is important', 'Correct.'],
            ['They must always be done in parallel', 'Not on the slide.'],
            ['They are only used in agile', 'Waterfall, iterative, agile and spiral all use them.'],
            ['They were invented in the 2000s', 'Adopted by the early 1970s.']],
        k: 'Order matters; since the early 1970s.' }
    ]},
    { id: 'c2g2', after: 'c2l7', t: 'Practice: SDL and Mapping', qs: [
      { id: 'c2g2q1', l: 'c2l6', q: 'A security team runs an automated tool over the source code before every merge and also has a senior developer read the changes. Which SDLC phase and practice is this?',
        o: [['Coding: code review and static analysis', 'Correct.'],
            ['Testing: penetration testing', 'Pen testing attacks the running system.'],
            ['Design: risk analysis', 'Risk analysis studies the design.'],
            ['Maintenance: security operations', 'Operations is about the live system.']],
        k: 'Reading code (tool + human) → coding phase.' },
      { id: 'c2g2q2', l: 'c2l6', q: 'During risk analysis, the team predicted attackers would replay transfer requests. Later, testers try to replay a transfer to confirm the system rejects it. Which type of security testing is this?',
        o: [['Adversarial: verifying resistance to attacks generated during risk analysis', 'Correct.'],
            ['Functional: verifying a security mechanism works', 'This tests an attack predicted in risk analysis, which is adversarial.'],
            ['Penetration testing in the deployed environment', 'This is in testing, not an outside attack on the deployed system.'],
            ['Static analysis', 'The code is running.']],
        k: 'Attack from risk analysis → adversarial.' },
      { id: 'c2g2q3', l: 'c2l5', q: 'A company wants to know "how well defined and managed are our security engineering processes?" without being told which activities to add. Which model fits?',
        o: [['SSE-CMM', 'Correct.'],
            ['OWASP CLASP', 'CLASP gives activities by role.'],
            ['Software Security Touchpoints', 'Gives seven practices.'],
            ['Microsoft SDL', 'Gives activities per phase.']],
        k: 'How mature → SSE-CMM.' },
      { id: 'c2g2q4', l: 'c2l6', q: 'In the banking example, which findings came from code review and static analysis?',
        o: [['A string-joined SQL query (CWE-89) and a hard-coded database password (CWE-798)', 'Correct.'],
            ['The server trusting the browser\'s account number and a missing daily limit', 'Those came from risk analysis.'],
            ['Negative amounts and replayed requests', 'Those were security tests.'],
            ['A login from a new country and many transfers per minute', 'Those are security operations alerts.']],
        k: 'Code-level findings → code review.' },
      { id: 'c2g2q5', l: 'c2l4', q: 'Which statement correctly contrasts the SDLC with the SDL?',
        o: [['The SDLC ensures quality and correctness; the SDL integrates security and privacy into it to reduce security bugs', 'Correct.'],
            ['The SDLC is for agile, the SDL is for waterfall', 'Both apply to any model.'],
            ['The SDL replaces the SDLC once a company matures', 'The SDL is mapped onto the SDLC.'],
            ['The SDLC reduces vulnerability severity; the SDL reduces project risk', 'Swapped.']],
        k: 'SDLC = quality. SDL = security inside it.' }
    ]}
  ],

  exam: [
    { id: 'c2x1', l: 'c2l2', q: 'Which phase produces the SRS document?',
      o: [['Requirement gathering and analysis', 'Correct.'], ['Design', 'Produces HLD/LLD.'], ['Testing', 'Produces bug reports.'], ['Deployment', 'Produces the release.']],
      k: 'SRS = phase 1.' },
    { id: 'c2x2', l: 'c2l2', q: 'Upgrading an application to newer versions of the software belongs to which phase?',
      o: [['Maintenance', 'Correct.'], ['Deployment', 'Deployment releases the first version.'], ['Implementation', 'Coding the design.'], ['Testing', 'Verifying.']],
      k: 'Bug fix, upgrade, enhancement = maintenance.' },
    { id: 'c2x3', l: 'c2l2', q: 'Which design document contains the listing of error messages?',
      o: [['LLD', 'Correct.'], ['HLD', 'Brief descriptions and architecture.'], ['SRS', 'Requirements.'], ['UAT plan', 'Testing.']],
      k: 'Error messages → LLD.' },
    { id: 'c2x4', l: 'c2l3', q: 'Which iterative incremental phase covers requirements and the scope of the project?',
      o: [['Inception', 'Correct.'], ['Elaboration', 'Architecture.'], ['Construction', 'Code.'], ['Transition', 'Deployment.']],
      k: 'Inception → scope.' },
    { id: 'c2x5', l: 'c2l3', q: 'Poor communication and false assumptions are prevalent in which model?',
      o: [['Waterfall', 'Correct.'], ['Agile', 'Agile\'s problems are skills and documentation.'], ['Iterative incremental', 'Its problem is needing full requirements.'], ['Spiral', 'Not described on the slides.']],
      k: 'Waterfall.' },
    { id: 'c2x6', l: 'c2l4', q: 'When the SDL is extended to agile, security code reviews are:',
      o: [['Integrated into the normal sprint schedule', 'Correct.'], ['Pursued out-of-band', 'That is pen testing and threat modeling.'], ['Removed, because agile has no documentation', 'Not on the slide.'], ['Done only once at the final release', 'They happen in sprints.']],
      k: 'Code review = in-sprint.' },
    { id: 'c2x7', l: 'c2l5', q: 'Which SDL example is a "best-practice set" of seven practices applied to software artifacts?',
      o: [['Software Security Touchpoints', 'Correct.'], ['OWASP CLASP', 'Role-based activity set.'], ['SSE-CMM', 'Maturity model.'], ['Microsoft SDL', 'Process / checklist.']],
      k: 'Seven → Touchpoints.' },
    { id: 'c2x8', l: 'c2l6', q: 'Penetration testing tests the software:',
      o: [['In the deployed environment', 'Correct.'], ['By reading the source code', 'That is code review.'], ['Before any design exists', 'Not possible.'], ['Only through abuse cases written in requirements', 'Abuse cases are a separate practice.']],
      k: 'Deployed environment.' },
    { id: 'c2x9', l: 'c2l6', q: 'If security is built into each SDLC phase, the slides say:',
      o: [['The software is more likely to be secure by default, and later changes are less likely to compromise security', 'Correct.'], ['Testing is no longer needed', 'Testing is still a phase.'], ['The software is guaranteed to be secure', 'Higher probability, not a guarantee.'], ['Maintenance disappears', 'Maintenance still happens.']],
      k: 'Secure by default, more likely.' },
    { id: 'c2x10', l: 'c2l7', q: 'In the membership example, threat modeling or penetration testing is the security concern of which phase?',
      o: [['Verification', 'Correct.'], ['Requirements', 'Requirements give "only own info".'], ['Design', 'Design gives the session-token check.'], ['Maintenance', 'Maintenance gives patching.']],
      k: 'Verification.' },
    { id: 'c2x11', l: 'c2l1', q: 'Which of these is a reason for using the SDLC, according to the slides?',
      o: [['It increases visibility of project planning to all involved stakeholders', 'Correct.'], ['It removes the need for a testing team', 'No.'], ['It makes security bugs impossible', 'No.'], ['It replaces customer feedback', 'No.']],
      k: 'Visibility.' },
    { id: 'c2x12', l: 'c2l6', q: 'Which practice develops the answer to "how do you send updates to users when a vulnerability is reported?"',
      o: [['Security operations', 'Correct.'], ['Abuse cases', 'Anti-requirements.'], ['Risk analysis', 'Design flaws.'], ['Code review', 'Bugs in code.']],
      k: 'Incident response.' },
    { id: 'c2x13', l: 'c2l6', open: true, q: 'Draw (or list) the six software security practices on the five SDLC phases, and explain in one sentence what each practice does.',
      m: '<p><b>Requirements</b>: security requirements and <b>abuse cases</b> (anti-requirements: what the software should not do, such as unauthorized access).</p><p><b>Design</b>: <b>risk analysis</b>, which fixes design flaws by identifying, assessing and implementing key security controls (not implementation bugs).</p><p><b>Coding</b>: <b>code review + static analysis</b>, which assesses the code to find and fix bugs.</p><p><b>Testing</b>: <b>security testing</b> (functional: verify security mechanisms; adversarial: verify resistance to the attacks found in risk analysis), then <b>penetration testing</b> of the software in its deployed environment.</p><p><b>Maintenance</b>: <b>security operations</b>, which means incident response: what happens when a vulnerability is reported, how to communicate with users, how to send updates.</p>' },
    { id: 'c2x14', l: 'c2l4', open: true, q: 'Explain what the SDL is, list its goals, and explain how its activities are handled when it is extended to agile.',
      m: '<p>The SDL is a software development process used to reduce software maintenance costs and increase software reliability concerning security-related bugs.</p><p>It helps integrate security and privacy into the organization\'s SDLC, reduces the number of security vulnerabilities and privacy problems, and reduces the severity of the vulnerabilities that remain.</p><p>It was developed in the waterfall era, so it is usually shown as linear from requirements to release. In agile, some activities are integrated into the normal sprint schedule (for example security code reviews), while others are pursued out-of-band, separately from the sprints (for example penetration testing and threat modeling).</p>' }
  ]
});

window.COURSE.cards.push(
  { c: 2, f: 'SDLC definition', b: 'A systematic process for building software that ensures the quality and correctness of the software built. Each phase\'s deliverables feed into the next.' },
  { c: 2, f: 'Why SDLC (7)', b: 'Planning, scheduling, estimating · standard activities and deliverables · tracking and control · visibility to stakeholders · development speed · client relations · lower project risk and overhead.' },
  { c: 2, f: 'Six SDLC phases', b: 'Requirement gathering and analysis → design → implementation/coding → testing → deployment → maintenance.' },
  { c: 2, f: 'SRS feasibility checks', b: 'Economic · Legal · Operation · Technical · Schedule.' },
  { c: 2, f: 'HLD vs LLD', b: 'HLD: module names, brief functionality, DB tables, architecture diagrams. LLD: functional logic, inputs/outputs, DB tables, interface details, error messages.' },
  { c: 2, f: 'Longest SDLC phase', b: 'Implementation / coding.' },
  { c: 2, f: 'UAT', b: 'User Acceptance Testing: a replica of production is created and the customer tests with the developers before final release.' },
  { c: 2, f: 'Maintenance activities', b: 'Bug fixing (untested scenarios) · upgrade (newer software versions) · enhancement (new features).' },
  { c: 2, f: 'Waterfall', b: 'Plan-driven, sequential phases. Weak: too restrictive, users rarely know what they want, poor communication and false assumptions.' },
  { c: 2, f: 'Waterfall phases', b: 'Requirements analysis and definition → system and software design → implementation and unit testing → integration and system testing → operation and maintenance.' },
  { c: 2, f: 'Iterative incremental phases', b: 'Inception (scope) → elaboration (working architecture) → construction (code) → transition (production). Needs complete requirements to break down.' },
  { c: 2, f: 'Agile', b: 'Flexibility over requirements; small incremental builds; sprints of 2-4 weeks approved by the product owner. Weak: needs skilled people, lack of documentation.' },
  { c: 2, f: 'SDL definition', b: 'A development process to reduce maintenance costs and increase reliability concerning security bugs. Reduces the number and the severity of vulnerabilities.' },
  { c: 2, f: 'SDL in agile', b: 'In-sprint: security code reviews. Out-of-band: penetration testing, threat modeling.' },
  { c: 2, f: 'SDL examples', b: 'Microsoft SDL (process/checklist) · OWASP CLASP (role-based activities) · SSE-CMM (maturity model) · Touchpoints (seven best practices).' },
  { c: 2, f: 'Seven touchpoints', b: 'Code review · architectural risk analysis · penetration testing · risk-based security tests · abuse cases · security requirements · security operations.' },
  { c: 2, f: 'Practices on SDLC phases', b: 'Requirements: abuse cases · Design: risk analysis · Coding: code review + static analysis · Testing: security testing, pen testing · Maintenance: security operations.' },
  { c: 2, f: 'Abuse cases', b: 'Anti-requirements: what the software should not do. Example: unauthorized access.' },
  { c: 2, f: 'Functional vs adversarial security testing', b: 'Functional: verify security mechanisms work. Adversarial: verify resistance to attacks generated during risk analysis.' },
  { c: 2, f: 'Security operations', b: 'Incident response: what happens when a vulnerability is reported, how to communicate with users, how to send updates.' }
);
