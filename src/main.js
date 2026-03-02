import './style.css'
import { initPortfolio } from './portfolio.js'

document.querySelector('#app').innerHTML = `
  <nav class="navbar">
    <div class="nav-container">
      <div class="nav-logo">Portfolio</div>
      <ul class="nav-menu">
        <li><a href="#home" class="nav-link">Home</a></li>
        <li><a href="#about" class="nav-link">About</a></li>
        <li><a href="#skills" class="nav-link">Skills</a></li>
        <li><a href="#projects" class="nav-link">Projects</a></li>
        <li><a href="#contact" class="nav-link">Contact</a></li>
      </ul>
    </div>
  </nav>

  <section id="home" class="hero-section">
    <div class="container">
      <div class="hero-content fade-in">
        <div class="hero-badge">Available for Entry-Level Positions</div>
        <h1 class="hero-title">Aspiring Data Analyst</h1>
        <p class="hero-subtitle">Transforming data into actionable insights to drive smarter business decisions</p>
        <div class="hero-tools">
          <span class="tool-badge">Excel</span>
          <span class="tool-badge">SQL</span>
          <span class="tool-badge">Power BI</span>
          <span class="tool-badge">Python (Learning)</span>
        </div>
        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary">View Projects</a>
          <a href="#contact" class="btn btn-secondary">Get in Touch</a>
        </div>
      </div>
    </div>
  </section>

  <section id="about" class="about-section">
    <div class="container">
      <h2 class="section-title">About Me</h2>
      <div class="about-content">
        <p class="about-text">
          I am a data analytics student building real-world projects to develop expertise in turning raw data into meaningful business insights.
          With a strong focus on the finance and banking sector, I apply analytical thinking and technical skills to solve complex problems
          through data-driven approaches.
        </p>
        <p class="about-text">
          My journey in data analytics combines hands-on experience with continuous learning. I enjoy uncovering patterns,
          creating interactive dashboards, and translating data into stories that support strategic decision-making.
        </p>
      </div>
    </div>
  </section>

  <section id="skills" class="skills-section">
    <div class="container">
      <h2 class="section-title">Skills & Expertise</h2>
      <div class="skills-grid">
        <div class="skill-card">
          <div class="skill-icon">📊</div>
          <h3 class="skill-title">Data Analysis</h3>
          <ul class="skill-list">
            <li>Excel</li>
            <li>SQL</li>
            <li>Power BI</li>
            <li>Python (Beginner)</li>
          </ul>
        </div>
        <div class="skill-card">
          <div class="skill-icon">🔧</div>
          <h3 class="skill-title">Data Handling</h3>
          <ul class="skill-list">
            <li>Data Cleaning</li>
            <li>Data Visualization</li>
            <li>Dashboard Creation</li>
            <li>Pivot Tables</li>
          </ul>
        </div>
        <div class="skill-card">
          <div class="skill-icon">💡</div>
          <h3 class="skill-title">Soft Skills</h3>
          <ul class="skill-list">
            <li>Analytical Thinking</li>
            <li>Attention to Detail</li>
            <li>Problem Solving</li>
            <li>Business Insight</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section id="projects" class="projects-section">
    <div class="container">
      <h2 class="section-title">Featured Projects</h2>
      <p class="section-subtitle">Real-world analytics projects demonstrating data-driven problem solving</p>

      <div class="projects-grid">
        <div class="project-card">
          <div class="project-header">
            <h3 class="project-title">Personal Finance Dashboard</h3>
            <span class="project-badge">Power BI</span>
          </div>
          <p class="project-problem"><strong>Business Problem:</strong> Track and optimize personal spending habits to improve savings rate</p>
          <div class="project-tools">
            <span class="tech-tag">Excel</span>
            <span class="tech-tag">Power BI</span>
          </div>
          <div class="project-details">
            <p><strong>What I Did:</strong></p>
            <ul>
              <li>Cleaned and categorized 6 months of transaction data</li>
              <li>Created interactive dashboard with filtering capabilities</li>
              <li>Built trend analysis for spending patterns</li>
            </ul>
            <p><strong>Key Insights:</strong></p>
            <ul>
              <li>Identified 23% reduction opportunity in discretionary spending</li>
              <li>Monthly spending trends showed seasonal variations</li>
              <li>Achieved 15% improvement in savings rate through data-driven decisions</li>
            </ul>
          </div>
          <div class="project-preview">
            <div class="dashboard-mockup">
              <div class="chart-placeholder">📈 Monthly Trends</div>
              <div class="chart-placeholder">🥧 Category Breakdown</div>
            </div>
          </div>
        </div>

        <div class="project-card">
          <div class="project-header">
            <h3 class="project-title">Sales Performance Dashboard</h3>
            <span class="project-badge">Excel + Power BI</span>
          </div>
          <p class="project-problem"><strong>Business Problem:</strong> Analyze sales performance to identify growth opportunities and regional trends</p>
          <div class="project-tools">
            <span class="tech-tag">Excel</span>
            <span class="tech-tag">Power BI</span>
            <span class="tech-tag">SQL</span>
          </div>
          <div class="project-details">
            <p><strong>What I Did:</strong></p>
            <ul>
              <li>Analyzed sales data across multiple regions and products</li>
              <li>Designed KPI dashboard for revenue tracking</li>
              <li>Implemented month-over-month growth calculations</li>
            </ul>
            <p><strong>Key Insights:</strong></p>
            <ul>
              <li>Top 3 products drove 65% of total revenue</li>
              <li>Regional analysis revealed 40% growth opportunity in underperforming areas</li>
              <li>Seasonal trends indicated Q4 as peak performance period</li>
            </ul>
          </div>
          <div class="project-preview">
            <div class="dashboard-mockup">
              <div class="chart-placeholder">📊 Revenue by Product</div>
              <div class="chart-placeholder">🗺️ Regional Performance</div>
            </div>
          </div>
        </div>

        <div class="project-card">
          <div class="project-header">
            <h3 class="project-title">Financial Risk Analysis</h3>
            <span class="project-badge">SQL + Excel</span>
          </div>
          <p class="project-problem"><strong>Business Problem:</strong> Assess loan risk patterns and customer segmentation for financial decision-making</p>
          <div class="project-tools">
            <span class="tech-tag">SQL</span>
            <span class="tech-tag">Excel</span>
            <span class="tech-tag">Power BI</span>
          </div>
          <div class="project-details">
            <p><strong>What I Did:</strong></p>
            <ul>
              <li>Queried and cleaned loan dataset with 10,000+ records</li>
              <li>Performed risk segmentation analysis</li>
              <li>Created correlation analysis between income and loan amounts</li>
            </ul>
            <p><strong>Key Insights:</strong></p>
            <ul>
              <li>Identified high-risk customer segments representing 18% of portfolio</li>
              <li>Income-to-loan ratio patterns revealed optimal lending thresholds</li>
              <li>Customer segmentation improved targeting strategy by risk profile</li>
            </ul>
          </div>
          <div class="project-preview">
            <div class="dashboard-mockup">
              <div class="chart-placeholder">⚠️ Risk Segmentation</div>
              <div class="chart-placeholder">💰 Income vs Loan</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="tools" class="tools-section">
    <div class="container">
      <h2 class="section-title">Data Tools in Action</h2>
      <div class="tools-grid">
        <div class="tool-showcase">
          <h3 class="tool-name">SQL</h3>
          <div class="code-preview">
            <code>SELECT customer_id,
       income,
       loan_amount,
       CASE
         WHEN loan_amount/income > 0.4
         THEN 'High Risk'
         ELSE 'Low Risk'
       END AS risk_level
FROM loans
WHERE status = 'active'
ORDER BY risk_level DESC;</code>
          </div>
        </div>
        <div class="tool-showcase">
          <h3 class="tool-name">Power BI</h3>
          <div class="tool-feature">
            <p>✓ Interactive Dashboards</p>
            <p>✓ DAX Measures & Calculations</p>
            <p>✓ Dynamic Filtering</p>
            <p>✓ Data Modeling</p>
          </div>
        </div>
        <div class="tool-showcase">
          <h3 class="tool-name">Excel</h3>
          <div class="tool-feature">
            <p>✓ Advanced Pivot Tables</p>
            <p>✓ VLOOKUP & INDEX-MATCH</p>
            <p>✓ Conditional Formatting</p>
            <p>✓ Statistical Analysis</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="journey" class="journey-section">
    <div class="container">
      <h2 class="section-title">My Learning Journey</h2>
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-marker"></div>
          <div class="timeline-content">
            <h3>SQL for Data Cleaning</h3>
            <p>Mastering data extraction, transformation, and complex queries for business insights</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-marker"></div>
          <div class="timeline-content">
            <h3>Building Interactive Power BI Dashboards</h3>
            <p>Creating dynamic visualizations and KPI tracking systems for stakeholder reporting</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-marker"></div>
          <div class="timeline-content">
            <h3>Advanced Excel for Business Analysis</h3>
            <p>Developing proficiency in pivot tables, statistical functions, and data modeling</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-marker"></div>
          <div class="timeline-content">
            <h3>Exploring Financial Datasets</h3>
            <p>Analyzing real-world financial data to understand banking and investment patterns</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="experience" class="experience-section">
    <div class="container">
      <h2 class="section-title">Telkom Hackathon Experience</h2>
      <div class="experience-card">
        <h3>Data Analytics Challenge</h3>
        <div class="experience-details">
          <p><strong>The Challenge:</strong> Analyze telecommunications data to identify customer churn patterns and propose retention strategies</p>
          <p><strong>Tools Used:</strong> Excel, Power BI, SQL</p>
          <p><strong>What I Learned:</strong></p>
          <ul>
            <li>Working under time constraints to deliver actionable insights</li>
            <li>Presenting data findings to non-technical stakeholders</li>
            <li>Collaborating with team members on data-driven solutions</li>
            <li>Applying analytical frameworks to real business problems</li>
          </ul>
          <p><strong>Skills Gained:</strong> Data storytelling, stakeholder communication, rapid analysis, business acumen</p>
        </div>
      </div>
    </div>
  </section>

  <section id="contact" class="contact-section">
    <div class="container">
      <h2 class="section-title">Let's Connect</h2>
      <p class="section-subtitle">Interested in discussing data analytics opportunities or collaboration</p>
      <div class="contact-grid">
        <a href="https://www.linkedin.com/in/yourprofile" target="_blank" class="contact-card">
          <div class="contact-icon">💼</div>
          <h3>LinkedIn</h3>
          <p>Connect professionally</p>
        </a>
        <a href="mailto:your.email@example.com" class="contact-card">
          <div class="contact-icon">📧</div>
          <h3>Email</h3>
          <p>Get in touch</p>
        </a>
        <a href="https://github.com/yourprofile" target="_blank" class="contact-card">
          <div class="contact-icon">💻</div>
          <h3>GitHub</h3>
          <p>View my code</p>
        </a>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <p>&copy; 2026 Data Analyst Portfolio. Building insights, one dataset at a time.</p>
    </div>
  </footer>
`

initPortfolio()
