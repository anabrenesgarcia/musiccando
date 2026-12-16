// Niveles del curso (MCER) y las unidades del camino de la pantalla de inicio.

export const LEVELS = ['A1', 'A2', 'B1', 'B2'];

export const levelIndex = (level) => LEVELS.indexOf(level);

export const UNITS = {
  A1: {
    title: 'Unidad 1 · A1',
    subtitle: "First words with children's songs",
    color: '#E8553D',
  },
  A2: {
    title: 'Unidad 2 · A2',
    subtitle: 'Celebrations, colours & stories',
    color: '#2E86C1',
  },
  B1: {
    title: 'Unidad 3 · B1',
    subtitle: 'Mexican classics',
    color: '#8E44AD',
  },
  B2: {
    title: 'Unidad 4 · B2',
    subtitle: 'Poetry in music',
    color: '#B7950B',
  },
};
