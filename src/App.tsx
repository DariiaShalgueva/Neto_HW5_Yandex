import React from 'react';
import './App.css';

import { Header } from './components/Header/Header';
import { Logo } from './components/Header/Logo';
import { SearchBar } from './components/Header/SearchBar';
import { Navigation } from './components/Header/Navigation';
import { NewsItem } from './components/News/NewsItem';
import { WeatherIcon } from './components/WeatherWidget/WeatherIcon';
import { TVShow } from './components/TV/TVShow';
import { EfirItem } from './components/EfirWidget/EfirItem';
import { Widget } from './components/Widget';
import { AdsBanner } from './components/Ads/AdsBanner';

function App() {
  return (
    <div>


      {/* Лента новостей */}
      <Widget title='Новости'>
        <NewsItem icon=" " text="text text text text text" />
        <NewsItem icon=" " text="text text text text text" />
      </Widget>

      {/* Шапка */}
      <Header>
        <Logo />
        <SearchBar />
        <Navigation />
      </Header>

      {/* Рекламный баннер */}
      <AdsBanner
        imageSrc=""
        buttonText="text"
      />

      {/* Основные виджеты */}
      <div >
        <div >
          <Widget title="Погода">
            <WeatherIcon symbol="☁️" />
            <span >+17°</span>
            <div >
              <small>Утром +17, днём +20</small>
            </div>
          </Widget>
        </div>
        <div>
          <Widget title="Карта Германии">
            <p>Расписания</p>
          </Widget>
          <Widget title="Телепрограмма">
            <TVShow time="02:00" name="THT. Best" channel="THT International" />
            <TVShow time="02:15" name="Джинглики" channel="Карусель INT" />
          </Widget>
        </div>
        <div >
          <Widget title="Эфир">
            <EfirItem title="Управление как искусство" channel="Успех" />
            <EfirItem title="Ночь. Мир в это время" channel="earthTV" />
          </Widget>
        </div>
      </div>

    </div>
  );
}

export default App;