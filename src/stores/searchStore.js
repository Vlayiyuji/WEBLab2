
import { defineStore } from 'pinia';
import { ref } from 'vue';
import { hasProductMatches } from '../data/mockProducts';

const stops = new Set(['и', 'в', 'на', 'the', 'a']);
const STORAGE_KEY = 'mineshop-search-history';

function loadHistory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    // История должна быть массивом строк
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(item => typeof item === 'string').slice(0, 5);
  } catch {
    return [];
  }
}

function saveHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.warn('Не удалось сохранить историю поиска:', error);
  }
}

export const useSearchStore = defineStore('search', () => {
  const query = ref('');
  const history = ref(loadHistory());

  function setQuery(value) {
    query.value = String(value ?? '');
  }

  function addToHistory(raw) {
    const value = String(raw ?? '').trim();
    const normalized = value.toLowerCase();

    if (
      value.length < 2 ||
      stops.has(normalized) ||
      !hasProductMatches(value)
    ) {
      return;
    }

    // Дополнительная защита от некорректных данных
    const currentHistory = Array.isArray(history.value)
      ? history.value.filter(item => typeof item === 'string')
      : [];

    history.value = [
      value,
      ...currentHistory.filter(
        item => item.toLowerCase() !== normalized
      )
    ].slice(0, 5);

    saveHistory(history.value);
  }

  function removeFromHistory(value) {
    const currentHistory = Array.isArray(history.value)
      ? history.value
      : [];

    history.value = currentHistory.filter(
      item => item !== value
    );

    saveHistory(history.value);
  }

  function clearHistory() {
    history.value = [];

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn('Не удалось очистить историю поиска:', error);
    }
  }

  return {
    query,
    history,
    setQuery,
    addToHistory,
    removeFromHistory,
    clearHistory
  };
});
