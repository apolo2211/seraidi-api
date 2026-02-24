/* app/components/Login.js - UTF-8 */
export function renderLogin(onSuccess) {
    const container = document.createElement('div');
    container.className = 'login-screen';
    container.innerHTML = `
        <div class="card login-card">
            <h2>SERAIDI Login</h2>
            <input type="email" id="email" placeholder="Email Entreprise">
            <input type="password" id="pass" placeholder="Mot de passe">
            <button id="btnLogin">Se connecter</button>
        </div>
    `;
    // Logique de clic ici...
    return container;
}