import type { FC } from 'react';

/**
 * Одна передача в телепрограмме - содержит время, название, канал
 */
export const TVShow: FC<{
  time: string;
  name: string;
  channel: string;
}> = ({ time, name, channel }) => (
  <div>
    <span>{time}</span> {name} — <small>{channel}</small>
  </div>
);