// auth.js - Gestion de l'authentification

// Vérifier si l'utilisateur est connecté
function isAuthenticated() {
    return localStorage.getItem('token') !== null;
}

// Rediriger vers login si non connecté
function requireAuth(redirectUrl = window.location.pathname) {
    if (!isAuthenticated()) {
        window.location.href = `login.html?redirect=${encodeURIComponent(redirectUrl)}`;
        return false;
    }
    return true;
}

// Déconnexion
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

// Obtenir l'utilisateur courant
function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Exposition globale
window.auth = {
    isAuthenticated,
    requireAuth,
    logout,
    getCurrentUser
};