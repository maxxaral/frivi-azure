const games = [
  { title: "2048", img: "https://play2048.co/img/meta/apple-touch-icon-152x152.png", url: "https://play2048.co/" },
  { title: "HexGL", img: "https://hexgl.bkcore.com/assets/hexgl.png", url: "https://hexgl.bkcore.com/play/" },
  { title: "Pac-Man", img: "https://freepacman.org/img/pacman.png", url: "https://freepacman.org/" },
  { title: "T-Rex Dino", img: "https://chromedino.com/assets/dino.png", url: "https://chromedino.com/" },
  { title: "Solitario", img: "https://www.squidbyte.com/games/solitario/icon.png", url: "https://www.squidbyte.com/games/solitario/" },
  { title: "Ajedrez", img: "https://image.freepik.com/foto-gratis/pieza-ajedrez-rey-blanco-aislado-fondo-blanco_176420-6509.jpg", url: "https://www.chess.com/play/computer" }
];

const grid = document.getElementById('game-grid');
games.forEach(g => {
  const card = document.createElement('div');
  card.className = 'game-card';
  card.innerHTML = `<img src="${g.img}" alt="${g.title}" onerror="this.src='https://via.placeholder.com/150x120/3b82f6/ffffff?text=${g.title}'"><h3>${g.title}</h3>`;
  card.onclick = () => window.open(g.url, '_blank');
  grid.appendChild(card);
});