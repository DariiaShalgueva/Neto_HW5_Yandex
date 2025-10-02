import type { FC } from 'react';
/**
 * баннер с рекламой — отображает картинку и кнопку для перехода
 */
export const AdsBanner: FC<{ imageSrc: string; buttonText: string }> = ({
  imageSrc,
  buttonText,
}) => (
  <div >
    <img src={imageSrc} alt="Реклама" /><button>{buttonText}</button>
  </div>
);