/* C:\Users\WIN 10\SERAIDI\app\renderer.js */
// Version complète avec tous les boutons fonctionnels

const API_URL = 'http://localhost:5000/api';

// Traductions complètes
const translations = {
    fr: { 
        welcome: "Bienvenue dans l'univers SERAIDI",
        dashboard: "Tableau de Bord",
        projects: "Projets",
        users: "Utilisateurs",
        messages: "Messages",
        productivity: "Productivité",
        language: "Langue",
        serverStatus: "Statut du serveur",
        online: "Connecté",
        offline: "Hors ligne",
        demo: "Mode démo",
        search: "Rechercher...",
        notifications: "Notifications",
        profile: "Profil",
        settings: "Paramètres",
        logout: "Déconnexion",
        recentActivity: "Activité récente",
        helpRequests: "Demandes d'aide",
        volunteers: "Bénévoles",
        missions: "Missions",
        urgent: "Urgent",
        new: "Nouveau",
        completed: "Complété",
        testConnection: "Tester la connexion",
        refresh: "Rafraîchir",
        viewAll: "Voir tout",
        createRequest: "Créer une demande",
        becomeVolunteer: "Devenir bénévole",
        contact: "Contact",
        about: "À propos"
    },
    en: { 
        welcome: "Welcome to SERAIDI Universe",
        dashboard: "Dashboard",
        projects: "Projects",
        users: "Users",
        messages: "Messages",
        productivity: "Productivity",
        language: "Language",
        serverStatus: "Server Status",
        online: "Online",
        offline: "Offline",
        demo: "Demo mode",
        search: "Search...",
        notifications: "Notifications",
        profile: "Profile",
        settings: "Settings",
        logout: "Logout",
        recentActivity: "Recent Activity",
        helpRequests: "Help Requests",
        volunteers: "Volunteers",
        missions: "Missions",
        urgent: "Urgent",
        new: "New",
        completed: "Completed",
        testConnection: "Test Connection",
        refresh: "Refresh",
        viewAll: "View All",
        createRequest: "Create Request",
        becomeVolunteer: "Become Volunteer",
        contact: "Contact",
        about: "About"
    },
    ar: { 
        welcome: "مرحباً بكم في عالم SERAIDI",
        dashboard: "لوحة القيادة",
        projects: "المشاريع",
        users: "المستخدمون",
        messages: "الرسائل",
        productivity: "الإنتاجية",
        language: "اللغة",
        serverStatus: "حالة الخادم",
        online: "متصل",
        offline: "غير متصل",
        demo: "وضع العرض",
        search: "بحث...",
        notifications: "الإشعارات",
        profile: "الملف الشخصي",
        settings: "الإعدادات",
        logout: "تسجيل الخروج",
        recentActivity: "النشاط الأخير",
        helpRequests: "طلبات المساعدة",
        volunteers: "المتطوعون",
        missions: "المهام",
        urgent: "عاجل",
        new: "جديد",
        completed: "مكتمل",
        testConnection: "اختبار الاتصال",
        refresh: "تحديث",
        viewAll: "عرض الكل",
        createRequest: "إنشاء طلب",
        becomeVolunteer: "كن متطوعاً",
        contact: "اتصال",
        about: "حول"
    }
};

// État de l'application
let currentLang = localStorage.getItem('seraidi_lang') || 'fr';
let serverStatus = 'checking';
let apiData = {
    users: 0,
    requests: 0,
    messages: 0,
    online: 0,
    activities: []
};
let notifications = [];

// Générer des activités de démo
function generateDemoActivities() {
    return [
        {
            id: 1,
            type: 'request',
            title: 'Nouvelle demande d\'aide',
            location: 'Ksar El Boukhari',
            time: '5 minutes',
            urgent: true
        },
        {
            id: 2,
            type: 'volunteer',
            title: '5 nouveaux bénévoles',
            location: 'Algérie',
            time: '1 heure',
            new: true
        },
        {
            id: 3,
            type: 'mission',
            title: 'Mission accomplie: Aide aux devoirs',
            location: 'En ligne',
            time: '3 heures',
            completed: true
        },
        {
            id: 4,
            type: 'request',
            title: 'Transport médical',
            location: 'Alger',
            time: '2 heures',
            urgent: true
        },
        {
            id: 5,
            type: 'volunteer',
            title: 'Médecin disponible',
            location: 'Blida',
            time: '4 heures',
            new: true
        }
    ];
}

// Fonction pour récupérer les données du serveur
async function fetchData() {
    try {
        // Récupérer les stats
        const statsRes = await fetch(`${API_URL}/stats`).catch(() => null);
        if (statsRes && statsRes.ok) {
            apiData = await statsRes.json();
        } else {
            // Données de démo
            apiData = {
                users: Math.floor(Math.random() * 1000) + 500,
                requests: Math.floor(Math.random() * 300) + 100,
                messages: Math.floor(Math.random() * 2000) + 500,
                online: Math.floor(Math.random() * 100) + 50,
                activities: generateDemoActivities()
            };
        }
        
        // Récupérer le statut du serveur
        const statusRes = await fetch(`${API_URL}/status`);
        if (statusRes.ok) {
            serverStatus = 'online';
        }
    } catch (error) {
        console.log('Mode démo actif');
        serverStatus = 'offline';
        apiData.activities = generateDemoActivities();
    }
    
    renderUI();
}

// Changer de langue
function switchLanguage() {
    const langs = ['fr', 'en', 'ar'];
    const currentIndex = langs.indexOf(currentLang);
    currentLang = langs[(currentIndex + 1) % langs.length];
    localStorage.setItem('seraidi_lang', currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    renderUI();
}

// Gestionnaire de notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
        <span class="notification-message">${message}</span>
        <button class="notification-close">✕</button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
    
    notification.querySelector('.notification-close').onclick = () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    };
}

// Actions des boutons
const actions = {
    testConnection: async () => {
        const resultDiv = document.getElementById('api-result');
        if (resultDiv) resultDiv.innerHTML = 'Test en cours...';
        
        try {
            const res = await fetch(`${API_URL}/status`);
            const data = await res.json();
            if (resultDiv) {
                resultDiv.innerHTML = '✅ Succès ! Réponse du serveur :<br>' + 
                    JSON.stringify(data, null, 2).replace(/\n/g, '<br>').replace(/ /g, '&nbsp;');
            }
            showNotification('Connexion au serveur réussie !', 'success');
        } catch (error) {
            if (resultDiv) {
                resultDiv.innerHTML = '❌ Erreur : ' + error.message;
            }
            showNotification('Échec de connexion au serveur', 'error');
        }
    },
    
    refresh: async () => {
        showNotification('Rafraîchissement des données...', 'info');
        await fetchData();
        showNotification('Données mises à jour !', 'success');
    },
    
    createRequest: () => {
        showNotification('Fonctionnalité à venir : Créer une demande', 'info');
    },
    
    becomeVolunteer: () => {
        showNotification('Fonctionnalité à venir : Devenir bénévole', 'info');
    },
    
    viewAll: () => {
        showNotification('Fonctionnalité à venir : Voir tout', 'info');
    },
    
    contact: () => {
        showNotification('Fonctionnalité à venir : Contact', 'info');
    },
    
    about: () => {
        showNotification('SERAIDI - Plateforme d\'entraide mondiale v2.0.0', 'info');
    },
    
    logout: () => {
        if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
            showNotification('Déconnexion...', 'info');
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        }
    }
};

// Rendu de l'interface
function renderUI() {
    console.log("Rendu de l'interface...");
    const t = translations[currentLang];
    const root = document.getElementById('app-root');
    
    if (!root) return;

    document.body.style.direction = currentLang === 'ar' ? 'rtl' : 'ltr';

    root.innerHTML = `
        <div class="app-wrapper">
            <!-- Sidebar -->
            <aside class="sidebar">
                <div class="logo-container">
                    <div class="logo">SERAIDI<span class="dot">.</span></div>
                    <div class="version-badge">v2.0.0</div>
                </div>
                
                <div class="user-profile-mini" id="profile-btn">
                    <div class="avatar">👤</div>
                    <div class="user-info">
                        <div class="user-name">Apollo</div>
                        <div class="user-role">Administrateur</div>
                    </div>
                </div>
                
                <nav class="sidebar-nav">
                    <div class="nav-item active" data-action="dashboard">
                        <span class="nav-icon">📊</span>
                        <span class="nav-text">${t.dashboard}</span>
                    </div>
                    <div class="nav-item" data-action="projects">
                        <span class="nav-icon">📁</span>
                        <span class="nav-text">${t.projects}</span>
                    </div>
                    <div class="nav-item" data-action="users">
                        <span class="nav-icon">👥</span>
                        <span class="nav-text">${t.users}</span>
                    </div>
                    <div class="nav-item" data-action="messages">
                        <span class="nav-icon">💬</span>
                        <span class="nav-text">${t.messages}</span>
                        <span class="badge">${apiData.messages || 0}</span>
                    </div>
                </nav>
                
                <div class="sidebar-footer">
                    <div class="server-status ${serverStatus === 'online' ? 'status-online' : 'status-offline'}">
                        <span class="status-dot"></span>
                        <span class="status-text">
                            ${t.serverStatus}: ${serverStatus === 'online' ? '✅ ' + t.online : '⚠️ ' + t.demo}
                        </span>
                    </div>
                    
                    <button id="lang-switch" class="lang-btn">
                        <span class="btn-icon">🌐</span>
                        <span class="btn-text">${t.language}</span>
                        <span class="lang-current">${currentLang.toUpperCase()}</span>
                    </button>
                    
                    <div class="footer-menu">
                        <div class="footer-item" data-action="settings">⚙️ ${t.settings}</div>
                        <div class="footer-item" data-action="logout">🚪 ${t.logout}</div>
                    </div>
                </div>
            </aside>
            
            <!-- Contenu principal -->
            <main class="main-content">
                <header class="main-header">
                    <div>
                        <h1 class="page-title">${t.welcome}</h1>
                        <p class="page-subtitle">
                            Ksar El Boukhari Edition | 
                            <span class="location-highlight">Algérie 🇩🇿</span> → 
                            <span class="world">Monde entier 🌍</span>
                        </p>
                    </div>
                    
                    <div class="header-right">
                        <div class="search-box">
                            <input type="text" placeholder="${t.search}" class="search-input" id="search-input">
                            <span class="search-icon">🔍</span>
                        </div>
                        
                        <div class="notification-icon" id="notifications-btn">
                            🔔
                            <span class="notification-badge">${notifications.length}</span>
                        </div>
                        
                        <button class="refresh-btn" id="refresh-btn" title="${t.refresh}">🔄</button>
                    </div>
                </header>
                
                <!-- Stats Grid -->
                <div class="stats-grid">
                    <div class="card card-gradient" data-action="users">
                        <div class="card-icon">👥</div>
                        <div class="card-content">
                            <h3>${t.users}</h3>
                            <div class="stat-value">${apiData.users}</div>
                            <div class="stat-change">${apiData.online} ${t.online}</div>
                        </div>
                    </div>
                    
                    <div class="card" data-action="helpRequests">
                        <div class="card-icon">🤝</div>
                        <div class="card-content">
                            <h3>${t.helpRequests}</h3>
                            <div class="stat-value">${apiData.requests}</div>
                            <div class="stat-change">+12 aujourd'hui</div>
                        </div>
                    </div>
                    
                    <div class="card" data-action="volunteers">
                        <div class="card-icon">🫂</div>
                        <div class="card-content">
                            <h3>${t.volunteers}</h3>
                            <div class="stat-value">${Math.floor(apiData.users * 0.3)}</div>
                            <div class="stat-change">Bénévoles actifs</div>
                        </div>
                    </div>
                    
                    <div class="card" data-action="missions">
                        <div class="card-icon">✅</div>
                        <div class="card-content">
                            <h3>${t.missions}</h3>
                            <div class="stat-value">${Math.floor(apiData.requests * 0.7)}</div>
                            <div class="stat-change">${t.completed}</div>
                        </div>
                    </div>
                </div>
                
                <!-- Boutons d'action rapide -->
                <div class="action-buttons">
                    <button class="action-btn primary" id="create-request-btn">
                        <span class="btn-icon">➕</span>
                        <span class="btn-text">${t.createRequest}</span>
                    </button>
                    <button class="action-btn secondary" id="become-volunteer-btn">
                        <span class="btn-icon">🫂</span>
                        <span class="btn-text">${t.becomeVolunteer}</span>
                    </button>
                    <button class="action-btn" id="view-all-btn">
                        <span class="btn-icon">👁️</span>
                        <span class="btn-text">${t.viewAll}</span>
                    </button>
                </div>
                
                <!-- Activité récente -->
                <div class="recent-activity">
                    <div class="section-header">
                        <h2>${t.recentActivity}</h2>
                        <button class="view-all-link" id="view-all-activity">${t.viewAll} →</button>
                    </div>
                    
                    <div class="activity-list">
                        ${apiData.activities && apiData.activities.length > 0 ? 
                            apiData.activities.slice(0, 5).map(activity => `
                                <div class="activity-item" data-activity-id="${activity.id}">
                                    <div class="activity-avatar">
                                        ${activity.type === 'request' ? '🤝' : activity.type === 'volunteer' ? '👥' : '✅'}
                                    </div>
                                    <div class="activity-details">
                                        <div class="activity-title">${activity.title || 'Activité'}</div>
                                        <div class="activity-meta">${activity.location || 'Ksar El Boukhari'} • ${activity.time || 'récemment'}</div>
                                    </div>
                                    ${activity.urgent ? `<div class="activity-tag urgent">${t.urgent}</div>` : ''}
                                    ${activity.new ? `<div class="activity-tag">${t.new}</div>` : ''}
                                    ${activity.completed ? `<div class="activity-tag success">${t.completed}</div>` : ''}
                                </div>
                            `).join('')
                            : '<div class="activity-item">Aucune activité récente</div>'
                        }
                    </div>
                </div>
                
                <!-- Section API Test -->
                <div class="api-test">
                    <h3>🔌 ${t.testConnection}</h3>
                    <div class="api-test-controls">
                        <button id="test-api" class="test-btn">
                            <span class="btn-icon">🔄</span>
                            <span class="btn-text">${t.testConnection}</span>
                        </button>
                        <button id="contact-btn" class="contact-btn">
                            <span class="btn-icon">📧</span>
                            <span class="btn-text">${t.contact}</span>
                        </button>
                        <button id="about-btn" class="about-btn">
                            <span class="btn-icon">ℹ️</span>
                            <span class="btn-text">${t.about}</span>
                        </button>
                    </div>
                    <div id="api-result" class="api-result"></div>
                </div>
            </main>
        </div>
    `;

    // Attacher tous les événements
    attachEvents();
}

// Attacher les événements aux boutons
function attachEvents() {
    // Changement de langue
    const langBtn = document.getElementById('lang-switch');
    if (langBtn) langBtn.onclick = switchLanguage;
    
    // Boutons d'action principaux
    const testBtn = document.getElementById('test-api');
    if (testBtn) testBtn.onclick = actions.testConnection;
    
    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) refreshBtn.onclick = actions.refresh;
    
    const createRequestBtn = document.getElementById('create-request-btn');
    if (createRequestBtn) createRequestBtn.onclick = actions.createRequest;
    
    const becomeVolunteerBtn = document.getElementById('become-volunteer-btn');
    if (becomeVolunteerBtn) becomeVolunteerBtn.onclick = actions.becomeVolunteer;
    
    const viewAllBtn = document.getElementById('view-all-btn');
    if (viewAllBtn) viewAllBtn.onclick = actions.viewAll;
    
    const contactBtn = document.getElementById('contact-btn');
    if (contactBtn) contactBtn.onclick = actions.contact;
    
    const aboutBtn = document.getElementById('about-btn');
    if (aboutBtn) aboutBtn.onclick = actions.about;
    
    // Navigation
    document.querySelectorAll('.nav-item, .footer-item, [data-action]').forEach(el => {
        el.onclick = (e) => {
            const action = e.currentTarget.dataset.action;
            if (action && actions[action]) {
                actions[action]();
            } else if (action === 'logout') {
                actions.logout();
            }
        };
    });
    
    // Cartes cliquables
    document.querySelectorAll('.card').forEach(card => {
        card.onclick = () => {
            const action = card.dataset.action;
            if (action && actions[action]) {
                actions[action]();
            }
        };
    });
    
    // Activités cliquables
    document.querySelectorAll('.activity-item').forEach(item => {
        item.onclick = () => {
            const id = item.dataset.activityId;
            showNotification(`Détails de l'activité #${id} (à venir)`, 'info');
        };
    });
    
    // Recherche
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.onkeyup = (e) => {
            if (e.key === 'Enter') {
                showNotification(`Recherche : "${e.target.value}" (à venir)`, 'info');
            }
        };
    }
    
    // Notifications
    const notifBtn = document.getElementById('notifications-btn');
    if (notifBtn) {
        notifBtn.onclick = () => {
            showNotification('Centre de notifications (à venir)', 'info');
        };
    }
    
    // Profil
    const profileBtn = document.getElementById('profile-btn');
    if (profileBtn) {
        profileBtn.onclick = () => {
            showNotification('Profil utilisateur (à venir)', 'info');
        };
    }
}

// Ajouter les styles pour les notifications
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 8px;
            padding: 15px 20px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 10px;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            z-index: 1000;
            max-width: 350px;
            border-left: 4px solid;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification-success {
            border-left-color: #10b981;
        }
        
        .notification-error {
            border-left-color: #ef4444;
        }
        
        .notification-info {
            border-left-color: #0ea5e9;
        }
        
        .notification-icon {
            font-size: 1.2rem;
        }
        
        .notification-message {
            flex: 1;
            font-size: 0.95rem;
        }
        
        .notification-close {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            color: #6b7280;
            padding: 0 5px;
        }
        
        .notification-close:hover {
            color: #374151;
        }
        
        .action-buttons {
            display: flex;
            gap: 15px;
            margin: 20px 0;
            flex-wrap: wrap;
        }
        
        .action-btn {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 10px 20px;
            border: none;
            border-radius: 8px;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.3s ease;
            background: white;
            border: 1px solid #e2e8f0;
        }
        
        .action-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        
        .action-btn.primary {
            background: #0ea5e9;
            color: white;
            border: none;
        }
        
        .action-btn.secondary {
            background: #8b5cf6;
            color: white;
            border: none;
        }
        
        .refresh-btn {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 8px;
            border-radius: 50%;
            transition: background 0.3s;
        }
        
        .refresh-btn:hover {
            background: #e2e8f0;
        }
        
        .api-test-controls {
            display: flex;
            gap: 10px;
            margin: 15px 0;
            flex-wrap: wrap;
        }
        
        .test-btn, .contact-btn, .about-btn {
            display: flex;
            align-items: center;
            gap: 5px;
            padding: 8px 16px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.3s;
        }
        
        .test-btn {
            background: #0ea5e9;
            color: white;
        }
        
        .contact-btn {
            background: #10b981;
            color: white;
        }
        
        .about-btn {
            background: #6b7280;
            color: white;
        }
        
        .api-result {
            background: #1e293b;
            color: #e2e8f0;
            padding: 15px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 0.85rem;
            overflow-x: auto;
            margin-top: 15px;
        }
        
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
        }
        
        .view-all-link {
            background: none;
            border: none;
            color: #0ea5e9;
            cursor: pointer;
            font-size: 0.9rem;
        }
        
        .view-all-link:hover {
            text-decoration: underline;
        }
        
        .card {
            cursor: pointer;
        }
        
        .footer-item, .nav-item {
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    addNotificationStyles();
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    fetchData();
});