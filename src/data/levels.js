// Niveles del curso (MCER) y las unidades del camino de la pantalla de inicio.
// El título y el subtítulo de cada unidad están en ui.js (unit.A1.title…).

export const LEVELS = ['A1', 'A2', 'B1', 'B2'];

export const levelIndex = (level) => LEVELS.indexOf(level);

export const UNITS = {
  A1: {
    color: '#E8553D',
  },
  A2: {
    color: '#2E86C1',
  },
  B1: {
    color: '#8E44AD',
  },
  B2: {
    color: '#B7950B',
  },
};
