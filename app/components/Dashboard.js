export function renderDashboard() {
    const section = document.createElement('section');
    section.className = 'dashboard-container';
    
    section.innerHTML = `
        <div class="sidebar">
            <img src="../assets/logo.png" alt="Seraidi Logo" width="50">
            <nav>
                <button onclick="showAnalytics()">Analytics</button>
                <button onclick="showSettings()">Paramètres</button>
            </nav>
        </div>
        <div class="content">
            <h1>Bienvenue, Ksar El Boukhari</h1>
            <div class="stats-grid" id="analytics-view">
                </div>
        </div>
    `;
    return section;
}