/**
 * Сортирует массив персонажей по убыванию здоровья (health).
 * Если health одинаковый — порядок не меняется (сортировка устойчива).
 * @param {Array<{name: string, health: number}>} characters
 * @returns {Array<{name: string, health: number}>}
 */
export function sort(characters) {
  if (!Array.isArray(characters)) {
    throw new TypeError('Аргумент должен быть массивом');
  }

  // Создаём копию, чтобы не мутировать исходный массив
  return [...characters].sort((a, b) => b.health - a.health);
}
