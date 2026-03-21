const scenarios = [
    {
        id: 1,
        title: "Apple Watch ECG Feature - Feature Feasibility",
        category: "Learning & Understanding",
        company: "Apple",
        timeBefore: "8h",
        timeAfter: "1h",
        timeSaved: "87%",
        description: "Understand if an ECG reading feature is feasible on your smartwatch without being a cardiologist or embedded systems expert.",
        challenge: "Your team proposes adding ECG capability to the next watch model. You need to understand: what sensors are needed, what's the power impact, how does it compare to competitors, what's the regulatory path?",
        solution: `Use Copilot CLI to explore the existing codebase and ask targeted questions about the health monitoring architecture. Then research how competitors (Samsung Galaxy Watch, Fitbit) implemented this.`,
        commands: [
            "copilot explain 'health monitoring architecture'",
            "copilot search 'ECG' --language swift",
            "copilot search 'heart rate sensor' --language python"
        ],
        followUp: [
            "What sensor suite do we currently have? Can we use existing sensors?",
            "What's the power draw of the current heart rate monitoring?",
            "How much additional battery drain would ECG add?",
            "What regulatory approvals (FDA) do we need for medical-grade ECG?"
        ],
        expectedOutput: "Understand the technical complexity (moderate), identify needed sensor upgrades, assess power implications (3-5% battery impact), timeline estimate (2-3 quarters for full implementation)."
    },
    {
        id: 2,
        title: "Google Photos Storage Deduplication - Architecture Deep Dive",
        category: "Learning & Understanding",
        company: "Google",
        timeBefore: "12h",
        timeAfter: "2h",
        timeSaved: "83%",
        description: "Master the architecture of a storage optimization feature by understanding how deduplication works at scale.",
        challenge: "Your company wants to implement smart photo deduplication to save cloud storage costs and improve user experience. You need to understand: how does content-based deduplication work, what are the performance implications, how do we handle privacy?",
        solution: `Use Copilot CLI to understand the current photo storage system, then systematically explore deduplication algorithms (hashing, content-addressing). Compare with existing implementations.`,
        commands: [
            "copilot explain 'photo storage system'",
            "copilot search 'deduplication' --language all",
            "copilot codebase 'hash' --type function",
            "copilot explain 'content addressing' --context 'storage optimization'"
        ],
        followUp: [
            "What hashing algorithm minimizes collisions while keeping computational cost low?",
            "How do we handle encrypted photos in deduplication?",
            "What's the performance impact of comparing file hashes across billions of photos?",
            "How do we ensure users can safely delete originals while keeping references?"
        ],
        expectedOutput: "Technical understanding of deduplication, potential storage savings (40-60%), implementation approach, privacy/security considerations, project scope (3-4 quarters)."
    },
    {
        id: 3,
        title: "Samsung Health Data Sync - Cross-Platform Analysis",
        category: "Analysis & Assessment",
        company: "Samsung",
        timeBefore: "10h",
        timeAfter: "1.5h",
        timeSaved: "85%",
        description: "Analyze how your health data sync works across devices and identify performance bottlenecks.",
        challenge: "Users report slow sync between their Samsung phone, watch, and tablet. You need to understand: where's the bottleneck, is it network-bound, database-bound, or algorithm-bound? What's the sync frequency and data size?",
        solution: `Use Copilot CLI to search for sync implementation, analyze timing issues, compare with competitors, and identify optimization opportunities.`,
        commands: [
            "copilot search 'sync' --language all --context 'health data'",
            "copilot explain 'cloud sync pipeline'",
            "copilot codebase 'latency' --type metrics",
            "copilot search 'queue' --language all"
        ],
        followUp: [
            "What's the current sync frequency? Can we batch updates?",
            "Are we syncing unnecessarily (e.g., unchanged data)?",
            "Is there a priority system for critical data vs. metadata?",
            "How does network connectivity affect sync performance?",
            "Can we implement differential sync (only changed fields)?"
        ],
        expectedOutput: "Root cause identification (likely database query optimization + network batching), performance improvement estimate (2-4x faster sync), implementation effort (1-2 sprints), and quick wins (batch updates, compression)."
    },
    {
        id: 4,
        title: "Spotify Mobile Performance - Bottleneck Detection",
        category: "Analysis & Assessment",
        company: "Spotify",
        timeBefore: "14h",
        timeAfter: "2h",
        timeSaved: "86%",
        description: "Identify why your mobile app is consuming more RAM and battery than competitors.",
        challenge: "Spotify mobile uses 2x the RAM of Apple Music and drains battery 40% faster. You need to understand: where are the memory leaks, is it caching, database queries, animation overhead, or network polling?",
        solution: `Use Copilot CLI to analyze memory-intensive operations, identify caching strategies, review animation frameworks, and compare with competitor approaches.`,
        commands: [
            "copilot codebase 'memory' --type issue",
            "copilot search 'cache' --language all",
            "copilot explain 'memory management strategy'",
            "copilot search 'animation' --language swift"
        ],
        followUp: [
            "What's in memory when the app is idle?",
            "How big are our cache objects? Can we use weak references?",
            "Are animations rendering at 60fps or are we overdrawing?",
            "Is the app making background network requests? How often?",
            "What's our database query performance like?"
        ],
        expectedOutput: "Specific bottlenecks identified (e.g., 200MB image cache, unnecessary background sync every 30s), immediate fixes (reduce cache size, increase sync interval), performance gain projection (30-50% memory reduction, 25-35% battery improvement)."
    },
    {
        id: 5,
        title: "iOS Security Audit - Vulnerability Assessment",
        category: "Analysis & Assessment",
        company: "Apple",
        timeBefore: "16h",
        timeAfter: "3h",
        timeSaved: "81%",
        description: "Conduct a security audit of your iOS codebase without being a security expert.",
        challenge: "You need to assess security posture: Are we using secure APIs, handling secrets properly, validating all inputs, using secure random number generation? Where are the vulnerabilities?",
        solution: `Use Copilot CLI to search for common vulnerability patterns (plaintext passwords, hardcoded keys, unsafe APIs), analyze cryptographic implementations, and review authentication flows.`,
        commands: [
            "copilot search 'password' --language swift",
            "copilot codebase 'secret' --type variable",
            "copilot search 'encryption' --language all",
            "copilot explain 'authentication flow'",
            "copilot search 'eval' --language all"
        ],
        followUp: [
            "Are we storing passwords securely (bcrypt/scrypt)?",
            "Are API keys hardcoded anywhere?",
            "Are we validating all user inputs?",
            "Is cryptographic random used instead of weak random?",
            "Are we using SSL pinning for sensitive endpoints?",
            "Do we sanitize data before database queries (SQL injection risk)?"
        ],
        expectedOutput: "List of security issues prioritized by severity (critical/high/medium), remediation steps for each, compliance gaps (OWASP Top 10, GDPR), estimated fix timeline, security audit report."
    },
    {
        id: 6,
        title: "Feature Flag Strategy - Rollout Planning",
        category: "Decision-Making",
        company: "Google",
        timeBefore: "8h",
        timeAfter: "1h",
        timeSaved: "88%",
        description: "Design a comprehensive feature flag strategy for safe testing and rollout of new features.",
        challenge: "You're rolling out a major redesign to Google Photos. You need a feature flag system that's: safe (kill switches), testable (A/B testing ready), granular (device type, OS version, region specific), and performant.",
        solution: `Use Copilot CLI to explore existing feature flag implementations, understand A/B testing patterns, and design the system architecture.`,
        commands: [
            "copilot search 'feature flag' --language all",
            "copilot explain 'experimentation framework'",
            "copilot search 'configuration' --language all",
            "copilot codebase 'rollout' --type implementation"
        ],
        followUp: [
            "Should feature flags be client-side or server-side?",
            "How do we prevent flag sprawl (hundreds of unused flags)?",
            "How do we integrate with analytics for A/B test tracking?",
            "What's the latency impact of checking feature flags?",
            "How do we version feature flags for consistency across app versions?"
        ],
        expectedOutput: "Feature flag architecture design (recommendation: server-side with client caching), implementation approach, rollout strategy (1% → 25% → 100%), kill switch procedures, A/B testing integration, timeline (2 sprints)."
    },
    {
        id: 7,
        title: "Android Battery Drain - Root Cause Analysis",
        category: "Decision-Making",
        company: "Google",
        timeBefore: "12h",
        timeAfter: "2.5h",
        timeSaved: "79%",
        description: "Systematically find and fix the source of excessive battery drain in your Android app.",
        challenge: "Your app drains battery 3x faster than baseline when opened. Users report excessive drain even when backgrounded. You need to isolate the cause: Location tracking? Bluetooth? Network polling? Sensor access?",
        solution: `Use Copilot CLI to analyze wake lock usage, sensor access patterns, background processes, and network activity. Identify the culprit and fix strategy.`,
        commands: [
            "copilot search 'wake lock' --language kotlin",
            "copilot search 'background' --language all",
            "copilot explain 'sensor access'",
            "copilot codebase 'battery' --type metric"
        ],
        followUp: [
            "Are we holding wake locks longer than needed?",
            "Is location tracking running in the background?",
            "How frequently are we polling for updates?",
            "Are we using efficient sensors (step counter vs. accelerometer)?",
            "Is our network activity batched or scattered throughout the day?"
        ],
        expectedOutput: "Root cause identification (e.g., 'location polling every 60 seconds in background'), specific fix (increase polling interval to 5 min, or use geofencing), estimated battery improvement (50-70%), and implementation effort (1-3 days)."
    },
    {
        id: 8,
        title: "M&A Technical Audit - Acquisition Due Diligence",
        category: "Decision-Making",
        company: "Apple",
        timeBefore: "40h",
        timeAfter: "6h",
        timeSaved: "85%",
        description: "Evaluate a target company's technical capabilities, debt, and integration feasibility before acquisition.",
        challenge: "You're acquiring a health tracking startup. You need to assess: code quality, technical debt, security posture, integration complexity, scalability limits, and key dependencies. The audit needs to be thorough but fast.",
        solution: `Use Copilot CLI to systematically audit the target codebase: architecture, dependencies, security, performance, testing coverage. Get a technical risk assessment.`,
        commands: [
            "copilot codebase 'architecture' --analyze",
            "copilot search 'TODO' --language all",
            "copilot codebase 'test' --type coverage",
            "copilot search 'hardcoded' --language all",
            "copilot explain 'system dependencies'"
        ],
        followUp: [
            "What's the code quality score? What's the test coverage?",
            "What are the major architectural decisions?",
            "What external dependencies are there? (risky if closed source)",
            "How much technical debt exists? How urgent is it?",
            "What security issues exist?",
            "How does this integrate with our infrastructure?",
            "Will we need their entire team or just key people?"
        ],
        expectedOutput: "M&A technical report (code quality assessment, security audit, architectural alignment, integration complexity, risk matrix), due diligence summary, go/no-go recommendation, identified integration risks, estimated integration timeline."
    },
    {
        id: 9,
        title: "Competitive Intelligence - Feature Gap Analysis",
        category: "Analysis & Assessment",
        company: "Samsung",
        timeBefore: "20h",
        timeAfter: "4h",
        timeSaved: "80%",
        description: "Understand what features competitors have that you don't, and estimate implementation effort.",
        challenge: "Apple just released a new Health feature. You need to understand: what does it do, how complex is it, can we implement faster, what's our competitive response strategy?",
        solution: `Use Copilot CLI to research competitor implementations, understand the technical approach, and estimate effort using your codebase as a reference.`,
        commands: [
            "copilot search 'feature name' --context 'competitor research'",
            "copilot codebase 'similar' --type functionality",
            "copilot explain 'relevant architecture' --context 'our system'",
            "copilot estimate 'feature implementation' --codebase"
        ],
        followUp: [
            "What sensor data do they need?",
            "Is the UI simple or complex?",
            "What algorithms are involved?",
            "How long would it take us to build this?",
            "Can we build something better or different?",
            "What's the market impact of not having this?"
        ],
        expectedOutput: "Feature comparison matrix, technical implementation approach, effort estimate (e.g., '6-8 weeks for MVP, 3-4 months for feature parity'), differentiation opportunities, go-to-market timeline recommendation."
    },
    {
        id: 10,
        title: "API Design Review - REST vs GraphQL",
        category: "Decision-Making",
        company: "Spotify",
        timeBefore: "16h",
        timeAfter: "3h",
        timeSaved: "81%",
        description: "Make the right architectural choice for your API strategy (REST, GraphQL, gRPC).",
        challenge: "Mobile clients request different data subsets. Web is overfetching data. Backend queries are slow. Should you switch from REST to GraphQL? What are the tradeoffs?",
        solution: `Use Copilot CLI to analyze current API usage patterns, understand GraphQL implementation examples, compare with your current REST architecture, and evaluate complexity vs. benefit.`,
        commands: [
            "copilot explain 'REST API design'",
            "copilot search 'GraphQL' --language all",
            "copilot codebase 'API endpoint' --analyze",
            "copilot search 'query' --type performance"
        ],
        followUp: [
            "What's our current API overfetching rate?",
            "How many API calls does a typical mobile flow make?",
            "What's the implementation effort for GraphQL?",
            "How do we handle authentication in GraphQL?",
            "What caching strategy works best for GraphQL?"
        ],
        expectedOutput: "API architecture recommendation (REST, GraphQL, or hybrid), cost-benefit analysis, migration approach, timeline estimate (GraphQL: 2-3 months), performance projections (e.g., '40% fewer API calls')."
    },
    {
        id: 11,
        title: "Data Privacy Compliance - GDPR Audit",
        category: "Communication",
        company: "Google",
        timeBefore: "24h",
        timeAfter: "4h",
        timeSaved: "83%",
        description: "Ensure your application meets GDPR requirements without being a privacy lawyer.",
        challenge: "Your app operates in EU. You need to ensure GDPR compliance: data collection is disclosed, user data can be exported/deleted, no tracking without consent. Is your app compliant? What's missing?",
        solution: `Use Copilot CLI to search for data collection points, identify tracking mechanisms, find deletion logic, and assess compliance gaps.`,
        commands: [
            "copilot search 'consent' --language all",
            "copilot search 'tracking' --language all",
            "copilot codebase 'delete' --type user_data",
            "copilot search 'cookie' --language all"
        ],
        followUp: [
            "Where do we collect personal data?",
            "Do we have user consent tracking?",
            "Can users request their data export?",
            "Can users request deletion? Is it actually deleted?",
            "Do we send data to third parties without disclosure?",
            "Do we honor Do Not Track headers?"
        ],
        expectedOutput: "GDPR compliance assessment, gap identification (e.g., 'missing data export functionality'), remediation roadmap, timeline (1-2 months for full compliance), privacy policy updates needed."
    },
    {
        id: 12,
        title: "Engineering Report Card - Team Communication",
        category: "Communication",
        company: "Apple",
        timeBefore: "18h",
        timeAfter: "2h",
        timeSaved: "89%",
        description: "Generate an executive summary of your team's technical health and progress.",
        challenge: "Your CEO wants to know: Are we shipping fast? Is code quality improving? What's our technical debt? Are we meeting OKRs? You need data-driven answers, not just opinions.",
        solution: `Use Copilot CLI to analyze code metrics, test coverage trends, deployment frequency, bug resolution times, and team velocity.`,
        commands: [
            "copilot codebase 'test' --type coverage",
            "copilot search 'TODO' --language all",
            "copilot codebase 'performance' --type metrics",
            "copilot analyze 'team metrics'"
        ],
        followUp: [
            "What's our test coverage trend (improving/stable/declining)?",
            "How much technical debt are we accumulating (TODOs, FIXMEs)?",
            "What's our bug escape rate (bugs found in prod vs. QA)?",
            "Are we shipping faster or slower than last quarter?",
            "What blockers are slowing us down?"
        ],
        expectedOutput: "Executive summary with 5-7 key metrics (test coverage, deployment frequency, bug escape rate, velocity trend, technical debt score), trend analysis (improving/at-risk), blockers identified, recommendations for next quarter."
    }
];

// Render scenarios on page load
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('scenarios-container');
    const emptyState = document.getElementById('empty-state');
    
    if (!container) return;
    
    function renderScenarios(scenariesToRender = scenarios) {
        container.innerHTML = '';
        
        if (scenariesToRender.length === 0) {
            emptyState.style.display = 'block';
            return;
        } else {
            emptyState.style.display = 'none';
        }
        
        scenariesToRender.forEach((scenario, index) => {
            const card = document.createElement('div');
            card.className = 'scenario-card';
            
            card.innerHTML = `
                <div class="scenario-header">
                    <div class="scenario-number">#${scenario.id}</div>
                    <span class="scenario-badge">${scenario.category}</span>
                </div>
                <h3 class="scenario-title">${scenario.title}</h3>
                <div class="scenario-stats">
                    <div class="scenario-stat">
                        <span class="scenario-stat-label">Company:</span>
                        <span class="scenario-stat-value">${scenario.company}</span>
                    </div>
                    <div class="scenario-stat">
                        <span class="scenario-stat-label">Time Saved:</span>
                        <span class="scenario-stat-value">${scenario.timeSaved}</span>
                    </div>
                </div>
                <p class="scenario-description">${scenario.description}</p>
                <button class="btn btn-small" style="width: 100%;">View Scenario</button>
            `;
            
            card.addEventListener('click', () => {
                const modalTitle = document.getElementById('modal-title');
                const modalBody = document.querySelector('.modal-body');
                
                let commandsHtml = scenario.commands.map(cmd => 
                    `<div class="code-block"><code>$ ${cmd}</code></div>`
                ).join('');
                
                let followUpHtml = scenario.followUp.map(q => 
                    `<li>${q}</li>`
                ).join('');
                
                const content = `
                    <div class="modal-section">
                        <h3>Challenge</h3>
                        <p>${scenario.challenge}</p>
                    </div>
                    
                    <div class="modal-section">
                        <h3>Solution Approach</h3>
                        <p>${scenario.solution}</p>
                    </div>
                    
                    <div class="modal-section">
                        <h3>Key Commands</h3>
                        ${commandsHtml}
                    </div>
                    
                    <div class="modal-section">
                        <h3>Follow-Up Questions</h3>
                        <ul style="margin-left: 1.5rem;">
                            ${followUpHtml}
                        </ul>
                    </div>
                    
                    <div class="modal-section">
                        <h3>Expected Output</h3>
                        <p>${scenario.expectedOutput}</p>
                    </div>
                    
                    <div class="modal-section">
                        <h3>Impact</h3>
                        <p><strong>Time Before:</strong> ${scenario.timeBefore}</p>
                        <p><strong>Time After:</strong> ${scenario.timeAfter}</p>
                        <p><strong>Time Saved:</strong> ${scenario.timeSaved}</p>
                    </div>
                `;
                
                modalTitle.textContent = scenario.title;
                modalBody.innerHTML = content;
                document.getElementById('scenario-modal').classList.add('active');
                window.PMCopilot.setupCodeBlocks();
            });
            
            container.appendChild(card);
        });
    }
    
    renderScenarios();
    
    // Setup search
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = scenarios.filter(scenario => 
                scenario.title.toLowerCase().includes(query) ||
                scenario.description.toLowerCase().includes(query) ||
                scenario.company.toLowerCase().includes(query) ||
                scenario.category.toLowerCase().includes(query)
            );
            renderScenarios(filtered);
        });
    }
});
