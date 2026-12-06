// Logique du jeu (le "serveur" du jeu, côté navigateur, sans Internet)

const bouton = document.getElementById('play');

const jeu = {
  demarrer() {
    bouton.classList.add('hidden');
    // Ajoute ici le début du jeu
  }
};

bouton.addEventListener('click', () => jeu.demarrer());
