/* ==========================================================================
   MOHAMMED FAYIZ PV - QA PORTFOLIO INTERACTION LOGIC
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Navbar Scroll and Mobile Toggle ---
    const navbar = document.getElementById('navbar');
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Highlight active link based on scroll position
        let current = '';
        const sections = document.querySelectorAll('section, header');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    mobileNavToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = mobileNavToggle.querySelector('i');
        if (navMenu.classList.contains('open')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when a link is clicked on mobile
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileNavToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });


    // --- 2. Animate Counter Statistics ---
    const statsCards = document.querySelectorAll('.stat-card');
    let countersAnimated = false;

    const animateCounters = () => {
        const statsSection = document.getElementById('home');
        if (!statsSection) return;
        
        const statNums = document.querySelectorAll('.stat-num');
        statNums.forEach(num => {
            const target = parseInt(num.getAttribute('data-val'), 10);
            let count = 0;
            const speed = 2000 / target; // complete in ~2 seconds
            
            const updateCount = () => {
                if (count < target) {
                    count++;
                    if (num.getAttribute('data-val').includes('+')) {
                        num.innerText = count + '+';
                    } else if (num.getAttribute('data-val').includes('%')) {
                        num.innerText = count + '%';
                    } else {
                        num.innerText = count + '+';
                    }
                    setTimeout(updateCount, speed);
                } else {
                    if (num.getAttribute('data-val').includes('%')) {
                        num.innerText = target + '%';
                    } else {
                        num.innerText = target + '+';
                    }
                }
            };
            updateCount();
        });
    };

    // Auto trigger on page load with slight delay
    setTimeout(() => {
        animateCounters();
    }, 400);


    // --- 3. Interactive QA Terminal Simulator ---
    const btnRunTests = document.getElementById('btn-run-tests');
    const btnClearConsole = document.getElementById('btn-clear-console');
    const terminalOutput = document.getElementById('terminal-output');
    const browserContent = document.getElementById('browser-content');
    const simulatedBrowserUrl = document.getElementById('simulated-browser-url');
    const suiteStatusBadge = document.getElementById('suite-status-badge');
    const browserSpinner = document.getElementById('browser-spinner');

    let isTestingSuiteRunning = false;

    // Helper to log terminal messages with styling
    const writeLog = (text, type = 'normal') => {
        const line = document.createElement('div');
        line.className = `line ${type}-log`;
        if (type === 'system') line.className = 'line system-msg';
        if (type === 'cmd') line.className = 'line cmd-run';
        if (type === 'pass') line.className = 'line test-pass';
        if (type === 'fail') line.className = 'line test-fail';
        if (type === 'info') line.className = 'line info-log';
        
        line.innerHTML = text;
        
        // Remove cursor line temporarily to insert before it
        const cursorLine = terminalOutput.querySelector('.cursor-line');
        if (cursorLine) {
            terminalOutput.insertBefore(line, cursorLine);
        } else {
            terminalOutput.appendChild(line);
        }
        
        // Scroll terminal to bottom
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    };

    // Helper to change browser body display
    const updateBrowserView = (htmlContent) => {
        browserContent.innerHTML = htmlContent;
    };

    const resetBrowserView = () => {
        simulatedBrowserUrl.value = 'https://taxfiling-demo.hlbhamt.com/dashboard';
        updateBrowserView(`
            <div class="mock-browser-landing">
                <i class="fa-solid fa-robot browser-bg-icon"></i>
                <h3>WebDriver Idle</h3>
                <p>Awaiting automated test script connection...</p>
            </div>
        `);
    };

    // Clear Terminal Action
    btnClearConsole.addEventListener('click', () => {
        if (isTestingSuiteRunning) return; // Prevent clearing during runs
        terminalOutput.innerHTML = `
            <div class="line system-msg"># Welcome to Mohammed Fayiz's Interactive Test Console.</div>
            <div class="line system-msg"># Click "Run Automation Suite" above to execute custom Playwright and JMeter test scripts.</div>
            <div class="line cursor-line">$ <span class="cursor">_</span></div>
        `;
        resetBrowserView();
        suiteStatusBadge.textContent = 'READY';
        suiteStatusBadge.className = 'status-val idle';
    });

    // Run Automation Suite Simulation Logic
    btnRunTests.addEventListener('click', () => {
        if (isTestingSuiteRunning) return;
        isTestingSuiteRunning = true;
        
        btnRunTests.disabled = true;
        btnClearConsole.disabled = true;
        btnRunTests.style.opacity = '0.6';
        btnClearConsole.style.opacity = '0.6';

        // Update status badge
        suiteStatusBadge.textContent = 'RUNNING';
        suiteStatusBadge.className = 'status-val running';

        // Clear terminal output first (except welcome headers)
        terminalOutput.innerHTML = `
            <div class="line system-msg"># Executing Test Suite Run (Playwright + Selenium Framework)...</div>
            <div class="line cursor-line">$ <span class="cursor">_</span></div>
        `;
        browserSpinner.style.display = 'block';

        const timelineSteps = [
            {
                delay: 800,
                action: () => {
                    writeLog('$ npx playwright test tests/hlb-hamt-tax-validation.spec.js --project=chromium', 'cmd');
                    simulatedBrowserUrl.value = 'Connecting to ChromeDriver...';
                }
            },
            {
                delay: 1500,
                action: () => {
                    writeLog('[INFO] Launching Chromium browser worker (headless: false)...', 'system');
                    writeLog('[INFO] Fetching test config parameters for HLB HAMT environment...', 'system');
                }
            },
            {
                delay: 2400,
                action: () => {
                    simulatedBrowserUrl.value = 'https://taxfiling-demo.hlbhamt.com/login';
                    writeLog('[PLAYWRIGHT] Navigating to <span class="highlight">https://taxfiling-demo.hlbhamt.com/login</span>...', 'info');
                    
                    // Render Login Screen inside mock browser
                    updateBrowserView(`
                        <div class="test-automation-window">
                            <div class="window-header-sim">
                                <h4><i class="fa-solid fa-shield-halved"></i> HLB HAMT TAX FILING SYSTEM</h4>
                                <span class="sim-nav-btn">PORTAL</span>
                            </div>
                            <div class="sim-card-dashboard">
                                <h4>System Authentication</h4>
                                <div class="sim-input-row" style="margin-top: 5px;">
                                    <label>User ID / Email</label>
                                    <div class="sim-input-box" id="sim-field-email"></div>
                                </div>
                                <div class="sim-input-row">
                                    <label>Access Password</label>
                                    <div class="sim-input-box" id="sim-field-password"></div>
                                </div>
                            </div>
                        </div>
                    `);
                }
            },
            {
                delay: 3500,
                action: () => {
                    writeLog('[PLAYWRIGHT] Entering credentials: User="fayizpv267@gmail.com"', 'info');
                    const fieldEmail = document.getElementById('sim-field-email');
                    if (fieldEmail) {
                        fieldEmail.classList.add('typing');
                        fieldEmail.innerText = 'fayizpv267@gmail.com';
                    }
                }
            },
            {
                delay: 4300,
                action: () => {
                    writeLog('[PLAYWRIGHT] Entering credentials: Password="••••••••••••"', 'info');
                    const fieldPass = document.getElementById('sim-field-password');
                    if (fieldPass) {
                        fieldPass.classList.add('typing');
                        fieldPass.innerText = '••••••••••••';
                    }
                }
            },
            {
                delay: 5000,
                action: () => {
                    writeLog('[PLAYWRIGHT] Executing login button click gesture...', 'info');
                    writeLog('[SUCCESS] Auth handshake: 200 OK. Redirecting to user landing panel...', 'pass');
                    browserSpinner.style.display = 'none';
                    simulatedBrowserUrl.value = 'https://taxfiling-demo.hlbhamt.com/dashboard';
                    
                    // Render Dashboard Screen inside mock browser
                    updateBrowserView(`
                        <div class="test-automation-window">
                            <div class="window-header-sim">
                                <h4><i class="fa-solid fa-chart-pie"></i> Tax Dashboard</h4>
                                <span class="sim-nav-btn" style="background:#2ed573; color: white;">ACTIVE</span>
                            </div>
                            <div class="sim-card-dashboard">
                                <div class="sim-results-grid">
                                    <div class="sim-res-box">
                                        <div class="val" style="color: #00f2fe;">AED 45.2K</div>
                                        <div class="lbl">TAXABLE VALUE</div>
                                    </div>
                                    <div class="sim-res-box">
                                        <div class="val" style="color: #ffaa00;">AED 2.2K</div>
                                        <div class="lbl">TAX DUE</div>
                                    </div>
                                    <div class="sim-res-box">
                                        <div class="val" style="color: #2ed573;">VERIFIED</div>
                                        <div class="lbl">STATUS</div>
                                    </div>
                                </div>
                                <div class="sim-alert-message" id="browser-test-feedback">
                                    <i class="fa-solid fa-circle-check"></i> Dashboard loaded successfully.
                                </div>
                            </div>
                        </div>
                    `);
                }
            },
            {
                delay: 6000,
                action: () => {
                    writeLog('[INFO] Executing CTRN Tax Code Rule Calculations validations...', 'system');
                    const feedbackBox = document.getElementById('browser-test-feedback');
                    if (feedbackBox) {
                        feedbackBox.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Testing calculations matching CTRN Section-4...';
                        feedbackBox.style.borderColor = 'var(--color-accent-cyan)';
                        feedbackBox.style.color = 'var(--color-accent-cyan)';
                        feedbackBox.style.background = 'rgba(0, 242, 254, 0.05)';
                    }
                }
            },
            {
                delay: 7200,
                action: () => {
                    writeLog('[TEST 1] CTRN Tax Logic calculations match expected rates (5% VAT) -> <span class="highlight-pass" style="color: #00e676; font-weight: bold;">PASS</span>', 'pass');
                    const feedbackBox = document.getElementById('browser-test-feedback');
                    if (feedbackBox) {
                        feedbackBox.innerHTML = '<i class="fa-solid fa-circle-check"></i> [Assert] CTRN VAT Calculation: PASS';
                        feedbackBox.style.borderColor = 'var(--color-status-pass)';
                        feedbackBox.style.color = 'var(--color-status-pass)';
                        feedbackBox.style.background = 'rgba(0, 230, 118, 0.1)';
                    }
                }
            },
            {
                delay: 8000,
                action: () => {
                    writeLog('$ jmeter -n -t tests/tax_api_load_profile.jmx -l results.jtl', 'cmd');
                    writeLog('[INFO] Running performance benchmarking load test: Threads=50, Ramp-up=5s...', 'system');
                    const feedbackBox = document.getElementById('browser-test-feedback');
                    if (feedbackBox) {
                        feedbackBox.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Simulating JMeter load (50 concurrent threads)...';
                        feedbackBox.style.borderColor = 'var(--color-accent-purple)';
                        feedbackBox.style.color = 'var(--color-accent-purple)';
                        feedbackBox.style.background = 'rgba(157, 78, 221, 0.05)';
                    }
                }
            },
            {
                delay: 9400,
                action: () => {
                    writeLog('[TEST 2] JMeter load test complete. Threads=50, Avg Latency=182ms, Error Rate=0.0% -> <span class="highlight-pass" style="color: #00e676; font-weight: bold;">PASS</span>', 'pass');
                }
            },
            {
                delay: 10200,
                action: () => {
                    writeLog('[INFO] Initiating cross-browser viewport test suite on Apple iPhone 14 Pro emulation...', 'system');
                }
            },
            {
                delay: 11000,
                action: () => {
                    writeLog('[TEST 3] Navigation menu burger visibility & responsive tap events -> <span class="highlight-pass" style="color: #00e676; font-weight: bold;">PASS</span>', 'pass');
                }
            },
            {
                delay: 11800,
                action: () => {
                    writeLog('[INFO] Consolidating testing logs and generating report dashboard...', 'system');
                    writeLog('====================================================', 'system');
                    writeLog('TEST EXECUTION SUMMARY: 3 Tests Run, 3 Passed, 0 Failed, 0 Skipped.', 'pass');
                    writeLog('WebDriver session terminated successfully.', 'system');
                    writeLog('====================================================', 'system');
                    
                    // Final success view in mock browser
                    updateBrowserView(`
                        <div class="test-automation-window">
                            <div class="window-header-sim" style="border-color: var(--color-status-pass);">
                                <h4><i class="fa-solid fa-clipboard-check" style="color:#2ed573;"></i> Execution Complete</h4>
                                <span class="sim-nav-btn" style="background:#2ed573; color: white;">STABLE</span>
                            </div>
                            <div style="text-align: center; padding: 20px 0;">
                                <i class="fa-solid fa-circle-check" style="font-size: 3rem; color: #2ed573; margin-bottom: 10px; display:block;"></i>
                                <h4 style="color:#ffffff;">ALL TESTS PASSED</h4>
                                <p style="font-size:0.8rem; color:var(--color-text-secondary); margin-top:5px;">Automation Report Compiled: stable_run_267.html</p>
                            </div>
                        </div>
                    `);
                    
                    // Change status badge
                    suiteStatusBadge.textContent = 'PASS';
                    suiteStatusBadge.className = 'status-val pass';
                    
                    // Re-enable run buttons
                    isTestingSuiteRunning = false;
                    btnRunTests.disabled = false;
                    btnClearConsole.disabled = false;
                    btnRunTests.style.opacity = '1';
                    btnClearConsole.style.opacity = '1';
                }
            }
        ];

        // Queue all steps based on their specific delays
        timelineSteps.forEach(step => {
            setTimeout(step.action, step.delay);
        });
    });


    // --- 4. Jira Bug Sandbox drag-and-drop & Form Handler ---
    const bugReportForm = document.getElementById('bug-report-form');
    const cardsBacklog = document.getElementById('cards-backlog');
    const cardsProgress = document.getElementById('cards-progress');
    const cardsDone = document.getElementById('cards-done');
    
    const countBacklog = document.getElementById('count-backlog');
    const countProgress = document.getElementById('count-progress');
    const countDone = document.getElementById('count-done');

    let ticketIdCounter = 103; // Start from FAY-103 since 99, 100, 101, 102 are seeded

    // Helper to update column counts
    const updateColumnCounts = () => {
        countBacklog.textContent = cardsBacklog.children.length;
        countProgress.textContent = cardsProgress.children.length;
        countDone.textContent = cardsDone.children.length;
    };

    // Attach Drag and Drop listeners to cards
    const makeCardDraggable = (card) => {
        card.addEventListener('dragstart', () => {
            card.classList.add('dragging');
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
            updateColumnCounts();
        });
    };

    // Initialize seeded cards
    document.querySelectorAll('.kanban-card').forEach(card => {
        makeCardDraggable(card);
    });

    // Make Columns drop targets
    const columns = [cardsBacklog, cardsProgress, cardsDone];
    columns.forEach(col => {
        col.addEventListener('dragover', (e) => {
            e.preventDefault();
            col.classList.add('drag-over');
            
            // Allow inserting before cards if dragging in between
            const draggable = document.querySelector('.dragging');
            const afterElement = getDragAfterElement(col, e.clientY);
            if (afterElement == null) {
                col.appendChild(draggable);
            } else {
                col.insertBefore(draggable, afterElement);
            }
        });

        col.addEventListener('dragleave', () => {
            col.classList.remove('drag-over');
        });

        col.addEventListener('drop', () => {
            col.classList.remove('drag-over');
            updateColumnCounts();
        });
    });

    // Find the closest card position when dragging in between
    const getDragAfterElement = (container, y) => {
        const draggableElements = [...container.querySelectorAll('.kanban-card:not(.dragging)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    };

    // Bug Form Submit Handler
    bugReportForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const summary = document.getElementById('bug-summary').value;
        const priority = document.getElementById('bug-priority').value;
        const component = document.getElementById('bug-component').value;
        const desc = document.getElementById('bug-desc').value;

        // Determine priority tag class
        let pClass = 'p-medium';
        let pLabel = '🟡 Medium';
        let borderClass = 'border-medium';

        if (priority === 'critical') {
            pClass = 'p-critical';
            pLabel = '🔴 Critical';
            borderClass = 'border-red';
        } else if (priority === 'high') {
            pClass = 'p-high';
            pLabel = '🟠 High';
            borderClass = 'border-high';
        } else if (priority === 'low') {
            pClass = 'p-low';
            pLabel = '🟢 Low';
            borderClass = 'border-low';
        }

        const ticketId = `FAY-${ticketIdCounter++}`;

        // Create Kanban Card Element
        const newCard = document.createElement('div');
        newCard.className = `kanban-card ${borderClass}`;
        newCard.draggable = true;
        newCard.id = `ticket-${ticketId}`;
        newCard.innerHTML = `
            <div class="card-tags">
                <span class="badge-priority ${pClass}">${pLabel}</span>
                <span class="badge-comp">${component}</span>
            </div>
            <h5 class="card-title">${summary}</h5>
            <div class="card-footer">
                <span class="ticket-id">${ticketId}</span>
                <span class="assignee"><i class="fa-solid fa-circle-user"></i> Fayiz</span>
            </div>
        `;

        // Apply drag listeners to new card
        makeCardDraggable(newCard);

        // Add to backlog column
        cardsBacklog.appendChild(newCard);
        
        // Reset form & update counts
        bugReportForm.reset();
        updateColumnCounts();

        // Highlight new card for visual feedback
        newCard.style.animation = 'fadeIn 0.5s ease-out, pulse 1s ease';
    });


    // --- 5. Contact Form Submission Simulator ---
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback-message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const msg = document.getElementById('contact-msg').value;

        // Basic client-side email format assertion
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            formFeedback.style.display = 'block';
            formFeedback.className = 'form-feedback error';
            formFeedback.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> QA Validation Failure: Invalid Email Format. Please enter a valid address.';
            return;
        }

        // Show loading progress
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Validating & Sending...';

        setTimeout(() => {
            // Success response simulation
            formFeedback.style.display = 'block';
            formFeedback.className = 'form-feedback success';
            formFeedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> QA Handshake: Message successfully delivered to Fayiz's inbox. Thank you, ${name}!`;

            // Reset form
            contactForm.reset();
            
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnContent;
        }, 1500);
    });
});
