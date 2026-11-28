export const getModernDashboardHtml = () => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VEXA TECH — Developer Control Center & API Portal</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-page: #F8FAFC;
      --bg-card: #FFFFFF;
      --border-card: #E2E8F0;
      --border-subtle: #F1F5F9;
      --text-heading: #0F172A;
      --text-body: #334155;
      --text-muted: #64748B;
      --brand-primary: #2563EB;
      --brand-hover: #1D4ED8;
      --brand-light: #EFF6FF;
      --brand-border: #BFDBFE;
      --emerald-base: #059669;
      --emerald-bg: #ECFDF5;
      --emerald-border: #A7F3D0;
      --amber-base: #D97706;
      --amber-bg: #FFFBEB;
      --amber-border: #FDE68A;
      --rose-base: #E11D48;
      --rose-bg: #FFF1F2;
      --rose-border: #FECDD3;
      --purple-base: #7C3AED;
      --purple-bg: #F5F3FF;
      --purple-border: #DDD6FE;
      --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
      --shadow-card: 0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05);
      --shadow-hover: 0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      background-color: var(--bg-page);
      color: var(--text-body);
      font-family: 'Inter', -apple-system, sans-serif;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    /* Ambient decorative gradient header bar */
    .top-accent-bar {
      height: 3px;
      width: 100%;
      background: linear-gradient(90deg, #2563EB 0%, #3B82F6 40%, #06B6D4 70%, #10B981 100%);
    }

    /* Clean Navbar */
    header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border-card);
      padding: 0.85rem 2.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: var(--shadow-sm);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 0.85rem;
    }

    .brand-logo {
      width: 38px;
      height: 38px;
      background: linear-gradient(135deg, #1E40AF, #2563EB);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 800;
      font-size: 1rem;
      box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
    }

    .brand-title {
      font-size: 1.15rem;
      font-weight: 800;
      color: var(--text-heading);
      letter-spacing: -0.4px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .brand-pill {
      font-size: 0.68rem;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      background: var(--brand-light);
      color: var(--brand-primary);
      border: 1px solid var(--brand-border);
      padding: 0.15rem 0.5rem;
      border-radius: 6px;
      letter-spacing: 0.3px;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .health-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 0.9rem;
      border-radius: 9999px;
      background: var(--emerald-bg);
      border: 1px solid var(--emerald-border);
      color: var(--emerald-base);
      font-size: 0.8rem;
      font-weight: 600;
      font-family: 'JetBrains Mono', monospace;
    }

    .health-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--emerald-base);
      box-shadow: 0 0 8px rgba(5, 150, 105, 0.4);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(0.85); }
    }

    /* Container */
    main {
      flex: 1;
      max-width: 1400px;
      width: 100%;
      margin: 0 auto;
      padding: 2.5rem 2.5rem;
    }

    /* Hero section */
    .hero-container {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin-bottom: 2.25rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid var(--border-card);
    }

    .hero-title {
      font-size: 2rem;
      font-weight: 800;
      letter-spacing: -0.8px;
      color: var(--text-heading);
    }

    .hero-subtitle {
      color: var(--text-muted);
      font-size: 0.95rem;
      margin-top: 0.35rem;
      max-width: 700px;
    }

    .hero-buttons {
      display: flex;
      gap: 0.75rem;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.55rem 1.15rem;
      border-radius: 8px;
      font-size: 0.825rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.15s ease;
      font-family: inherit;
    }

    .btn-primary {
      background: var(--brand-primary);
      color: #FFFFFF;
      border: 1px solid var(--brand-primary);
      box-shadow: 0 2px 6px rgba(37, 99, 235, 0.2);
    }

    .btn-primary:hover {
      background: var(--brand-hover);
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    }

    .btn-outline {
      background: #FFFFFF;
      color: var(--text-body);
      border: 1px solid var(--border-card);
    }

    .btn-outline:hover {
      background: #F8FAFC;
      border-color: #CBD5E1;
      color: var(--text-heading);
    }

    /* Metrics Grid */
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.25rem;
      margin-bottom: 2.5rem;
    }

    .metric-card {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: 12px;
      padding: 1.25rem 1.4rem;
      box-shadow: var(--shadow-card);
      transition: all 0.2s ease;
      position: relative;
    }

    .metric-card:hover {
      border-color: var(--brand-border);
      box-shadow: var(--shadow-hover);
      transform: translateY(-2px);
    }

    .metric-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .metric-icon-box {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .icon-blue { background: #EFF6FF; color: #2563EB; border: 1px solid #BFDBFE; }
    .icon-emerald { background: #ECFDF5; color: #059669; border: 1px solid #A7F3D0; }
    .icon-purple { background: #F5F3FF; color: #7C3AED; border: 1px solid #DDD6FE; }
    .icon-amber { background: #FFFBEB; color: #D97706; border: 1px solid #FDE68A; }

    .metric-label {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.4px;
      margin-top: 0.85rem;
    }

    .metric-value {
      font-size: 1.85rem;
      font-weight: 800;
      color: var(--text-heading);
      letter-spacing: -0.5px;
      font-family: 'JetBrains Mono', monospace;
      margin-top: 0.15rem;
    }

    .metric-sub {
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-top: 0.25rem;
    }

    /* Live Testing Panel */
    .tester-card {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: 14px;
      box-shadow: var(--shadow-card);
      overflow: hidden;
      margin-bottom: 2.75rem;
    }

    .tester-header {
      background: #FFFFFF;
      border-bottom: 1px solid var(--border-card);
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .tester-title {
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--text-heading);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .tester-body {
      padding: 1.5rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      background: #FAFAFC;
    }

    @media (max-width: 960px) {
      .tester-body { grid-template-columns: 1fr; }
    }

    .input-group-title {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 0.4rem;
      letter-spacing: 0.4px;
    }

    .url-input-bar {
      display: flex;
      background: #FFFFFF;
      border: 1px solid var(--border-card);
      border-radius: 8px;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
    }

    .url-method {
      background: #F1F5F9;
      color: #0F172A;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.8rem;
      font-weight: 700;
      padding: 0.65rem 1rem;
      border-right: 1px solid var(--border-card);
      display: flex;
      align-items: center;
    }

    .url-text {
      flex: 1;
      border: none;
      padding: 0.65rem 1rem;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.825rem;
      color: var(--text-heading);
      background: transparent;
      outline: none;
    }

    .preset-chips {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-top: 0.75rem;
    }

    .chip-btn {
      background: #FFFFFF;
      border: 1px solid var(--border-card);
      border-radius: 6px;
      padding: 0.35rem 0.75rem;
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--text-body);
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .chip-btn:hover {
      border-color: var(--brand-primary);
      color: var(--brand-primary);
      background: var(--brand-light);
    }

    .response-wrapper {
      display: flex;
      flex-direction: column;
    }

    .response-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.4rem;
    }

    .response-status-badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--emerald-base);
      background: var(--emerald-bg);
      border: 1px solid var(--emerald-border);
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
    }

    .code-display {
      background: #0F172A;
      color: #E2E8F0;
      border-radius: 8px;
      padding: 1.15rem;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.8rem;
      line-height: 1.6;
      height: 180px;
      overflow-y: auto;
      white-space: pre-wrap;
      border: 1px solid #1E293B;
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    /* Section Headers */
    .section-headline {
      font-size: 1.35rem;
      font-weight: 800;
      color: var(--text-heading);
      letter-spacing: -0.4px;
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }

    .section-subheadline {
      font-size: 0.875rem;
      color: var(--text-muted);
      margin-top: 0.25rem;
      margin-bottom: 1.5rem;
    }

    /* Modules Grid */
    .modules-container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
      gap: 1.4rem;
      margin-bottom: 3rem;
    }

    .module-box {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: 12px;
      padding: 1.4rem;
      box-shadow: var(--shadow-card);
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .module-box:hover {
      border-color: #93C5FD;
      box-shadow: var(--shadow-hover);
      transform: translateY(-2px);
    }

    .module-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 0.85rem;
    }

    .module-icon {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .module-tag {
      font-size: 0.7rem;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }

    .tag-blue { background: #EFF6FF; color: #2563EB; border: 1px solid #BFDBFE; }
    .tag-emerald { background: #ECFDF5; color: #059669; border: 1px solid #A7F3D0; }
    .tag-purple { background: #F5F3FF; color: #7C3AED; border: 1px solid #DDD6FE; }
    .tag-amber { background: #FFFBEB; color: #D97706; border: 1px solid #FDE68A; }

    .module-name {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--text-heading);
      letter-spacing: -0.2px;
    }

    .module-route {
      font-size: 0.775rem;
      font-family: 'JetBrains Mono', monospace;
      color: var(--brand-primary);
      margin-top: 0.2rem;
    }

    .module-description {
      font-size: 0.825rem;
      color: var(--text-body);
      margin-top: 0.65rem;
      line-height: 1.45;
    }

    .module-footer {
      margin-top: 1.25rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border-subtle);
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .endpoint-badge {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.25rem 0.55rem;
      border-radius: 6px;
      background: #F1F5F9;
      color: #334155;
      border: 1px solid #E2E8F0;
    }

    .method-get { color: #059669; font-weight: 700; }
    .method-post { color: #2563EB; font-weight: 700; }
    .method-patch { color: #7C3AED; font-weight: 700; }

    /* Footer */
    footer {
      border-top: 1px solid var(--border-card);
      background: #FFFFFF;
      padding: 2rem;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.825rem;
    }

    /* Professional SVG Icons */
    .svg-icon {
      width: 20px;
      height: 20px;
      stroke-width: 2;
      stroke: currentColor;
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  </style>
</head>
<body>
  <div class="top-accent-bar"></div>

  <!-- Header -->
  <header>
    <div class="brand">
      <div class="brand-logo">
        <svg class="svg-icon" style="color: white; width: 22px; height: 22px;" viewBox="0 0 24 24">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      </div>
      <div>
        <div class="brand-title">
          VEXA TECH
          <span class="brand-pill">DEVELOPER CONTROL CENTER</span>
        </div>
      </div>
    </div>

    <div class="header-right">
      <div class="health-pill">
        <span class="health-dot"></span>
        <span id="health-label">API ENGINE ONLINE</span>
      </div>
    </div>
  </header>

  <!-- Main Container -->
  <main>
    <!-- Hero Banner -->
    <div class="hero-container">
      <div>
        <h1 class="hero-title">Developer API Portal & Control Center</h1>
        <p class="hero-subtitle">
          Real-time backend telemetry, live endpoint execution, and verified REST architecture for the VEXA TECH Business Management System.
        </p>
      </div>
      <div class="hero-buttons">
        <button class="btn btn-primary" onclick="testHealth()">
          <svg class="svg-icon" viewBox="0 0 24 24" style="width: 16px; height: 16px;">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
          </svg>
          Ping /health
        </button>
        <button class="btn btn-outline" onclick="testCeoStats()">
          <svg class="svg-icon" viewBox="0 0 24 24" style="width: 16px; height: 16px;">
            <line x1="18" y1="20" x2="18" y2="10"/>
            <line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
          </svg>
          Executive Analytics
        </button>
      </div>
    </div>

    <!-- Core Metrics Grid -->
    <div class="metrics-grid">
      <!-- 1. Endpoints -->
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-icon-box icon-blue">
            <svg class="svg-icon" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
            </svg>
          </div>
          <span class="brand-pill">REST v1</span>
        </div>
        <div class="metric-label">Verified Endpoints</div>
        <div class="metric-value" style="color: #2563EB;">68</div>
        <div class="metric-sub">Across 16 business modules</div>
      </div>

      <!-- 2. Modules -->
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-icon-box icon-purple">
            <svg class="svg-icon" viewBox="0 0 24 24">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
              <line x1="12" y1="22.08" x2="12" y2="12"/>
            </svg>
          </div>
          <span class="brand-pill" style="color: #7C3AED; background: #F5F3FF; border-color: #DDD6FE;">Modular</span>
        </div>
        <div class="metric-label">Active Modules</div>
        <div class="metric-value" style="color: #7C3AED;">16</div>
        <div class="metric-sub">Separation of concerns</div>
      </div>

      <!-- 3. Database -->
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-icon-box icon-emerald">
            <svg class="svg-icon" viewBox="0 0 24 24">
              <ellipse cx="12" cy="5" rx="9" ry="3"/>
              <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
            </svg>
          </div>
          <span class="brand-pill" style="color: #059669; background: #ECFDF5; border-color: #A7F3D0;">PostgreSQL</span>
        </div>
        <div class="metric-label">Prisma Models</div>
        <div class="metric-value" style="color: #059669;">31</div>
        <div class="metric-sub">PostgreSQL 18 relations</div>
      </div>

      <!-- 4. Latency -->
      <div class="metric-card">
        <div class="metric-header">
          <div class="metric-icon-box icon-amber">
            <svg class="svg-icon" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <span class="brand-pill" style="color: #D97706; background: #FFFBEB; border-color: #FDE68A;">Live</span>
        </div>
        <div class="metric-label">Response Latency</div>
        <div class="metric-value" id="latency-metric" style="color: #D97706;">2 ms</div>
        <div class="metric-sub">Local express round-trip</div>
      </div>
    </div>

    <!-- Live Testing Console -->
    <div class="tester-card">
      <div class="tester-header">
        <div class="tester-title">
          <svg class="svg-icon" style="color: #2563EB;" viewBox="0 0 24 24">
            <polyline points="4 17 10 11 4 5"/>
            <line x1="12" y1="19" x2="20" y2="19"/>
          </svg>
          Interactive API Explorer & Live Tester
        </div>
        <span style="font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; color: var(--text-muted);">
          Target: http://localhost:5000
        </span>
      </div>

      <div class="tester-body">
        <!-- Request Column -->
        <div>
          <div class="input-group-title">Endpoint Request Target</div>
          <div class="url-input-bar">
            <span class="url-method" id="current-method">GET</span>
            <input type="text" class="url-text" id="url-input" value="/api/v1/health" readonly />
          </div>

          <div class="input-group-title" style="margin-top: 1rem;">Click to Test Verified Presets:</div>
          <div class="preset-chips">
            <button class="chip-btn" onclick="executeRoute('GET', '/api/v1/health')">⚡ Health Check</button>
            <button class="chip-btn" onclick="executeRoute('GET', '/api/v1/dashboard/stats')">📊 CEO Dashboard Stats</button>
            <button class="chip-btn" onclick="executeRoute('GET', '/api/v1/projects')">📁 Projects List</button>
            <button class="chip-btn" onclick="executeRoute('GET', '/api/v1/clients')">💼 Clients Registry</button>
            <button class="chip-btn" onclick="executeRoute('GET', '/api/v1/finance/payments')">💳 Payment Records</button>
          </div>
        </div>

        <!-- Response Column -->
        <div class="response-wrapper">
          <div class="response-header">
            <div class="input-group-title" style="margin-bottom: 0;">Live JSON Response</div>
            <span class="response-status-badge" id="response-status">200 OK</span>
          </div>
          <div class="code-display" id="response-viewer">{\n  "success": true,\n  "message": "VEXA TECH Backend is running",\n  "status": "healthy"\n}</div>
        </div>
      </div>
    </div>

    <!-- Modules Architecture Grid -->
    <div class="section-headline">
      <svg class="svg-icon" style="color: #2563EB;" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
      Enterprise Subsystem Modules
    </div>
    <div class="section-subheadline">
      Comprehensive architectural view of all business layers registered under <code>/api/v1</code>.
    </div>

    <div class="modules-container">
      <!-- 1. Authentication -->
      <div class="module-box">
        <div>
          <div class="module-top">
            <div class="module-icon icon-blue">
              <svg class="svg-icon" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <span class="module-tag tag-blue">SECURITY</span>
          </div>
          <div class="module-name">Authentication & RBAC</div>
          <div class="module-route">/api/v1/auth</div>
          <p class="module-description">
            Dual JWT tokens (15m access / 7d refresh), database token revocation, secure bcrypt password hashing, and role verification.
          </p>
        </div>
        <div class="module-footer">
          <span class="endpoint-badge"><span class="method-post">POST</span> /login</span>
          <span class="endpoint-badge"><span class="method-post">POST</span> /refresh-token</span>
          <span class="endpoint-badge"><span class="method-get">GET</span> /me</span>
        </div>
      </div>

      <!-- 2. Clients CRM -->
      <div class="module-box">
        <div>
          <div class="module-top">
            <div class="module-icon icon-emerald">
              <svg class="svg-icon" viewBox="0 0 24 24">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
            </div>
            <span class="module-tag tag-emerald">CRM</span>
          </div>
          <div class="module-name">Client Relationship Mgmt</div>
          <div class="module-route">/api/v1/clients</div>
          <p class="module-description">
            Enterprise client records, automated CLI-XXXX code generation, multiple contact points, documents, and lead conversion pipeline.
          </p>
        </div>
        <div class="module-footer">
          <span class="endpoint-badge"><span class="method-get">GET</span> /</span>
          <span class="endpoint-badge"><span class="method-post">POST</span> /</span>
          <span class="endpoint-badge"><span class="method-get">GET</span> /:id</span>
        </div>
      </div>

      <!-- 3. Projects & Milestones -->
      <div class="module-box">
        <div>
          <div class="module-top">
            <div class="module-icon icon-purple">
              <svg class="svg-icon" viewBox="0 0 24 24">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <span class="module-tag tag-purple">OPERATIONS</span>
          </div>
          <div class="module-name">Projects & Task Tracker</div>
          <div class="module-route">/api/v1/projects</div>
          <p class="module-description">
            Fixed and recurring projects (PRJ-XXXX), budget tracking, milestone deadlines, multi-employee team roles, and activity logging.
          </p>
        </div>
        <div class="module-footer">
          <span class="endpoint-badge"><span class="method-get">GET</span> /</span>
          <span class="endpoint-badge"><span class="method-post">POST</span> /</span>
          <span class="endpoint-badge"><span class="method-post">POST</span> /:id/milestones</span>
        </div>
      </div>

      <!-- 4. Finance & Payments -->
      <div class="module-box">
        <div>
          <div class="module-top">
            <div class="module-icon icon-amber">
              <svg class="svg-icon" viewBox="0 0 24 24">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
              </svg>
            </div>
            <span class="module-tag tag-amber">FINANCE</span>
          </div>
          <div class="module-name">Finance & Payments Ledger</div>
          <div class="module-route">/api/v1/finance</div>
          <p class="module-description">
            Advance payments, milestone allocations, double-accounting guardrails, tax invoicing with 18% GST, and PDF receipts.
          </p>
        </div>
        <div class="module-footer">
          <span class="endpoint-badge"><span class="method-post">POST</span> /payments</span>
          <span class="endpoint-badge"><span class="method-post">POST</span> /payments/:id/allocate</span>
          <span class="endpoint-badge"><span class="method-get">GET</span> /payments/:id/receipt</span>
        </div>
      </div>

      <!-- 5. Refund Management -->
      <div class="module-box">
        <div>
          <div class="module-top">
            <div class="module-icon icon-blue">
              <svg class="svg-icon" viewBox="0 0 24 24">
                <polyline points="23 4 23 10 17 10"/>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
              </svg>
            </div>
            <span class="module-tag tag-blue">AUDIT</span>
          </div>
          <div class="module-name">Refund Management</div>
          <div class="module-route">/api/v1/refunds</div>
          <p class="module-description">
            6-stage auditable payment reversals with CEO approval gates, transaction references, and strict refundable balance limits.
          </p>
        </div>
        <div class="module-footer">
          <span class="endpoint-badge"><span class="method-post">POST</span> /</span>
          <span class="endpoint-badge"><span class="method-patch">PATCH</span> /:id/approve</span>
          <span class="endpoint-badge"><span class="method-patch">PATCH</span> /:id/process</span>
        </div>
      </div>

      <!-- 6. HRM & Payroll -->
      <div class="module-box">
        <div>
          <div class="module-top">
            <div class="module-icon icon-emerald">
              <svg class="svg-icon" viewBox="0 0 24 24">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <span class="module-tag tag-emerald">HRM</span>
          </div>
          <div class="module-name">HRM, Attendance & Payroll</div>
          <div class="module-route">/api/v1/hrm</div>
          <p class="module-description">
            Attendance check-in with GPS location tracking, multi-day leave approval workflows, and monthly salary slip calculation.
          </p>
        </div>
        <div class="module-footer">
          <span class="endpoint-badge"><span class="method-post">POST</span> /attendance/check-in</span>
          <span class="endpoint-badge"><span class="method-post">POST</span> /leaves</span>
          <span class="endpoint-badge"><span class="method-post">POST</span> /payroll/generate</span>
        </div>
      </div>

      <!-- 7. CEO Analytics -->
      <div class="module-box">
        <div>
          <div class="module-top">
            <div class="module-icon icon-purple">
              <svg class="svg-icon" viewBox="0 0 24 24">
                <line x1="18" y1="20" x2="18" y2="10"/>
                <line x1="12" y1="20" x2="12" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="14"/>
              </svg>
            </div>
            <span class="module-tag tag-purple">EXECUTIVE</span>
          </div>
          <div class="module-name">CEO Dashboard & Analytics</div>
          <div class="module-route">/api/v1/dashboard</div>
          <p class="module-description">
            Executive KPIs: gross signed value, collected cash, outstanding payments, employee performance, and project profitability.
          </p>
        </div>
        <div class="module-footer">
          <span class="endpoint-badge"><span class="method-get">GET</span> /stats</span>
          <span class="endpoint-badge"><span class="method-get">GET</span> /reports/revenue</span>
          <span class="endpoint-badge"><span class="method-get">GET</span> /reports/profitability</span>
        </div>
      </div>

      <!-- 8. Email Outbox -->
      <div class="module-box">
        <div>
          <div class="module-top">
            <div class="module-icon icon-amber">
              <svg class="svg-icon" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <span class="module-tag tag-amber">AUTOMATION</span>
          </div>
          <div class="module-name">Transactional Email Outbox</div>
          <div class="module-route">/api/v1/notifications</div>
          <p class="module-description">
            Transactional outbox pattern with 12 automations, deduplication via idempotency keys, and asynchronous background queue.
          </p>
        </div>
        <div class="module-footer">
          <span class="endpoint-badge"><span class="method-get">GET</span> /</span>
          <span class="endpoint-badge"><span class="method-patch">PATCH</span> /:id/read</span>
          <span class="endpoint-badge"><span class="method-post">POST</span> /announcements</span>
        </div>
      </div>
    </div>
  </main>

  <!-- Clean Footer -->
  <footer>
    <p><strong>VEXA TECH Business Management System</strong> — Built with Node.js, Express, PostgreSQL 18, Prisma ORM, and Nodemailer.</p>
    <p style="margin-top: 0.25rem;">Server running in development mode on port <strong>5000</strong>.</p>
  </footer>

  <script>
    async function executeRoute(method, path) {
      document.getElementById('current-method').textContent = method;
      document.getElementById('url-input').value = path;
      const startTime = performance.now();
      
      try {
        const res = await fetch(path);
        const data = await res.json();
        const latency = Math.round(performance.now() - startTime);
        
        document.getElementById('latency-metric').textContent = latency + ' ms';
        document.getElementById('response-status').textContent = res.status + ' ' + res.statusText;
        document.getElementById('response-status').style.color = res.ok ? '#059669' : '#E11D48';
        document.getElementById('response-viewer').textContent = JSON.stringify(data, null, 2);
      } catch (err) {
        document.getElementById('response-status').textContent = 'Error';
        document.getElementById('response-status').style.color = '#E11D48';
        document.getElementById('response-viewer').textContent = '// Network Error:\\n' + err.message;
      }
    }

    function testHealth() {
      executeRoute('GET', '/api/v1/health');
    }

    function testCeoStats() {
      executeRoute('GET', '/api/v1/dashboard/stats');
    }

    // Ping /health on load
    testHealth();
  </script>
</body>
</html>`;
};
