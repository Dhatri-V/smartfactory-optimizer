import { ProductConfig, Resources } from './lpSolver';

export function generateRandomScenario(): { 
  resources: Resources, 
  products: { chair: ProductConfig, table: ProductConfig, cupboard: ProductConfig } 
} {
  const randomBetween = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1) + min);

  return {
    resources: {
      wood: randomBetween(300, 800),
      labor: randomBetween(200, 600),
      machine: randomBetween(150, 400)
    },
    products: {
      chair: {
        name: 'Chair',
        profit: randomBetween(400, 700),
        wood: randomBetween(3, 7),
        labor: randomBetween(2, 5),
        machine: randomBetween(1, 4)
      },
      table: {
        name: 'Table',
        profit: randomBetween(700, 1200),
        wood: randomBetween(6, 12),
        labor: randomBetween(4, 8),
        machine: randomBetween(3, 6)
      },
      cupboard: {
        name: 'Cupboard',
        profit: randomBetween(1200, 2000),
        wood: randomBetween(10, 20),
        labor: randomBetween(8, 15),
        machine: randomBetween(6, 12)
      }
    }
  };
}
