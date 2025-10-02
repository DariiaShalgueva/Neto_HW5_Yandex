import type { FC, PropsWithChildren } from 'react';

/**
 * контейнер длля шапки сайта —  логотип, поиск и навигация
 */
export const Header: FC<PropsWithChildren> = ({ children }) => (
  <header>
    {children}
  </header>
);