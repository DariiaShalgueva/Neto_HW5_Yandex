import type { FC } from 'react';

/**
 * показывает, что сейчас в эфире — название программы, канал */
export const EfirItem: FC<{title: string; channel: string; }> = ({ title, channel }) => (
  <div >
    <strong>{title}</strong> — <small>{channel}</small>
  </div>
);