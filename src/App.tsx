export default function App() {
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <header className="header wrap">
        <a className="brand" href="#top" aria-label="Adrael Daniel, home"><span className="brand-mark">ad.</span><span>Adrael Daniel</span></a>
        <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#design">Design</a><a href="#about">About</a><a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a></nav>
      </header>
      <main id="main">
        <section id="top" className="hero wrap">
          <div className="hero-content">
            <p className="eyebrow"><span className="status-dot"></span> Independent engineer · Ethiopia</p>
            <h1>Making complex<br className="desktop-break" /> systems <em>work.</em></h1>
            <p className="hero-text">I'm Adrael Daniel. I build reliable software, connect business systems, and turn messy operational problems into tools people can actually use.</p>
            <div className="actions"><a className="button primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a><a className="button secondary" href="https://github.com/AdraYesus">GitHub <span aria-hidden="true">↗</span></a></div>
          </div>
          <div className="hero-aside">
            <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div><div className="core"></div><div className="art-ring"></div><div className="art-point"></div></div>
            <div className="hero-note"><span>My approach</span><strong>Clarity in design.<br />Reliability in engineering.</strong></div>
          </div>
        </section>
        <section className="section work wrap" id="work">
          <div className="section-intro"><div><p className="eyebrow">Portfolio</p><h2>Selected engineering work.</h2></div><p>Three projects across execution reliability, business operations and quantitative systems.</p></div>
          <div className="project-grid">
            <article className="project-card">
              <a className="project-visual retry" href="#retryledger" aria-label="Read RetryLedger case study"><span className="visual-label">Execution reliability</span><div className="retry-flow" aria-hidden="true"><div className="retry-node">Task</div><span>→</span><div className="retry-node highlighted">Run</div><span>→</span><div className="retry-node">Record</div><div className="retry-loop">↶ Retry on failure</div></div><span className="visual-word">RetryLedger<span>.</span></span></a>
              <div className="project-meta"><span>Open source · Python</span><span>2026</span></div><h3><a href="#retryledger">RetryLedger <span aria-hidden="true">↗</span></a></h3><p>Reliable task execution, retries and recovery for automation and AI workflows.</p>
            </article>
            <article className="project-card">
              <a className="project-visual amimas" href="#amimas" aria-label="Read AMIMAS case study"><span className="visual-label">Integrated operations</span><div className="ops-diagram" aria-hidden="true"><div>People</div><div>Inventory</div><div className="ops-center">AMIMAS</div><div>Sales</div><div>Quality</div></div><span className="visual-word">AMIMAS<span>.</span></span></a>
              <div className="project-meta"><span>Business systems · Automation</span><span>2026</span></div><h3><a href="#amimas">AMIMAS <span aria-hidden="true">↗</span></a></h3><p>Connected management modules for electric mobility and operational workflows.</p>
            </article>
            <article className="project-card">
              <a className="project-visual aureon" href="#aureon" aria-label="Read Aureon case study"><span className="visual-label">Research &amp; risk architecture</span><div className="signal-diagram" aria-hidden="true"><div>Market data</div><span>↓</span><div>Research</div><span>↓</span><div className="risk-node">Risk controls</div></div><span className="visual-word">Aureon<span>.</span></span></a>
              <div className="project-meta"><span>FinTech · Trading systems</span><span>2026</span></div><h3><a href="#aureon">Aureon <span aria-hidden="true">↗</span></a></h3><p>Implemented algorithmic trading modules, broker integration and risk-management controls.</p>
            </article>
          </div>
          <div className="case-studies">
            <article className="case" id="retryledger"><div className="case-heading"><p className="eyebrow">Open-source project</p><h3>RetryLedger</h3><a className="inline-link" href="https://github.com/AdraYesus/retryledger">Public repository ↗</a></div><div className="case-body"><h4>Challenge</h4><p>When automated tasks fail or are retried, it becomes difficult to trace execution and recover reliably.</p><h4>Approach</h4><p>Built a Python reliability layer with explicit execution records, retry management, recovery controls and developer-facing tools.</p><h4>Contribution</h4><p>Architecture, SDK and CLI development, testing, benchmarking and technical documentation.</p><h4>Outcome</h4><p>Published an open-source project with validated installation, runtime qualification, recovery tests and technical documentation.</p></div></article>
            <article className="case" id="amimas"><div className="case-heading"><p className="eyebrow">Operational systems</p><h3>AMIMAS</h3><span className="subtle">Anonymized case study</span></div><div className="case-body"><h4>Challenge</h4><p>Manufacturing and distribution operations need consistent records across people, inventory, sales and quality checks.</p><h4>Approach</h4><p>Implemented interconnected modules and automated reporting, reconciliation and audit logging with Google Apps Script, Sheets and Sites.</p><h4>Contribution</h4><p>Requirements analysis, data modeling, workflow architecture, implementation and quality assurance.</p><h4>Outcome</h4><p>Automated the scheduled refresh of 12 operational reports and validated 35 reconciliation checks, supporting more consistent operational records.</p></div></article>
            <article className="case" id="aureon"><div className="case-heading"><p className="eyebrow">Algorithmic trading systems</p><h3>Aureon</h3><span className="subtle">Implemented engineering project</span></div><div className="case-body"><h4>Challenge</h4><p>Systematic trading research needs a disciplined separation of market data, strategy research and risk controls.</p><h4>Approach</h4><p>Implemented a modular engineering workflow using Python, MQL5 and MetaTrader 5, including broker integration and automated tests.</p><h4>Contribution</h4><p>Architecture, technical research, risk-control engineering and documentation.</p><h4>Outcome</h4><p>Established an implemented, testable trading architecture with broker-contract verification and documented engineering controls.</p></div></article>
          </div>
        </section>
        <section className="design-section" id="design">
          <div className="wrap section">
            <div className="section-intro"><div><p className="eyebrow">Product design</p><h2>Useful by design.</h2></div><p>AMIMAS connects inventory, assembly, quality assurance and sales. This dashboard study brings those workflows into one operations overview.</p></div>
            <div className="am-dashboard" role="img" aria-label="Anonymized AMIMAS dashboard visualization with illustrative data. Operations overview displays inventory, quality assurance, sales orders, scheduled reports, stock movement trends and a quality assurance queue.">
              <aside className="am-sidebar">
                <div className="am-logo"><span className="am-logo-mark" aria-hidden="true">A</span><div><strong>AMIMAS</strong><small>Management system</small></div></div>
                <div className="am-menu-label">WORKSPACE</div>
                <div className="am-menu active"><span className="am-menu-icon">▦</span>Overview</div>
                <div className="am-menu"><span className="am-menu-icon">▤</span>Inventory</div>
                <div className="am-menu"><span className="am-menu-icon">▥</span>Warehouse</div>
                <div className="am-menu"><span className="am-menu-icon">◫</span>Assembly</div>
                <div className="am-menu"><span className="am-menu-icon">✓</span>Quality assurance</div>
                <div className="am-menu"><span className="am-menu-icon">◈</span>Sales</div>
                <div className="am-menu"><span className="am-menu-icon">◉</span>Human resources</div>
                <div className="am-menu"><span className="am-menu-icon">▧</span>Reports</div>
                <div className="am-workspace"><span className="am-workspace-avatar">A</span><div><strong>Operations</strong><small>Management workspace</small></div></div>
              </aside>
              <div className="am-main">
                <div className="am-topbar"><span>Workspace <span className="am-separator">/</span> Overview</span><span className="am-sample">Illustrative data</span></div>
                <div className="am-heading"><div><h3>Operations overview</h3><p>Monitor stock, quality and business activity.</p></div><div className="am-date">This week <span>⌄</span></div></div>
                <div className="am-kpis">
                  <div className="am-kpi"><div><span>Units on hand</span><span className="am-kpi-icon">▤</span></div><strong>146</strong><small>Factory &amp; showroom</small></div>
                  <div className="am-kpi"><div><span>QA attention</span><span className="am-kpi-icon caution">✓</span></div><strong>18</strong><small className="am-alert">Pending or recheck</small></div>
                  <div className="am-kpi"><div><span>Sales orders</span><span className="am-kpi-icon">◈</span></div><strong>24</strong><small>Current week</small></div>
                  <div className="am-kpi"><div><span>Scheduled reports</span><span className="am-kpi-icon">▧</span></div><strong>12</strong><small>Reporting workflows</small></div>
                </div>
                <div className="am-panels">
                  <div className="am-panel am-chart-panel">
                    <div className="am-panel-heading"><div><h4>Stock movements</h4><p>Units received and released</p></div><div className="am-chart-legend"><span><i className="am-legend-in"></i>Received</span><span><i className="am-legend-out"></i>Released</span></div></div>
                    <div className="am-chart"><div className="am-axis"><span>30</span><span>20</span><span>10</span><span>0</span></div><div className="am-chart-body"><div className="am-chart-grid"></div><div className="am-chart-bars">
                      <div className="am-day"><div className="am-bar-pair"><span className="am-bar-in h60"></span><span className="am-bar-out h30"></span></div><small>Mon</small></div>
                      <div className="am-day"><div className="am-bar-pair"><span className="am-bar-in h80"></span><span className="am-bar-out h50"></span></div><small>Tue</small></div>
                      <div className="am-day"><div className="am-bar-pair"><span className="am-bar-in h40"></span><span className="am-bar-out h60"></span></div><small>Wed</small></div>
                      <div className="am-day"><div className="am-bar-pair"><span className="am-bar-in h90"></span><span className="am-bar-out h70"></span></div><small>Thu</small></div>
                      <div className="am-day"><div className="am-bar-pair"><span className="am-bar-in h70"></span><span className="am-bar-out h40"></span></div><small>Fri</small></div>
                      <div className="am-day"><div className="am-bar-pair"><span className="am-bar-in h50"></span><span className="am-bar-out h30"></span></div><small>Sat</small></div>
                      <div className="am-day"><div className="am-bar-pair"><span className="am-bar-in h20"></span><span className="am-bar-out h10"></span></div><small>Sun</small></div>
                    </div></div></div>
                  </div>
                  <div className="am-panel am-quality-panel"><div className="am-panel-heading"><div><h4>Quality assurance</h4><p>Inspection status</p></div></div><div className="am-donut"><div className="am-donut-inner"><strong>80%</strong><small>Passed</small></div></div><div className="am-quality-legend"><span><i className="am-pass"></i>Passed <b>72</b></span><span><i className="am-pending"></i>Pending <b>14</b></span><span><i className="am-fail"></i>Recheck <b>4</b></span></div></div>
                </div>
                <div className="am-panel am-queue"><div className="am-panel-heading"><div><h4>Recent warehouse movements</h4><p>Track incoming stock and internal transfers</p></div></div><div className="am-table"><div className="am-table-row am-table-head"><span>Reference</span><span>Movement</span><span>Units</span><span>Status</span></div><div className="am-table-row"><span>MV-001</span><span>Factory receipt</span><span>12</span><span className="am-tag complete">Received</span></div><div className="am-table-row"><span>MV-002</span><span>Showroom transfer</span><span>8</span><span className="am-tag transit">In transit</span></div><div className="am-table-row"><span>MV-003</span><span>Quality release</span><span>6</span><span className="am-tag complete">Completed</span></div></div></div>
              </div>
            </div>
            <div className="am-design-notes">
              <div><p className="eyebrow">AMIMAS · Interface study</p><h3>Operations, at a glance.</h3></div>
              <div><h4>Design approach</h4><p>Prioritize operational KPIs, visualize stock movements and make quality exceptions easy to identify. A modular navigation system reflects the actual AMIMAS workflows.</p></div>
              <div><h4>Implementation</h4><p>AI-assisted, responsive dashboard visualization built around the implemented AMIMAS system. Displayed values are illustrative to protect operational data.</p></div>
            </div>
          </div>
        </section>
        <section className="section about wrap" id="about"><div><p className="eyebrow">About me</p><h2>Engineering with<br /> an operational mindset.</h2></div><div className="about-text"><p>I work at the intersection of software, CRM and business operations. My background includes CRM and RevOps architecture, API integrations, automation engineering, and electric vehicle operations management.</p><p>My work focuses on making systems more dependable, understandable and practical for the people who rely on them.</p><div className="skills"><span>Software architecture</span><span>Python &amp; JavaScript</span><span>CRM &amp; RevOps</span><span>API integrations</span><span>Workflow automation</span><span>Operational systems</span></div></div></section>
        <section className="contact wrap" id="contact"><div><p className="eyebrow">Get in touch</p><h2>Let's build something<br /> that works.</h2><p>Open to discussing software systems, automation and research opportunities.</p></div><div className="contact-links"><a href="https://www.linkedin.com/in/adrajesus">LinkedIn <span aria-hidden="true">↗</span></a><a href="https://github.com/AdraYesus">GitHub <span aria-hidden="true">↗</span></a></div></section>
      </main>
      <footer className="footer wrap"><span>© 2026 Adrael Daniel</span><a href="#top">Back to top ↑</a></footer>
    </div>
  )
}
