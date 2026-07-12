import fetchData from './http';

export function getLevel(userId) {
  const response = fetchData(`http://server/user/${userId}`);

  if (response.status === 'ok') {
    return `Ваш текущий уровень: ${response.level}`;
  }

  return 'Информация об уровне временно не доступна';
}