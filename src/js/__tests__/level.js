import fetchData from '../http';
import { getLevel } from '../level';

jest.mock('../http');

beforeEach(() => {
  jest.resetAllMocks();
});

test('возвращает уровень, если status === ok', () => {
  fetchData.mockReturnValue({ status: 'ok', level: 7 });
  const result = getLevel(2);
  expect(result).toBe('Ваш текущий уровень: 7');
  expect(fetchData).toHaveBeenCalledWith('http://server/user/2');
});

test('возвращает сообщение об ошибке, если status !== ok', () => {
  fetchData.mockReturnValue({ status: 'error' });
  const result = getLevel(3);
  expect(result).toBe('Информация об уровне временно не доступна');
  expect(fetchData).toHaveBeenCalledWith('http://server/user/3');
});
