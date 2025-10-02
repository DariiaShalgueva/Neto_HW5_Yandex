import type { FC } from 'react';

/**
 * поисковая строка с кнопкой "Найти"
 */
export const SearchBar: FC = () => (
  <div >
    <input type="text" placeholder="введите текст" />
    <button >Найти</button>
  </div>
);