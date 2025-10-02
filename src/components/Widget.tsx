import type { FC, PropsWithChildren } from 'react';

/**
 * Повторяющийся виджет - содержит загаловок, а далее элементы (в данных случааях списки)
 */
export const Widget: FC<PropsWithChildren<{ title: string }>> = ({
  title,
  children,
}) => (
  <div>
    <h5>{title}</h5>
    {children}
  </div>
);