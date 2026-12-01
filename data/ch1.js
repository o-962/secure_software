/* Chapter 1: Introduction to Software Security
   Source: Topic 1 slides (PSUT 13434, adapted from Core Software Security, Ransome and Misra).
   Question format: o[0] is always the correct option (the app shuffles it into the exam format).
   Distractors are written to be plausible: true facts about a neighboring concept, or common misreadings. */
window.COURSE = window.COURSE || { chapters: [], cards: [], mock: [] };
window.COURSE.chapters.push({
  id: 'ch1',
  n: 1,
  label: 'Chapter 1',
  short: 'Chapter 1',
  title: 'Introduction to Software Security',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'c1l1',
      t: 'Why Insecure Code Is the Real Problem',
      src: 'Slides 4-6',
      body: `
<p>The chapter opens with three questions and three short answers. Learn them exactly, because they set up the whole course.</p>
<div class="tbl"><table>
<tr><th>Question on the slide</th><th>Answer</th></tr>
<tr><td>What really causes a majority of today's information security problems?</td><td><b>Insecure code</b> and <b>unaware users</b>.</td></tr>
<tr><td>What is the primary target of hackers, cybercriminals, and nation-state cyber warriors?</td><td><b>Insecure code.</b></td></tr>
<tr><td>What has become the highest <b>unnecessary</b> cost in software development?</td><td>Flaws from insecure code <b>already released to the market</b>, which must be fixed after discovery when they should have been fixed during development.</td></tr>
</table></div>
<div class="ex"><b>Real example: a university portal.</b> The login page builds its SQL query by gluing the user's text into it. Nobody notices during development. A year later a student types a crafted input and reads everyone's grades. Now the university pays for an emergency fix, a security audit, notifying students, and its reputation. If the developer had used a parameterized query on day one, the cost would have been a few minutes.</div>
<div class="trap"><b>Watch the word "unnecessary".</b> The cost is called unnecessary because it was avoidable: the flaw <i>should</i> have been fixed during development. Fixing after release is not just "a cost", it is a cost you did not have to pay.</div>

<h4>Why one bug matters so much</h4>
<p>The next slide adds three facts:</p>
<p>A single defect in millions of lines of code can cause a system failure, especially in safety-critical systems (medical devices, cars, aircraft) · Typically more than 35% of project costs go to software design · Eliminating software risk early in the development cycle is better, because vulnerabilities are easier and less expensive to fix there</p>
<figure class="dg"><div class="stair">
<div class="st s1"><b>Design</b><span>cheapest: change a diagram or a decision</span></div>
<div class="st s2"><b>Coding</b><span>change some lines and re-test</span></div>
<div class="st s3"><b>Testing</b><span>fix, re-test, maybe redesign a module</span></div>
<div class="st s4"><b>After release</b><span>patch, deploy to every user, handle the damage</span></div>
</div><figcaption>The later a vulnerability is found, the more it costs to fix. This is the reason behind "eliminate risk early".</figcaption></figure>

<h4>How do you know your software is secure?</h4>
<p>The slides ask you to think: have you written software where security mattered? What are your indicators? How would you convince others? There is no single test that proves it, which leads to the key idea:</p>
<blockquote>Security is not black-and-white. It is a <b>process</b>, not a state.</blockquote>
<p>Three consequences are listed on the slide:</p>
<ul>
<li><b>Security is until proven "insecure".</b> You can never prove software is 100% secure; you can only find that it is not. Software is treated as secure until someone finds a way in.</li>
<li><b>Feeling safer is different from being safer.</b> Adding a padlock icon or a CAPTCHA can make users <i>feel</i> safe while the database is still open to SQL injection.</li>
<li><b>Protection can be costly.</b> Every control costs time, money, or usability, so you choose controls that are worth their cost.</li>
</ul>
<div class="ex"><b>Feeling vs being safer.</b> A bank app adds a big green "Secured" badge on the login screen (feeling). Behind it, passwords are stored in plain text (not being). The badge changed how users feel, not the real risk.</div>`,
      quiz: [
        { id: 'c1l1q1', l: 'c1l1', q: 'According to the slides, what really causes a majority of today\'s information security problems?',
          o: [['Insecure code and unaware users', 'Correct. Both parts are on the slide.'],
              ['Weak network firewalls and outdated routers', 'The chapter argues that network security alone is not enough; it is not named as the main cause.'],
              ['Nation-state attackers with unlimited budgets', 'They are attackers; the slide asks what they target (insecure code), not what causes the problem.'],
              ['Insecure code only, since users cannot cause security problems', 'Half right: the slide names unaware users too.']],
          k: 'Insecure code + unaware users.' },
        { id: 'c1l1q2', l: 'c1l1', q: 'A company releases an app, then discovers a SQL injection flaw and spends weeks patching every installation. The slides call this kind of cost:',
          o: [['The highest unnecessary cost, because the flaw should have been fixed during development', 'Correct. "Unnecessary" because it was avoidable.'],
              ['A normal maintenance cost that every software project must plan for', 'The slide stresses it should have been fixed earlier, so it is not "normal".'],
              ['Part of the 35% of project costs allocated to software design', 'The 35% is planned design spending, not post-release fixes.'],
              ['A network security cost, since the attack came over the network', 'The flaw is in the code, so it is a software security cost.']],
          k: 'Released flaws = highest unnecessary cost.' },
        { id: 'c1l1q3', l: 'c1l1', q: 'Why do the slides recommend eliminating software risk early in the development cycle?',
          o: [['Vulnerabilities are easier and less expensive to fix early', 'Correct, almost word for word.'],
              ['Attackers only target software that is still under development', 'Attackers target released, insecure code.'],
              ['Early in the cycle, security tools can remove all vulnerabilities automatically', 'The chapter says no magical tool removes all vulnerabilities.'],
              ['Design takes more than 35% of the budget, so security should be cut from it', 'The 35% fact is about design cost, not a reason to cut security.']],
          k: 'Early = easier + cheaper.' },
        { id: 'c1l1q4', l: 'c1l1', q: 'A team adds a large "100% Secure" badge to its login page but still stores passwords in plain text. Which idea from the slides does this show?',
          o: [['The difference between feeling safer and being safer', 'Correct. The badge changes feelings, not the actual risk.'],
              ['Security is until proven "insecure"', 'Related, but the point here is the gap between appearance and reality.'],
              ['Protection can be costly', 'The badge is cheap; cost is not the issue.'],
              ['Security is a state that can be reached and then certified', 'The opposite: security is a process, not a state.']],
          k: 'Feeling safer ≠ being safer.' },
        { id: 'c1l1q5', l: 'c1l1', q: '"Security is a process, not a state." Which statement best explains this?',
          o: [['Software is never finally "secure"; new threats appear, so security work continues for the whole life of the product', 'Correct.'],
              ['Once software passes one security test, it stays secure until the next major version', 'That treats security as a state you reach.'],
              ['Security is handled by a separate team after the software is finished', 'That is the "afterthought" approach the chapter criticizes.'],
              ['Security only matters in safety-critical systems such as medical devices', 'Safety-critical systems are an example of impact, not a limit on where security matters.']],
          k: 'Never finished.' },
        { id: 'c1l1q6', l: 'c1l1', q: 'Which fact about software defects is stated on the slides?',
          o: [['A single defect in millions of lines of code can result in a system failure', 'Correct.'],
              ['A defect only causes failure if there are more than 35 defects per million lines', 'Invented number; 35% is about design cost.'],
              ['Safety-critical systems are immune to single defects because they are tested more', 'The slide uses safety-critical systems as the example where one defect can be fatal.'],
              ['Defects found after release are cheaper to fix because more information is available', 'The opposite.']],
          k: 'One defect can be enough.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c1l2',
      t: 'From Network Security to Software Security',
      src: 'Slides 7-9 (Motivation)',
      body: `
<h4>The old belief</h4>
<p>In the past, stakeholders did not see software security as a high priority. They believed a <b>secure network infrastructure</b> (firewalls, routers, intrusion detection) would protect everything.</p>
<h4>Why it failed</h4>
<p>Network security alone proved <b>inadequate</b>. Attackers came through <b>valid authentication channels</b>: the same login forms, URLs, and inputs that normal users use. A firewall lets that traffic through because it looks legitimate.</p>
<p>The three techniques named on the slide: Cross-Site Scripting (XSS) · SQL injection · Buffer overflow exploitation</p>
<div class="ex"><b>Real example.</b> A store's firewall allows HTTPS traffic to the website, as it must. An attacker types <code>' OR '1'='1</code> into the login form. To the firewall this is an ordinary HTTPS request; to the badly written code it is a command that logs the attacker in. The network did its job, the software did not.</div>
<p>Result: system <b>assets were compromised</b>, and both <b>data</b> and <b>organizational integrity</b> were damaged.</p>

<h4>Stopgap measures, in order</h4>
<p>The industry tried to fix software problems from the outside, one layer at a time:</p>
<figure class="dg"><div class="flow wrap"><div class="bx">Platform security<br><small>OS security</small></div><div class="ar">→</div><div class="bx">Network / perimeter security</div><div class="ar">→</div><div class="bx hi">Application security<br><small>IP filtering · lockdown executables · patches</small></div></div><figcaption>A <b>stopgap</b> is a temporary fix that fills a hole until a real solution exists.</figcaption></figure>

<h4>The problem with patches</h4>
<p>A patch can fix one security problem but open, or re-open, another · Companies cannot always give each patch the attention it deserves · A patch may skip the regular software development cycle (no full design review, no full testing) · The result can be more security problems than the patch was meant to fix</p>
<div class="ex"><b>Real example.</b> A hotfix adds an "admin bypass" so support can unlock accounts quickly. It is rushed out without review. It fixes the lockout bug but creates a new back door.</div>

<h4>The real fix: build it in</h4>
<p>In software engineering you were taught how to <b>build</b> software, but not much about <b>breaking</b> it. The slides conclude:</p>
<ul>
<li>We still need <b>defense-in-depth</b> (several layers of protection) to protect assets.</li>
<li>But fundamentally the problem is a <b>software security flaw</b>, so it must be fixed through a <b>Secure Software Development (SDL)</b> approach.</li>
<li>An SDL makes security <b>inherent</b> in design and development, <b>not an afterthought</b> added in production.</li>
<li>The product must work right (<b>quality</b>) and also be <b>secure</b>. The aim: build a system that cannot be broken into.</li>
</ul>
<div class="trap"><b>Common trap:</b> the slides do <i>not</i> say network security is useless. They say it is <b>not enough on its own</b>. Defense-in-depth is still needed, plus secure code.</div>`,
      quiz: [
        { id: 'c1l2q1', l: 'c1l2', q: 'Why did network security alone prove inadequate against attacks such as SQL injection and XSS?',
          o: [['Attackers came through valid channels, such as login forms, that the network must allow', 'Correct. The traffic looks legitimate, so the flaw in the code is what gets exploited.'],
              ['Firewalls at the time could not handle HTTPS encryption', 'Not the reason given on the slides.'],
              ['Network devices themselves contained buffer overflows', 'Possible in real life, but the slides point at application code.'],
              ['Companies stopped buying network security equipment', 'They kept it; it just was not enough.']],
          k: 'Valid authentication channels.' },
        { id: 'c1l2q2', l: 'c1l2', q: 'Which order of "stopgap" security measures matches the slides?',
          o: [['Platform (OS) security, then network/perimeter security, then application security', 'Correct.'],
              ['Network security, then platform security, then application security', 'Platform (OS) security came first.'],
              ['Application security, then network security, then platform security', 'Reversed.'],
              ['Platform security, then application security, then network security', 'Application security is the latest stage.']],
          k: 'Platform → network → application.' },
        { id: 'c1l2q3', l: 'c1l2', q: 'A company rushes a hotfix for a login bug without the usual review. It fixes the bug but lets any user reset any password. Which point from the slides does this illustrate?',
          o: [['A patch can fix one problem but open another, especially when it skips the regular development cycle', 'Correct.'],
              ['Network security alone is inadequate against application attacks', 'True statement, but this scenario is about a patch.'],
              ['Security is until proven insecure', 'Not the main point of this scenario.'],
              ['Quality code is not necessarily secure code', 'Related, but the slide about patches fits exactly.']],
          k: 'Patches can create new holes.' },
        { id: 'c1l2q4', l: 'c1l2', q: 'According to the slides, what does implementing an SDL ensure?',
          o: [['Security is inherent in design and development, not an afterthought added in production', 'Correct.'],
              ['Network firewalls are no longer needed', 'Defense-in-depth is still needed.'],
              ['Every vulnerability is fixed by a patch within 24 hours of release', 'The SDL aims to avoid relying on patches.'],
              ['Security work is done only by a dedicated security team at the end', 'That is the afterthought approach.']],
          k: 'Built in, not bolted on.' },
        { id: 'c1l2q5', l: 'c1l2', q: 'Which statement about defense-in-depth matches the chapter\'s conclusion?',
          o: [['It is still needed, but the root problem is a software flaw that must be fixed through secure development', 'Correct. Both halves are on the slide.'],
              ['It fully replaces the need for secure coding', 'The slide says the fundamental fix is in the software.'],
              ['It is an outdated idea that the SDL replaced', 'The slide says "we do need defense-in-depth".'],
              ['It only applies to operating system security', 'It means layered protection anywhere.']],
          k: 'Layers + secure code.' },
        { id: 'c1l2q6', l: 'c1l2', q: 'Which attack is NOT named on the motivation slide as a way users penetrated valid authentication channels?',
          o: [['Distributed denial of service (DDoS)', 'Correct: not listed. The slide names XSS, SQL injection, and buffer overflow.'],
              ['Cross-Site Scripting (XSS)', 'Listed.'],
              ['SQL injection', 'Listed.'],
              ['Buffer overflow exploitation', 'Listed.']],
          k: 'XSS, SQLi, buffer overflow.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c1l3',
      t: 'Insecure Design and Why Software Security',
      src: 'Slides 10-13',
      body: `
<h4>What "insecure design" means</h4>
<blockquote>A broad category of weaknesses, expressed as <b>"missing or ineffective control design"</b>: weaknesses that exist because security was not implemented in the application at the time of development.</blockquote>
<p>Two forms: <b>missing</b> control (there is no lock at all) and <b>ineffective</b> control (there is a lock, but it does not work against the real threat).</p>
<div class="ex"><b>Missing:</b> an online exam system has no limit on login attempts, so a script can try thousands of passwords. <b>Ineffective:</b> it has a limit, but the limit is stored in a cookie the user can delete.</div>

<h4>Governments took notice</h4>
<p>The UK Defence department identified Cyber Software Security Design as a <b>top priority</b> area · The US formed a new branch of the military, the <b>US Cyber Command (May 2010)</b></p>
<h4>The NIST study</h4>
<div class="formula">Software errors cost the U.S. economy about <b>$59.5 billion</b> every year.<br>More than one-third of that, <b>$22.2 billion</b>, could be eliminated by better design and testing infrastructure that finds and removes defects <b>earlier</b>.</div>
<div class="trap"><b>Numbers to memorize:</b> $59.5B total, $22.2B avoidable (more than one third), from <b>NIST</b> (National Institute of Standards and Technology).</div>

<h4>Training security-conscious engineers: three levels</h4>
<figure class="dg"><div class="stair">
<div class="st s1"><b>Security awareness</b><span>knowing the mistake and its result: no parameterized SQL → SQL injection; no input validation → XSS</span></div>
<div class="st s2"><b>Security knowledge</b><span>knowing how to do it right: how to write parameterized queries, how to validate all input</span></div>
<div class="st s3"><b>Do real security tasks</b><span>launch a SQL injection attack, launch an XSS attack (in a lab)</span></div>
<div class="st s4"><b>Embrace best practice</b><span>the goal: it becomes the normal way you write code</span></div>
</div><figcaption>Each level builds on the one before.</figcaption></figure>
<div class="ex"><b>Example.</b> Sara knows SQL injection exists (awareness). She learns how to use <code>PreparedStatement</code> (knowledge). In the lab she breaks a vulnerable login herself (doing). Now she writes every query with parameters without thinking twice (best practice).</div>

<h4>So why software security?</h4>
<p>The slide gives five reasons: Most software contains numerous flaws and bugs that attackers exploit (see the CWE list at cwe.mitre.org) · New threats emerge every day · Vulnerabilities in software are increasing exponentially · Programmers have a long history of repeating the same security mistakes · Organizations need more people to change infrastructure and fix security issues, which increases project cost</p>
<div class="note"><b>CWE</b> (Common Weakness Enumeration) is a public list of known software weakness types, kept by MITRE. The chapter also points to the NVD (National Vulnerability Database), the CVSS calculator for scoring severity, and Microsoft's bug bounty program.</div>`,
      quiz: [
        { id: 'c1l3q1', l: 'c1l3', q: 'Insecure design is described on the slides as:',
          o: [['Missing or ineffective control design', 'Correct, the exact phrase.'],
              ['Poor coding that introduces small bugs', 'That is an implementation vulnerability.'],
              ['Using an interpreted language instead of a compiled one', 'Not a definition of insecure design.'],
              ['A network configuration that leaves ports open', 'That is a network issue, not software design.']],
          k: 'Missing or ineffective control design.' },
        { id: 'c1l3q2', l: 'c1l3', q: 'An app limits login attempts, but stores the attempt counter in a cookie that the user can delete. Under insecure design, this is a:',
          o: [['Ineffective control: the control exists but does not stop the threat', 'Correct.'],
              ['Missing control: there is no protection at all', 'There is a control; it just does not work.'],
              ['Implementation issue specific to compiled languages', 'Not about C/C++.'],
              ['Quality issue, not a security issue', 'Brute-force protection is a security control.']],
          k: 'Exists but useless → ineffective.' },
        { id: 'c1l3q3', l: 'c1l3', q: 'According to the NIST study on the slides, how much do software errors cost the U.S. economy each year, and how much could be eliminated?',
          o: [['About $59.5 billion, of which $22.2 billion could be eliminated', 'Correct.'],
              ['About $22.2 billion, of which $59.5 billion could be eliminated', 'Reversed; the avoidable part cannot exceed the total.'],
              ['About $59.5 billion, all of which could be eliminated', 'Only more than one third.'],
              ['About $35 billion, of which half could be eliminated', 'Invented numbers.']],
          k: '$59.5B, $22.2B avoidable.' },
        { id: 'c1l3q4', l: 'c1l3', q: 'A developer knows that forgetting input validation leads to cross-site scripting, but does not yet know how to validate input correctly. Which level has the developer reached?',
          o: [['Security awareness', 'Correct. Knowing the mistake and its result is awareness.'],
              ['Security knowledge', 'Knowledge = knowing how to do it right.'],
              ['Doing real security tasks', 'That means actually launching attacks in practice.'],
              ['Embracing best practice', 'That is the final goal.']],
          k: 'Awareness = what goes wrong.' },
        { id: 'c1l3q5', l: 'c1l3', q: 'Which is NOT one of the slide\'s reasons for "Why Software Security?"',
          o: [['Network firewalls already block most application attacks', 'Correct: not a reason, and the opposite of what the chapter says.'],
              ['New threats emerge every day', 'A listed reason.'],
              ['Programmers keep repeating the same security mistakes', 'A listed reason.'],
              ['Vulnerabilities are increasing exponentially', 'A listed reason.']],
          k: 'Five reasons.' },
        { id: 'c1l3q6', l: 'c1l3', q: 'What did the US government create in May 2010, according to the slides?',
          o: [['The US Cyber Command, a new branch of the military', 'Correct.'],
              ['The National Vulnerability Database', 'NVD is linked on the slides but not dated May 2010.'],
              ['The CVSS scoring system', 'A scoring system, not mentioned with that date.'],
              ['The Common Weakness Enumeration list', 'Maintained by MITRE; not the May 2010 event.']],
          k: 'May 2010 → US Cyber Command.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c1l4',
      t: 'Asset, Threat, Vulnerability, Risk',
      src: 'Slides 15-18',
      body: `
<p>These terms are the vocabulary of the whole course. The slide uses one example, a university database, for all of them:</p>
<div class="tbl"><table>
<tr><th>Term</th><th>Meaning</th><th>University example</th></tr>
<tr><td><b>Asset</b></td><td>Something valuable that needs to be protected.</td><td>Student grades and personal information in the database.</td></tr>
<tr><td><b>Threat</b></td><td>The possibility that a harmful event or attack will occur to an asset.</td><td>Someone may try to steal or modify student grades.</td></tr>
<tr><td><b>Vulnerability</b></td><td>A weakness in a system or its design that could be exploited by a threat.</td><td>The application has a weakness in how it handles user input.</td></tr>
<tr><td><b>Attack surface</b></td><td>The total set of points where an attacker could enter a system or extract data.</td><td>Login page, web forms, APIs, other exposed parts.</td></tr>
<tr><td><b>Attacker</b></td><td>A person or process that attempts to access restricted areas without authorization.</td><td>An unauthorized person trying to access another student's information.</td></tr>
<tr><td><b>Exploit</b></td><td>The mechanism or technique used to take advantage of a vulnerability.</td><td>Specially crafted input that uses the input-handling weakness.</td></tr>
<tr><td><b>Security attack</b></td><td>An attempt to gain unauthorized access to information or resources, or to cause harm.</td><td>Trying to access or modify another student's grades.</td></tr>
<tr><td><b>Risk</b></td><td>The likelihood that a threat will exploit a vulnerability and cause an undesirable consequence.</td><td>The possibility that the weakness is exploited and student data is compromised.</td></tr>
</table></div>

<h4>The picture slides</h4>
<p>The diamond slide shows it as a story:</p>
<figure class="dg"><div class="flow wrap">
<div class="bx">Asset<br><small>the diamond</small></div>
<div class="bx">Threat<br><small>a thief who may come</small></div>
<div class="bx">Vulnerability<br><small>the diamond on an open table, door open</small></div>
<div class="bx">Risk<br><small>the thief running off with it</small></div>
<div class="bx hi">Control<br><small>the diamond locked in a cage</small></div>
</div><figcaption>A <b>control</b> (countermeasure) is what reduces the risk: it does not remove the thief, it removes the opportunity.</figcaption></figure>
<p>The crocodile slide: a person walking down a sloping line toward crocodiles. The <b>person</b> is the asset, the <b>crocodiles</b> are the threat, the <b>slope</b> toward the water is the vulnerability, and the <b>chance of falling in and being bitten</b> is the risk.</p>

<h4>Example: loss of confidentiality</h4>
<figure class="dg"><div class="flow"><div class="bx">Threat<br><small>Information disclosure</small></div><div class="ar">→ threatens →</div><div class="bx hi">Confidentiality</div><div class="ar">→ by exploiting →</div><div class="bx">Vulnerability<br><small>Weak password</small></div></div><figcaption>Slide 16</figcaption></figure>

<h4>How to tell them apart</h4>
<div class="trap"><b>Quick test:</b>
<ul>
<li>Is it valuable? → <b>asset</b></li>
<li>Is it a harmful thing that <i>might</i> happen? → <b>threat</b></li>
<li>Is it a <i>weakness</i> in your system? → <b>vulnerability</b></li>
<li>Is it the <i>technique or tool</i> used? → <b>exploit</b></li>
<li>Is it the actual <i>attempt</i>? → <b>attack</b></li>
<li>Is it a <i>likelihood</i> of damage? → <b>risk</b></li>
<li>Is it every <i>door</i> into the system? → <b>attack surface</b></li>
</ul></div>
<div class="ex"><b>Banking app example.</b> Asset: customer balances. Threat: fraudsters may transfer money out. Vulnerability: the transfer API does not check that the account belongs to the logged-in user. Exploit: changing the account number in the request. Attack: a fraudster actually sends that request. Risk: how likely this is and how much damage it would do. Control: a server-side ownership check.</div>`,
      quiz: [
        { id: 'c1l4q1', l: 'c1l4', q: 'In a hospital system, patient medical records are the:',
          o: [['Asset', 'Correct. Something valuable that needs protection.'],
              ['Threat', 'The threat is someone who may steal or change them.'],
              ['Vulnerability', 'A vulnerability is a weakness, not the valuable data.'],
              ['Attack surface', 'The attack surface is the entry points, like the login page.']],
          k: 'Valuable → asset.' },
        { id: 'c1l4q2', l: 'c1l4', q: 'An API lets any logged-in user change the "studentId" in a request and see another student\'s grades. This weakness is a:',
          o: [['Vulnerability', 'Correct. A weakness that a threat could exploit.'],
              ['Threat', 'The threat is the possibility someone abuses it.'],
              ['Exploit', 'The exploit would be the crafted request itself.'],
              ['Risk', 'Risk is the likelihood of the weakness being exploited with harm.']],
          k: 'Weakness → vulnerability.' },
        { id: 'c1l4q3', l: 'c1l4', q: 'An attacker sends a specially crafted input string that takes advantage of the application\'s input-handling weakness. The crafted input is the:',
          o: [['Exploit', 'Correct. The mechanism or technique used to take advantage of a vulnerability.'],
              ['Vulnerability', 'The vulnerability is the weakness in input handling.'],
              ['Asset', 'The asset is the data being protected.'],
              ['Attack surface', 'The input field is part of the attack surface; the crafted string is the exploit.']],
          k: 'Technique → exploit.' },
        { id: 'c1l4q4', l: 'c1l4', q: 'Which definition matches RISK on the slides?',
          o: [['The likelihood that a threat will exploit a vulnerability and cause an undesirable consequence', 'Correct.'],
              ['The possibility that a harmful event or attack will occur to an asset', 'That is the definition of threat.'],
              ['A weakness in a system or its design that could be exploited', 'That is vulnerability.'],
              ['An attempt to gain unauthorized access to information or cause harm', 'That is a security attack.']],
          k: 'Risk = likelihood of threat × vulnerability → harm.' },
        { id: 'c1l4q5', l: 'c1l4', q: 'The login page, web forms, and public APIs of a system, taken together, are its:',
          o: [['Attack surface', 'Correct. The total set of points where an attacker could enter or extract data.'],
              ['Assets', 'They are entry points, not the valuables.'],
              ['Vulnerabilities', 'They may contain vulnerabilities, but an entry point is not a weakness by itself.'],
              ['Controls', 'Controls protect; these are exposed points.']],
          k: 'All entry points → attack surface.' },
        { id: 'c1l4q6', l: 'c1l4', q: 'In the diamond picture slide, putting the diamond inside a locked cage represents a:',
          o: [['Control (countermeasure)', 'Correct. It reduces the risk by removing the opportunity.'],
              ['Vulnerability', 'The vulnerability was the open table and open door.'],
              ['Threat', 'The threat is the thief.'],
              ['Risk', 'The risk was the thief running away with the diamond.']],
          k: 'Cage → control.' },
        { id: 'c1l4q7', l: 'c1l4', q: 'In the slide\'s "loss of confidentiality" example, which pairing is correct?',
          o: [['Threat: information disclosure · Vulnerability: weak password', 'Correct. Disclosure threatens confidentiality by exploiting a weak password.'],
              ['Threat: weak password · Vulnerability: information disclosure', 'Reversed.'],
              ['Threat: confidentiality · Vulnerability: weak password', 'Confidentiality is the property under threat, not the threat.'],
              ['Threat: information disclosure · Vulnerability: confidentiality', 'Confidentiality is what is lost, not the weakness.']],
          k: 'Disclosure → threatens confidentiality → by exploiting weak password.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c1l5',
      t: 'Design vs Implementation Vulnerabilities',
      src: 'Slides 19-20',
      body: `
<p>The slides give two definitions of a vulnerability:</p>
<blockquote>A design flaw or poor coding that allows an attacker to exploit software for a malicious purpose.</blockquote>
<blockquote>"Vulnerabilities are errors that an attacker can exploit. Either a flaw in the design or a flaw in the implementation."</blockquote>
<p>So every vulnerability comes from one of two places:</p>
<div class="two">
<div class="card"><h5>Design vulnerability</h5><p>A mistake that prevents the program from operating securely <b>no matter how perfectly the coders implement it</b>.</p><p>Often found in the security features themselves. Slide example: <b>lack of passwords</b>.</p></div>
<div class="card"><h5>Implementation vulnerability</h5><p>Caused by <b>security bugs in the actual coding</b>.</p><p>Poor coding, or tiny flaws that can lead to catastrophe. Slide example: <b>easily-guessed passwords</b>.</p></div>
</div>
<div class="ex"><b>Same feature, two kinds of flaw.</b> A file-sharing app: if the design says "anyone with the link can download, no login", then perfect code still leaks files (design). If the design requires login but the developer forgot to check it on the download endpoint, the fix is a line of code (implementation).</div>
<div class="trap"><b>The test:</b> "If the programmers wrote perfect code, would the problem still be there?" Yes → design. No → implementation.</div>
<h4>Which is harder?</h4>
<p><b>Design vulnerabilities are the hardest defects to handle.</b> Fixing them means changing the architecture, not a line of code, and everything built on the design may have to change too. That is why the chapter keeps pushing security into the early phases.</p>
<p>Protecting against vulnerabilities requires <b>engineering</b> secure software, not just fixing bugs one by one.</p>`,
      quiz: [
        { id: 'c1l5q1', l: 'c1l5', q: 'A system was designed with no password or any other authentication for its admin panel. The code follows the design perfectly. This is a:',
          o: [['Design vulnerability', 'Correct. Perfect code still cannot make it secure.'],
              ['Implementation vulnerability', 'The coding is perfect; the plan is wrong.'],
              ['Quality defect only, not a vulnerability', 'Missing authentication is exploitable.'],
              ['Environment issue outside the software', 'It is in the software design.']],
          k: 'Perfect code still insecure → design.' },
        { id: 'c1l5q2', l: 'c1l5', q: 'The design requires a strong password policy, but a developer accidentally lets "1234" pass the check. This is a:',
          o: [['Implementation vulnerability', 'Correct. A coding bug; the design was fine.'],
              ['Design vulnerability', 'The design asked for strong passwords.'],
              ['Insecure design: a missing control', 'The control was designed; the code is wrong.'],
              ['Not a vulnerability, because users chose the password', 'The system allowed an easily guessed password, which the slide gives as an example.']],
          k: 'Slide: easily-guessed passwords → implementation.' },
        { id: 'c1l5q3', l: 'c1l5', q: 'Which type of vulnerability do the slides call the hardest defects to handle?',
          o: [['Design vulnerabilities', 'Correct.'],
              ['Implementation vulnerabilities', 'Usually fixed by changing code.'],
              ['Vulnerabilities in interpreted languages', 'Not mentioned as the hardest.'],
              ['Missing audit logs', 'A design issue, but the slide talks about design vulnerabilities in general.']],
          k: 'Design = hardest.' },
        { id: 'c1l5q4', l: 'c1l5', q: 'Where do the slides say design vulnerabilities are often found?',
          o: [['In the security features themselves', 'Correct.'],
              ['In third-party libraries only', 'Not on the slide.'],
              ['In the user interface layout', 'Not on the slide.'],
              ['In compiled languages such as C/C++', 'That is about implementation issues like buffer overflow.']],
          k: 'Security features.' },
        { id: 'c1l5q5', l: 'c1l5', q: 'Which alternative definition of vulnerability is given on the slides?',
          o: [['Errors that an attacker can exploit, either a flaw in the design or a flaw in the implementation', 'Correct.'],
              ['Any bug that makes software crash', 'A crash is not always exploitable.'],
              ['The likelihood that a threat will cause harm', 'That is risk.'],
              ['A technique used to take advantage of a weakness', 'That is an exploit.']],
          k: 'Design flaw or implementation flaw.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c1l6',
      t: 'Common Secure Design Issues',
      src: 'Slides 22-23',
      body: `
<p>The slides group common design mistakes into five families. Learn the family names and one example each.</p>

<h4>1. Poor use of cryptography</h4>
<p>Creating your own cryptography · Choosing the wrong cryptography · Hard-coded secrets · Mishandling private information</p>
<div class="ex"><b>Examples.</b> Writing a "custom" encryption that XORs data with a fixed key (own crypto). Hashing passwords with MD5 (wrong crypto). Putting the database password in the app's source code on GitHub (hard-coded secret). Writing credit card numbers into a log file (mishandling private information).</div>

<h4>2. Tracking users and their permissions</h4>
<p>Weak or missing session management · Weak or missing authentication · Weak or missing authorization</p>
<div class="two">
<div class="card"><h5>Authentication</h5><p>"Who are you?" Login, passwords, two-factor.</p></div>
<div class="card"><h5>Authorization</h5><p>"What are you allowed to do?" A student can view grades but not edit them.</p></div>
</div>
<div class="ex"><b>Session example.</b> A session ID that never expires and stays valid after logout: anyone who copies it later is logged in as you.</div>

<h4>3. Flawed input validation</h4>
<p>Not performing validation in a secure manner · Not centralizing validation routines · Not securing component boundaries</p>
<div class="ex"><b>Examples.</b> Validating only in JavaScript in the browser, which an attacker can skip (not secure). Each page writes its own validation, and one page forgets (not centralized). The web server validates input, but the internal service trusts whatever the web server sends it, so a second entry point bypasses everything (component boundary).</div>

<h4>4. Weak structural security</h4>
<ul>
<li><b>Large attack surface:</b> too many open entry points (unused APIs, debug pages left on).</li>
<li><b>Running a process at too high a privilege level</b>, which breaks the <b>principle of least privilege</b> (give each part only the access it needs). Example: a web app connects to the database as <code>root</code>; one SQL injection now means full control.</li>
<li><b>No defense in depth:</b> defense in depth is an approach where a series of defensive mechanisms are layered to protect valuable data. Without it, one broken control means total loss.</li>
<li><b>Not failing securely:</b> when the product hits an error, it falls back to a <i>less secure</i> state, such as choosing the weakest encryption algorithm. Failing securely means an error leads to the safe state (deny access, keep strong settings).</li>
</ul>
<div class="ex"><b>Failing securely, example.</b> The permission service times out. Insecure: "could not check, so allow". Secure: "could not check, so deny and show an error".</div>

<h4>5. Missing audit logs</h4>
<p>No record of who did what and when. After an attack, you cannot tell what happened, what was taken, or who did it.</p>
<div class="trap"><b>Common confusion:</b> "running as root" belongs to <b>weak structural security</b> (least privilege), not to "tracking users and permissions", even though both talk about permissions. Tracking users = the app's users. Least privilege = the process itself.</div>`,
      quiz: [
        { id: 'c1l6q1', l: 'c1l6', q: 'A developer stores the database password directly inside the application\'s source code. Which design issue family is this?',
          o: [['Poor use of cryptography (hard-coded secret)', 'Correct. "Hard-coded secret" is listed under cryptography.'],
              ['Flawed input validation', 'Nothing to do with user input.'],
              ['Tracking users and their permissions', 'About user sessions, authentication, authorization.'],
              ['Missing audit logs', 'About recording activity.']],
          k: 'Hard-coded secret → cryptography family.' },
        { id: 'c1l6q2', l: 'c1l6', q: 'A web application connects to its database using the administrator (root) account, even though it only needs to read and insert orders. This violates:',
          o: [['The principle of least privilege (weak structural security)', 'Correct. The process runs at too high a privilege level.'],
              ['Weak authorization under tracking users and permissions', 'Close, but that is about the app\'s users, not the process privilege.'],
              ['Failing securely', 'Failing securely is about error behavior.'],
              ['Centralized input validation', 'Not about validation.']],
          k: 'Process too privileged → least privilege.' },
        { id: 'c1l6q3', l: 'c1l6', q: 'When a TLS handshake fails, the software automatically retries using the weakest available encryption algorithm. This is an example of:',
          o: [['Not failing securely', 'Correct, almost the slide\'s exact example.'],
              ['Creating your own cryptography', 'The algorithm is standard; the problem is falling back.'],
              ['Large attack surface', 'Not about entry points.'],
              ['Missing authentication', 'Not about identity.']],
          k: 'Error → less secure state = not failing securely.' },
        { id: 'c1l6q4', l: 'c1l6', q: 'Each page of a website writes its own input checks, and the new "contact us" page forgot to. Which input validation issue is this?',
          o: [['Not centralizing validation routines', 'Correct. A central routine would be used by every page.'],
              ['Not securing component boundaries', 'That is about trust between components.'],
              ['Large attack surface', 'Related but not the specific listed issue.'],
              ['Mishandling private information', 'Not about private data.']],
          k: 'Scattered checks → not centralized.' },
        { id: 'c1l6q5', l: 'c1l6', q: 'Which item is listed under "tracking users and their permissions"?',
          o: [['Weak or missing session management', 'Correct.'],
              ['Running a process at too high a privilege level', 'Weak structural security.'],
              ['Choosing the wrong cryptography', 'Cryptography.'],
              ['Not centralizing validation routines', 'Input validation.']],
          k: 'Sessions, authentication, authorization.' },
        { id: 'c1l6q6', l: 'c1l6', q: 'After a data breach, the company cannot find out which account accessed the stolen records or when. Which design issue made this impossible?',
          o: [['Missing audit logs', 'Correct.'],
              ['No defense in depth', 'That would explain why the breach succeeded, not why it cannot be traced.'],
              ['Weak or missing authentication', 'Does not explain the lack of records.'],
              ['Hard-coded secrets', 'Not about tracing actions.']],
          k: 'Can\'t trace → missing audit logs.' },
        { id: 'c1l6q7', l: 'c1l6', q: 'What does "defense in depth" mean, as defined on the slides?',
          o: [['A series of defensive mechanisms layered to protect valuable data', 'Correct.'],
              ['One very strong firewall at the network edge', 'That is a single layer.'],
              ['Giving each process only the minimum permissions it needs', 'That is least privilege.'],
              ['Falling back to a safe state when an error happens', 'That is failing securely.']],
          k: 'Layers.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c1l7',
      t: 'Implementation Issues by Language',
      src: 'Slide 24',
      body: `
<p>Implementation issues depend on the kind of language. The slide groups them like this:</p>
<div class="tbl"><table>
<tr><th>Language type</th><th>Examples</th><th>Typical issue</th></tr>
<tr><td><b>Compiled</b></td><td>C / C++</td><td><b>Buffer overflow / stack smashing</b></td></tr>
<tr><td><b>Interpreted</b></td><td>Shell scripting, PHP</td><td><b>Command injection</b> (shell) · <b>Remote file inclusion</b> (PHP)</td></tr>
<tr><td><b>Virtual machine</b></td><td>Java, C#</td><td>A program crafted so that almost any memory error in its address space lets it <b>take control of the JVM</b></td></tr>
<tr><td><b>Generic (any web app)</b></td><td>Any language</td><td><b>SQL injection</b> · <b>Cross-site scripting</b></td></tr>
</table></div>

<h4>What each one is, in one line</h4>
<ul>
<li><b>Buffer overflow:</b> writing more data into a fixed-size memory buffer than it can hold, overwriting nearby memory. <b>Stack smashing</b> is the version that overwrites the call stack, including the return address, so the attacker can redirect execution.</li>
<li><b>Command injection:</b> user input is placed inside a shell command, so the attacker adds their own command. Example: a "ping" page runs <code>ping $host</code>, and the attacker enters <code>8.8.8.8; rm -rf /</code>.</li>
<li><b>Remote file inclusion (PHP):</b> the page includes a file named by the user, e.g. <code>include($_GET['page'])</code>, and the attacker points it at a script on their own server.</li>
<li><b>SQL injection:</b> input changes the meaning of a SQL query. Fix: parameterized queries.</li>
<li><b>Cross-site scripting (XSS):</b> input containing script is shown to other users and runs in their browsers. Fix: validate input and encode output.</li>
</ul>
<div class="trap"><b>Why does C have buffer overflow and Java mostly not?</b> C does not check array bounds; Java and C# do. That is why the slide's Java issue is about attacking the <b>JVM itself</b> through memory errors, not ordinary overflows.</div>
<div class="note"><b>Generic means language-independent:</b> SQL injection and XSS happen in PHP, Java, C#, Python, or anything else that builds queries or HTML from user input.</div>`,
      quiz: [
        { id: 'c1l7q1', l: 'c1l7', q: 'Buffer overflow and stack smashing are listed on the slides as typical implementation issues for:',
          o: [['Compiled languages such as C/C++', 'Correct.'],
              ['Interpreted languages such as PHP', 'PHP is listed with remote file inclusion.'],
              ['Virtual machine languages such as Java', 'Java is listed with attacks on the JVM.'],
              ['All languages equally, as generic issues', 'The generic issues are SQL injection and XSS.']],
          k: 'C/C++ → buffer overflow.' },
        { id: 'c1l7q2', l: 'c1l7', q: 'A PHP page runs include($_GET[\'page\']), and an attacker passes the URL of a script on their own server. This is:',
          o: [['Remote file inclusion', 'Correct.'],
              ['Command injection', 'That injects shell commands.'],
              ['Stack smashing', 'A memory attack in compiled languages.'],
              ['Cross-site scripting', 'XSS runs script in another user\'s browser.']],
          k: 'PHP + include a remote file → RFI.' },
        { id: 'c1l7q3', l: 'c1l7', q: 'A network tool page runs the shell command "ping " + userInput. An attacker enters "8.8.8.8; cat /etc/passwd". This is:',
          o: [['Command injection', 'Correct. Input becomes part of a shell command.'],
              ['SQL injection', 'No database query is involved.'],
              ['Remote file inclusion', 'No file is being included.'],
              ['Buffer overflow', 'No memory is being overrun.']],
          k: 'Shell + input → command injection.' },
        { id: 'c1l7q4', l: 'c1l7', q: 'Which implementation issues does the slide call "generic", meaning they can appear in any language?',
          o: [['SQL injection and cross-site scripting', 'Correct.'],
              ['Buffer overflow and stack smashing', 'Specific to compiled languages like C/C++.'],
              ['Command injection and remote file inclusion', 'Listed under interpreted languages.'],
              ['Attacks that take control of the JVM', 'Listed under virtual machine languages.']],
          k: 'Generic = SQLi + XSS.' },
        { id: 'c1l7q5', l: 'c1l7', q: 'For virtual machine languages (Java, C#), the slide describes an attack in which:',
          o: [['A program is crafted so that almost any memory error in its address space lets it take control of the JVM', 'Correct.'],
              ['A shell command is built from user input', 'That is command injection (interpreted languages).'],
              ['A remote PHP file is included', 'That is PHP.'],
              ['The code is compiled without bounds checking', 'Java checks bounds; this describes C.']],
          k: 'Java → take control of the JVM.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c1l8',
      t: 'Software Security: Concept and Mindset',
      src: 'Slides 26-32',
      body: `
<h4>Software security is a creative and evolutionary process</h4>
<div class="two">
<div class="card"><h5>Creative process</h5><p>Multiple <b>perspectives</b> (models) · multiple <b>layers of abstraction</b> (models)</p></div>
<div class="card"><h5>Evolutionary process</h5><p><b>Incremental</b> developments · <b>backtracking</b> over designs · <b>requirements reformulation</b>, elaboration, and volatility (requirements keep changing)</p></div>
</div>

<h4>The software security concept cycle</h4>
<figure class="dg"><div class="flow wrap">
<div class="bx">Threat</div><div class="ar">exploits →</div>
<div class="bx">Vulnerability</div><div class="ar">leads to →</div>
<div class="bx">Risk</div><div class="ar">can damage →</div>
<div class="bx">Asset</div><div class="ar">and cause an →</div>
<div class="bx">Exploit</div><div class="ar">can be countermeasured by a →</div>
<div class="bx hi">Control</div><div class="ar">→ back to threat</div>
</div><figcaption>Slide 27. Read it as one sentence: a threat exploits a vulnerability, which leads to risk that can damage an asset; the exploit can be countermeasured by a control, which acts against the threat.</figcaption></figure>
<div class="ex"><b>Walk through it.</b> Threat: a hacker who wants exam answers. Vulnerability: the upload page accepts any file type. Risk: they upload a script and read the answers. Asset: the exam file. Exploit: a PHP web shell disguised as an image. Control: allow only image types, store uploads outside the web root.</div>

<h4>Software security is NOT a black art</h4>
<p>It is not a secret skill for a few experts. <b>Do not just leave it to the experts.</b> Take responsibility for knowing security yourself. Experts can find a severe vulnerability in source code and craft the exploit, but there are endless clever ways to break software, and experts cannot see all of them for you.</p>
<p>Tools and experts help, but: You can't just deploy a magical tool and expect all vulnerabilities to disappear · You can't outsource all of your security knowledge · Even if you use a security library, you must know how to use it properly</p>
<div class="ex"><b>Library misuse example.</b> A team uses a strong encryption library but leaves the key as <code>"secret123"</code> in the code. The library is fine; the use is wrong.</div>
<p>Software security is a reality <b>everyone</b> must face, not just developers but <b>all stakeholders</b>. It is a <b>learnable mindset</b>: the ability to <b>prevent unintended functionality</b>, at all layers of the stack and in all parts of the system.</p>
<div class="note"><b>"Unintended functionality"</b> means the software can do something its designers never meant it to do, like "show me other people's orders". Security is about removing those hidden abilities.</div>

<h4>Four developer attitudes toward risk</h4>
<p>Risk management is important, but developers often fall into one of three bad attitudes. The fourth is the goal:</p>
<div class="tbl"><table>
<tr><th>Attitude</th><th>What it sounds like</th></tr>
<tr><td><b>Denial</b> ✗</td><td>"I don't have to think about this. Let me just code." · "Leave it to the experts." · "I could never understand this anyway."</td></tr>
<tr><td><b>Irrational fear</b> ✗</td><td>"Everything is possible now!!!" · "Every mitigation is necessary!!!"</td></tr>
<tr><td><b>Bag of tricks</b> ✗</td><td>"Let's just try these tricks that worked in the past." · "We've done these 10 things. That's a lot. Close enough, right?"</td></tr>
<tr><td><b>Reasoned, balanced, defensive mindset</b> ✓</td><td>"If we do <b>X</b>, we mitigate <b>Y</b>, which is worthwhile because of <b>Z</b>."</td></tr>
</table></div>
<div class="ex"><b>Reasoned example.</b> "If we add rate limiting on login (X), we mitigate password-guessing attacks (Y), which is worthwhile because our users reuse weak passwords and the login page is public (Z)."</div>
<div class="trap"><b>Irrational fear vs reasoned:</b> both want security. Fear applies every control without asking if it is worth the cost; reasoned thinking connects each control to a specific threat and a reason.</div>`,
      quiz: [
        { id: 'c1l8q1', l: 'c1l8', q: 'In the software security concept diagram, what does a threat do to a vulnerability?',
          o: [['Exploits it', 'Correct: "Threat exploits vulnerability".'],
              ['Leads to it', '"Leads to" connects vulnerability to risk.'],
              ['Countermeasures it', 'A control countermeasures the exploit.'],
              ['Damages it', '"Can damage" connects risk to the asset.']],
          k: 'Threat → exploits → vulnerability.' },
        { id: 'c1l8q2', l: 'c1l8', q: 'In the concept diagram, what can an exploit be countermeasured by?',
          o: [['A control', 'Correct.'],
              ['A risk', 'Risk comes from the vulnerability.'],
              ['An asset', 'The asset is what gets damaged.'],
              ['Another threat', 'Not in the diagram.']],
          k: 'Exploit → countermeasured by → control.' },
        { id: 'c1l8q3', l: 'c1l8', q: 'A developer says: "Security? I don\'t need to think about that. The security team will handle it. Let me just code." This attitude is:',
          o: [['Denial', 'Correct. "Let me just code" and "leave it to the experts" are on the slide.'],
              ['Irrational fear', 'Fear overreacts; this ignores the issue.'],
              ['Bag of tricks', 'That relies on past tricks.'],
              ['A reasoned, balanced, defensive mindset', 'The opposite.']],
          k: 'Ignore it → denial.' },
        { id: 'c1l8q4', l: 'c1l8', q: 'A team lead says: "We already enabled HTTPS, a firewall, and CAPTCHA, plus seven other things. That\'s a lot. Close enough." This attitude is:',
          o: [['Bag of tricks', 'Correct. "We\'ve done these 10 things. Close enough, right?"'],
              ['Denial', 'They do think about security, just not with reasons.'],
              ['Irrational fear', 'They are not demanding every mitigation.'],
              ['A reasoned, balanced, defensive mindset', 'No link between controls and threats.']],
          k: 'Counting tricks → bag of tricks.' },
        { id: 'c1l8q5', l: 'c1l8', q: 'Which statement reflects the reasoned, balanced, defensive mindset?',
          o: [['"If we hash passwords with a slow algorithm, we mitigate offline cracking after a leak, which is worthwhile because we store millions of accounts."', 'Correct. X, Y, and Z are all there.'],
              ['"Attackers can do anything now, so we must add every possible mitigation."', 'Irrational fear.'],
              ['"Let\'s reuse the same five security settings from our last project."', 'Bag of tricks.'],
              ['"Security is too complex; we will let the experts decide."', 'Denial.']],
          k: 'If X, mitigate Y, worthwhile because Z.' },
        { id: 'c1l8q6', l: 'c1l8', q: 'Which statement about security tools and libraries matches the slides?',
          o: [['Even with a security library, you must know how to use it properly', 'Correct.'],
              ['A good scanning tool will make all vulnerabilities disappear', 'The slide says you cannot deploy a magical tool.'],
              ['Security knowledge can be fully outsourced to a consultant', 'The slide says you cannot outsource all of it.'],
              ['Using a security library guarantees secure code', 'Misuse is still possible.']],
          k: 'No magical tool; know your library.' },
        { id: 'c1l8q7', l: 'c1l8', q: 'Software security is described on the slides as an "evolutionary process". Which item belongs to that description?',
          o: [['Backtracking over designs', 'Correct. Evolutionary: incremental developments, backtracking, requirements reformulation.'],
              ['Multiple perspectives (models)', 'That belongs to the creative process.'],
              ['Multiple layers of abstraction', 'That belongs to the creative process.'],
              ['Leaving it to the experts', 'That is the denial attitude.']],
          k: 'Creative = perspectives + abstraction. Evolutionary = incremental + backtracking + changing requirements.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c1l9',
      t: 'Quality Versus Secure Code',
      src: 'Slides 34-35',
      body: `
<blockquote>Secure code is not necessarily quality code, and quality code is not necessarily secure code.</blockquote>
<p><b>Quality</b> is usually measured by ease of use, reusability, and maintainability. <b>Security</b> is measured by <b>confidentiality, integrity, and availability</b> (the CIA triad):</p>
<p>Confidentiality: only authorized people can read the data · Integrity: data cannot be changed without authorization · Availability: the system works when users need it</p>
<div class="ex"><b>Quality but not secure.</b> A developer writes a clean, fast, reusable, well-documented profile API. But it returns any user's profile to anyone who asks. The slide's verdict: if code lets an unauthorized user access the application's assets, <b>the code is useless</b>.</div>
<div class="ex"><b>Secure but not quality.</b> A system checks permissions everywhere, but its code is so tangled that no one can change it safely, and every change risks breaking a check.</div>
<p>The conclusion: <b>you cannot have quality without security, or security without quality.</b> The two attributes <b>complement</b> each other.</p>

<h4>ISO/IEC 25010 quality characteristics</h4>
<p>The slide lists eight characteristics, each with a simple question and an example:</p>
<div class="tbl"><table>
<tr><th>Characteristic</th><th>Simple question</th><th>Example from the slide</th></tr>
<tr><td><b>Functional suitability</b></td><td>Does it do what it should?</td><td>A banking app lets users check balance, transfer money, and view transactions correctly.</td></tr>
<tr><td><b>Performance efficiency</b></td><td>Is it fast and efficient?</td><td>A page loads quickly instead of taking 30 seconds.</td></tr>
<tr><td><b>Compatibility</b></td><td>Can it work with other systems?</td><td>Works in Chrome, Firefox, Safari; two systems can exchange information and work together.</td></tr>
<tr><td><b>Usability</b></td><td>Is it easy to use?</td><td>Clear buttons: Transfer Money → Enter Amount → Confirm, instead of complicated menus.</td></tr>
<tr><td><b>Reliability</b></td><td>Can I depend on it?</td><td>The banking system does not crash when 1,000 people use it at once.</td></tr>
<tr><td><b>Security</b></td><td>Is it protected?</td><td>Protecting passwords and personal data, preventing unauthorized access and attacks like SQL injection.</td></tr>
<tr><td><b>Maintainability</b></td><td>Is it easy to fix or change?</td><td>Well-organized code makes a payment bug easy to find and fix; messy code makes it hard.</td></tr>
<tr><td><b>Portability</b></td><td>Is it easy to move to another environment?</td><td>Runs on Windows, Linux, and macOS with little modification.</td></tr>
</table></div>
<div class="trap"><b>Close pairs the exam can mix up:</b>
<ul>
<li><b>Compatibility</b> (works with other <i>systems/browsers</i>) vs <b>Portability</b> (moves to another <i>environment/OS</i>).</li>
<li><b>Reliability</b> (doesn't crash under load) vs <b>Performance efficiency</b> (fast).</li>
<li><b>Functional suitability</b> (does the right thing) vs <b>Usability</b> (easy to do it).</li>
</ul></div>
<div class="note">Notice that <b>security is one of the quality characteristics</b> in ISO/IEC 25010. That is the standard's way of saying the two cannot be separated.</div>`,
      quiz: [
        { id: 'c1l9q1', l: 'c1l9', q: 'A developer writes efficient, reusable, easy-to-maintain code, but it lets unauthorized users read customer data. According to the slides, this code is:',
          o: [['Useless, because quality code that allows unauthorized access is not acceptable', 'Correct. The slide says "the code is useless".'],
              ['Good quality code with a minor security note', 'The slide is much stronger than that.'],
              ['Secure, because maintainable code is easy to fix later', 'Easy to fix later does not make it secure now.'],
              ['Acceptable, because quality and security are measured separately', 'They are measured differently, but you need both.']],
          k: 'Quality without security = useless.' },
        { id: 'c1l9q2', l: 'c1l9', q: 'Security is measured in terms of:',
          o: [['Confidentiality, integrity, and availability', 'Correct, the CIA triad.'],
              ['Ease of use, reusability, and maintainability', 'Those measure quality.'],
              ['Speed, memory use, and response time', 'Performance efficiency.'],
              ['Portability, compatibility, and usability', 'Other quality characteristics.']],
          k: 'Security = CIA.' },
        { id: 'c1l9q3', l: 'c1l9', q: 'A banking system crashes every time 1,000 users log in at the same time. Which ISO/IEC 25010 characteristic is weak?',
          o: [['Reliability', 'Correct, the slide\'s own example.'],
              ['Performance efficiency', 'About speed; crashing is about dependability.'],
              ['Portability', 'About moving environments.'],
              ['Functional suitability', 'The functions are correct; it just doesn\'t stay up.']],
          k: 'Can I depend on it? → reliability.' },
        { id: 'c1l9q4', l: 'c1l9', q: 'A desktop application runs on Windows, Linux, and macOS with little modification. Which characteristic does this show?',
          o: [['Portability', 'Correct.'],
              ['Compatibility', 'Compatibility is working with other systems or browsers.'],
              ['Usability', 'About ease of use.'],
              ['Maintainability', 'About ease of fixing.']],
          k: 'Move to another environment → portability.' },
        { id: 'c1l9q5', l: 'c1l9', q: 'A website works correctly in Chrome, Firefox, and Safari, and can exchange data with the bank\'s payment system. Which characteristic is this?',
          o: [['Compatibility', 'Correct.'],
              ['Portability', 'Portability is moving to another OS/environment.'],
              ['Reliability', 'About not failing.'],
              ['Functional suitability', 'About doing the right thing.']],
          k: 'Works with other systems → compatibility.' },
        { id: 'c1l9q6', l: 'c1l9', q: 'Which statement matches the slides\' conclusion about quality and security?',
          o: [['You cannot have quality without security or security without quality; they complement each other', 'Correct.'],
              ['Quality code is always secure code', 'The slide says it is not necessarily.'],
              ['Security matters more than quality, so quality can be ignored', 'You need both.'],
              ['Quality and security are the same attribute measured twice', 'They are measured differently.']],
          k: 'Complement each other.' },
        { id: 'c1l9q7', l: 'c1l9', q: 'A developer needs to fix a payment bug. Because the code is well organized, she finds and fixes it in ten minutes. Which characteristic is this?',
          o: [['Maintainability', 'Correct, the slide\'s example.'],
              ['Reliability', 'About not crashing.'],
              ['Functional suitability', 'About correct functions.'],
              ['Performance efficiency', 'About speed of the software, not of fixing it.']],
          k: 'Easy to fix/change → maintainability.' }
      ]
    }
  ],

  groups: [
    { id: 'c1g1', after: 'c1l3', t: 'Practice: Why Software Security', qs: [
      { id: 'c1g1q1', l: 'c1l2', q: 'A company has a strong firewall, yet attackers read its customer database through the website\'s search box. Which TWO ideas from the chapter explain this?',
        o: [['Network security alone is inadequate; the flaw is insecure code reached through valid channels', 'Correct.'],
            ['The firewall was misconfigured; insecure design does not apply to search boxes', 'The firewall did its job; the code failed.'],
            ['Patches create new problems; users were unaware', 'No patch is described.'],
            ['Security is a state; the firewall certified the site as secure', 'Security is a process, not a state.']],
        k: 'Valid channel + insecure code.' },
      { id: 'c1g1q2', l: 'c1l3', q: 'A trainee completes a lab in which they launch a SQL injection attack against a test site. Which training level is this, and why is it on the list?',
        o: [['Doing real security tasks; breaking software teaches what building software alone does not', 'Correct. The slides note SE teaches building more than breaking.'],
            ['Security awareness; it shows that SQL injection exists', 'Awareness is knowing the mistake; this is hands-on.'],
            ['Security knowledge; it teaches how to write parameterized queries', 'Knowledge is how to do it right; attacking is doing.'],
            ['Embracing best practice; attacking is the final goal', 'The final goal is writing secure code by default.']],
        k: 'Build vs break.' },
      { id: 'c1g1q3', l: 'c1l1', q: 'A manager says: "Fixing security after release is fine, it\'s just part of maintenance." Which TWO facts from the chapter contradict this?',
        o: [['Released flaws are the highest unnecessary cost, and fixing risk early is easier and cheaper', 'Correct.'],
            ['More than 35% of costs go to design, and security is a process', 'True facts, but they do not directly answer the claim.'],
            ['Network security is inadequate, and patches always succeed', 'Patches can create new problems.'],
            ['Users are unaware, and the US formed Cyber Command', 'Not related to the claim.']],
        k: 'Unnecessary cost + early is cheaper.' },
      { id: 'c1g1q4', l: 'c1l3', q: 'According to NIST, about how much of the $59.5 billion annual cost could be removed, and by what?',
        o: [['$22.2 billion, by better design and testing infrastructure that finds defects earlier', 'Correct.'],
            ['$22.2 billion, by stronger network firewalls', 'Not network security.'],
            ['All of it, by moving to memory-safe languages', 'Not on the slide.'],
            ['$35 billion, by allocating 35% of the budget to design', 'Mixing two different facts.']],
        k: 'Earlier detection.' },
      { id: 'c1g1q5', l: 'c1l2', q: 'Which statement best summarizes the chapter\'s answer to "network security vs secure code"?',
        o: [['Keep defense-in-depth, but fix the root cause with a secure development approach (SDL)', 'Correct.'],
            ['Replace all network security with secure code', 'Defense-in-depth is still needed.'],
            ['Network security is enough if patches are applied quickly', 'Patches can open new holes.'],
            ['Security belongs in production, after quality is reached', 'Not an afterthought.']],
        k: 'Both, with SDL at the root.' }
    ]},
    { id: 'c1g2', after: 'c1l6', t: 'Practice: Terms and Vulnerabilities', qs: [
      { id: 'c1g2q1', l: 'c1l4', q: 'An e-commerce site has an admin page at /admin with no login (1). A competitor finds it and deletes product listings (2). Which mapping is correct?',
        o: [['(1) vulnerability, a design issue · (2) security attack', 'Correct. No authentication by design; deleting listings is the attack.'],
            ['(1) threat · (2) risk', 'The missing login is a weakness, and deleting listings is an actual attack.'],
            ['(1) implementation vulnerability · (2) exploit', 'No login at all is a design flaw, and deleting is the attack, not the technique.'],
            ['(1) attack surface · (2) asset', 'The page is part of the attack surface, but the missing login is the vulnerability.']],
        k: 'Missing control = design; the attempt = attack.' },
      { id: 'c1g2q2', l: 'c1l5', q: 'The design requires strong encryption, but the developer used a hard-coded key copied from a tutorial. Which classification fits best?',
        o: [['Implementation vulnerability, and a cryptography design issue (hard-coded secret)', 'Correct. The design was fine; the coding introduced a hard-coded secret.'],
            ['Design vulnerability only, because cryptography is always a design topic', 'The design asked for strong encryption; the code broke it.'],
            ['Not a vulnerability, because a standard algorithm is used', 'A known key breaks any algorithm.'],
            ['A threat, because attackers might find the key', 'The key in the code is a weakness, so a vulnerability.']],
        k: 'Good design, bad code.' },
      { id: 'c1g2q3', l: 'c1l6', q: 'An internal microservice trusts every request from the web server without checking it. An attacker reaches the microservice directly from another entry point. Which issue is this?',
        o: [['Not securing component boundaries (flawed input validation)', 'Correct.'],
            ['Weak authentication of end users', 'The issue is trust between components.'],
            ['Creating your own cryptography', 'No cryptography involved.'],
            ['Missing audit logs', 'Logging would not prevent this.']],
        k: 'Trust between components.' },
      { id: 'c1g2q4', l: 'c1l4', q: 'A security report says: "There is a 60% chance that the unpatched upload feature will be used to leak student files this year." This sentence describes the:',
        o: [['Risk', 'Correct. A likelihood that a threat exploits a vulnerability with a bad result.'],
            ['Threat', 'The threat is the harmful event itself.'],
            ['Vulnerability', 'The vulnerability is the unpatched upload feature.'],
            ['Exploit', 'The exploit would be the technique used.']],
        k: 'Likelihood → risk.' },
      { id: 'c1g2q5', l: 'c1l6', q: 'A system has a firewall, but behind it the database has no access control and stores data unencrypted. One firewall bypass exposes everything. Which design issue is this?',
        o: [['No defense in depth', 'Correct. Only one layer protects the data.'],
            ['Large attack surface', 'The problem is the missing layers, not the number of doors.'],
            ['Not failing securely', 'Not about error handling.'],
            ['Choosing the wrong cryptography', 'There is no cryptography at all, and the main issue is single-layer protection.']],
        k: 'One layer → no defense in depth.' },
      { id: 'c1g2q6', l: 'c1l5', q: 'Why are design vulnerabilities harder to handle than implementation vulnerabilities?',
        o: [['Fixing them means changing the design, so perfect code cannot fix them and much may need rebuilding', 'Correct.'],
            ['They only appear in compiled languages', 'Design flaws exist in any language.'],
            ['Tools find them automatically, so developers ignore them', 'Tools are weakest at design flaws.'],
            ['They are always caused by unaware users', 'They come from the design.']],
        k: 'Perfect code still insecure.' }
    ]},
    { id: 'c1g3', after: 'c1l9', t: 'Practice: Mindset and Quality', qs: [
      { id: 'c1g3q1', l: 'c1l8', q: 'After a breach, a manager orders: "Enable every security feature in every product, now, no matter the cost." Which attitude is this, and what does the chapter recommend instead?',
        o: [['Irrational fear; a reasoned mindset that justifies each control by the risk it mitigates', 'Correct.'],
            ['Denial; leaving it to the experts', 'Denial ignores security; this overreacts.'],
            ['Bag of tricks; repeating past tricks', 'Not repeating tricks, demanding everything.'],
            ['A reasoned mindset; nothing needs to change', 'No reasoning is given.']],
        k: '"Every mitigation is necessary!!!"' },
      { id: 'c1g3q2', l: 'c1l9', q: 'A login page is fast, works in all browsers, and is easy to use, but it stores passwords in plain text. Which conclusion is correct?',
        o: [['It has good performance, compatibility, and usability, but fails security, so it is not acceptable', 'Correct.'],
            ['It is quality code, so it is secure', 'Quality code is not necessarily secure.'],
            ['It fails portability because passwords cannot move between systems', 'Not portability.'],
            ['It is reliable, so security does not matter', 'Reliability is not security.']],
        k: 'Need both.' },
      { id: 'c1g3q3', l: 'c1l8', q: 'Map the concept cycle to this story: an attacker (1) uses an unvalidated upload form (2) to plant a web shell (3) and steal exam files (4). The school then restricts file types (5).',
        o: [['(1) threat · (2) vulnerability · (3) exploit · (4) asset · (5) control', 'Correct.'],
            ['(1) attacker · (2) exploit · (3) vulnerability · (4) risk · (5) control', 'The form is the weakness, the web shell is the exploit, and the files are the asset.'],
            ['(1) threat · (2) attack surface · (3) risk · (4) asset · (5) patch', 'The web shell is the technique, so exploit.'],
            ['(1) risk · (2) vulnerability · (3) exploit · (4) asset · (5) control', 'The attacker is the threat, not the risk.']],
        k: 'Threat → vulnerability → exploit → asset → control.' },
      { id: 'c1g3q4', l: 'c1l8', q: 'A team uses a well-known crypto library but sets its key to "admin123". What does the chapter say about this?',
        o: [['Even with a security library, you must know how to use it properly', 'Correct.'],
            ['Using a library means security is outsourced, so it is fine', 'You cannot outsource all security knowledge.'],
            ['This is creating your own cryptography', 'They used a real library; the problem is the key.'],
            ['This is a compatibility problem', 'A security problem.']],
        k: 'Know how to use the library.' },
      { id: 'c1g3q5', l: 'c1l9', q: 'Which ISO/IEC 25010 characteristic is described by the question "Does it do what it should?"',
        o: [['Functional suitability', 'Correct.'],
            ['Usability', '"Is it easy to use?"'],
            ['Reliability', '"Can I depend on it?"'],
            ['Compatibility', '"Can it work with other systems?"']],
        k: 'Does it do what it should?' }
    ]}
  ],

  exam: [
    { id: 'c1x1', l: 'c1l1', q: 'What is the primary target of hackers, cybercriminals, and nation-state cyber warriors?',
      o: [['Insecure code', 'Correct.'],
          ['Unaware users', 'They are half of the cause of problems, but the slide names insecure code as the primary target.'],
          ['Network routers', 'Not on the slide.'],
          ['Government databases', 'Not the slide\'s answer.']],
      k: 'Insecure code.' },
    { id: 'c1x2', l: 'c1l4', q: 'Which term means "the total set of points where an attacker could enter a system or extract data"?',
      o: [['Attack surface', 'Correct.'],
          ['Vulnerability', 'A single weakness.'],
          ['Security attack', 'An attempt.'],
          ['Exploit', 'A technique.']],
      k: 'All the doors.' },
    { id: 'c1x3', l: 'c1l6', q: 'Choosing MD5 to store passwords belongs to which design issue?',
      o: [['Poor use of cryptography: choosing the wrong cryptography', 'Correct.'],
          ['Poor use of cryptography: creating your own cryptography', 'MD5 is a public algorithm, not homemade.'],
          ['Tracking users: weak authentication', 'Close, but the listed item is about the crypto choice.'],
          ['Flawed input validation', 'Not about input.']],
      k: 'Wrong algorithm.' },
    { id: 'c1x4', l: 'c1l7', q: 'Stack smashing is a form of:',
      o: [['Buffer overflow, typical of compiled languages like C/C++', 'Correct.'],
          ['Command injection, typical of shell scripts', 'Different attack.'],
          ['SQL injection, a generic issue', 'Different attack.'],
          ['Remote file inclusion, typical of PHP', 'Different attack.']],
      k: 'Buffer overflow / stack smashing.' },
    { id: 'c1x5', l: 'c1l2', q: 'Which statement about patches matches the slides?',
      o: [['A patch can fix one security problem but open or re-open others', 'Correct.'],
          ['Patches always go through the full development cycle', 'They may not.'],
          ['Patches are the main part of an SDL', 'The SDL aims to build security in from the start.'],
          ['Patches make network security unnecessary', 'Not related.']],
      k: 'Patches can backfire.' },
    { id: 'c1x6', l: 'c1l8', q: 'Software security is called a "learnable mindset". What ability does it describe?',
      o: [['The ability to prevent unintended functionality at all layers and in all parts of the system', 'Correct.'],
          ['The ability to write code faster than attackers can read it', 'Not on the slide.'],
          ['The ability to pass a security certification exam', 'Not on the slide.'],
          ['The ability to configure a firewall correctly', 'Network security, not the mindset described.']],
      k: 'Prevent unintended functionality.' },
    { id: 'c1x7', l: 'c1l9', q: 'A banking app has clear buttons "Transfer Money → Enter Amount → Confirm" instead of complicated menus. Which characteristic is this?',
      o: [['Usability', 'Correct.'],
          ['Functional suitability', 'That is whether the transfer works correctly.'],
          ['Performance efficiency', 'About speed.'],
          ['Compatibility', 'About other systems.']],
      k: 'Easy to use.' },
    { id: 'c1x8', l: 'c1l5', q: 'Which pairing of vulnerability type and slide example is correct?',
      o: [['Design: lack of passwords · Implementation: easily-guessed passwords', 'Correct.'],
          ['Design: easily-guessed passwords · Implementation: lack of passwords', 'Reversed.'],
          ['Design: buffer overflow · Implementation: missing audit logs', 'Buffer overflow is implementation; missing logs is design.'],
          ['Design: SQL injection · Implementation: large attack surface', 'Reversed families.']],
      k: 'Lack → design. Weak → implementation.' },
    { id: 'c1x9', l: 'c1l3', q: 'Failing to use parameterized SQL queries leads to ___, and forgetting to validate all input leads to ___.',
      o: [['SQL injection; cross-site scripting', 'Correct, from the awareness slide.'],
          ['Cross-site scripting; SQL injection', 'Reversed.'],
          ['Buffer overflow; command injection', 'Not the slide pairs.'],
          ['SQL injection; buffer overflow', 'The slide pairs input validation with XSS.']],
      k: 'Awareness examples.' },
    { id: 'c1x10', l: 'c1l6', q: 'Which is an example of weak structural security?',
      o: [['A web server process running with administrator privileges it does not need', 'Correct: least privilege.'],
          ['A session ID that never expires', 'Tracking users (session management).'],
          ['Validation done only in client-side JavaScript', 'Flawed input validation.'],
          ['Credit card numbers written into log files', 'Cryptography family: mishandling private information.']],
      k: 'Structure: attack surface, privilege, layers, failing securely.' },
    { id: 'c1x11', l: 'c1l4', open: true, q: 'Using a university student-records system, define and give an example of: asset, threat, vulnerability, exploit, and risk.',
      m: '<p><b>Asset</b>: something valuable to protect, e.g. student grades and personal information in the database.</p><p><b>Threat</b>: the possibility that a harmful event occurs to the asset, e.g. someone may try to steal or modify grades.</p><p><b>Vulnerability</b>: a weakness in the system or its design that a threat could exploit, e.g. the grade page does not handle user input safely.</p><p><b>Exploit</b>: the technique used to take advantage of the vulnerability, e.g. specially crafted input that changes the database query.</p><p><b>Risk</b>: the likelihood that the threat will exploit the vulnerability and cause harm, e.g. the chance that student information is compromised through that page.</p>' },
    { id: 'c1x12', l: 'c1l9', open: true, q: 'Explain why "quality code is not necessarily secure code", and why the slides say you cannot have one without the other. Give an example.',
      m: '<p>Quality is measured by ease of use, reusability, and maintainability; security is measured by confidentiality, integrity, and availability. So code can score well on one and badly on the other.</p><p>Example: a clean, fast, reusable profile API that returns any user\'s data to anyone. It is quality code, but because it lets unauthorized users access assets, the slide says the code is useless.</p><p>The other way, secure code that is tangled and unmaintainable will break its own checks when it is changed. That is why the two complement each other, and why ISO/IEC 25010 lists security as one of the quality characteristics.</p>' },
    { id: 'c1x13', l: 'c1l8', open: true, q: 'Describe the three unhelpful developer attitudes toward security risk and the attitude the slides recommend. Give an example sentence for the recommended one.',
      m: '<p><b>Denial</b>: "I don\'t have to think about this, let me just code", "leave it to the experts". <b>Irrational fear</b>: "everything is possible, every mitigation is necessary". <b>Bag of tricks</b>: "let\'s use the tricks that worked before; we did 10 things, close enough".</p><p>Recommended: a <b>reasoned, balanced, defensive mindset</b>: "If we do X, we mitigate Y, which is worthwhile because of Z". Example: "If we add rate limiting to login (X), we mitigate password guessing (Y), which is worthwhile because the login page is public and users reuse weak passwords (Z)."</p>' }
  ]
});

window.COURSE.cards.push(
  { c: 1, f: 'Main cause of security problems', b: 'Insecure code and unaware users.' },
  { c: 1, f: 'Primary target of attackers', b: 'Insecure code.' },
  { c: 1, f: 'Highest unnecessary cost', b: 'Flaws from insecure code already released to the market, which should have been fixed during development.' },
  { c: 1, f: 'Why fix risk early?', b: 'Vulnerabilities are easier and less expensive to fix early in the development cycle. (Also: more than 35% of project costs go to design.)' },
  { c: 1, f: 'Security is a process, not a state', b: 'Security is until proven "insecure" · Feeling safer ≠ being safer · Protection can be costly.' },
  { c: 1, f: 'Order of stopgap measures', b: 'Platform (OS) security → network/perimeter security → application security (IP filtering, lockdown executables, patches).' },
  { c: 1, f: 'Problem with patches', b: 'Can fix one problem but open or re-open others; may not get enough attention or go through the normal development cycle.' },
  { c: 1, f: 'Attacks through valid channels', b: 'Cross-Site Scripting (XSS) · SQL injection · Buffer overflow exploitation.' },
  { c: 1, f: 'SDL goal', b: 'Security is inherent in design and development, not an afterthought added in production. Still use defense-in-depth.' },
  { c: 1, f: 'Insecure design', b: 'Missing or ineffective control design: weaknesses from not implementing security at development time.' },
  { c: 1, f: 'NIST study', b: 'Software errors cost the U.S. $59.5 billion a year; $22.2 billion (over one third) could be eliminated by earlier design and testing.' },
  { c: 1, f: 'US Cyber Command', b: 'A new branch of the US military, formed May 2010.' },
  { c: 1, f: 'Training levels', b: 'Security awareness (the mistake) → security knowledge (how to do it right) → do real security tasks (launch attacks) → embrace best practice.' },
  { c: 1, f: 'Asset', b: 'Something valuable that needs to be protected.' },
  { c: 1, f: 'Threat', b: 'The possibility that a harmful event or attack will occur to an asset.' },
  { c: 1, f: 'Vulnerability', b: 'A weakness in a system or its design that could be exploited by a threat. Either a design flaw or an implementation flaw.' },
  { c: 1, f: 'Attack surface', b: 'The total set of points where an attacker could enter a system or extract data.' },
  { c: 1, f: 'Exploit', b: 'The mechanism or technique used to take advantage of a vulnerability.' },
  { c: 1, f: 'Security attack', b: 'An attempt to gain unauthorized access to information or resources, or to cause harm.' },
  { c: 1, f: 'Risk', b: 'The likelihood that a threat will exploit a vulnerability and cause an undesirable consequence.' },
  { c: 1, f: 'Design vs implementation vulnerability', b: 'Design: insecure even with perfect code (lack of passwords); hardest to handle. Implementation: a coding bug (easily-guessed passwords).' },
  { c: 1, f: 'Common secure design issues', b: 'Poor use of cryptography · tracking users and permissions · flawed input validation · weak structural security · missing audit logs.' },
  { c: 1, f: 'Weak structural security', b: 'Large attack surface · running at too high a privilege (least privilege) · no defense in depth · not failing securely.' },
  { c: 1, f: 'Not failing securely', b: 'On an error, the design falls back to a less secure state, such as the weakest encryption algorithm.' },
  { c: 1, f: 'Implementation issues by language', b: 'C/C++: buffer overflow, stack smashing · Shell: command injection · PHP: remote file inclusion · Java/C#: taking control of the JVM · Generic: SQL injection, XSS.' },
  { c: 1, f: 'Software security concept cycle', b: 'Threat exploits vulnerability → leads to risk → can damage asset → and cause an exploit → countermeasured by a control.' },
  { c: 1, f: 'Creative vs evolutionary process', b: 'Creative: multiple perspectives, multiple layers of abstraction. Evolutionary: incremental development, backtracking over designs, changing requirements.' },
  { c: 1, f: 'Developer attitudes', b: 'Denial (let me just code) · irrational fear (every mitigation is necessary) · bag of tricks (10 things, close enough) · reasoned: if X, mitigate Y, worthwhile because Z.' },
  { c: 1, f: 'Quality vs security', b: 'Quality: ease of use, reusability, maintainability. Security: confidentiality, integrity, availability. They complement each other.' },
  { c: 1, f: 'ISO/IEC 25010 characteristics', b: 'Functional suitability · performance efficiency · compatibility · usability · reliability · security · maintainability · portability.' }
);
