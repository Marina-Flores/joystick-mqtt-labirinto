// Cada labirinto é uma matriz quadrada: 1 é parede, 0 é caminho.
const MIN_SIZE = 9;
const MAX_SIZE = 21;

// O tamanho precisa ser ímpar: as casas ficam nas posições pares e as paredes entre elas
function mazeSizeForLevel(level) {
  return Math.min(MIN_SIZE + 2 * (level - 1), MAX_SIZE);
}

// Busca em profundidade com retrocesso: começa tudo como parede e abre caminho até uma
// casa vizinha ainda não visitada, sorteada. Sem vizinhas livres, volta para a anterior.
// Toda casa é visitada uma única vez, então sempre existe um só caminho até a saída.
function generateMaze(size, random = Math.random) {
  const maze = Array.from({ length: size }, () => Array(size).fill(1));
  const path = [{ x: 0, y: 0 }];
  maze[0][0] = 0;

  while (path.length > 0) {
    const { x, y } = path[path.length - 1];
    const options = [[0, -1], [0, 1], [-1, 0], [1, 0]]
      .filter(([dx, dy]) => maze[y + 2 * dy]?.[x + 2 * dx] === 1);

    if (options.length === 0) {
      path.pop();
      continue;
    }

    const [dx, dy] = options[Math.floor(random() * options.length)];
    maze[y + dy][x + dx] = 0;
    maze[y + 2 * dy][x + 2 * dx] = 0;
    path.push({ x: x + 2 * dx, y: y + 2 * dy });
  }

  return maze;
}
