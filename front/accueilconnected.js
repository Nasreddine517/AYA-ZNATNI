// Script de déconnexion pour accueilconnected.html
// Ce script supprime les infos de connexion (localStorage/sessionStorage) et redirige vers index.html

document.getElementById('logout-btn').addEventListener('click', function() {
    // Effacez ici les clés utilisées pour l'authentification (ajustez selon votre logique)
    localStorage.clear();
    sessionStorage.clear();
    // Redirection vers la page d'accueil
    window.location.href = 'index.html';
});
