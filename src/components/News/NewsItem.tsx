import type { FC } from 'react';

/**
 * Один элемент ленты новостей — содержит иконка + текст + ссылка
 */
export const NewsItem: FC<{ icon?: string; text: string; href?: string }> = ({
  icon = '●',
  text,
  href = '#',
}) => (
  <div >
    <span >{icon}</span>
    <a href={href} >
      {text}
    </a>
  </div>
);