/* Chapter 3: Software Security Maturity Models
   Source: Topic 3 slides (PSUT 13434): Microsoft SDL practices, OWASP SAMM, NIST, SAFECode.
   Question format: o[0] is always the correct option (the app shuffles it into the exam format). */
window.COURSE = window.COURSE || { chapters: [], cards: [], mock: [] };
window.COURSE.chapters.push({
  id: 'ch3',
  n: 3,
  label: 'Chapter 3',
  short: 'Chapter 3',
  title: 'Software Security Maturity Models',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'c3l1',
      t: 'Microsoft SDL Overview and Practice 1: Training',
      src: 'Slides 4-6',
      body: `
<p>Microsoft proposed <b>sixteen mandatory security practices</b>, acknowledged as effective by security and privacy experts. They are <b>reviewed for effectiveness every year</b> (an annual evaluation process). The 16 practices sit in a pre-phase plus five phases:</p>
<figure class="dg"><div class="cycle">
<div class="ph"><b>Pre-SDL: Training</b><span>1. Training requirements</span></div>
<div class="ph"><b>Phase 1: Requirements</b><span>2. Security requirements · 3. Quality gates / bug bars · 4. Security and privacy risk assessment</span></div>
<div class="ph"><b>Phase 2: Design</b><span>5. Design requirements · 6. Attack surface reduction · 7. Threat modeling</span></div>
<div class="ph"><b>Phase 3: Implementation</b><span>8. Use approved tools · 9. Deprecate unsafe functions · 10. Static analysis</span></div>
<div class="ph"><b>Phase 4: Verification</b><span>11. Dynamic analysis · 12. Fuzz testing · 13. Threat model and attack surface review</span></div>
<div class="ph"><b>Phase 5: Release</b><span>14. Incident response plan · 15. Final security review (FSR) · 16. Release / archive</span></div>
</div><figcaption>The map of the 16 practices. Most exam questions ask "which phase / which number is X?"</figcaption></figure>
<div class="trap"><b>Memory trick: 1 + 3 + 3 + 3 + 3 + 3 = 16.</b> Training is alone (practice 1). Every phase after it has exactly three practices.</div>

<h4>Practice 1: Training requirements</h4>
<p><b>All members</b> of a software development team must receive appropriate training to stay informed about security basics and recent trends in security and privacy. Basic training covers five areas:</p>
<div class="tbl"><table>
<tr><th>Area</th><th>Topics on the slide</th></tr>
<tr><td><b>Privacy</b></td><td>Types of privacy-sensitive data (identifiable information, protected health information, regulated, business, confidential, high-risk data) · privacy design best practices (use encryption and authentication, regularly test vulnerabilities)</td></tr>
<tr><td><b>Secure coding</b></td><td>Buffer overruns (C/C++) · integer arithmetic errors (C/C++) · cross-site scripting (managed code and web) · SQL injection (managed code and web) · weak cryptography (both)</td></tr>
<tr><td><b>Secure design</b></td><td>Attack surface reduction · principle of least privilege · secure defaults</td></tr>
<tr><td><b>Threat modeling</b></td><td>Overview of threat modeling · coding constraints based on a threat model</td></tr>
<tr><td><b>Security testing</b></td><td>Differences between security testing and functional testing · risk assessment · security testing methods</td></tr>
</table></div>
<div class="trap"><b>Language pairs.</b> Buffer overruns and integer arithmetic errors are listed for <b>C and C++</b>. XSS and SQL injection are for <b>managed code and web applications</b>. Weak cryptography is for <b>both</b>.</div>
<div class="ex"><b>Integer arithmetic error in C.</b> <code>unsigned char count = 255; count++;</code> wraps around to 0. If <code>count</code> is used to size a buffer, the program allocates almost nothing and then writes past it. That is why the training pairs this with C/C++.</div>`,
      quiz: [
        { id: 'c3l1q1', l: 'c3l1', q: 'How many mandatory security practices does the Microsoft SDL propose?',
          o: [['Sixteen', 'Correct.'], ['Seven', 'Seven is the number of touchpoints (Chapter 2).'], ['Ten', 'Ten is the OWASP Top 10.'], ['Five', 'Five is the number of phases after training.']],
          k: '16 practices.' },
        { id: 'c3l1q2', l: 'c3l1', q: 'How often are the Microsoft SDL practices reviewed for effectiveness?',
          o: [['Annually, as part of an annual evaluation process', 'Correct.'], ['After every release', 'Not on the slide.'], ['Only when a breach happens', 'Not on the slide.'], ['Never; they are fixed', 'They are constantly reviewed.']],
          k: 'Every year.' },
        { id: 'c3l1q3', l: 'c3l1', q: 'Which practice comes before the Requirements phase in the Microsoft SDL?',
          o: [['Practice 1: Training requirements', 'Correct. It is the pre-SDL requirement.'], ['Practice 2: Security requirements', 'That is in phase 1.'], ['Practice 7: Threat modeling', 'Design phase.'], ['Practice 14: Incident response plan', 'Release phase.']],
          k: 'Pre-SDL = training.' },
        { id: 'c3l1q4', l: 'c3l1', q: 'In the secure coding training topics, buffer overruns and integer arithmetic errors are listed for which applications?',
          o: [['Applications using C and C++', 'Correct.'], ['Managed code and web applications', 'Those get XSS and SQL injection.'], ['Both C/C++ and web applications', 'That is weak cryptography.'], ['Mobile applications only', 'Not on the slide.']],
          k: 'C/C++.' },
        { id: 'c3l1q5', l: 'c3l1', q: 'Attack surface reduction, least privilege and secure defaults belong to which training area?',
          o: [['Secure design', 'Correct.'], ['Secure coding', 'Coding covers buffer overruns, XSS, SQLi, etc.'], ['Privacy', 'Privacy covers data types and privacy design.'], ['Security testing', 'Testing covers testing methods and risk assessment.']],
          k: 'Secure design trio.' },
        { id: 'c3l1q6', l: 'c3l1', q: 'Who must receive training under SDL Practice 1?',
          o: [['All members of the software development team', 'Correct.'], ['Only the security advisor', 'Everyone.'], ['Only developers writing C and C++', 'Everyone.'], ['Only new hires in their first month', 'Everyone, to stay informed on trends.']],
          k: 'All members.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c3l2',
      t: 'Requirements Phase: Practices 2-4',
      src: 'Slides 7-8',
      body: `
<h4>Practice 2: Security requirements</h4>
<p>Security and privacy requirements analysis is performed at <b>project inception</b> (the initial planning stages) and includes specification of <b>minimum security requirements</b>.</p>

<h4>Practice 3: Quality gates / bug bars</h4>
<p>A <b>bug bar</b> is a quality gate that applies to the <b>entire</b> software project. It defines the <b>severity thresholds</b> of security vulnerabilities. Slide example: <b>no known vulnerabilities rated "critical" or "important" at the time of release</b>.</p>
<div class="tbl"><table>
<tr><th>Severity</th><th>Slide example</th></tr>
<tr><td><b>Critical</b></td><td><b>Sensitive</b> PII is collected and stored in a persistent general database <b>without an authentication mechanism</b> for users</td></tr>
<tr><td><b>Important</b></td><td><b>Non-sensitive</b> PII stored in a persistent cookie is <b>not encrypted</b></td></tr>
<tr><td><b>Moderate</b></td><td>Non-sensitive PII or anonymous data is transmitted to an independent third party when it is <b>unnecessary for the business purpose</b></td></tr>
</table></div>
<p><b>PII</b> (Personally Identifiable Information) means any data that can identify a person: name, national ID, phone number, and so on.</p>
<div class="ex"><b>A bug bar in action.</b> Two days before release, a tester finds that the "remember me" cookie stores the user's email unencrypted. That is "important" (non-sensitive PII, unencrypted cookie). The bug bar says no critical or important bugs at release, so the release waits until it is fixed. A "moderate" issue could ship and be fixed later.</div>

<h4>Practice 4: Security and privacy risk assessment</h4>
<p>A deep review to assess and mitigate security and privacy risks in systems and processes. It identifies potential vulnerabilities, threats, and <b>compliance gaps</b>, so the organization can make informed decisions and implement controls. Five steps:</p>
<ol class="steps">
<li><b>Identify threats</b>: determine what could go wrong.</li>
<li><b>Find vulnerabilities</b>: identify weaknesses attackers could exploit.</li>
<li><b>Assess risks</b>: estimate the <b>likelihood and impact</b> of each problem.</li>
<li><b>Check compliance</b>: identify gaps in legal, security, or privacy requirements.</li>
<li><b>Mitigate risks</b>: apply security controls to reduce the risks.</li>
</ol>
<div class="trap"><b>Order matters.</b> You cannot assess a risk before you know the threat and the vulnerability (Chapter 1: risk = likelihood a threat exploits a vulnerability). So the order is threats → vulnerabilities → risks → compliance → mitigate.</div>`,
      quiz: [
        { id: 'c3l2q1', l: 'c3l2', q: 'When is security and privacy requirements analysis (Practice 2) performed?',
          o: [['At project inception, during the initial planning stages', 'Correct.'], ['After the code is complete', 'Too late.'], ['During the final security review', 'That is practice 15.'], ['Only after a vulnerability is reported', 'That is incident response.']],
          k: 'Inception.' },
        { id: 'c3l2q2', l: 'c3l2', q: 'What is a bug bar?',
          o: [['A quality gate for the entire project that defines severity thresholds for security vulnerabilities', 'Correct.'], ['A tool that finds bugs in source code automatically', 'That is static analysis.'], ['A list of unsafe functions that are banned', 'That is practice 9.'], ['A bounty paid to researchers who report bugs', 'That is a bug bounty program.']],
          k: 'Severity threshold for release.' },
        { id: 'c3l2q3', l: 'c3l2', q: 'An app stores users\' national ID numbers (sensitive PII) in a database that anyone can read without logging in. Using the slide\'s bug bar examples, how severe is this?',
          o: [['Critical', 'Correct. Sensitive PII stored without an authentication mechanism.'], ['Important', 'Important is non-sensitive PII in an unencrypted cookie.'], ['Moderate', 'Moderate is unnecessary sharing of non-sensitive data with a third party.'], ['Low', 'Not on the slide, and far too low.']],
          k: 'Sensitive PII + no auth → critical.' },
        { id: 'c3l2q4', l: 'c3l2', q: 'A shopping site sends users\' anonymous browsing data to an analytics company even though the business does not need it. Which bug bar level matches the slide example?',
          o: [['Moderate', 'Correct.'], ['Critical', 'No sensitive PII without authentication.'], ['Important', 'No unencrypted cookie.'], ['Not a privacy issue', 'It is on the bug bar as moderate.']],
          k: 'Unnecessary third-party sharing → moderate.' },
        { id: 'c3l2q5', l: 'c3l2', q: 'In the risk assessment steps, "estimate the likelihood and impact of each problem" is which step?',
          o: [['Assess risks', 'Correct.'], ['Identify threats', 'Determine what could go wrong.'], ['Check compliance', 'Legal/privacy gaps.'], ['Mitigate risks', 'Apply controls.']],
          k: 'Likelihood + impact → assess risks.' },
        { id: 'c3l2q6', l: 'c3l2', q: 'Which step of the risk assessment identifies gaps in legal, security, or privacy requirements?',
          o: [['Check compliance', 'Correct.'], ['Find vulnerabilities', 'Weaknesses attackers could exploit.'], ['Assess risks', 'Likelihood and impact.'], ['Identify threats', 'What could go wrong.']],
          k: 'Legal gaps → compliance.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c3l3',
      t: 'Design Phase: Practices 5-7',
      src: 'Slides 9-10',
      body: `
<h4>Practice 5: Design requirements</h4>
<p>In this phase, consider <b>secure features</b> and <b>security features</b>. The names are close on purpose, so this is an easy place to lose marks:</p>
<div class="tbl"><table>
<tr><th>Concept</th><th>Main purpose</th><th>Example</th></tr>
<tr><td><b>Secure features</b></td><td>Prevent vulnerabilities through secure design and implementation of <i>any</i> feature</td><td>Validate all user input before processing; cryptographically robust libraries</td></tr>
<tr><td><b>Security features</b></td><td>Program functionality with security implications: they provide specific security functionality</td><td>Kerberos authentication, access control, a firewall</td></tr>
<tr><td><b>Security / privacy requirements</b></td><td>Define the protections the system must meet</td><td>Only authorized users can view private records</td></tr>
</table></div>
<div class="ex"><b>Same app, all three.</b> In a hospital app, the search box is an ordinary feature built <b>securely</b> (it validates input and uses parameterized queries): a <b>secure feature</b>. The login screen with two-factor authentication is a <b>security feature</b>. "Only the treating doctor may read a patient's file" is a <b>security/privacy requirement</b>.</div>

<h4>Practice 6: Attack surface reduction</h4>
<p>Reducing risk by giving attackers <b>less opportunity</b> to exploit a weak spot. It includes:</p>
<p>Shutting off or restricting access to system services · Applying the principle of least privilege · Employing layered defenses wherever possible</p>
<div class="ex"><b>Example.</b> A web server ships with FTP, a debug console, and an old admin API enabled. Turning off FTP and the debug console, putting the admin API behind the VPN, and running the web process as a low-privilege user all reduce the attack surface.</div>

<h4>Practice 7: Threat modeling</h4>
<p>Used where there is a <b>meaningful security risk</b>. It lets the team consider, document, and discuss the <b>security implications of designs</b> in their planned operational environment, in a <b>structured</b> fashion.</p>
<div class="trap"><b>Threat modeling appears twice.</b> Practice 7 builds the threat model during <b>design</b>. Practice 13 <b>re-reviews</b> it in verification, when the code is complete.</div>`,
      quiz: [
        { id: 'c3l3q1', l: 'c3l3', q: 'Validating all data before processing it is an example of:',
          o: [['A secure feature', 'Correct. It prevents vulnerabilities through secure implementation.'], ['A security feature', 'Security features provide security functions, such as authentication or a firewall.'], ['A security/privacy requirement', 'Requirements define protections, such as "only authorized users view records".'], ['Attack surface reduction', 'That shuts off services and applies least privilege.']],
          k: 'Validate input → secure feature.' },
        { id: 'c3l3q2', l: 'c3l3', q: 'Kerberos authentication, access control, and a firewall are examples of:',
          o: [['Security features', 'Correct.'], ['Secure features', 'Secure features are about building any feature securely.'], ['Bug bars', 'A bug bar is a quality gate.'], ['Approved tools', 'That is practice 8.']],
          k: 'Provides a security function → security feature.' },
        { id: 'c3l3q3', l: 'c3l3', q: '"Only authorized users can view private records" is an example of:',
          o: [['A security/privacy requirement', 'Correct, the slide\'s table example.'], ['A secure feature', 'Not a feature built securely; it is a protection the system must meet.'], ['A security feature', 'The access control mechanism would be the feature; this sentence is the requirement.'], ['Threat modeling', 'Not a design discussion.']],
          k: 'Defines a protection → requirement.' },
        { id: 'c3l3q4', l: 'c3l3', q: 'Which of the following is NOT part of attack surface reduction according to the slide?',
          o: [['Running fuzz tests with random data', 'Correct. Fuzz testing is practice 12 (verification).'], ['Shutting off or restricting access to system services', 'Listed.'], ['Applying the principle of least privilege', 'Listed.'], ['Employing layered defenses', 'Listed.']],
          k: 'Fuzzing is verification.' },
        { id: 'c3l3q5', l: 'c3l3', q: 'Threat modeling (Practice 7) is used in environments where:',
          o: [['There is a meaningful security risk', 'Correct.'], ['There is no budget for testing', 'Not on the slide.'], ['The code is already complete', 'That is the re-review in practice 13.'], ['Only C and C++ are used', 'Not on the slide.']],
          k: 'Meaningful risk.' },
        { id: 'c3l3q6', l: 'c3l3', q: 'A team meets during design to discuss, in a structured way, how attackers might abuse the planned payment flow in its real operating environment, and writes it down. Which practice is this?',
          o: [['Threat modeling', 'Correct.'], ['Final security review', 'That happens before release.'], ['Dynamic analysis', 'That runs the program.'], ['Security requirements', 'Done at inception, not a structured design discussion.']],
          k: 'Structured design discussion of threats.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c3l4',
      t: 'Implementation Phase: Practices 8-10',
      src: 'Slides 11-12',
      body: `
<h4>Practice 8: Use approved tools</h4>
<p>Use the <b>latest version</b> of approved tools to take advantage of new security analysis functionality and protections. Examples:</p>
<p>A static code analysis tool to detect insecure code · Enabling compiler warnings to find potential errors · Updated compilers with security protections enabled · Approved dependency scanners to detect vulnerable libraries</p>

<h4>Practice 9: Deprecate unsafe functions</h4>
<p>Analyze all functions and APIs used in the project and <b>prohibit</b> those determined to be unsafe.</p>
<div class="two">
<div class="card"><h5>Unsafe</h5><p><code>gets()</code> in C: it reads input with no size limit, so input can exceed the buffer.</p></div>
<div class="card"><h5>Safer alternative</h5><p><code>fgets()</code>: reads input with a specified size limit. Use code-scanning tools to find unsafe functions automatically.</p></div>
</div>
<div class="ex"><code>char name[16]; gets(name);</code> If the user types 200 characters, 184 of them overwrite memory after <code>name</code>: a buffer overflow. <code>fgets(name, sizeof name, stdin);</code> stops at 15 characters plus the terminator.</div>

<h4>Practice 10: Static analysis</h4>
<p>Static analysis of source code gives a <b>scalable</b> capability for security code review and helps ensure secure coding policies are followed. The tools look for a <b>fixed set of patterns or rules</b>, similar to how <b>virus-checking programs</b> work. Three limits on the slide:</p>
<ul>
<li>Static analysis <b>by itself is generally insufficient to replace a manual code review</b>.</li>
<li>It <b>cannot evaluate</b> implementation bugs from developer errors such as <b>improperly selected cryptographic algorithms</b> or <b>passwords embedded in code</b>.</li>
<li>Teams should decide the <b>optimal frequency</b> for running it, to balance productivity with security coverage.</li>
</ul>
<div class="trap"><b>Static vs dynamic.</b> Static analysis reads the code <b>without running it</b> (implementation phase). Dynamic analysis watches the program <b>while it runs</b> (verification phase, practice 11).</div>`,
      quiz: [
        { id: 'c3l4q1', l: 'c3l4', q: 'Which practice prohibits functions such as gets() in C?',
          o: [['Practice 9: Deprecate unsafe functions', 'Correct.'], ['Practice 8: Use approved tools', 'About tool versions.'], ['Practice 10: Static analysis', 'It can find them, but prohibiting them is practice 9.'], ['Practice 12: Fuzz testing', 'Verification.']],
          k: 'Ban unsafe APIs → practice 9.' },
        { id: 'c3l4q2', l: 'c3l4', q: 'Why is gets() considered unsafe?',
          o: [['It can allow input to exceed the buffer size', 'Correct. fgets() takes a size limit.'], ['It is too slow for large inputs', 'Speed is not the issue.'], ['It only works on Windows', 'Not the issue.'], ['It encrypts input with a weak algorithm', 'It does not encrypt.']],
          k: 'No size limit → overflow.' },
        { id: 'c3l4q3', l: 'c3l4', q: 'A team enables all compiler warnings and uses an approved dependency scanner to detect vulnerable libraries. Which practice is this?',
          o: [['Practice 8: Use approved tools', 'Correct.'], ['Practice 9: Deprecate unsafe functions', 'About banning functions.'], ['Practice 11: Dynamic analysis', 'Runtime monitoring.'], ['Practice 6: Attack surface reduction', 'Design-phase practice.']],
          k: 'Tools and compilers → practice 8.' },
        { id: 'c3l4q4', l: 'c3l4', q: 'According to the slide, which bugs can static analysis tools NOT evaluate?',
          o: [['Improperly selected cryptographic algorithms and passwords embedded in code', 'Correct, the slide\'s examples.'], ['Use of banned functions such as gets()', 'Pattern-based tools are good at finding these.'], ['Violations of secure coding rules', 'That is what they check.'], ['Known insecure patterns', 'That is what they look for.']],
          k: 'Developer judgment errors.' },
        { id: 'c3l4q5', l: 'c3l4', q: 'Static analysis tools look for a fixed set of patterns or rules, in a manner similar to:',
          o: [['Virus-checking programs', 'Correct.'], ['Penetration testers', 'Humans simulating attacks.'], ['Fuzzers', 'Fuzzers feed random data to a running program.'], ['Firewalls', 'Not the slide\'s comparison.']],
          k: 'Like antivirus.' },
        { id: 'c3l4q6', l: 'c3l4', q: 'A manager says: "We bought a static analysis tool, so we can stop doing manual code reviews." What does the slide say?',
          o: [['Static analysis by itself is generally insufficient to replace a manual code review', 'Correct.'], ['Correct, static analysis fully replaces manual reviews', 'The slide says the opposite.'], ['Manual reviews are only needed for C and C++', 'Not on the slide.'], ['Static analysis should run only once per project', 'Teams choose an optimal frequency.']],
          k: 'Tool + human.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c3l5',
      t: 'Verification Phase: Practices 11-13',
      src: 'Slide 13',
      body: `
<h4>Practice 11: Dynamic analysis</h4>
<p><b>Run-time verification</b> using real or virtual processor tools like <b>AppVerifier</b> to monitor application behavior for <b>memory corruption</b>, <b>user privilege issues</b>, and other critical security problems.</p>

<h4>Practice 12: Fuzz testing</h4>
<p>A <b>specialized form of dynamic analysis</b> used to <b>induce program failure</b> by deliberately introducing <b>malformed or random data</b> to an application.</p>
<div class="ex"><b>Fuzzing an image uploader.</b> A fuzzer sends 100,000 "images": truncated files, files with a width of -1, a 4 GB height, random bytes with a PNG header. If the server crashes on one of them, the team has found a bug an attacker could use. Normal tests with valid photos would never find it.</div>

<h4>Practice 13: Threat model and attack surface review</h4>
<p>A <b>re-review</b> of threat models and attack surface measurement when the application is <b>code complete</b>. It ensures that any design or implementation changes have been accounted for and that any <b>new attacks</b> have been reviewed and mitigated.</p>
<div class="tbl"><table>
<tr><th>Practice</th><th>Runs the program?</th><th>Key word</th></tr>
<tr><td>10. Static analysis</td><td>No</td><td>Patterns in source code</td></tr>
<tr><td>11. Dynamic analysis</td><td>Yes</td><td>Monitor at run time (AppVerifier)</td></tr>
<tr><td>12. Fuzz testing</td><td>Yes</td><td>Malformed / random input to cause failure</td></tr>
<tr><td>13. Threat model review</td><td>No</td><td>Re-review at code complete</td></tr>
</table></div>
<div class="trap"><b>Fuzzing is a kind of dynamic analysis.</b> If a question asks "fuzz testing is a specialized form of ___", the answer is dynamic analysis, not static analysis and not penetration testing.</div>`,
      quiz: [
        { id: 'c3l5q1', l: 'c3l5', q: 'Which practice uses tools like AppVerifier to monitor an application at run time for memory corruption and privilege issues?',
          o: [['Practice 11: Dynamic analysis', 'Correct.'], ['Practice 10: Static analysis', 'Static does not run the program.'], ['Practice 12: Fuzz testing', 'Fuzzing feeds malformed data; AppVerifier is named under dynamic analysis.'], ['Practice 15: Final security review', 'A review of activities.']],
          k: 'Runtime monitoring → dynamic.' },
        { id: 'c3l5q2', l: 'c3l5', q: 'Fuzz testing is a specialized form of:',
          o: [['Dynamic analysis', 'Correct.'], ['Static analysis', 'Fuzzing runs the program.'], ['Threat modeling', 'A design activity.'], ['Manual code review', 'A human reads code.']],
          k: 'Fuzz ⊂ dynamic.' },
        { id: 'c3l5q3', l: 'c3l5', q: 'A tool sends thousands of corrupted and random files to a PDF reader to make it crash. Which practice is this?',
          o: [['Fuzz testing', 'Correct. Malformed or random data to induce failure.'], ['Dynamic analysis with AppVerifier', 'Monitoring, not generating bad input.'], ['Static analysis', 'No code reading.'], ['Use approved tools', 'Too general.']],
          k: 'Random/malformed input → fuzzing.' },
        { id: 'c3l5q4', l: 'c3l5', q: 'When is the threat model and attack surface review (Practice 13) performed?',
          o: [['When the application is code complete', 'Correct.'], ['At project inception', 'That is practice 2.'], ['After release, when a vulnerability is reported', 'That is incident response.'], ['Before any design exists', 'There would be no threat model yet.']],
          k: 'Code complete.' },
        { id: 'c3l5q5', l: 'c3l5', q: 'Why is the threat model re-reviewed in Practice 13?',
          o: [['To ensure design or implementation changes were accounted for and new attacks were reviewed and mitigated', 'Correct.'], ['Because the first threat model is always wrong', 'Not the reason given.'], ['To decide the bug bar severity levels', 'Bug bars are practice 3.'], ['To train new team members', 'Training is practice 1.']],
          k: 'Catch changes since design.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c3l6',
      t: 'Release Phase: Practices 14-16 and Optional Activities',
      src: 'Slides 14-16',
      body: `
<h4>Practice 14: Incident response plan</h4>
<p>Every software release must include an incident response plan, because <b>new threats emerge over time</b>. The plan should include:</p>
<ul>
<li>An identified <b>sustained engineering (SE) team</b>, or an <b>emergency response plan (ERP)</b> that identifies communications and management staff to act as <b>first contact</b> in a security emergency.</li>
<li><b>On-call contacts with decision-making authority</b>, available <b>24 hours a day</b>.</li>
<li>Security servicing plans for code <b>inherited from other groups</b> within the organization.</li>
<li>Security servicing plans for <b>licensed third-party code</b>, including file names, versions, source code, and third-party contact information.</li>
</ul>

<h4>Practice 15: Final Security Review (FSR)</h4>
<p>An examination of <b>all the security activities performed prior to release</b>: threat models, exception requests, tool output, and performance against the quality gates or bug bars. It has <b>three outcomes</b>:</p>
<div class="row3"><span class="pill">Passed FSR</span><span class="pill">Passed FSR with exceptions</span><span class="pill alt">FSR with escalation</span></div>
<p>"FSR with escalation" happens when the team does not meet all SDL requirements.</p>

<h4>Practice 16: Release / archive</h4>
<p>To release, the <b>security advisor must certify</b> (using the FSR and other data) that the team satisfied the security requirements. All information must be <b>archived</b> for post-release servicing: specifications, source code, binaries, threat models, documentation, emergency response plans, license and servicing terms for third-party software.</p>
<div class="ex"><b>Why archive?</b> Three years after release, a vulnerability is reported in version 2.1. The team needs the exact source, binaries, and threat model of 2.1 to reproduce and patch it. Without the archive they are guessing.</div>

<h4>Optional security activities</h4>
<p>Performed when software is likely to be used in <b>critical environments</b> or scenarios, for a greater level of security analysis:</p>
<div class="tbl"><table>
<tr><th>Activity</th><th>Slide description</th></tr>
<tr><td><b>Manual code review</b></td><td>By highly skilled people on the application security team and/or the security advisor, focused on "critical" components such as PII and cryptographic implementations</td></tr>
<tr><td><b>Penetration testing</b></td><td>A <b>white-box</b> security analysis by skilled professionals <b>simulating a hacker</b>, to find vulnerabilities from coding errors, configuration faults, or operational deployment weaknesses. Often done together with automated and manual code reviews</td></tr>
<tr><td><b>Vulnerability analysis of similar applications</b></td><td>Many vulnerabilities published on the Internet may also exist in the software under development</td></tr>
</table></div>
<div class="trap"><b>Mandatory vs optional.</b> Static analysis (practice 10) is mandatory. <b>Manual code review</b> and <b>penetration testing</b> are in the <b>optional</b> list in the Microsoft SDL slides.</div>`,
      quiz: [
        { id: 'c3l6q1', l: 'c3l6', q: 'What are the three possible outcomes of a Final Security Review?',
          o: [['Passed FSR, passed FSR with exceptions, FSR with escalation', 'Correct.'], ['Critical, important, moderate', 'Those are bug bar severities.'], ['Pass, fail, retry', 'Not the slide\'s terms.'], ['Approved, archived, released', 'Not the slide\'s terms.']],
          k: 'Passed / with exceptions / escalation.' },
        { id: 'c3l6q2', l: 'c3l6', q: 'When does an FSR end "with escalation"?',
          o: [['When the team does not meet all SDL requirements', 'Correct.'], ['When the software passes every check', 'That is "passed FSR".'], ['When a third-party library is used', 'Not the trigger.'], ['When a moderate bug is found', 'Not the trigger on the slide.']],
          k: 'Requirements not met → escalation.' },
        { id: 'c3l6q3', l: 'c3l6', q: 'Which of the following must the incident response plan include?',
          o: [['On-call contacts with decision-making authority available 24 hours a day', 'Correct.'], ['A list of banned C functions', 'That is practice 9.'], ['The bug bar severity thresholds', 'That is practice 3.'], ['Fuzz test results', 'That is practice 12.']],
          k: '24/7 decision makers.' },
        { id: 'c3l6q4', l: 'c3l6', q: 'Who must certify that the project team has satisfied security requirements before release (Practice 16)?',
          o: [['The security advisor', 'Correct.'], ['The product owner', 'Agile role, not the SDL slide.'], ['The customer, through UAT', 'UAT is Chapter 2.'], ['The sustained engineering team', 'That team handles incidents.']],
          k: 'Security advisor certifies.' },
        { id: 'c3l6q5', l: 'c3l6', q: 'In the Microsoft SDL optional activities, penetration testing is described as:',
          o: [['A white-box security analysis by skilled professionals simulating a hacker', 'Correct.'], ['A black-box test run automatically by a scanner', 'The slide says white-box and skilled people.'], ['A mandatory practice in the design phase', 'It is optional.'], ['A review of archived documentation', 'Not testing.']],
          k: 'White-box, simulating a hacker.' },
        { id: 'c3l6q6', l: 'c3l6', q: 'When are optional security activities generally performed?',
          o: [['When the software is likely to be used in critical environments or scenarios', 'Correct.'], ['When the team has spare time at the end', 'Not the criterion.'], ['Only for open-source projects', 'Not on the slide.'], ['Instead of the mandatory practices', 'They add to them.']],
          k: 'Critical environments.' },
        { id: 'c3l6q7', l: 'c3l6', q: 'Which of these is NOT archived under Practice 16?',
          o: [['Customers\' personal passwords', 'Correct. Never archived; and not on the list.'], ['Threat models', 'Archived.'], ['Binaries and source code', 'Archived.'], ['Emergency response plans', 'Archived.']],
          k: 'Archive what is needed to service the release.' }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'c3l7',
      t: 'OWASP SAMM, NIST, and SAFECode',
      src: 'Slides 17-24',
      body: `
<p>After Microsoft, the chapter names three more bodies. Each one has a "signature" phrase you should match to it.</p>

<h4>OWASP SAMM (Software Assurance Maturity Model)</h4>
<ul>
<li>A <b>flexible and prescriptive framework</b> for building security into a software development organization.</li>
<li>Lets organizations <b>self-assess</b> their security assurance program, then use <b>recommended roadmaps</b> to improve, aligned to the specific risks they face.</li>
<li>Enables <b>scorecards</b> for an organization's effectiveness at secure software development across the <b>governance, development, and deployment</b> business functions.</li>
</ul>
<div class="ex"><b>SAMM in practice.</b> A bank scores itself: governance 2/3, design 1/3, verification 1/3. The roadmap says: raise design to 2 this year (add threat modeling), because its main risk is insecure design. Next year it re-scores and compares.</div>

<h4>NIST (National Institute of Standards and Technology)</h4>
<ul>
<li>Developed the <b>SAMATE</b> project (<b>Software Assurance Metrics And Tool Evaluation</b>), dedicated to improving software assurance.</li>
<li>SAMATE develops methods for <b>software tool evaluations</b>, measuring their effectiveness, and identifying gaps in methods.</li>
<li>Its scope is broad: operating systems to firewalls, SCADA to web applications, source code security analyzers to correct-by-construction methods.</li>
<li>NIST also developed <b>SP 800-64</b>, <i>Security Considerations in the System Development Life Cycle</i>, to help integrate essential IT security steps into the established system development lifecycle.</li>
</ul>

<h4>SAFECode (Software Assurance Forum for Excellence in Code)</h4>
<ul>
<li>A <b>nonprofit organization</b> dedicated to increasing trust in ICT products and services by advancing effective software assurance methods.</li>
<li>Identifies and promotes best practices for developing and delivering more secure and reliable software, hardware, and services.</li>
<li>Its practices are <b>"practiced practices"</b>: identified through ongoing analysis of <b>members' own</b> software security efforts.</li>
</ul>
<div class="tbl"><table>
<tr><th>Name</th><th>Signature phrase</th></tr>
<tr><td>Microsoft SDL</td><td>16 mandatory practices, reviewed annually</td></tr>
<tr><td>OWASP SAMM</td><td>Self-assess, roadmaps, scorecards (governance, development, deployment)</td></tr>
<tr><td>NIST SAMATE</td><td>Tool evaluation, measuring effectiveness, finding gaps</td></tr>
<tr><td>NIST SP 800-64</td><td>Security considerations in the SDLC</td></tr>
<tr><td>SAFECode</td><td>Nonprofit; "practiced practices" from members</td></tr>
</table></div>
<div class="trap"><b>SAMM vs SAMATE.</b> They look alike. SAMM is OWASP's maturity model for <b>organizations</b>. SAMATE is NIST's project for evaluating <b>tools</b>.</div>`,
      quiz: [
        { id: 'c3l7q1', l: 'c3l7', q: 'Which framework lets an organization self-assess its security assurance program and then follow recommended roadmaps to improve?',
          o: [['OWASP SAMM', 'Correct.'], ['NIST SAMATE', 'SAMATE evaluates tools.'], ['SAFECode', 'A nonprofit promoting practiced practices.'], ['NIST SP 800-64', 'A guide for security in the SDLC.']],
          k: 'Self-assess + roadmap → SAMM.' },
        { id: 'c3l7q2', l: 'c3l7', q: 'What does SAMATE stand for?',
          o: [['Software Assurance Metrics And Tool Evaluation', 'Correct.'], ['Software Assurance Maturity And Testing Environment', 'Invented.'], ['Security Assessment Model for Application Teams', 'Invented.'], ['Secure Application Metrics and Threat Estimation', 'Invented.']],
          k: 'Metrics + tool evaluation.' },
        { id: 'c3l7q3', l: 'c3l7', q: 'SAMM scorecards measure effectiveness across which business functions on the slide?',
          o: [['Governance, development, and deployment', 'Correct.'], ['Confidentiality, integrity, and availability', 'That is the CIA triad (Chapter 4).'], ['Requirements, design, and release', 'Microsoft SDL phases.'], ['People, policies, and technologies', 'Cybersecurity cube (Chapter 4).']],
          k: 'G-D-D.' },
        { id: 'c3l7q4', l: 'c3l7', q: 'Which organization\'s best practices are called "practiced practices", identified from its members\' own security efforts?',
          o: [['SAFECode', 'Correct.'], ['OWASP', 'Not this phrase.'], ['NIST', 'NIST is a government institute.'], ['Microsoft', 'Microsoft has 16 practices of its own.']],
          k: 'Practiced practices → SAFECode.' },
        { id: 'c3l7q5', l: 'c3l7', q: 'Which NIST publication helps integrate essential IT security steps into the system development life cycle?',
          o: [['SP 800-64, Security Considerations in the System Development Life Cycle', 'Correct.'], ['SAMATE', 'A tool evaluation project.'], ['ISO/IEC 25010', 'A quality standard (Chapter 1).'], ['OWASP Top 10', 'A list of web risks.']],
          k: 'SP 800-64.' },
        { id: 'c3l7q6', l: 'c3l7', q: 'A government lab measures how many real SQL injection flaws each commercial source code analyzer actually detects. Which project matches this work?',
          o: [['NIST SAMATE', 'Correct. Tool evaluation and measuring effectiveness.'], ['OWASP SAMM', 'SAMM scores organizations, not tools.'], ['SAFECode', 'Promotes practices from members.'], ['Microsoft SDL practice 8', 'Practice 8 uses approved tools; it does not evaluate them.']],
          k: 'Evaluate tools → SAMATE.' }
      ]
    }
  ],

  groups: [
    { id: 'c3g1', after: 'c3l4', t: 'Practice: Which Microsoft SDL Practice?', qs: [
      { id: 'c3g1q1', l: 'c3l3', q: 'A team turns off unused services on its server and runs the app with the minimum privileges it needs. In which Microsoft SDL phase is this practice?',
        o: [['Design (Practice 6: attack surface reduction)', 'Correct.'], ['Implementation (Practice 8: use approved tools)', 'Not about tools.'], ['Verification (Practice 13: attack surface review)', 'That is the re-review, not the reduction.'], ['Release (Practice 16)', 'Not about release.']],
        k: 'Reducing → design, practice 6.' },
      { id: 'c3g1q2', l: 'c3l2', q: 'At the start of a project, the team agrees: "We will not ship with any known critical or important vulnerability." Which practice is this?',
        o: [['Practice 3: Quality gates / bug bars', 'Correct.'], ['Practice 2: Security requirements', 'Close, but a severity threshold for release is a bug bar.'], ['Practice 15: Final security review', 'The FSR checks against the bug bar later.'], ['Practice 4: Risk assessment', 'Risk assessment finds and rates risks.']],
        k: 'Severity threshold → bug bar.' },
      { id: 'c3g1q3', l: 'c3l4', q: 'Which pair is correctly matched with its Microsoft SDL phase?',
        o: [['Static analysis: implementation · Dynamic analysis: verification', 'Correct.'], ['Static analysis: verification · Dynamic analysis: implementation', 'Swapped.'], ['Threat modeling: requirements · Fuzz testing: release', 'Threat modeling is design; fuzzing is verification.'], ['Bug bars: design · Incident response: verification', 'Bug bars are requirements; incident response is release.']],
        k: 'Static (8-10 implementation), dynamic (11-13 verification).' },
      { id: 'c3g1q4', l: 'c3l1', q: 'A new developer joins a web team. Which secure coding topics from Practice 1 are most relevant to them, according to the slide?',
        o: [['Cross-site scripting, SQL injection, and weak cryptography', 'Correct. Listed for managed code and web apps (weak crypto for both).'], ['Buffer overruns and integer arithmetic errors only', 'Those are listed for C/C++.'], ['Kerberos and firewalls', 'Security features, not training topics.'], ['Fuzz testing and AppVerifier', 'Verification practices.']],
        k: 'Web → XSS, SQLi, weak crypto.' },
      { id: 'c3g1q5', l: 'c3l2', q: 'Put the risk assessment steps in order.',
        o: [['Identify threats → find vulnerabilities → assess risks → check compliance → mitigate risks', 'Correct.'], ['Find vulnerabilities → identify threats → mitigate → assess → check compliance', 'Mitigation is last.'], ['Assess risks → identify threats → find vulnerabilities → mitigate → check compliance', 'You cannot assess before identifying.'], ['Check compliance → mitigate → identify threats → find vulnerabilities → assess', 'Mitigation must come after assessment.']],
        k: 'Threat → vuln → risk → compliance → mitigate.' }
    ]},
    { id: 'c3g2', after: 'c3l7', t: 'Practice: Release and the Other Models', qs: [
      { id: 'c3g2q1', l: 'c3l6', q: 'The FSR examines all of the following EXCEPT:',
        o: [['The customer satisfaction survey', 'Correct. Not part of the FSR.'], ['Threat models', 'Examined.'], ['Exception requests', 'Examined.'], ['Tool output and performance against bug bars', 'Examined.']],
        k: 'FSR = security activities only.' },
      { id: 'c3g2q2', l: 'c3l6', q: 'A product uses a licensed PDF library from another company. What must the incident response plan contain about it?',
        o: [['A security servicing plan including file names, versions, source code and the third party\'s contact information', 'Correct.'], ['Nothing; third-party code is the vendor\'s responsibility', 'The slide lists it explicitly.'], ['A promise never to update the library', 'Not on the slide.'], ['A fuzz test of the library', 'Fuzzing is practice 12.']],
        k: 'Third-party code needs a servicing plan.' },
      { id: 'c3g2q3', l: 'c3l7', q: 'Which statement correctly distinguishes SAMM from SAMATE?',
        o: [['SAMM (OWASP) assesses an organization\'s security program; SAMATE (NIST) evaluates software assurance tools', 'Correct.'], ['SAMM is from NIST; SAMATE is from OWASP', 'Swapped owners.'], ['Both are Microsoft SDL practices', 'Neither.'], ['SAMM measures tools; SAMATE builds roadmaps', 'Swapped purposes.']],
        k: 'SAMM = org. SAMATE = tools.' },
      { id: 'c3g2q4', l: 'c3l6', q: 'A payroll system with sensitive PII and custom encryption code gets an extra review by the most experienced security engineers, focused on those components. Which activity is this?',
        o: [['Manual code review (optional activity)', 'Correct.'], ['Static analysis (practice 10)', 'Automated, not people.'], ['Final security review (practice 15)', 'FSR reviews activities, not focused code.'], ['Vulnerability analysis of similar applications', 'Looks at other apps\' known flaws.']],
        k: 'Skilled humans on critical code → manual code review.' },
      { id: 'c3g2q5', l: 'c3l7', q: 'Which phrase describes OWASP SAMM on the slide?',
        o: [['A flexible and prescriptive framework for building security into a software development organization', 'Correct.'], ['A nonprofit that promotes practiced practices', 'SAFECode.'], ['Sixteen mandatory practices reviewed annually', 'Microsoft SDL.'], ['A project for evaluating source code analyzers', 'SAMATE.']],
        k: 'Flexible + prescriptive → SAMM.' }
    ]}
  ],

  exam: [
    { id: 'c3x1', l: 'c3l1', q: 'Which Microsoft SDL practice is a pre-SDL requirement?',
      o: [['Training requirements', 'Correct.'], ['Security requirements', 'Phase 1.'], ['Use approved tools', 'Phase 3.'], ['Final security review', 'Phase 5.']],
      k: 'Practice 1.' },
    { id: 'c3x2', l: 'c3l2', q: 'Non-sensitive PII stored in a persistent cookie without encryption is rated, on the slide\'s bug bar:',
      o: [['Important', 'Correct.'], ['Critical', 'Critical is sensitive PII without authentication.'], ['Moderate', 'Moderate is unnecessary third-party sharing.'], ['Not rated', 'It is on the slide.']],
      k: 'Important.' },
    { id: 'c3x3', l: 'c3l3', q: 'Which practice belongs to the design phase?',
      o: [['Threat modeling', 'Correct.'], ['Fuzz testing', 'Verification.'], ['Deprecate unsafe functions', 'Implementation.'], ['Incident response plan', 'Release.']],
      k: 'Design: 5, 6, 7.' },
    { id: 'c3x4', l: 'c3l4', q: 'Which tool-related example is listed under Practice 8?',
      o: [['Using updated compilers with security protections enabled', 'Correct.'], ['Using AppVerifier to monitor memory', 'Dynamic analysis.'], ['Using Burp Suite to test sessions', 'Not in this chapter.'], ['Using random data to crash the program', 'Fuzzing.']],
      k: 'Approved tools.' },
    { id: 'c3x5', l: 'c3l4', q: 'Which function is the slide\'s safer alternative to gets()?',
      o: [['fgets()', 'Correct.'], ['scanf()', 'Not the slide\'s answer.'], ['strcpy()', 'Also unsafe.'], ['printf()', 'Output, not input.']],
      k: 'fgets() with a size limit.' },
    { id: 'c3x6', l: 'c3l5', q: 'Deliberately introducing malformed or random data to induce program failure is:',
      o: [['Fuzz testing', 'Correct.'], ['Static analysis', 'Reads code.'], ['Threat modeling', 'Design discussion.'], ['Attack surface reduction', 'Shutting off services.']],
      k: 'Fuzzing.' },
    { id: 'c3x7', l: 'c3l6', q: 'Which practice examines threat models, exception requests, tool output, and performance against bug bars?',
      o: [['Final Security Review (FSR)', 'Correct.'], ['Release/archive', 'Certifies and archives.'], ['Incident response plan', 'Plans for emergencies.'], ['Threat model and attack surface review', 'Reviews threat models only.']],
      k: 'FSR.' },
    { id: 'c3x8', l: 'c3l6', q: 'Which is listed as an optional security activity?',
      o: [['Vulnerability analysis of similar applications', 'Correct.'], ['Static analysis', 'Mandatory, practice 10.'], ['Training', 'Mandatory, practice 1.'], ['Bug bars', 'Mandatory, practice 3.']],
      k: 'Optional: manual review, pen test, similar apps.' },
    { id: 'c3x9', l: 'c3l7', q: 'SAMATE belongs to:',
      o: [['NIST', 'Correct.'], ['OWASP', 'OWASP has SAMM.'], ['Microsoft', 'Microsoft has the SDL.'], ['SAFECode', 'SAFECode has practiced practices.']],
      k: 'NIST.' },
    { id: 'c3x10', l: 'c3l7', q: 'SAFECode is:',
      o: [['A nonprofit organization dedicated to increasing trust in ICT products through effective software assurance methods', 'Correct.'], ['A government standard for the SDLC', 'That is NIST SP 800-64.'], ['A static analysis tool', 'Not a tool.'], ['A Microsoft SDL phase', 'Not a phase.']],
      k: 'Nonprofit.' },
    { id: 'c3x11', l: 'c3l3', q: 'Which concept "defines the protections the system must meet"?',
      o: [['Security/privacy requirements', 'Correct.'], ['Secure features', 'Prevent vulnerabilities through secure implementation.'], ['Security features', 'Provide specific security functionality.'], ['Attack surface', 'Entry points.']],
      k: 'Requirements define protections.' },
    { id: 'c3x12', l: 'c3l1', open: true, q: 'List the five phases of the Microsoft SDL (after training) and name the three practices in each phase.',
      m: '<p><b>Pre-SDL</b>: 1. Training requirements.</p><p><b>Requirements</b>: 2. Security requirements · 3. Quality gates / bug bars · 4. Security and privacy risk assessment.</p><p><b>Design</b>: 5. Design requirements · 6. Attack surface reduction · 7. Threat modeling.</p><p><b>Implementation</b>: 8. Use approved tools · 9. Deprecate unsafe functions · 10. Static analysis.</p><p><b>Verification</b>: 11. Dynamic analysis · 12. Fuzz testing · 13. Threat model and attack surface review.</p><p><b>Release</b>: 14. Incident response plan · 15. Final security review · 16. Release / archive.</p>' },
    { id: 'c3x13', l: 'c3l4', open: true, q: 'Explain static analysis, its limitations according to the slides, and how it differs from dynamic analysis and fuzz testing.',
      m: '<p><b>Static analysis</b> (practice 10, implementation) examines source code without running it. It gives a scalable capability for security code review and checks secure coding policies, looking for a fixed set of patterns or rules, like a virus checker.</p><p><b>Limits</b>: it is generally insufficient to replace manual code review; it cannot evaluate developer errors such as improperly selected cryptographic algorithms or passwords embedded in code; teams must choose how often to run it to balance productivity and coverage.</p><p><b>Dynamic analysis</b> (practice 11, verification) monitors the program while it runs, with tools such as AppVerifier, for memory corruption and privilege issues. <b>Fuzz testing</b> (practice 12) is a specialized form of dynamic analysis that feeds malformed or random data to make the program fail.</p>' }
  ]
});

window.COURSE.cards.push(
  { c: 3, f: 'Microsoft SDL size', b: '16 mandatory practices, acknowledged by experts, reviewed annually.' },
  { c: 3, f: 'Microsoft SDL phases', b: 'Pre-SDL training (1) → requirements (2-4) → design (5-7) → implementation (8-10) → verification (11-13) → release (14-16).' },
  { c: 3, f: 'Training areas (Practice 1)', b: 'Privacy · secure coding · secure design · threat modeling · security testing.' },
  { c: 3, f: 'Secure coding training topics', b: 'C/C++: buffer overruns, integer arithmetic errors · Web/managed: XSS, SQL injection · Both: weak cryptography.' },
  { c: 3, f: 'Requirements practices', b: '2. Security requirements (at inception, minimum requirements) · 3. Quality gates/bug bars · 4. Security and privacy risk assessment.' },
  { c: 3, f: 'Bug bar', b: 'A project-wide quality gate defining severity thresholds, e.g. no known critical or important vulnerabilities at release.' },
  { c: 3, f: 'Bug bar examples', b: 'Critical: sensitive PII stored without authentication · Important: non-sensitive PII in unencrypted cookie · Moderate: unnecessary sharing with a third party.' },
  { c: 3, f: 'Risk assessment steps', b: 'Identify threats → find vulnerabilities → assess risks (likelihood + impact) → check compliance → mitigate risks.' },
  { c: 3, f: 'Secure vs security features', b: 'Secure feature: any feature built securely (validate input). Security feature: provides security (Kerberos, access control, firewall).' },
  { c: 3, f: 'Attack surface reduction', b: 'Shut off/restrict services · least privilege · layered defenses.' },
  { c: 3, f: 'Implementation practices', b: '8. Use approved tools (latest versions) · 9. Deprecate unsafe functions (gets → fgets) · 10. Static analysis.' },
  { c: 3, f: 'Static analysis limits', b: 'Not a replacement for manual review · cannot judge wrong crypto choices or embedded passwords · choose an optimal frequency.' },
  { c: 3, f: 'Verification practices', b: '11. Dynamic analysis (AppVerifier, runtime) · 12. Fuzz testing (malformed/random data) · 13. Threat model and attack surface review (code complete).' },
  { c: 3, f: 'Release practices', b: '14. Incident response plan · 15. Final security review · 16. Release/archive (security advisor certifies).' },
  { c: 3, f: 'FSR outcomes', b: 'Passed FSR · Passed FSR with exceptions · FSR with escalation.' },
  { c: 3, f: 'Incident response plan contents', b: 'SE team or ERP · 24/7 on-call decision makers · servicing plans for inherited code · servicing plans for licensed third-party code.' },
  { c: 3, f: 'Optional activities', b: 'Manual code review · penetration testing (white-box, simulating a hacker) · vulnerability analysis of similar applications.' },
  { c: 3, f: 'OWASP SAMM', b: 'Flexible, prescriptive framework; self-assess, follow roadmaps; scorecards across governance, development, deployment.' },
  { c: 3, f: 'NIST SAMATE', b: 'Software Assurance Metrics And Tool Evaluation: evaluates tools, measures effectiveness, finds gaps.' },
  { c: 3, f: 'NIST SP 800-64', b: 'Security Considerations in the System Development Life Cycle.' },
  { c: 3, f: 'SAFECode', b: 'Nonprofit; promotes "practiced practices" drawn from members\' own security efforts.' }
);
