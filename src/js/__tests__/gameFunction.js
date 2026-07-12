import { lifeBar } from '../gameFunction';

test.each([
  [{ name: 'Маг', health: 90 }, 'healthy'],
  [{ name: 'Лучник', health: 30 }, 'wounded'],
  [{ name: 'Мечник', health: 10 }, 'critical'],
])('lifeBar для %p', (actor, expected) => {
  expect(lifeBar(actor)).toBe(expected);
});
