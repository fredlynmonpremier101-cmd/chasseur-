// Logique du jeu (le "serveur" du jeu, côté navigateur, sans Internet)

const bouton = document.getElementById('play');
const pad = document.getElementById('pad');
const joueur = document.getElementById('joueur');

var jeu = {
  vitesse: 4,
  x: window.innerWidth / 2,
  y: window.innerHeight / 3,
  directions: { avant: false, arriere: false, gauche: false, droite: false },
  actif: false,

  demarrer() {
    bouton.classList.add('hidden');
    pad.style.display = 'block';
    joueur.style.display = 'block';
    this.actif = true;
    this.boucle();
  },

  deplacer() {
    const d = this.directions;
    if (d.avant) this.y -= this.vitesse;
    if (d.arriere) this.y += this.vitesse;
    if (d.gauche) this.x -= this.vitesse;
    if (d.droite) this.x += this.vitesse;
    this.x = Math.max(14, Math.min(window.innerWidth - 14, this.x));
    this.y = Math.max(14, Math.min(window.innerHeight - 14, this.y));
    joueur.style.left = this.x + 'px';
    joueur.style.top = this.y + 'px';
  },

  boucle() {
    if (!this.actif) return;
    this.deplacer();
    requestAnimationFrame(() => this.boucle());
  }
};

bouton.addEventListener('click', () => jeu.demarrer());

// Bouton rond : appuyer = avancer, relâcher = arrêter
pad.querySelectorAll('button').forEach(b => {
  const dir = b.dataset.dir;
  const on = e => { e.preventDefault(); jeu.directions[dir] = true; b.classList.add('on'); };
  const off = e => { e.preventDefault(); jeu.directions[dir] = false; b.classList.remove('on'); };
  b.addEventListener('pointerdown', on);
  b.addEventListener('pointerup', off);
  b.addEventListener('pointercancel', off);
  b.addEventListener('pointerleave', off);
  b.addEventListener('contextmenu', e => e.preventDefault());
});

// Clavier (pour tester sur ordinateur)
const touches = { ArrowUp: 'avant', ArrowDown: 'arriere', ArrowLeft: 'gauche', ArrowRight: 'droite' };
addEventListener('keydown', e => { if (touches[e.key]) jeu.directions[touches[e.key]] = true; });
addEventListener('keyup', e => { if (touches[e.key]) jeu.directions[touches[e.key]] = false; });
