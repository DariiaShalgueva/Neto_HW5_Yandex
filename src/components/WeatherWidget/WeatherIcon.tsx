import type { FC } from 'react';

/**
 * Иконка погоды - облако, солнце, дождь и тп
 */
export const WeatherIcon: FC<{ symbol: string }> = ({ symbol }) => (
  <span >{symbol}</span>
);