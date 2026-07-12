import { sort } from '../sort';

test('сортирует по убыванию health', () => {
  const input = [
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
  ];

  const expected = [
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
    { name: 'мечник', health: 10 },
  ];

  expect(sort(input)).toEqual(expected);
});

test('не мутирует исходный массив', () => {
  const input = [
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
  ];
  const original = JSON.parse(JSON.stringify(input)); // глубокая копия для сравнения

  sort(input);

  expect(input).toEqual(original);
});

test('корректно обрабатывает пустой массив', () => {
  expect(sort([])).toEqual([]);
});

test('выбрасывает TypeError, если передан не массив', () => {
  expect(() => sort('not array')).toThrow(TypeError);
  expect(() => sort(null)).toThrow(TypeError);
  expect(() => sort(undefined)).toThrow(TypeError);
});

test('сохраняет относительный порядок при одинаковом health (устойчивая сортировка)', () => {
  const input = [
    { name: 'A', health: 50 },
    { name: 'B', health: 50 },
    { name: 'C', health: 50 },
  ];

  // После сортировки порядок A, B, C должен сохраниться
  expect(sort(input)).toEqual(input);
});
