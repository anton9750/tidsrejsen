// Importerer routing-komponenter fra react-router-dom
import { Route, Routes } from 'react-router-dom';
// Importerer layout-komponenten der omslutter alle sider
import { Layout } from './components/layout/Layout';
// Importerer alle side-komponenter
import { Home } from './pages/Home';
import { Timeline } from './pages/Timeline';
import { MapPage } from './pages/MapPage';
import { EventDetail } from './pages/EventDetail';
import { PersonDetail } from './pages/PersonDetail';
import { CountryDetail } from './pages/CountryDetail';
import { Search } from './pages/Search';
import { Compare } from './pages/Compare';
import { Quiz } from './pages/Quiz';
import { Collections } from './pages/Collections';
import { Favorites } from './pages/Favorites';
import { Login } from './pages/Login';
import { Privacy } from './pages/Privacy';
import { NotFound } from './pages/NotFound';

// Hovedkomponent for applikationen der definerer alle ruter
function App() {
  return (
    // Definerer alle ruter i applikationen
    <Routes>
      // Layout-komponenten omslutter alle sider for fælles header/footer
      <Route element={<Layout />}>
        // Forsiden - viser udvalgte emner og "på denne dag"
        <Route index element={<Home />} />
        // Tidslinje-side med filtreringsmuligheder
        <Route path="tidslinje" element={<Timeline />} />
        // Kort-side med geografisk visning
        <Route path="kort" element={<MapPage />} />
        // Detaljeside for en begivenhed med sprog og titel i URL
        <Route path="begivenhed/:lang/:title" element={<EventDetail />} />
        // Detaljeside for en person med sprog og titel i URL
        <Route path="person/:lang/:title" element={<PersonDetail />} />
        // Detaljeside for et land
        <Route path="land/:name" element={<CountryDetail />} />
        // Søge-side
        <Route path="soeg" element={<Search />} />
        // Sammenlign-side for at sammenligne lande/begivenheder
        <Route path="sammenlign" element={<Compare />} />
        // Quiz-side
        <Route path="quiz" element={<Quiz />} />
        // Samlinger-side for brugerens samlinger
        <Route path="samlinger" element={<Collections />} />
        // Favoritter-side for brugerens favoritter
        <Route path="favoritter" element={<Favorites />} />
        // Login-side
        <Route path="login" element={<Login />} />
        // Privatlivspolitik-side
        <Route path="privatliv" element={<Privacy />} />
        // 404-side for ukendte ruter
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
