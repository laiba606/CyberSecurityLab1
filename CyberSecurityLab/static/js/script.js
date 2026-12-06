
const topics = [
    {
        id: "intro",
        title: "Introduction to Cyber Kill Chain",
        section: "SECTION A — CYBER KILL CHAIN"
    },
    { id: "recon", title: "01. Reconnaissance" },
    { id: "weaponization", title: "02. Weaponization" },
    { id: "delivery", title: "03. Delivery" },
    { id: "exploitation", title: "04. Exploitation" },
    { id: "installation", title: "05. Installation" },
    { id: "c2", title: "06. Command & Control" },
    { id: "objectives", title: "07. Actions on Objectives" },
    { id: "breaking", title: "Breaking the Kill Chain" },
    { id: "controls", title: "Security Controls" },
    {
        id: "privacy",
        title: "Privacy, Anonymity & Pseudonymity",
        section: "SECTION B — PRIVACY & ANONYMITY"
    },
    { id: "tracking", title: "Online Tracking" },
    { id: "metadata", title: "Metadata & Privacy Risks" },
    { id: "cookies", title: "Cookies & Browser Privacy" },
    { id: "proxy", title: "Proxy Servers" },
    { id: "vpn", title: "Virtual Private Network (VPN)" },
    { id: "tor", title: "Tor & Onion Routing" },
    { id: "comparison", title: "Direct vs Proxy vs VPN vs Tor" },
    { id: "limitations", title: "Privacy Tools: Benefits & Limits" },
    { id: "threatmodel", title: "Privacy Threat Model" },
    {
        id: "quiz",
        title: "Week 10 Quiz",
        section: "SECTION C — ASSESSMENT"
    }
];

const topicNavigation = document.getElementById("topicNavigation");
const topicContent = document.getElementById("topicContent");
const sidebar = document.getElementById("sidebar");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");


// =========================================
// LOAD SIDEBAR TOPICS
// =========================================

function loadTopics() {
    topicNavigation.innerHTML = "";

    topics.forEach(topic => {
        if (topic.section) {
            const sectionTitle = document.createElement("p");
            sectionTitle.className = "nav-section";
            sectionTitle.textContent = topic.section;
            topicNavigation.appendChild(sectionTitle);
        }

        const button = document.createElement("button");
        button.className = "topic-btn";
        button.textContent = topic.title;
        button.dataset.id = topic.id;

        button.addEventListener("click", () => {
            selectTopic(topic.id);
        });

        topicNavigation.appendChild(button);
    });
}


// =========================================
// SELECT TOPIC
// =========================================

function selectTopic(topicId) {
    const selectedTopic = topics.find(topic => topic.id === topicId);

    if (!selectedTopic) return;

    document.querySelectorAll(".topic-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.id === topicId
        );
    });


    // =====================================
    // TOPIC 01 - INTRODUCTION
    // =====================================

    if (topicId === "intro") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 01 • WEEK 10</span>
                <h1>Introduction to Cyber Kill Chain</h1>
                <p>Understanding the seven stages of a cyber attack.</p>
            </div>

            <section class="lesson-section">
                <h2>1. What is Cyber Kill Chain?</h2>
                <p>
                    The Cyber Kill Chain is a cybersecurity model
                    developed by Lockheed Martin. It describes the
                    seven stages an attacker may follow to carry out
                    a cyber attack and achieve their final objective.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. Seven Stages of Cyber Kill Chain</h2>
                <ol>
                    <li>Reconnaissance</li>
                    <li>Weaponization</li>
                    <li>Delivery</li>
                    <li>Exploitation</li>
                    <li>Installation</li>
                    <li>Command & Control</li>
                    <li>Actions on Objectives</li>
                </ol>
            </section>
        `;


    // =====================================
    // TOPIC 02 - RECONNAISSANCE
    // =====================================

    } else if (topicId === "recon") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 02 • WEEK 10</span>
                <h1>01. Reconnaissance</h1>
                <p>The first stage of the Cyber Kill Chain.</p>
            </div>

            <section class="lesson-section">
                <h2>1. What is Reconnaissance?</h2>
                <p>
                    Reconnaissance is the first stage of the Cyber Kill Chain.
                    In this stage, an attacker collects information about
                    the target before attempting an attack.
                </p>
                <p>
                    The attacker tries to understand the target's people,
                    technology, email patterns, and exposed services.
                </p>
            </section>

            <section class="recon2-section">
                <div class="recon2-heading">
                    <div>
                        <span class="recon2-label">INTERACTIVE LEARNING</span>
                        <h2>2. Types of Information Collected</h2>
                        <p>
                            Select a category to understand what an attacker
                            may look for during reconnaissance.
                        </p>
                    </div>
                </div>

                <div class="recon2-flow">
                    <div class="recon2-sources">

                        <button class="recon2-node active" data-recon="people">
                            <span class="recon2-node-icon">♙</span>
                            <strong>People & Roles</strong>
                            <small>Staff information</small>
                        </button>

                        <button class="recon2-node" data-recon="emails">
                            <span class="recon2-node-icon">✉</span>
                            <strong>Email Patterns</strong>
                            <small>Email addresses</small>
                        </button>

                        <button class="recon2-node" data-recon="technology">
                            <span class="recon2-node-icon">⌘</span>
                            <strong>Public Technologies</strong>
                            <small>Technology details</small>
                        </button>

                        <button class="recon2-node" data-recon="services">
                            <span class="recon2-node-icon">◎</span>
                            <strong>Exposed Services</strong>
                            <small>Public services</small>
                        </button>

                        <button class="recon2-node" data-recon="relationships">
                            <span class="recon2-node-icon">⇄</span>
                            <strong>Relationships</strong>
                            <small>Organizational links</small>
                        </button>

                    </div>

                    <div class="recon2-connector">
                        <span></span>
                        <small>↓</small>
                        <span></span>
                    </div>

                    <div class="recon2-output">
                        <div class="recon2-output-icon">⌕</div>
                        <div class="recon2-output-content">
                            <h3 id="recon2Title">People & Roles</h3>
                            <p id="recon2Description">
                                Information about employees, their job roles,
                                and responsibilities.
                            </p>
                            <p id="recon2Example">
                                Example: Finding out who works as the IT Manager.
                            </p>
                        </div>

                    </div>
                                       </div>

                    <!-- PREVIOUS / NEXT BUTTONS -->
                    <div class="recon2-navigation">
                        <button type="button" id="recon2Previous" class="recon2-nav-btn">
                            ← Previous
                        </button>

                        <button type="button" id="recon2Next" class="recon2-nav-btn">
                            Next →
                        </button>
                    </div>

                </div>
            </section> 
                </div>
            </section>

           
            <div class="recon2-info-grid">
                <section class="recon2-info-card">
                    <div class="recon2-info-heading">
                        <span class="recon2-info-icon evidence">⌕</span>
                        <div>
                            <h3>Possible Evidence</h3>
                            <p>What defenders may observe</p>
                        </div>
                    </div>
                    <ul>
                        <li>Unusual website access patterns</li>
                        <li>DNS lookups</li>
                        <li>Scanning logs</li>
                        <li>Repeated directory or profile access</li>
                        <li>Unusual information gathering</li>
                    </ul>
                </section>

                <section class="recon2-info-card">
                    <div class="recon2-info-heading">
                        <span class="recon2-info-icon controls">✓</span>
                        <div>
                            <h3>Defensive Controls</h3>
                            <p>How organizations can respond</p>
                        </div>
                    </div>
                    <ul>
                        <li>Reduce unnecessary public information</li>
                        <li>Harden public services</li>
                        <li>Monitor unusual scanning activity</li>
                        <li>Review exposed services</li>
                        <li>Provide security awareness training</li>
                    </ul>
                </section>
            </div>
        `;

        setupReconInteractive();
        setupReconNavigation();


    // =====================================
    // TOPIC 03 - WEAPONIZATION
    // =====================================

    } else if (topicId === "weaponization") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 03 • WEEK 10</span>
                <h1>02. Weaponization</h1>
                <p>The second stage of the Cyber Kill Chain.</p>
            </div>

            <section class="lesson-section">
                <h2>1. What is Weaponization?</h2>
                <p>
                    Weaponization is the second stage of the Cyber Kill Chain.
                    In this stage, an attacker prepares a malicious file
                    or tool by combining it with an exploit to target
                    a weakness in the victim's system.
                </p>
            </section>

            <section class="recon2-section">
                <div class="recon2-heading">
                    <div>
                        <span class="recon2-label">INTERACTIVE LEARNING</span>
                        <h2>2. Weaponization Process</h2>
                        <p>
                            Click each step to understand how an attacker
                            prepares a malicious file or tool.
                        </p>
                    </div>
                </div>

                <div class="recon2-flow">
                    <div class="recon2-sources">

                        <button class="weapon-node active" data-weapon="file">
                            <span class="recon2-node-icon">▤</span>
                            <strong>Select Malicious File</strong>
                            <small>Choose a file or tool</small>
                        </button>

                        <button class="weapon-node" data-weapon="weakness">
                            <span class="recon2-node-icon">⌕</span>
                            <strong>Identify Weakness</strong>
                            <small>Find a system vulnerability</small>
                        </button>

                        <button class="weapon-node" data-weapon="exploit">
                            <span class="recon2-node-icon">⚙</span>
                            <strong>Prepare Exploit</strong>
                            <small>Target the weakness</small>
                        </button>

                        <button class="weapon-node" data-weapon="combine">
                            <span class="recon2-node-icon">⊕</span>
                            <strong>Combine Components</strong>
                            <small>Prepare malicious content</small>
                        </button>

                        <button class="weapon-node" data-weapon="ready">
                            <span class="recon2-node-icon">✓</span>
                            <strong>Ready for Delivery</strong>
                            <small>Preparation completed</small>
                        </button>

                    </div>

                    <div class="recon2-connector">
                        <span></span>
                        <small>↓</small>
                        <span></span>
                    </div>

                    <div class="recon2-output">
                        <div class="recon2-output-icon">⚙</div>
                        <div class="recon2-output-content">
                            <h3 id="weaponTitle">Select Malicious File</h3>
                            <p id="weaponDescription">
                                The attacker selects a file or tool
                                to prepare for the attack.
                            </p>
                            <p id="weaponExample">
                                Example: Selecting a document as the
                                file that will be prepared.
                            </p>
                        </div>
                    </div>
                    <div class="recon2-navigation">
    <button type="button" id="weaponPrevious" class="recon2-nav-btn">
        ← Previous
    </button>

    <button type="button" id="weaponNext" class="recon2-nav-btn">
        Next →
    </button>
</div>
                </div>
            </section>

           
        `;

        setupWeaponizationInteractive();

    // =====================================
    // TOPIC 04 - DELIVERY
    // =====================================

    } else if (topicId === "delivery") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 04 • WEEK 10</span>
                <h1>03. Delivery</h1>
                <p>The third stage of the Cyber Kill Chain.</p>
            </div>

            <section class="lesson-section">
                <h2>1. What is Delivery?</h2>
                <p>
                    Delivery is the third stage of the Cyber Kill Chain.
                    In this stage, the attacker attempts to send the
                    prepared malicious content to the target.
                </p>
                <p>
                    The attacker may use different methods to deliver
                    the content, such as email attachments, malicious
                    links, infected websites, or USB devices.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. Common Delivery Methods</h2>

                <div class="delivery-methods">
                    <div class="delivery-method">
                        <span class="delivery-icon">📧</span>
                        <div>
                            <h3>Email Attachments</h3>
                            <p>Sending a malicious file through an email.</p>
                        </div>
                    </div>

                    <div class="delivery-method">
                        <span class="delivery-icon">🔗</span>
                        <div>
                            <h3>Malicious Links</h3>
                            <p>Sending links that lead to harmful websites.</p>
                        </div>
                    </div>

                    <div class="delivery-method">
                        <span class="delivery-icon">🌐</span>
                        <div>
                            <h3>Infected Websites</h3>
                            <p>
                                Using compromised websites to expose
                                visitors to malicious content.
                            </p>
                        </div>
                    </div>

                    <div class="delivery-method">
                        <span class="delivery-icon">💾</span>
                        <div>
                            <h3>USB Devices</h3>
                            <p>
                                Using infected USB devices to introduce
                                malicious files into a system.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        `;


    
// =====================================
// TOPIC 05 - EXPLOITATION
// =====================================

} else if (topicId === "exploitation") {

    topicContent.innerHTML = `
        <div class="lesson-header">
            <span class="lesson-tag">TOPIC 05 • WEEK 10</span>
            <h1>04. Exploitation</h1>
            <p>The fourth stage of the Cyber Kill Chain.</p>
        </div>

        <!-- DEFINITION + INTERACTIVE PROCESS -->

        <section class="lesson-section">

            <h2>1. What is Exploitation?</h2>

            <p>
                Exploitation is the fourth stage of the Cyber Kill Chain.
                In this stage, the attacker takes advantage of a weakness
                or vulnerability in the target system to gain unauthorized
                access or execute malicious code.
            </p>

            <h2>2. Exploitation Process</h2>

            <p>
                Click each step to understand how an attacker exploits
                a weakness in the target system.
            </p>

            <!-- THREE-STEP DIAGRAM -->

            <div class="exploit-diagram">

                <button type="button"
                    class="exploit-diagram-step active"
                    data-step="0">
                    <span>01</span>
                    <strong>Identify Weakness</strong>
                </button>

                <button type="button"
                    class="exploit-diagram-step"
                    data-step="1">
                    <span>02</span>
                    <strong>Target Vulnerability</strong>
                </button>

                <button type="button"
                    class="exploit-diagram-step"
                    data-step="2">
                    <span>03</span>
                    <strong>Gain Unauthorized Access</strong>
                </button>

            </div>

            <!-- INTERACTIVE EXPLANATION -->

            <div class="exploit-interactive">

                <div class="exploit-progress">
                    <span id="exploitStepNumber">STEP 01 / 03</span>
                    <span id="exploitStepName">Identify Weakness</span>
                </div>

                <div class="exploit-progress-track">
                    <div id="exploitProgressBar"></div>
                </div>

                <div class="exploit-content">

                    <h3 id="exploitTitle">Identify Weakness</h3>

                    <p id="exploitDescription">
                        The attacker looks for a weakness in the target system.
                    </p>

                    <div class="exploit-example">
                        <strong>EXAMPLE</strong>
                        <p id="exploitExample">
                            An application has an outdated version.
                        </p>
                    </div>

                </div>

                <div class="exploit-controls">

                    <button type="button" id="exploitPrev" disabled>
                        ← Previous
                    </button>

                    <button type="button" id="exploitNext">
                        Next →
                    </button>

                </div>

            </div>

        </section>


        <!-- COMMON TARGETS -->

        <section class="lesson-section">

            <h2>3. Common Targets of Exploitation</h2>

            <p>
                Attackers can target different parts of a computer system,
                such as:
            </p>

            <div class="target-list">

                <div class="target-item">
                    <h3>🌐 Web Applications</h3>
                    <p>
                        Websites may contain security flaws that attackers can misuse.
                    </p>
                </div>

                <div class="target-item">
                    <h3>💻 Operating Systems</h3>
                    <p>
                        Outdated operating systems may have security weaknesses.
                    </p>
                </div>

                <div class="target-item">
                    <h3>🖥️ Servers</h3>
                    <p>
                        Attackers may target servers to access stored information.
                    </p>
                </div>

                <div class="target-item">
                    <h3>🌐 Network Devices</h3>
                    <p>
                        Routers and other network devices may contain security flaws.
                    </p>
                </div>

                <div class="target-item">
                    <h3>⚙️ Software Applications</h3>
                    <p>
                        Programs with coding errors can become targets.
                    </p>
                </div>

            </div>

        </section>


        <!-- PREVENTION -->

        <section class="lesson-section">

            <h2>4. Prevention</h2>

            <ul>
                <li>Keep software updated.</li>
                <li>Perform regular security testing.</li>
                <li>Use firewalls.</li>
            </ul>

        </section>
    `;

    setupExploitationInteractive();


// =========================================
// EXPLOITATION INTERACTIVE DIAGRAM
// =========================================

function setupExploitationInteractive() {

    const steps = [
        {
            title: "Identify Weakness",
            description: "The attacker looks for a weakness in the target system.",
            example: "An application has an outdated version."
        },
        {
            title: "Target Vulnerability",
            description: "The attacker attempts to exploit the identified weakness.",
            example: "The outdated application contains a known security vulnerability."
        },
        {
            title: "Gain Unauthorized Access",
            description: "The vulnerability may allow access without permission.",
            example: "The attacker gains access to a restricted system area."
        }
    ];

    let currentStep = 0;

    const title = document.getElementById("exploitTitle");
    const description = document.getElementById("exploitDescription");
    const example = document.getElementById("exploitExample");
    const stepNumber = document.getElementById("exploitStepNumber");
    const stepName = document.getElementById("exploitStepName");
    const progressBar = document.getElementById("exploitProgressBar");
    const prevBtn = document.getElementById("exploitPrev");
    const nextBtn = document.getElementById("exploitNext");

    const diagramButtons = document.querySelectorAll(
        ".exploit-diagram-step"
    );

    if (
        !title || !description || !example ||
        !stepNumber || !stepName || !progressBar ||
        !prevBtn || !nextBtn
    ) return;

    function showStep() {

        const step = steps[currentStep];

        title.textContent = step.title;
        description.textContent = step.description;
        example.textContent = step.example;

        stepNumber.textContent =
            `STEP 0${currentStep + 1} / 03`;

        stepName.textContent = step.title;

        progressBar.style.width =
            `${((currentStep + 1) / steps.length) * 100}%`;

        prevBtn.disabled = currentStep === 0;

        nextBtn.textContent =
            currentStep === steps.length - 1
                ? "Start Again ↻"
                : "Next →";

        // Update active diagram button

        diagramButtons.forEach((btn, index) => {
            btn.classList.toggle(
                "active",
                index === currentStep
            );
        });
    }

    // Previous button

    prevBtn.addEventListener("click", () => {

        if (currentStep > 0) {
            currentStep--;
            showStep();
        }

    });

    // Next button

    nextBtn.addEventListener("click", () => {

        if (currentStep === steps.length - 1) {
            currentStep = 0;
        } else {
            currentStep++;
        }

        showStep();

    });

    // Diagram buttons

    diagramButtons.forEach((btn) => {

        btn.addEventListener("click", () => {

            currentStep = Number(btn.dataset.step);

            showStep();

        });

    });

    showStep();
}


    // =====================================
    // TOPIC 06 - INSTALLATION
    // =====================================

    } else if (topicId === "installation") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 06 • WEEK 10</span>
                <h1>05. Installation</h1>
                <p>The fifth stage of the Cyber Kill Chain.</p>
            </div>

            <section class="lesson-section">
                <h2>1. What is Installation?</h2>
                <p>
                    Installation is the fifth stage of the Cyber Kill Chain.
                    In this stage, after successful exploitation, the attacker
                    installs malicious software (malware) on the target system
                    to maintain access.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. Installation Process</h2>
               
<!-- INSTALLATION FOUR-STEP DIAGRAM -->
<div class="installation-diagram">

    <button type="button" class="installation-diagram-step active" data-step="0">
        <span>01</span>
        <strong>Prepare Installation</strong>
    </button>

    <button type="button" class="installation-diagram-step" data-step="1">
        <span>02</span>
        <strong>Install Malware</strong>
    </button>

    <button type="button" class="installation-diagram-step" data-step="2">
        <span>03</span>
        <strong>Run in Background</strong>
    </button>

    <button type="button" class="installation-diagram-step" data-step="3">
        <span>04</span>
        <strong>Maintain Access</strong>
    </button>

</div>
                <div class="install-interactive">

                    <div class="install-progress">
                        <span id="installStepNumber">STEP 01 / 04</span>
                        <span id="installStepName">Prepare Installation</span>
                    </div>

                    <div class="install-progress-track">
                        <div id="installProgressBar"></div>
                    </div>

                    <div class="install-content">
                        <h3 id="installTitle">Prepare Installation</h3>

                        <p id="installDescription">
                            The attacker prepares malicious software
                            for installation on the compromised system.
                        </p>

                        <div class="install-example">
                            <strong>EXAMPLE</strong>
                            <p id="installExample">
                                A simulated malware file is prepared
                                for a cybersecurity training demonstration.
                            </p>
                        </div>
                    </div>

                    <div class="install-controls">
                        <button id="installPrev" disabled>
                            ← Previous
                        </button>

                        <button id="installNext">
                            Next →
                        </button>
                    </div>

                </div>
            </section>
             <section class="lesson-section">
                <h2>3.Prevention </h2>
                <ul>
                    <li>Install trusted antivirus software.</li>
                    <li>Do not open suspicious email attachments.</li>
                    <li>Monitor unusual system activities.</li>
                </ul>
            </section>
        `;

        setupInstallationInteractive();


    // =====================================
    // TOPIC 07 - COMMAND & CONTROL
    // =====================================

    } else if (topicId === "c2") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 07 • WEEK 10</span>
                <h1>06. Command & Control (C2)</h1>
                <p>The sixth stage of the Cyber Kill Chain.</p>
            </div>
            <section class="lesson-section">
                <h2>1.Command & Control Process</h2>
                
<!-- COMMAND & CONTROL FOUR-STEP DIAGRAM -->
<div class="c2-diagram">

    <button type="button" class="c2-diagram-step active" data-step="0">
        <span>01</span>
        <strong>Establish Communication</strong>
    </button>

    <button type="button" class="c2-diagram-step" data-step="1">
        <span>02</span>
        <strong>Send Commands</strong>
    </button>

    <button type="button" class="c2-diagram-step" data-step="2">
        <span>03</span>
        <strong>Receive Information</strong>
    </button>

    <button type="button" class="c2-diagram-step" data-step="3">
        <span>04</span>
        <strong>Remote Control</strong>
    </button>

</div>
         <div class="c2-interactive">

                    <div class="c2-progress">
                        <span id="c2StepNumber">STEP 01 / 04</span>
                        <span id="c2StepName">Establish Communication</span>
                    </div>

                    <div class="c2-progress-track">
                        <div id="c2ProgressBar"></div>
                    </div>

                    <div class="c2-content">
                        <h3 id="c2Title">Establish Communication</h3>

                        <p id="c2Description">
                            The compromised system establishes
                            communication with the attacker's
                            command and control infrastructure.
                        </p>

                        <div class="c2-example">
                            <strong>EXAMPLE</strong>
                            <p id="c2Example">
                                A security monitoring tool detects
                                unusual outgoing network communication.
                            </p>
                        </div>
                    </div>

                    <div class="c2-controls">
                        <button id="c2Prev" disabled>
                            ← Previous
                        </button>

                        <button id="c2Next">
                            Next →
                        </button>
                    </div>

                </div>
            </section>
            
<!-- COMMON C2 COMMUNICATION METHODS -->

<section class="lesson-section">

    <h2>2. Common C2 Communication Methods</h2>

    <p>
        Attackers may use different communication methods
        to communicate with compromised systems.
    </p>

    <div class="c2-method-list">

        <div class="c2-method-item">
            <h3>🌐 HTTP/HTTPS</h3>
            <p>
                Attackers may use normal web traffic to communicate
                with compromised systems.
            </p>
        </div>

        <div class="c2-method-item">
            <h3>🔎 DNS</h3>
            <p>
                Attackers may misuse DNS requests to exchange information.
            </p>
        </div>

        <div class="c2-method-item">
            <h3>📧 Email</h3>
            <p>
                Email can sometimes be used as a communication channel.
            </p>
        </div>

    </div>

</section>

            <section class="lesson-section">
                <h2>3.Prevention </h2>
                <ul>
                    <li>Monitor unusual network traffic.</li>
                    <li>Use firewalls to block suspicious connections.</li>
                    <li>Keep security software updated.</li>
                </ul>
            </section>
        `;

        setupC2Interactive();


    // =====================================
    // TOPIC 08 - ACTIONS ON OBJECTIVES
    // =====================================

    } else if (topicId === "objectives") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 08 • WEEK 10</span>
                <h1>07. Actions on Objectives</h1>
            </div>

            <div class="lesson-section">
                <h2>1.What are Actions on Objectives?</h2>
                <p>
                    Explore how an attacker may attempt to achieve their final objective.
                </p>
             <!-- ACTIONS ON OBJECTIVES FOUR-STEP DIAGRAM -->
<div class="actions-diagram">

    <button type="button" class="actions-diagram-step active" data-step="0">
        <span>01</span>
        <strong>Access Target Data</strong>
    </button>

    <button type="button" class="actions-diagram-step" data-step="1">
        <span>02</span>
        <strong>Steal Information</strong>
    </button>

    <button type="button" class="actions-diagram-step" data-step="2">
        <span>03</span>
        <strong>Modify or Disrupt Data</strong>
    </button>

    <button type="button" class="actions-diagram-step" data-step="3">
        <span>04</span>
        <strong>Achieve Final Objective</strong>
    </button>

</div>   
              <div class="objective-interactive">
                    <div class="objective-progress">
                        <span id="objectiveStepNumber">STEP 1 OF 4</span>
                        <span id="objectiveStepName">Access Target Data</span>
                    </div>

                    <div class="objective-progress-track">
                        <div id="objectiveProgressBar"></div>
                    </div>

                    <div class="objective-content">
                        <h3 id="objectiveTitle">Access Target Data</h3>
                        <p id="objectiveDescription">
                            After gaining access, an attacker may attempt to access
                            sensitive information stored in the target system.
                        </p>

                        <div class="objective-example">
                            <strong>EXAMPLE</strong>
                            <p id="objectiveExample">
                                An attacker accesses confidential company documents.
                            </p>
                        </div>
                    </div>

                    <div class="objective-controls">
                        <button id="objectivePrev" disabled>Previous</button>
                        <button id="objectiveNext">Next</button>
                    </div>
                </div>
            </div>
            <div class="lesson-section">
                <h2>2. Prevention</h2>
                <ul class="defense-list">
                    <li>Use strong passwords and multi-factor authentication (MFA).</li>
                    <li>Encrypt sensitive and confidential information.</li>
                    <li>Maintain regular data backups.</li>
                </ul>
            </div>
        `;

        setupObjectivesInteractive();


    // =====================================
    // TOPIC 09 - BREAKING THE KILL CHAIN
    // =====================================

    } else if (topicId === "breaking") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 09 • WEEK 10</span>
                <h1>Breaking the Kill Chain</h1>
            </div>

            <div class="lesson-section">
                <h2>1. What is Breaking the Kill Chain?</h2>
                <p>
                    Breaking the Kill Chain means stopping or interrupting
                    an attack at any stage before the attacker achieves
                    their final objective.
                </p>
                
            </div>

            <div class="lesson-section">
                <h2>2. How Can We Break the Kill Chain?</h2>
                <ul class="defense-list">
                    <li><strong>Reconnaissance:</strong> Reduce publicly exposed information.</li>
                    <li><strong>Weaponization:</strong> Use email and malware security solutions.</li>
                    <li><strong>Delivery:</strong> Block suspicious emails and malicious attachments.</li>
                    <li><strong>Exploitation:</strong> Apply security patches and updates.</li>
                    <li><strong>Installation:</strong> Use antivirus and endpoint protection.</li>
                    <li><strong>Command & Control:</strong> Detect and block suspicious network connections.</li>
                    <li><strong>Actions on Objectives:</strong> Protect sensitive data and monitor unusual access.</li>
                </ul>
            </div>

           
            
        `;

    // =====================================
    // TOPIC 10 - SECURITY CONTROLS
    // =====================================

    } else if (topicId === "controls") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 10 • WEEK 10</span>
                <h1>Security Controls</h1>
                <p>Measures used to protect systems and information from cyber threats.</p>
            </div>

            <section class="lesson-section">
                <h2>1. What are Security Controls?</h2>
                <p>
                    Security controls are safeguards used by organizations
                    to protect their systems, networks, and data from
                    security threats. They help prevent attacks, detect
                    suspicious activities, and reduce damage.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. Types of Security Controls</h2>
                <p>
                    Security controls are commonly divided into three
                    main types:
                </p>

                <div class="delivery-methods">
                    <div class="delivery-method">
                        <span class="delivery-icon">🛡️</span>
                        <div>
                            <h3>Preventive Controls</h3>
                            <p>
                                These controls help prevent security
                                incidents before they happen.
                            </p>
                            <p><strong>Examples:</strong> Firewalls, strong passwords, and access control.</p>
                        </div>
                    </div>

                    <div class="delivery-method">
                        <span class="delivery-icon">🔍</span>
                        <div>
                            <h3>Detective Controls</h3>
                            <p>
                                These controls identify suspicious
                                activities or security incidents.
                            </p>
                            <p><strong>Examples:</strong> Security monitoring, IDS, and log analysis.</p>
                        </div>
                    </div>

                    <div class="delivery-method">
                        <span class="delivery-icon">🔧</span>
                        <div>
                            <h3>Corrective Controls</h3>
                            <p>
                                These controls help fix problems and
                                recover after a security incident.
                            </p>
                            <p><strong>Examples:</strong> Restoring backups, removing malware, and applying patches.</p>
                        </div>
                    </div>
                </div>
            </section>

        `;
    // =====================================
    // TOPIC 11 - PRIVACY, ANONYMITY & PSEUDONYMITY
    // =====================================

    } else if (topicId === "privacy") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 11 • WEEK 10</span>
                <h1>Privacy, Anonymity & Pseudonymity</h1>
                <p>
                    Understanding how personal information and identity
                    are protected when using the internet.
                </p>
            </div>

            <section class="lesson-section">
                <h2>1. What is Privacy?</h2>

                <p>
                    Privacy means having control over your personal
                    information and deciding how, when, and with whom
                    it is shared.
                </p>

                <p>
                    It focuses on protecting personal information
                    from unwanted access or misuse.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. What is Anonymity?</h2>

                <p>
                    Anonymity means performing an activity without
                    revealing your real identity.
                </p>

                <p>
                    Other people may see your activity, but they
                    cannot easily identify who you are.
                </p>
            </section>

            <section class="lesson-section">
                <h2>3. What is Pseudonymity?</h2>

                <p>
                    Pseudonymity means using a different name or
                    identity instead of your real identity.
                </p>

                <p>
                    Your real identity is hidden from other users,
                    but your activities can still be connected
                    through the same pseudonym.
                </p>
            </section>
<section class="lesson-section">
    <h2>4. Difference Between Them</h2>

    <div class="privacy-comparison">

        <div class="privacy-card">
            <div class="privacy-card-icon">🔒</div>
            <h3>Privacy</h3>
            <p class="privacy-meaning">
                Control over personal information.
            </p>
            <div class="privacy-focus">
                <span>Main Focus</span>
                <strong>Data Protection</strong>
            </div>
        </div>

        <div class="privacy-card">
            <div class="privacy-card-icon">👤</div>
            <h3>Anonymity</h3>
            <p class="privacy-meaning">
                Acting without revealing your real identity.
            </p>
            <div class="privacy-focus">
                <span>Main Focus</span>
                <strong>Identity Protection</strong>
            </div>
        </div>

        <div class="privacy-card">
            <div class="privacy-card-icon">🎭</div>
            <h3>Pseudonymity</h3>
            <p class="privacy-meaning">
                Using an alternative identity or name.
            </p>
            <div class="privacy-focus">
                <span>Main Focus</span>
                <strong>Identity Separation</strong>
            </div>
        </div>

    </div>
</section>  
        `;
    // =====================================
    // TOPIC 12 - ONLINE TRACKING
    // =====================================

    } else if (topicId === "tracking") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 12 • WEEK 10</span>
                <h1>Online Tracking</h1>
                <p>
                    Understanding how websites and online services
                    monitor user activities across the internet.
                </p>
            </div>

            <section class="lesson-section">
                <h2>1. What is Online Tracking?</h2>

                <p>
                    Online tracking is the process of collecting
                    information about a user's activities on the
                    internet.
                </p>

                <p>
                    Websites, applications, and advertising companies
                    use tracking technologies to understand user
                    behavior, preferences, and browsing habits.
                </p>
            </section>

        
            <section class="lesson-section">
                <h2>2. Common Online Tracking Methods</h2>

                <div class="tracking-methods">

                    <div class="tracking-method">
                        <div class="tracking-icon">🍪</div>
                        <div>
                            <h3>Cookies</h3>
                            <p>
                                Small pieces of data stored in a
                                browser to remember information
                                about a user and their activity.
                            </p>
                        </div>
                    </div>

                    <div class="tracking-method">
                        <div class="tracking-icon">🖥️</div>
                        <div>
                            <h3>Browser Fingerprinting</h3>
                            <p>
                                Collecting browser and device details
                                to create a profile that may help
                                identify or recognize a user.
                            </p>
                        </div>
                    </div>

                    <div class="tracking-method">
                        <div class="tracking-icon">📍</div>
                        <div>
                            <h3>IP Address Tracking</h3>
                            <p>
                                Using an IP address to estimate a
                                user's network and approximate
                                geographical location.
                            </p>
                        </div>
                    </div>

                    <div class="tracking-method">
                        <div class="tracking-icon">📊</div>
                        <div>
                            <h3>Tracking Pixels</h3>
                            <p>
                                Small, often invisible resources
                                used to record activities such as
                                opening an email or loading a webpage.
                            </p>
                        </div>
                    </div>

                </div>
            </section>
           <section class="lesson-section">
    <h2>3. How Does Online Tracking Happen?</h2>

    <p>
        Online tracking can happen through different parts of
        your online activity. Select each component to understand
        how information may be collected.
    </p>

    <div class="tracking-interactive">

        <div class="tracking-flow">
            <button class="tracking-node active" data-tracking="network">
                <span>🌐</span>
                <strong>Network</strong>
            </button>

            <div class="tracking-arrow">→</div>

            <button class="tracking-node" data-tracking="browser">
                <span>🌍</span>
                <strong>Browser</strong>
            </button>

            <div class="tracking-arrow">→</div>

            <button class="tracking-node" data-tracking="account">
                <span>👤</span>
                <strong>Account</strong>
            </button>

            <div class="tracking-arrow">→</div>

            <button class="tracking-node" data-tracking="content">
                <span>📄</span>
                <strong>Content</strong>
            </button>

            <div class="tracking-arrow">→</div>

            <button class="tracking-node" data-tracking="files">
                <span>📁</span>
                <strong>Files</strong>
            </button>
        </div>

        <div class="tracking-detail" id="trackingDetail">
            <span class="tracking-detail-label">COMPONENT 01</span>
            <h3>🌐 Network Tracking</h3>

            <p>
                When you connect to a website, network information
                can reveal details about your connection and
                approximate location.
            </p>

            <h4>What can be collected?</h4>
            <ul>
                <li>IP address</li>
                <li>Internet service provider</li>
                <li>Connection time and activity patterns</li>
                <li>Approximate geographical location</li>
            </ul>

            <div class="tracking-example">
                <strong>How it works</strong>
                <p>
                    When you visit a website, your device communicates
                    with its server. The server can usually see your
                    public IP address.
                </p>
            </div>
        </div>

    </div>
</section>

           
        `;
                setupOnlineTrackingInteractive();
                
    // =====================================
    // OTHER TOPICS - TEMPORARY PLACEHOLDER
    // =====================================
        setupOnlineTrackingInteractive();

    // =====================================
    // TOPIC 13 - METADATA & PRIVACY RISKS
    // =====================================

    } else if (topicId === "metadata") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 13 • WEEK 10</span>
                <h1>Metadata & Privacy Risks</h1>
                <p>
                    Understanding how hidden information in digital
                    files can create privacy risks.
                </p>
            </div>

            <section class="lesson-section">
                <h2>1. What is Metadata?</h2>
                <p>
                    Metadata is information that describes other data.
                    It provides details about a file, image, document,
                    or digital activity without necessarily showing
                    its actual content.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. What Information Can Metadata Contain?</h2>
                <ul>
                    <li>File name and type</li>
                    <li>Creation and modification dates</li>
                    <li>Author or creator name</li>
                    <li>Device and software information</li>
                    <li>GPS location in some photos</li>
                    <li>File size</li>
                </ul>
            </section>

            <section class="lesson-section">
                <h2>3. Examples of Metadata</h2>

                <div class="metadata-examples">

                    <div class="metadata-card">
                        <div class="metadata-icon">📷</div>
                        <h3>Images</h3>
                        <p>Camera model, date, time, and sometimes GPS location.</p>
                    </div>

                    <div class="metadata-card">
                        <div class="metadata-icon">📄</div>
                        <h3>Documents</h3>
                        <p>Author name, creation date, and software used.</p>
                    </div>

                    <div class="metadata-card">
                        <div class="metadata-icon">📧</div>
                        <h3>Emails</h3>
                        <p>Sender, receiver, date, time, and routing information.</p>
                    </div>

                    <div class="metadata-card">
                        <div class="metadata-icon">🎥</div>
                        <h3>Videos</h3>
                        <p>Recording date, device information, and video properties.</p>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
                <h2>4. Metadata Privacy Risks</h2>
                <ul>
                    <li>Reveal the location where a photo was taken.</li>
                    <li>Expose the identity of a document's author.</li>
                    <li>Reveal when a file was created or modified.</li>
                    <li>Expose device and software information.</li>
                    <li>Help others understand someone's activities.</li>
                </ul>
            </section>

            <section class="lesson-section">
                <h2>5. How Can Metadata Privacy Risks Be Reduced?</h2>
                <ul>
                    <li>Review metadata before sharing files.</li>
                    <li>Remove unnecessary location information from photos.</li>
                    <li>Check document properties before publishing.</li>
                    <li>Avoid sharing files containing sensitive details.</li>
                    <li>Use privacy settings available in apps and devices.</li>
                </ul>
            </section>
        `;

    } else if (topicId === "cookies") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 14 • WEEK 10</span>
                <h1>Cookies & Browser Privacy</h1>
                <p>
                    Learn how websites use cookies to remember information
                    and how cookies can affect online privacy.
                </p>
            </div>

            <section class="lesson-section">
                <h2>1. What are Cookies?</h2>
                <p>
                    Cookies are small pieces of data that websites store
                    in your browser. They help websites remember information
                    about your visit and preferences.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. Why Do Websites Use Cookies?</h2>
                <ul>
                    <li>Remember login sessions.</li>
                    <li>Save language and website preferences.</li>
                    <li>Keep items in a shopping cart.</li>
                    <li>Understand website traffic and usage.</li>
                    <li>Support personalized advertising.</li>
                </ul>
            </section>

            <section class="lesson-section">
                <h2>3. Types of Cookies</h2>

                <div class="cookie-cards">

                    <div class="cookie-card">
                        <div class="cookie-icon">🔐</div>
                        <h3>Session Cookies</h3>
                        <p>
                            Temporary cookies that are usually removed
                            when you close your browser.
                        </p>
                    </div>

                    <div class="cookie-card">
                        <div class="cookie-icon">💾</div>
                        <h3>Persistent Cookies</h3>
                        <p>
                            Cookies that remain stored until they expire
                            or are deleted.
                        </p>
                    </div>

                    <div class="cookie-card">
                        <div class="cookie-icon">🌐</div>
                        <h3>First-Party Cookies</h3>
                        <p>
                            Created by the website you are directly visiting.
                        </p>
                    </div>

                    <div class="cookie-card">
                        <div class="cookie-icon">📢</div>
                        <h3>Third-Party Cookies</h3>
                        <p>
                            Created by another domain embedded in a website,
                            often for advertising or tracking.
                        </p>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
                <h2>4. How Can Cookies Affect Privacy?</h2>
                <ul>
                    <li>May help websites recognize returning visitors.</li>
                    <li>Can remember browsing preferences and activity.</li>
                    <li>Third-party cookies may support tracking across websites.</li>
                    <li>May contribute to personalized advertisements.</li>
                    <li>Can expose session information if handled insecurely.</li>
                </ul>
                <p>
                    <strong>Remember:</strong> Cookies are not automatically
                    dangerous. Their privacy impact depends on how they are used.
                </p>
            </section>

            <section class="lesson-section">
                <h2>6. How to Improve Browser Privacy</h2>
                <ul>
                    <li>Review cookie consent options carefully.</li>
                    <li>Block third-party cookies where appropriate.</li>
                    <li>Clear cookies and browsing data regularly.</li>
                    <li>Use private browsing when needed.</li>
                    <li>Review browser privacy and security settings.</li>
                    <li>Keep your browser updated.</li>
                </ul>
            </section>
        `;

            // =====================================
    // TOPIC 15 - PROXY SERVERS
    // =====================================

    } else if (topicId === "proxy") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 15 • WEEK 10</span>
                <h1>Proxy Servers</h1>
                <p>
                    Understand how proxy servers work and how they
                    can provide privacy between users and websites.
                </p>
            </div>

            <section class="lesson-section">
                <h2>1. What is a Proxy Server?</h2>
                <p>
                    A proxy server is an intermediary between a user's
                    device and the internet. It receives a user's request
                    and forwards it to the destination website.
                </p>
                <p>
                    The website usually sees the proxy server's IP address
                    instead of the user's original IP address.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. How Does a Proxy Server Work?</h2>
                <ol>
                    <li>The user sends a request to access a website.</li>
                    <li>The request goes to the proxy server.</li>
                    <li>The proxy forwards the request to the website.</li>
                    <li>The website sends its response to the proxy.</li>
                    <li>The proxy forwards the response to the user.</li>
                </ol>

                <div class="proxy-flow">
                    <div class="proxy-flow-item">
                        <div class="proxy-flow-icon">💻</div>
                        <h3>User</h3>
                        <p>Sends a request</p>
                    </div>

                    <div class="proxy-arrow">→</div>

                    <div class="proxy-flow-item proxy-highlight">
                        <div class="proxy-flow-icon">🖥️</div>
                        <h3>Proxy Server</h3>
                        <p>Forwards the request</p>
                    </div>

                    <div class="proxy-arrow">→</div>

                    <div class="proxy-flow-item">
                        <div class="proxy-flow-icon">🌐</div>
                        <h3>Website</h3>
                        <p>Receives the request</p>
                    </div>
                </div>
            </section>

            <section class="lesson-section">
                <h2>3. Types of Proxy Servers</h2>

                <div class="proxy-cards">

                    <div class="proxy-card">
                        <div class="proxy-icon">🌍</div>
                        <h3>Forward Proxy</h3>
                        <p>
                            Acts on behalf of users to access websites
                            and other internet resources.
                        </p>
                    </div>

                    <div class="proxy-card">
                        <div class="proxy-icon">🛡️</div>
                        <h3>Reverse Proxy</h3>
                        <p>
                            Sits in front of web servers and handles
                            incoming requests from clients.
                        </p>
                    </div>

                    <div class="proxy-card">
                        <div class="proxy-icon">🔓</div>
                        <h3>Transparent Proxy</h3>
                        <p>
                            Forwards requests without necessarily
                            requiring users to configure their devices.
                        </p>
                    </div>

                    <div class="proxy-card">
                        <div class="proxy-icon">🔒</div>
                        <h3>Anonymous Proxy</h3>
                        <p>
                            Hides the user's original IP address from
                            the destination website, but may still
                            identify itself as a proxy.
                        </p>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
                <h2>4. Benefits of Proxy Servers</h2>
                <ul>
                    <li>Can hide the user's original IP address from websites.</li>
                    <li>Can help control access to websites.</li>
                    <li>May improve performance through caching.</li>
                    <li>Can help organizations monitor network traffic.</li>
                    <li>Can provide an additional layer of network security.</li>
                </ul>
            </section>

            <section class="lesson-section">
                <h2>5. Limitations of Proxy Servers</h2>
                <ul>
                    <li>Do not automatically encrypt all internet traffic.</li>
                    <li>Proxy providers may monitor user activity.</li>
                    <li>Some proxies may be slow or unreliable.</li>
                    <li>Do not guarantee complete anonymity.</li>
                    <li>Free or untrusted proxies may create security risks.</li>
                </ul>
            </section>
        `;
            // =====================================
    // TOPIC 16 - VIRTUAL PRIVATE NETWORK
    // =====================================

    } else if (topicId === "vpn") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 16 • WEEK 10</span>
                <h1>Virtual Private Network (VPN)</h1>
                <p>
                    Learn how a VPN creates an encrypted connection
                    and helps protect internet traffic.
                </p>
            </div>

            <section class="lesson-section">
                <h2>1. What is a VPN?</h2>
                <p>
                    A Virtual Private Network (VPN) is a technology
                    that creates an encrypted connection between a
                    user's device and a VPN server over the internet.
                </p>
                <p>
                    It helps protect internet traffic from being easily
                    viewed by others on the local network and can hide
                    the user's original IP address from destination websites.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. How Does a VPN Work?</h2>
                <ol>
                    <li>The user connects to a VPN application.</li>
                    <li>The VPN creates an encrypted connection to its server.</li>
                    <li>Internet traffic travels through this connection.</li>
                    <li>The VPN server forwards the traffic to the destination website.</li>
                    <li>The website sees the VPN server's IP address.</li>
                </ol>

                <div class="vpn-flow">

                    <div class="vpn-flow-item">
                        <div class="vpn-icon">💻</div>
                        <h3>User Device</h3>
                        <p>Original IP address</p>
                    </div>

                    <div class="vpn-connection">
                        <span>🔒</span>
                        <div class="vpn-line"></div>
                        <small>Encrypted Tunnel</small>
                    </div>

                    <div class="vpn-flow-item vpn-highlight">
                        <div class="vpn-icon">🛡️</div>
                        <h3>VPN Server</h3>
                        <p>VPN IP address</p>
                    </div>

                    <div class="vpn-arrow">→</div>

                    <div class="vpn-flow-item">
                        <div class="vpn-icon">🌐</div>
                        <h3>Website</h3>
                        <p>Receives request</p>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
    <h2>3. What is VPN Encryption?</h2>

    <p>
        Encryption converts readable information into an unreadable
        form to help protect data from unauthorized access.
    </p>

    <div class="vpn-encryption-card">

        <div class="vpn-encryption-item">
            <span>📄</span>
            <h3>Original Data</h3>

            <textarea id="vpnOriginalData">Hello, this is my data.</textarea>
        </div>

        <div class="vpn-encryption-item encrypted">
            <span>🔐</span>
            <h3>Encrypted Data</h3>

            <textarea id="vpnEncryptedData" readonly
                placeholder="Encrypted data will appear here"></textarea>
        </div>

    </div>

    <div class="vpn-encryption-item decrypted">
        <span>🔓</span>
        <h3>Decrypted Data</h3>

        <textarea id="vpnDecryptedData" readonly
            placeholder="Decrypted data will appear here"></textarea>
    </div>

    <div class="vpn-encryption-buttons">

        <button type="button" id="vpnEncryptBtn">
            🔒 Encrypt Data
        </button>

        <button type="button" id="vpnDecryptBtn">
            🔓 Decrypt Data
        </button>

    </div>

    <p id="vpnEncryptionMessage" class="vpn-encryption-message">
        Enter your text and click Encrypt Data.
    </p>

</section>

            <section class="lesson-section">
                <h2>4. Types of VPNs</h2>

                <div class="vpn-cards">

                    <div class="vpn-card">
                        <div class="vpn-card-icon">👤</div>
                        <h3>Remote Access VPN</h3>
                        <p>
                            Allows an individual user to securely
                            connect to an organization's private network
                            from another location.
                        </p>
                    </div>

                    <div class="vpn-card">
                        <div class="vpn-card-icon">🏢</div>
                        <h3>Site-to-Site VPN</h3>
                        <p>
                            Connects two or more organizational networks
                            securely over the internet.
                        </p>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
                <h2>5. Benefits of VPN</h2>
                <ul>
                    <li>Encrypts traffic between the device and VPN server.</li>
                    <li>Helps protect data on public Wi-Fi networks.</li>
                    <li>Hides the user's original IP address from destination websites.</li>
                    <li>Allows secure remote access to private networks.</li>
                    <li>Can help improve online privacy.</li>
                </ul>
            </section>

            <section class="lesson-section">
                <h2>6. Limitations of VPN</h2>
                <ul>
                    <li>Does not guarantee complete anonymity.</li>
                    <li>The VPN provider may be able to see some connection information.</li>
                    <li>May reduce internet speed.</li>
                    <li>Does not protect against every type of malware or cyberattack.</li>
                    <li>Does not prevent websites from tracking users through accounts or browser fingerprinting.</li>
                </ul>
            </section>

            
        `;
                setupVPNEncryption(); 

         // =====================================
    // TOPIC 17 - TOR & ONION ROUTING
    // =====================================

    } else if (topicId === "tor") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 17 • WEEK 10</span>
                <h1>Tor & Onion Routing</h1>
                <p>
                    Understand how Tor uses multiple relays and layers
                    of encryption to improve online privacy.
                </p>
            </div>

            <section class="lesson-section">
                <h2>1. What is Tor?</h2>
                <p>
                    Tor (The Onion Router) is a privacy-focused network
                    that helps users browse the internet with greater
                    anonymity by routing their traffic through multiple
                    volunteer-operated relays.
                </p>
                <p>
                    Tor is commonly accessed through the Tor Browser.
                    It makes it harder for a single relay to know both
                    the user's identity and final destination.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. What is Onion Routing?</h2>
                <p>
                    Onion Routing is a technique in which data is
                    protected with multiple layers of encryption.
                    Each relay removes one layer to discover where
                    to forward the traffic next.
                </p>
            </section>
<section class="lesson-section">
    <h2>3. How Does Tor Work?</h2>

    <p>
        Tor sends internet traffic through multiple relays.
        Each relay handles one layer of encryption.
        Click Next to understand each step.
    </p>

    <!-- Original Tor Flow Diagram -->
<!-- Original Tor Flow Diagram -->
<div class="tor-flow">

    <div class="tor-flow-item" id="torNode0">
        <span class="tor-icon">👤</span>
        <h3>User</h3>
    </div>

    <div class="tor-arrow">→</div>

    <div class="tor-flow-item tor-entry" id="torNode1">
        <span class="tor-icon">🛡️</span>
        <h3>Entry Relay</h3>
    </div>

    <div class="tor-arrow">→</div>

    <div class="tor-flow-item tor-middle" id="torNode2">
        <span class="tor-icon">🔄</span>
        <h3>Middle Relay</h3>
    </div>

    <div class="tor-arrow">→</div>

    <div class="tor-flow-item tor-exit" id="torNode3">
        <span class="tor-icon">🌐</span>
        <h3>Exit Relay</h3>
    </div>

    <div class="tor-arrow">→</div>

    <div class="tor-flow-item" id="torNode4">
        <span class="tor-icon">💻</span>
        <h3>Website</h3>
    </div>

</div>

    <!-- Interactive Explanation -->
    <div class="tor-interactive">

        <div class="tor-step-counter" id="torStepCounter">
            STEP 1 OF 5
        </div>

        <h3 id="torStepTitle">Step 1: User Connects to Tor</h3>

        <p id="torStepDescription">
            The user opens Tor Browser and requests access
            to a website. Tor prepares a route through multiple relays.
        </p>

        <div class="tor-progress">
            <div id="torProgressBar"></div>
        </div>

        <div class="tor-step-buttons">
            <button id="torPrevBtn" disabled>← Previous</button>
            <button id="torNextBtn">Next →</button>
        </div>

    </div>

</section>           

            <section class="lesson-section">
                <h2>4. Why is it Called Onion Routing?</h2>

                <p>
                    It is called Onion Routing because data is protected
                    by multiple layers of encryption, similar to the
                    layers of an onion.
                </p>

                <div class="tor-onion-visual">

                    <div class="onion-layer onion-outer">
                        <span>Layer 1</span>

                        <div class="onion-layer onion-middle">
                            <span>Layer 2</span>

                            <div class="onion-layer onion-inner">
                                <span>Layer 3</span>
                                <strong>Original Data</strong>
                            </div>

                        </div>
                    </div>

                </div>

                <p class="tor-visual-caption">
                    Conceptual illustration of multiple encryption layers.
                </p>
            </section>

            <section class="lesson-section">
                <h2>5. Types of Tor Relays</h2>

                <div class="tor-cards">

                    <div class="tor-card">
                        <div class="tor-card-icon">🚪</div>
                        <h3>Entry (Guard) Relay</h3>
                        <p>
                            The first relay. It knows the user's IP address
                            but does not normally know the final website.
                        </p>
                    </div>

                    <div class="tor-card">
                        <div class="tor-card-icon">🔄</div>
                        <h3>Middle Relay</h3>
                        <p>
                            Forwards encrypted traffic between the entry
                            and exit relays.
                        </p>
                    </div>

                    <div class="tor-card">
                        <div class="tor-card-icon">🚀</div>
                        <h3>Exit Relay</h3>
                        <p>
                            The final relay. It connects to the destination
                            website and may see unencrypted traffic if HTTPS
                            is not used.
                        </p>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
                <h2>6. Benefits of Tor</h2>

                <ul>
                    <li>Helps hide the user's IP address from destination websites.</li>
                    <li>Routes traffic through multiple relays.</li>
                    <li>Uses multiple layers of encryption inside the Tor network.</li>
                    <li>Helps reduce some forms of online tracking.</li>
                    <li>Supports privacy and access to information.</li>
                </ul>
            </section>

            <section class="lesson-section">
                <h2>7. Limitations of Tor</h2>

                <ul>
                    <li>Browsing can be slower because traffic passes through multiple relays.</li>
                    <li>Does not guarantee complete anonymity.</li>
                    <li>Exit relays may observe unencrypted traffic.</li>
                    <li>Logging into personal accounts can reveal your identity.</li>
                    <li>Some websites block or restrict Tor connections.</li>
                </ul>
            </section>

            
        `;    
        setupTorInteractive();      
         
// =====================================
// TOPIC 18 - DIRECT vs PROXY vs VPN vs TOR
// =====================================

} else if (topicId === "comparison") {

    topicContent.innerHTML = `
        <div class="lesson-header">
            <span class="lesson-tag">TOPIC 18 • WEEK 10</span>
            <h1>Direct vs Proxy vs VPN vs Tor</h1>
            <p>
                Understand how direct connections, proxy servers,
                VPNs, and Tor handle internet traffic and privacy.
            </p>
        </div>

        <section class="lesson-section">
            <h2>1. What Are These Connection Methods?</h2>

            <p>
                When we access a website, our internet traffic can
                travel through different connection methods.
                Each method provides a different level of privacy,
                encryption, and anonymity.
            </p>

            <div class="comparison-cards">

                <div class="comparison-card">
                    <div class="comparison-icon">💻</div>
                    <h3>Direct Connection</h3>
                    <p>
                        Your device connects directly to the website
                        without an additional intermediary server.
                    </p>
                </div>

                <div class="comparison-card">
                    <div class="comparison-icon">🔀</div>
                    <h3>Proxy Server</h3>
                    <p>
                        Your traffic passes through a proxy server
                        before reaching the website.
                    </p>
                </div>

                <div class="comparison-card">
                    <div class="comparison-icon">🔒</div>
                    <h3>VPN</h3>
                    <p>
                        Your traffic travels through an encrypted
                        tunnel to a VPN server.
                    </p>
                </div>

                <div class="comparison-card">
                    <div class="comparison-icon">🧅</div>
                    <h3>Tor</h3>
                    <p>
                        Your traffic passes through multiple relays
                        using layers of encryption.
                    </p>
                </div>

            </div>
        </section>

        <section class="lesson-section">
            <h2>2. How Does Each Connection Work?</h2>

            <div class="comparison-flow">

                <div class="comparison-flow-card">
                    <h3>💻 Direct</h3>
                    <div class="comparison-route">
                        <span>User</span>
                        <b>→</b>
                        <span>Website</span>
                    </div>
                    <p>Direct connection without an intermediary.</p>
                </div>

                <div class="comparison-flow-card">
                    <h3>🔀 Proxy</h3>
                    <div class="comparison-route">
                        <span>User</span>
                        <b>→</b>
                        <span>Proxy</span>
                        <b>→</b>
                        <span>Website</span>
                    </div>
                    <p>One intermediary server forwards the request.</p>
                </div>

                <div class="comparison-flow-card">
                    <h3>🔒 VPN</h3>
                    <div class="comparison-route">
                        <span>User</span>
                        <b>→</b>
                        <span>VPN Server</span>
                        <b>→</b>
                        <span>Website</span>
                    </div>
                    <p>Traffic travels through an encrypted VPN tunnel.</p>
                </div>

                <div class="comparison-flow-card">
                    <h3>🧅 Tor</h3>
                    <div class="comparison-route">
                        <span>User</span>
                        <b>→</b>
                        <span>Entry</span>
                        <b>→</b>
                        <span>Middle</span>
                        <b>→</b>
                        <span>Exit</span>
                        <b>→</b>
                        <span>Website</span>
                    </div>
                    <p>Traffic travels through multiple Tor relays.</p>
                </div>

            </div>
        </section>

        <section class="lesson-section">
            <h2>3. Comparison Table</h2>

            <div class="comparison-table-wrapper">
                <table class="comparison-table">
                    <thead>
                        <tr>
                            <th>Feature</th>
                            <th>Direct</th>
                            <th>Proxy</th>
                            <th>VPN</th>
                            <th>Tor</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td>Intermediary</td>
                            <td>None</td>
                            <td>One proxy</td>
                            <td>VPN server</td>
                            <td>Multiple relays</td>
                        </tr>

                        <tr>
                            <td>Traffic Encryption</td>
                            <td>Depends on HTTPS</td>
                            <td>Depends on setup</td>
                            <td>Encrypted tunnel</td>
                            <td>Layered encryption inside Tor</td>
                        </tr>

                        <tr>
                            <td>Hides Original IP from Website</td>
                            <td>No</td>
                            <td>Usually yes</td>
                            <td>Yes</td>
                            <td>Yes</td>
                        </tr>

                        <tr>
                            <td>Privacy Level</td>
                            <td>Low</td>
                            <td>Limited</td>
                            <td>Good</td>
                            <td>Strong network-level privacy</td>
                        </tr>

                        <tr>
                            <td>Speed</td>
                            <td>Usually fast</td>
                            <td>Depends on proxy</td>
                            <td>Depends on VPN</td>
                            <td>Usually slower</td>
                        </tr>

                        <tr>
                            <td>Multiple Relays</td>
                            <td>No</td>
                            <td>No</td>
                            <td>Normally no</td>
                            <td>Yes</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <section class="lesson-section">
            <h2>4. Advantages and Disadvantages</h2>

            <div class="comparison-pros-grid">

                <div class="comparison-pros-card">
                    <h3>💻 Direct Connection</h3>
                    <p><strong>Advantages</strong></p>
                    <ul>
                        <li>Simple connection.</li>
                        <li>Usually faster.</li>
                    </ul>
                    <p><strong>Disadvantages</strong></p>
                    <ul>
                        <li>Website can see your public IP address.</li>
                        <li>No extra privacy layer.</li>
                    </ul>
                </div>

                <div class="comparison-pros-card">
                    <h3>🔀 Proxy</h3>
                    <p><strong>Advantages</strong></p>
                    <ul>
                        <li>Can hide your IP from the website.</li>
                        <li>Can filter or control requests.</li>
                    </ul>
                    <p><strong>Disadvantages</strong></p>
                    <ul>
                        <li>Does not automatically encrypt traffic.</li>
                        <li>Proxy provider may monitor traffic.</li>
                    </ul>
                </div>

                <div class="comparison-pros-card">
                    <h3>🔒 VPN</h3>
                    <p><strong>Advantages</strong></p>
                    <ul>
                        <li>Encrypts traffic between device and VPN server.</li>
                        <li>Hides your IP from destination websites.</li>
                    </ul>
                    <p><strong>Disadvantages</strong></p>
                    <ul>
                        <li>VPN provider may see connection information.</li>
                        <li>Some VPN services cost money.</li>
                    </ul>
                </div>

                <div class="comparison-pros-card">
                    <h3>🧅 Tor</h3>
                    <p><strong>Advantages</strong></p>
                    <ul>
                        <li>Uses multiple relays.</li>
                        <li>Provides strong network-level privacy.</li>
                    </ul>
                    <p><strong>Disadvantages</strong></p>
                    <ul>
                        <li>Can be slower.</li>
                        <li>Does not guarantee complete anonymity.</li>
                    </ul>
                </div>

            </div>
        </section>

        <section class="lesson-section">
            <h2>5. Which One Should You Use?</h2>

            <div class="comparison-use-list">

                <div class="comparison-use-item">
                    <span>💻</span>
                    <div>
                        <h3>Direct Connection</h3>
                        <p>For normal browsing when no additional intermediary is needed.</p>
                    </div>
                </div>

                <div class="comparison-use-item">
                    <span>🔀</span>
                    <div>
                        <h3>Proxy</h3>
                        <p>For basic IP masking, filtering, or controlled network access.</p>
                    </div>
                </div>

                <div class="comparison-use-item">
                    <span>🔒</span>
                    <div>
                        <h3>VPN</h3>
                        <p>For protecting traffic on untrusted networks and routing traffic through a VPN provider.</p>
                    </div>
                </div>

                <div class="comparison-use-item">
                    <span>🧅</span>
                    <div>
                        <h3>Tor</h3>
                        <p>For situations where reducing direct linkability between your IP address and destination is important.</p>
                    </div>
                </div>

            </div>
        </section>

        
    `;

    // =====================================
    // TOPIC 19 - PRIVACY TOOLS: BENEFITS & LIMITS
    // =====================================

    } else if (topicId === "limitations") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 19 • WEEK 10</span>
                <h1>Privacy Tools: Benefits & Limits</h1>
                <p>
                    Learn how privacy tools protect online activity,
                    what they cannot protect, and how to use them wisely.
                </p>
            </div>

            <section class="lesson-section">
                <h2>1. What Are Privacy Tools?</h2>

                <p>
                    Privacy tools are applications and technologies
                    that help protect personal information and reduce
                    unwanted tracking while using the internet.
                </p>

                <p>Common privacy tools include:</p>

                <div class="privacy-tool-grid">

                    <div class="privacy-tool-card">
                        <span>🔒</span>
                        <h3>VPN</h3>
                        <p>Encrypts traffic between your device and the VPN server.</p>
                    </div>

                    <div class="privacy-tool-card">
                        <span>🧅</span>
                        <h3>Tor Browser</h3>
                        <p>Routes traffic through multiple relays to improve privacy.</p>
                    </div>

                    <div class="privacy-tool-card">
                        <span>🛡️</span>
                        <h3>Ad Blockers</h3>
                        <p>Block many advertisements and known tracking scripts.</p>
                    </div>

                    <div class="privacy-tool-card">
                        <span>🍪</span>
                        <h3>Privacy Extensions</h3>
                        <p>Help limit cookies, trackers, and unwanted website activity.</p>
                    </div>

                    <div class="privacy-tool-card">
                        <span>🔐</span>
                        <h3>Password Managers</h3>
                        <p>Help create and store strong, unique passwords.</p>
                    </div>

                    <div class="privacy-tool-card">
                        <span>🔑</span>
                        <h3>Multi-Factor Authentication</h3>
                        <p>Adds another verification step to protect accounts.</p>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
                <h2>2. Benefits of Privacy Tools</h2>

                <div class="privacy-benefit-list">

                    <div class="privacy-benefit">
                        <span>🔒</span>
                        <div>
                            <h3>Better Data Protection</h3>
                            <p>Encryption helps protect information from unauthorized access.</p>
                        </div>
                    </div>

                    <div class="privacy-benefit">
                        <span>👤</span>
                        <div>
                            <h3>Reduced Tracking</h3>
                            <p>Some tools limit tracking by websites and advertisers.</p>
                        </div>
                    </div>

                    <div class="privacy-benefit">
                        <span>🌐</span>
                        <div>
                            <h3>IP Address Protection</h3>
                            <p>VPNs and Tor can hide your original IP address from destination websites.</p>
                        </div>
                    </div>

                    <div class="privacy-benefit">
                        <span>🔑</span>
                        <div>
                            <h3>Account Security</h3>
                            <p>Password managers and MFA help protect online accounts.</p>
                        </div>
                    </div>

                    <div class="privacy-benefit">
                        <span>🧠</span>
                        <div>
                            <h3>More Control</h3>
                            <p>Privacy settings help users control what information they share.</p>
                        </div>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
                <h2>3. Limitations of Privacy Tools</h2>

                <div class="privacy-limits-grid">

                    <div class="privacy-limit-card">
                        <span>⚠️</span>
                        <h3>No Complete Anonymity</h3>
                        <p>No privacy tool can guarantee complete anonymity online.</p>
                    </div>

                    <div class="privacy-limit-card">
                        <span>👁️</span>
                        <h3>User Tracking</h3>
                        <p>Websites may still identify users through accounts, cookies, or browser fingerprinting.</p>
                    </div>

                    <div class="privacy-limit-card">
                        <span>🏢</span>
                        <h3>Provider Trust</h3>
                        <p>VPN and proxy providers may have access to connection information.</p>
                    </div>

                    <div class="privacy-limit-card">
                        <span>🐢</span>
                        <h3>Reduced Speed</h3>
                        <p>VPNs and Tor may slow down internet connections.</p>
                    </div>

                    <div class="privacy-limit-card">
                        <span>🦠</span>
                        <h3>Malware Risks</h3>
                        <p>Privacy tools do not automatically protect against every virus or malware attack.</p>
                    </div>

                    <div class="privacy-limit-card">
                        <span>👤</span>
                        <h3>Human Mistakes</h3>
                        <p>Sharing personal details or logging into identifiable accounts can reveal your identity.</p>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
                <h2>4. Real-Life Privacy Situations</h2>

                <p>
                    Read each situation and identify what a privacy
                    tool can and cannot protect.
                </p>

                <div class="privacy-scenario" id="privacyScenario">

                    <div class="privacy-scenario-counter" id="privacyScenarioCounter">
                        SCENARIO 1 OF 4
                    </div>

                    <h3 id="privacyScenarioTitle">
                        Using Public Wi-Fi
                    </h3>

                    <p id="privacyScenarioQuestion">
                        A student uses public Wi-Fi at a coffee shop.
                        Which tool can help protect traffic between
                        the device and a remote server?
                    </p>

                    <div class="privacy-scenario-options" id="privacyScenarioOptions">

                        <button type="button" data-answer="wrong">
                            Ad Blocker
                        </button>

                        <button type="button" data-answer="correct">
                            VPN
                        </button>

                        <button type="button" data-answer="wrong">
                            Password Manager
                        </button>

                    </div>

                    <p id="privacyScenarioFeedback" class="privacy-scenario-feedback"></p>

                    <button type="button" id="privacyScenarioNext" class="privacy-next-btn" disabled>
                        Next Scenario →
                    </button>

                </div>
            </section>

           
           
        `;

        setupPrivacyScenario();

        
    // =====================================
    // TOPIC 20 - PRIVACY THREAT MODEL
    // =====================================

    } else if (topicId === "threatmodel") {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">TOPIC 20 • WEEK 10</span>
                <h1>Privacy Threat Model</h1>
                <p>
                    Learn how to identify personal information,
                    possible threats, privacy risks, and suitable
                    security protections.
                </p>
            </div>

            <section class="lesson-section">
                <h2>1. What is a Privacy Threat Model?</h2>

                <p>
                    A Privacy Threat Model is a process used to
                    identify what personal information needs protection,
                    who might access it, how it could be exposed,
                    and what steps can reduce the risk.
                </p>

                <p>
                    It helps users make better decisions about
                    their online privacy and security.
                </p>
            </section>

            <section class="lesson-section">
                <h2>2. Main Elements of a Threat Model</h2>

                <div class="threat-model-grid">

                    <div class="threat-model-card">
                        <span>📁</span>
                        <h3>Assets</h3>
                        <p>
                            Information you want to protect, such as
                            passwords, personal photos, emails, and
                            financial information.
                        </p>
                    </div>

                    <div class="threat-model-card">
                        <span>👁️</span>
                        <h3>Threats</h3>
                        <p>
                            Possible dangers such as phishing,
                            identity theft, tracking, and data leaks.
                        </p>
                    </div>

                    <div class="threat-model-card">
                        <span>🎯</span>
                        <h3>Adversaries</h3>
                        <p>
                            People or organizations that may try to
                            access or misuse your information.
                        </p>
                    </div>

                    <div class="threat-model-card">
                        <span>⚠️</span>
                        <h3>Vulnerabilities</h3>
                        <p>
                            Weak points such as weak passwords,
                            outdated software, or unsafe sharing.
                        </p>
                    </div>

                    <div class="threat-model-card">
                        <span>🛡️</span>
                        <h3>Safeguards</h3>
                        <p>
                            Security measures such as encryption,
                            MFA, updates, and privacy settings.
                        </p>
                    </div>

                    <div class="threat-model-card">
                        <span>📊</span>
                        <h3>Risk</h3>
                        <p>
                            The possibility and impact of information
                            being exposed or misused.
                        </p>
                    </div>

                </div>
            </section>

            <section class="lesson-section">
                <h2>3. How to Create a Privacy Threat Model?</h2>

                <div class="threat-model-steps">

                    <div class="threat-step">
                        <span class="threat-step-number">01</span>
                        <div>
                            <h3>Identify Your Assets</h3>
                            <p>Decide what personal information you need to protect.</p>
                        </div>
                    </div>

                    <div class="threat-step">
                        <span class="threat-step-number">02</span>
                        <div>
                            <h3>Identify Threats</h3>
                            <p>Think about how your information could be stolen, tracked, or exposed.</p>
                        </div>
                    </div>

                    <div class="threat-step">
                        <span class="threat-step-number">03</span>
                        <div>
                            <h3>Identify Vulnerabilities</h3>
                            <p>Find weak passwords, unsafe applications, and other weaknesses.</p>
                        </div>
                    </div>

                    <div class="threat-step">
                        <span class="threat-step-number">04</span>
                        <div>
                            <h3>Evaluate Risks</h3>
                            <p>Consider how likely a threat is and how much damage it could cause.</p>
                        </div>
                    </div>

                    <div class="threat-step">
                        <span class="threat-step-number">05</span>
                        <div>
                            <h3>Choose Safeguards</h3>
                            <p>Select suitable security controls to reduce the identified risks.</p>
                        </div>
                    </div>

                </div>
            </section>

            

            <section class="lesson-section">
                <h2>4. Hands-on Practical: Build Your Threat Model</h2>

                <p>
                    Select an online activity and identify its
                    possible privacy risks. This is a fictional
                    educational assessment.
                </p>

                <div class="threat-practical">

                    <label for="threatActivity">Select an Online Activity</label>

                    <select id="threatActivity">
                        <option value="social">Using Social Media</option>
                        <option value="email">Using Email</option>
                        <option value="shopping">Online Shopping</option>
                        <option value="wifi">Using Public Wi-Fi</option>
                    </select>

                    <div class="threat-result" id="threatResult">
                        <h3>Threat Assessment</h3>
                        <p>Select an activity to view its threat model.</p>
                    </div>

                </div>
            </section>

            

            
        `;

        setupThreatModelPractical();


} else if (topicId === "quiz") {
    topicContent.innerHTML = `
        <div class="topic-heading">
            <span class="topic-label">ASSESSMENT • WEEK 10</span>
            <h1>Week 10 Quiz</h1>
            <p>Test your knowledge of Cyber Kill Chain, Privacy and Anonymity.</p>
        </div>

        <div class="quiz-container">
            <div class="quiz-top">
                <span id="quizQuestionNumber">Question 1 of 20</span>
                <span id="quizScorePreview">Answered: 0/20</span>
            </div>

            <div class="quiz-progress">
                <div id="quizProgressBar"></div>
            </div>

            <div class="quiz-question-card">
                <h2 id="quizQuestion">Question will appear here</h2>
                <div id="quizOptions" class="quiz-options"></div>
            </div>

            <p id="quizFeedback" class="quiz-feedback"></p>

            <div class="quiz-navigation">
                <button id="quizPrevious" type="button">Previous</button>
                <button id="quizNext" type="button">Next</button>
                <button id="quizSubmit" type="button" hidden>Submit Quiz</button>
            </div>

            <div id="quizResult" class="quiz-result" hidden></div>
        </div>
    `;

    setupWeek10Quiz();

    // =====================================
    // OTHER TOPICS - TEMPORARY PLACEHOLDER
    // =====================================

    } else {

        topicContent.innerHTML = `
            <div class="lesson-header">
                <span class="lesson-tag">WEEK 10</span>
                <h1>${selectedTopic.title}</h1>
                <p>
                    We will add the theory, interactive diagram,
                    and practical activity for this topic.
                </p>
            </div>
        `;
    }
   
    if (sidebar) {
        sidebar.classList.remove("open");
    }
}


// =========================================
// RECONNAISSANCE INTERACTIVE DIAGRAM
// =========================================

function setupReconInteractive() {

    const reconData = {
        people: {
            title: "People & Roles",
            description: "Information about employees, their job roles, and responsibilities.",
            example: "Example: Finding out who works as the IT Manager."
        },
        emails: {
            title: "Email Patterns",
            description: "Public email addresses and common email formats used by an organization.",
            example: "Example: Finding a public email address such as ahmed@company.example."
        },
        technology: {
            title: "Public Technologies",
            description: "Information about software, platforms, and technologies used by the target.",
            example: "Example: Discovering that a company website uses WordPress."
        },
        services: {
            title: "Exposed Services",
            description: "Information about services that are publicly accessible.",
            example: "Example: Finding that a company's website is available to the public."
        },
        relationships: {
            title: "Organizational Relationships",
            description: "Connections between departments, employees, partners, and other organizations.",
            example: "Example: Finding that a company works with another business partner."
        }
    };

    const nodes = document.querySelectorAll(".recon2-node");
    const title = document.getElementById("recon2Title");
    const description = document.getElementById("recon2Description");
    const example = document.getElementById("recon2Example");

    nodes.forEach(node => {
        node.addEventListener("click", () => {
            nodes.forEach(item => item.classList.remove("active"));
            node.classList.add("active");

            const selected = reconData[node.dataset.recon];

            if (selected) {
                title.textContent = selected.title;
                description.textContent = selected.description;
                example.textContent = selected.example;
            }
        });
    });
}

// =========================================
// WEAPONIZATION INTERACTIVE DIAGRAM
// =========================================

function setupWeaponizationInteractive() {

    const weaponData = {
        file: {
            title: "Select Malicious File",
            description: "The attacker selects a file or tool that will be prepared for the attack.",
            example: "Example: Selecting a document as the file that will be prepared."
        },
        weakness: {
            title: "Identify Weakness",
            description: "The attacker identifies a weakness in the target system that could be exploited.",
            example: "Example: Identifying outdated software with a known security vulnerability."
        },
        exploit: {
            title: "Prepare Exploit",
            description: "An exploit is prepared to take advantage of the identified weakness.",
            example: "Example: Preparing malicious content designed to target the software vulnerability."
        },
        combine: {
            title: "Combine Components",
            description: "The malicious file or content is combined with the exploit to prepare the attack.",
            example: "Example: Preparing a simulated training document to demonstrate the concept."
        },
        ready: {
            title: "Ready for Delivery",
            description: "The malicious content is prepared and ready for the next stage of the Cyber Kill Chain.",
            example: "Example: The prepared document is ready to be sent to the target in the Delivery stage."
        }
    };

    const nodes = Array.from(document.querySelectorAll(".weapon-node"));

    const title = document.getElementById("weaponTitle");
    const description = document.getElementById("weaponDescription");
    const example = document.getElementById("weaponExample");

    const previousBtn = document.getElementById("weaponPrevious");
    const nextBtn = document.getElementById("weaponNext");

    if (!nodes.length || !title || !description || !example ||
        !previousBtn || !nextBtn) return;

    function showWeaponStep(index) {

        if (index < 0 || index >= nodes.length) return;

        nodes.forEach((node, i) => {
            node.classList.toggle("active", i === index);
        });

        const selected = weaponData[nodes[index].dataset.weapon];

        if (selected) {
            title.textContent = selected.title;
            description.textContent = selected.description;
            example.textContent = selected.example;
        }

        previousBtn.disabled = index === 0;
        nextBtn.disabled = index === nodes.length - 1;
    }

    // Click on interactive cards
    nodes.forEach((node, index) => {
        node.addEventListener("click", () => {
            showWeaponStep(index);
        });
    });

    // Previous button
    previousBtn.addEventListener("click", () => {

        const activeIndex = nodes.findIndex(node =>
            node.classList.contains("active")
        );

        showWeaponStep(activeIndex - 1);
    });

    // Next button
    nextBtn.addEventListener("click", () => {

        const activeIndex = nodes.findIndex(node =>
            node.classList.contains("active")
        );

        showWeaponStep(activeIndex + 1);
    });

    // Initial step
    const initialIndex = Math.max(
        0,
        nodes.findIndex(node => node.classList.contains("active"))
    );

    showWeaponStep(initialIndex);
}


// =========================================
// EXPLOITATION INTERACTIVE DIAGRAM
// =========================================

function setupExploitationInteractive() {

    const steps = [
        {
            title: "Identify Weakness",
            description: "The attacker looks for a weakness in the target system.",
            example: "An application has an outdated version."
        },
        {
            title: "Target Vulnerability",
            description: "The attacker attempts to exploit the identified weakness.",
            example: "The outdated application contains a known security vulnerability."
        },
        {
            title: "Gain Unauthorized Access",
            description: "The vulnerability may allow access without permission.",
            example: "The attacker gains access to a restricted system area."
        }
    ];

    let currentStep = 0;

    const title = document.getElementById("exploitTitle");
    const description = document.getElementById("exploitDescription");
    const example = document.getElementById("exploitExample");
    const stepNumber = document.getElementById("exploitStepNumber");
    const stepName = document.getElementById("exploitStepName");
    const progressBar = document.getElementById("exploitProgressBar");
    const prevBtn = document.getElementById("exploitPrev");
    const nextBtn = document.getElementById("exploitNext");

    if (
        !title || !description || !example ||
        !stepNumber || !stepName || !progressBar ||
        !prevBtn || !nextBtn
    ) return;

    function showStep() {
        const step = steps[currentStep];

        title.textContent = step.title;
        description.textContent = step.description;
        example.textContent = step.example;

        // Updated total steps from 04 to 03
        stepNumber.textContent =
            `STEP 0${currentStep + 1} / 0${steps.length}`;

        stepName.textContent = step.title;

        progressBar.style.width =
            `${((currentStep + 1) / steps.length) * 100}%`;

        prevBtn.disabled = currentStep === 0;

        nextBtn.textContent =
            currentStep === steps.length - 1
                ? "Start Again ↻"
                : "Next →";
    }

    prevBtn.addEventListener("click", () => {
        if (currentStep > 0) {
            currentStep--;
            showStep();
        }
    });

    nextBtn.addEventListener("click", () => {
        if (currentStep === steps.length - 1) {
            currentStep = 0;
        } else {
            currentStep++;
        }

        showStep();
    });

    showStep();
}


// =========================================
// INSTALLATION INTERACTIVE DIAGRAM
// =========================================

function setupInstallationInteractive() {

    const steps = [
        {
            title: "Prepare Installation",
            description:
                "The attacker prepares malicious software for installation on the compromised system.",
            example:
                "A simulated malware file is prepared for a cybersecurity training demonstration."
        },
        {
            title: "Install Malware",
            description:
                "The malicious software is installed on the target system.",
            example:
                "A training simulation shows how an unwanted program could be placed on a system."
        },
        {
            title: "Run in Background",
            description:
                "The installed malware may run in the background without obvious signs to the user.",
            example:
                "A suspicious background process may appear in system monitoring tools."
        },
        {
            title: "Maintain Access",
            description:
                "The installed malware may help the attacker maintain access to the compromised system.",
            example:
                "The compromised system may remain accessible to the attacker for the next stage."
        }
    ];

    let currentStep = 0;

    const title = document.getElementById("installTitle");
    const description = document.getElementById("installDescription");
    const example = document.getElementById("installExample");
    const stepNumber = document.getElementById("installStepNumber");
    const stepName = document.getElementById("installStepName");
    const progressBar = document.getElementById("installProgressBar");
    const prevBtn = document.getElementById("installPrev");
    const nextBtn = document.getElementById("installNext");

    const diagramSteps = document.querySelectorAll(
        ".installation-diagram-step"
    );

    if (
        !title || !description || !example ||
        !stepNumber || !stepName || !progressBar ||
        !prevBtn || !nextBtn
    ) return;

    function showStep() {

        const step = steps[currentStep];

        title.textContent = step.title;
        description.textContent = step.description;
        example.textContent = step.example;

        stepNumber.textContent =
            `STEP 0${currentStep + 1} / 04`;

        stepName.textContent = step.title;

        progressBar.style.width =
            `${((currentStep + 1) / steps.length) * 100}%`;

        // Update diagram steps
        diagramSteps.forEach((node, index) => {

            node.classList.toggle(
                "active",
                index === currentStep
            );

            node.classList.toggle(
                "completed",
                index < currentStep
            );

        });

        prevBtn.disabled = currentStep === 0;

        nextBtn.textContent =
            currentStep === steps.length - 1
                ? "Start Again ↻"
                : "Next →";
    }

    // Previous button
    prevBtn.addEventListener("click", () => {

        if (currentStep > 0) {
            currentStep--;
            showStep();
        }

    });

    // Next button
    nextBtn.addEventListener("click", () => {

        if (currentStep === steps.length - 1) {
            currentStep = 0;
        } else {
            currentStep++;
        }

        showStep();

    });

    // Clickable diagram steps
    diagramSteps.forEach((node, index) => {

        node.addEventListener("click", () => {

            currentStep = index;
            showStep();

        });

    });

    showStep();
}



// =========================================
// COMMAND & CONTROL INTERACTIVE DIAGRAM
// =========================================

function setupC2Interactive() {

    const steps = [
        {
            title: "Establish Communication",
            description:
                "The attacker creates a connection between the infected computer and their server so they can communicate with each other.",
            example:
                "A security monitoring tool detects unusual outgoing network communication."
        },
        {
            title: "Send Commands",
            description:
                "The attacker sends instructions to the infected computer about what actions it should perform.",
            example:
                "A remote command is received by a compromised system."
        },
        {
            title: "Receive Information",
            description:
                "The infected computer sends information back to the attacker's server, such as system details or collected data.",
            example:
                "Unusual outgoing data transfers may appear in network monitoring logs."
        },
        {
            title: "Remote Control",
            description:
                "The attacker controls the infected computer from a distance and makes it perform different actions.",
            example:
                "The system may remain under remote control before the final attack stage."
        }
    ];

    let currentStep = 0;

    const title = document.getElementById("c2Title");
    const description = document.getElementById("c2Description");
    const example = document.getElementById("c2Example");
    const stepNumber = document.getElementById("c2StepNumber");
    const stepName = document.getElementById("c2StepName");
    const progressBar = document.getElementById("c2ProgressBar");
    const prevBtn = document.getElementById("c2Prev");
    const nextBtn = document.getElementById("c2Next");

    const diagramSteps = document.querySelectorAll(
        ".c2-diagram-step"
    );

    if (
        !title || !description || !example ||
        !stepNumber || !stepName || !progressBar ||
        !prevBtn || !nextBtn
    ) return;

    function showStep() {

        const step = steps[currentStep];

        title.textContent = step.title;
        description.textContent = step.description;
        example.textContent = step.example;

        stepNumber.textContent =
            `STEP 0${currentStep + 1} / 04`;

        stepName.textContent = step.title;

        progressBar.style.width =
            `${((currentStep + 1) / steps.length) * 100}%`;

        // Update diagram active and completed steps
        diagramSteps.forEach((node, index) => {

            node.classList.toggle(
                "active",
                index === currentStep
            );

            node.classList.toggle(
                "completed",
                index < currentStep
            );

        });

        prevBtn.disabled = currentStep === 0;

        nextBtn.textContent =
            currentStep === steps.length - 1
                ? "Start Again ↻"
                : "Next →";
    }

    // Previous button
    prevBtn.addEventListener("click", () => {

        if (currentStep > 0) {
            currentStep--;
            showStep();
        }

    });

    // Next button
    nextBtn.addEventListener("click", () => {

        if (currentStep === steps.length - 1) {
            currentStep = 0;
        } else {
            currentStep++;
        }

        showStep();

    });

    // Clickable diagram steps
    diagramSteps.forEach((node, index) => {

        node.addEventListener("click", () => {

            currentStep = index;
            showStep();

        });

    });

    showStep();
}



// =========================================
// ACTIONS ON OBJECTIVES INTERACTIVE DIAGRAM
// =========================================

function setupObjectivesInteractive() {

    const steps = [
        {
            title: "Access Target Data",
            description:
                "After gaining access, an attacker may attempt to access sensitive information stored in the target system.",
            example:
                "An attacker accesses confidential company documents."
        },
        {
            title: "Steal Information",
            description:
                "An attacker may attempt to collect and steal valuable or confidential information.",
            example:
                "Sensitive customer records are copied from the compromised system."
        },
        {
            title: "Modify or Disrupt Data",
            description:
                "An attacker may modify, delete, or damage important information and disrupt normal operations.",
            example:
                "Important company files are modified or deleted."
        },
        {
            title: "Achieve Final Objective",
            description:
                "The attacker attempts to complete the intended goal of the cyber attack.",
            example:
                "The organization's confidential information is stolen or its services are disrupted."
        }
    ];

    let currentStep = 0;

    const stepNumber = document.getElementById("objectiveStepNumber");
    const stepName = document.getElementById("objectiveStepName");
    const progressBar = document.getElementById("objectiveProgressBar");
    const title = document.getElementById("objectiveTitle");
    const description = document.getElementById("objectiveDescription");
    const example = document.getElementById("objectiveExample");
    const prevButton = document.getElementById("objectivePrev");
    const nextButton = document.getElementById("objectiveNext");

    const diagramSteps = document.querySelectorAll(
        ".actions-diagram-step"
    );

    if (
        !stepNumber || !stepName || !progressBar ||
        !title || !description || !example ||
        !prevButton || !nextButton
    ) return;

    function updateStep() {

        const step = steps[currentStep];

        stepNumber.textContent =
            `STEP ${currentStep + 1} OF ${steps.length}`;

        stepName.textContent = step.title;

        progressBar.style.width =
            `${((currentStep + 1) / steps.length) * 100}%`;

        title.textContent = step.title;
        description.textContent = step.description;
        example.textContent = step.example;

        // Update clickable diagram
        diagramSteps.forEach((node, index) => {

            node.classList.toggle(
                "active",
                index === currentStep
            );

            node.classList.toggle(
                "completed",
                index < currentStep
            );

        });

        prevButton.disabled = currentStep === 0;

        nextButton.textContent =
            currentStep === steps.length - 1
                ? "Start Again ↻"
                : "Next →";
    }

    // Previous button
    prevButton.addEventListener("click", () => {

        if (currentStep > 0) {
            currentStep--;
            updateStep();
        }

    });

    // Next button
    nextButton.addEventListener("click", () => {

        if (currentStep === steps.length - 1) {
            currentStep = 0;
        } else {
            currentStep++;
        }

        updateStep();

    });

    // Clickable diagram steps
    diagramSteps.forEach((node, index) => {

        node.addEventListener("click", () => {

            currentStep = index;
            updateStep();

        });

    });

    updateStep();
}

// =========================================
// MOBILE MENU
// =========================================

if (mobileMenuBtn && sidebar) {
    mobileMenuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });
}


// =========================================
// LOAD SIDEBAR WHEN WEBSITE OPENS
// =========================================

loadTopics();
selectTopic("intro");
// =====================================
// ONLINE TRACKING INTERACTIVE DIAGRAM
// =====================================


// =====================================
// ONLINE TRACKING INTERACTIVE DIAGRAM
// =====================================

function setupOnlineTrackingInteractive() {

    const trackingNodes = document.querySelectorAll(".tracking-node");
    const trackingDetail = document.getElementById("trackingDetail");

    if (!trackingNodes.length || !trackingDetail) return;

    const trackingData = {

        network: {
            label: "COMPONENT 01",
            title: "🌐 Network Tracking",
            description: "Websites and network services can observe details about your internet connection.",
            heading: "What can be collected?",
            points: [
                "Public IP address",
                "Internet service provider",
                "Connection time",
                "Approximate location"
            ],
            example: "When you visit a website, its server can usually see your public IP address."
        },

        browser: {
            label: "COMPONENT 02",
            title: "🌍 Browser Tracking",
            description: "Websites use browser technologies to recognize and track browser activity.",
            heading: "What can be collected?",
            points: [
                "Cookies and local storage",
                "Browser type and version",
                "Device and screen details",
                "Browser fingerprint"
            ],
            example: "A cookie can help a website recognize your browser when you visit again."
        },

        account: {
            label: "COMPONENT 03",
            title: "👤 Account Tracking",
            description: "Online services can connect your activities to your signed-in account.",
            heading: "What can be collected?",
            points: [
                "Login history",
                "Saved preferences",
                "Account activity",
                "Interactions with services"
            ],
            example: "A video platform may save the videos you watch in your signed-in account history."
        },

        content: {
            label: "COMPONENT 04",
            title: "📄 Content Tracking",
            description: "Websites can record how you interact with their online content.",
            heading: "What can be collected?",
            points: [
                "Search queries",
                "Pages and articles viewed",
                "Videos watched",
                "Links and buttons clicked"
            ],
            example: "Searching for laptops may lead a website to recommend similar products."
        },

        files: {
            label: "COMPONENT 05",
            title: "📁 File-Related Tracking",
            description: "Online services can collect information about files you upload, download, or share.",
            heading: "What can be collected?",
            points: [
                "File name and type",
                "File size",
                "Upload and download time",
                "File content when uploaded"
            ],
            example: "When you upload a PDF, the service may record its name, size, and upload time."
        }

    };

    const keys = Object.keys(trackingData);
    let currentIndex = 0;

    // DISPLAY SELECTED COMPONENT
    function showTrackingComponent(index) {

        if (index < 0 || index >= keys.length) return;

        currentIndex = index;

        const selected = keys[currentIndex];
        const data = trackingData[selected];

        // Update active component button
        trackingNodes.forEach(node => {

            const isActive = node.dataset.tracking === selected;

            node.classList.toggle("active", isActive);
            node.setAttribute("aria-pressed", isActive);

        });

        // Update component information
        trackingDetail.innerHTML = `

            <span class="tracking-detail-label">
                ${data.label}
            </span>

            <h3>${data.title}</h3>

            <p>${data.description}</p>

            <h4>${data.heading}</h4>

            <ul>
                ${data.points.map(point => `<li>${point}</li>`).join("")}
            </ul>

            <div class="tracking-example">
                <strong>How it works</strong>
                <p>${data.example}</p>
            </div>

            <div class="tracking-controls">

                <button
                    type="button"
                    class="tracking-prev"
                    ${currentIndex === 0 ? "disabled" : ""}
                >
                    ← Previous
                </button>

                <span class="tracking-count">
                    ${currentIndex + 1} / ${keys.length}
                </span>

                <button
                    type="button"
                    class="tracking-next"
                    ${currentIndex === keys.length - 1 ? "disabled" : ""}
                >
                    Next →
                </button>

            </div>
        `;
    }

    // CLICK COMPONENT BUTTONS
    trackingNodes.forEach(node => {

        node.addEventListener("click", () => {

            const selectedIndex = keys.indexOf(node.dataset.tracking);

            if (selectedIndex !== -1) {
                showTrackingComponent(selectedIndex);
            }

        });

    });

    // PREVIOUS / NEXT NAVIGATION
    trackingDetail.addEventListener("click", function(event) {

        if (event.target.closest(".tracking-next")) {
            showTrackingComponent(currentIndex + 1);
        }

        if (event.target.closest(".tracking-prev")) {
            showTrackingComponent(currentIndex - 1);
        }

    });

    // START WITH NETWORK
    showTrackingComponent(0);

}

function setupCookieInteractive() {

    const cookieButtons = document.querySelectorAll(".cookie-option");
    const cookieDetail = document.getElementById("cookieDetail");

    if (!cookieButtons.length || !cookieDetail) return;

    const cookieData = {

        session: {
            label: "COOKIE TYPE 01",
            title: "🔐 Session Cookies",
            description: "Session cookies temporarily store information while you use a website.",
            heading: "How do they work?",
            points: [
                "Usually deleted when the browser session ends.",
                "Help maintain login sessions.",
                "Can remember items in a shopping cart."
            ],
            privacy: "If session cookies are not protected properly, an attacker may be able to misuse session information."
        },

        persistent: {
            label: "COOKIE TYPE 02",
            title: "💾 Persistent Cookies",
            description: "Persistent cookies remain in your browser until their expiry date or until you delete them.",
            heading: "How do they work?",
            points: [
                "Remember your website preferences.",
                "May keep you signed in between visits.",
                "Can remember previous website activity."
            ],
            privacy: "Persistent cookies may allow websites to recognize your browser across multiple visits."
        },

        first: {
            label: "COOKIE TYPE 03",
            title: "🌐 First-Party Cookies",
            description: "First-party cookies are created by the website you are directly visiting.",
            heading: "How do they work?",
            points: [
                "Store website preferences.",
                "Remember language settings.",
                "Support login and shopping cart features."
            ],
            privacy: "They are commonly used for useful website functions, but may also store information about your activity on that website."
        },

        third: {
            label: "COOKIE TYPE 04",
            title: "📢 Third-Party Cookies",
            description: "Third-party cookies are created by a different domain embedded in the website you are visiting.",
            heading: "How do they work?",
            points: [
                "May be used by advertising services.",
                "Can help recognize browsers across different websites.",
                "May support targeted advertising."
            ],
            privacy: "They can create privacy concerns when information about your browsing activity is collected across multiple websites."
        }

    };

    function showCookieDetails(type) {

        const data = cookieData[type];

        if (!data) return;

        cookieButtons.forEach(button => {
            const active = button.dataset.cookie === type;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", active);
        });

        cookieDetail.innerHTML = `
            <span class="cookie-detail-label">${data.label}</span>

            <h3>${data.title}</h3>

            <p>${data.description}</p>

            <h4>${data.heading}</h4>

            <ul>
                ${data.points.map(point => `<li>${point}</li>`).join("")}
            </ul>

            <div class="cookie-privacy-note">
                <strong>Privacy Impact</strong>
                <p>${data.privacy}</p>
            </div>
        `;
    }

    cookieButtons.forEach(button => {

        button.addEventListener("click", () => {
            showCookieDetails(button.dataset.cookie);
        });

    });

    showCookieDetails("session");
}
function setupVPNEncryption() {

    const original = document.getElementById("vpnOriginalData");
    const encrypted = document.getElementById("vpnEncryptedData");
    const decrypted = document.getElementById("vpnDecryptedData");

    const encryptBtn = document.getElementById("vpnEncryptBtn");
    const decryptBtn = document.getElementById("vpnDecryptBtn");
    const message = document.getElementById("vpnEncryptionMessage");

    if (!original || !encrypted || !decrypted ||
        !encryptBtn || !decryptBtn || !message) {
        console.error("VPN encryption elements are missing.");
        return;
    }

    // Prevent duplicate event listeners
    if (encryptBtn.dataset.initialized === "true") return;
    encryptBtn.dataset.initialized = "true";

    let savedKey = null;
    let savedIV = null;
    let savedEncryptedData = null;

    // ENCRYPT DATA
    encryptBtn.addEventListener("click", async function () {

        const text = original.value;

        if (!text.trim()) {
            message.textContent = "Please enter some text first.";
            return;
        }

        if (!window.crypto || !window.crypto.subtle) {
            message.textContent =
                "Encryption requires HTTPS or localhost. Open your website using http://127.0.0.1:5000/";
            return;
        }

        try {

            message.textContent = "Encrypting data...";

            const encoder = new TextEncoder();
            const data = encoder.encode(text);

            savedKey = await crypto.subtle.generateKey(
                {
                    name: "AES-GCM",
                    length: 256
                },
                false,
                ["encrypt", "decrypt"]
            );

            savedIV = crypto.getRandomValues(new Uint8Array(12));

            savedEncryptedData = await crypto.subtle.encrypt(
                {
                    name: "AES-GCM",
                    iv: savedIV
                },
                savedKey,
                data
            );

            // Display encrypted data
            const bytes = new Uint8Array(savedEncryptedData);

            let binary = "";

            bytes.forEach(byte => {
                binary += String.fromCharCode(byte);
            });

            encrypted.value = btoa(binary);

            // Clear previous decrypted result
            decrypted.value = "";

            message.textContent = "Data encrypted successfully!";

        } catch (error) {

            console.error("Encryption error:", error);
            message.textContent = "Encryption failed: " + error.message;

        }

    });


    // DECRYPT DATA
    decryptBtn.addEventListener("click", async function () {

        if (!savedKey || !savedIV || !savedEncryptedData) {
            message.textContent = "Please encrypt your data first.";
            return;
        }

        try {

            message.textContent = "Decrypting data...";

            const result = await crypto.subtle.decrypt(
                {
                    name: "AES-GCM",
                    iv: savedIV
                },
                savedKey,
                savedEncryptedData
            );

            const decodedText = new TextDecoder().decode(result);

            decrypted.value = decodedText;

            message.textContent = "Data decrypted successfully!";

        } catch (error) {

            console.error("Decryption error:", error);
            message.textContent = "Decryption failed: " + error.message;

        }

    });

}
function setupTorInteractive() {

    const steps = [
        {
            title: "Step 1: User Connects to Tor",
            description: "The user opens Tor Browser and requests access to a website. Tor prepares a route through multiple relays."
        },
        {
            title: "Step 2: Entry (Guard) Relay",
            description: "Traffic first reaches the Entry Relay. It knows the user's IP address but not the final website."
        },
        {
            title: "Step 3: Middle Relay",
            description: "The Middle Relay forwards the traffic to the next relay without knowing the original user or final destination."
        },
        {
            title: "Step 4: Exit Relay",
            description: "The Exit Relay sends the request to the destination website. Without HTTPS, traffic may be readable at this point."
        },
        {
            title: "Step 5: Website Receives the Request",
            description: "The website receives the request from the Exit Relay's IP address instead of directly seeing the user's original IP address."
        }
    ];

    const counter = document.getElementById("torStepCounter");
    const title = document.getElementById("torStepTitle");
    const description = document.getElementById("torStepDescription");
    const progress = document.getElementById("torProgressBar");
    const prevBtn = document.getElementById("torPrevBtn");
    const nextBtn = document.getElementById("torNextBtn");

    const nodes = steps.map((step, index) =>
        document.getElementById(`torNode${index}`)
    );

    if (!counter || !title || !description ||
        !progress || !prevBtn || !nextBtn ||
        nodes.some(node => !node)) {
        console.error("Tor elements are missing.");
        return;
    }

    let currentStep = 0;

    function showStep() {

        const step = steps[currentStep];

        counter.textContent = `STEP ${currentStep + 1} OF 5`;
        title.textContent = step.title;
        description.textContent = step.description;

        progress.style.width =
            `${((currentStep + 1) / steps.length) * 100}%`;

        // Highlight current diagram node
        nodes.forEach((node, index) => {
            node.classList.toggle("tor-active", index === currentStep);
        });

        prevBtn.disabled = currentStep === 0;

        nextBtn.textContent =
            currentStep === steps.length - 1
                ? "Start Again ↻"
                : "Next →";
    }

    prevBtn.onclick = function () {
        if (currentStep > 0) {
            currentStep--;
            showStep();
        }
    };

    nextBtn.onclick = function () {
        currentStep =
            currentStep === steps.length - 1 ? 0 : currentStep + 1;

        showStep();
    };

    showStep();
}

function setupPrivacyScenario() {

    const scenarios = [
        {
            title: "Using Public Wi-Fi",
            question: "A student uses public Wi-Fi at a coffee shop. Which tool can help protect traffic between the device and a remote server?",
            options: ["Ad Blocker", "VPN", "Password Manager"],
            answer: 1,
            explanation: "Correct! A VPN encrypts traffic between your device and the VPN server. HTTPS also provides protection for individual website connections."
        },
        {
            title: "Avoiding Website Trackers",
            question: "A user wants to reduce advertisements and known tracking scripts while browsing. Which tool can help?",
            options: ["Ad Blocker", "VPN", "Password Manager"],
            answer: 0,
            explanation: "Correct! Ad blockers can block many advertisements and known tracking scripts, although they cannot stop all tracking."
        },
        {
            title: "Protecting Online Accounts",
            question: "A user wants to create and securely manage unique passwords for different websites. Which tool is most useful?",
            options: ["Tor Browser", "Proxy Server", "Password Manager"],
            answer: 2,
            explanation: "Correct! Password managers help create and store strong, unique passwords."
        },
        {
            title: "Understanding Privacy Limits",
            question: "A user connects through Tor and logs into their personal social media account. Are they completely anonymous?",
            options: ["Yes, always", "No, the account can identify them", "Tor disables account tracking"],
            answer: 1,
            explanation: "Correct! Logging into a personal account can reveal your identity even when using Tor."
        }
    ];

    const counter = document.getElementById("privacyScenarioCounter");
    const title = document.getElementById("privacyScenarioTitle");
    const question = document.getElementById("privacyScenarioQuestion");
    const optionsContainer = document.getElementById("privacyScenarioOptions");
    const feedback = document.getElementById("privacyScenarioFeedback");
    const nextBtn = document.getElementById("privacyScenarioNext");

    if (!counter || !title || !question ||
        !optionsContainer || !feedback || !nextBtn) return;

    let current = 0;
    let answered = false;

    function showScenario() {
        const scenario = scenarios[current];

        counter.textContent = `SCENARIO ${current + 1} OF ${scenarios.length}`;
        title.textContent = scenario.title;
        question.textContent = scenario.question;
        feedback.textContent = "";
        feedback.className = "privacy-scenario-feedback";
        optionsContainer.innerHTML = "";
        answered = false;
        nextBtn.disabled = true;
        nextBtn.textContent = current === scenarios.length - 1
            ? "Start Again ↻"
            : "Next Scenario →";

        scenario.options.forEach((option, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = option;

            button.addEventListener("click", function () {
                if (answered) return;

                answered = true;

                const isCorrect = index === scenario.answer;

                feedback.textContent = isCorrect
                    ? scenario.explanation
                    : "Not quite. " + scenario.explanation;

                feedback.classList.add(
                    isCorrect ? "correct" : "incorrect"
                );

                Array.from(optionsContainer.children).forEach((btn, i) => {
                    btn.disabled = true;

                    if (i === scenario.answer) {
                        btn.classList.add("correct-option");
                    } else if (i === index) {
                        btn.classList.add("wrong-option");
                    }
                });

                nextBtn.disabled = false;
            });

            optionsContainer.appendChild(button);
        });
    }

    nextBtn.onclick = function () {
        if (!answered) return;

        current = (current + 1) % scenarios.length;
        showScenario();
    };

    showScenario();
}

function setupThreatModelPractical() {

    const activity = document.getElementById("threatActivity");
    const result = document.getElementById("threatResult");

    if (!activity || !result) return;

    const threatData = {

        social: {
            asset: "Personal photos, messages, and profile information",
            threat: "Identity theft and online tracking",
            adversary: "Cybercriminals or unauthorized data collectors",
            vulnerability: "Public profile and excessive personal sharing",
            risk: "Personal information may be collected or misused",
            safeguard: "Private account settings, limited sharing, and MFA"
        },

        email: {
            asset: "Emails, attachments, and account credentials",
            threat: "Phishing and account compromise",
            adversary: "Phishing attackers",
            vulnerability: "Weak password and clicking suspicious links",
            risk: "Unauthorized access to emails and documents",
            safeguard: "Strong password, MFA, and phishing awareness"
        },

        shopping: {
            asset: "Payment details, address, and purchase history",
            threat: "Payment fraud and data theft",
            adversary: "Fraudsters or malicious websites",
            vulnerability: "Untrusted shopping websites and unsafe payment practices",
            risk: "Financial loss or exposure of personal information",
            safeguard: "Trusted websites, secure payment methods, and account protection"
        },

        wifi: {
            asset: "Online communications and account information",
            threat: "Traffic interception and fake Wi-Fi networks",
            adversary: "An attacker operating or monitoring an unsafe network",
            vulnerability: "Connecting to untrusted Wi-Fi without checking security",
            risk: "Exposure of unprotected communications",
            safeguard: "HTTPS, a trusted VPN, and avoiding sensitive activity on suspicious networks"
        }

    };

    function showThreatModel() {

        const data = threatData[activity.value];

        result.innerHTML = `
            <h3>Threat Assessment</h3>

            <div class="threat-result-item">
                <strong>📁 Asset</strong>
                <p>${data.asset}</p>
            </div>

            <div class="threat-result-item">
                <strong>👁️ Threat</strong>
                <p>${data.threat}</p>
            </div>

            <div class="threat-result-item">
                <strong>🎯 Adversary</strong>
                <p>${data.adversary}</p>
            </div>

            <div class="threat-result-item">
                <strong>⚠️ Vulnerability</strong>
                <p>${data.vulnerability}</p>
            </div>

            <div class="threat-result-item">
                <strong>📊 Risk</strong>
                <p>${data.risk}</p>
            </div>

            <div class="threat-result-item">
                <strong>🛡️ Safeguard</strong>
                <p>${data.safeguard}</p>
            </div>
        `;
    }

    activity.addEventListener("change", showThreatModel);

    showThreatModel();
}


function setupWeek10Quiz() {

    // KEEP YOUR EXISTING 20 QUESTIONS HERE
    const questions = [
        // Paste all 20 question objects from your existing code here.
      {
            question: "1. What is the first stage of the Cyber Kill Chain?",
            options: ["Delivery", "Reconnaissance", "Exploitation", "Installation"],
            answer: 1,
            explanation: "Reconnaissance is the first stage, where an attacker gathers information about the target."
        },
        {
            question: "2. What happens during the Weaponization stage?",
            options: [
                "The attacker steals data",
                "The attacker creates or prepares a malicious payload",
                "The attacker deletes files",
                "The attacker blocks network traffic"
            ],
            answer: 1,
            explanation: "Weaponization involves preparing a malicious payload or exploit for the target."
        },
        {
            question: "3. Which stage involves sending a malicious email or file to the target?",
            options: ["Delivery", "Installation", "Reconnaissance", "Actions on Objectives"],
            answer: 0,
            explanation: "During Delivery, the attacker sends the malicious payload to the target."
        },
        {
            question: "4. What is the main purpose of the Exploitation stage?",
            options: [
                "To collect public information",
                "To exploit a vulnerability",
                "To encrypt a VPN connection",
                "To remove browser cookies"
            ],
            answer: 1,
            explanation: "Exploitation takes advantage of a vulnerability to gain access or execute code."
        },
        {
            question: "5. What happens during the Installation stage?",
            options: [
                "Malware or another tool is installed on the target system",
                "The attacker researches the organization",
                "The attacker sends a phishing email",
                "The user clears browser history"
            ],
            answer: 0,
            explanation: "Installation establishes malicious software or tools on the compromised system."
        },
        {
            question: "6. What does Command and Control (C2) allow an attacker to do?",
            options: [
                "Create strong passwords",
                "Communicate with a compromised system",
                "Remove all network devices",
                "Update browser settings"
            ],
            answer: 1,
            explanation: "C2 provides a communication channel between the attacker and compromised system."
        },
        {
            question: "7. Which is an example of Actions on Objectives?",
            options: [
                "Scanning public websites",
                "Preparing a malicious attachment",
                "Stealing confidential information",
                "Creating a VPN connection"
            ],
            answer: 2,
            explanation: "Actions on Objectives involve achieving the attacker's final goal, such as stealing data."
        },
        {
            question: "8. What is the main purpose of breaking the Cyber Kill Chain?",
            options: [
                "To stop or disrupt an attack",
                "To make an attack faster",
                "To hide all network devices",
                "To remove all security controls"
            ],
            answer: 0,
            explanation: "Breaking the chain means detecting or preventing an attack at one or more stages."
        },
        {
            question: "9. Which security control helps identify suspicious network traffic?",
            options: [
                "Screen brightness",
                "Network monitoring",
                "Desktop wallpaper",
                "File compression"
            ],
            answer: 1,
            explanation: "Network monitoring helps detect unusual or suspicious network activity."
        },
        {
            question: "10. What is a privacy threat model?",
            options: [
                "A method for designing websites",
                "A way to identify privacy risks and choose protections",
                "A tool for increasing internet speed",
                "A method for deleting operating systems"
            ],
            answer: 1,
            explanation: "Threat modeling identifies assets, threats, vulnerabilities and suitable safeguards."
        },
        {
            question: "11. What is metadata?",
            options: [
                "Information about other data",
                "A type of computer virus",
                "A network cable",
                "An encrypted password"
            ],
            answer: 0,
            explanation: "Metadata describes other data, such as a file's creation date or author."
        },
        {
            question: "12. Which information can a photo's metadata contain?",
            options: [
                "Only its file name",
                "GPS location and camera details",
                "Only the website password",
                "The user's browser history"
            ],
            answer: 1,
            explanation: "Photo metadata can include GPS coordinates, camera model and capture date."
        },
        {
            question: "13. What is the main purpose of browser cookies?",
            options: [
                "To physically protect a computer",
                "To store information about a website session or preferences",
                "To encrypt every internet connection",
                "To remove malware automatically"
            ],
            answer: 1,
            explanation: "Cookies store information such as session identifiers and user preferences."
        },
        {
            question: "14. Which cookie is generally removed when a browser session ends?",
            options: [
                "Persistent cookie",
                "Third-party cookie",
                "Session cookie",
                "Tracking pixel"
            ],
            answer: 2,
            explanation: "Session cookies are generally removed when the browser session ends."
        },
        {
            question: "15. What does a proxy server do?",
            options: [
                "Acts as an intermediary between a user and a destination",
                "Repairs damaged hardware",
                "Creates a new operating system",
                "Automatically encrypts all internet traffic"
            ],
            answer: 0,
            explanation: "A proxy forwards requests between a user and a destination server."
        },
        {
            question: "16. Which statement about a VPN is correct?",
            options: [
                "It guarantees complete anonymity",
                "It encrypts the connection between the device and VPN server",
                "It removes every online tracker",
                "It makes passwords unnecessary"
            ],
            answer: 1,
            explanation: "A VPN encrypts the tunnel between the user's device and the VPN server."
        },
        {
            question: "17. What is the main idea behind Tor's onion routing?",
            options: [
                "Sending data through multiple relays using layers of encryption",
                "Sending all data through one public server",
                "Removing all encryption from traffic",
                "Saving passwords in browser cookies"
            ],
            answer: 0,
            explanation: "Tor uses multiple relays and layered encryption to separate knowledge of the communication path."
        },
        {
            question: "18. Which Tor relay is the first relay in a typical Tor circuit?",
            options: [
                "Exit relay",
                "Middle relay",
                "Entry or Guard relay",
                "Destination website"
            ],
            answer: 2,
            explanation: "The entry or Guard relay is the first relay in a typical Tor circuit."
        },
        {
            question: "19. What is pseudonymity?",
            options: [
                "Using an alternative identity or identifier instead of a real identity",
                "Having no internet connection",
                "Deleting all computer files",
                "Sharing passwords publicly"
            ],
            answer: 0,
            explanation: "Pseudonymity means using a pseudonym or alternative identifier rather than a real identity."
        },
        {
            question: "20. Why should users create a privacy threat model?",
            options: [
                "To identify what they need to protect and possible risks",
                "To increase screen resolution",
                "To disable every security feature",
                "To make every website public"
            ],
            answer: 0,
            explanation: "A privacy threat model helps users understand their risks and select suitable safeguards."
        }
    ];


    let currentQuestion = 0;
    let userAnswers = new Array(questions.length).fill(null);

    const questionNumber = document.getElementById("quizQuestionNumber");
    const scorePreview = document.getElementById("quizScorePreview");
    const progressBar = document.getElementById("quizProgressBar");
    const questionText = document.getElementById("quizQuestion");
    const optionsContainer = document.getElementById("quizOptions");
    const feedback = document.getElementById("quizFeedback");
    const previousBtn = document.getElementById("quizPrevious");
    const nextBtn = document.getElementById("quizNext");
    const submitBtn = document.getElementById("quizSubmit");

    function renderQuestion() {

        const q = questions[currentQuestion];

        questionNumber.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        scorePreview.textContent =
            `Answered: ${userAnswers.filter(a => a !== null).length}/${questions.length}`;

        progressBar.style.width =
            `${((currentQuestion + 1) / questions.length) * 100}%`;

        questionText.textContent = q.question;
        optionsContainer.innerHTML = "";
        feedback.textContent = "";

        q.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "quiz-option";
            button.textContent =
                `${String.fromCharCode(65 + index)}. ${option}`;

            if (userAnswers[currentQuestion] !== null) {

                if (index === q.answer) {
                    button.classList.add("answer-correct");
                }

                if (
                    index === userAnswers[currentQuestion] &&
                    index !== q.answer
                ) {
                    button.classList.add("answer-incorrect");
                }

                button.disabled = true;

            }

            button.addEventListener("click", function () {

                if (userAnswers[currentQuestion] !== null) return;

                userAnswers[currentQuestion] = index;

                renderQuestion();

                if (index === q.answer) {
                    feedback.textContent = "✓ Correct! " + q.explanation;
                    feedback.style.color = "#22c55e";
                } else {
                    feedback.textContent =
                        "✗ Incorrect! Correct answer: " + q.options[q.answer];

                    feedback.style.color = "#ef4444";
                }

            });

            optionsContainer.appendChild(button);

        });

        previousBtn.disabled = currentQuestion === 0;

        nextBtn.hidden = currentQuestion === questions.length - 1;
        submitBtn.hidden = currentQuestion !== questions.length - 1;

    }

    previousBtn.addEventListener("click", function () {

        if (currentQuestion > 0) {
            currentQuestion--;
            renderQuestion();
        }

    });

    nextBtn.addEventListener("click", function () {

        if (userAnswers[currentQuestion] === null) {
            feedback.textContent = "Please select an answer before continuing.";
            return;
        }

        currentQuestion++;
        renderQuestion();

    });

    submitBtn.addEventListener("click", function () {

        if (userAnswers[currentQuestion] === null) {
            feedback.textContent = "Please select an answer before submitting.";
            return;
        }

        const unanswered = userAnswers.filter(a => a === null).length;

        if (unanswered > 0) {
            feedback.textContent =
                `You still have ${unanswered} unanswered question(s).`;
            return;
        }

        const score = questions.reduce((total, q, index) => {
            return total + (userAnswers[index] === q.answer ? 1 : 0);
        }, 0);

        const percentage =
            Math.round((score / questions.length) * 100);

        let message = "";

        if (percentage >= 80) {
            message = "Excellent work! You have a strong understanding of Week 10.";
        } else if (percentage >= 60) {
            message = "Good effort! Review the questions you missed.";
        } else {
            message = "Keep practicing! Revise the Week 10 topics and try again.";
        }

        topicContent.querySelector(".quiz-container").innerHTML = `
            <div class="quiz-result">
                <h2>Quiz Completed!</h2>
                <div class="quiz-score">${score} / ${questions.length}</div>
                <h3>${percentage}%</h3>
                <p>${message}</p>

                <div class="quiz-review">
                    <h3>Answer Review</h3>

                    ${questions.map((q, index) => {
                        const correct = userAnswers[index] === q.answer;

                        return `
                            <div class="quiz-review-item ${correct ? "correct" : "incorrect"}">
                                <strong>${q.question}</strong>
                                <p>Your answer: ${q.options[userAnswers[index]]}</p>
                                <p>Correct answer: ${q.options[q.answer]}</p>
                                <small>${q.explanation}</small>
                            </div>
                        `;
                    }).join("")}
                </div>

                <button type="button" id="quizRestart">Restart Quiz</button>
            </div>
        `;

        document.getElementById("quizRestart").addEventListener("click", function () {
            setupWeek10Quiz();
        });

    });

    renderQuestion();
}
function setupReconNavigation() {

    const nodes = document.querySelectorAll(".recon2-node");
    const previousBtn = document.getElementById("recon2Previous");
    const nextBtn = document.getElementById("recon2Next");

    if (!nodes.length || !previousBtn || !nextBtn) return;

    function updateButtons() {
        const activeIndex = Array.from(nodes).findIndex(
            node => node.classList.contains("active")
        );

        previousBtn.disabled = activeIndex <= 0;
        nextBtn.disabled = activeIndex >= nodes.length - 1;
    }

    nodes.forEach(node => {
        node.addEventListener("click", updateButtons);
    });

    previousBtn.addEventListener("click", () => {
        const activeIndex = Array.from(nodes).findIndex(
            node => node.classList.contains("active")
        );

        if (activeIndex > 0) {
            nodes[activeIndex - 1].click();
        }
    });

    nextBtn.addEventListener("click", () => {
        const activeIndex = Array.from(nodes).findIndex(
            node => node.classList.contains("active")
        );

        if (activeIndex < nodes.length - 1) {
            nodes[activeIndex + 1].click();
        }
    });

    updateButtons();
}
function setupWeaponizationNavigation() {

    const nodes = document.querySelectorAll(".weapon-node");
    const previousBtn = document.getElementById("weaponPrevious");
    const nextBtn = document.getElementById("weaponNext");

    if (!nodes.length || !previousBtn || !nextBtn) return;

    function updateButtons() {
        const activeIndex = Array.from(nodes).findIndex(
            node => node.classList.contains("active")
        );

        previousBtn.disabled = activeIndex <= 0;
        nextBtn.disabled = activeIndex >= nodes.length - 1;
    }

    nodes.forEach(node => {
        node.addEventListener("click", updateButtons);
    });

    previousBtn.addEventListener("click", () => {
        const activeIndex = Array.from(nodes).findIndex(
            node => node.classList.contains("active")
        );

        if (activeIndex > 0) {
            nodes[activeIndex - 1].click();
        }
    });

    nextBtn.addEventListener("click", () => {
        const activeIndex = Array.from(nodes).findIndex(
            node => node.classList.contains("active")
        );

        if (activeIndex < nodes.length - 1) {
            nodes[activeIndex + 1].click();
        }
    });

    updateButtons();
}

// =========================================
// EXPLOITATION INTERACTIVE DIAGRAM
// =========================================

function setupExploitationInteractive() {

    const steps = [
        {
            title: "Identify Weakness",
            description: "The attacker looks for a weakness in the target system.",
            example: "An application has an outdated version."
        },
        {
            title: "Target Vulnerability",
            description: "The attacker attempts to exploit the identified weakness.",
            example: "The outdated application contains a known security vulnerability."
        },
        {
            title: "Gain Unauthorized Access",
            description: "The vulnerability may allow access without permission.",
            example: "The attacker gains access to a restricted system area."
        }
        
    ];

    let currentStep = 0;

    const title = document.getElementById("exploitTitle");
    const description = document.getElementById("exploitDescription");
    const example = document.getElementById("exploitExample");
    const stepNumber = document.getElementById("exploitStepNumber");
    const stepName = document.getElementById("exploitStepName");
    const progressBar = document.getElementById("exploitProgressBar");
    const prevBtn = document.getElementById("exploitPrev");
    const nextBtn = document.getElementById("exploitNext");

    const diagramSteps = document.querySelectorAll(".exploit-diagram-step");

    if (
        !title || !description || !example ||
        !stepNumber || !stepName || !progressBar ||
        !prevBtn || !nextBtn
    ) return;

    function showStep() {

        const step = steps[currentStep];

        title.textContent = step.title;
        description.textContent = step.description;
        example.textContent = step.example;
        stepNumber.textContent = `STEP 0${currentStep + 1} / 03`;
        stepName.textContent = step.title;

        progressBar.style.width =
            `${((currentStep + 1) / steps.length) * 100}%`;

        // Update diagram
        diagramSteps.forEach((node, index) => {

            node.classList.toggle("active", index === currentStep);

            node.classList.toggle("completed", index < currentStep);

        });

        prevBtn.disabled = currentStep === 0;

        nextBtn.textContent =
            currentStep === steps.length - 1
                ? "Start Again ↻"
                : "Next →";
    }

    // Previous button
    prevBtn.addEventListener("click", () => {

        if (currentStep > 0) {
            currentStep--;
            showStep();
        }

    });

    // Next button
    nextBtn.addEventListener("click", () => {

        if (currentStep === steps.length - 1) {
            currentStep = 0;
        } else {
            currentStep++;
        }

        showStep();

    });

    // Diagram buttons
    diagramSteps.forEach((node, index) => {

        node.addEventListener("click", () => {

            currentStep = index;
            showStep();

        });

    });

    showStep();
}

