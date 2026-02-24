// api.js - Client API pour SERAIDI
const API_BASE_URL = 'http://localhost:5000/api';

const api = {
    // Créer une demande
    async createRequest(formData) {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_BASE_URL}/requests`, {
                method: 'POST',
                headers: token ? {
                    'Authorization': `Bearer ${token}`
                } : {},
                body: formData
            });
            
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Erreur lors de la création');
            return data;
        } catch (error) {
            console.error('Erreur API:', error);
            throw error;
        }
    },
    
    // Récupérer les demandes
    async getRequests() {
        try {
            const response = await fetch(`${API_BASE_URL}/requests`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Erreur API:', error);
            return { requests: [] };
        }
    },
    
    // Récupérer une demande par ID
    async getRequest(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/requests/${id}`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Erreur API:', error);
            return null;
        }
    }
};

// Exposition globale
window.api = api;