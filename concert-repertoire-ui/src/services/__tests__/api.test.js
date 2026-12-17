import { describe, it, expect } from 'vitest';
import { getServerUrl, setServerUrl } from '../api.js';

describe('api service', () => {
  it('возвращает адрес по умолчанию, если ничего не сохранено', () => {
    expect(getServerUrl()).toBe('http://localhost:8080');
  });

  it('сохраняет и возвращает адрес из localStorage', () => {
    setServerUrl('http://example.com:9000');
    expect(getServerUrl()).toBe('http://example.com:9000');
  });
});